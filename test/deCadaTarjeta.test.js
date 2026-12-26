const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, deCadaTarjeta } = require("../logica.js");

let n = 0;
// valor con la comisión dentro, como los apunta el popup.
const gasto = (base, comision, extra = {}) => crearGasto({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: base * 160, valor: base * (1 + comision / 100), comision,
  concepto: "Taxi", cuando: Date.now(), pago: "tarjeta", ...extra,
});
const tarjetas = [{ nombre: "Revolut", comision: 0 }, { nombre: "BBVA", comision: 3 }];
const cerca = (a, b) => Math.abs(a - b) < 1e-9;

test("cada tarjeta con lo que pagaste y lo que se quedó el banco", () => {
  const r = deCadaTarjeta([gasto(100, 3), gasto(200, 0), gasto(50, 3)], tarjetas);
  assert.equal(r.to, "EUR");
  assert.deepEqual(r.filas.map((f) => [f.nombre, f.pct, f.n]), [["Revolut", 0, 1], ["BBVA", 3, 2]]);
  const bbva = r.filas[1];
  assert.ok(cerca(bbva.total, 154.5));
  assert.ok(cerca(bbva.comision, 4.5));
});

test("con la más barata en todo, lo que te habrías ahorrado", () => {
  const r = deCadaTarjeta([gasto(100, 3), gasto(200, 0)], tarjetas);
  assert.equal(r.barata.nombre, "Revolut");
  assert.ok(cerca(r.barata.ahorro, 3));
});

test("si ya pagaste todo con la barata, no hay nada que decir", () => {
  assert.equal(deCadaTarjeta([gasto(100, 0), gasto(30, 0)], tarjetas).barata, null);
  assert.equal(deCadaTarjeta([gasto(100, 3)], []).barata, null, "sin tarjetas apuntadas no sé cuál es la barata");
});

test("el efectivo va aparte, con lo del cajero", () => {
  const r = deCadaTarjeta([gasto(100, 3), { ...gasto(20, 0, { pago: "efectivo" }), alBce: 19 }], tarjetas);
  const efectivo = r.filas.find((f) => f.efectivo);
  assert.equal(efectivo.nombre, null);
  assert.equal(efectivo.pct, null);
  assert.ok(cerca(efectivo.comision, 1));
  assert.ok(cerca(r.barata.ahorro, 3), "el efectivo no cuenta para la tarjeta barata");
});

test("una comisión que ya no es de ninguna tarjeta sale sin nombre", () => {
  const r = deCadaTarjeta([gasto(100, 2)], tarjetas);
  assert.deepEqual(r.filas.map((f) => [f.nombre, f.pct]), [[null, 2]]);
});

test("solo la divisa que más pesa, y sin gastos nada", () => {
  const r = deCadaTarjeta([gasto(100, 3), gasto(5, 3, { to: "USD" })], tarjetas);
  assert.equal(r.filas[0].n, 1);
  assert.equal(deCadaTarjeta([], tarjetas), null);
});

test("con cashback, cada tarjeta dice lo que te devuelve y la barata lo tiene en cuenta", () => {
  // Revolut: un 1 % de comisión pero te devuelve el 2 %. BBVA: 0 % y nada.
  const mias = [{ nombre: "Revolut", comision: 1, devuelve: 2 }, { nombre: "BBVA", comision: 0 }];
  const r = deCadaTarjeta([gasto(100, 0), gasto(100, 1)], mias);
  const revolut = r.filas.find((f) => f.nombre === "Revolut");
  assert.ok(cerca(revolut.devuelto, 2.02));
  assert.equal(r.filas.find((f) => f.nombre === "BBVA").devuelto, undefined);
  // Con Revolut en todo: lo de BBVA habría costado 100 × (1,01 × 0,98 − 1) = −1,02.
  assert.equal(r.barata.nombre, "Revolut");
  assert.ok(cerca(r.barata.ahorro, 1.02));
});
