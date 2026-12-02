const { test } = require("node:test");
const assert = require("node:assert");
const { moverExtra, moverExtraPaso, extrasVisibles } = require("../logica.js");

const lista = ["GBP", "JPY", "CHF", "USD", "MXN"];

test("arrastrada sobre otra se queda en su sitio y las de en medio se corren", () => {
  assert.deepEqual(moverExtra(lista, "GBP", "CHF"), ["JPY", "CHF", "GBP", "USD", "MXN"]);
  assert.deepEqual(moverExtra(lista, "MXN", "JPY"), ["GBP", "MXN", "JPY", "CHF", "USD"]);
  assert.deepEqual(moverExtra(lista, "GBP", "MXN"), ["JPY", "CHF", "USD", "MXN", "GBP"]);
  assert.deepEqual(moverExtra(lista, "MXN", "GBP"), ["MXN", "GBP", "JPY", "CHF", "USD"]);
});

test("sobre sí misma o con una que no está, igual que estaba", () => {
  assert.equal(moverExtra(lista, "GBP", "GBP"), lista);
  assert.equal(moverExtra(lista, "GBP", "EUR"), lista);
  assert.equal(moverExtra(lista, "EUR", "GBP"), lista);
  // No toca la de fuera.
  moverExtra(lista, "GBP", "CHF");
  assert.deepEqual(lista, ["GBP", "JPY", "CHF", "USD", "MXN"]);
});

test("con el teclado, de una en una, sin salirse por los extremos", () => {
  assert.deepEqual(moverExtraPaso(lista, "JPY", -1), ["JPY", "GBP", "CHF", "USD", "MXN"]);
  assert.deepEqual(moverExtraPaso(lista, "JPY", 1), ["GBP", "CHF", "JPY", "USD", "MXN"]);
  assert.equal(moverExtraPaso(lista, "GBP", -1), lista);
  assert.equal(moverExtraPaso(lista, "MXN", 1), lista);
  assert.equal(moverExtraPaso(lista, "EUR", 1), lista);
});

test("se salta las del par, que no se ven", () => {
  // Con USD arriba, después de CHF en la rejilla viene MXN.
  const visibles = extrasVisibles(lista, "EUR", "USD");
  assert.deepEqual(moverExtraPaso(lista, "CHF", 1, visibles), ["GBP", "JPY", "USD", "MXN", "CHF"]);
  assert.deepEqual(extrasVisibles(moverExtraPaso(lista, "CHF", 1, visibles), "EUR", "USD"), ["GBP", "JPY", "MXN", "CHF"]);
});
