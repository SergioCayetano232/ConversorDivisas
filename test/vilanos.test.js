const { test } = require("node:test");
const assert = require("node:assert");
const {
  tocaVilanos, crearVilanos, soplido, SOPLIDO_ALCANCE, SOPLIDO_FUERZA,
  tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas, tocaEscarcha, tocaLluvia,
} = require("../logica.js");

test("en septiembre, una vez al día", () => {
  assert.equal(tocaVilanos("2026-08-31", null), false);
  assert.equal(tocaVilanos("2026-09-01", null), true);
  assert.equal(tocaVilanos("2026-09-30", null), true);
  assert.equal(tocaVilanos("2026-10-01", null), false);
  assert.equal(tocaVilanos("2026-09-12", "2026-09-12"), false);
  assert.equal(tocaVilanos("mañana", null), false);
});

test("septiembre no pisa a ninguna de las otras", () => {
  const otras = [tocaNieve, tocaPetalos, tocaFuegos, tocaHojas, tocaLuciernagas, tocaEscarcha, tocaLluvia];
  for (let d = 1; d <= 30; d += 1) {
    const iso = `2026-09-${String(d).padStart(2, "0")}`;
    for (const otra of otras) assert.equal(otra(iso, null), false, `${otra.name} ${iso}`);
  }
});

test("salen dentro del alto, con su tamaño y algunos por la izquierda", () => {
  let semilla = 0;
  const azar = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);
  const vilanos = crearVilanos(40, 400, 600, azar);
  assert.equal(vilanos.length, 40);
  for (const v of vilanos) {
    assert.ok(v.y >= 60 && v.y <= 540, `y ${v.y}`);
    assert.ok(v.x >= -60 && v.x <= 380);
    assert.ok(v.r >= 5 && v.r <= 9);
    assert.ok(v.v > 0, "el aire los lleva a la derecha");
    assert.ok(v.rayos >= 9 && v.rayos <= 14 && Number.isInteger(v.rayos));
  }
  assert.ok(vilanos.some((v) => v.x < 0), "alguno entra luego");
});

test("el ratón sopla hacia fuera, más fuerte cuanto más cerca", () => {
  const raton = { x: 100, y: 100 };
  assert.deepEqual(soplido(100, 100, null), { fx: 0, fy: 0 });
  assert.deepEqual(soplido(100 + SOPLIDO_ALCANCE, 100, raton), { fx: 0, fy: 0 });
  const cerca = soplido(110, 100, raton);
  const lejos = soplido(150, 100, raton);
  assert.ok(cerca.fx > lejos.fx && lejos.fx > 0);
  assert.equal(Math.round(cerca.fy), 0);
  // A la izquierda del ratón, hacia la izquierda.
  assert.ok(soplido(90, 100, raton).fx < 0);
  // Justo encima, para arriba.
  assert.deepEqual(soplido(100, 100, raton), { fx: 0, fy: -SOPLIDO_FUERZA });
});
