const { test } = require("node:test");
const assert = require("node:assert");
const { ventanaMediaMovil, mediaMovil, lecturaMediaMovil } = require("../logica.js");

test("la ventana crece con los días que se ven", () => {
  assert.deepEqual([5, 22, 64, 250, 1260].map(ventanaMediaMovil), [0, 5, 20, 50, 200]);
});

test("cada día, la media de los últimos; los primeros quedan en hueco", () => {
  assert.deepEqual(mediaMovil([1, 2, 3, 4, 5], 3), [null, null, 2, 3, 4]);
  assert.deepEqual(mediaMovil([1, 2], 3), []);
  assert.deepEqual(mediaMovil([1, 2, 3], 0), []);
});

test("no se desvía sumando y restando muchos días", () => {
  const valores = Array.from({ length: 2000 }, (_, i) => 1.1 + Math.sin(i) / 100);
  const m = mediaMovil(valores, 200);
  const aMano = valores.slice(-200).reduce((s, v) => s + v, 0) / 200;
  assert.ok(Math.abs(m.at(-1) - aMano) < 1e-12);
});

test("hoy contra su media", () => {
  const valores = [...Array(21).fill(1), 1.1];
  const l = lecturaMediaMovil(valores);
  assert.equal(l.ventana, 5);
  assert.ok(Math.abs(l.media - 1.02) < 1e-12);
  assert.ok(Math.abs(l.sobre - (1.1 / 1.02 - 1)) < 1e-12);
  assert.equal(lecturaMediaMovil([1, 2, 3]), null);
});
