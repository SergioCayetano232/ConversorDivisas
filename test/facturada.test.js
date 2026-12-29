const { test } = require("node:test");
const assert = require("node:assert");
const { leerFacturada, textoFacturada, FACTURADAS, CABINAS, leerCabina, leerPeso, esMaletaPerdida, pasosMaletaPerdida } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee la aerolínea con sus nombres cortos y el peso si lo das", () => {
  assert.deepEqual(leerFacturada("facturada ryanair"), { aerolinea: "ryanair", kg: null });
  assert.deepEqual(leerFacturada("maleta facturada Iberia 18"), { aerolinea: "iberia", kg: 18 });
  assert.deepEqual(leerFacturada("equipaje facturado ba 23,5 kg"), { aerolinea: "britishairways", kg: 23.5 });
  assert.equal(leerFacturada("checked bag easyjet 50 lb").kg.toFixed(1), "22.7");
  assert.deepEqual(leerFacturada("hold luggage wizz air"), { aerolinea: "wizz", kg: null });
});

test("una que no tengo, o sin aerolínea", () => {
  assert.deepEqual(leerFacturada("facturada volotea"), { aerolinea: null, kg: null });
  assert.match(textoFacturada(leerFacturada("facturada volotea")), /Ryanair.*British Airways/);
  assert.equal(leerFacturada("facturada"), null);
  assert.equal(leerFacturada("ryanair 20 kg"), null);
});

test("no se cruza con cd cabina ni con los kilos sueltos", () => {
  assert.equal(leerCabina("facturada ryanair"), null);
  assert.equal(leerFacturada("cabina ryanair"), null);
  assert.equal(leerPeso("facturada ryanair 24kg"), null);
});

test("todas las aerolíneas son de las de cd cabina", () => {
  for (const clave of Object.keys(FACTURADAS)) assert.ok(CABINAS[clave], clave);
});

test("dice si entra, si te pasas o si no la dejan ni pagando", () => {
  assert.match(textoFacturada(leerFacturada("facturada ryanair 20")), /20 kg y 119×119×81 cm.*tus 20 kg entran/);
  assert.match(textoFacturada(leerFacturada("facturada ryanair 24kg")), /se pasan 4 kg/);
  assert.match(textoFacturada(leerFacturada("facturada iberia")), /158 cm sumando/);
  assert.match(textoFacturada(leerFacturada("facturada easyjet 35")), /pasan de 32/);
  assert.match(textoFacturada(leerFacturada("facturada klm")), /se paga aparte.*su web/);
});

test("maleta perdida: también rota o con retraso, sin pisar las otras maletas", () => {
  for (const t of ["maleta perdida", "Maleta rota", "equipaje dañado", "maleta retrasada", "lost luggage", "damaged bag", "maleta perdida 3"]) {
    assert.ok(esMaletaPerdida(t), t);
  }
  for (const t of ["maleta", "maleta facturada ryanair", "tarjeta perdida", "", undefined]) assert.ok(!esMaletaPerdida(t), String(t));
});

test("maleta perdida: el parte lo primero, y los plazos y el tope", () => {
  ponerIdioma("es");
  const pasos = pasosMaletaPerdida();
  assert.match(pasos[0], /PIR/);
  assert.match(pasos[2], /7 días si llega rota, 21/);
  assert.match(pasos[3], /1\.519 DEG, unos 1\.800 €/);
  ponerIdioma("en");
  assert.match(pasosMaletaPerdida()[3], /1,519 SDR/);
  ponerIdioma("es");
});
