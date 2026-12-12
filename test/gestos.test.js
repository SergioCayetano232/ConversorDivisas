const { test } = require("node:test");
const assert = require("node:assert");
const { leerGestos, textoGestos, GESTOS, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende gestos, con divisa o sin ella", () => {
  assert.deepEqual(leerGestos("gestos"), { code: null });
  assert.deepEqual(leerGestos(" Gesto BRL "), { code: "BRL" });
  assert.deepEqual(leerGestos("gestures jpy"), { code: "JPY" });
});

test("lo que no es, nada", () => {
  for (const t of ["gestos xyz", "gestos 2", "gestos raros", "", undefined]) assert.equal(leerGestos(t), null, String(t));
});

test("las divisas existen y cada zona tiene texto en los dos idiomas", () => {
  for (const [code, zona] of Object.entries(GESTOS)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`gestos.${zona}`), `gestos.${zona}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.equal(textoGestos("BRL"), "🇧🇷 🙅 👌 es un insulto: para decir que algo está bien, 👍");
  assert.ok(textoGestos("MAD").startsWith("🇲🇦 🙅 Da, come y paga con la derecha"));
  assert.equal(textoGestos("CHF"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoGestos("PHP"), "🇵🇭 🙅 They point with their lips · Raised eyebrows mean yes");
  ponerIdioma("es");
});
