const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, cuentasViaje, quienPagaLaProxima, PROXIMA_MINIMO } = require("../logica.js");

let reloj = 0;
const gasto = (id, valor, { pagador, entre, partes } = {}) => crearGasto({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Cena", cuando: ++reloj, categoria: "comida", pagador, entre, partes,
});
const proxima = (gastos, personas = 3, saldados = []) => quienPagaLaProxima(cuentasViaje(gastos, personas, saldados));

test("le toca a quien más por debajo va de lo suyo", () => {
  // Tocan a 40: tú pusiste 90, Ana 30 y Luis nada.
  assert.deepEqual(proxima([gasto("a", 90), gasto("b", 30, { pagador: 1 })]), { i: 2, falta: 40 });
  // Y si el que va por debajo eres tú, te toca a ti.
  assert.deepEqual(proxima([gasto("a", 60, { pagador: 1 }), gasto("b", 60, { pagador: 2 })]), { i: 0, falta: 40 });
});

test("en paz no le toca a nadie", () => {
  assert.equal(proxima([gasto("a", 30), gasto("b", 30, { pagador: 1 }), gasto("c", 30, { pagador: 2 })]), null);
  // Un céntimo de diferencia por el reparto no cuenta.
  assert.equal(proxima([gasto("a", 10), gasto("b", 10, { pagador: 1 }), gasto("c", 10.01, { pagador: 2 })]), null);
  assert.ok(PROXIMA_MINIMO > 0.01);
});

test("lo que ya os habéis dado cuenta", () => {
  const saldados = [{ id: "s", de: 2, a: 0, importe: 40, to: "EUR", cuando: 1 }];
  // Luis ya te dio sus 40: ahora va por debajo Ana, con 10.
  assert.deepEqual(proxima([gasto("a", 90), gasto("b", 30, { pagador: 1 })], 3, saldados), { i: 1, falta: 10 });
});

test("con los que no entran y con los pesos", () => {
  // El museo solo de Ana y tuyo, que pagaste tú: Luis no tiene nada pendiente.
  assert.deepEqual(proxima([gasto("a", 40, { entre: [0, 1] })]), { i: 1, falta: 20 });
  // Ana cuenta doble: de 80, le tocan 40 y a Luis 20.
  assert.deepEqual(proxima([gasto("a", 80, { partes: { 1: 2 } })]), { i: 1, falta: 40 });
});

test("sin cuentas, nada", () => {
  assert.equal(quienPagaLaProxima(null), null);
  assert.equal(proxima([gasto("a", 90)], 1), null);
  assert.equal(proxima([], 3), null);
});
