const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, reciboDelDia, barrasRecibo } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

let n = 0;
const gasto = (dia, hora, valor, extra = {}) => crearGasto({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "x", cuando: new Date(2026, 3, dia, hora).getTime(), categoria: "comida", pago: "tarjeta", ...extra,
});

test("los gastos de ese día, de lo primero a lo último, con su total", () => {
  ponerIdioma("es");
  const r = reciboDelDia({ nombre: "Japón", gastos: [gasto(4, 21, 20, { concepto: "Cena" }), gasto(4, 9, 2.5, { concepto: "Café" }), gasto(5, 9, 99)] }, "2026-04-04");
  assert.deepEqual(r.filas, [
    { concepto: "Café", alli: "400,00 JPY", valor: "2,50" },
    { concepto: "Cena", alli: "3.200,00 JPY", valor: "20,00" },
  ]);
  assert.deepEqual(r.totales, ["22,50 EUR"]);
  assert.equal(r.fecha, "sábado, 4 de abril de 2026");
  assert.equal(r.codigo, "20260404002");
  assert.deepEqual(r.pagos, [], "todo con tarjeta: no hay nada que partir");
});

test("con tarjeta y efectivo, cuánto de cada", () => {
  const r = reciboDelDia({ gastos: [gasto(4, 9, 5), gasto(4, 10, 7, { pago: "efectivo" })] }, "2026-04-04");
  assert.deepEqual(r.pagos, [["Con tarjeta", "5,00 EUR"], ["En efectivo", "7,00 EUR"]]);
});

test("con dos divisas tuyas, cada fila dice la suya", () => {
  const r = reciboDelDia({ gastos: [gasto(4, 9, 5), gasto(4, 10, 7, { to: "USD" })] }, "2026-04-04");
  assert.deepEqual(r.filas.map((f) => f.valor), ["5,00 EUR", "7,00 USD"]);
  assert.equal(r.totales.length, 2);
});

test("la nota y la carita del día, y sin concepto, la categoría", () => {
  const r = reciboDelDia({ gastos: [gasto(4, 9, 5, { concepto: "" })], notasDia: { "2026-04-04": "Llovió" }, animosDia: { "2026-04-04": "bien" } }, "2026-04-04");
  assert.deepEqual([r.nota, r.animo, r.filas[0].concepto], ["Llovió", "😄", "Comida"]);
});

test("lo pagado aparte no va, y sin nada no hay tique", () => {
  assert.equal(reciboDelDia({ gastos: [gasto(4, 9, 300, { fijo: true })] }, "2026-04-04"), null);
  assert.equal(reciboDelDia({ gastos: [] }, "2026-04-04"), null);
});

test("las barras son siempre las mismas y acaban en barra", () => {
  assert.deepEqual(barrasRecibo("20260404002"), barrasRecibo("20260404002"));
  assert.notDeepEqual(barrasRecibo("20260404002"), barrasRecibo("20260405002"));
  assert.equal(barrasRecibo("20260404002").length % 2, 1);
});
