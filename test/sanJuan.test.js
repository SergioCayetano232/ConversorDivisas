const { test } = require("node:test");
const assert = require("node:assert");
const { tocaSanJuan, crearLenguas, alturaLengua, crearPavesas, tocaLuciernagas } = require("../logica.js");

test("la víspera y el día de San Juan, una vez al día", () => {
  assert.equal(tocaSanJuan("2027-06-23", null), true);
  assert.equal(tocaSanJuan("2027-06-24", null), true);
  assert.equal(tocaSanJuan("2027-06-23", "2027-06-23"), false);
  assert.equal(tocaSanJuan("2027-06-22", null), false);
  assert.equal(tocaSanJuan("2027-06-25", null), false);
  assert.equal(tocaSanJuan("2027-07-23", null), false);
  assert.equal(tocaSanJuan("hola", null), false);
  // Son noches de luciérnagas: va en su lugar.
  assert.equal(tocaLuciernagas("2027-06-23", null), true);
});

test("las lenguas del centro son las más altas, y van repartidas a los lados", () => {
  const lenguas = crearLenguas(5, () => 0.5);
  assert.ok(lenguas[2].alto > lenguas[1].alto && lenguas[1].alto > lenguas[0].alto);
  assert.equal(lenguas[0].alto, lenguas[4].alto);
  assert.equal(lenguas[2].dx, 0);
  assert.equal(lenguas[0].dx, -lenguas[4].dx);
});

test("cada lengua baila entre el 75 % y el 110 % de su alto", () => {
  const [lengua] = crearLenguas(1, () => 0.3);
  for (let s = 0; s < 10; s += 0.05) {
    const h = alturaLengua(lengua, s);
    assert.ok(h >= lengua.alto * 0.749 && h <= lengua.alto * 1.101);
  }
});

test("las pavesas suben, y las pequeñas más deprisa y más rato", () => {
  assert.ok(crearPavesas(30).every((p) => p.vy < 0));
  const [gorda] = crearPavesas(1, () => 0);
  const [chica] = crearPavesas(1, () => 0.99);
  assert.ok(chica.vy < gorda.vy && chica.vida > gorda.vida && chica.tam < gorda.tam);
});
