const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, trabajoDelViaje } = require("../logica.js");

const gasto = (cambios) => crearGasto({ id: Math.random().toString(36), from: "JPY", to: "EUR", cantidad: 1000, valor: 6, cuando: 1, ...cambios });
const hora = { precio: 15, divisa: "EUR" };

test("el total del viaje pasado a trabajo, en días si es mucho", () => {
  const r = trabajoDelViaje([gasto({ valor: 600 }), gasto({ valor: 360 })], hora);
  assert.equal(r.total, 960);
  assert.equal(r.to, "EUR");
  // 960 / 15 = 64 h, ocho jornadas
  assert.equal(r.min, 64 * 60);
});

test("las devoluciones restan", () => {
  const r = trabajoDelViaje([gasto({ valor: 45 }), gasto({ valor: -15, cantidad: -1000 })], hora);
  assert.equal(r.min, 120);
});

test("con el sueldo en otra divisa, sin sueldo o sin gastos no sale", () => {
  assert.equal(trabajoDelViaje([gasto({ valor: 600 })], { precio: 15, divisa: "USD" }), null);
  assert.equal(trabajoDelViaje([gasto({ valor: 600 })], null), null);
  assert.equal(trabajoDelViaje([], hora), null);
});

test("si todo es devuelto no hay nada que trabajar", () => {
  assert.equal(trabajoDelViaje([gasto({ valor: 20 }), gasto({ valor: -20, cantidad: -1000 })], hora), null);
});
