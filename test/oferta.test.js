const { test } = require("node:test");
const assert = require("node:assert");
const { leerOferta, textoOferta, evaluar } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("3x2, 2x1 y 4x3 con su precio", () => {
  assert.deepEqual(leerOferta("3x2 4,50"), { lleva: 3, paga: 2, precio: 4.5, code: null });
  assert.deepEqual(leerOferta(" 2X1 12 usd "), { lleva: 2, paga: 1, precio: 12, code: "USD" });
  assert.deepEqual(leerOferta("4 × 3 1.200 jpy"), { lleva: 4, paga: 3, precio: 1200, code: "JPY" });
});

test("con por o for no hace falta el precio", () => {
  assert.deepEqual(leerOferta("3 por 2"), { lleva: 3, paga: 2, precio: null, code: null });
  assert.deepEqual(leerOferta("3 for 2 gbp"), { lleva: 3, paga: 2, precio: null, code: "GBP" });
});

test("3x2 a secas sigue siendo la cuenta", () => {
  assert.equal(leerOferta("3x2"), null);
  assert.equal(leerOferta("3x2 usd"), null);
  assert.equal(evaluar("3x2"), 6);
});

test("la segunda unidad a un tanto por ciento", () => {
  assert.deepEqual(leerOferta("2ª al 50%"), { lleva: 2, paga: 1.5, precio: null, code: null });
  assert.deepEqual(leerOferta("2a al 70 % 10"), { lleva: 2, paga: 1.7, precio: 10, code: null });
  assert.deepEqual(leerOferta("segunda unidad al 50 % 8 eur"), { lleva: 2, paga: 1.5, precio: 8, code: "EUR" });
  assert.deepEqual(leerOferta("2nd 30% off"), { lleva: 2, paga: 1.7, precio: null, code: null });
  assert.deepEqual(leerOferta("bogo 5"), { lleva: 2, paga: 1, precio: 5, code: null });
});

test("lo que no es una oferta, nada", () => {
  for (const t of ["2x3 5", "1x1 5", "12x11 5", "3x0 5", "2ª al 100%", "3x2 0", "3x2 4,50 xyz", "oferta", "", undefined]) {
    assert.equal(leerOferta(t), null, String(t));
  }
});

test("sin precio, cuánto menos sale cada una", () => {
  ponerIdioma("es");
  assert.equal(textoOferta(leerOferta("3 por 2")), "🏷️ 3x2: un 33 % menos cada una, llevándote 3");
  assert.equal(textoOferta(leerOferta("2ª al 50%")), "🏷️ 2ª al 50 %: un 25 % menos cada una, llevándote 2");
});

test("con precio, el total y cada una; en otra divisa, también en la tuya", () => {
  ponerIdioma("es");
  assert.equal(textoOferta(leerOferta("3x2 4,50"), "USD"), "🏷️ 3x2 a 4,50: 3 por 9,00 USD, cada una a 3,00 (−33 %)");
  assert.equal(textoOferta(leerOferta("3x2 4,50"), "USD", "EUR", 0.92), "🏷️ 3x2 a 4,50: 3 por 9,00 USD, cada una a 3,00 (−33 %) · ≈ 2,76 EUR cada una");
  assert.equal(textoOferta(leerOferta("3x2 4,50"), "EUR", "EUR", 1), "🏷️ 3x2 a 4,50: 3 por 9,00 EUR, cada una a 3,00 (−33 %)");
});

test("el total cuadra al céntimo", () => {
  ponerIdioma("es");
  assert.equal(textoOferta(leerOferta("2ª al 70 % 3,99"), "EUR"), "🏷️ 2ª al 70 % a 3,99: 2 por 6,78 EUR, cada una a 3,39 (−15 %)");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoOferta(leerOferta("3 for 2 4.50"), "GBP"), "🏷️ 3x2 at 4.50: 3 for 9.00 GBP, 3.00 each (−33%)");
  assert.equal(textoOferta(leerOferta("2nd 50% off")), "🏷️ 2nd at 50%: 25% off each if you take 2");
  ponerIdioma("es");
});
