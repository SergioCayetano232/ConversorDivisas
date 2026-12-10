const { test } = require("node:test");
const assert = require("node:assert");
const { leerAduana, textoAduana } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende aduana, customs y duty free, con la compra y la divisa", () => {
  assert.deepEqual(leerAduana("aduana"), { code: null, compras: null });
  assert.deepEqual(leerAduana(" Aduana jpy "), { code: "JPY", compras: null });
  assert.deepEqual(leerAduana("aduana 80000 jpy"), { code: "JPY", compras: 80000 });
  assert.deepEqual(leerAduana("customs 500"), { code: null, compras: 500 });
  assert.deepEqual(leerAduana("duty free usd"), { code: "USD", compras: null });
  assert.equal(leerAduana("aduana xyz"), null);
  assert.equal(leerAduana("aduana 0"), null);
  assert.equal(leerAduana("2 aduana"), null);
});

test("de fuera de la UE: las franquicias, con los 430 € en su divisa", () => {
  ponerIdioma("es");
  assert.equal(textoAduana("JPY", null, 1 / 170),
    "🇯🇵 🛃 Al volver a la UE, sin pagar: 430 € (≈ 73.100 JPY) en compras si vuelves en avión, 300 € por tierra · 200 cigarrillos · 1 l de licor o 2 l de vermú o espumoso · 4 l de vino · 16 l de cerveza · El efectivo, a declarar desde 10.000 €");
  assert.match(textoAduana("USD"), /^🇺🇸 🛃 Al volver a la UE, sin pagar: 430 € en compras si vuelves en avión/);
});

test("con lo que has comprado: si entra o cuánto te pasas", () => {
  assert.equal(textoAduana("JPY", 60000, 1 / 170), "🇯🇵 🛃 ✅ 60.000 JPY ≈ 353 EUR: entra en los 430 € que puedes traer sin pagar");
  assert.equal(textoAduana("JPY", 80000, 1 / 170), "🇯🇵 🛃 ⚠️ 80.000 JPY ≈ 471 EUR: te pasas 41 € de los 430 libres. Decláralo en el canal rojo, que se paga IVA y arancel");
});

test("dentro de la UE no hay límite, y con el euro avisa de Andorra", () => {
  assert.equal(textoAduana("PLN"), "🇵🇱 🛃 Dentro de la UE lo que es para ti pasa sin límite");
  assert.match(textoAduana("EUR"), /Andorra/);
  assert.equal(textoAduana("XYZ"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.match(textoAduana("GBP"), /Back into the EU, duty-free: €430 in goods by air/);
  ponerIdioma("es");
});
