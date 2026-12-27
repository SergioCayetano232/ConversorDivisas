const { test } = require("node:test");
const assert = require("node:assert");
const { tocaChuseok, mazoConejo, MAZO_ARRIBA, tocaVilanos } = require("../logica.js");

test("el día de la luna llena, el de antes y el de después, una vez al día", () => {
  // En 2026 cae el 25 de septiembre.
  assert.equal(tocaChuseok("2026-09-23", null), false);
  assert.equal(tocaChuseok("2026-09-24", null), true);
  assert.equal(tocaChuseok("2026-09-26", null), true);
  assert.equal(tocaChuseok("2026-09-27", null), false);
  assert.equal(tocaChuseok("2027-09-15", "2027-09-15"), false);
  assert.equal(tocaChuseok("hola", null), false);
  // Caen con los vilanos: va en su lugar.
  assert.equal(tocaVilanos("2026-09-25", null), true);
});

test("el mazo sube despacio, baja de golpe y descansa en el mortero", () => {
  assert.equal(mazoConejo(0), 0);
  const arriba = mazoConejo(1.1 * 0.55);
  assert.ok(Math.abs(arriba - MAZO_ARRIBA) < 1e-9);
  // Tarda 0,55 en subir y 0,15 en bajar.
  assert.ok(mazoConejo(1.1 * 0.3) < mazoConejo(1.1 * 0.5));
  assert.ok(mazoConejo(1.1 * 0.6) > mazoConejo(1.1 * 0.68));
  assert.equal(mazoConejo(1.1 * 0.8), 0);
  assert.ok([...Array(100)].every((_, i) => { const a = mazoConejo(i * 0.037); return a >= 0 && a <= MAZO_ARRIBA + 1e-9; }));
});

test("se repite con el periodo", () => {
  assert.ok(Math.abs(mazoConejo(0.4) - mazoConejo(0.4 + 1.1 * 3)) < 1e-9);
});
