const { test } = require("node:test");
const assert = require("node:assert");
const { PREFIJOS, leerPrefijo, textoPrefijo, CURRENCIES } = require("../logica.js");
const { ALFABETO_OTAN, DELETREAR_MAX, leerDeletrear, textoDeletrear } = require("../logica.js");

test("entiende prefijo, prefix y llamar, con divisa o sin ella", () => {
  assert.deepEqual(leerPrefijo("prefijo"), { code: null });
  assert.deepEqual(leerPrefijo(" Prefijo jpy "), { code: "JPY" });
  assert.deepEqual(leerPrefijo("prefix usd"), { code: "USD" });
  assert.deepEqual(leerPrefijo("llamar mad"), { code: "MAD" });
  assert.equal(leerPrefijo("prefijo xyz"), null);
  assert.equal(leerPrefijo("prefijo japón"), null);
  assert.equal(leerPrefijo("34 prefijo"), null);
  assert.equal(leerPrefijo(""), null);
});

test("están las 55 divisas", () => {
  assert.deepEqual(Object.keys(PREFIJOS).sort(), CURRENCIES.map((c) => c.code).sort());
});

test("un país, un prefijo", () => {
  assert.equal(textoPrefijo("JPY"), "🇯🇵 📞 +81");
  assert.equal(textoPrefijo("CZK"), "🇨🇿 📞 +420");
});

test("el euro, con los de cada país", () => {
  assert.match(textoPrefijo("EUR"), /^🇪🇺 📞 🇪🇸 \+34 · 🇫🇷 \+33 · /);
});

test("divisa que no conozco, nada", () => {
  assert.equal(textoPrefijo("XYZ"), "");
});

test("deletrear: el apellido, el localizador y el correo", () => {
  ponerIdioma("es");
  const decir = (t) => textoDeletrear(leerDeletrear(t));
  assert.equal(decir("deletrear Gil"), "🔤 Golf · India · Lima");
  assert.equal(decir("spell De Paz"), "🔤 Delta · Echo / Papa · Alfa · Zulu");
  assert.equal(decir("deletrea X7K"), "🔤 X-ray · 7 · Kilo");
  assert.equal(decir("deletrear a_b@c.es"), "🔤 Alfa · underscore · Bravo · at · Charlie · dot · Echo · Sierra");
  assert.equal(decir("deletrear Peña"), "🔤 Papa · Echo · November · Alfa (la ñ, como n)");
  assert.equal(decir("deletrear Pen\u0303a"), decir("deletrear Peña"));
  assert.equal(decir("deletrear Groß"), "🔤 Golf · Romeo · Oscar · Sierra · Sierra");
  for (const t of ["deletrear", "deletrear 東京", "deletrear !!"]) assert.match(decir(t), /Qué deletreo/, t);
});

test("deletrear: solo con la palabra delante, y sin pasarse de largo", () => {
  for (const t of ["Gil", "spelling-bee", "deletreado", "", undefined]) assert.equal(leerDeletrear(t), null, String(t));
  assert.equal(leerDeletrear(`deletrear ${"a".repeat(90)}`).que.length, DELETREAR_MAX);
  assert.equal(Object.keys(ALFABETO_OTAN).length, 26);
  for (const [letra, palabra] of Object.entries(ALFABETO_OTAN)) assert.equal(palabra[0].toLowerCase(), letra);
});
