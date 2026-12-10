const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, leerGastos, repartirCuenta, gastoDeLaCuenta, propinasDelViaje } = require("../logica.js");

const gasto = (cambios) => crearGasto({ id: Math.random().toString(36), from: "JPY", to: "EUR", cantidad: 1000, valor: 6, cuando: 1, ...cambios });

test("la cuenta apuntada lleva tu parte de la propina", () => {
  const r = repartirCuenta(9000, 0.006, { propina: 10, personas: 3 });
  const g = gastoDeLaCuenta(r, { id: "a", from: "JPY", to: "EUR", rate: 0.006, pago: "tarjeta", comision: 0, cuando: 1, concepto: "Cuenta" });
  assert.equal(g.propina, 300);
  const sin = gastoDeLaCuenta(repartirCuenta(9000, 0.006, { propina: 0, personas: 3 }), { id: "b", from: "JPY", to: "EUR", rate: 0.006, pago: "tarjeta", comision: 0, cuando: 1, concepto: "Cuenta" });
  assert.equal(sin.propina, undefined);
});

test("la propina se guarda y se lee, y la rara se tira", () => {
  assert.equal(leerGastos([{ ...gasto({}), propina: 100 }])[0].propina, 100);
  assert.equal(leerGastos([{ ...gasto({}), propina: 5000 }])[0].propina, undefined);
  assert.equal(leerGastos([{ ...gasto({}), propina: "x" }])[0].propina, undefined);
});

test("suma la parte de propina de las cuentas y los gastos que se llaman propina", () => {
  const gastos = [
    gasto({ cantidad: 3300, valor: 19.8, propina: 300 }),
    gasto({ concepto: "Propina del guía", cantidad: 2000, valor: 12 }),
    gasto({ concepto: "Tips", cantidad: 500, valor: 3 }),
    gasto({ concepto: "Ramen", cantidad: 1500, valor: 9 }),
    gasto({ concepto: "Tipsy bar", cantidad: 1500, valor: 9 }),
  ];
  const p = propinasDelViaje(gastos);
  assert.equal(p.total, 16.8);
  assert.equal(p.to, "EUR");
  assert.equal(p.n, 3);
});

test("sin propinas no hay nada que decir", () => {
  assert.equal(propinasDelViaje([gasto({ concepto: "Ramen" })]), null);
  assert.equal(propinasDelViaje([]), null);
});
