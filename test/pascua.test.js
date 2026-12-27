const { test } = require("node:test");
const assert = require("node:assert");
const { tocaPascua, crearHuevos, HUEVO_TONOS, HUEVO_DIBUJOS, tocaPetalos } = require("../logica.js");

test("del Domingo de Ramos al Lunes de Pascua, una vez al día", () => {
  // En 2027 la Pascua es el 28 de marzo; en 2026, el 5 de abril.
  assert.equal(tocaPascua("2027-03-20", null), false);
  assert.equal(tocaPascua("2027-03-21", null), true);
  assert.equal(tocaPascua("2027-03-29", null), true);
  assert.equal(tocaPascua("2027-03-30", null), false);
  assert.equal(tocaPascua("2026-04-02", null), true);
  assert.equal(tocaPascua("2026-04-02", "2026-04-02"), false);
  assert.equal(tocaPascua("hola", null), false);
  // Cae con los pétalos: por eso van en su lugar.
  assert.equal(tocaPetalos("2027-03-25", null), true);
});

test("uno por borde, lejos de las esquinas, cada uno de su color y su dibujo", () => {
  for (const r of [0, 0.5, 0.999]) {
    const huevos = crearHuevos(() => r);
    assert.deepEqual(huevos.map((h) => h.lado), ["abajo", "izquierda", "derecha"]);
    assert.ok(huevos.every((h) => h.pos >= 0.25 && h.pos <= 0.75));
    assert.ok(huevos.every((h) => h.tono >= 0 && h.tono < HUEVO_TONOS));
    assert.equal(new Set(huevos.map((h) => h.tono)).size, 3);
    assert.deepEqual(huevos.map((h) => h.dibujo), HUEVO_DIBUJOS);
  }
});
