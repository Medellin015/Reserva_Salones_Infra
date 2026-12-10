'use strict';
/* ============================================================================
   Salas Piso 9 CAM — actualizar disponibilidad.js desde los calendarios publicados
   Lo ejecuta la tarea programada de GitHub (.github/workflows/disponibilidad.yml)
   cada 5 minutos en horario hábil. También se puede correr a mano:
     node scripts/actualizar-disponibilidad.js
   Lee el enlace ICS de cada sala (el mismo enlace publicado de config.js, con
   calendar.ics en vez de calendar.html), calcula las horas ocupadas de lunes a viernes
   (sin festivos de Colombia) desde la semana actual hasta el fin del último mes que
   muestra la página (MESES), con el asunto y la descripción de cada reserva si el
   calendario los publica, y escribe disponibilidad.js solo si algo cambió. También lleva en uso.js el
   historial de lo reservado cada día, para la pestaña de indicadores de la página.
   Estructura del archivo:
     1. Configuración
     2. Fechas en Bogotá y festivos de Colombia
     3. Zonas horarias
     4. Lectura del ICS (líneas, componentes, propiedades)
     5. Eventos y repeticiones (RRULE, EXDATE, RECURRENCE-ID)
     6. Ocupación por sala y por día
     7. Historial de uso (uso.js)
     8. Descarga y escritura del archivo
   ============================================================================ */

const fs = require('fs');
const path = require('path');

/* ===== 1. Configuración ===== */

const RAIZ = path.join(__dirname, '..');
const ARCHIVO_CONFIG = path.join(RAIZ, 'config.js');
const ARCHIVO_SALIDA = path.join(RAIZ, 'disponibilidad.js');
const ARCHIVO_USO = path.join(RAIZ, 'uso.js');
// Tipo (interna o externa) de las reservas que se hicieron antes de que el flujo lo marcara en el
// lugar: sale de la dependencia elegida en el formulario y, en las de la planilla, de la persona.
// Solo trae sala, fecha y horas ("Sala 3|2026-10-20|08:00|10:00": "i"), sin datos personales.
const ARCHIVO_CLASIFICACION = path.join(__dirname, 'clasificacion-anterior.json');
// Hasta cuántos días atrás se leen las citas del ICS para el historial de uso. Outlook solo
// publica cierto rango hacia atrás; lo que ya no publica se conserva en uso.js.
const DIAS_HISTORIAL = 400;
// Meses que muestra la página: el mes en curso y los 11 siguientes. Outlook publica las citas de
// un año hacia adelante (comprobado el 10/12/2026 en las Salas 1 y 2), y un año es su máximo: con
// 12 meses el último día de la página nunca pasa de un año después de hoy. Con más, los días que
// Outlook todavía no publica se verían libres aunque estuvieran reservados (ver README, "Meses
// que se pueden ver").
const MESES = 12;
const MS_MIN = 60000;
const MS_DIA = 1440 * MS_MIN;
// Colombia no cambia de hora: Bogotá es siempre UTC-5.
const OFFSET_BOGOTA = -300;
// Reintentos de descarga ante un fallo pasajero de Outlook o de la red.
const REINTENTOS = 3;
const ESPERA_REINTENTO_MS = Number(process.env.ESPERA_REINTENTO_MS || 5000);
// Si a partir de esta hora de Bogotá aún no se ha podido leer ningún calendario en el día,
// la ejecución queda en rojo una sola vez (GitHub avisa por correo), no cada 15 minutos.
const MINUTO_AVISO_DESDE = 9 * 60;
// Outlook solo entrega el ICS a lo que parece un navegador; sin este encabezado
// responde con una página de error (visto en Microsoft Q&A, septiembre de 2025).
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0';
// Nombres de zona de Windows que Outlook pone en TZID, con su equivalente IANA, para
// calcular el desfase exacto en cada fecha (incluido el horario de verano) con Intl.
const ZONAS_WINDOWS = {
  'SA Pacific Standard Time': 'America/Bogota', 'Central America Standard Time': 'America/Guatemala',
  'SA Western Standard Time': 'America/La_Paz', 'Venezuela Standard Time': 'America/Caracas',
  'Pacific SA Standard Time': 'America/Santiago', 'Argentina Standard Time': 'America/Argentina/Buenos_Aires',
  'E. South America Standard Time': 'America/Sao_Paulo', 'Central Standard Time (Mexico)': 'America/Mexico_City',
  'Eastern Standard Time': 'America/New_York', 'Central Standard Time': 'America/Chicago',
  'Mountain Standard Time': 'America/Denver', 'Pacific Standard Time': 'America/Los_Angeles',
  'Atlantic Standard Time': 'America/Halifax', 'GMT Standard Time': 'Europe/London',
  'Romance Standard Time': 'Europe/Paris', 'W. Europe Standard Time': 'Europe/Berlin',
  'Central Europe Standard Time': 'Europe/Budapest', 'Central European Standard Time': 'Europe/Warsaw',
  'UTC': 'UTC', 'Etc/UTC': 'UTC', 'tzone://Microsoft/Utc': 'UTC',
};
const avisos = [];
const avisar = (texto) => { if (!avisos.includes(texto)) avisos.push(texto); };

// config.js es un script de navegador con constantes globales; se evalúa aislado.
const cargarConfig = () => {
  const codigo = fs.readFileSync(ARCHIVO_CONFIG, 'utf8');
  return new Function(`${codigo}\nreturn { SALAS };`)();
};

/* ===== 2. Fechas en Bogotá y festivos de Colombia ===== */

const pad = (n) => String(n).padStart(2, '0');
const hhmm = (minutos) => `${pad(Math.floor(minutos / 60))}:${pad(minutos % 60)}`;
const camposBogota = (epoch) => {
  const d = new Date(epoch + OFFSET_BOGOTA * MS_MIN);
  return { a: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), semana: d.getUTCDay(), minutos: d.getUTCHours() * 60 + d.getUTCMinutes(), segundos: d.getUTCSeconds() };
};
const epochBogota = (a, m, d, minutos = 0) => Date.UTC(a, m - 1, d) + (minutos - OFFSET_BOGOTA) * MS_MIN;
const isoDe = (c) => `${c.a}-${pad(c.m)}-${pad(c.d)}`;
const isoBogota = (epoch) => { const c = camposBogota(epoch); return `${isoDe(c)}T${hhmm(c.minutos)}:${pad(c.segundos)}-05:00`; };

