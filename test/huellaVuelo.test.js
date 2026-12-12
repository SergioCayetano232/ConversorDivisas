const { test } = require("node:test");
const assert = require("node:assert");
const { huellaVuelo, textoHuella, tituloHuella, VUELO_MINIMO_KM } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("de Madrid a Tokio, si el ordenador está en Madrid", () => {
  const h = huellaVuelo("EUR", "JPY", "Europe/Madrid");
  assert.equal(h.desde, "Madrid");
  assert.equal(h.hasta, "Tokio");
  // Unos 10.760 km en línea recta.
  assert.ok(Math.abs(h.km - 10760) <= 30, String(h.km));
  assert.equal(h.co2, Math.round(h.km * 2 * 0.1));
});

test("sin zona que valga, la ciudad de la divisa", () => {
  assert.equal(huellaVuelo("EUR", "JPY", "Asia/Tokyo").desde, "París");
  // La zona es de otra divisa: no te la creo.
  assert.equal(huellaVuelo("GBP", "JPY", "Europe/Madrid").desde, "Londres");
});

test("sin viaje de verdad, nada", () => {
  assert.equal(huellaVuelo("EUR", "EUR", "Europe/Madrid"), null);
  assert.equal(huellaVuelo("EUR", null, "Europe/Madrid"), null);
  assert.equal(huellaVuelo("EUR", "XXX", "Europe/Madrid"), null);
});

test("lo que está cerca no es un vuelo", () => {
  // Viena y Budapest están a unos 215 km.
  assert.equal(huellaVuelo("EUR", "HUF", "Europe/Vienna"), null);
  assert.ok(VUELO_MINIMO_KM > 215);
});

test("el texto, en kilos o en toneladas", () => {
  ponerIdioma("es");
  assert.equal(textoHuella({ km: 10760, co2: 2152 }), "≈ 2,2 t CO₂");
  assert.equal(textoHuella({ km: 1260, co2: 252 }), "≈ 250 kg CO₂");
  assert.match(tituloHuella({ desde: "Madrid", hasta: "Tokio", km: 10760, co2: 2152 }), /^Madrid → Tokio: 10\.760 km/);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoHuella({ km: 10760, co2: 2152 }), "≈ 2.2 t CO₂");
  assert.equal(huellaVuelo("EUR", "JPY", "Europe/Madrid").hasta, "Tokyo");
  ponerIdioma("es");
});
