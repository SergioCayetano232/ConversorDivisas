const { test } = require("node:test");
const assert = require("node:assert");
const { leerSaldo, recargarSaldo, cuentaSaldo, leerViajes } = require("../logica.js");

const tarjetas = [{ nombre: "Revolut", comision: 0 }, { nombre: "BBVA", comision: 3 }];
const dia = (d) => new Date(`2026-12-${d}T12:00:00`).getTime();
const gasto = (cantidad, d, extra = {}) => ({ id: `${cantidad}${d}`, cantidad, from: "JPY", to: "EUR", valor: cantidad / 160, pago: "tarjeta", comision: 0, cuando: dia(d), ...extra });

test("se carga, se recarga y otra tarjeta empieza de cero", () => {
  const una = recargarSaldo(null, { tarjeta: "Revolut", divisa: "JPY", cantidad: 30000 });
  assert.deepEqual(una, { tarjeta: "Revolut", divisa: "JPY", recargas: [30000] });
  const dos = recargarSaldo(una, { tarjeta: "Revolut", divisa: "JPY", cantidad: 20000 });
  assert.deepEqual(dos.recargas, [30000, 20000]);
  assert.deepEqual(recargarSaldo(dos, { tarjeta: "Revolut", divisa: "THB", cantidad: 5000 }).recargas, [5000]);
  assert.equal(recargarSaldo(dos, { tarjeta: "Revolut", divisa: "JPY", cantidad: -3 }), null);
  assert.equal(leerSaldo({ tarjeta: "Revolut", divisa: "JPY", recargas: [] }), null);
});

test("descuenta lo pagado con esa tarjeta en esa divisa, y nada más", () => {
  const saldo = { tarjeta: "Revolut", divisa: "JPY", recargas: [30000, 20000] };
  const gastos = [
    gasto(8000, 20), gasto(4000, 21), gasto(-1000, 21),
    gasto(5000, 21, { comision: 3 }),
    gasto(3000, 21, { pago: "efectivo" }),
    gasto(10, 21, { from: "EUR" }),
  ];
  const c = cuentaSaldo(saldo, gastos, tarjetas, "2026-12-21");
  assert.deepEqual(c, { tarjeta: "Revolut", divisa: "JPY", cargado: 50000, gastado: 11000, queda: 39000, recargas: 2, dias: 7 });
});

test("en números rojos no hay días que contar; sin la tarjeta, nada", () => {
  const saldo = { tarjeta: "Revolut", divisa: "JPY", recargas: [5000] };
  const c = cuentaSaldo(saldo, [gasto(6000, 20)], tarjetas, "2026-12-21");
  assert.equal(c.queda, -1000);
  assert.equal(c.dias, null);
  assert.equal(cuentaSaldo({ ...saldo, tarjeta: "N26" }, [], tarjetas), null);
  assert.equal(cuentaSaldo(saldo, [], tarjetas).dias, null);
});

test("va con el viaje", () => {
  const v = leerViajes({ activo: "x", lista: [{ id: "x", gastos: [], saldo: { tarjeta: "Revolut", divisa: "JPY", recargas: [30000] } }] });
  assert.deepEqual(v.lista[0].saldo, { tarjeta: "Revolut", divisa: "JPY", recargas: [30000] });
});
