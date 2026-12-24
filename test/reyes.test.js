const { test } = require("node:test");
const assert = require("node:assert");
const { tocaReyes, tocaNieve, pasoCamello, duraCaravana, CARAVANA_SEPARA } = require("../logica.js");

test("la víspera y el día de Reyes, una vez al día", () => {
  assert.equal(tocaReyes("2027-01-05", null), true);
  assert.equal(tocaReyes("2027-01-06", "2027-01-05"), true);
  assert.equal(tocaReyes("2027-01-06", "2027-01-06"), false);
  assert.equal(tocaReyes("2027-01-04", null), false);
  assert.equal(tocaReyes("2027-01-07", null), false);
});

test("va con la nieve, que esos días todavía cae", () => {
  assert.equal(tocaNieve("2027-01-05", null), true);
  assert.equal(tocaNieve("2027-01-06", null), true);
});

test("en fila, a la misma distancia, y avanzando", () => {
  const [a, b, c] = [0, 1, 2].map((i) => pasoCamello(2, i, 50));
  assert.equal(a.x - b.x, CARAVANA_SEPARA);
  assert.equal(b.x - c.x, CARAVANA_SEPARA);
  assert.ok(pasoCamello(3, 0, 50).x > a.x);
  // Empiezan fuera, por la izquierda.
  assert.ok(pasoCamello(0, 0, 50).x < 0);
});

test("andan de lado: las patas de un costado juntas y las del otro al revés", () => {
  for (const s of [0.1, 0.4, 0.77]) {
    const p = pasoCamello(s, 0, 50);
    assert.equal(p.cerca, -p.lejos);
    assert.ok(p.bote >= 0 && p.bote <= 2.2);
  }
});

test("dura hasta que el último sale por la derecha", () => {
  const v = 60;
  const s = duraCaravana(400, v);
  assert.ok(pasoCamello(s, 2, v).x >= 400);
  assert.ok(pasoCamello(s - 1, 2, v).x < 400 + 40);
});
