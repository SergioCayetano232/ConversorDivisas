const { test } = require("node:test");
const assert = require("node:assert");
const { tocaFuegos, anioQueEntra, crearCohetes, chispasDe } = require("../logica.js");

test("fuegos en Nochevieja y Año Nuevo, una vez al día", () => {
  assert.equal(tocaFuegos("2026-12-31", null), true);
  assert.equal(tocaFuegos("2027-01-01", "2026-12-31"), true);
  assert.equal(tocaFuegos("2026-12-31", "2026-12-31"), false);
  assert.equal(tocaFuegos("2027-01-02", null), false);
  assert.equal(tocaFuegos("2026-12-30", null), false);
  assert.equal(tocaFuegos("nochevieja", null), false);
});

test("se celebra el año que entra", () => {
  assert.equal(anioQueEntra("2026-12-31"), 2027);
  assert.equal(anioQueEntra("2027-01-01"), 2027);
});

test("los cohetes salen escalonados, sin pegarse a los bordes y en la mitad de arriba", () => {
  const cohetes = crearCohetes(5, 400, 600, () => 0.5);
  assert.equal(cohetes.length, 5);
  for (const c of cohetes) {
    assert.ok(c.x >= 400 * 0.15 && c.x <= 400 * 0.85);
    assert.ok(c.hasta >= 600 * 0.12 && c.hasta <= 600 * 0.42);
  }
  assert.ok(cohetes.every((c, i) => i === 0 || c.sale > cohetes[i - 1].sale));
});

test("las chispas salen en todas las direcciones", () => {
  const chispas = chispasDe({ chispas: 8 }, () => 0);
  assert.equal(chispas.length, 8);
  assert.ok(chispas.some((c) => c.vx > 0) && chispas.some((c) => c.vx < 0));
  assert.ok(chispas.some((c) => c.vy > 0) && chispas.some((c) => c.vy < 0));
});
