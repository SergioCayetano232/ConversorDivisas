const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, sonGemelos, conceptosGemelos, juntarConceptos, deshacerConceptos } = require("../logica.js");

let n = 0;
const gasto = (concepto, cuando = n) => crearGasto({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: 1000, valor: 6, concepto, cuando: 1e12 + cuando, categoria: "comida",
});

test("plurales, espacios, guiones y una errata en palabras largas", () => {
  for (const [a, b] of [["Taxi", "taxis"], ["7-Eleven", "7eleven"], ["Super mercado", "supermercado"], ["starbuks", "Starbucks"], ["Desayunos hotel", "desayuno hoteles"], ["autobús", "autobuses"]]) {
    assert.ok(sonGemelos(a, b), `${a} / ${b}`);
  }
});

test("lo que se parece pero no es lo mismo, no", () => {
  for (const [a, b] of [["hotel", "hostel"], ["Metro", "Metro 2"], ["vino", "vinos tintos"], ["cena", "cine"], ["mercadona", "nercadona"], ["", "x"]]) {
    assert.ok(!sonGemelos(a, b), `${a} / ${b}`);
  }
});

test("los grupos llevan delante el que más has usado", () => {
  const gastos = [gasto("taxis"), gasto("Taxi"), gasto("Taxi"), gasto("Ramen"), gasto("7eleven"), gasto("7-Eleven")];
  const grupos = conceptosGemelos(gastos);
  assert.deepEqual(grupos.map((g) => [g.principal, g.otros, g.veces]), [["Taxi", ["taxis"], 3], ["7-Eleven", ["7eleven"], 2]]);
});

test("las noches repartidas no cuentan, y lo separado no vuelve", () => {
  const gastos = [gasto("1/3 · Hotel"), gasto("2/3 · Hotel"), gasto("cafe"), gasto("cafes")];
  const [g] = conceptosGemelos(gastos);
  assert.equal(g.clave, "cafe|cafes");
  assert.deepEqual(conceptosGemelos(gastos, ["cafe|cafes"]), []);
});

test("juntar pone el nombre del principal y se puede deshacer", () => {
  const gastos = [gasto("Taxi"), gasto("taxis"), gasto("TAXIS "), gasto("Ramen")];
  const { lista, antes } = juntarConceptos(gastos, "Taxi", ["taxis"]);
  assert.deepEqual(lista.map((g) => g.concepto), ["Taxi", "Taxi", "Taxi", "Ramen"]);
  assert.equal(antes.length, 2);
  assert.deepEqual(deshacerConceptos(lista, antes).map((g) => g.concepto), gastos.map((g) => g.concepto));
  const nada = juntarConceptos(gastos, "Taxi", ["bus"]);
  assert.equal(nada.lista, gastos);
});
