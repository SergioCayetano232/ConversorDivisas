const { test } = require("node:test");
const assert = require("node:assert");
const { leerDedos, textoDedos, DEDOS, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende dedos y contar con la mano, con divisa o sin ella", () => {
  assert.deepEqual(leerDedos("dedos"), { code: null });
  assert.deepEqual(leerDedos(" Dedos CNY "), { code: "CNY" });
  assert.deepEqual(leerDedos("contar con los dedos jpy"), { code: "JPY" });
  assert.deepEqual(leerDedos("finger counting gbp"), { code: "GBP" });
});

test("lo que no es, nada", () => {
  for (const t of ["dedos xyz", "2 dedos", "15.2 hh", "3 manos", "", undefined]) assert.equal(leerDedos(t), null, String(t));
});

test("cada manera tiene texto en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(DEDOS)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`dedos.${manera}`), `dedos.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.ok(textoDedos("CNY").startsWith("🇨🇳 ✋ Con una mano llegan al 10: 6 🤙"));
  assert.ok(textoDedos("TWD").includes("8 pulgar e índice"));
  assert.equal(textoDedos("EUR"), "🇪🇺 ✋ Se empieza por el pulgar: el 1 es 👍, el 2 pulgar e índice y el 3 suma el corazón");
  assert.equal(textoDedos("MXN"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoDedos("USD"), "🇺🇸 ✋ They start with the index: 1 is ☝️ and 2 is ✌️; the thumb comes last");
  ponerIdioma("es");
});