// Domingo de Pascua (algoritmo de Meeus/Jones/Butcher), como fecha UTC a medianoche.
const pascua = (a) => {
  const x = a % 19, b = Math.floor(a / 100), c = a % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * x + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((x + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(a, mes - 1, dia);
};
// Festivos de Colombia (Ley 51 de 1983): fijos, trasladados al lunes siguiente y los que
// dependen de la Pascua. Devuelve un conjunto de fechas AAAA-MM-DD.
const festivosColombia = (a) => {
  const alLunes = (ms) => { const d = new Date(ms).getUTCDay(); return d === 1 ? ms : ms + ((8 - d) % 7) * MS_DIA; };
  const fijos = [[1, 1], [5, 1], [7, 20], [8, 7], [12, 8], [12, 25]].map(([m, d]) => Date.UTC(a, m - 1, d));
  const lunes = [[1, 6], [3, 19], [6, 29], [8, 15], [10, 12], [11, 1], [11, 11]].map(([m, d]) => alLunes(Date.UTC(a, m - 1, d)));
  const p = pascua(a);
  const pascuales = [p - 3 * MS_DIA, p - 2 * MS_DIA, alLunes(p + 39 * MS_DIA), alLunes(p + 60 * MS_DIA), alLunes(p + 68 * MS_DIA)];
  return new Set([...fijos, ...lunes, ...pascuales].map((ms) => new Date(ms).toISOString().slice(0, 10)));
};
const festivosPorAno = {};
const esFestivo = (iso) => {
  const a = Number(iso.slice(0, 4));
  if (!festivosPorAno[a]) festivosPorAno[a] = festivosColombia(a);
  return festivosPorAno[a].has(iso);
};
// Días de lunes a viernes desde el lunes de la semana actual (en fin de semana, desde el lunes
// siguiente) hasta el último día del mes en curso y de los meses siguientes que se pidan. Los días
// pasados de la semana actual también se leen, para que la página muestre la semana entera.
// Devuelve los días hábiles, los festivos de ese rango (la página los marca) y los límites de la
// ventana de lectura.
const ventanaHabil = (ahora, meses) => {
  const c = camposBogota(ahora);
  const hoy = epochBogota(c.a, c.m, c.d);
  const finDeSemana = c.semana === 0 || c.semana === 6;
  const lunes = hoy + (c.semana === 0 ? 1 : c.semana === 6 ? 2 : 1 - c.semana) * MS_DIA;
  // El mes en curso es el de hoy o, en fin de semana, el del lunes siguiente. Date.UTC pasa solo
  // al año siguiente cuando el mes se sale de diciembre.
  const base = finDeSemana ? camposBogota(lunes) : c;
  const fin = epochBogota(base.a, base.m + meses, 1);
  const dias = [];
  const festivos = [];
  for (let e = lunes; e < fin; e += MS_DIA) {
    const d = camposBogota(e);
    if (d.semana === 0 || d.semana === 6) continue;
    const iso = isoDe(d);
    (esFestivo(iso) ? festivos : dias).push(iso);
  }
  return { dias, festivos, inicio: lunes, fin };
};

/* ===== 3. Zonas horarias ===== */

const zonaIntlValida = (zona) => { try { new Intl.DateTimeFormat('en-US', { timeZone: zona }); return true; } catch (e) { return false; } };
// Desfase (minutos al este de UTC) de una zona IANA en un instante dado.
const offsetIntl = (zona, instante) => {
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: zona, timeZoneName: 'longOffset' }).formatToParts(new Date(instante));
  const nombre = (partes.find((p) => p.type === 'timeZoneName') || {}).value || 'GMT';
  const m = /GMT([+-])(\d{2}):?(\d{2})?/.exec(nombre);
  return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] || 0)) : 0;
};
// "-0500" -> -300 minutos.
const leerOffset = (texto) => {
  const m = /^([+-])(\d{2})(\d{2})(\d{2})?$/.exec((texto || '').trim());
  return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : null;
};
// Hora local "ingenua" (como UTC) + TZID -> instante real.
const epochDesdeLocal = (naive, tzid, zonas) => {
  if (!tzid) return naive - OFFSET_BOGOTA * MS_MIN;
  if (tzid === 'UTC') return naive;
  const z = zonas[tzid];
  if (z && z.fija) return naive - z.estandar * MS_MIN;
  const iana = ZONAS_WINDOWS[tzid] || (tzid.includes('/') && zonaIntlValida(tzid) ? tzid : null);
  if (iana) {
    const o1 = offsetIntl(iana, naive);
    const o2 = offsetIntl(iana, naive - o1 * MS_MIN);
    return naive - o2 * MS_MIN;
  }
  if (z) { avisar(`zona "${tzid}" con horario de verano y sin equivalente conocido: se usa su hora estándar`); return naive - z.estandar * MS_MIN; }
  avisar(`zona "${tzid}" desconocida: se asume Bogotá`);
  return naive - OFFSET_BOGOTA * MS_MIN;
};

/* ===== 4. Lectura del ICS ===== */

// Une las líneas continuadas (las que empiezan por espacio o tabulador).
const desplegar = (texto) => {
  const salida = [];
  for (const linea of texto.replace(/^﻿/, '').split(/\r\n|\n|\r/)) {
    if ((linea.startsWith(' ') || linea.startsWith('\t')) && salida.length) salida[salida.length - 1] += linea.slice(1);
    else if (linea !== '') salida.push(linea);
  }
  return salida;
};

// NOMBRE;PARAM=VALOR;OTRO="con:dos puntos":VALOR
const leerPropiedad = (linea) => {
  let i = 0;
  let enComillas = false;
  for (; i < linea.length; i++) {
    const c = linea[i];
    if (c === '"') enComillas = !enComillas;
    else if (c === ':' && !enComillas) break;
  }
  const partes = linea.slice(0, i).split(';');
  const params = {};
  for (const p of partes.slice(1)) {
    const k = p.indexOf('=');
    if (k > 0) params[p.slice(0, k).toUpperCase()] = p.slice(k + 1).replace(/^"|"$/g, '');
  }
  return { nombre: partes[0].toUpperCase(), params, valor: linea.slice(i + 1) };
};

