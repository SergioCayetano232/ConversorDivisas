const { test } = require("node:test");
const assert = require("node:assert");
const { leerOnzasLiquidas, convertirOnzasLiquidas, textoOnzasLiquidas, leerOnzas, leerTazas, leerOmnibox } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const texto = (t) => textoOnzasLiquidas(leerOnzasLiquidas(t));

test("lee las onzas líquidas escritas de varias formas", () => {
  for (const t of ["12 fl oz", "12floz", "12 FL OZ", "12 fl. oz", "12 fluid ounces", "12 onzas líquidas", "12 onzas liquidas"]) {
    assert.deepEqual(leerOnzasLiquidas(t), { valor: 12, de: "fl oz" }, t);
  }
  assert.deepEqual(leerOnzasLiquidas("1 fluid ounce"), { valor: 1, de: "fl oz" });
  assert.deepEqual(leerOnzasLiquidas("16,9 fl oz"), { valor: 16.9, de: "fl oz" });
});

test("las onzas de peso no son líquidas, ni al revés", () => {
  for (const t of ["8oz", "8 onzas", "fl oz", "-1 fl oz", "250ml", "", undefined]) assert.equal(leerOnzasLiquidas(t), null, String(t));
  assert.equal(leerOnzas("12 fl oz"), null);
  assert.equal(leerTazas("12 fl oz"), null);
});

test("una onza líquida americana son 29,57 ml", () => {
  cerca(convertirOnzasLiquidas({ valor: 1 }).valor, 29.5735295625);
  assert.equal(convertirOnzasLiquidas({ valor: 1 }).a, "ml");
});

test("con uk, la inglesa", () => {
  for (const t of ["1 fl oz uk", "1 fl oz UK", "1 floz (uk)", "1 fluid ounce imperial"]) assert.deepEqual(leerOnzasLiquidas(t), { valor: 1, de: "fl oz", uk: true }, t);
  cerca(convertirOnzasLiquidas({ valor: 20, uk: true }).valor, 568.26125);
  assert.equal(texto("1 fl oz uk"), "1 fl oz UK = 28,4 ml");
  assert.equal(texto("10 fl oz uk"), "10 fl oz UK = 284,1 ml");
});

test("con us, la americana de siempre, y los cl sin nada detrás", () => {
  assert.deepEqual(leerOnzasLiquidas("12 fl oz us"), { valor: 12, de: "fl oz" });
  assert.equal(texto("12 fl oz us"), "12 fl oz = 354,9 ml");
  for (const t of ["12 fl oz usa", "75 cl uk", "75 cl us"]) assert.equal(leerOnzasLiquidas(t), null, t);
  assert.equal(leerOmnibox("1 fl oz uk", { from: "EUR", to: "USD" }), null);
});

test("el texto, con un decimal", () => {
  assert.equal(texto("12 fl oz"), "12 fl oz = 354,9 ml");
  assert.equal(texto("16,9 fl oz"), "16,9 fl oz = 499,8 ml");
  assert.equal(textoOnzasLiquidas(null), "");
});

test("y los cl al revés", () => {
  for (const t of ["75 cl", "75cl", "75 CL", "75 centilitros", "75 centiliters", "75 centilitres"]) assert.deepEqual(leerOnzasLiquidas(t), { valor: 75, de: "cl" }, t);
  assert.equal(convertirOnzasLiquidas({ valor: 1, de: "cl" }).a, "fl oz");
  assert.equal(texto("75 cl"), "75 cl = 25,4 fl oz");
  assert.equal(texto("33 cl"), "33 cl = 11,2 fl oz");
  assert.equal(leerTazas("75 cl"), null);
  assert.equal(leerOmnibox("75 cl", { from: "EUR", to: "USD" }), null);
});

test("en inglés, con punto", () => {
  ponerIdioma("en");
  try {
    assert.equal(texto("16.9 fl oz"), "16.9 fl oz = 499.8 ml");
  } finally {
    ponerIdioma("es");
  }
});
