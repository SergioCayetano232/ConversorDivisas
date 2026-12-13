const { test } = require("node:test");
const assert = require("node:assert");
const { leerRegalo, textoRegalo, REGALO, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende regalo, con divisa o sin ella", () => {
  for (const t of ["regalo", " Regalos ", "regalar", "gift", "presents"]) assert.deepEqual(leerRegalo(t), { code: null }, t);
  assert.deepEqual(leerRegalo("regalo cny"), { code: "CNY" });
});

test("lo que no es, nada", () => {
  for (const t of ["regalo xyz", "regalo 20", "regalo raro", "", undefined]) assert.equal(leerRegalo(t), null, String(t));
});

test("las divisas existen y cada texto está en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(REGALO)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`regalo.${manera}`), `regalo.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  assert.equal(textoRegalo("PLN"), "🇵🇱 🎁 Las flores, en número impar: en par son de funeral · Los crisantemos, tampoco");
  assert.ok(textoRegalo("CNY").startsWith("🇨🇳 🎁 Ni relojes de pared"));
  assert.equal(textoRegalo("ARS"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoRegalo("THB"), "🇹🇭 🎁 Wrap it in bright colours: black is for mourning · They usually won't open it in front of you");
  ponerIdioma("es");
});
