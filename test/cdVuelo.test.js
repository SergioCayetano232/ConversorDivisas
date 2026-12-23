const { test } = require("node:test");
const assert = require("node:assert");
const { buscarCiudad, ciudadDeCasa, leerVuelo, datosVuelo, textoVuelo } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("encuentra la ciudad como la escribas, o por su divisa", () => {
  ponerIdioma("es");
  for (const t of ["tokio", "Tokio", "tokyo", "TOKYO", "jpy"]) assert.equal(buscarCiudad(t).nombre, "Tokio", t);
  for (const t of ["nueva york", "Nueva-York", "new york"]) assert.equal(buscarCiudad(t)?.nombre, "Nueva York", t);
  assert.equal(buscarCiudad("lisboa").nombre, "Lisboa");
  assert.equal(buscarCiudad("narnia"), null);
  assert.equal(buscarCiudad(""), null);
});

test("tu ciudad: la de tu zona si cuadra con tu divisa", () => {
  ponerIdioma("es");
  assert.equal(ciudadDeCasa("EUR", "Europe/Madrid").nombre, "Madrid");
  assert.equal(ciudadDeCasa(null, "Europe/Madrid").nombre, "Madrid");
  // Con el euro pero en Chicago, la del euro.
  assert.equal(ciudadDeCasa("EUR", "America/Chicago").nombre, "París");
  assert.equal(ciudadDeCasa(null, "Asia/Tokyo").nombre, "Tokio");
  assert.equal(ciudadDeCasa(null, "Antarctica/Troll"), null);
});

test("lee el destino, y el origen si lo dices", () => {
  assert.equal(leerVuelo("vuelo tokio").desde, null);
  assert.equal(leerVuelo("vuelo tokio").hasta.nombre, "Tokio");
  const doble = leerVuelo("vuelo de lisboa a tokio");
  assert.deepEqual([doble.desde.nombre, doble.hasta.nombre], ["Lisboa", "Tokio"]);
  assert.equal(leerVuelo("flight from lisbon to tokyo").desde.nombre, "Lisboa");
  for (const t of ["vuelo narnia", "vuelo de narnia a tokio", "vuelo", "tokio", "", undefined]) assert.equal(leerVuelo(t), null, String(t));
});

test("km, horas a cuartos y la huella de ida y vuelta", () => {
  ponerIdioma("es");
  const v = datosVuelo(buscarCiudad("madrid"), buscarCiudad("tokio"));
  assert.equal(v.km, 10760);
  assert.equal(v.horas, 14);
  assert.equal(v.co2, 2152);
  assert.equal(v.horas * 4 % 1, 0);
  assert.equal(datosVuelo(buscarCiudad("madrid"), buscarCiudad("madrid")), null);
  // Lo corto lo marca, que igual compensa el tren.
  assert.equal(datosVuelo(buscarCiudad("madrid"), buscarCiudad("lisboa")).corto, false);
});

test("el texto", () => {
  ponerIdioma("es");
  assert.equal(textoVuelo(leerVuelo("vuelo tokio"), "EUR", "Europe/Madrid"), "✈️ Madrid → Tokio: 10.760 km · ≈ 14 h en directo · ≈ 2,2 t de CO₂ ida y vuelta");
  assert.match(textoVuelo(leerVuelo("vuelo nueva york"), "EUR", "Europe/Madrid"), /≈ 7 h 45 min en directo/);
  assert.match(textoVuelo(leerVuelo("vuelo madrid"), "EUR", "Europe/Madrid"), /Ya estás ahí/);
  assert.match(textoVuelo(leerVuelo("vuelo tokio"), null, "Antarctica/Troll"), /No sé desde dónde sales/);
  ponerIdioma("en");
  assert.equal(textoVuelo(leerVuelo("flight tokyo"), "USD", "America/Chicago"), "✈️ Chicago → Tokyo: 10,140 km · ≈ 13 h 15 min nonstop · ≈ 2 t of CO₂ return");
  ponerIdioma("es");
  assert.equal(textoVuelo(null), "");
});
