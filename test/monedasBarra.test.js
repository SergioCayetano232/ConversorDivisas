const { test } = require("node:test");
const assert = require("node:assert");
const { leerMonedas, textoMonedas, MONEDAS, BILLETES, REDONDEO_EFECTIVO } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee monedas, con divisa o sin ella", () => {
  assert.deepEqual(leerMonedas("monedas"), { code: null });
  assert.deepEqual(leerMonedas(" Moneda jpy "), { code: "JPY" });
  assert.deepEqual(leerMonedas("coins chf"), { code: "CHF" });
  for (const t of ["monedas xyz", "monedas de jpy", "billetes", "", undefined]) assert.equal(leerMonedas(t), null, String(t));
});

test("las de allí y lo que vale la más grande en la tuya", () => {
  ponerIdioma("es");
  assert.equal(textoMonedas("JPY", "EUR", 0.0057), "🇯🇵 Monedas: 1 · 5 · 10 · 50 · 100 · 500 JPY · la de 500 ≈ 2,85 EUR");
  assert.equal(textoMonedas("EUR", "EUR", 1), "🇪🇺 Monedas: 0,01 · 0,02 · 0,05 · 0,10 · 0,20 · 0,50 · 1 · 2 EUR");
});

test("donde se redondea en efectivo, lo dice", () => {
  ponerIdioma("es");
  assert.equal(textoMonedas("CHF"), "🇨🇭 Monedas: 0,05 · 0,10 · 0,20 · 0,50 · 1 · 2 · 5 CHF · en efectivo se redondea a 0,05");
  assert.equal(textoMonedas("HUF", "EUR", null), "🇭🇺 Monedas: 5 · 10 · 20 · 50 · 100 · 200 HUF · en efectivo se redondea a 5");
});

test("las tablas cuadran: de menor a mayor, y el redondeo es su moneda más pequeña", () => {
  for (const [code, lista] of Object.entries(MONEDAS)) {
    assert.ok(BILLETES[code], `${code} también tiene billetes`);
    assert.deepEqual([...lista].sort((a, b) => a - b), lista, code);
  }
  for (const [code, a] of Object.entries(REDONDEO_EFECTIVO)) assert.equal(MONEDAS[code][0], a, code);
});

test("sin datos, vacío; y en inglés", () => {
  assert.equal(textoMonedas("TRY"), "");
  ponerIdioma("en");
  assert.equal(textoMonedas("CAD", "EUR", 0.66), "🇨🇦 Coins: 0.05 · 0.10 · 0.25 · 1 · 2 CAD · the 2 ≈ 1.32 EUR · cash is rounded to 0.05");
  ponerIdioma("es");
});
