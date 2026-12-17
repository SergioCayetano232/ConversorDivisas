const { test } = require("node:test");
const assert = require("node:assert");
const { tocaPetalos, crearPetalos, PETALO_TONOS, tocaNieve, tocaFuegos } = require("../logica.js");

test("del 20 de marzo a final de abril, una vez al día", () => {
  assert.equal(tocaPetalos("2027-03-19", null), false);
  assert.equal(tocaPetalos("2027-03-20", null), true);
  assert.equal(tocaPetalos("2027-04-30", null), true);
  assert.equal(tocaPetalos("2027-05-01", null), false);
  assert.equal(tocaPetalos("2027-04-02", "2027-04-02"), false);
  assert.equal(tocaPetalos("2027-04-03", "2027-04-02"), true);
  assert.equal(tocaPetalos("mañana", null), false);
});

test("no pisa la nieve ni los fuegos", () => {
  for (let m = 1; m <= 12; m += 1) {
    for (const d of [1, 6, 15, 20, 31]) {
      const iso = `2027-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (tocaPetalos(iso, null)) assert.ok(!tocaNieve(iso, null) && !tocaFuegos(iso, null), iso);
    }
  }
});

test("cada pétalo empieza arriba, dentro del ancho y con su tono", () => {
  let i = 0;
  const azar = () => ((i += 1) * 0.618034) % 1;
  const petalos = crearPetalos(40, 400, azar);
  assert.equal(petalos.length, 40);
  for (const p of petalos) {
    assert.ok(p.x >= 0 && p.x <= 400);
    assert.ok(p.y < 0);
    assert.ok(p.v > 0 && p.r > 0);
    assert.ok(Number.isInteger(p.tono) && p.tono >= 0 && p.tono < PETALO_TONOS);
  }
  // Unos giran a un lado y otros al otro
  assert.ok(petalos.some((p) => p.vgiro > 0) && petalos.some((p) => p.vgiro < 0));
});
