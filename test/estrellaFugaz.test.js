const { test } = require("node:test");
const assert = require("node:assert");
const { estrellaFugaz, FUGAZ_PRIMERA, FUGAZ_CADA } = require("../logica.js");

const fija = (n) => () => n;

test("la primera llega pronto y las demás se hacen esperar", () => {
  assert.equal(estrellaFugaz(400, 600, true, fija(0)).espera, FUGAZ_PRIMERA[0]);
  assert.equal(estrellaFugaz(400, 600, true, fija(0.999999)).espera, FUGAZ_PRIMERA[1]);
  assert.equal(estrellaFugaz(400, 600, false, fija(0)).espera, FUGAZ_CADA[0]);
  assert.ok(FUGAZ_CADA[0] > FUGAZ_PRIMERA[1]);
});

test("sale de la mitad de arriba y baja en diagonal hacia un lado", () => {
  let semilla = 7;
  const azar = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);
  const lados = new Set();
  for (let i = 0; i < 200; i += 1) {
    const f = estrellaFugaz(400, 600, false, azar);
    assert.ok(f.y >= 0 && f.y <= 600 * 0.45, `y ${f.y}`);
    assert.ok(f.x >= 0 && f.x <= 400, `x ${f.x}`);
    // Hacia abajo: entre 12° y 30° por debajo de la horizontal, a un lado u otro.
    const bajada = f.angulo > 90 ? 180 - f.angulo : f.angulo;
    assert.ok(bajada >= 12 && bajada <= 30, `ángulo ${f.angulo}`);
    lados.add(f.angulo > 90);
    assert.ok(f.dura >= 650 && f.dura <= 1100);
    assert.ok(f.recorre > f.largo, "la cola no es más larga que el viaje");
  }
  assert.equal(lados.size, 2, "salen hacia los dos lados");
});

test("hacia la izquierda empieza más a la derecha, para que le dé sitio", () => {
  // azar 0.1 → izquierda; 0.9 → derecha.
  assert.ok(estrellaFugaz(400, 600, false, fija(0.1)).x >= 400 * 0.35);
  assert.ok(estrellaFugaz(400, 600, false, fija(0.9)).angulo < 90);
});
