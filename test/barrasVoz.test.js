const { test } = require("node:test");
const assert = require("node:assert");
const { BARRAS_VOZ, VOZ_HASTA, SE_OYE, barrasDeVoz, seOye } = require("../comun/luz.js");

const espectro = (relleno, largo = 256) => Uint8Array.from({ length: largo }, (_, i) => relleno(i));

test("doce barras, todas a cero en silencio", () => {
  const b = barrasDeVoz(espectro(() => 0));
  assert.equal(b.length, BARRAS_VOZ);
  assert.ok(b.every((x) => x === 0));
  assert.equal(seOye(b), false);
});

test("a tope, todas arriba", () => {
  const b = barrasDeVoz(espectro(() => 255));
  assert.ok(b.every((x) => x === 1));
  assert.equal(seOye(b), true);
});

test("solo mira la parte de la voz: lo agudo no mueve nada", () => {
  const b = barrasDeVoz(espectro((i) => (i >= VOZ_HASTA ? 255 : 0)));
  assert.ok(b.every((x) => x === 0));
});

test("un grave fuerte sube las primeras barras y no las últimas", () => {
  const b = barrasDeVoz(espectro((i) => (i < 4 ? 200 : 0)));
  assert.ok(b[0] > 0.8);
  assert.equal(b[BARRAS_VOZ - 1], 0);
  assert.equal(seOye(b), true);
});

test("con la raíz, hablar bajito ya se ve", () => {
  const [b] = barrasDeVoz(espectro(() => 64));
  assert.ok(b > 0.45 && b < 0.55, String(b));
});

test("el ruido del cuarto no cuenta como voz", () => {
  assert.equal(seOye(barrasDeVoz(espectro(() => 20))), false);
  assert.ok(Math.sqrt(20 / 255) < SE_OYE);
});

test("sin datos o con pocos, no se rompe", () => {
  assert.deepEqual(barrasDeVoz(undefined, 3), [0, 0, 0]);
  assert.equal(barrasDeVoz(espectro(() => 255, 5)).length, BARRAS_VOZ);
  assert.ok(barrasDeVoz(espectro(() => 255, 5)).every((x) => x === 1));
});
