const { test } = require("node:test");
const assert = require("node:assert");
const { tocaNowruz, crearBrotes, crecerBrote, nadarPez, abreCampanita, tocaPetalos } = require("../logica.js");

test("el 20 y el 21 de marzo, una vez al día", () => {
  assert.equal(tocaNowruz("2027-03-20", null), true);
  assert.equal(tocaNowruz("2027-03-21", null), true);
  assert.equal(tocaNowruz("2027-03-21", "2027-03-21"), false);
  assert.equal(tocaNowruz("2027-03-19", null), false);
  assert.equal(tocaNowruz("2027-03-22", null), false);
  assert.equal(tocaNowruz("2027-04-20", null), false);
  assert.equal(tocaNowruz("hola", null), false);
  assert.equal(tocaPetalos("2027-03-20", null), true);
});

test("los brotes salen dentro del plato y cada uno a su tiempo", () => {
  const brotes = crearBrotes(20, 40);
  assert.ok(brotes.every((b) => Math.abs(b.dx) <= 20 && b.alto > 0));
  const [tarde] = crearBrotes(1, 40, () => 0.99);
  assert.equal(crecerBrote(tarde, 0.5), 0);
  assert.ok(crecerBrote(tarde, 1.5) > 0 && crecerBrote(tarde, 1.5) < 1);
  assert.equal(crecerBrote(tarde, 5), 1);
});

test("el pez no se sale de la pecera y se da la vuelta al llegar al borde", () => {
  for (let v = 0; v < 13; v += 0.1) {
    const { x, y } = nadarPez(v, 30);
    assert.ok(Math.hypot(x, y) < 30 * 0.7);
  }
  assert.equal(nadarPez(Math.PI / 2, 30).mira, -1);
  assert.equal(nadarPez((Math.PI * 3) / 2, 30).mira, 1);
});

test("las campanitas del jacinto se abren de abajo arriba", () => {
  assert.ok(abreCampanita(0, 1.3) > abreCampanita(3, 1.3));
  assert.equal(abreCampanita(5, 0.5), 0);
  assert.equal(abreCampanita(5, 10), 1);
});