// Árbol de componentes: { tipo, props, hijos }.
const leerComponentes = (lineas) => {
  const raiz = { tipo: 'RAIZ', props: [], hijos: [] };
  const pila = [raiz];
  for (const linea of lineas) {
    const p = leerPropiedad(linea);
    if (p.nombre === 'BEGIN') {
      const nuevo = { tipo: p.valor.trim().toUpperCase(), props: [], hijos: [] };
      pila[pila.length - 1].hijos.push(nuevo);
      pila.push(nuevo);
    } else if (p.nombre === 'END') {
      if (pila.length > 1) pila.pop();
    } else {
      pila[pila.length - 1].props.push(p);
    }
  }
  return raiz;
};

const prop = (comp, nombre) => comp.props.find((p) => p.nombre === nombre);
const props = (comp, nombre) => comp.props.filter((p) => p.nombre === nombre);
const buscar = (comp, tipo, salida = []) => {
  for (const h of comp.hijos) { if (h.tipo === tipo) salida.push(h); buscar(h, tipo, salida); }
  return salida;
};

// Zonas del archivo: TZID -> { estandar, verano, fija }. Si tiene horario de verano, el
// desfase exacto se calcula con Intl (ver epochDesdeLocal); aquí solo se guardan los valores.
const leerZonas = (raiz) => {
  const zonas = {};
  for (const tz of buscar(raiz, 'VTIMEZONE')) {
    const id = prop(tz, 'TZID');
    const std = tz.hijos.find((h) => h.tipo === 'STANDARD');
    const dst = tz.hijos.find((h) => h.tipo === 'DAYLIGHT');
    const estandar = std ? leerOffset((prop(std, 'TZOFFSETTO') || {}).valor) : null;
    const verano = dst ? leerOffset((prop(dst, 'TZOFFSETTO') || {}).valor) : null;
    const base = estandar !== null ? estandar : verano;
    if (id && base !== null) zonas[id.valor.trim()] = { estandar: base, verano, fija: verano === null || verano === estandar };
  }
  return zonas;
};

// Devuelve { epoch, soloFecha } o null. Las fechas sin hora se toman en Bogotá.
const leerFechaHora = (p, zonas) => {
  if (!p) return null;
  const v = p.valor.trim();
  // naive: la hora local tal como está escrita, interpretada como UTC; tzid: su zona (null = Bogotá).
  if ((p.params.VALUE || '').toUpperCase() === 'DATE' || /^\d{8}$/.test(v)) {
    const m = /^(\d{4})(\d{2})(\d{2})$/.exec(v);
    if (!m) return null;
    const naive = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return { epoch: epochBogota(Number(m[1]), Number(m[2]), Number(m[3])), soloFecha: true, naive, tzid: null };
  }
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/.exec(v);
  if (!m) return null;
  const naive = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] || 0));
  if (m[7] === 'Z') return { epoch: naive, soloFecha: false, naive, tzid: 'UTC' };
  return { epoch: epochDesdeLocal(naive, p.params.TZID, zonas), soloFecha: false, naive, tzid: p.params.TZID || null };
};

// "PT1H30M", "P1D", "-PT15M" -> milisegundos.
const leerDuracion = (texto) => {
  const m = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec((texto || '').trim());
  if (!m) return null;
  const ms = ((Number(m[2] || 0) * 7 + Number(m[3] || 0)) * 1440 + Number(m[4] || 0) * 60 + Number(m[5] || 0)) * MS_MIN + Number(m[6] || 0) * 1000;
  return m[1] === '-' ? -ms : ms;
};

// Texto de una propiedad (SUMMARY, DESCRIPTION, LOCATION): deshace los escapes del ICS,
// convierte <br> en saltos de línea, quita etiquetas HTML y recorta.
const LARGO_MAX_TEXTO = 600;
const limpiarTexto = (texto) => {
  if (!texto) return '';
  const plano = texto
    .replace(/\\n/gi, '\n').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\')
    .replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split('\n').map((l) => l.trim()).filter(Boolean).join('\n').trim();
  return plano.length > LARGO_MAX_TEXTO ? plano.slice(0, LARGO_MAX_TEXTO - 1) + '…' : plano;
};
// Lo que Outlook escribe como asunto cuando el calendario solo publica si está ocupado.
const TITULOS_VACIOS = new Set(['busy', 'ocupado', 'ocupada', 'occupé', 'beschäftigt', 'free', 'libre', 'tentative', 'provisional', 'out of office', 'fuera de la oficina', 'working elsewhere', 'trabajando en otro lugar']);
const titulo = (texto) => { const t = limpiarTexto(texto); return TITULOS_VACIOS.has(t.toLowerCase()) ? '' : t; };

/* ===== 5. Eventos y repeticiones ===== */

