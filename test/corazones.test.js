const { test } = require("node:test");
const assert = require("node:assert");
const { tocaCorazones, crearCorazones, latidoCorazon, estallidoCorazon, CORAZON_TONOS, tocaEscarcha } = require("../logica.js");

test("solo el 14 de febrero, una vez", () => {
  assert.equal(tocaCorazones("2027-02-14", null), true);
  assert.equal(tocaCorazones("2027-02-14", "2027-02-14"), false);
  assert.equal(tocaCorazones("2027-02-13", null), false);
  assert.equal(tocaCorazones("2027-02-15", null), false);
  // Cae en plena escarcha: por eso van en su lugar.
  assert.equal(tocaEscarcha("2027-02-14", null), true);
});

test("salen de abajo, dentro del ancho y unos detrás de otros", () => {
  const bichos = crearCorazones(10, 400, 600, () => 0.5);
  assert.ok(bichos.every((c) => c.y0 > 600 && c.x > 0 && c.x < 400 && c.sube > 0));
  assert.ok(bichos.every((c, i) => i === 0 || c.sale > bichos[i - 1].sale));
  assert.ok(bichos.every((c) => c.tono >= 0 && c.tono < CORAZON_TONOS));
});

test("el latido son dos golpes, el segundo más flojo, y luego descansa", () => {
  const primero = latidoCorazon(0.08, 1);
  const segundo = latidoCorazon(0.3, 1);
  const entre = latidoCorazon(0.19, 1);
  const quieto = latidoCorazon(0.7, 1);
  assert.ok(primero > segundo && segundo > entre);
  assert.ok(Math.abs(quieto - 1) < 1e-6);
  assert.ok(primero < 1.2);
  // Se repite con su ritmo.
  assert.equal(latidoCorazon(1.08, 1).toFixed(6), primero.toFixed(6));
});

test("el estallido sale en corona y un poco hacia arriba", () => {
  const trozos = estallidoCorazon(8, () => 0.5);
  assert.equal(trozos.length, 8);
  assert.ok(trozos.some((p) => p.vx > 0) && trozos.some((p) => p.vx < 0));
  const media = trozos.reduce((suma, p) => suma + p.vy, 0) / trozos.length;
  assert.ok(media < 0);
});
