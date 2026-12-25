const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, leerGastos, leerViajes, marcarReembolsado, estadoReembolso, sacarDeEmpresa, notaDeGastos } = require("../logica.js");

const gasto = (id, dia, valor, to = "EUR") => crearGasto({ id, from: "JPY", to, cantidad: valor * 160, valor, concepto: id, categoria: "comida", cuando: new Date(`2026-11-${dia}T12:00:00`).getTime() });
const PAGO = new Date("2026-12-03T10:00:00").getTime();

test("marcar y desmarcar solo los que dices", () => {
  const empresa = [gasto("a", "01", 10), gasto("b", "02", 20)];
  const marcada = marcarReembolsado(empresa, ["a"], PAGO);
  assert.equal(marcada[0].reembolsado, PAGO);
  assert.equal("reembolsado" in marcada[1], false);
  assert.equal("reembolsado" in marcarReembolsado(marcada, ["a"], null)[0], false);
});

test("se guarda al leer, y una fecha mala no", () => {
  const [g] = leerGastos([{ ...gasto("a", "01", 10), reembolsado: PAGO }]);
  assert.equal(g.reembolsado, PAGO);
  assert.equal("reembolsado" in leerGastos([{ ...gasto("a", "01", 10), reembolsado: "ayer" }])[0], false);
});

test("lo que aún te debe, y cuándo quedó todo pagado", () => {
  const empresa = [gasto("a", "01", 10), gasto("b", "02", 20), gasto("c", "03", 5, "USD")];
  const medias = estadoReembolso(marcarReembolsado(empresa, ["a"], PAGO));
  assert.deepEqual(medias.pendientes, ["b", "c"]);
  assert.deepEqual(medias.debe.map((t) => [t.total, t.to]), [[20, "EUR"], [5, "USD"]]);
  assert.equal(medias.todo, false);
  const despues = PAGO + 86400000;
  const todo = estadoReembolso(marcarReembolsado(marcarReembolsado(empresa, ["a"], PAGO), ["b", "c"], despues));
  assert.equal(todo.todo, true);
  assert.equal(todo.cuando, despues);
  assert.deepEqual(todo.debe, []);
});

test("sin gastos no está todo pagado", () => {
  assert.equal(estadoReembolso([]).todo, false);
  assert.equal(estadoReembolso(undefined).cuando, null);
});

test("si vuelve a tus gastos, pierde la marca", () => {
  const empresa = marcarReembolsado([gasto("a", "01", 10)], ["a"], PAGO);
  const r = sacarDeEmpresa([], empresa, "a");
  assert.equal("reembolsado" in r.gastos[0], false);
});

test("la nota lleva cada fila pagada y, entera, el día que quedó saldada", () => {
  const empresa = [gasto("a", "01", 10), gasto("b", "02", 20)];
  const viaje = (lista) => leerViajes({ activo: "v", lista: [{ id: "v", nombre: "Lisboa", gastos: [], empresa: lista, cajero: [], personas: 1, color: "oro" }] }).lista[0];
  const medias = notaDeGastos(viaje(marcarReembolsado(empresa, ["a"], PAGO)));
  assert.equal(medias.filas[0].reembolsado, "2026-12-03");
  assert.equal("reembolsado" in medias.filas[1], false);
  assert.deepEqual(medias.debe.map((t) => t.total), [20]);
  assert.equal("reembolsada" in medias, false);
  const toda = notaDeGastos(viaje(marcarReembolsado(empresa, ["a", "b"], PAGO)));
  assert.equal(toda.reembolsada, "2026-12-03");
  const nada = notaDeGastos(viaje(empresa));
  assert.equal("debe" in nada || "reembolsada" in nada, false);
});