const leerEvento = (comp, zonas) => {
  const inicio = leerFechaHora(prop(comp, 'DTSTART'), zonas);
  if (!inicio) return null;
  let fin = leerFechaHora(prop(comp, 'DTEND'), zonas);
  if (!fin) {
    const dur = leerDuracion((prop(comp, 'DURATION') || {}).valor);
    fin = { epoch: inicio.epoch + (dur !== null ? dur : inicio.soloFecha ? MS_DIA : 0) };
  }
  const estado = ((prop(comp, 'STATUS') || {}).valor || '').trim().toUpperCase();
  const transp = ((prop(comp, 'TRANSP') || {}).valor || '').trim().toUpperCase();
  const rrule = {};
  const textoRrule = (prop(comp, 'RRULE') || {}).valor;
  if (textoRrule) for (const parte of textoRrule.split(';')) { const k = parte.indexOf('='); if (k > 0) rrule[parte.slice(0, k).toUpperCase()] = parte.slice(k + 1); }
  // EXDATE con hora excluye un instante; EXDATE de solo fecha excluye todo ese día (Bogotá).
  const exdates = new Set();
  const exdatesFecha = new Set();
  for (const ex of props(comp, 'EXDATE')) {
    for (const v of ex.valor.split(',')) {
      const f = leerFechaHora({ params: ex.params, valor: v }, zonas);
      if (f && f.soloFecha) exdatesFecha.add(isoDe(camposBogota(f.epoch)));
      else if (f) exdates.add(f.epoch);
    }
  }
  const recId = leerFechaHora(prop(comp, 'RECURRENCE-ID'), zonas);
  // Detalle que se muestra en la página al tocar la franja; solo viene si el calendario
  // se publicó con títulos (o con todos los detalles).
  const info = {};
  const t = titulo((prop(comp, 'SUMMARY') || {}).valor);
  const d = limpiarTexto((prop(comp, 'DESCRIPTION') || {}).valor);
  const l = limpiarTexto((prop(comp, 'LOCATION') || {}).valor);
  if (t) info.t = t;
  if (d) info.d = d;
  if (l) info.l = l;
  return {
    uid: ((prop(comp, 'UID') || {}).valor || '').trim(),
    info: Object.keys(info).length ? info : null,
    inicio: inicio.epoch,
    fin: Math.max(fin.epoch, inicio.epoch),
    naive: inicio.naive,
    tzid: inicio.tzid,
    soloFecha: inicio.soloFecha,
    rrule: textoRrule ? rrule : null,
    exdates,
    exdatesFecha,
    recurrenceId: recId ? recId.epoch : null,
    // Los cancelados y los marcados como "libre" (TRANSPARENT) no ocupan la sala.
    omitir: estado === 'CANCELLED' || transp === 'TRANSPARENT',
  };
};

const DIAS_SEMANA = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
const listaNumeros = (texto) => (texto || '').split(',').map((x) => Number(x)).filter((x) => Number.isInteger(x) && x !== 0);
const leerByDay = (texto) => (texto || '').split(',').map((d) => {
  const m = /^([+-]?\d+)?(SU|MO|TU|WE|TH|FR|SA)$/.exec(d.trim().toUpperCase());
  return m ? { n: m[1] ? Number(m[1]) : 0, dia: DIAS_SEMANA[m[2]] } : null;
}).filter(Boolean);

// Días (1..31) de un mes que cumplen BYDAY (con ordinal o con BYSETPOS) o BYMONTHDAY;
// sin ninguno de los dos, el día del mes de DTSTART.
const diasDelMes = (a, m, r, diaInicio) => {
  const ultimo = new Date(Date.UTC(a, m, 0)).getUTCDate();
  const seleccionar = (lista, posiciones) => posiciones.map((p) => (p > 0 ? lista[p - 1] : lista[lista.length + p])).filter((x) => x !== undefined);
  if (r.BYDAY) {
    const reglas = leerByDay(r.BYDAY);
    const porDia = (dia) => { const l = []; for (let d = 1; d <= ultimo; d++) if (new Date(Date.UTC(a, m - 1, d)).getUTCDay() === dia) l.push(d); return l; };
    let dias = [];
    for (const regla of reglas) {
      const l = porDia(regla.dia);
      dias.push(...(regla.n ? seleccionar(l, [regla.n]) : l));
    }
    dias = [...new Set(dias)].sort((x, y) => x - y);
    if (r.BYSETPOS && !reglas.some((x) => x.n)) dias = seleccionar(dias, listaNumeros(r.BYSETPOS)).sort((x, y) => x - y);
    return dias;
  }
  if (r.BYMONTHDAY) return [...new Set(listaNumeros(r.BYMONTHDAY).map((d) => (d > 0 ? d : ultimo + 1 + d)).filter((d) => d >= 1 && d <= ultimo))].sort((x, y) => x - y);
  return diaInicio <= ultimo ? [diaInicio] : [];
};

