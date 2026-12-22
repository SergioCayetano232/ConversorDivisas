const { test } = require("node:test");
const assert = require("node:assert");
const { avisoDeConversion } = require("../logica.js");

const entrada = (from, to, cantidad, resultado) => ({ from, to, cantidad, resultado, cuando: 1 });

test("si hoy te dan menos, que avise cuando suba a la de aquel día", () => {
  assert.deepEqual(avisoDeConversion(entrada("EUR", "USD", 100, 110), 1.0707, "a"), { id: "a", from: "EUR", to: "USD", sentido: "sube", umbral: 1.1 });
  assert.equal(avisoDeConversion(entrada("EUR", "USD", 100, 104), 1.0707, "a").sentido, "baja");
});

test("con tasas pequeñas no se come las cifras", () => {
  const a = avisoDeConversion(entrada("JPY", "EUR", 10000, 61.23), 0.005779, "a");
  assert.equal(a.umbral, 0.006123);
  assert.equal(a.sentido, "sube");
});

test("si ya está ahí, o la entrada está rota, nada", () => {
  assert.equal(avisoDeConversion(entrada("EUR", "USD", 100, 107.07), 1.0707, "a"), null);
  assert.equal(avisoDeConversion(entrada("EUR", "USD", 0, 107), 1.0707, "a"), null);
  assert.equal(avisoDeConversion(entrada("EUR", "EUR", 100, 100), 1.2, "a"), null);
  assert.equal(avisoDeConversion(null, 1.2, "a"), null);
});
