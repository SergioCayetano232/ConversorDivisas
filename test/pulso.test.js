const { test } = require("node:test");
const assert = require("node:assert");
const { pulsoDesde, PULSO_MS, PULSO_MIN } = require("../logica.js");

test("nace donde pulsas y llega a la esquina más lejana", () => {
  const p = pulsoDesde(100, 40, 10, 10);
  assert.deepEqual([p.x, p.y], [10, 10]);
  assert.equal(p.r, Math.hypot(90, 30));
  // Desde el centro, las cuatro esquinas a la vez.
  assert.equal(pulsoDesde(100, 40, 50, 20).r, Math.hypot(50, 20));
});

test("con el teclado, o fuera del botón, sale del centro", () => {
  for (const [x, y] of [[undefined, undefined], [NaN, 3], [-5, 10], [120, 10]]) {
    const p = pulsoDesde(100, 40, x, y);
    assert.deepEqual([p.x, p.y], [50, 20], `${x},${y}`);
  }
});

test("tapa el botón entero, pulses donde pulses", () => {
  for (const [x, y] of [[0, 0], [100, 40], [33, 7], [99, 1]]) {
    const p = pulsoDesde(100, 40, x, y);
    for (const [ex, ey] of [[0, 0], [100, 0], [0, 40], [100, 40]]) assert.ok(Math.hypot(ex - p.x, ey - p.y) <= p.r + 1e-9);
  }
  assert.ok(PULSO_MS > 200 && PULSO_MS < 900);
  assert.ok(PULSO_MIN > 0 && PULSO_MIN < 1);
});
