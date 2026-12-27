const { test } = require("node:test");
const assert = require("node:assert");
const { tocaHoli, crearRafagas, crearPolvo, HOLI_TONOS, tocaPetalos } = require("../logica.js");

test("solo el día de Holi, una vez", () => {
  assert.equal(tocaHoli("2027-03-22", null), true);
  assert.equal(tocaHoli("2027-03-22", "2027-03-22"), false);
  assert.equal(tocaHoli("2027-03-21", null), false);
  assert.equal(tocaHoli("2027-03-23", null), false);
  assert.equal(tocaHoli("2026-03-04", null), true);
  assert.equal(tocaHoli("hola", null), false);
  // Cae con los pétalos: va en su lugar.
  assert.equal(tocaPetalos("2027-03-22", null), true);
});

test("los puñados, dentro del popup, unos detrás de otros y sin repetir color seguido", () => {
  let i = 0;
  const azar = () => [0.1, 0.1, 0.1][i++ % 3];
  const rafagas = crearRafagas(6, 400, 600, azar);
  assert.ok(rafagas.every((r) => r.x > 0 && r.x < 400 && r.y > 0 && r.y < 600));
  assert.ok(rafagas.every((r, k) => k === 0 || r.sale > rafagas[k - 1].sale));
  assert.ok(rafagas.every((r, k) => k === 0 || r.tono !== rafagas[k - 1].tono));
  assert.ok(rafagas.every((r) => r.tono >= 0 && r.tono < HOLI_TONOS));
});

test("el polvo fino va más lejos y dura más que el gordo", () => {
  const [gordo] = crearPolvo(1, () => 0);
  const [fino] = crearPolvo(1, () => 0.99);
  assert.ok(Math.hypot(fino.vx, fino.vy) > Math.hypot(gordo.vx, gordo.vy));
  assert.ok(fino.vida > gordo.vida && fino.tam < gordo.tam);
});
