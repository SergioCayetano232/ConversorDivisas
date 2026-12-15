const { test } = require("node:test");
const assert = require("node:assert");
const { cifraCompleta, cifraConversion, decimalesConversion, leerImporte, textoParaCopiar, fraseParaCopiar, textoConSimbolo } = require("../logica.js");

test("lo que el redondeo se come, con seis cifras", () => {
  assert.deepEqual(cifraCompleta(0.56501234), { valor: 0.565012, decimales: 6 });
  assert.deepEqual(cifraCompleta(0.004567891), { valor: 0.00456789, decimales: 8 });
  assert.deepEqual(cifraCompleta(12.3456), { valor: 12.3456, decimales: 4 });
});

test("si con dos decimales ya está, nada", () => {
  for (const n of [42.79, 1554.2536, 10, 0.5, 1234567.891, 0, NaN, null]) assert.equal(cifraCompleta(n), null, String(n));
});

test("nunca menos de dos decimales", () => {
  assert.deepEqual(cifraCompleta(0.125), { valor: 0.125, decimales: 3 });
});

test("por debajo de diez céntimos, tres cifras que digan algo", () => {
  assert.equal(cifraConversion(0.017235), "0,0172");
  assert.equal(cifraConversion(0.005745), "0,00575");
  assert.equal(cifraConversion(0.0000341), "0,0000341");
  assert.equal(cifraConversion(-0.017235), "-0,0172");
});

test("lo demás, con dos como siempre, y sin ceros de relleno", () => {
  for (const [n, texto] of [[0, "0,00"], [0.05, "0,05"], [0.1, "0,10"], [0.1749, "0,17"], [42.789, "42,79"], [1234.5, "1.234,50"]]) {
    assert.equal(cifraConversion(n), texto);
  }
});

test("una ridícula no se va a veinte decimales", () => {
  assert.equal(decimalesConversion(1e-12), 8);
});

test("lo que se lee abajo se vuelve a entender, y se copia igual", () => {
  for (const n of [0.0172, 0.057, 0.00575]) assert.equal(leerImporte(cifraConversion(n)), n);
  assert.equal(textoParaCopiar(0.017235), "0,0172");
  assert.equal(textoParaCopiar(0.05702), "0,057");
  assert.equal(fraseParaCopiar({ cantidad: 3, from: "JPY", valor: 0.017235, to: "EUR" }), "3,00 JPY = 0,0172 EUR");
  assert.match(textoConSimbolo(0.017235, "EUR"), /^0,0172/);
  assert.match(textoConSimbolo(0.5, "EUR"), /^0,50/);
});
