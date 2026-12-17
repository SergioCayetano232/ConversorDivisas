const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, leerTopeAnio, cuentaDelAnio, limpiarCopia, CLAVES_COPIA } = require("../logica.js");

const dia = (iso) => new Date(`${iso}T12:00`).getTime();
const gasto = (iso, valor, to = "EUR") => crearGasto({ id: Math.random().toString(36), from: "JPY", to, cantidad: valor * 170, valor, cuando: dia(iso) });
const viaje = (id, gastos, presupuesto = null) => ({ id, nombre: id, gastos, presupuesto });
const tope = { importe: 3000, to: "EUR" };

test("lo gastado en el año, de todos los viajes y solo de ese año", () => {
  const lista = [
    viaje("Lisboa", [gasto("2026-03-10", 400), gasto("2026-03-11", 200)]),
    // Nochevieja: lo de enero es del año siguiente
    viaje("Berlín", [gasto("2026-12-31", 100), gasto("2027-01-01", 80)]),
    viaje("Viejo", [gasto("2025-08-01", 900)]),
  ];
  const c = cuentaDelAnio(lista, tope, 2026, "2026-12-17");
  assert.equal(c.gastado, 700);
  assert.equal(c.planeado, 0);
  assert.equal(c.queda, 2300);
});

test("lo que falta por gastar de los viajes por delante cuenta aparte", () => {
  const lista = [
    viaje("Lisboa", [gasto("2026-03-10", 600)]),
    // Japón en noviembre, con el vuelo ya pagado: quedan 1.200 de 1.500
    viaje("Japón", [gasto("2026-06-01", 300)], { importe: 1500, to: "EUR", desde: "2026-11-01", hasta: "2026-11-10" }),
  ];
  const c = cuentaDelAnio(lista, tope, 2026, "2026-07-01");
  assert.equal(c.gastado, 900);
  assert.equal(c.planeado, 1200);
  assert.deepEqual(c.planeados.map((v) => [v.id, v.falta]), [["Japón", 1200]]);
  assert.equal(c.queda, 900);
  // Ya de vuelta, el presupuesto no se cuenta
  assert.equal(cuentaDelAnio(lista, tope, 2026, "2026-12-01").planeado, 0);
});

test("los del año que viene y los de otra divisa no entran", () => {
  const lista = [
    viaje("Otro año", [], { importe: 800, to: "EUR", desde: "2027-02-01", hasta: "2027-02-05" }),
    viaje("Dólares", [gasto("2026-05-01", 500, "USD")], { importe: 900, to: "USD", desde: "2026-12-20", hasta: "2026-12-28" }),
  ];
  const c = cuentaDelAnio(lista, tope, 2026, "2026-12-17");
  assert.equal(c.gastado, 0);
  assert.equal(c.planeado, 0);
});

test("pasarse da negativo", () => {
  const c = cuentaDelAnio([viaje("Caro", [gasto("2026-04-01", 3250)])], tope, 2026, "2026-12-17");
  assert.equal(c.queda, -250);
});

test("sin tope o con uno roto, nada; y va en la copia", () => {
  assert.equal(cuentaDelAnio([], null, 2026), null);
  assert.equal(leerTopeAnio({ importe: -5, to: "EUR" }), null);
  assert.equal(leerTopeAnio({ importe: 100, to: "XXX" }), null);
  assert.ok(CLAVES_COPIA.includes("topeAnio"));
  assert.deepEqual(limpiarCopia({ topeAnio: { importe: 3000.456, to: "EUR" } }).topeAnio, { importe: 3000.46, to: "EUR" });
  assert.equal(limpiarCopia({ topeAnio: "mucho" }).topeAnio, undefined);
});
