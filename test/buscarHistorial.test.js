const { test } = require("node:test");
const assert = require("node:assert");
const { HISTORIAL_MAX, HISTORIAL_BUSCAR_DESDE, filtrarHistorial } = require("../logica.js");

const conv = (from, to, cantidad, resultado) => ({ from, to, cantidad, resultado, cuando: 1 });
const lista = [
  conv("EUR", "JPY", 50, 8100),
  conv("JPY", "EUR", 12000, 74.07),
  conv("EUR", "USD", 1000, 1080.5),
  conv("GBP", "EUR", 25.5, 29.9),
];
const de = (q) => filtrarHistorial(lista, q).map((e) => `${e.from}${e.to}${e.cantidad}`);

test("por código y por nombre, en los dos idiomas y sin tildes", () => {
  assert.deepEqual(de("jpy"), ["EURJPY50", "JPYEUR12000"]);
  assert.deepEqual(de("yen"), ["EURJPY50", "JPYEUR12000"]);
  assert.deepEqual(de("dolar"), ["EURUSD1000"]);
  assert.deepEqual(de("dollar"), ["EURUSD1000"]);
  assert.deepEqual(de("libra"), ["GBPEUR25.5"]);
});

test("por cantidad, con o sin separadores, en lo que diste o en lo que salió", () => {
  assert.deepEqual(de("1.000"), ["EURUSD1000"]);
  assert.deepEqual(de("2000"), ["JPYEUR12000"]);
  assert.deepEqual(de("8100"), ["EURJPY50"]);
  assert.deepEqual(de("25,5"), []);
  assert.deepEqual(de("25"), ["GBPEUR25.5"]);
});

test("varias palabras tienen que estar todas", () => {
  assert.deepEqual(de("yen 50"), ["EURJPY50"]);
  assert.deepEqual(de("yen usd"), []);
});

test("sin nada escrito, todo", () => {
  assert.equal(filtrarHistorial(lista, "  "), lista);
  assert.equal(filtrarHistorial(lista, undefined), lista);
});

test("caben cincuenta y el buscador sale a partir de seis", () => {
  assert.equal(HISTORIAL_MAX, 50);
  assert.equal(HISTORIAL_BUSCAR_DESDE, 6);
});
