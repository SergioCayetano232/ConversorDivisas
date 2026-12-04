const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, repartoHabitual, topesSugeridos } = require("../logica.js");

let n = 0;
const gasto = (valor, categoria, extra = {}) => crearGasto({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "x", cuando: Date.now(), categoria, ...extra,
});
// Cinco gastos con este reparto: 60 comida, 30 transporte, 10 ocio.
const viaje = (id, extra = []) => ({
  id, gastos: [gasto(30, "comida"), gasto(30, "comida"), gasto(15, "transporte"), gasto(15, "transporte"), gasto(10, "ocio"), ...extra],
});
const cerca = (a, b) => Math.abs(a - b) < 1e-9;

test("la parte de cada categoría en tus otros viajes", () => {
  const r = repartoHabitual({ activo: "nuevo", lista: [{ id: "nuevo", gastos: [] }, viaje("a")] }, "EUR");
  assert.equal(r.viajes, 1);
  assert.ok(cerca(r.partes.comida, 0.6));
  assert.ok(cerca(r.partes.transporte, 0.3));
  assert.ok(cerca(r.partes.ocio, 0.1));
});

test("con varios, la mediana, y siempre suman uno", () => {
  const caro = { id: "c", gastos: [gasto(400, "alojamiento"), gasto(30, "comida"), gasto(30, "comida"), gasto(20, "ocio"), gasto(20, "ocio")] };
  const r = repartoHabitual({ activo: "nuevo", lista: [viaje("a"), viaje("b"), caro], archivados: [] }, "EUR");
  assert.equal(r.viajes, 3);
  const suma = Object.values(r.partes).reduce((s, x) => s + x, 0);
  assert.ok(cerca(suma, 1));
  assert.equal(r.partes.alojamiento, undefined, "un viaje con hotel no hace que todos lo lleven");
});

test("los archivados cuentan, el abierto no", () => {
  const r = repartoHabitual({ activo: "a", lista: [viaje("a")], archivados: [viaje("z")] }, "EUR");
  assert.equal(r.viajes, 1);
  assert.equal(repartoHabitual({ activo: "a", lista: [viaje("a")] }, "EUR"), null);
});

test("lo pagado aparte, las devoluciones y otras divisas no cuentan", () => {
  const raro = viaje("a", [gasto(900, "transporte", { fijo: true }), gasto(500, "compras", { to: "USD" })]);
  const r = repartoHabitual({ activo: "x", lista: [raro] }, "EUR");
  assert.ok(cerca(r.partes.comida, 0.6));
  assert.equal(r.partes.compras, undefined);
});

test("con menos de cinco gastos un viaje no dice nada", () => {
  const corto = { id: "a", gastos: [gasto(10, "comida"), gasto(10, "comida")] };
  assert.equal(repartoHabitual({ activo: "x", lista: [corto] }, "EUR"), null);
});

test("lo que apenas pesa no lleva tope", () => {
  const conCafe = viaje("a", [gasto(1, "compras")]);
  assert.equal(repartoHabitual({ activo: "x", lista: [conCafe] }, "EUR").partes.compras, undefined);
});

test("los topes para un presupuesto, redondos", () => {
  const r = repartoHabitual({ activo: "x", lista: [viaje("a")] }, "EUR");
  assert.deepEqual(topesSugeridos(r, 700), { comida: 420, transporte: 210, ocio: 70 });
  assert.deepEqual(topesSugeridos(r, 1234), { comida: 740, transporte: 370, ocio: 120 });
  assert.deepEqual(topesSugeridos(r, 0), {});
  assert.deepEqual(topesSugeridos(null, 700), {});
});
