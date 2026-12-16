'use strict';
/* ============================================================================
   PREPARAR LA CARPETA publicar/ PARA FIREBASE HOSTING (lista permitida)
   ----------------------------------------------------------------------------
   Firebase Hosting publica la carpeta publicar/ (firebase.json → hosting.public).
   Este script la arma desde cero con un solo archivo, nombrado en
   LISTA_PERMITIDA: la página de respaldo de firebase-hosting/, con el enlace
   nuevo. La página de las salas vive en VisorSIF y la dirección de Firebase solo
   redirige allá («redirects» de firebase.json); el respaldo se vería únicamente
   si esa regla llegara a faltar.

   Nada más puede colarse: ni la página anterior y sus datos, ni la
   documentación (.md, docs/), ni firebase.json, ni scripts/, ni lo que GitHub
   Actions deja en la carpeta de trabajo (por ejemplo, el archivo de
   credenciales gha-creds-*.json que crea la autenticación de Google).

   Uso:  node scripts/preparar-publicacion.js        (deja publicar/ lista)

   Estructura del archivo:
     1. Lista permitida
     2. Copia
     3. Línea de comandos
   ============================================================================ */

const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ORIGEN = 'firebase-hosting';
const DESTINO = 'publicar';

/* ===== 1. Lista permitida ===== */

// En la carpeta firebase-hosting/.
const LISTA_PERMITIDA = ['index.html'];

// La página anterior, en la raíz del repositorio. Ya no se publica, pero la traen
// las versiones viejas que guarda Firebase: scripts/hosting.js las conserva, para
// poder volver atrás.
const PAGINA_ANTERIOR = [
  'index.html',
  'styles.css',
  'config.js',
  'app.js',
  'disponibilidad.js',            // horas ocupadas de cada sala (lo escribía la tarea programada)
  'uso.js',                       // historial de la pestaña Indicadores (lo escribía la tarea programada)
  'logo-alcaldia-medellin.png'
];

const permitido = (rel) => LISTA_PERMITIDA.includes(rel);
const permitidoAntes = (rel) => PAGINA_ANTERIOR.includes(rel);

/* Rutas de la lista que existen en firebase-hosting/, en orden. */
function archivosPublicables(raiz = RAIZ) {
  return LISTA_PERMITIDA
    .filter(rel => { try { return fs.statSync(path.join(raiz, ORIGEN, rel)).isFile(); } catch (e) { return false; } })
    .sort();
}

/* ===== 2. Copia ===== */

function prepararPublicacion(raiz = RAIZ) {
  // Un archivo de la lista que no está es un error, no un olvido silencioso.
  const lista = archivosPublicables(raiz);
  const faltan = LISTA_PERMITIDA.filter(rel => !lista.includes(rel));
  if (faltan.length) throw new Error(`Faltan archivos de la lista permitida: ${faltan.join(', ')}.`);
  const destino = path.join(raiz, DESTINO);
  fs.rmSync(destino, { recursive: true, force: true });
  fs.mkdirSync(destino, { recursive: true });
  for (const rel of lista) fs.copyFileSync(path.join(raiz, ORIGEN, rel), path.join(destino, rel));
  return lista;
}

/* ===== 3. Línea de comandos ===== */

if (require.main === module) {
  try {
    const lista = prepararPublicacion();
    console.log(`publicar/ lista con ${lista.length} archivo(s):`);
    for (const f of lista) console.log('  ' + f);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

module.exports = { archivosPublicables, prepararPublicacion, permitido, permitidoAntes, LISTA_PERMITIDA, PAGINA_ANTERIOR, ORIGEN, DESTINO };
