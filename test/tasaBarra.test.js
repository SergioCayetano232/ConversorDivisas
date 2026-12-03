const { test } = require("node:test");
const assert = require("node:assert");
const { esTasaBarra, resumenTasaBarra, leerFechaBarra, resumenFechaBarra } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const par = { from: "EUR", to: "USD" };
const puntos = [
  { fecha: "2026-10-30", valor: 1.1 },
  { fecha: "2026-11-02", valor: 1.111 },
];

test("entiende tasa y rate, nada más", () => {
  assert.equal(esTasaBarra("tasa"), true);
  assert.equal(esTasaBarra("  Tasa "), true);
  assert.equal(esTasaBarra("rate"), true);
  assert.equal(esTasaBarra("tasa usd"), false);
  assert.equal(esTasaBarra("20 usd"), false);
  assert.equal(esTasaBarra(""), false);
  assert.equal(esTasaBarra(null), false);
});

test("la tasa con lo que ha cambiado desde el día anterior", () => {
  ponerIdioma("es");
  const r = resumenTasaBarra(par, puntos);
  assert.match(r.principal, /^1 EUR = 1,1110 USD · ▲ 1,00\s%$/);
  assert.equal(r.detalle[0], "1 USD = 0,9001 EUR");
  assert.match(r.detalle[1], /Tasa del BCE del 2 nov/);
});

test("si baja, la flecha para abajo", () => {
  ponerIdioma("es");
  const r = resumenTasaBarra(par, [{ fecha: "2026-10-30", valor: 1.111 }, { fecha: "2026-11-02", valor: 1.1 }]);
  assert.match(r.principal, /▼/);
});

test("con un solo día, la tasa a secas", () => {
  ponerIdioma("es");
  assert.equal(resumenTasaBarra(par, puntos.slice(-1)).principal, "1 EUR = 1,1110 USD");
});

test("en inglés, con punto", () => {
  ponerIdioma("en");
  const r = resumenTasaBarra(par, puntos);
  assert.match(r.principal, /^1 EUR = 1\.1110 USD · ▲ 1\.00\s?%$/);
  assert.match(r.detalle[1], /ECB rate from/);
  ponerIdioma("es");
});

test("sin datos o con el mismo par, nada", () => {
  assert.equal(resumenTasaBarra(par, []), null);
  assert.equal(resumenTasaBarra(par, null), null);
  assert.equal(resumenTasaBarra({ from: "EUR", to: "EUR" }, puntos), null);
  assert.equal(resumenTasaBarra(par, [{ fecha: "2026-11-02", valor: 0 }]), null);
});

const HOY = "2026-12-03";
const conFecha = (texto) => leerFechaBarra(texto, par, null, HOY);

test("cd con fecha: la cantidad, las divisas y el día", () => {
  assert.deepEqual(conFecha("100 usd 1 ene 2025"), { cantidad: 100, from: "USD", to: "EUR", fecha: "2025-01-01" });
  assert.deepEqual(conFecha("50 gbp a jpy el 15 de marzo de 2024"), { cantidad: 50, from: "GBP", to: "JPY", fecha: "2024-03-15" });
  assert.equal(conFecha("100 usd 2025-06-30").fecha, "2025-06-30");
  assert.equal(conFecha("100 usd 30/6/2025").fecha, "2025-06-30");
  assert.equal(conFecha("100 usd jan 5, 2025").fecha, "2025-01-05");
  assert.equal(conFecha("100 usd on 5 january 2025").fecha, "2025-01-05");
});

test("cd con fecha: hace un tiempo", () => {
  assert.equal(conFecha("100 usd hace 6 meses").fecha, "2026-06-03");
  assert.equal(conFecha("100 usd hace un año").fecha, "2025-12-03");
  assert.equal(conFecha("100 usd hace 10 días").fecha, "2026-11-23");
  assert.equal(conFecha("100 usd hace 2 semanas").fecha, "2026-11-19");
  assert.equal(conFecha("100 usd 1 year ago").fecha, "2025-12-03");
  assert.equal(conFecha("100 usd 3 months ago").fecha, "2026-09-03");
});

test("cd con fecha: sin fecha, con hoy, futura, de antes del BCE o mal escrita, nada", () => {
  assert.equal(conFecha("100 usd"), null);
  assert.equal(conFecha("100 usd 3 dic 2026"), null, "hoy es la de siempre");
  assert.equal(conFecha("100 usd 1 ene 2027"), null, "futura");
  assert.equal(conFecha("100 usd 1 ene 1990"), null, "antes del euro");
  assert.equal(conFecha("100 usd 30 feb 2025"), null, "no existe");
  assert.equal(conFecha("3 mil 2025"), null, "no es un mes");
  assert.equal(conFecha("1 ene 2025"), null, "sin cantidad");
  assert.equal(conFecha("3,50 usd/gal 1 ene 2025"), null, "con unidad no");
});

test("cd con fecha: lo que valía, lo que vale hoy y la tasa de entonces", () => {
  const r = resumenFechaBarra({ cantidad: 100, from: "USD", to: "EUR", fecha: "2025-01-01" }, { fecha: "2025-01-01", valor: 0.965 }, 0.92);
  assert.equal(r.principal, "100,00 USD el 1 ene 2025 = 96,50 EUR");
  assert.match(r.detalle[0], /^Hoy, 92,00 EUR \(-4,7\s%\)$/);
  assert.equal(r.detalle[1], "1 USD = 0,9650 EUR");
  assert.equal(r.detalle.length, 2);
});

test("cd con fecha: en fin de semana avisa de qué día es la tasa", () => {
  const r = resumenFechaBarra({ cantidad: 100, from: "USD", to: "EUR", fecha: "2025-01-04" }, { fecha: "2025-01-03", valor: 0.97 }, 0.92);
  assert.match(r.detalle[2], /^Ese día no hubo tasa; es la del vie, 3 ene 2025$/);
  assert.equal(resumenFechaBarra({ cantidad: 1, from: "USD", to: "EUR", fecha: "2025-01-04" }, null, 0.92), null);
});

test("cd con fecha: en inglés", () => {
  ponerIdioma("en");
  try {
    const r = resumenFechaBarra({ cantidad: 100, from: "USD", to: "EUR", fecha: "2025-01-01" }, { fecha: "2025-01-01", valor: 0.965 }, 0.92);
    assert.equal(r.principal, "100.00 USD on Jan 1, 2025 = 96.50 EUR");
  } finally {
    ponerIdioma("es");
  }
});
