const { test } = require("node:test");
const assert = require("node:assert");
const { tocaAccionGracias, TARTA_PORCIONES, porcionesTarta, tocaLluvia } = require("../logica.js");

test("el cuarto jueves de noviembre, una vez", () => {
  assert.equal(tocaAccionGracias("2026-11-26", null), true);
  assert.equal(tocaAccionGracias("2027-11-25", null), true);
  assert.equal(tocaAccionGracias("2028-11-23", null), true);
  assert.equal(tocaAccionGracias("2026-11-26", "2026-11-26"), false);
  // El tercero y el quinto jueves, no.
  assert.equal(tocaAccionGracias("2026-11-19", null), false);
  assert.equal(tocaAccionGracias("2028-11-30", null), false);
  assert.equal(tocaAccionGracias("2026-11-27", null), false);
  assert.equal(tocaAccionGracias("hola", null), false);
  assert.equal(tocaLluvia("2026-11-26", null), true);
});

test("la tarta empieza entera y se va quedando sin porciones", () => {
  assert.equal(porcionesTarta(0).length, TARTA_PORCIONES);
  assert.equal(porcionesTarta(3).length, TARTA_PORCIONES - 3);
  assert.deepEqual(porcionesTarta(TARTA_PORCIONES), []);
  assert.deepEqual(porcionesTarta(20), []);
});

test("entera da la vuelta completa, y la primera que se va es la de arriba", () => {
  const entera = porcionesTarta(0);
  assert.ok(Math.abs(entera[0][0] + Math.PI / 2) < 1e-9);
  assert.ok(Math.abs(entera.at(-1)[1] - (Math.PI * 3) / 2) < 1e-9);
  const sinUna = porcionesTarta(1);
  assert.ok(Math.abs(sinUna[0][0] - entera[1][0]) < 1e-9);
  assert.ok(Math.abs(sinUna.at(-1)[1] - entera.at(-1)[1]) < 1e-9);
});
