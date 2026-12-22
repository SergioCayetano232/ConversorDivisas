const { test } = require("node:test");
const assert = require("node:assert");
const { tocaLluvia, crearGotas, tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas, tocaEscarcha } = require("../logica.js");

test("del 21 al 30 de noviembre, una vez al día", () => {
  assert.equal(tocaLluvia("2026-11-20", null), false);
  assert.equal(tocaLluvia("2026-11-21", null), true);
  assert.equal(tocaLluvia("2026-11-30", null), true);
  assert.equal(tocaLluvia("2026-12-01", null), false);
  assert.equal(tocaLluvia("2026-11-25", "2026-11-25"), false);
  assert.equal(tocaLluvia("noviembre", null), false);
});

test("no pisa a ninguna otra estación", () => {
  for (let m = 1; m <= 12; m += 1) {
    for (let d = 1; d <= 31; d += 1) {
      const iso = `2027-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (!tocaLluvia(iso, null)) continue;
      for (const otra of [tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas, tocaEscarcha]) assert.equal(otra(iso, null), false, iso);
    }
  }
});

test("las gotas caen dentro del cristal y solo las gordas resbalan", () => {
  let i = 0;
  const azar = () => ((i += 1) * 0.618034) % 1;
  const gotas = crearGotas(60, 380, 600, azar);
  assert.equal(gotas.length, 60);
  for (const g of gotas) {
    assert.ok(g.x >= 0 && g.x <= 380 && g.y >= 0 && g.y <= 600);
    assert.ok(g.r >= 1.2 && g.r <= 4.6);
    assert.equal(Number.isFinite(g.espera), g.r >= 2.2);
  }
  assert.ok(gotas.some((g) => Number.isFinite(g.espera)) && gotas.some((g) => !Number.isFinite(g.espera)));
});
