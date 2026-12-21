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

test("el tique suma justo el total, con sus devoluciones aparte", () => {
  const { lineasTique, TIQUE_LINEAS } = require("../logica.js");
  assert.equal(medidasTarjeta("tique").formato, "tique");
  const g = (categoria, valor, to = "EUR") => ({ from: "JPY", to, categoria, valor, cantidad: 1 });
  const suma = (l) => Math.round(l.reduce((s, x) => s + x.total * 100, 0)) / 100;
  // Tres de 3,334: redondeados suman 9,99 y el total es 10.
  const tercios = lineasTique([g("comida", 3.334), g("transporte", 3.334), g("ocio", 3.334)]);
  assert.equal(suma(tercios), 10);
  assert.deepEqual(lineasTique([g("comida", 10), g("comida", 5), g("ocio", 2), g("ocio", 1, "USD")]), [
    { que: "comida", n: 2, total: 15 }, { que: "ocio", n: 1, total: 2 },
  ]);
  const muchas = lineasTique(Array.from({ length: 10 }, (_, i) => g(`c${i}`, 20 - i)));
  assert.equal(muchas.length, TIQUE_LINEAS);
  assert.deepEqual(muchas.at(-1), { que: "resto", n: 4, total: 14 + 13 + 12 + 11 });
  const devuelto = lineasTique([g("comida", 50), g("compras", -20)]);
  assert.deepEqual(devuelto.at(-1), { que: "devuelto", n: 0, total: -20 });
  assert.equal(suma(devuelto), 30);
  assert.deepEqual(lineasTique([]), []);
});
