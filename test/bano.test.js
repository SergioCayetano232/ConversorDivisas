const { test } = require("node:test");
const assert = require("node:assert");
const { leerBano, textoBano, BANO, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende baño, wc y toilet, con divisa o sin ella", () => {
  assert.deepEqual(leerBano("baño"), { code: null });
  assert.deepEqual(leerBano(" Bano MXN "), { code: "MXN" });
  assert.deepEqual(leerBano("wc jpy"), { code: "JPY" });
  assert.deepEqual(leerBano("restroom thb"), { code: "THB" });
});

test("lo que no es, nada", () => {
  for (const t of ["baño xyz", "baño 2", "baño de la casa", "", undefined]) assert.equal(leerBano(t), null, String(t));
});

test("las divisas existen y cada manera tiene texto en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(BANO)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`bano.${manera}`), `bano.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.equal(textoBano("MXN"), "🇲🇽 🚻 El papel va a la papelera, no al váter: las tuberías no lo tragan");
  assert.ok(textoBano("JPY").includes("止 es parar"));
  assert.equal(textoBano("USD"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoBano("CHF"), "🇨🇭 🚻 At stations you pay: carry coins or your card");
  ponerIdioma("es");
});