// Instancias de una serie dentro de la ventana. Soporta DAILY, WEEKLY (con BYDAY),
// MONTHLY y YEARLY (por día del mes, BYMONTHDAY, BYDAY con ordinal o BYSETPOS, BYMONTH),
// con INTERVAL, COUNT, UNTIL, EXDATE y las excepciones (RECURRENCE-ID) de la serie.
// Las instancias se generan en la hora local de la serie y se convierten con su zona, para
// que una serie de otra zona conserve su hora al cambiar el horario de verano.
const expandir = (ev, excluidas, inicioVentana, finVentana, zonas) => {
  if (!ev.rrule) return [ev];
  const r = ev.rrule;
  const freq = (r.FREQ || '').toUpperCase();
  const intervalo = Math.max(1, Number(r.INTERVAL || 1));
  const cuenta = r.COUNT ? Number(r.COUNT) : Infinity;
  const duracion = ev.fin - ev.inicio;
  let hasta = Infinity; // límite exclusivo
  if (r.UNTIL) {
    const u = leerFechaHora({ params: {}, valor: r.UNTIL }, {});
    if (u) hasta = u.soloFecha ? u.epoch + MS_DIA : u.epoch + 1;
  }
  const noSoportado = ['BYWEEKNO', 'BYYEARDAY', 'BYHOUR', 'BYMINUTE', 'BYSECOND'].filter((k) => r[k]);
  if (noSoportado.length || !['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(freq)) {
    // Solo se cuenta la primera instancia, que sí es real; el resto no se puede calcular.
    avisar(`serie con ${noSoportado.join(', ') || 'FREQ=' + freq} no soportada: solo se toma su primera cita`);
    return [ev];
  }
  const salida = [];
  let n = 0;
  let detener = false;
  const convertir = (naive) => (ev.soloFecha ? epochDesdeLocal(naive, null, zonas) : epochDesdeLocal(naive, ev.tzid, zonas));
  const agregar = (naive) => {
    const inicio = convertir(naive);
    if (inicio >= hasta || n >= cuenta || inicio > finVentana) { detener = true; return; }
    n += 1; // los EXDATE también cuentan para COUNT
    if (ev.exdates.has(inicio) || excluidas.has(inicio) || ev.exdatesFecha.has(isoDe(camposBogota(inicio)))) return;
    if (inicio + duracion > inicioVentana) salida.push({ ...ev, inicio, fin: inicio + duracion, rrule: null });
  };
  // Sin COUNT no hace falta recorrer desde el principio de una serie muy antigua. El salto
  // se queda corto a propósito (resta la duración y deja margen) para no perder ninguna.
  const saltoInicial = (paso) => (cuenta === Infinity ? Math.max(0, Math.floor((inicioVentana - ev.inicio - duracion) / paso) - 2) : 0);
  const n0 = new Date(ev.naive); // campos de la hora local de la serie
  const c = { a: n0.getUTCFullYear(), m: n0.getUTCMonth() + 1, d: n0.getUTCDate(), semana: n0.getUTCDay(), horaMs: ev.naive - Date.UTC(n0.getUTCFullYear(), n0.getUTCMonth(), n0.getUTCDate()) };

  if (freq === 'DAILY') {
    const paso = intervalo * MS_DIA;
    for (let k = saltoInicial(paso); !detener && k < 1e6; k++) agregar(ev.naive + k * paso);
  } else if (freq === 'WEEKLY') {
    const reglas = r.BYDAY ? leerByDay(r.BYDAY).map((x) => x.dia) : [c.semana];
    const desdeLunes = (d) => (d + 6) % 7;
    const ordenados = [...new Set(reglas)].sort((x, y) => desdeLunes(x) - desdeLunes(y));
    // DTSTART siempre es la primera instancia, aunque su día no esté en BYDAY (RFC 5545).
    if (!ordenados.includes(c.semana)) agregar(ev.naive);
    const lunesInicial = ev.naive - desdeLunes(c.semana) * MS_DIA;
    const paso = intervalo * 7 * MS_DIA;
    for (let semana = saltoInicial(paso) * intervalo; !detener && semana < 1e6; semana += intervalo) {
      for (const d of ordenados) {
        const naive = lunesInicial + (semana * 7 + desdeLunes(d)) * MS_DIA;
        if (naive < ev.naive) continue;
        agregar(naive);
        if (detener) break;
      }
    }
  } else {
    // MONTHLY y YEARLY: se recorren los periodos y, en cada mes, los días que cumplen la regla.
    const meses = freq === 'YEARLY' ? (r.BYMONTH ? listaNumeros(r.BYMONTH).filter((x) => x >= 1 && x <= 12).sort((x, y) => x - y) : [c.m]) : null;
    const mesesPorPeriodo = freq === 'MONTHLY' ? intervalo : 12 * intervalo;
    // Periodos completos transcurridos hasta el inicio de la ventana (menos la duración), con margen.
    const v = camposBogota(inicioVentana - duracion);
    const mesesTranscurridos = (v.a - c.a) * 12 + (v.m - c.m);
    const periodosSaltados = cuenta === Infinity ? Math.max(0, Math.floor(mesesTranscurridos / mesesPorPeriodo) - 2) : 0;
    for (let k = periodosSaltados; !detener && k < 20000; k++) {
      const candidatos = [];
      if (freq === 'MONTHLY') {
        const d = new Date(Date.UTC(c.a, c.m - 1 + k * intervalo, 1));
        for (const dia of diasDelMes(d.getUTCFullYear(), d.getUTCMonth() + 1, r, c.d)) candidatos.push(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), dia) + c.horaMs);
      } else {
        const a = c.a + k * intervalo;
        for (const mes of meses) for (const dia of diasDelMes(a, mes, r, c.d)) candidatos.push(Date.UTC(a, mes - 1, dia) + c.horaMs);
      }
      for (const naive of candidatos) {
        if (naive < ev.naive) continue;
        agregar(naive);
        if (detener) break;
      }
    }
  }
  return salida;
};

// Intervalos [inicio, fin) en epoch de todo lo que ocupa la sala dentro de la ventana.
const intervalosOcupados = (textoIcs, inicioVentana, finVentana) => {
  const raiz = leerComponentes(desplegar(textoIcs));
  const zonas = leerZonas(raiz);
  const eventos = buscar(raiz, 'VEVENT').map((comp) => leerEvento(comp, zonas)).filter(Boolean);
  // Las excepciones de una serie (RECURRENCE-ID) reemplazan a la instancia original.
  const excepciones = new Map();
  for (const ev of eventos) {
    if (ev.recurrenceId === null) continue;
    if (!excepciones.has(ev.uid)) excepciones.set(ev.uid, new Set());
    excepciones.get(ev.uid).add(ev.recurrenceId);
  }
  const intervalos = [];
  for (const ev of eventos) {
    const instancias = ev.recurrenceId === null ? expandir(ev, excepciones.get(ev.uid) || new Set(), inicioVentana, finVentana, zonas) : [ev];
    for (const i of instancias) {
      if (i.omitir || i.fin <= inicioVentana || i.inicio >= finVentana || i.fin <= i.inicio) continue;
      intervalos.push([i.inicio, i.fin, i.info]);
    }
  }
  // citasArchivo: todas las citas y series del archivo, dentro o fuera de la ventana; sirve en el
  // registro para distinguir un calendario vacío de un archivo que no trae citas.
  intervalos.citasArchivo = eventos.length;
  // calendario: nombre que Outlook pone en el archivo (X-WR-CALNAME); en el registro sirve para
  // comprobar que el enlace de cada sala en config.js es el de su calendario, aunque esté vacío.
  const vcalendar = buscar(raiz, 'VCALENDAR')[0];
  intervalos.calendario = vcalendar ? limpiarTexto((prop(vcalendar, 'X-WR-CALNAME') || {}).valor) : '';
  // primeraCita: inicio de la cita suelta (sin repetición) más antigua del archivo, o null. Outlook
  // publica las citas de cierto rango de fechas hacia atrás, así que los días desde esa cita siguen
  // en el archivo. Las series no sirven para saberlo: Outlook las publica desde su primera fecha.
  const sueltas = eventos.filter((ev) => !ev.rrule && ev.recurrenceId === null).map((ev) => ev.inicio);
  intervalos.primeraCita = sueltas.length ? sueltas.reduce((a, b) => Math.min(a, b)) : null;
  return intervalos;
};

/* ===== 6. Ocupación por sala y por día ===== */

