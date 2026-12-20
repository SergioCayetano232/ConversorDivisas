const { test } = require("node:test");
const assert = require("node:assert");
const { leerMezcla, textoMezcla } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const par = { from: "JPY", to: "EUR" };

test("cada trozo con su divisa, y todo en la de abajo", () => {
  assert.deepEqual(leerMezcla("20 usd + 15 gbp", par), { partes: [{ cantidad: 20, divisa: "USD" }, { cantidad: 15, divisa: "GBP" }], to: "EUR" });
  assert.deepEqual(leerMezcla("$20 + £15 + 1000 jpy", par).partes.map((p) => p.divisa), ["USD", "GBP", "JPY"]);
  assert.equal(leerMezcla("20 mil jpy + 5 €", par).partes[0].cantidad, 20000);
});

test("o en la que digas al final", () => {
  assert.equal(leerMezcla("20 usd + 15 gbp a chf", par).to, "CHF");
  assert.equal(leerMezcla("20 usd + 15 gbp to usd", par).to, "USD");
  assert.equal(leerMezcla("20 usd + 15 gbp a xyz", par), null);
});

test("si a un trozo le falta la divisa, o lleva dos, no me lo invento", () => {
  for (const t of ["20 usd + 15", "20+15 usd", "20 usd gbp + 15 eur", "20 usd", "+ 20 cena", "", undefined]) assert.equal(leerMezcla(t, par), null, String(t));
});

test("el total, con lo que vale cada parte", () => {
  ponerIdioma("es");
  // Las tasas van desde el euro: 1 EUR = 1,12 USD = 0,85 GBP.
  const r = textoMezcla(leerMezcla("20 usd + 15 gbp + 10 eur", par), { USD: 1.12, GBP: 0.85 });
  assert.deepEqual(r, { principal: "20,00 USD + 15,00 GBP + 10,00 EUR = 45,51 EUR", detalle: "17,86 + 17,65 + 10,00 EUR" });
});

test("sin la tasa de alguna, nada", () => {
  assert.equal(textoMezcla(leerMezcla("20 usd + 15 gbp", par), { USD: 1.12 }), null);
  assert.equal(textoMezcla(leerMezcla("20 usd + 15 gbp", par), null), null);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoMezcla(leerMezcla("20 usd + 15 gbp", par), { USD: 1.12, GBP: 0.85 }).principal, "20.00 USD + 15.00 GBP = 35.51 EUR");
  ponerIdioma("es");
});

const { leerDuelo, textoDuelo } = require("../logica.js");

test("cuál sale más barato, en tu divisa", () => {
  ponerIdioma("es");
  const r = (t, casa) => textoDuelo(leerDuelo(t, par, casa), { USD: 1.12, JPY: 160 });
  assert.deepEqual(r("20 usd vs 18 eur"), { principal: "🏆 Más barato, 20,00 USD: 0,14 EUR menos (0,8\u00a0%)", detalle: "20,00 USD = 17,86 EUR" });
  assert.equal(r("$30 contra 20€").principal, "🏆 Más barato, 20,00 EUR: 6,79 EUR menos (25,3\u00a0%)");
  // Las dos de fuera: se ve lo que vale cada una.
  assert.equal(r("20 usd vs. 3000 jpy").detalle, "20,00 USD = 17,86 EUR · 3.000,00 JPY = 18,75 EUR");
  assert.equal(r("11,2 usd versus 10 eur").principal, "🤝 11,20 USD y 10,00 EUR son lo mismo");
});

test("la divisa: la que digas, la de casa o la del par", () => {
  assert.equal(leerDuelo("20 usd vs 18 eur a gbp", par, "CHF").to, "GBP");
  assert.equal(leerDuelo("20 usd vs 18 eur", par, "CHF").to, "CHF");
  assert.equal(leerDuelo("20 usd vs 18 eur", par).to, "EUR");
});

test("sin dos cantidades con su divisa no compara, y sin tasa tampoco", () => {
  for (const t of ["20 usd vs 18", "20 vs 18 eur", "usd vs eur", "20 usd vs", "1 usd vs 2 eur vs 3 gbp", "20 usd", "", undefined]) assert.equal(leerDuelo(t, par), null, String(t));
  assert.equal(textoDuelo(leerDuelo("20 usd vs 18 eur", par), {}), null);
});
