'use strict';
/* Pruebas de la publicación en Firebase Hosting, que solo lleva a la página en
   VisorSIF: el token de Google, la API de Hosting, la redirección, la lista
   permitida, la revisión de lo publicado, la verificación en la dirección y el
   flujo «Publicar aplicación». Lo que publica GitHub Pages
   (la página del botón) lo revisa scripts/test/github-pages.test.js. No salen
   a internet: cada prueba usa un «fetch» simulado que responde como Google.
   Adaptadas del kit del traspaso (versión 2, ParticipacionLogistica).

   Uso:  node --test scripts/test/*.test.js */

const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { armarJWT, tokenDeAcceso } = require('../token-google');
const { estadoSitio, apagarSitio, limitarVersiones, revisarPublicado } = require('../hosting');
const { archivosPublicables, prepararPublicacion, permitido, permitidoAntes, LISTA_PERMITIDA, PAGINA_ANTERIOR, ORIGEN } = require('../preparar-publicacion');
const { rutasEsperadas, verificar } = require('../verificar-publicacion');

const RAIZ = path.join(__dirname, '..', '..');
const NUEVA = 'https://ca-visorsif-frontend.happydesert-bc6f24d1.eastus2.azurecontainerapps.io/salas';
const leer = (rel) => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

/* ===== Utilidades ===== */

function respuesta(estado, cuerpo, encabezados = {}) {
  const mapa = new Map(Object.entries(encabezados).map(([k, v]) => [k.toLowerCase(), v]));
  return { status: estado, ok: estado >= 200 && estado < 300, json: async () => cuerpo,
           headers: { get: (k) => mapa.get(String(k).toLowerCase()) || null } };
}

/* fetch simulado: cada regla es [prueba(url, opciones), respuesta]. Anota las llamadas. */
function simulado(reglas) {
  const llamadas = [];
  const pedir = async (url, opciones = {}) => {
    llamadas.push({ url: String(url), metodo: opciones.method || 'GET', cuerpo: opciones.body });
    for (const [prueba, r] of reglas) if (prueba(String(url), opciones)) return typeof r === 'function' ? r(String(url), opciones) : r;
    throw new Error('URL no simulada: ' + url);
  };
  pedir.llamadas = llamadas;
  return pedir;
}

/* ===== Token de Google ===== */

