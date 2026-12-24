const { test } = require("node:test");
const assert = require("node:assert");
const { leerFacturada, textoFacturada, FACTURADAS, CABINAS, leerCabina, leerPeso } = require("../logica.js");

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
