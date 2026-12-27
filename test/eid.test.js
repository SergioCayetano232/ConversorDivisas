const { test } = require("node:test");
const assert = require("node:assert");
const { tocaEid, crearFanous, crearEstrellasEid, FANOUS_TONOS, tocaEscarcha, tocaPetalos } = require("../logica.js");

test("el fin del Ramadán y los dos días de después, una vez al día", () => {
  // En 2027 cae el 9 de marzo; en 2026, el 20.
  assert.equal(tocaEid("2027-03-08", null), false);
  assert.equal(tocaEid("2027-03-09", null), true);
  assert.equal(tocaEid("2027-03-11", null), true);
  assert.equal(tocaEid("2027-03-12", null), false);
  assert.equal(tocaEid("2027-03-09", "2027-03-09"), false);
  assert.equal(tocaEid("hola", null), false);
  // Cae con la escarcha o los pétalos: va en su lugar.
  assert.ok(tocaEscarcha("2027-03-09", null) && tocaPetalos("2026-03-20", null));
});

test("los faroles, a la izquierda de la luna y de colores alternos", () => {
  const faroles = crearFanous(3, 400, () => 0.5);
  assert.ok(faroles.every((f) => f.x > 0 && f.x < 400 * 0.66));
  assert.deepEqual(faroles.map((f) => f.tono), [0, 1, 2].map((t) => t % FANOUS_TONOS));
  assert.ok(faroles.every((f, i) => i === 0 || f.baja > faroles[i - 1].baja));
});

test("las estrellas, en el tercio de arriba", () => {
  for (const r of [0, 0.999]) {
    assert.ok(crearEstrellasEid(8, 400, 600, () => r).every((e) => e.y < 600 * 0.34 && e.x > 0 && e.x < 400));
  }
});