test('el JWT de la cuenta de servicio se firma con RS256 y la llave privada', () => {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const cred = { client_email: 'cuenta@proyecto.iam.gserviceaccount.com', private_key_id: 'abc',
                 private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
  const jwt = armarJWT(cred, 1000);
  const [cab, datos, firma] = jwt.split('.');
  const decodificar = (x) => JSON.parse(Buffer.from(x.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
  assert.deepStrictEqual(decodificar(cab), { alg: 'RS256', typ: 'JWT', kid: 'abc' });
  const d = decodificar(datos);
  assert.strictEqual(d.iss, cred.client_email);
  assert.strictEqual(d.scope, 'https://www.googleapis.com/auth/cloud-platform');
  assert.strictEqual(d.aud, 'https://oauth2.googleapis.com/token');
  assert.strictEqual(d.exp - d.iat, 3600);
  const ok = crypto.createVerify('RSA-SHA256').update(`${cab}.${datos}`)
    .verify(publicKey, Buffer.from(firma.replace(/-/g, '+').replace(/_/g, '/'), 'base64'));
  assert.ok(ok, 'la firma debe verificarse con la llave pública');
});

test('el token se pide con el JWT y un error de Google no muestra la llave', async () => {
  const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const pem = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const cred = { client_email: 'c@p.iam.gserviceaccount.com', private_key: pem };
  const bien = simulado([[(u) => u.includes('oauth2'), respuesta(200, { access_token: 'tok-123' })]]);
  assert.strictEqual(await tokenDeAcceso(cred, bien), 'tok-123');
  assert.match(bien.llamadas[0].cuerpo, /grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer/);
  const mal = simulado([[(u) => u.includes('oauth2'), respuesta(400, { error: 'invalid_grant' })]]);
  await assert.rejects(tokenDeAcceso(cred, mal), (e) => {
    assert.match(e.message, /invalid_grant/);
    assert.ok(!e.message.includes('PRIVATE KEY'));
    return true;
  });
});

/* ===== API de Hosting ===== */

test('Hosting: estado, apagado con SITE_DISABLE y versiones guardadas', async () => {
  const pedir = simulado([
    [(u) => u.endsWith('/sites/sitio-x/channels/live'), respuesta(200, { release: { type: 'DEPLOY' } })],
    [(u, o) => u.endsWith('/sites/sitio-x/releases') && o.method === 'POST', respuesta(200, {})],
    [(u, o) => u.includes('/config?updateMask=maxVersions') && o.method === 'PATCH', respuesta(200, { maxVersions: 20 })]
  ]);
  assert.strictEqual(await estadoSitio('t', 'sitio-x', pedir), 'encendido');
  await apagarSitio('t', 'sitio-x', 'prueba', pedir);
  const post = pedir.llamadas.find(l => l.metodo === 'POST');
  assert.deepStrictEqual(JSON.parse(post.cuerpo), { type: 'SITE_DISABLE', message: 'prueba' });
  assert.strictEqual(await limitarVersiones('t', 'sitio-x', 20, pedir), 20);
  assert.deepStrictEqual(JSON.parse(pedir.llamadas.find(l => l.metodo === 'PATCH').cuerpo), { maxVersions: 20 });

  const apagado = simulado([[(u) => u.endsWith('/sites/s/channels/live'), respuesta(200, { release: { type: 'SITE_DISABLE' } })]]);
  assert.strictEqual(await estadoSitio('t', 's', apagado), 'apagado');
  const sinSitio = simulado([[() => true, respuesta(404, {})]]);
  assert.strictEqual(await estadoSitio('t', 's', sinSitio), 'sin sitio');
  const sinPublicar = simulado([[(u) => u.endsWith('/channels/live'), respuesta(200, { name: 'sites/s/channels/live' })]]);
  assert.strictEqual(await estadoSitio('t', 's', sinPublicar), 'sin sitio');
  // El estado sale del canal en vivo, nunca del listado de publicaciones (no garantiza el orden).
  assert.ok(![pedir, apagado, sinPublicar].some(f => f.llamadas.some(l => /\/releases\?/.test(l.url))));
});

/* ===== Configuración de Firebase Hosting ===== */

test('firebase.json lleva cualquier ruta a VisorSIF con un 301 y publica solo publicar/, con los encabezados del kit', () => {
  const config = JSON.parse(leer('firebase.json'));
  const hosting = config.hosting;
  // Firebase publica SOLO la carpeta que arma la lista permitida, nunca la raíz:
  // en Actions la raíz tiene el archivo de credenciales gha-creds-*.json.
  assert.strictEqual(hosting.public, 'publicar');
  assert.strictEqual(hosting.site, 'salas-piso9-med');
  for (const patron of ['**/.*', '**/.*/**', '**/node_modules/**', '**/*.md']) assert.ok(hosting.ignore.includes(patron), patron);
  const encabezados = hosting.headers.find(h => h.source === '**').headers.map(h => `${h.key}: ${h.value}`);
  assert.ok(encabezados.includes('Cache-Control: no-cache'), 'un 301 guardado en el navegador seguiría llevando al destino viejo si cambia');
  assert.ok(encabezados.includes('X-Content-Type-Options: nosniff'));
  assert.ok(encabezados.includes('Referrer-Policy: strict-origin-when-cross-origin'));
  // Sin archivos de enlaces de apps móviles (.well-known/…): no hay apps.
  assert.strictEqual(hosting.appAssociation, 'NONE');
  // Una sola regla para todo el sitio, también para la portada. Firebase la aplica antes de
  // buscar un archivo y agrega al destino la ?consulta; el #ancla la conserva el navegador.
  assert.deepStrictEqual(hosting.redirects, [{ source: '**', destination: NUEVA, type: 301 }]);
  assert.ok(!hosting.rewrites);
  // Solo Hosting: la página no usa Firestore, funciones ni otros servicios de Firebase.
  assert.deepStrictEqual(Object.keys(config), ['hosting']);
  const rc = JSON.parse(leer('.firebaserc'));
  assert.strictEqual(rc.projects.default, 'salas-piso9-med');
  assert.match(leer('.gitignore'), /^publicar\/$/m);
});

/* ===== Lista permitida ===== */

test('solo se publica la página de respaldo, que lleva a VisorSIF y no carga nada', () => {
  assert.deepStrictEqual(LISTA_PERMITIDA, ['index.html']);
  assert.deepStrictEqual(archivosPublicables(RAIZ), LISTA_PERMITIDA, 'la página de respaldo existe');
  for (const rel of ['config.js', 'disponibilidad.js', 'uso.js', 'app.js']) assert.ok(!permitido(rel), `${rel} ya no se publica`);
  const html = leer(`${ORIGEN}/index.html`);
  assert.ok(html.includes(`<a href="${NUEVA}">`), 'el enlace nuevo');
  assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${NUEVA}">`));
  assert.strictEqual(html.match(/https?:\/\//g).length, 2, 'ninguna otra dirección');
  assert.ok(!/<(script|link|img|iframe|style)\b|\bsrc=|url\(/.test(html), 'no carga nada');
  assert.match(html, /<meta name="robots" content="noindex">/);
});

test('publicar/ se arma desde cero solo con la lista: deja por fuera credenciales, registros, documentación y ocultos', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'publicar-'));
  const crear = (rel, texto = rel) => { fs.mkdirSync(path.dirname(path.join(tmp, rel)), { recursive: true }); fs.writeFileSync(path.join(tmp, rel), texto); };
  for (const rel of [`${ORIGEN}/index.html`, `${ORIGEN}/otro.html`, ...PAGINA_ANTERIOR, 'gha-creds-0123456789abcdef.json', 'publicacion.log', 'README.md',
                     'docs/correo-anuncio.html', 'btn-centrado-1280.png', 'firebase.json', '.firebaserc', '_config.yml',
                     'scripts/hosting.js', 'scripts/actualizar-disponibilidad.js', '.git/config', '.github/workflows/w.yml',
                     '.oculto.js', 'github-pages/index.html']) crear(rel);
  const esperado = ['index.html'];
  assert.deepStrictEqual(archivosPublicables(tmp), esperado);
  crear('publicar/sobrante-de-antes.json');
  assert.deepStrictEqual(prepararPublicacion(tmp), esperado);
  assert.deepStrictEqual(fs.readdirSync(path.join(tmp, 'publicar')).sort(), esperado, 'publicar/ se rehace desde cero');
  assert.strictEqual(fs.readFileSync(path.join(tmp, 'publicar', 'index.html'), 'utf8'), `${ORIGEN}/index.html`, 'sale la de respaldo, no la página anterior');
  // Un archivo de la lista que falta es un error, aunque la página anterior siga en la raíz.
  fs.rmSync(path.join(tmp, ORIGEN, 'index.html'));
  assert.throws(() => prepararPublicacion(tmp), /Faltan archivos de la lista permitida: index\.html/);
  fs.rmSync(tmp, { recursive: true, force: true });
});

/* ===== Revisión de lo publicado por la API ===== */

const V = 'sites/s/versions';
function hostingConVersiones(archivos, enVivo) {
  return simulado([
    [(u) => u.endsWith('/sites/s/channels/live'), respuesta(200, { release: enVivo })],
    [(u) => u.includes('/sites/s/versions?pageSize=100'), respuesta(200, { versions: Object.keys(archivos).map(name => ({ name, status: 'FINALIZED' })) })],
    [(u) => u.includes('/files?pageSize=100'), (u) => respuesta(200, { files: archivos[Object.keys(archivos).find(k => u.includes(`/${k}/files`))].map(p => ({ path: p })) })],
    [(u, o) => o.method === 'DELETE', respuesta(200, {})]
  ]);
}

test('revisar lo publicado: borra versiones viejas con archivos ajenos, conserva las de la página anterior y no toca la actual', async () => {
  const archivos = { [`${V}/actual`]: ['/index.html'], [`${V}/filtrada`]: ['/index.html', '/gha-creds-0a1b.json', '/publicacion.log'],
                     [`${V}/vieja-buena`]: PAGINA_ANTERIOR.map(f => '/' + f) };
  const pedir = hostingConVersiones(archivos, { type: 'DEPLOY', version: { name: `${V}/actual` } });
  const r = await revisarPublicado('t', 's', permitido, pedir, permitidoAntes);
  assert.strictEqual(r.actual, `${V}/actual`);
  assert.strictEqual(r.publicados, 1);
  assert.deepStrictEqual(r.ajenosActual, []);
  assert.deepStrictEqual(r.borradas, [{ version: `${V}/filtrada`, ajenos: ['gha-creds-0a1b.json', 'publicacion.log'] }]);
  assert.deepStrictEqual(r.revisadas.map(v => [v.version, v.archivos, v.ajenos]),
    [[`${V}/filtrada`, 3, 2], [`${V}/vieja-buena`, 7, 0]]);
  const borrados = pedir.llamadas.filter(l => l.metodo === 'DELETE').map(l => l.url);
  assert.deepStrictEqual(borrados, [`https://firebasehosting.googleapis.com/v1beta1/${V}/filtrada`]);
});

test('revisar lo publicado: avisa si la versión que se sirve tiene un archivo ajeno, también uno de la página anterior', async () => {
  const archivos = { [`${V}/v1`]: ['/index.html', '/README.md', '/disponibilidad.js'] };
  const pedir = hostingConVersiones(archivos, { type: 'DEPLOY', version: { name: `${V}/v1` } });
  const r = await revisarPublicado('t', 's', permitido, pedir, permitidoAntes);
  assert.deepStrictEqual(r.ajenosActual, ['README.md', 'disponibilidad.js']);
  assert.ok(!pedir.llamadas.some(l => l.metodo === 'DELETE'), 'la versión que se sirve no se borra: se apaga el sitio');
});

test('revisar lo publicado: acepta los dos archivos que agrega Firebase Hosting y nada más bajo __/', async () => {
  const archivos = { [`${V}/actual`]: ['/index.html', '/__/firebase/init.js', '/__/firebase/init.json'],
                     [`${V}/vieja`]: ['/index.html', '/__/firebase/init.js', '/__/firebase/init.json'],
                     [`${V}/rara`]: ['/index.html', '/__/firebase/otro.js'] };
  const pedir = hostingConVersiones(archivos, { type: 'DEPLOY', version: { name: `${V}/actual` } });
  const r = await revisarPublicado('t', 's', permitido, pedir);
  assert.strictEqual(r.publicados, 3);
  assert.deepStrictEqual(r.ajenosActual, [], 'la versión en vivo queda encendida');
  assert.deepStrictEqual(r.borradas, [{ version: `${V}/rara`, ajenos: ['__/firebase/otro.js'] }], 'la vieja buena se guarda para volver atrás');
});

test('revisar lo publicado con el sitio apagado: revisa y limpia todas las versiones', async () => {
  const archivos = { [`${V}/nueva`]: ['/index.html', '/app.js'], [`${V}/filtrada`]: ['/index.html', '/gha-creds-0a1b.json'] };
  // Lo que está en vivo es la publicación de apagado: no hay versión que proteger.
  const pedir = hostingConVersiones(archivos, { type: 'SITE_DISABLE' });
  const r = await revisarPublicado('t', 's', permitido, pedir, permitidoAntes);
  assert.strictEqual(r.actual, null);
  assert.deepStrictEqual(r.ajenosActual, []);
  assert.deepStrictEqual(r.borradas, [{ version: `${V}/filtrada`, ajenos: ['gha-creds-0a1b.json'] }]);
  assert.ok(!pedir.llamadas.some(l => /\/releases\?/.test(l.url)), 'la versión en vivo sale del canal, no del listado');
});

/* ===== Verificación en la dirección publicada ===== */

test('la verificación revisa la portada, la página anterior y todo lo demás del repositorio', () => {
  const rutas = rutasEsperadas(RAIZ);
  assert.strictEqual(rutas[0], '', 'la portada');
  for (const rel of [...PAGINA_ANTERIOR, 'README.md', 'docs/correo-anuncio.html', 'btn-centrado-1280.png', 'firebase.json', '.firebaserc',
                     '.gitignore', '_config.yml', '.git/config', '.git/HEAD', 'publicacion.log', 'assets/css/style.css',
                     '.github/workflows/publicar-aplicacion.yml', '.github/workflows/disponibilidad.yml',
                     'scripts/actualizar-disponibilidad.js', 'scripts/publicar-disponibilidad.sh',
                     'scripts/hosting.js', 'scripts/comunes.js', 'scripts/token-google.js', 'scripts/preparar-publicacion.js',
                     'scripts/verificar-publicacion.js', 'scripts/test/publicacion.test.js', 'scripts/test/disponibilidad.test.js',
                     'github-pages/index.html', 'github-pages/404.html', 'firebase-hosting/index.html']) {
    assert.ok(rutas.includes(rel), `${rel} debe revisarse`);
  }
  assert.ok(!rutas.some(r => /^gha-creds-/.test(r)), 'el nombre de la credencial de Actions no se pide ni se registra');
  assert.ok(!rutas.some(r => r.startsWith('publicar/')));
});

test('la verificación falla si algo no redirige a VisorSIF, se pierde la consulta o falta el encabezado sin caché', async () => {
  const rutas = ['', 'README.md', 'scripts/test/publicacion.test.js'];
  const kit = { 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' };
  const revisar = (...reglas) => { const pedir = simulado(reglas); return verificar('https://sitio.web.app', rutas, pedir).then(r => ({ ...r, llamadas: pedir.llamadas })); };
  // Como responde Firebase: un 301 al destino fijo, con la ?consulta de la dirección pedida.
  const firebase = (u) => respuesta(301, null, { ...kit, location: NUEVA + new URL(u).search });
  const todo = () => true;

  let r = await revisar([todo, firebase]);
  assert.deepStrictEqual(r.fallas, []);
  assert.strictEqual(r.revisadas, 4);
  assert.deepStrictEqual(r.llamadas.map(l => l.url.replace('https://sitio.web.app', '')), ['/?a=1', '/', '/README.md', '/scripts/test/publicacion.test.js']);

  // Un archivo que se ve.
  r = await revisar([(u) => u.endsWith('.md'), respuesta(200, null, kit)], [todo, firebase]);
  assert.deepStrictEqual(r.fallas, [`/README.md debería redirigir (301) a ${NUEVA} y respondió 200`]);
  // El sitio apagado, una redirección temporal y otro destino.
  for (const [estado, location] of [[404, ''], [302, NUEVA], [301, 'https://salas-piso9-med.web.app/']]) {
    r = await revisar([todo, respuesta(estado, null, { ...kit, location })]);
    assert.strictEqual(r.fallas.length, 4, `${estado} hacia ${location}`);
  }
  // La consulta del enlace viejo se pierde.
  r = await revisar([todo, respuesta(301, null, { ...kit, location: NUEVA })]);
  assert.deepStrictEqual(r.fallas, [`/?a=1 debería redirigir (301) a ${NUEVA}?a=1 y respondió 301 hacia ${NUEVA}`]);
  // Sin los encabezados de firebase.json.
  r = await revisar([todo, (u) => respuesta(301, null, { location: NUEVA + new URL(u).search })]);
  assert.strictEqual(r.fallas.length, 2);
  assert.ok(r.fallas.some(f => f.includes('no-cache')) && r.fallas.some(f => f.includes('nosniff')));
});

/* ===== Flujo «Publicar aplicación» ===== */

test('el flujo arma publicar/ antes de autenticarse y publica solo Hosting con versión fija', () => {
  const flujo = leer('.github/workflows/publicar-aplicacion.yml');
  const pos = (texto) => { const i = flujo.indexOf(texto); assert.ok(i >= 0, `falta «${texto}» en el flujo`); return i; };
  assert.ok(pos('node scripts/preparar-publicacion.js') < pos('google-github-actions/auth@'),
    'publicar/ debe quedar lista ANTES de que la autenticación deje la credencial en la carpeta de trabajo');
  assert.ok(pos('node --test scripts/test/*.test.js') < pos('google-github-actions/auth@'));
  assert.ok(pos('google-github-actions/auth@') < pos('firebase-tools@'));
  assert.match(flujo, /persist-credentials: false/);
  // La cabeza de main, también cuando lo llama «Actualizar disponibilidad» después de subir datos.
  assert.match(flujo, /uses: actions\/checkout@v\d+\n\s+with:\n\s+ref: main\n\s+persist-credentials: false/);
  assert.match(flujo, /node-version: '22'/);
  assert.match(flujo, /^permissions:\n {2}contents: read$/m);
  // Una publicación a la vez: la concurrencia va en el trabajo, para que valga también al llamarlo.
  assert.match(flujo, /^ {4}concurrency:\n {6}group: publicar-aplicacion\n {6}cancel-in-progress: false$/m);
  assert.ok(!/^concurrency:/m.test(flujo), 'sin concurrencia a nivel del flujo (se trabaría con la del trabajo)');
  assert.match(flujo, /timeout-minutes: \d+/);
  assert.match(flujo, /firebase-tools@\d+\.\d+\.\d+ deploy --only hosting/, 'versión fija y solo Hosting');
  assert.match(flujo, /--project salas-piso9-med/);
  assert.match(flujo, /--message "main \$\(git rev-parse --short HEAD\)"/, 'el mensaje nombra lo que de verdad se publicó');
  assert.match(flujo, /found \[0-9\]\+ files/, 'freno por conteo');
  assert.match(flujo, /hosting\.js apagar salas-piso9-med/);
  assert.match(flujo, /if \[ "\$sitio" != "salas-piso9-med" \]/, 'comprueba el sitio publicado');
  assert.match(flujo, /hosting\.js versiones "\$\{\{ steps\.publicar\.outputs\.sitio \}\}" 20/);
  assert.match(flujo, /hosting\.js revisar/);
  assert.match(flujo, /verificar-publicacion\.js "\$\{\{ steps\.publicar\.outputs\.url \}\}"/);
  assert.match(flujo, /workflow_dispatch:/);
  assert.match(flujo, /workflow_call:\n\s+secrets:\n\s+FIREBASE_SERVICE_ACCOUNT:\n\s+required: true/);
  // Un cambio en la redirección, en la página de respaldo o en los scripts vuelve a publicar; uno en
  // la página anterior, que ya no se publica, no.
  const rutas = [...flujo.matchAll(/^ {6}- '([^']+)'$/gm)].map(m => m[1]);
  assert.ok(!rutas.some(permitidoAntes));
  for (const rel of [...LISTA_PERMITIDA.map(f => `${ORIGEN}/${f}`), 'firebase.json', '.firebaserc', '.github/workflows/publicar-aplicacion.yml',
                     'scripts/preparar-publicacion.js', 'scripts/verificar-publicacion.js', 'scripts/hosting.js',
                     'scripts/token-google.js', 'scripts/comunes.js', 'scripts/test/publicacion.test.js']) {
    assert.ok(rutas.includes(rel), `${rel} debe disparar la publicación`);
  }
});

test('«Actualizar disponibilidad» llama a «Publicar aplicación» cada vez que sube datos', () => {
  const flujo = leer('.github/workflows/disponibilidad.yml');
  // Los push hechos con el GITHUB_TOKEN no disparan otros flujos: sin esta llamada, los datos
  // nuevos no llegarían a Firebase Hosting.
  for (const [trabajo, previo, salida] of [['publicar', 'actualizar', 'actualizar'], ['publicar-releido', 'releer', 'releer']]) {
    const i = flujo.indexOf(`\n  ${trabajo}:\n`);
    assert.ok(i >= 0, `falta el trabajo ${trabajo}`);
    const cuerpo = flujo.slice(i, flujo.indexOf('\n\n', i + 1) === -1 ? undefined : flujo.indexOf('\n\n', i + 1));
    assert.match(cuerpo, new RegExp(`needs: ${previo}\\n`));
    assert.match(cuerpo, new RegExp(`if: \\$\\{\\{ !cancelled\\(\\) && needs\\.${salida}\\.outputs\\.subido == 'true' \\}\\}`));
    assert.match(cuerpo, /permissions:\n {6}contents: read/);
    assert.match(cuerpo, /uses: \.\/\.github\/workflows\/publicar-aplicacion\.yml/);
    // Solo el secreto de la cuenta de servicio, no todos los del repositorio.
    assert.match(cuerpo, /secrets:\n {6}FIREBASE_SERVICE_ACCOUNT: \$\{\{ secrets\.FIREBASE_SERVICE_ACCOUNT \}\}/);
  }
  assert.ok(!/secrets: inherit/.test(flujo));
  assert.match(flujo, /outputs:\n {6}subido: \$\{\{ steps\.leer\.outputs\.subido \}\}/);
  assert.match(flujo, /outputs:\n {6}subido: \$\{\{ steps\.releer\.outputs\.subido \}\}/);
  // La segunda lectura sigue siendo solo para el aviso del flujo de reservas.
  assert.match(flujo, /releer:\n {4}needs: actualizar\n {4}if: \$\{\{ !cancelled\(\) && github\.event_name == 'repository_dispatch' && github\.event\.action == 'actualizar-disponibilidad' \}\}/);
});
