const { test } = require("node:test");
const assert = require("node:assert");
const { tocaTreboles, crearTreboles, TREBOL_TONOS, tocaEscarcha } = require("../logica.js");

test("solo el 17 de marzo, una vez", () => {
  assert.equal(tocaTreboles("2027-03-17", null), true);
  assert.equal(tocaTreboles("2027-03-17", "2027-03-17"), false);
  assert.equal(tocaTreboles("2027-03-16", null), false);
  assert.equal(tocaTreboles("2027-03-18", null), false);
  assert.equal(tocaTreboles("hola", null), false);
  // Cae en plena escarcha: por eso van en su lugar.
  assert.equal(tocaEscarcha("2027-03-17", null), true);
});

test("caen desde arriba, dentro del ancho y unos detrás de otros", () => {
  const caen = crearTreboles(12, 400, 600, () => 0.5);
  assert.ok(caen.every((t) => t.y0 < 0 && t.x > 0 && t.x < 400 && t.baja > 0));
  assert.ok(caen.every((t, i) => i === 0 || t.sale > caen[i - 1].sale));
  assert.ok(caen.every((t) => t.tono >= 0 && t.tono < TREBOL_TONOS));
});

test("uno solo de cuatro hojas, y nunca el primero ni el último", () => {
  for (const r of [0, 0.3, 0.999]) {
    const caen = crearTreboles(12, 400, 600, () => r);
    const cuatro = caen.map((t, i) => (t.hojas === 4 ? i : -1)).filter((i) => i >= 0);
    assert.equal(cuatro.length, 1);
    assert.ok(cuatro[0] > 0 && cuatro[0] < 11, String(cuatro[0]));
    assert.ok(caen.every((t) => t.hojas === 3 || t.hojas === 4));
  }
});

test("con pocos, igual sale el de la suerte", () => {
  assert.equal(crearTreboles(1, 400, 600, () => 0.5)[0].hojas, 4);
  assert.equal(crearTreboles(0, 400, 600).length, 0);
});
