const { test } = require("node:test");
const assert = require("node:assert");
const { leerMesa, textoMesa, MESA, isValidCode, leerHorario } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende mesa, palillos y modales, con divisa o sin ella", () => {
  for (const t of ["mesa", " En la mesa ", "palillos", "modales", "table manners", "chopsticks"]) assert.deepEqual(leerMesa(t), { code: null }, t);
  assert.deepEqual(leerMesa("mesa jpy"), { code: "JPY" });
});

test("lo que no es, nada; y comer sigue siendo el horario", () => {
  for (const t of ["mesa xyz", "mesa 4", "mesas", "comer", "", undefined]) assert.equal(leerMesa(t), null, String(t));
  assert.ok(leerHorario("comer"));
});

test("las divisas existen y cada manera tiene texto en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(MESA)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`mesa.${manera}`), `mesa.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  assert.equal(textoMesa("PEN"), "🇵🇪 🥢 El ceviche es de mediodía: por la noche muchas cevicherías están cerradas");
  assert.ok(textoMesa("JPY").startsWith("🇯🇵 🥢 Sorber los fideos"));
  assert.equal(textoMesa("PLN"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoMesa("VND"), "🇻🇳 🥢 Dishes go in the middle to share · You lift the bowl up to your mouth");
  ponerIdioma("es");
});
