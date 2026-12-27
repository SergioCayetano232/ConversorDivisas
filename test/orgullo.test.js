const { test } = require("node:test");
const assert = require("node:assert");
const { tocaOrgullo, ondaCinta, tocaLuciernagas } = require("../logica.js");

test("solo el 28 de junio, una vez", () => {
  assert.equal(tocaOrgullo("2027-06-28", null), true);
  assert.equal(tocaOrgullo("2027-06-28", "2027-06-28"), false);
  assert.equal(tocaOrgullo("2027-06-27", null), false);
  assert.equal(tocaOrgullo("2027-06-29", null), false);
  assert.equal(tocaOrgullo("hola", null), false);
  // Esas noches hay luciérnagas: va en su lugar.
  assert.equal(tocaLuciernagas("2027-06-28", null), true);
});

test("la punta suelta ondea más que la sujeta", () => {
  const max = (x) => Math.max(...Array.from({ length: 200 }, (_, i) => Math.abs(ondaCinta(x, i / 50, 400))));
  assert.ok(max(395) > max(5) * 2);
  assert.ok(max(395) <= 7 + 1e-9);
});

test("la onda viaja hacia la derecha", () => {
  // Lo que hay en x ahora estará un poco más a la derecha un rato después.
  const y = ondaCinta(200, 0, 400, { longitud: 140, velocidad: 1 });
  assert.ok(Math.abs(ondaCinta(200 + 14, 0.1, 400, { longitud: 140, velocidad: 1 }) * (0.35 + 0.65 * 0.5) / (0.35 + 0.65 * (214 / 400)) - y) < 1e-9);
});

test("el ratón la agita cerca y no lejos", () => {
  const sin = ondaCinta(200, 0.3, 400);
  assert.notEqual(ondaCinta(200, 0.3, 400, { raton: { x: 205, y: 10 } }), sin);
  assert.equal(ondaCinta(200, 0.3, 400, { raton: { x: 350, y: 10 } }), sin);
  assert.equal(ondaCinta(200, 0.3, 400, { raton: { x: 200, y: 300 } }), sin);
});
