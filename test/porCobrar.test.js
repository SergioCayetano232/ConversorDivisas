const { test } = require("node:test");
const assert = require("node:assert");
const {
  leerViajes, POR_COBRAR_MAX, leerPorCobrar, crearPorCobrar, apuntarPorCobrar, quitarPorCobrar,
  totalPorCobrar, porCobrarPorFecha, cobrarPorCobrar, esDevolucion, sumarPorDivisa,
} = require("../logica.js");

// El tax free de Tokio: 3.000 yenes que llegan a la tarjeta en unas semanas.
const taxFree = (id = "t", extra = {}) => crearPorCobrar({
  id, from: "JPY", to: "EUR", cantidad: 3000, valor: 18, concepto: "Tax free", cuando: 1, ...extra,
});

test("apuntar y quitar, sin repetidos ni negativos", () => {
  const uno = apuntarPorCobrar([], taxFree());
  assert.deepEqual(uno.map((c) => c.id), ["t"]);
  assert.equal(apuntarPorCobrar(uno, taxFree()).length, 1);
  assert.equal(apuntarPorCobrar(uno, null).length, 1);
  assert.equal(crearPorCobrar({ id: "n", from: "JPY", to: "EUR", cantidad: -5, valor: -1, cuando: 1 }), null);
  assert.deepEqual(quitarPorCobrar(uno, "t"), []);
});

test("hasta veinte", () => {
  let lista = [];
  for (let i = 0; i < POR_COBRAR_MAX + 2; i += 1) lista = apuntarPorCobrar(lista, taxFree(`c${i}`));
  assert.equal(lista.length, POR_COBRAR_MAX);
});

test("sin categoría que adivinar, va a compras", () => {
  assert.equal(taxFree().categoria, "compras");
  assert.equal(taxFree("h", { concepto: "Hotel" }).categoria, "alojamiento");
});

test("la fecha es opcional y se ordena por ella", () => {
  const lista = [taxFree("a"), taxFree("b", { vence: "2026-12-20" }), taxFree("c", { vence: "2026-12-10" }), taxFree("d", { vence: "2026-02-31" })];
  assert.deepEqual(porCobrarPorFecha(lista).map((c) => c.id), ["c", "b", "a", "d"]);
  assert.equal(leerPorCobrar(lista).find((c) => c.id === "d").vence, undefined);
});

test("el total va por divisa", () => {
  assert.equal(totalPorCobrar([taxFree(), taxFree("u", { to: "USD", valor: 20 })], "EUR"), 18);
  assert.equal(totalPorCobrar(undefined, "EUR"), 0);
});

test("al cobrarlo es una devolución al cambio de ese día y sin comisión", () => {
  const d = cobrarPorCobrar(taxFree("t", { vence: "2026-12-10" }), { id: "d", cuando: 9, tasa: 0.0061 });
  assert.ok(esDevolucion(d));
  assert.equal(d.cantidad, -3000);
  assert.equal(d.valor, -18.3);
  assert.equal(d.comision, 0);
  assert.equal(d.vence, undefined);
  assert.equal(d.cuando, 9);
});

test("sin tasa, con la de cuando lo apuntaste", () => {
  assert.equal(cobrarPorCobrar(taxFree(), { id: "d", cuando: 9 }).valor, -18);
});

test("resta del total como cualquier devolución", () => {
  const gastos = [crearPorCobrar({ id: "g", from: "JPY", to: "EUR", cantidad: 30000, valor: 180, concepto: "Cámara", cuando: 1 }),
    cobrarPorCobrar(taxFree(), { id: "d", cuando: 2, tasa: 0.006 })];
  assert.equal(sumarPorDivisa(gastos)[0].total, 162);
});

test("el viaje lo guarda, y los de antes sin ello siguen igual", () => {
  const viajes = leerViajes({ activo: "a", lista: [{ id: "a", nombre: "Japón", gastos: [], porCobrar: [taxFree(), { id: "mal" }] }] });
  assert.deepEqual(viajes.lista[0].porCobrar.map((c) => c.id), ["t"]);
  assert.equal(leerViajes({ activo: "a", lista: [{ id: "a", nombre: "Lisboa", gastos: [] }] }).lista[0].porCobrar, undefined);
});
