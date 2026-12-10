const { test } = require("node:test");
const assert = require("node:assert");
const { fechaAmbigua, textoFechaAmbigua } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("12/10/2026 son dos días: el de Estados Unidos y el de aquí", () => {
  assert.deepEqual(fechaAmbigua("12/10/2026"), { eeuu: "2026-12-10", aqui: "2026-10-12", original: "12/10/2026" });
  assert.deepEqual(fechaAmbigua(" 3.4.26 "), { eeuu: "2026-03-04", aqui: "2026-04-03", original: "3.4.26" });
  assert.equal(fechaAmbigua("05-06-2027").eeuu, "2027-05-06");
});

test("sin duda no dice nada", () => {
  for (const t of ["25/10/2026", "10/10/2026", "13-01-2026", "0/5/2026", "12/10-2026", "12/10", "hola", null]) {
    assert.equal(fechaAmbigua(t), null, t);
  }
});

test("las dos lecturas, con el día de la semana y el año si no es este", () => {
  ponerIdioma("es");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2026"), 2026), "🇺🇸 jue 10 dic · 🇪🇺 lun 12 oct");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2027"), 2026), "🇺🇸 vie 10 dic 2027 · 🇪🇺 mar 12 oct 2027");
  ponerIdioma("en");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2026"), 2026), "🇺🇸 Thu Dec 10 · 🇪🇺 Mon Oct 12");
  ponerIdioma("es");
});
