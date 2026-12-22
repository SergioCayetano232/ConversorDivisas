const { test } = require("node:test");
const assert = require("node:assert");
const { tocaEscarcha, ramasEscarcha, ESCARCHA_HONDO, tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas } = require("../logica.js");

test("de después de Reyes a que entra la primavera, una vez al día", () => {
  assert.equal(tocaEscarcha("2027-01-06", null), false);
  assert.equal(tocaEscarcha("2027-01-07", null), true);
  assert.equal(tocaEscarcha("2027-02-28", null), true);
  assert.equal(tocaEscarcha("2027-03-19", null), true);
  assert.equal(tocaEscarcha("2027-03-20", null), false);
  assert.equal(tocaEscarcha("2027-02-02", "2027-02-02"), false);
  assert.equal(tocaEscarcha("ayer", null), false);
});

test("no pisa a ninguna otra estación", () => {
  for (let m = 1; m <= 12; m += 1) {
    for (let d = 1; d <= 31; d += 1) {
      const iso = `2027-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (!tocaEscarcha(iso, null)) continue;
      for (const otra of [tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas]) assert.equal(otra(iso, null), false, iso);
    }
  }
});

test("crece desde la esquina hacia dentro, y las hijas nacen después que su madre", () => {
  let i = 0;
  const azar = () => ((i += 1) * 0.618034) % 1;
  const ramas = ramasEscarcha({ x: 0, y: 0, dx: 1, dy: 1 }, 40, azar);
  const troncos = ramas.filter((r) => r.nivel === 0);
  assert.equal(troncos.length, 3);
  for (const t of troncos) {
    assert.deepEqual([t.x1, t.y1], [0, 0]);
    assert.ok(t.x2 > 0 && t.y2 > 0, "hacia el centro");
  }
  assert.ok(Math.max(...ramas.map((r) => r.nivel)) <= ESCARCHA_HONDO);
  // Ninguna se va más lejos de lo que darían todas las ramas en fila.
  for (const r of ramas) assert.ok(Math.hypot(r.x2, r.y2) < 40 * 2.2);
  for (const r of ramas.filter((x) => x.nivel > 0)) assert.ok(r.nace > 0 && r.dura > 0);
});

test("desde la esquina de abajo a la derecha va hacia arriba y a la izquierda", () => {
  const ramas = ramasEscarcha({ x: 300, y: 100, dx: -1, dy: -1 }, 40, () => 0.5);
  for (const t of ramas.filter((r) => r.nivel === 0)) assert.ok(t.x2 < 300 && t.y2 < 100);
});
