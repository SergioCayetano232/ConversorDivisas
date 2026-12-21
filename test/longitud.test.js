const { test } = require("node:test");
const assert = require("node:assert");
const { leerLongitud, convertirLongitud, textoLongitud, leerOmnibox, leerAltura, leerDistancia, leerBulto, textoBulto, medidaDeSeleccion, evaluar } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const texto = (t) => textoLongitud(leerLongitud(t));

test("lee las longitudes como se escriben", () => {
  assert.deepEqual(leerLongitud("55in"), { valor: 55, de: "in" });
  assert.deepEqual(leerLongitud("55 in"), { valor: 55, de: "in" });
  assert.deepEqual(leerLongitud('32"'), { valor: 32, de: "in" });
  assert.deepEqual(leerLongitud("1 inch"), { valor: 1, de: "in" });
  assert.deepEqual(leerLongitud("6 inches"), { valor: 6, de: "in" });
  assert.deepEqual(leerLongitud("15,6 pulgadas"), { valor: 15.6, de: "in" });
  assert.deepEqual(leerLongitud("40cm"), { valor: 40, de: "cm" });
  assert.deepEqual(leerLongitud("55 centímetros"), { valor: 55, de: "cm" });
  assert.deepEqual(leerLongitud("10 centimeters"), { valor: 10, de: "cm" });
  assert.deepEqual(leerLongitud("10mm"), { valor: 10, de: "mm" });
  assert.deepEqual(leerLongitud("6,5 milímetros"), { valor: 6.5, de: "mm" });
  assert.deepEqual(leerLongitud("3 millimeters"), { valor: 3, de: "mm" });
});

test("lo que no son longitudes, no", () => {
  for (const t of ["in", "55", "20 in usd", "6ft", "-5 cm", "", undefined]) assert.equal(leerLongitud(t), null, String(t));
});

test("no pisa las otras medidas ni el \"in\" de las divisas", () => {
  assert.equal(leerOmnibox("20 in usd", { from: "EUR", to: "USD" }).from, "USD");
  assert.equal(leerAltura("55in"), null);
  assert.equal(leerDistancia("40cm"), null);
  assert.equal(leerAltura("10mm"), null);
  assert.equal(leerDistancia("10mm"), null);
  assert.equal(leerOmnibox("10 mm", { from: "EUR", to: "USD" }), null);
});

test("de pulgadas a centímetros y al revés", () => {
  cerca(convertirLongitud({ valor: 1, de: "in" }).valor, 2.54);
  cerca(convertirLongitud({ valor: 2.54, de: "cm" }).valor, 1);
  assert.equal(convertirLongitud({ valor: 1, de: "cm" }).a, "in");
  cerca(convertirLongitud({ valor: 25.4, de: "mm" }).valor, 1);
});

test("el texto, con un decimal", () => {
  assert.equal(texto("55in"), "55 in = 139,7 cm");
  assert.equal(texto("40cm"), "40 cm = 15,7 in");
  assert.equal(textoLongitud(null), "");
});

test("los mm, con dos decimales para que no salgan a cero", () => {
  assert.equal(texto("10mm"), "10 mm = 0,39 in");
  assert.equal(texto("3 mm"), "3 mm = 0,12 in");
});

test("en inglés, con punto", () => {
  ponerIdioma("en");
  try {
    assert.equal(texto("55in"), "55 in = 139.7 cm");
  } finally {
    ponerIdioma("es");
  }
});

test("la maleta de cabina, de pulgadas a centímetros, con los litros y lo que suma", () => {
  assert.equal(textoBulto(leerBulto("22x14x9 in")), "22×14×9 in = 55,9×35,6×22,9 cm · 45,4 l · suman 114 cm");
  assert.equal(textoBulto(leerBulto("55 x 40 x 20 cm")), "55×40×20 cm = 21,7×15,7×7,9 in · 44 l · suman 115 cm");
  assert.equal(textoBulto(leerBulto('22"x14"x9"')), textoBulto(leerBulto("22 in × 14 in × 9 in")));
  assert.equal(textoBulto(leerBulto("21,5*13.5*8 pulgadas")), "21,5×13,5×8 in = 54,6×34,3×20,3 cm · 38,1 l · suman 109 cm");
  assert.equal(textoBulto(leerBulto("100x50x20 mm")), "100×50×20 mm = 3,9×2×0,8 in · 0,1 l · suman 17 cm");
});

test("sin unidad es una cuenta, y con dos medidas o mezclando no es un bulto", () => {
  for (const t of ["55x40x20", "22x14 in", "22 in x 14 cm x 9 in", "0x14x9 in", "3x2 4,50", "22x14x9 usd", ""]) assert.equal(leerBulto(t), null, t);
  assert.equal(evaluar("55x40x20"), 44000);
});

test("también seleccionando las medidas en una tienda", () => {
  assert.equal(medidaDeSeleccion("Dimensions: 22 x 14 x 9 in.").de, "22×14×9 in");
  assert.equal(medidaDeSeleccion('22" x 14" x 9"').de, "22×14×9 in", "las comillas del final se las come al limpiar");
});
