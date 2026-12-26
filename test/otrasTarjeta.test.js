const { test } = require("node:test");
const assert = require("node:assert");
const { otrasEnTarjeta } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const RATES = { EUR: 0.92, GBP: 0.79, JPY: 161.95, CHF: 0.88 };

test("las tuyas, sin las dos del par y con su bandera", () => {
  ponerIdioma("es");
  const filas = otrasEnTarjeta({ cantidad: 20, from: "USD", to: "EUR" }, ["EUR", "GBP", "JPY"], RATES);
  assert.deepEqual(filas.map((f) => f.code), ["GBP", "JPY"]);
  assert.deepEqual(filas[1], { code: "JPY", bandera: "🇯🇵", texto: "3.239,00 JPY", copia: "3239,00" });
});

test("sin nada guardado, las de siempre; con la lista vacía, ninguna", () => {
  assert.deepEqual(otrasEnTarjeta({ cantidad: 10, from: "USD", to: "EUR" }, undefined, RATES).map((f) => f.code), ["GBP", "JPY", "CHF"]);
  assert.deepEqual(otrasEnTarjeta({ cantidad: 10, from: "USD", to: "EUR" }, [], RATES), []);
});

test("las que no tienen tasa no salen, y sin cantidad o sin tasas, nada", () => {
  assert.deepEqual(otrasEnTarjeta({ cantidad: 10, from: "USD", to: "EUR" }, ["GBP", "VND"], RATES).map((f) => f.code), ["GBP"]);
  assert.deepEqual(otrasEnTarjeta({ cantidad: 0, from: "USD", to: "EUR" }, ["GBP"], RATES), []);
  assert.deepEqual(otrasEnTarjeta({ cantidad: 10, from: "USD", to: "EUR" }, ["GBP"], null), []);
});

test("en inglés, a la inglesa", () => {
  ponerIdioma("en");
  assert.equal(otrasEnTarjeta({ cantidad: 20, from: "USD", to: "EUR" }, ["JPY"], RATES)[0].texto, "3,239.00 JPY");
  ponerIdioma("es");
});
