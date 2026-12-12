const { test } = require("node:test");
const assert = require("node:assert");
const { dorsoTarjeta } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const ano = new Date().getFullYear();
const serie = [
  { fecha: `${ano}-11-12`, valor: 1.05 },
  { fecha: `${ano}-11-20`, valor: 1.08 },
  { fecha: `${ano}-12-01`, valor: 1.02 },
  { fecha: `${ano}-12-12`, valor: 1.071 },
];

test("con lo que ha subido, la tasa de hoy y los extremos", () => {
  ponerIdioma("es");
  const d = dorsoTarjeta(serie, "EUR", "USD");
  assert.equal(d.sentido, "sube");
  // Intl pone un espacio duro antes del %.
  assert.equal(d.cambio.replace(/\s/g, " "), "▲ 2,00 %");
  assert.equal(d.tasa, "1 EUR = 1,0710 USD");
  assert.equal(d.extremos, "máx 1,0800 · mín 1,0200");
  assert.equal(d.fechas, "12 nov – 12 dic");
  assert.equal(d.titulo, "Último mes");
});

test("la línea va de punta a punta y el piloto cae en su último punto", () => {
  const d = dorsoTarjeta(serie, "EUR", "USD");
  assert.ok(d.linea.startsWith("M0.00,"));
  assert.ok(d.linea.includes("L100.00,"));
  assert.ok(d.area.endsWith("L100,20L0,20Z"));
  assert.equal(d.yUltimo, Number(d.linea.split(",").at(-1)));
  assert.ok(d.yUltimo > 0 && d.yUltimo < 20);
});

test("si baja, lo dice", () => {
  const d = dorsoTarjeta([{ fecha: `${ano}-11-12`, valor: 2 }, { fecha: `${ano}-12-12`, valor: 1.9 }], "GBP", "USD");
  assert.equal(d.sentido, "baja");
  assert.equal(d.cambio.replace(/\s/g, " "), "▼ 5,00 %");
});

test("con menos de dos puntos buenos no hay curva", () => {
  assert.equal(dorsoTarjeta([], "EUR", "USD"), null);
  assert.equal(dorsoTarjeta(null, "EUR", "USD"), null);
  assert.equal(dorsoTarjeta([{ fecha: `${ano}-12-12`, valor: 1 }, { fecha: `${ano}-12-13`, valor: 0 }], "EUR", "USD"), null);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(dorsoTarjeta(serie, "EUR", "USD").extremos, "high 1.0800 · low 1.0200");
  ponerIdioma("es");
});
