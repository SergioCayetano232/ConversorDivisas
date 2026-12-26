const { test } = require("node:test");
const assert = require("node:assert");
const { billeteTarjeta, rosetaBillete, MICROTEXTO_TARJETA } = require("../logica.js");

test("la misma roseta que el resultado del popup", () => {
  assert.deepEqual(billeteTarjeta("EUR", "JPY").trazos, rosetaBillete("JPY").trazos);
});

test("el símbolo de la divisa a la que conviertes", () => {
  assert.equal(billeteTarjeta("EUR", "JPY").simbolo, "¥");
});

test("el microtexto con el par, a la medida de la tarjeta", () => {
  const { micro } = billeteTarjeta("USD", "EUR");
  assert.ok(micro.startsWith("USD · EUR · "));
  assert.equal(micro.length, MICROTEXTO_TARJETA);
});

test("sin divisa válida no hay billete", () => {
  assert.equal(billeteTarjeta("EUR", "xx"), null);
  assert.equal(billeteTarjeta("", "EUR"), null);
});

test("el billete de allí, el del precio: su color y su valor en la marca de agua", () => {
  const { alli } = billeteTarjeta("JPY", "EUR");
  assert.deepEqual(alli, { color: "#3F6FA7", valor: "1000", simbolo: "¥" });
  assert.equal(billeteTarjeta("GBP", "EUR").alli.valor, "20");
});

test("de una que no tengo, un color fijo sacado del código y solo el símbolo", () => {
  const { billeteDeAlli } = require("../logica.js");
  const a = billeteDeAlli("ISK");
  assert.match(a.color, /^hsl\(\d+ 42% 50%\)$/);
  assert.deepEqual(billeteDeAlli("ISK"), a);
  assert.equal(a.valor, undefined);
  assert.equal(billeteDeAlli("xx"), null);
});
