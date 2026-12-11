const { test } = require("node:test");
const assert = require("node:assert");
const { leerAlcohol, textoAlcohol, ALCOHOL, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende alcohol, beber y cerveza, con divisa o sin ella", () => {
  assert.deepEqual(leerAlcohol("alcohol"), { code: null });
  assert.deepEqual(leerAlcohol(" Beber USD "), { code: "USD" });
  assert.deepEqual(leerAlcohol("drinking jpy"), { code: "JPY" });
  assert.deepEqual(leerAlcohol("cerveza"), { code: null });
});

test("lo que no es, nada", () => {
  for (const t of ["alcohol xyz", "alcohol 20", "beber agua", "", undefined]) assert.equal(leerAlcohol(t), null, String(t));
});

test("todas las divisas existen y sus notas tienen texto en los dos idiomas", () => {
  for (const [code, [, , nota]] of Object.entries(ALCOHOL)) {
    assert.ok(isValidCode(code), code);
    if (!nota) continue;
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`alcohol.nota.${nota}`), `alcohol.nota.${nota}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("la edad, la calle y la nota", () => {
  ponerIdioma("es");
  assert.equal(textoAlcohol("USD"), "🇺🇸 🍺 Desde los 21 años · En la calle, no");
  assert.equal(textoAlcohol("JPY"), "🇯🇵 🍺 Desde los 20 años · En la calle se puede");
  assert.equal(textoAlcohol("THB"), "🇹🇭 🍺 Desde los 20 años · en tiendas solo a ciertas horas, y nada en los festivos budistas");
  assert.equal(textoAlcohol("SAR"), "🇸🇦 🍺 En la calle, no · Prohibido del todo: ni traerlo");
  assert.equal(textoAlcohol("KHR"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoAlcohol("CHF"), "🇨🇭 🍺 From age 16-18 · Drinking in the street is fine · 16 for beer and wine, 18 for spirits");
  ponerIdioma("es");
});
