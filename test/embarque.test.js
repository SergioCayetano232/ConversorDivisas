const { test } = require("node:test");
const assert = require("node:assert");
const { barrasEmbarque, BARRAS_EMBARQUE, divisaDelDestino, medidasTarjeta } = require("../logica.js");

test("la de embarque mide como la postal y no se estira", () => {
  assert.deepEqual(medidasTarjeta("embarque"), { ancho: 1080, alto: 1350, arriba: 0, formato: "embarque" });
  assert.equal(medidasTarjeta("historia").formato, "historia");
});

test("el mismo viaje, el mismo código; otro viaje, otro", () => {
  const a = barrasEmbarque("Japón 2026-12-01");
  assert.deepEqual(a, barrasEmbarque("Japón 2026-12-01"));
  assert.notDeepEqual(a, barrasEmbarque("Lisboa 2026-12-01"));
  assert.equal(a.length, BARRAS_EMBARQUE);
});

test("barras de 1 a 4 y huecos de 1 a 3, con los extremos finos", () => {
  const barras = barrasEmbarque("x");
  for (const b of barras) {
    assert.ok(b.barra >= 1 && b.barra <= 4);
    assert.ok(b.hueco >= 1 && b.hueco <= 3);
  }
  assert.deepEqual(barras.slice(0, 2).map((b) => b.barra), [1, 1]);
  assert.deepEqual(barras.slice(-2).map((b) => b.barra), [1, 1]);
});

test("el destino es la divisa de allí que más pesa", () => {
  const gastos = [
    { from: "JPY", to: "EUR", valor: 30 },
    { from: "KRW", to: "EUR", valor: 50 },
    { from: "JPY", to: "EUR", valor: 40 },
    { from: "EUR", to: "EUR", valor: 500 },
  ];
  assert.equal(divisaDelDestino(gastos, "EUR"), "JPY");
  assert.equal(divisaDelDestino([{ from: "EUR", to: "EUR", valor: 10 }], "EUR"), null);
  assert.equal(divisaDelDestino([], "EUR"), null);
});
