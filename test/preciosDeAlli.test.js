const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, preciosDeAlli, PRECIOS_ALLI_MAX } = require("../logica.js");

let reloj = 0;
const g = (concepto, cantidad, { from = "JPY", categoria = "comida", id = `g${++reloj}`, fijo } = {}) => crearGasto({
  id, from, to: "EUR", cantidad, valor: cantidad / 160, concepto, cuando: ++reloj, categoria, fijo,
});

test("lo que más has comprado allí, con la mediana y de todos los viajes", () => {
  const japon = { id: "a", gastos: [g("Café", 450), g("café", 500), g("Metro", 210), g("Café ", 4000)] };
  const otro = { id: "b", gastos: [g("Metro", 230), g("Metro", 210), g("Ramen", 1200)] };
  const r = preciosDeAlli([japon, otro], "JPY");
  assert.deepEqual(r.map((p) => [p.concepto, p.precio, p.veces]), [["Metro", 210, 3], ["Café", 500, 3]]);
  assert.equal(r[0].code, "JPY");
});

test("solo lo pagado en esa divisa, y sin hotel, fijos ni noches repartidas", () => {
  const viaje = { id: "a", gastos: [
    g("Café", 3, { from: "USD" }), g("Café", 3, { from: "USD" }),
    g("Hotel", 9000, { categoria: "alojamiento" }), g("Hotel", 9000, { categoria: "alojamiento" }),
    g("Vuelo", 90000, { fijo: true }), g("Vuelo", 90000, { fijo: true }),
    g("Ryokan", 20000, { id: "r-1" }), g("Ryokan", 20000, { id: "r-2" }),
  ] };
  assert.deepEqual(preciosDeAlli([viaje], "JPY"), []);
  assert.equal(preciosDeAlli([viaje], "USD")[0].concepto, "Café");
});

test("lo que compraste una vez no dice qué es normal", () => {
  assert.deepEqual(preciosDeAlli([{ id: "a", gastos: [g("Kimono", 30000)] }], "JPY"), []);
});

test("como mucho cuatro, y con datos raros, nada", () => {
  const gastos = ["A", "B", "C", "D", "E"].flatMap((c) => [g(c, 100), g(c, 100)]);
  assert.equal(preciosDeAlli([{ id: "a", gastos }], "JPY").length, PRECIOS_ALLI_MAX);
  assert.deepEqual(preciosDeAlli(null, "JPY"), []);
  assert.deepEqual(preciosDeAlli([{ id: "a", gastos }], "XXX"), []);
});
