const { test } = require("node:test");
const assert = require("node:assert");
const { buscarGastos, leerImporteBusqueda, trozosResaltados } = require("../logica.js");

const gasto = (id, concepto, valor, extra = {}) => ({ id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto, cuando: 0, categoria: "comida", ...extra });
const gastos = [
  gasto("1", "Café", 4),
  gasto("2", "Cena ramen", 30),
  gasto("3", "Taxi aeropuerto", 50, { categoria: "transporte" }),
  gasto("4", "Ryokan", 120, { categoria: "alojamiento" }),
  gasto("5", "Taxi al hotel", 18, { categoria: "transporte" }),
  gasto("6", "Recuerdo", 20, { from: "USD", cantidad: 22 }),
];
const ids = (consulta) => buscarGastos(gastos, consulta).map((g) => g.id);

test("más y menos que, con signo o con palabras", () => {
  assert.deepEqual(ids(">50"), ["4"]);
  assert.deepEqual(ids(">=50"), ["3", "4"]);
  assert.deepEqual(ids("<20"), ["1", "5"]);
  assert.deepEqual(ids("<= 20"), ["1", "5", "6"]);
  assert.deepEqual(ids("más de 30"), ["3", "4"]);
  assert.deepEqual(ids("menos de 5"), ["1"]);
  assert.deepEqual(ids("over 100"), ["4"]);
  assert.deepEqual(ids("under 5"), ["1"]);
});

test("entre dos cifras, con los dos extremos dentro y en cualquier orden", () => {
  assert.deepEqual(ids("18-30"), ["2", "5", "6"]);
  assert.deepEqual(ids("30-18"), ["2", "5", "6"]);
  assert.deepEqual(ids("10,5-19,5"), ["5"]);
});

test("junto con palabras", () => {
  assert.deepEqual(ids("taxi >20"), ["3"]);
  assert.deepEqual(ids("más de 20 taxi"), ["3"]);
});

test("con la divisa detrás, contra lo pagado allí", () => {
  assert.deepEqual(ids("> 5000 jpy"), ["3", "4"]);
  assert.deepEqual(ids("<30 usd"), ["6"]);
  // "bar" no es una divisa: sigue siendo una palabra a buscar.
  assert.deepEqual(leerImporteBusqueda("over 50 bar"), { resto: "bar", importe: { min: 50, max: null, justo: false, code: null } });
});

test("sin importe todo sigue igual", () => {
  assert.equal(leerImporteBusqueda("cena 2").importe, null);
  assert.equal(leerImporteBusqueda("vuelo-2").importe, null);
  assert.deepEqual(ids("cena"), ["2"]);
  assert.deepEqual(ids(""), ["1", "2", "3", "4", "5", "6"]);
});

test("el importe no se resalta, las palabras sí", () => {
  assert.deepEqual(trozosResaltados("Taxi aeropuerto", "taxi >20"), [{ texto: "Taxi", resaltado: true }, { texto: " aeropuerto", resaltado: false }]);
  assert.deepEqual(trozosResaltados("Taxi 50", ">50"), [{ texto: "Taxi 50", resaltado: false }]);
});