// { 'AAAA-MM-DD': [['08:00','09:30'], ['11:00','12:00', { t, d, l }], ...] } con minutos del día
// en Bogotá. Cada reserva es su propia franja (dos reservas cruzadas se ven las dos); el tercer
// elemento solo va cuando el calendario publica el asunto o la descripción.
const ocupacionPorDia = (intervalos, dias) => {
  const salida = {};
  for (const dia of dias) {
    const [a, m, d] = dia.split('-').map(Number);
    const iniDia = epochBogota(a, m, d);
    const finDia = iniDia + MS_DIA;
    const franjas = [];
    for (const [x, y, info] of intervalos) {
      const s = Math.max(x, iniDia);
      const e = Math.min(y, finDia);
      if (e > s) franjas.push([Math.floor((s - iniDia) / MS_MIN), Math.ceil((e - iniDia) / MS_MIN), info || null]);
    }
    franjas.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const vistas = new Set();
    salida[dia] = [];
    for (const [ini, fin, info] of franjas) {
      const clave = `${ini}|${fin}|${JSON.stringify(info)}`;
      if (vistas.has(clave)) continue; // la misma cita repetida en el archivo
      vistas.add(clave);
      salida[dia].push(info ? [hhmm(ini), hhmm(fin), info] : [hhmm(ini), hhmm(fin)]);
    }
  }
  return salida;
};

/* ===== 7. Historial de uso (uso.js) ===== */

// uso.js guarda, por día y por sala, las franjas reservadas en minutos del día: [inicio, fin,
// origen], con origen "f" (pedida por el formulario: asunto "Motivo · Responsable"), "p"
// (cargada de la planilla: asunto "Reserva · Nombre"), "r" (uso que la Unidad Administrativa
// registró después: el flujo termina el lugar en "(registro)") u "o" (otra o sin asunto publicado).
// Los días de esta semana hasta hoy se vuelven a escribir en cada lectura (recogen borrados y
// cambios); los anteriores quedan como estaban, y si Outlook todavía publica un día que no
// está en el historial, se agrega. Así el historial sobrevive a lo que Outlook deja de publicar.
// La excepción son los usos registrados: en un día anterior que ya tiene reservas, los nuevos
// se suman, y los que se borraron en Outlook salen mientras Outlook todavía publique ese día.
// Un cuarto elemento dice si la reserva es interna ("i": la pidió la Secretaría de
// Infraestructura Física) o externa ("e"): el flujo lo pone en el lugar ("Sala 3 · Interna").
// Las reservas sin esa marca (la planilla y las pedidas antes de que el flujo la pusiera) no
// lo llevan.
const minutosDe = (texto) => { const [h, m] = texto.split(':').map(Number); return h * 60 + m; };
const MARCA_REGISTRO = /\(registro\)\s*$/i;
const MARCA_TIPO = /·\s*(interna|externa)\s*(\(registro\)\s*)?$/i;
const origenDe = (info) => {
  if (info && info.l && MARCA_REGISTRO.test(info.l)) return 'r';
  if (!info || !info.t) return 'o';
  return /^Reserva · /.test(info.t) ? 'p' : / · /.test(info.t) ? 'f' : 'o';
};
const tipoDe = (info) => {
  const m = info && info.l ? MARCA_TIPO.exec(info.l) : null;
  return m ? (m[1].toLowerCase() === 'interna' ? 'i' : 'e') : '';
};
const franjasCompactas = (franjas) => franjas.map(([a, b, info]) => {
  const tipo = tipoDe(info);
  return tipo ? [minutosDe(a), minutosDe(b), origenDe(info), tipo] : [minutosDe(a), minutosDe(b), origenDe(info)];
});

// Las reservas sin la marca del flujo toman el tipo de la clasificación anterior, si está.
const cargarClasificacion = (ruta = ARCHIVO_CLASIFICACION) => {
  try { return JSON.parse(fs.readFileSync(ruta, 'utf8')).franjas || {}; } catch (e) { return {}; }
};
const claveFranja = (sala, dia, a, b) => `${sala}|${dia}|${a}|${b}`;
// En uso.js: [inicio, fin, origen] → [inicio, fin, origen, tipo].
const conClasificacion = (sala, dia, f, clasificacion) => {
  if (f[3]) return f;
  const tipo = clasificacion[claveFranja(sala, dia, hhmm(f[0]), hhmm(f[1]))];
  return tipo ? [f[0], f[1], f[2], tipo] : f;
};
// En disponibilidad.js: el tipo va en el detalle de la reserva como "k" ("i" o "e").
const clasificarOcupado = (ocupadoSala, sala, clasificacion) => Object.fromEntries(Object.entries(ocupadoSala).map(([dia, franjas]) => [dia, franjas.map((f) => {
  const tipo = !tipoDe(f[2]) && clasificacion[claveFranja(sala, dia, f[0], f[1])];
  return tipo ? [f[0], f[1], { ...(f[2] || {}), k: tipo }] : f;
})]));
// Todos los días (también fines de semana) entre dos instantes, en AAAA-MM-DD.
const diasEntre = (inicio, fin) => {
  const salida = [];
  for (let e = inicio; e < fin; e += MS_DIA) salida.push(isoDe(camposBogota(e)));
  return salida;
};

const leerUso = () => {
  try {
    const m = /window\.USO\s*=\s*(\{[\s\S]*\});\s*$/.exec(fs.readFileSync(ARCHIVO_USO, 'utf8'));
    return m ? JSON.parse(m[1]) : null;
  } catch (e) { return null; }
};
const usoVacio = () => ({ actualizado: null, desde: null, festivos: [], dias: {} });

