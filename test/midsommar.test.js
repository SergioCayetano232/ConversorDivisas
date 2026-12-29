const { test } = require("node:test");
const assert = require("node:assert");
const { tocaMidsommar, tocaSanJuan, RANAS, RANA_SALTO_S, saltoRana, velasCorona } = require("../logica.js");

test("el viernes de la víspera y el sábado", () => {
  for (const d of ["2026-06-19", "2026-06-20", "2027-06-25", "2027-06-26"]) assert.equal(tocaMidsommar(d, null), true, d);
  for (const d of ["2026-06-18", "2026-06-21", "2026-06-26", "2027-06-18", "2027-07-02", "hola"]) assert.equal(tocaMidsommar(d, null), false, d);
  assert.equal(tocaMidsommar("2026-06-19", "2026-06-19"), false);
});

test("si cae en San Juan, la hoguera", () => {
  assert.equal(tocaSanJuan("2028-06-23", null), true);
  assert.equal(tocaMidsommar("2028-06-23", null), false);
});

test("las ranas saltan, tocan el suelo y con un clic llegan más alto", () => {
  assert.equal(saltoRana(0, 0), 0);
  assert.ok(saltoRana(RANA_SALTO_S / 4, 0) > 6.9);
  assert.equal(saltoRana(RANA_SALTO_S * 0.75, 0), 0);
  assert.ok(saltoRana(RANA_SALTO_S / 4, 0, 1) > saltoRana(RANA_SALTO_S / 4, 0));
  for (let s = 0; s < 3; s += 0.05) assert.ok(saltoRana(s, 1, 1) >= 0);
  assert.equal(velasCorona(0, RANAS).length, RANAS);
});
