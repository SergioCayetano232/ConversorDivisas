const { test } = require("node:test");
const assert = require("node:assert");
const { leerGrados, convertirGrados, textoGrados, leerOmnibox } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const texto = (t) => textoGrados(leerGrados(t));

test("lee los grados como se escriben", () => {
  assert.deepEqual(leerGrados("75f"), { valor: 75, de: "f" });
  assert.deepEqual(leerGrados("75 °F"), { valor: 75, de: "f" });
  assert.deepEqual(leerGrados("20 celsius"), { valor: 20, de: "c" });
  assert.deepEqual(leerGrados("-5 c"), { valor: -5, de: "c" });
  assert.deepEqual(leerGrados("−40F"), { valor: -40, de: "f" }, "con el menos de verdad");
  assert.deepEqual(leerGrados("98,6f"), { valor: 98.6, de: "f" });
  assert.deepEqual(leerGrados("98.6f"), { valor: 98.6, de: "f" });
});

test("lo que no son grados, no", () => {
  for (const t of ["20 cad", "f", "20", "20 usd", "", "20 fc", undefined]) assert.equal(leerGrados(t), null, String(t));
});

test("las divisas siguen siendo divisas", () => {
  assert.equal(leerGrados("20 chf"), null);
  assert.ok(leerOmnibox("20 chf", { from: "EUR", to: "USD" }));
});

test("de Fahrenheit a Celsius y al revés", () => {
  cerca(convertirGrados({ valor: 32, de: "f" }).valor, 0);
  cerca(convertirGrados({ valor: 212, de: "f" }).valor, 100);
  cerca(convertirGrados({ valor: 100, de: "c" }).valor, 212);
  assert.equal(convertirGrados({ valor: 0, de: "c" }).a, "f");
  cerca(convertirGrados({ valor: -40, de: "f" }).valor, -40);
});

test("el texto, con un decimal", () => {
  assert.equal(texto("75f"), "75 °F = 23,9 °C");
  assert.equal(texto("20c"), "20 °C = 68 °F");
  assert.equal(texto("98,6 f"), "98,6 °F = 37 °C");
  assert.equal(texto("32f"), "32 °F = 0 °C", "sin -0");
  assert.equal(textoGrados(null), "");
});

test("los kelvin, solo con la palabra entera", () => {
  assert.deepEqual(leerGrados("300 kelvin"), { valor: 300, de: "k" });
  assert.deepEqual(leerGrados("300 Kelvins"), { valor: 300, de: "k" });
  assert.equal(leerGrados("300 K"), null);
  assert.equal(leerGrados("-5 kelvin"), null);
  assert.equal(leerOmnibox("300k", { from: "EUR", to: "USD" }).cantidad, 300000);
  assert.equal(textoGrados(leerGrados("300 kelvin")), "300 K = 26,9 °C");
  assert.equal(textoGrados(leerGrados("273,15 kelvin")), "273,2 K = 0 °C");
});

test("en inglés, con punto", () => {
  ponerIdioma("en");
  try {
    assert.equal(texto("75f"), "75 °F = 23.9 °C");
  } finally {
    ponerIdioma("es");
  }
});

test("con humedad, lo que marca la tabla del servicio meteorológico", () => {
  const { leerBochorno, indiceCalor, textoBochorno, medidaDeSeleccion } = require("../logica.js");
  // Fahrenheit, humedad y lo que pone la tabla publicada del NWS.
  for (const [t, h, tabla] of [[80, 40, 80], [90, 50, 95], [90, 80, 113], [100, 40, 109], [100, 60, 129], [86, 90, 105], [110, 40, 136]]) {
    assert.ok(Math.abs(indiceCalor(t, h) - tabla) <= 1, `${t} °F ${h} %: ${indiceCalor(t, h)}`);
  }
  assert.equal(indiceCalor(75, 90), null);
  assert.deepEqual(leerBochorno("32c 80%"), { valor: 32, de: "c", humedad: 80 });
  assert.deepEqual(leerBochorno("90 °F con 70% de humedad"), { valor: 90, de: "f", humedad: 70 });
  assert.deepEqual(leerBochorno("31,5c 75 humedad"), { valor: 31.5, de: "c", humedad: 75 });
  for (const no of ["32c", "32 80%", "32c 120%", "80%", "32c 80", "900c 20%"]) assert.equal(leerBochorno(no), null, no);
  assert.match(textoBochorno(leerBochorno("32c 80%")), /^32 °C con 80 % de humedad = como 44 °C · 🥵/);
  assert.match(textoBochorno(leerBochorno("20c 80%")), /por debajo de 27 °C/);
  assert.match(textoBochorno(leerBochorno("90f 50%")), /como 95 °F/);
});
