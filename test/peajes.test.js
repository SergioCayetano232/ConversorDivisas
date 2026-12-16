const { test } = require("node:test");
const assert = require("node:assert");
const { leerPeaje, textoPeaje, PEAJES, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende peaje, viñeta y tolls, con divisa o sin ella", () => {
  assert.deepEqual(leerPeaje("peaje"), { code: null });
  assert.deepEqual(leerPeaje(" Viñeta CHF "), { code: "CHF" });
  assert.deepEqual(leerPeaje("vineta czk"), { code: "CZK" });
  assert.deepEqual(leerPeaje("tolls usd"), { code: "USD" });
});

test("un peaje que pagaste es un gasto, no una pregunta", () => {
  for (const t of ["peaje 12", "peaje 12 eur", "12 peaje", "peaje xyz", "", undefined]) assert.equal(leerPeaje(t), null, String(t));
});

test("cada divisa existe, tiene texto en los dos idiomas y cabe en la barra", () => {
  for (const code of PEAJES) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`peaje.${code}`), `peaje.${code}`, `${code} ${idioma}`);
      assert.ok(tr(`peaje.${code}`).length <= 200, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí, y nada donde no lo tengo", () => {
  assert.match(textoPeaje("CHF"), /^🇨🇭 🛣️ Viñeta obligatoria/);
  assert.equal(textoPeaje("VND"), "");
});
