const { test } = require("node:test");
const assert = require("node:assert");
const { sumarConversiones } = require("../logica.js");

const c = (from, to, cantidad, resultado) => ({ from, to, cantidad, resultado, cuando: 1 });

test("las que ya están en tu divisa suman lo que dieron aquel día", () => {
  const r = sumarConversiones([c("USD", "EUR", 20, 18.4), c("JPY", "EUR", 1000, 6.05)], "EUR", { USD: 2, JPY: 2 });
  assert.deepEqual(r, { n: 2, total: 24.45, to: "EUR", deHoy: 0, sinTasa: 0 });
});

test("si salían de tu divisa, cuenta lo que pusiste", () => {
  assert.equal(sumarConversiones([c("EUR", "USD", 50, 55)], "EUR").total, 50);
});

test("las de otras dos divisas van a la tasa de hoy, y se sabe cuántas", () => {
  const r = sumarConversiones([c("USD", "JPY", 100, 15000), c("GBP", "EUR", 10, 11.5)], "EUR", { USD: 0.9 });
  assert.equal(r.total, 101.5);
  assert.equal(r.deHoy, 1);
});

test("sin tasa no se inventa nada: lo dice", () => {
  const r = sumarConversiones([c("USD", "JPY", 100, 15000), c("GBP", "EUR", 10, 11.5)], "EUR");
  assert.equal(r.total, 11.5);
  assert.equal(r.sinTasa, 1);
});

test("los céntimos no dejan restos y sin nada es cero", () => {
  assert.equal(sumarConversiones([c("USD", "EUR", 1, 0.1), c("USD", "EUR", 2, 0.2)], "EUR").total, 0.3);
  assert.equal(sumarConversiones([], "EUR").total, 0);
});
