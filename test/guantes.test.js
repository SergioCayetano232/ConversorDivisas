const { test } = require("node:test");
const assert = require("node:assert");
const { GUANTES, leerGuantes, textoGuantes, medidaDeSeleccion } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const texto = (t) => textoGuantes(leerGuantes(t));

test("la talla, el contorno en cm o la letra", () => {
  assert.equal(leerGuantes("guantes 8").talla, 8);
  assert.equal(leerGuantes("guantes 7,5").talla, 7.5);
  assert.equal(leerGuantes("gloves 9 in").talla, 9);
  // En cm, a la media talla más cercana.
  assert.deepEqual([leerGuantes("guantes 20 cm").talla, leerGuantes("guantes 20 cm").cm], [8, 20]);
  assert.equal(leerGuantes("guantes 22").talla, 8.5);
  assert.deepEqual(leerGuantes("guantes M"), { letra: "M", hombre: [8.5, 9], mujer: [7] });
  assert.deepEqual(leerGuantes("guantes M de mujer"), { letra: "M", hombre: [], mujer: [7] });
  assert.deepEqual(leerGuantes("guantes hombre L"), { letra: "L", hombre: [9.5, 10], mujer: [] });
  for (const t of ["guantes", "guantes 3", "guantes 40 cm", "guantes M cm", "guantes XXXXL", "", undefined]) assert.equal(leerGuantes(t), null, String(t));
});

test("las tallas van seguidas, de media en media", () => {
  GUANTES.forEach(([talla], i) => i && assert.equal(talla - GUANTES[i - 1][0], 0.5));
});

test("el texto", () => {
  ponerIdioma("es");
  assert.equal(texto("guantes 8"), "🧤 Guantes 8 = mano de 20,3 cm · S de hombre · XL de mujer");
  assert.equal(texto("guantes 20 cm"), "🧤 Guantes · mano de 20 cm = talla 8 · S de hombre · XL de mujer");
  assert.equal(texto("guantes M"), "🧤 Guantes M = 8,5–9 de hombre · 7 de mujer");
  assert.equal(texto("guantes 10"), "🧤 Guantes 10 = mano de 25,4 cm · L de hombre");
  ponerIdioma("en");
  assert.equal(texto("gloves 8"), "🧤 Gloves 8 = hand 20.3 cm · S men's · XL women's");
  ponerIdioma("es");
  assert.equal(textoGuantes(null), "");
  assert.match(medidaDeSeleccion("guantes 8").frase, /mano de 20,3 cm/);
});
