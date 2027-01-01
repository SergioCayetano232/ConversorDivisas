const { test } = require("node:test");
const assert = require("node:assert");
const { ALERGENOS, FRASE_ALERGIA, DIETAS, FRASE_DIETA, FRASE_CARNE, PUNTOS_CARNE, esCarne, esDieta, leerAlergia, frasesAlergia, textoAlergia, CURRENCIES, isValidCode } = require("../logica.js");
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

test("vegetariano y vegano, con divisa o sin ella", () => {
  assert.deepEqual(leerAlergia("vegetariana"), { code: null, que: "vegetariano" });
  assert.deepEqual(leerAlergia(" Vegan THB "), { code: "THB", que: "vegano" });
  for (const t of ["restaurante vegano", "vegano barato", "cena vegana jpy"]) assert.equal(leerAlergia(t), null, t);
  assert.equal(esDieta("vegano"), true);
  for (const q of ["leche", null, undefined, "constructor"]) assert.equal(esDieta(q), false, String(q));
});

test("la dieta sale en los mismos idiomas que la alergia, y en todas las divisas", () => {
  assert.deepEqual(Object.keys(FRASE_DIETA).sort(), Object.keys(FRASE_ALERGIA).sort());
  for (const { code } of CURRENCIES.filter((c) => isValidCode(c.code))) {
    for (const que of Object.keys(DIETAS)) {
      const frases = frasesAlergia(que, code);
      assert.ok(frases.length > 0 && frases.every((f) => f.frase), `${code} ${que}`);
    }
    assert.notEqual(frasesAlergia("vegano", code)[0].frase, frasesAlergia("vegetariano", code)[0].frase, code);
  }
  assert.match(textoAlergia({ que: "vegetariano" }, "JPY"), /^🇯🇵 肉と魚.*Intro, en grande$/);
  assert.match(textoAlergia({ que: "vegano" }, "NPR"), /eggs or dairy · en inglés/);
});

test("sin picante, por el mismo sitio que las dietas", () => {
  ponerIdioma("es");
  for (const t of ["picante", "sin picante", "Not spicy", "no picante", "nada picante"]) assert.deepEqual(leerAlergia(t), { code: null, que: "picante" }, t);
  assert.deepEqual(leerAlergia("sin picante thb"), { code: "THB", que: "picante" });
  for (const t of ["salsa picante", "picante barato", "sin gluten", "sin vegano"]) assert.equal(leerAlergia(t), null, t);
  assert.equal(textoAlergia({ que: "picante" }, "THB"), "🇹🇭 ขอแบบไม่เผ็ด · Intro, en grande");
  assert.match(textoAlergia({ que: "picante" }, "BRL"), /Sem pimenta/);
  assert.equal(frasesAlergia("picante", "EUR").length, 4);
  for (const [clave, frases] of Object.entries(FRASE_DIETA)) assert.equal(frases.length, 3, clave);
});

test("el punto de la carne, con divisa o sin ella", () => {
  const ver = (t) => leerAlergia(t)?.que;
  for (const t of ["carne poco hecha", "filete poco hecho", "steak rare", "burger medium rare"]) assert.equal(ver(t), "carnePoco", t);
  for (const t of ["carne al punto", "carne en su punto", "steak medium", "carne término medio"]) assert.equal(ver(t), "carnePunto", t);
  for (const t of ["carne muy hecha", "chuletón bien hecho", "steak well done", "carne bien cocida"]) assert.equal(ver(t), "carneMuy", t);
  assert.deepEqual(leerAlergia("carne al punto jpy"), { code: "JPY", que: "carnePunto" });
  assert.deepEqual(leerAlergia("carne jpy"), { code: "JPY", que: null, carne: true });
  for (const t of ["carne barata", "carne picada", "poco hecha", "20 carne", "", undefined]) assert.equal(leerAlergia(t), null, String(t));
});

test("la carne sale en los mismos idiomas que lo demás", () => {
  ponerIdioma("es");
  assert.deepEqual(Object.keys(FRASE_CARNE).sort(), Object.keys(FRASE_ALERGIA).sort());
  for (const [clave, frases] of Object.entries(FRASE_CARNE)) assert.equal(new Set(frases).size, 3, clave);
  for (const { code } of CURRENCIES.filter((c) => isValidCode(c.code))) {
    for (const que of Object.keys(PUNTOS_CARNE)) assert.ok(frasesAlergia(que, code).every((f) => f.frase), `${code} ${que}`);
  }
  assert.equal(textoAlergia({ que: "carnePoco" }, "JPY"), "🇯🇵 お肉はレアでお願いします · Intro, en grande");
  assert.match(textoAlergia({ que: "carnePunto" }, "TWD"), /五分熟/);
  assert.match(textoAlergia({ que: null, carne: true }, "JPY"), /¿Cómo la quieres\?/);
  assert.equal(esCarne("leche"), false);
});
