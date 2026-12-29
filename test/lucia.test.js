const { test } = require("node:test");
const assert = require("node:assert");
const { tocaLucia, LUCIA_VELAS, velasCorona, tocaNieve, tocaJanuca } = require("../logica.js");

test("el 13 de diciembre, una vez y con la nieve", () => {
  assert.equal(tocaLucia("2026-12-13", null), true);
  assert.equal(tocaLucia("2027-12-13", "2027-12-12"), true);
  assert.equal(tocaLucia("2026-12-13", "2026-12-13"), false);
  for (const d of ["2026-12-12", "2026-12-14", "2026-11-13", "hola"]) assert.equal(tocaLucia(d, null), false, d);
  assert.equal(tocaNieve("2026-12-13", null), true);
});

test("en 2028 cae en Janucá y manda la menorá", () => {
  assert.equal(tocaJanuca("2028-12-13", null), true);
  assert.equal(tocaLucia("2028-12-13", null), false);
});

test("las velas de la corona, de detrás a delante y todas", () => {
  const velas = velasCorona(0.4);
  assert.equal(velas.length, LUCIA_VELAS);
  assert.equal(new Set(velas.map((v) => v.k)).size, LUCIA_VELAS);
  for (let i = 1; i < velas.length; i++) assert.ok(velas[i].z >= velas[i - 1].z);
});
