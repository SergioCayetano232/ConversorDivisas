const { test } = require("node:test");
const assert = require("node:assert");
const { leerPapel, textoPapel } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("el papel por tamaño", () => {
  ponerIdioma("es");
  assert.equal(textoPapel(leerPapel("a4")), "📄 A4 = 210×297 mm · 8,3×11,7 in · en EE. UU. y Canadá usan Letter (216×279 mm): un poco más ancho y más corto");
  assert.equal(textoPapel(leerPapel("papel carta")), "📄 Letter = 216×279 mm · 8,5×11 in · en Europa se usa A4 (210×297 mm)");
  assert.equal(textoPapel(leerPapel("Legal")), "📄 Legal = 216×356 mm · 8,5×14 in");
});

test("el papel de allí", () => {
  ponerIdioma("es");
  assert.deepEqual(leerPapel("papel"), { tam: null, code: null });
  assert.equal(textoPapel(leerPapel("papel usd")), "🇺🇸 📄 Allí imprimen en Letter (216×279 mm), no en A4: al imprimir, ajusta a la página");
  assert.equal(textoPapel(leerPapel("papel"), "JPY"), "🇯🇵 📄 Allí imprimen en A4 (210×297 mm), como aquí");
  for (const t of ["papel xyz", "papel a4 usd", "a7", "papel higiénico", ""]) assert.equal(leerPapel(t), null, t);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoPapel(leerPapel("letter")), "📄 Letter = 216×279 mm · 8.5×11 in · Europe uses A4 (210×297 mm)");
  ponerIdioma("es");
});
