const { test } = require("node:test");
const assert = require("node:assert");
const { medirTramo, diasEntre, textoTramo } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const serie = [
  { fecha: "2026-10-03", valor: 0.9 },
  { fecha: "2026-10-06", valor: 0.91 },
  { fecha: "2026-10-17", valor: 0.9189 },
  { fecha: "2026-11-02", valor: 0.88 },
];
const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test("del más antiguo al más nuevo, arrastres hacia donde arrastres", () => {
  const ida = medirTramo(serie, 0, 2);
  const vuelta = medirTramo(serie, 2, 0);
  assert.deepEqual(ida, vuelta);
  assert.equal(ida.i, 0);
  assert.equal(ida.j, 2);
  assert.equal(ida.dias, 14);
  cerca(ida.cambio, 0.9189 / 0.9 - 1);
});

test("un solo punto o fuera de la serie no es un tramo", () => {
  assert.equal(medirTramo(serie, 1, 1), null);
  assert.equal(medirTramo(serie, 0, 9), null);
  assert.equal(medirTramo(null, 0, 1), null);
  assert.equal(medirTramo([{ fecha: "2026-10-03", valor: 0 }, ...serie], 0, 1), null);
});

test("los días van por el calendario, también con el cambio de hora", () => {
  assert.equal(diasEntre("2026-10-24", "2026-10-26"), 2);
  assert.equal(diasEntre("2026-03-28", "2026-03-30"), 2);
  assert.equal(diasEntre("2025-12-31", "2026-01-01"), 1);
});

test("el texto, con lo que es en dinero", () => {
  ponerIdioma("es");
  // La fecha lleva el año si no es el de ahora: lo dejo fuera de la comparación.
  assert.match(textoTramo(medirTramo(serie, 0, 2)), /^3 oct.* → 17 oct.* \(14 días\): ▲ 2,10 %$/);
  assert.equal(textoTramo(medirTramo(serie, 0, 2), { cantidad: 1000, from: "USD", to: "EUR" }).split(" · ")[1], "tus 1.000,00 USD, +18,90 EUR");
  assert.equal(textoTramo(medirTramo(serie, 2, 3), { cantidad: 100, from: "USD", to: "EUR" }).split(" · ")[1], "tus 100,00 USD, −3,89 EUR");
  assert.match(textoTramo(medirTramo(serie, 0, 1)), /\(3 días\): ▲ 1,11 %$/);
  // Sin cantidad o sin divisas, solo el cambio.
  assert.equal(textoTramo(medirTramo(serie, 0, 2), { cantidad: 0, from: "USD", to: "EUR" }).includes("·"), false);
  assert.equal(textoTramo(null), "");
});

test("un día y la tasa quieta", () => {
  ponerIdioma("es");
  const quieta = [{ fecha: "2026-10-05", valor: 1.1 }, { fecha: "2026-10-06", valor: 1.1 }];
  assert.match(textoTramo(medirTramo(quieta, 0, 1), { cantidad: 50, from: "EUR", to: "USD" }), /\(1 día\): = 0,00 % · tus 50,00 EUR, 0,00 USD$/);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.match(textoTramo(medirTramo(serie, 0, 2), { cantidad: 1000, from: "USD", to: "EUR" }), /\(14 days\): ▲ 2\.10% · your 1,000\.00 USD, \+18\.90 EUR$/);
  ponerIdioma("es");
});
