const { test } = require("node:test");
const assert = require("node:assert");
const { CABINAS, leerCabina, cabeEn, textoCabina, leerBulto, leerLiquidos, pasosLiquidos } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende la aerolínea y, si quieres, tu maleta", () => {
  assert.deepEqual(leerCabina("cabina ryanair"), { aerolinea: "ryanair", bulto: null });
  assert.deepEqual(leerCabina("equipaje de mano Vueling"), { aerolinea: "vueling", bulto: null });
  assert.deepEqual(leerCabina("carry-on BA"), { aerolinea: "britishairways", bulto: null });
  assert.deepEqual(leerCabina("cabina air europa"), { aerolinea: "aireuropa", bulto: null });
  assert.deepEqual(leerCabina("maleta de mano easyjet 50x35x20"), { aerolinea: "easyjet", bulto: [50, 35, 20] });
  assert.deepEqual(leerCabina("cabina wizz air 55 x 40 x 23 cm"), { aerolinea: "wizz", bulto: [55, 40, 23] });
  const pulgadas = leerCabina("cabin klm 22x14x9 in").bulto;
  assert.deepEqual(pulgadas.map((n) => Math.round(n * 10) / 10), [55.9, 35.6, 22.9]);
  // Una que no tengo: te digo cuáles sí.
  assert.deepEqual(leerCabina("cabina binter"), { aerolinea: null, bulto: null });
  for (const t of ["cabina", "ryanair", "cabina 55x40x20", "", undefined]) assert.equal(leerCabina(t), null, String(t));
  // Las medidas a secas siguen siendo lo de antes.
  assert.ok(leerBulto("55x40x20 cm"));
});

test("cabe girándola, pero ni un centímetro de más", () => {
  assert.deepEqual(cabeEn([20, 40, 30], [40, 30, 20]), { cabe: true, sobra: 0 });
  assert.deepEqual(cabeEn([41, 30, 20], [40, 30, 20]), { cabe: false, sobra: 1 });
  assert.equal(cabeEn([35, 35, 20], [40, 30, 20]).cabe, false);
});

test("lo gratis, la maleta y si cabe la tuya", () => {
  ponerIdioma("es");
  const ryanair = textoCabina(leerCabina("cabina ryanair"));
  assert.match(ryanair, /^✈️ Ryanair · gratis, bajo el asiento: 40×30×20 cm · la maleta de 55×40×20 cm y 10 kg, pagando/);
  assert.match(ryanair, /míralo en su web/);
  assert.match(textoCabina(leerCabina("cabina iberia")), /incluida/);
  assert.match(textoCabina(leerCabina("cabina vueling 40x20x30")), /✅ tu 40×20×30 cabe en la gratis/);
  assert.match(textoCabina(leerCabina("cabina easyjet 50x35x20")), /no cabe en la gratis \(se pasa 5 cm\), pero sí en la maleta/);
  assert.match(textoCabina(leerCabina("cabina ryanair 60x40x20")), /no cabe ni en la maleta: se pasa 5 cm/);
  assert.match(textoCabina(leerCabina("cabina binter")), /^✈️ No tengo esa aerolínea\. Estas sí: Ryanair, easyJet/);
  ponerIdioma("en");
  assert.match(textoCabina(leerCabina("cabin ryanair")), /free, under the seat: 40×30×20 cm/);
  ponerIdioma("es");
  assert.equal(textoCabina(null), "");
});

test("la tabla está entera y la maleta es más grande que lo gratis", () => {
  for (const [clave, [nombre, gratis, maleta, kg, incluida]] of Object.entries(CABINAS)) {
    assert.ok(nombre && gratis.length === 3 && maleta.length === 3, clave);
    assert.ok(cabeEn(gratis, maleta).cabe, clave);
    assert.ok(kg > 0 && typeof incluida === "boolean", clave);
  }
});

test("líquidos: hasta 100 ml pasa, o 3,4 onzas, que es lo mismo", () => {
  const primero = (t) => pasosLiquidos(leerLiquidos(t))[0];
  for (const t of ["líquidos 100 ml", "liquidos 10cl", "liquids 3.4 oz", "liquids 3,4 fl oz", "líquidos 0,1 l"]) assert.match(primero(t), /^🧴 Pasa/, t);
  for (const t of ["líquidos 101 ml", "líquidos 150ml", "liquids 4 oz", "líquidos 0,5 l"]) assert.match(primero(t), /^⛔ No pasa/, t);
  assert.match(primero("líquidos"), /hasta 100 ml/);
  assert.match(primero("power bank 3"), /hasta 100 ml/);
  assert.equal(pasosLiquidos({ ml: null }).length, 5);
  for (const t of ["100 ml", "liquidación", "líquidos ryanair", "20000 mah", "", undefined]) assert.equal(leerLiquidos(t), null, String(t));
});
