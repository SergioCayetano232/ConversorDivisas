const { test } = require("node:test");
const assert = require("node:assert");
const { conversionHoy, HOY_SERIAN_MINIMO } = require("../logica.js");

const ahora = new Date(2026, 11, 22, 12).getTime();
const ayer = new Date(2026, 11, 21, 23, 30).getTime();

test("una de otro día, con la tasa de hoy", () => {
  const r = conversionHoy({ from: "EUR", to: "USD", cantidad: 100, resultado: 105, cuando: ayer }, 1.071, ahora);
  assert.equal(r.resultado.toFixed(2), "107.10");
  assert.equal(r.sentido, "sube");
  assert.ok(Math.abs(r.cambio - 0.02) < 1e-9);
  assert.equal(conversionHoy({ from: "EUR", to: "USD", cantidad: 100, resultado: 110, cuando: ayer }, 1.071, ahora).sentido, "baja");
});

test("las de hoy no, que la tasa es la misma", () => {
  const hoyPronto = new Date(2026, 11, 22, 0, 5).getTime();
  assert.equal(conversionHoy({ from: "EUR", to: "USD", cantidad: 100, resultado: 105, cuando: hoyPronto }, 1.2, ahora), null);
});

test("por debajo de una décima es igual", () => {
  const r = conversionHoy({ from: "EUR", to: "JPY", cantidad: 1000, resultado: 165000, cuando: ayer }, 165.1, ahora);
  assert.ok(Math.abs(r.cambio) < HOY_SERIAN_MINIMO);
  assert.equal(r.sentido, "igual");
});

test("sin tasa o con la entrada rota, nada", () => {
  const e = { from: "EUR", to: "USD", cantidad: 100, resultado: 105, cuando: ayer };
  for (const t of [null, undefined, 0, -1, NaN]) assert.equal(conversionHoy(e, t, ahora), null);
  assert.equal(conversionHoy({ ...e, from: "XXX" }, 1.1, ahora), null);
  assert.equal(conversionHoy({ ...e, resultado: 0 }, 1.1, ahora), null);
  assert.equal(conversionHoy(null, 1.1, ahora), null);
});
