const { test } = require("node:test");
const assert = require("node:assert");
const { DRONES, leerDron, pasosDron, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee el dron y de dónde", () => {
  for (const t of ["dron", "Drones", "drone"]) assert.deepEqual(leerDron(t), { code: null }, t);
  assert.deepEqual(leerDron(" dron mad "), { code: "MAD" });
  assert.deepEqual(leerDron("drone JPY tip 2"), { code: "JPY" });
  for (const t of ["dron xyz", "2 drones", "dron en la playa", "", undefined]) assert.equal(leerDron(t), null, String(t));
});

test("lo de cada sitio, y siempre las baterías", () => {
  ponerIdioma("es");
  assert.match(pasosDron("MAD")[0], /^🇲🇦 🛸 No lo lleves/);
  assert.match(pasosDron("JPY")[0], /Desde 100 g/);
  assert.match(pasosDron("VND")[0], /No tengo apuntadas/);
  for (const code of ["EUR", "VND"]) assert.match(pasosDron(code).at(-1), /baterías de repuesto/);
});

test("todos los textos están, en los dos idiomas y con los mismos pasos", () => {
  const cuantos = {};
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of DRONES) {
      assert.ok(isValidCode(code), code);
      const pasos = pasosDron(code);
      for (const p of pasos) assert.doesNotMatch(p, /dron\.|undefined|\{|\|/, p);
      assert.equal(pasos.length, (cuantos[code] ??= pasos.length), code);
    }
  }
  ponerIdioma("es");
});
