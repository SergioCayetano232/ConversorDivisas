const { test } = require("node:test");
const assert = require("node:assert");
const { leerCama, textoCama } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("la queen y lo que se le parece fuera", () => {
  ponerIdioma("es");
  assert.equal(textoCama(leerCama("cama queen")), "🛏️ 🇺🇸 Queen 152×203 cm ≈ 🇬🇧 King 150×200 · 🇪🇺 150×200");
  assert.equal(textoCama(leerCama("bed cal king")), "🛏️ 🇺🇸 California King 183×213 cm ≈ 🇬🇧 Super King 180×200 · 🇪🇺 180×200");
});

test("la king sin decir de dónde sale doble, y con país, la suya", () => {
  ponerIdioma("es");
  assert.equal(textoCama(leerCama("cama king")), "🛏️ 🇺🇸 King 193×203 cm ≠ 🇬🇧 King 150×200 cm · no son la misma: di us o uk");
  assert.equal(textoCama(leerCama("cama uk king")), "🛏️ 🇬🇧 King 150×200 cm ≈ 🇺🇸 Queen 152×203 · 🇪🇺 150×200");
  assert.equal(leerCama("cama double us").filas[0][1], "Full");
});

test("por ancho, la europea", () => {
  ponerIdioma("es");
  assert.equal(textoCama(leerCama("colchón 135")), "🛏️ 🇪🇺 135×190 cm ≈ 🇺🇸 Full 137×191 · 🇬🇧 Double 135×190");
  for (const t of ["cama 140", "cama us 150", "cama uk king eu", "cama", "cama grande", undefined]) assert.equal(leerCama(t), null, String(t));
});

