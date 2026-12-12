const { test } = require("node:test");
const assert = require("node:assert");
const { leerTemplo, textoTemplo, TEMPLO, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende templo, mezquita y descalzo, con divisa o sin ella", () => {
  assert.deepEqual(leerTemplo("templo"), { code: null });
  assert.deepEqual(leerTemplo(" Mezquitas TRY "), { code: "TRY" });
  assert.deepEqual(leerTemplo("descalzo jpy"), { code: "JPY" });
  assert.deepEqual(leerTemplo("shoes off krw"), { code: "KRW" });
});

test("lo que no es, nada", () => {
  for (const t of ["templo xyz", "templo 3", "ropa 38", "iglesia de san juan", "", undefined]) assert.equal(leerTemplo(t), null, String(t));
});

test("las divisas existen y cada manera tiene texto en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(TEMPLO)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`templo.${manera}`), `templo.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.equal(textoTemplo("KRW"), "🇰🇷 🛕 Descalzo en casas, templos y restaurantes de comer en el suelo");
  assert.ok(textoTemplo("JPY").includes("onsen"));
  assert.equal(textoTemplo("TRY"), textoTemplo("EGP").replace("🇪🇬", "🇹🇷"));
  assert.equal(textoTemplo("USD"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoTemplo("NPR"), "🇳🇵 🛕 Shoes off in temples, and walk clockwise around stupas");
  ponerIdioma("es");
});
