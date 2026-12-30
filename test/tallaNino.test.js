const { test } = require("node:test");
const assert = require("node:assert");
const { leerTallaNino, convertirTallaNino, textoTallaNino, leerTalla, TALLAS_BEBE, leerBebe, textoBebe } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const texto = (t) => textoTallaNino(leerTallaNino(t));

test("se pide diciendo que es de niño, delante o detrás", () => {
  for (const t of ["talla niño 28", "talla niña 28", "talla niños 28", "talla de niño 28", "talla 28 niño", "talla bebé 28",
    "kids size 28", "size kids 28", "talla eu 28 niño", "TALLA NIÑO 28"]) {
    assert.deepEqual(leerTallaNino(t), { valor: 28, de: "eu" }, t);
  }
  assert.equal(leerTallaNino("talla niño 24,5").valor, 24.5);
  for (const t of ["talla 28", "talla niño", "talla niño 15", "talla niño 35", "talla niño 28,3", "", undefined]) {
    assert.equal(leerTallaNino(t), null, String(t));
  }
  // La de mayor sigue igual.
  assert.equal(leerTalla("talla 28"), null);
  assert.equal(leerTalla("talla niño 28"), null);
});

test("las de las tablas de las tiendas", () => {
  // Pequeños: la inglesa por la horma, la americana uno más.
  assert.deepEqual(convertirTallaNino({ valor: 20 }), { uk: 3.5, us: 4.5, mayor: false });
  assert.deepEqual(convertirTallaNino({ valor: 25 }), { uk: 7.5, us: 8.5, mayor: false });
  assert.deepEqual(convertirTallaNino({ valor: 30 }), { uk: 11.5, us: 12.5, mayor: false });
  // Pasado el 13½, vuelven al 1 de mayor.
  assert.deepEqual(convertirTallaNino({ valor: 33 }), { uk: 1, us: 2, mayor: true });
  assert.deepEqual(convertirTallaNino({ valor: 34 }), { uk: 2, us: 3, mayor: true });
});

test("el texto, con la Y de los mayores", () => {
  ponerIdioma("es");
  assert.equal(texto("talla niño 25"), "👟 Talla de niño 25 = 🇺🇸 8,5 niño · 🇬🇧 7,5");
  assert.equal(texto("talla niño 33"), "👟 Talla de niño 33 = 🇺🇸 2Y · 🇬🇧 1");
  ponerIdioma("en");
  assert.equal(texto("kids size 25"), "👟 Kids' size 25 = 🇺🇸 8.5 kids · 🇬🇧 7.5");
  ponerIdioma("es");
  assert.equal(textoTallaNino(null), "");
});

test("bebé: por meses, por años o por lo que mide", () => {
  const cm = (t) => leerBebe(t)?.fila[0] ?? null;
  for (const t of ["bebé 12 meses", "bebe 12m", "ropa bebé 12", "baby 1 year", "baby clothes 12 months", "bebé 80 cm", "talla bebé 80", "bebé 75"]) assert.equal(cm(t), 80, t);
  assert.equal(cm("bebé 1 mes"), 56);
  assert.equal(cm("bebé 13 meses"), 86);
  assert.equal(cm("bebé 4 años"), 104);
  for (const t of ["talla bebé 28", "bebé", "bebé 5 años", "bebé 120 cm", "bebé 20 cm", "12 meses", "", undefined]) assert.equal(leerBebe(t), null, String(t));
  assert.equal(leerTallaNino("talla bebé 28").valor, 28);
});

test("bebé: el texto, y la tabla siempre a más", () => {
  ponerIdioma("es");
  assert.equal(textoBebe(leerBebe("bebé 12 meses")), "👶 12 meses = 🇪🇺 80 · 🇺🇸 12M · 🇬🇧 9-12 m · si es para regalar, una más");
  assert.match(textoBebe(leerBebe("bebé 2 años")), /^👶 2 años = 🇪🇺 92/);
  assert.match(textoBebe(leerBebe("bebé 70 cm")), /^👶 70 cm = 🇪🇺 74/);
  assert.ok(TALLAS_BEBE.every(([cm, hasta], i) => !i || (cm > TALLAS_BEBE[i - 1][0] && hasta > TALLAS_BEBE[i - 1][1])));
});
