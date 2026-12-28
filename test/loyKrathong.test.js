const { test } = require("node:test");
const assert = require("node:assert");
const { tocaLoyKrathong, crearKrathongs, flotarKrathong, crearFarolesCielo, tocaLluvia, tocaHojas, tocaMuertos } = require("../logica.js");

test("la noche de la luna llena de la tabla, una vez", () => {
  assert.equal(tocaLoyKrathong("2026-11-24", null), true);
  assert.equal(tocaLoyKrathong("2027-11-13", null), true);
  assert.equal(tocaLoyKrathong("2027-11-13", "2027-11-13"), false);
  assert.equal(tocaLoyKrathong("2027-11-14", null), false);
  assert.equal(tocaLoyKrathong("2029-11-20", null), false);
  assert.equal(tocaLoyKrathong("hola", null), false);
  // Cae con la lluvia, las hojas o el Día de Muertos: va en su lugar.
  assert.equal(tocaLluvia("2026-11-24", null), true);
  assert.equal(tocaHojas("2027-11-13", null), true);
  assert.equal(tocaMuertos("2028-11-01", null), true);
});

test("entran por la izquierda, uno detrás de otro", () => {
  const ks = crearKrathongs(4, () => 0.5);
  assert.ok(ks.every((k) => k.x0 < 0));
  assert.ok(ks.every((k, i) => i === 0 || k.x0 < ks[i - 1].x0));
});

test("bajan con la corriente, cabeceando, y salen por la derecha", () => {
  const k = { x0: -30, v: 20, fase: 0 };
  const antes = flotarKrathong(k, 1, 340);
  const despues = flotarKrathong(k, 5, 340);
  assert.ok(despues.x > antes.x);
  assert.ok(Math.abs(antes.y) <= 2);
  assert.equal(flotarKrathong(k, 30, 340), null);
});

test("los farolillos salen repartidos y unos detrás de otros", () => {
  const faroles = crearFarolesCielo(3, 340, () => 0.5);
  assert.ok(faroles.every((f) => f.x > 0 && f.x < 340));
  assert.ok(faroles.every((f, i) => i === 0 || f.sale > faroles[i - 1].sale));
});