// lecturas: { 'Sala 1': textoIcs, ... } de las salas que se pudieron leer en esta ejecución.
const actualizarUso = (anterior, lecturas, ahora, ventana, clasificacion = {}) => {
  const compactas = (sala, dia, franjas) => franjasCompactas(franjas).map((f) => conClasificacion(sala, dia, f, clasificacion));
  const hoy = camposBogota(ahora);
  const finHoy = epochBogota(hoy.a, hoy.m, hoy.d) + MS_DIA;
  const inicio = finHoy - DIAS_HISTORIAL * MS_DIA;
  const nuevo = { ...usoVacio(), actualizado: anterior.actualizado || null, dias: JSON.parse(JSON.stringify(anterior.dias || {})) };
  const refrescar = new Set(diasEntre(ventana.inicio, finHoy));
  const todos = diasEntre(inicio, finHoy);
  for (const [sala, texto] of Object.entries(lecturas)) {
    const intervalos = intervalosOcupados(texto, inicio, finHoy);
    const porDia = ocupacionPorDia(intervalos, todos);
    const publicadoDesde = intervalos.primeraCita === null ? null : isoDe(camposBogota(intervalos.primeraCita));
    for (const [dia, franjas] of Object.entries(porDia)) {
      const entrada = nuevo.dias[dia] || {};
      if (refrescar.has(dia)) {
        if (franjas.length) entrada[sala] = compactas(sala, dia, franjas); else delete entrada[sala];
      } else if (!(sala in entrada)) {
        if (franjas.length) entrada[sala] = compactas(sala, dia, franjas);
      } else {
        // Día anterior que ya está en el historial: solo cambian los usos registrados.
        const antes = entrada[sala];
        const registros = compactas(sala, dia, franjas).filter((f) => f[2] === 'r');
        const igual = (x) => (y) => x[0] === y[0] && x[1] === y[1] && x[2] === y[2];
        const sumar = registros.filter((r) => !antes.some(igual(r)));
        const publicado = publicadoDesde !== null && dia >= publicadoDesde;
        const quitar = publicado ? antes.filter((f) => f[2] === 'r' && !registros.some(igual(f))) : [];
        if (sumar.length || quitar.length) {
          // sort es estable: las franjas que ya estaban conservan su orden.
          const juntas = antes.filter((f) => !quitar.includes(f)).concat(sumar).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
          if (juntas.length) entrada[sala] = juntas; else delete entrada[sala];
        }
      }
      if (Object.keys(entrada).length) nuevo.dias[dia] = entrada; else delete nuevo.dias[dia];
    }
  }
  // Lo que ya estaba en el historial sin tipo también lo toma de la clasificación anterior.
  for (const [dia, salas] of Object.entries(nuevo.dias)) {
    for (const [sala, franjas] of Object.entries(salas)) salas[sala] = franjas.map((f) => conClasificacion(sala, dia, f, clasificacion));
  }
  const fechas = Object.keys(nuevo.dias).sort();
  nuevo.desde = fechas[0] || null;
  // Festivos de los años del historial y del siguiente, para contar los días hábiles en la página.
  const desdeAno = fechas.length ? Number(fechas[0].slice(0, 4)) : hoy.a;
  for (let a = desdeAno; a <= hoy.a + 1; a += 1) nuevo.festivos.push(...festivosColombia(a));
  nuevo.festivos.sort();
  return nuevo;
};

const escribirUso = (uso) => {
  const dias = Object.keys(uso.dias).sort().map((d) => `  ${JSON.stringify(d)}: ${JSON.stringify(uso.dias[d])}`).join(',\n');
  const contenido = `'use strict';
/* Archivo generado por scripts/actualizar-disponibilidad.js; no editarlo a mano.
   Historial de lo reservado en cada sala, para la pestaña de indicadores de la página.
   actualizado: última vez que cambió algo de este archivo. desde: primer día con datos.
   festivos: los de Colombia en los años del historial, para contar los días hábiles.
   dias: por día (AAAA-MM-DD) y por sala, las franjas reservadas en minutos del día
   [inicio, fin, origen] o [inicio, fin, origen, tipo]; origen "f" es una reserva pedida por
   el formulario, "p" una cargada de la planilla, "r" un uso que la Unidad Administrativa
   registró después y "o" otra; tipo "i" es interna (Secretaría de Infraestructura Física) y
   "e" externa, y falta en las reservas sin clasificar. Los días sin reservas no aparecen. */
window.USO = {
 "actualizado": ${JSON.stringify(uso.actualizado)},
 "desde": ${JSON.stringify(uso.desde)},
 "festivos": ${JSON.stringify(uso.festivos)},
 "dias": {
${dias}
 }
};
`;
  fs.writeFileSync(ARCHIVO_USO, contenido, 'utf8');
};

/* ===== 8. Descarga y escritura del archivo ===== */

const urlIcs = (urlHtml) => urlHtml.trim().replace(/calendar\.html(\?.*)?$/i, 'calendar.ics');
const esperar = (ms) => new Promise((resolver) => { setTimeout(resolver, ms); });

const descargarUnaVez = async (url) => {
  const respuesta = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'text/calendar,text/plain;q=0.9,*/*;q=0.8', 'Accept-Language': 'es-CO,es;q=0.9' },
    redirect: 'follow',
    signal: AbortSignal.timeout(30000),
  });
  const texto = await respuesta.text();
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  if (!/^BEGIN:VCALENDAR/i.test(texto.replace(/^﻿/, '').trimStart())) {
    const tipo = respuesta.headers.get('content-type') || 'sin tipo';
    throw new Error(`La respuesta no es un calendario (${tipo.split(';')[0]})`);
  }
  return texto;
};

// Varios intentos: un fallo pasajero no debe borrar los datos de la sala ni generar commits.
const descargar = async (url) => {
  let ultimo;
  for (let intento = 1; intento <= REINTENTOS; intento++) {
    try { return await descargarUnaVez(url); } catch (e) {
      ultimo = e;
      if (intento < REINTENTOS) await esperar(ESPERA_REINTENTO_MS);
    }
  }
  throw ultimo;
};

const leerAnterior = () => {
  try {
    const m = /window\.DISPONIBILIDAD\s*=\s*(\{[\s\S]*\});\s*$/.exec(fs.readFileSync(ARCHIVO_SALIDA, 'utf8'));
    return m ? JSON.parse(m[1]) : null;
  } catch (e) { return null; }
};

