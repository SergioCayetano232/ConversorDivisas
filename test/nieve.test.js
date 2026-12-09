const { test } = require("node:test");
const assert = require("node:assert");
const { tocaNieve, crearCopos, dondeSePosa } = require("../logica.js");

test("nieva en diciembre y hasta Reyes, una vez al día", () => {
  assert.equal(tocaNieve("2026-12-09", null), true);
  assert.equal(tocaNieve("2026-12-09", "2026-12-09"), false);
  assert.equal(tocaNieve("2026-12-10", "2026-12-09"), true);
  assert.equal(tocaNieve("2027-01-06", null), true);
  assert.equal(tocaNieve("2027-01-07", null), false);
  assert.equal(tocaNieve("2026-11-30", null), false);
  assert.equal(tocaNieve("ayer", null), false);
});

test("los copos salen por encima, dentro del ancho y con su tamaño", () => {
  let i = 0;
  const azar = () => [0, 0.5, 1][i++ % 3];
  const copos = crearCopos(4, 380, azar);
  assert.equal(copos.length, 4);
  for (const c of copos) {
    assert.ok(c.x >= 0 && c.x <= 380);
    assert.ok(c.y < 0);
    assert.ok(c.r >= 1 && c.r <= 3.2);
  }
  assert.deepEqual(crearCopos(1, 100, () => 0)[0], { x: 0, y: -10, r: 1, v: 38, deriva: 8, fase: 0 });
});

test("se posa en el borde de la tarjeta más alta que tiene debajo", () => {
  const superficies = [{ left: 20, right: 360, top: 300 }, { left: 20, right: 180, top: 200 }];
  assert.equal(dondeSePosa(100, 0, superficies), 200);
  assert.equal(dondeSePosa(300, 0, superficies), 300);
  // Ya por debajo de una, la siguiente.
  assert.equal(dondeSePosa(100, 250, superficies), 300);
  // Fuera de los bordes, o justo en la esquina, no.
  assert.equal(dondeSePosa(10, 0, superficies), null);
  assert.equal(dondeSePosa(358, 0, superficies), null);
});
