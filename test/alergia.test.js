const { test } = require("node:test");
const assert = require("node:assert");
const { ALERGENOS, FRASE_ALERGIA, leerAlergia, frasesAlergia, textoAlergia, CURRENCIES, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende a qué, con divisa o sin ella y con tildes o sin ellas", () => {
  assert.deepEqual(leerAlergia("alergia cacahuete"), { code: null, que: "cacahuete" });
  assert.deepEqual(leerAlergia(" Alérgica a los frutos secos THB "), { code: "THB", que: "frutosecos" });
  assert.deepEqual(leerAlergia("allergic to eggs jpy"), { code: "JPY", que: "huevo" });
  assert.deepEqual(leerAlergia("alergia lácteos"), { code: null, que: "leche" });
});

test("sin saber a qué, lo pregunta; y lo demás no es suyo", () => {
  assert.deepEqual(leerAlergia("alergia"), { code: null, que: null });
  assert.deepEqual(leerAlergia("alergia polen thb"), { code: "THB", que: null });
  assert.match(textoAlergia({ que: null }, "THB"), /Cacahuete, frutos secos/);
  for (const t of ["20 usd", "alergiado", "", undefined]) assert.equal(leerAlergia(t), null, String(t));
});

test("cada idioma tiene su frase y los siete alérgenos, sin repetir", () => {
  for (const [lang, [plantilla, ...nombres]] of Object.entries(FRASE_ALERGIA)) {
    assert.ok(plantilla.includes("{x}"), lang);
    assert.equal(nombres.length, Object.keys(ALERGENOS).length, lang);
    assert.equal(new Set(nombres).size, nombres.length, lang);
  }
});

test("todas las divisas dan alguna frase entera", () => {
  for (const { code } of CURRENCIES.filter((c) => isValidCode(c.code))) {
    for (const que of Object.keys(ALERGENOS)) {
      const frases = frasesAlergia(que, code);
      assert.ok(frases.length > 0, code);
      for (const f of frases) assert.doesNotMatch(f.frase, /undefined|[{}]/, `${code} ${que}`);
    }
  }
});

test("la de allí; en inglés y avisando donde no la sé; y en el euro, varias", () => {
  assert.equal(textoAlergia({ que: "cacahuete" }, "JPY"), "🇯🇵 ピーナッツアレルギーがあります · Intro, en grande");
  assert.deepEqual(frasesAlergia("huevo", "TWD").map((f) => [f.lang, f.frase]), [["zh-TW", "我對雞蛋過敏"]]);
  assert.equal(frasesAlergia("leche", "BRL")[0].frase, "Tenho alergia ao leite");
  assert.equal(frasesAlergia("pescado", "SAR")[0].rtl, true);
  assert.match(textoAlergia({ que: "leche" }, "NPR"), /I'm allergic to milk · en inglés/);
  assert.deepEqual(frasesAlergia("huevo", "EUR").map((f) => f.lang), ["fr", "de", "it", "pt"]);
  assert.equal(frasesAlergia("huevo", "CHF").length, 2);
  ponerIdioma("en");
  assert.equal(frasesAlergia("huevo", "EUR")[0].lang, "es", "a un inglés, España también");
  ponerIdioma("es");
});