const escribir = (datos) => {
  const contenido = `'use strict';
/* Archivo generado por scripts/actualizar-disponibilidad.js desde los calendarios
   publicados de las salas. Lo reescribe la tarea programada de GitHub; no editarlo a mano.
   verificado: último día (Bogotá) en que se pudo leer al menos un calendario.
   actualizado: última vez que cambió algo de este archivo.
   avisado: día en que la tarea quedó en rojo por no poder leer ningún calendario.
   dias: días hábiles desde el lunes de esta semana hasta el fin del último mes que muestra
   la página (MESES en el script);
   festivos: los de ese rango.
   errores: salas cuyo calendario no se pudo leer en la última ejecución; si conservan
   datos en "ocupado", son los de la última lectura buena del mismo día. */
window.DISPONIBILIDAD = ${JSON.stringify(datos, null, 1)};
`;
  fs.writeFileSync(ARCHIVO_SALIDA, contenido, 'utf8');
};

const principal = async () => {
  const { SALAS } = cargarConfig();
  // AHORA_FIJO (epoch en ms) solo sirve para probar el script con una hora concreta.
  const ahora = Number(process.env.AHORA_FIJO) || Date.now();
  const hoy = camposBogota(ahora);
  const ventana = ventanaHabil(ahora, MESES);
  const { dias, festivos } = ventana;
  const inicioVentana = ventana.inicio;
  const finVentana = ventana.fin;
  const anterior = leerAnterior() || {};
  const mismaVentana = JSON.stringify(anterior.dias) === JSON.stringify(dias);

  const clasificacion = cargarClasificacion();
  const ocupado = {};
  const errores = {};
  const lecturas = {};
  let leidas = 0;
  for (const sala of SALAS) {
    // Las salas deshabilitadas no se muestran en la página, y una sala sin enlace todavía no
    // tiene calendario publicado: ninguna de las dos se lee ni cuenta como error.
    if (sala.activa === false) { console.log(`${sala.nombre}: deshabilitada en config.js; no se lee.`); continue; }
    if (!/^https?:\/\//i.test((sala.calendario || '').trim())) { console.log(`${sala.nombre}: sin enlace de calendario en config.js; no se lee.`); continue; }
    try {
      const texto = await descargar(urlIcs(sala.calendario));
      const intervalos = intervalosOcupados(texto, inicioVentana, finVentana);
      ocupado[sala.nombre] = clasificarOcupado(ocupacionPorDia(intervalos, dias), sala.nombre, clasificacion);
      lecturas[sala.nombre] = texto;
      leidas += 1;
      const total = Object.values(ocupado[sala.nombre]).reduce((acc, f) => acc + f.length, 0);
      const conTitulo = intervalos.filter((x) => x[2] && x[2].t).length;
      const calendario = intervalos.calendario ? `calendario "${intervalos.calendario}"` : 'el archivo no trae el nombre del calendario';
      // La cita suelta más antigua muestra hasta dónde publica Outlook hacia atrás (ver primeraCita).
      const primera = intervalos.primeraCita === null ? 'sin citas sueltas' : `la cita suelta más antigua es del ${isoDe(camposBogota(intervalos.primeraCita))}`;
      console.log(`${sala.nombre} (${calendario}): ${intervalos.citasArchivo} citas en el archivo, ${intervalos.length} entre el ${dias[0]} y el ${dias[dias.length - 1]} (${conTitulo} con asunto publicado), ${total} franjas ocupadas; ${primera}`);
    } catch (e) {
      errores[sala.nombre] = e.message;
      console.error(`${sala.nombre}: ${e.message}`);
      // Se conservan los datos de la última lectura buena mientras la ventana de días sea la misma.
      if (mismaVentana && anterior.ocupado && anterior.ocupado[sala.nombre]) ocupado[sala.nombre] = anterior.ocupado[sala.nombre];
    }
  }
  if (avisos.length) console.warn('Avisos: ' + avisos.join('; '));

  const todasFallaron = leidas === 0;
  const verificado = leidas > 0 ? isoDe(hoy) : anterior.verificado || null;
  // La ejecución queda en rojo (una vez al día, y se anota en el archivo para no repetirlo
  // aunque el cron de GitHub llegue tarde) si pasadas las 09:00 no se ha leído nada hoy.
  const avisarFallo = todasFallaron && verificado !== isoDe(hoy) && hoy.minutos >= MINUTO_AVISO_DESDE && anterior.avisado !== isoDe(hoy);
  const nuevo = {
    verificado,
    actualizado: anterior.actualizado || null,
    avisado: avisarFallo ? isoDe(hoy) : anterior.avisado || null,
    dias,
    festivos,
    ocupado,
    errores,
  };
  const sinFecha = (d) => JSON.stringify({ ...d, actualizado: null });
  if (sinFecha(nuevo) === sinFecha(anterior)) {
    console.log('Sin cambios en disponibilidad.js');
  } else {
    nuevo.actualizado = isoBogota(ahora);
    escribir(nuevo);
    console.log('disponibilidad.js actualizado');
  }
  // Historial de uso: solo con las salas que se leyeron; una sala que falló conserva lo que tenía.
  const usoAnterior = leerUso() || usoVacio();
  const usoNuevo = actualizarUso(usoAnterior, lecturas, ahora, ventana, clasificacion);
  if (sinFecha(usoNuevo) === sinFecha(usoAnterior)) {
    console.log('Sin cambios en uso.js');
  } else {
    usoNuevo.actualizado = isoBogota(ahora);
    escribirUso(usoNuevo);
    console.log(`uso.js actualizado: ${Object.keys(usoNuevo.dias).length} días con reservas desde el ${usoNuevo.desde}`);
  }
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `todas_fallaron=${todasFallaron}\navisar_fallo=${avisarFallo}\n`);
  if (todasFallaron) console.error('No se pudo leer ningún calendario.');
};

if (require.main === module) {
  principal().catch((e) => { console.error(e); process.exit(1); });
}

module.exports = { desplegar, leerPropiedad, leerComponentes, leerZonas, leerFechaHora, leerDuracion, leerEvento, expandir, intervalosOcupados, ocupacionPorDia, limpiarTexto, titulo, urlIcs, ventanaHabil, epochBogota, camposBogota, pascua, festivosColombia, esFestivo, diasDelMes, actualizarUso, franjasCompactas, origenDe, tipoDe, cargarClasificacion, conClasificacion, clasificarOcupado, usoVacio, escribirUso, leerUso };
