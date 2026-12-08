const { test } = require("node:test");
const assert = require("node:assert");
const { calorAnio, CALOR_NIVELES } = require("../logica.js");

const gasto = (id, fecha, valor, extra = {}) => ({ id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "x", categoria: "comida", cuando: new Date(`${fecha}T12:00:00`).getTime(), ...extra });
const viaje = (gastos) => [{ id: "j", nombre: "Japón", gastos }];
const celdas = (c) => c.semanas.flat().filter(Boolean);
const delDia = (c, dia) => celdas(c).find((x) => x.dia === dia);

test("sin gastos ese año no hay cuadritos", () => {
  assert.equal(calorAnio(viaje([gasto("a", "2025-05-01", 10)]), 2026), null);
});

test("están todos los días del año, de lunes a domingo", () => {
  const c = calorAnio(viaje([gasto("a", "2026-05-01", 10)]), 2026);
  assert.equal(celdas(c).length, 365);
  assert.ok(c.semanas.every((s) => s.length === 7));
  // El 1 de enero de 2026 es jueves: tres huecos delante.
  assert.deepEqual(c.semanas[0].slice(0, 3), [null, null, null]);
  assert.equal(c.semanas[0][3].dia, "2026-01-01");
  assert.equal(celdas(c).at(-1).dia, "2026-12-31");
});

test("los bisiestos tienen su 29 de febrero", () => {
  const c = calorAnio(viaje([gasto("a", "2028-02-29", 10)]), 2028);
  assert.equal(celdas(c).length, 366);
  assert.equal(delDia(c, "2028-02-29").nivel, CALOR_NIVELES);
});

test("el día más caro lleva el tono fuerte y los flojos el primero", () => {
  const c = calorAnio(viaje([gasto("a", "2026-05-01", 100), gasto("b", "2026-05-02", 1), gasto("c", "2026-05-03", 60)]), 2026);
  assert.equal(delDia(c, "2026-05-01").nivel, 4);
  assert.equal(delDia(c, "2026-05-02").nivel, 1);
  assert.equal(delDia(c, "2026-05-03").nivel, 3);
  assert.equal(c.max, 100);
  assert.equal(c.dias, 3);
});

test("el vuelo no cuenta, pero los días de viaje sin gastos salen como fuera", () => {
  const c = calorAnio(viaje([
    gasto("v", "2026-04-28", 900, { fijo: true }),
    gasto("a", "2026-05-01", 50),
    gasto("b", "2026-05-04", 50),
  ]), 2026);
  assert.equal(c.max, 50);
  assert.equal(delDia(c, "2026-04-28").nivel, 0);
  assert.equal(delDia(c, "2026-05-02").fuera, true);
  assert.equal(delDia(c, "2026-05-02").nivel, 0);
  assert.equal(delDia(c, "2026-06-01").fuera, false);
});

test("las otras divisas no se suman a la principal", () => {
  const c = calorAnio(viaje([gasto("a", "2026-05-01", 100), gasto("b", "2026-05-02", 5, { to: "USD" })]), 2026);
  assert.equal(c.to, "EUR");
  assert.equal(delDia(c, "2026-05-02").valor, 0);
});
