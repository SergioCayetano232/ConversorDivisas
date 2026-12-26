const { test } = require("node:test");
const assert = require("node:assert");
const { conversionDePaleta, textoConversionPaleta } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const PAR = { from: "EUR", to: "USD" };
const leer = (texto, casa = null) => conversionDePaleta(texto, PAR, casa);

test("con las dos divisas, esas", () => {
  assert.deepEqual(leer("20 usd a jpy"), { cantidad: 20, from: "USD", to: "JPY" });
  assert.deepEqual(leer("50 eur to gbp"), { cantidad: 50, from: "EUR", to: "GBP" });
  assert.deepEqual(leer("$20"), { cantidad: 20, from: "USD", to: "EUR" });
});

test("con una, a la de casa como en la barra, y vale el país o el nombre", () => {
  assert.deepEqual(leer("1500 jpy", "EUR"), { cantidad: 1500, from: "JPY", to: "EUR" });
  assert.deepEqual(leer("20 dólares", "EUR"), { cantidad: 20, from: "USD", to: "EUR" });
  assert.deepEqual(leer("20 eur a japón"), { cantidad: 20, from: "EUR", to: "JPY" });
  assert.deepEqual(leer("100-15% gbp", "EUR"), { cantidad: 85, from: "GBP", to: "EUR" });
});

test("sin divisa no convierte, que eso es buscar en los gastos o en las funciones", () => {
  for (const texto of ["20", ">50", "taxi >20", "comida ayer", "presupuesto", "cuánto en efectivo hoy", "taxis en Kioto", "", "csv"]) {
    assert.equal(leer(texto), null, texto);
  }
});

test("lo de las unidades se queda en la barra, y lo raro no convierte", () => {
  assert.equal(leer("3,99 usd/lb"), null);
  assert.equal(leer("usd"), null, "sin cantidad");
  assert.equal(leer("20 usd a usd"), null);
  assert.equal(leer("20 usd gbp jpy"), null);
  assert.equal(leer(null), null);
});

test("el texto, con el resultado o esperando la tasa", () => {
  ponerIdioma("es");
  assert.equal(textoConversionPaleta({ cantidad: 20, from: "USD", to: "EUR" }, 0.92), "20,00 USD = 18,40 EUR");
  assert.equal(textoConversionPaleta({ cantidad: 20, from: "USD", to: "EUR" }, null), "20,00 USD en EUR…");
  ponerIdioma("en");
  assert.equal(textoConversionPaleta({ cantidad: 1500, from: "JPY", to: "EUR" }, 0.00564), "1,500.00 JPY = 8.46 EUR");
  ponerIdioma("es");
});
