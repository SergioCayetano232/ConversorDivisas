const { test } = require("node:test");
const assert = require("node:assert");
const { leerPlanta, textoPlanta, PLANTAS, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende la planta, con número, sótano y divisa", () => {
  assert.deepEqual(leerPlanta("planta"), { code: null, numero: null, sotano: false });
  assert.deepEqual(leerPlanta(" Planta 3 usd "), { code: "USD", numero: 3, sotano: false });
  assert.deepEqual(leerPlanta("floor B2"), { code: null, numero: 2, sotano: true });
});

test("lo que no es, nada", () => {
  for (const t of ["planta 0", "planta xyz", "planta -1", "plantas de interior", "", undefined]) assert.equal(leerPlanta(t), null, String(t));
});

test("todas las divisas existen", () => {
  for (const code of Object.keys(PLANTAS)) assert.ok(isValidCode(code), code);
});

test("donde la calle es la 1, su número es uno más que el tuyo", () => {
  ponerIdioma("es");
  assert.equal(textoPlanta({ numero: 3 }, "USD"), "🇺🇸 🛗 Su planta 3 es tu 2ª · muchos edificios se saltan el 13");
  assert.equal(textoPlanta({ numero: 1 }, "JPY"), "🇯🇵 🛗 Su planta 1 es tu planta baja, la de la calle");
  assert.equal(textoPlanta({ numero: null }, "CLP"), "🇨🇱 🛗 Allí la de la calle ya es la 1: su 3 es tu 2ª planta");
});

test("donde se cuenta como aquí, igual", () => {
  ponerIdioma("es");
  assert.equal(textoPlanta({ numero: 3 }, "GBP"), "🇬🇧 🛗 Su planta 3 es tu 3ª, como aquí · la baja es la G (ground floor)");
  assert.equal(textoPlanta({ numero: null }, "MXN"), "🇲🇽 🛗 Como aquí: la de la calle es la baja, y luego la 1 · la baja es la PB");
});

test("los sótanos, sin la nota", () => {
  ponerIdioma("es");
  assert.equal(textoPlanta({ numero: 2, sotano: true }, "CNY"), "🇨🇳 🛗 B2 es el sótano -2");
});

test("sin datos, nada; y en inglés", () => {
  assert.equal(textoPlanta({ numero: 3 }, "VND"), "");
  ponerIdioma("en");
  assert.equal(textoPlanta({ numero: 3 }, "USD"), "🇺🇸 🛗 Their floor 3 is your floor 2 · many buildings skip 13");
  ponerIdioma("es");
});
