const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, FORMAS_SELLO, sellosPasaporte, resumenPasaporte } = require("../logica.js");

let n = 0;
const el = (iso) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d, 12).getTime();
};
const gasto = (iso, from = "JPY", extra = {}) => crearGasto({
  id: `g${n++}`, from, to: "EUR", cantidad: 1000, valor: 10, concepto: "x", cuando: el(iso), categoria: "comida", ...extra,
});

test("un sello por cada divisa, con sus días y en orden de llegada", () => {
  const viajes = [
    { id: "jp", nombre: "Japón", color: "oro", gastos: [gasto("2025-04-03"), gasto("2025-04-01"), gasto("2025-04-01")] },
    { id: "uk", nombre: "Londres", color: "azul", gastos: [gasto("2024-10-10", "GBP")] },
  ];
  const sellos = sellosPasaporte(viajes);
  assert.deepEqual(sellos.map((s) => [s.divisa, s.region, s.desde, s.hasta, s.dias, s.color]), [
    ["GBP", "GB", "2024-10-10", "2024-10-10", 1, "azul"],
    ["JPY", "JP", "2025-04-01", "2025-04-03", 2, "oro"],
  ]);
  assert.equal(sellos[1].bandera, "🇯🇵");
  assert.equal(sellos[1].nombre, "Japón");
  assert.equal(sellos[0].nombre, "Reino Unido", "sin el artículo");
});

test("volver al mismo sitio no es otro sello, pero cuenta las veces", () => {
  const viajes = [
    { id: "a", nombre: "Tokio", color: "lila", gastos: [gasto("2023-01-05")] },
    { id: "b", nombre: "Kioto", color: "oro", gastos: [gasto("2025-01-05")] },
  ];
  const [sello] = sellosPasaporte(viajes);
  assert.equal(sello.veces, 2);
  assert.equal(sello.viaje, "a", "abre el primero");
  assert.equal(sello.color, "lila");
  assert.equal(sello.dias, 2);
});

test("un viaje con dos divisas da dos sellos", () => {
  const viajes = [{ id: "v", nombre: "Viena y Budapest", gastos: [gasto("2025-06-01", "HUF"), gasto("2025-06-02", "CZK")] }];
  assert.deepEqual(sellosPasaporte(viajes).map((s) => s.divisa), ["HUF", "CZK"]);
});

test("el euro sale como la zona euro", () => {
  const [sello] = sellosPasaporte([{ id: "pt", nombre: "Lisboa", gastos: [gasto("2025-03-01", "EUR", { to: "GBP" })] }]);
  assert.equal(sello.region, null);
  assert.equal(sello.nombre, "zona euro");
});

test("lo pagado aparte no da sello: el vuelo se paga desde casa", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-01-01", "USD", { fijo: true })] }];
  assert.deepEqual(sellosPasaporte(viajes), []);
  assert.deepEqual(sellosPasaporte([]), []);
  assert.deepEqual(sellosPasaporte(undefined), []);
});

test("la forma y el giro son siempre los mismos para el mismo sitio", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-01-01")] }];
  const a = sellosPasaporte(viajes)[0];
  const b = sellosPasaporte([{ id: "otro", nombre: "Otro", gastos: [gasto("2026-02-02")] }])[0];
  assert.equal(a.forma, b.forma);
  assert.equal(a.giro, b.giro);
  assert.ok(FORMAS_SELLO.includes(a.forma));
  assert.ok(a.giro >= -12 && a.giro <= 12);
});

test("el resumen no cuenta dos veces el día con dos divisas", () => {
  const viajes = [{ id: "v", nombre: "V", gastos: [gasto("2025-06-01", "HUF"), gasto("2025-06-01", "CZK"), gasto("2025-06-02", "CZK")] }];
  const r = resumenPasaporte(viajes);
  assert.equal(r.sitios, 2);
  assert.equal(r.dias, 2);
});
