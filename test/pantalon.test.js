const { test } = require("node:test");
const assert = require("node:assert");
const { PANTALONES, leerPantalon, pantalonDeW, textoPantalon, medidaDeSeleccion } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const texto = (t) => textoPantalon(leerPantalon(t));

test("la cintura de allí, con o sin la W, y el largo si lo dices", () => {
  for (const t of ["pantalón 32", "pantalon W32", "vaqueros w 32", "jeans us 32"]) assert.equal(leerPantalon(t).w, 32, t);
  for (const t of ["jeans 32/34", "pantalón 32x34", "vaqueros W32 L34", "pantalones 32 L34"]) assert.deepEqual(leerPantalon(t), { w: 32, largo: 34 }, t);
  assert.deepEqual(leerPantalon("pantalón 48"), { eu: 48 });
  assert.deepEqual(leerPantalon("pantalón eu 42"), { eu: 42 });
  // Del 36 al 44 puede ser cualquiera de las dos.
  assert.deepEqual(leerPantalon("pantalón 40"), { w: 40, eu: 40, dudosa: true });
  for (const t of ["pantalón", "pantalón 12", "pantalón eu 43", "pantalón 32x34x20", "", undefined]) assert.equal(leerPantalon(t), null, String(t));
});

test("la talla de la tienda, y a medio camino la grande", () => {
  assert.deepEqual(pantalonDeW(32), [42, 32, "M"]);
  assert.deepEqual(pantalonDeW(29), [38, 30, "S"]);
  assert.deepEqual(pantalonDeW(33), [44, 34, "L"]);
  for (const [eu, w] of PANTALONES) assert.equal(pantalonDeW(w)[0], eu);
});

test("el texto", () => {
  ponerIdioma("es");
  assert.equal(texto("pantalón 32"), "👖 Pantalón 🇺🇸🇬🇧 W32 = 🇪🇺 42 · M · cintura 81 cm");
  assert.equal(texto("jeans 32/34"), "👖 Pantalón 🇺🇸🇬🇧 W32 L34 = 🇪🇺 42 · M · cintura 81 cm, pierna 86 cm");
  assert.equal(texto("pantalón 48"), "👖 Pantalón 🇪🇺 48 = 🇺🇸🇬🇧 W38 · XL");
  assert.equal(texto("pantalón 40"), "👖 Pantalón 🇺🇸🇬🇧 W40 = 🇪🇺 50 · XL · cintura 102 cm · si es la 🇪🇺 40 = 🇺🇸🇬🇧 W31 · M");
  ponerIdioma("en");
  assert.equal(texto("jeans 32"), "👖 Trousers 🇺🇸🇬🇧 W32 = 🇪🇺 42 · M · waist 81 cm");
  ponerIdioma("es");
  assert.equal(textoPantalon(null), "");
});

test("también seleccionándolo en una web", () => {
  ponerIdioma("es");
  assert.match(medidaDeSeleccion("jeans 32/34").frase, /W32 L34 = 🇪🇺 42/);
});
