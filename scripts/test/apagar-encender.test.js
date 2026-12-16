'use strict';
/* Flujo «Apagar o encender la página» (.github/workflows/apagar-encender.yml):
   que se corra solo a mano, que pause los datos antes de apagar (si no, la
   siguiente actualización vuelve a publicar la página), que apague con
   scripts/hosting.js en la fila de «Publicar aplicación» y que encender
   reanude los datos y publique con el flujo de siempre. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..', '..');
const flujo = fs.readFileSync(path.join(RAIZ, '.github/workflows/apagar-encender.yml'), 'utf8');

/* El texto de un trabajo: desde «  nombre:» hasta el siguiente trabajo. */
const trabajo = (nombre) => {
  const i = flujo.indexOf(`\n  ${nombre}:\n`);
  assert.ok(i >= 0, `falta el trabajo ${nombre}`);
  const resto = flujo.slice(i + 1);
  const fin = resto.slice(1).search(/\n {2}[a-z-]+:\n/);
  return fin === -1 ? resto : resto.slice(0, fin + 1);
};

test('se corre solo a mano, con «apagar» o «encender»', () => {
  const on = flujo.slice(flujo.indexOf('\non:\n'), flujo.indexOf('\npermissions:\n'));
  assert.match(on, /workflow_dispatch:/);
  assert.ok(!/\n {2}(push|schedule|repository_dispatch|workflow_call|pull_request)/.test(on), 'solo workflow_dispatch');
  assert.match(on, /type: choice\n\s+options:\n\s+- apagar\n\s+- encender/);
  assert.match(flujo, /^permissions:\n {2}actions: write\n {2}contents: read$/m);
});

test('apagar: primero pausa los datos y espera, después apaga en la fila de la publicación', () => {
  const pausar = trabajo('pausar');
  assert.match(pausar, /if: inputs\.accion == 'apagar'/);
  assert.match(pausar, /actions\/workflows\/disponibilidad\.yml\/disable/);
  assert.match(pausar, /\[ "\$estado" = "active" \]/, 'solo si no estaba ya deshabilitado');
  assert.match(pausar, /select\(\.status != "completed"\)/, 'espera las ejecuciones en curso');
  const apagar = trabajo('apagar');
  assert.match(apagar, /needs: pausar/);
  assert.match(apagar, /concurrency:\n {6}group: publicar-aplicacion\n {6}cancel-in-progress: false/);
  assert.match(apagar, /node scripts\/hosting\.js apagar salas-piso9-med "Apagado a mano\$\{MOTIVO:\+: \$MOTIVO\}"/);
  assert.match(apagar, /MOTIVO: \$\{\{ inputs\.motivo \}\}/);
  assert.match(apagar, /FIREBASE_SERVICE_ACCOUNT: \$\{\{ secrets\.FIREBASE_SERVICE_ACCOUNT \}\}/);
  assert.match(apagar, /persist-credentials: false/);
  assert.match(apagar, /Salas de reunión del piso 9/, 'comprueba que la página ya no se ve');
  assert.match(apagar, /\[ "\$codigo" != "301" \]/, 'y que la dirección ya no redirige');
});

test('el motivo nunca va pegado en un comando', () => {
  const lineasRun = flujo.split('\n').filter((l) => !/^\s*(#|MOTIVO:|description:)/.test(l));
  assert.ok(!lineasRun.some((l) => l.includes('inputs.motivo')), 'inputs.motivo solo en la variable MOTIVO');
});

test('encender: reanuda los datos, publica con «Publicar aplicación» y los pone al día', () => {
  const reanudar = trabajo('reanudar');
  assert.match(reanudar, /if: inputs\.accion == 'encender'/);
  assert.match(reanudar, /actions\/workflows\/disponibilidad\.yml\/enable/);
  const encender = trabajo('encender');
  assert.match(encender, /needs: reanudar/);
  assert.match(encender, /uses: \.\/\.github\/workflows\/publicar-aplicacion\.yml/);
  assert.match(encender, /secrets:\n {6}FIREBASE_SERVICE_ACCOUNT: \$\{\{ secrets\.FIREBASE_SERVICE_ACCOUNT \}\}/);
  assert.ok(!/secrets: inherit/.test(flujo), 'solo el secreto de la cuenta de servicio');
  const alDia = trabajo('ponerse-al-dia');
  assert.match(alDia, /needs: encender/);
  assert.match(alDia, /actions\/workflows\/disponibilidad\.yml\/dispatches" -f ref=main/);
});
