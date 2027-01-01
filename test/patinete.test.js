const { test } = require("node:test");
const assert = require("node:assert");
const { PATINETES, leerPatinete, pasosPatinete, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee el patinete y de dónde", () => {
  for (const t of ["patinete", "Patinetes", "patinete eléctrico", "patinete electrico", "scooter", "e-scooter", "electric scooter"]) assert.deepEqual(leerPatinete(t), { code: null }, t);
  assert.deepEqual(leerPatinete(" patinete jpy "), { code: "JPY" });
  assert.deepEqual(leerPatinete("patinete GBP consejo 2"), { code: "GBP" });
  for (const t of ["patinete xyz", "20 patinete", "patinete en la acera", "", undefined]) assert.equal(leerPatinete(t), null, String(t));
});

test("lo de cada sitio", () => {
  ponerIdioma("es");
  assert.match(pasosPatinete("GBP")[0], /^🇬🇧 🛴 El tuyo está prohibido/);
  assert.match(pasosPatinete("HKD")[0], /Prohibido en la calle/);
  assert.ok(pasosPatinete("EUR").some((p) => /España: desde 15 años y con casco/.test(p)));
  assert.match(pasosPatinete("PLN")[0], /No tengo apuntadas/);
});

test("todos los textos están, en los dos idiomas y con los mismos pasos", () => {
  const cuantos = {};
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of PATINETES) {
      assert.ok(isValidCode(code), code);
      const pasos = pasosPatinete(code);
      for (const p of pasos) assert.doesNotMatch(p, /patinete\.|undefined|\{|\|/, p);
      assert.equal(pasos.length, (cuantos[code] ??= pasos.length), code);
    }
  }
  ponerIdioma("es");
});
