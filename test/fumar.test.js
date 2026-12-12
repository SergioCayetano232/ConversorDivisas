const { test } = require("node:test");
const assert = require("node:assert");
const { leerFumar, textoFumar, FUMAR, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende fumar, tabaco y vapear, con divisa o sin ella", () => {
  assert.deepEqual(leerFumar("fumar"), { code: null });
  assert.deepEqual(leerFumar(" Vapear THB "), { code: "THB" });
  assert.deepEqual(leerFumar("smoking sgd"), { code: "SGD" });
});

test("lo que no es, nada", () => {
  for (const t of ["fumar xyz", "fumar 2", "fumar en la terraza", "", undefined]) assert.equal(leerFumar(t), null, String(t));
});

test("cada divisa existe y tiene texto en los dos idiomas", () => {
  for (const code of FUMAR) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`fumar.${code}`), `fumar.${code}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.equal(textoFumar("AUD"), "🇦🇺 🚭 Vapear, solo con receta y comprado en farmacia");
  assert.equal(textoFumar("CHF"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoFumar("KHR"), "🇰🇭 🚭 Vapes are banned");
  ponerIdioma("es");
});
