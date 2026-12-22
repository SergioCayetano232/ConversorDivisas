const { test } = require("node:test");
const assert = require("node:assert");
const { FRASE_TAXISTA, FRASE_ALERGIA, frasesTaxista, abrirDeLibreta, lineasLibreta, CURRENCIES, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("la frase va en el idioma de allí", () => {
  assert.deepEqual(frasesTaxista("JPY").map((f) => [f.lang, f.frase]), [["ja-JP", "この住所までお願いします"]]);
  assert.deepEqual(frasesTaxista("TWD").map((f) => f.lang), ["zh-TW"]);
  assert.equal(frasesTaxista("BRL")[0].frase, "Por favor, me leve até este endereço");
  assert.equal(frasesTaxista("AED")[0].rtl, true);
});

test("donde no la sé, en inglés y avisando", () => {
  const [f] = frasesTaxista("HUF");
  assert.equal(f.frase, FRASE_TAXISTA.en);
  assert.equal(f.prestado, true);
  assert.equal(frasesTaxista("USD")[0].prestado, undefined);
});

test("en la zona euro la calle dice el idioma; si no, varias", () => {
  assert.deepEqual(frasesTaxista("EUR", "12 Rue de Rivoli, París").map((f) => f.lang), ["fr"]);
  assert.deepEqual(frasesTaxista("EUR", "Friedrichstraße 43, Berlín").map((f) => f.lang), ["de"]);
  assert.deepEqual(frasesTaxista("EUR", "Via del Corso 5, Roma").map((f) => f.lang), ["it"]);
  assert.deepEqual(frasesTaxista("EUR", "Rua Augusta 20, Lisboa").map((f) => f.lang), ["pt"]);
  ponerIdioma("es");
  assert.deepEqual(frasesTaxista("EUR", "Hotel Sakura").map((f) => f.lang), ["fr", "de", "it", "pt"]);
  ponerIdioma("en");
  assert.equal(frasesTaxista("EUR", "Hotel Sakura")[0].lang, "es");
  ponerIdioma("es");
  assert.deepEqual(frasesTaxista("CHF", "8 Rue du Rhône, Ginebra").map((f) => f.lang), ["fr"]);
  assert.deepEqual(frasesTaxista("CHF", "Bahnhofstrasse 1").map((f) => f.lang), ["de"]);
});

test("todas las divisas dan una frase entera, y los idiomas son los de la alergia", () => {
  for (const { code } of CURRENCIES.filter((c) => isValidCode(c.code))) {
    const frases = frasesTaxista(code, "Calle Mayor 3");
    assert.ok(frases.length > 0, code);
    for (const f of frases) assert.ok(f.frase && !/undefined/.test(f.frase), code);
  }
  assert.deepEqual(Object.keys(FRASE_TAXISTA).sort(), Object.keys(FRASE_ALERGIA).sort());
  assert.deepEqual(frasesTaxista("XXX"), []);
});

test("el taxi sale en las líneas que el mapa ya ve como sitio", () => {
  const [hotel, wifi, reserva] = lineasLibreta("Hotel: Calle Mayor 3, Kioto\nWifi: Sakura / sakura2026\nReserva: XK2J9");
  assert.equal(abrirDeLibreta(hotel).tipo, "mapa");
  assert.equal(abrirDeLibreta(wifi), null);
  assert.equal(abrirDeLibreta(reserva), null);
});
