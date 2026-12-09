const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, diarioDelViaje } = require("../logica.js");

const gasto = (id, cuando, valor, extra = {}) => crearGasto({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Cena", cuando: new Date(cuando).getTime(), categoria: "comida", ...extra,
});

const japon = (extra = {}) => ({
  id: "j", nombre: "Japón",
  gastos: [
    gasto("c", "2026-06-02T21:00", 30),
    gasto("a", "2026-06-01T09:00", 5, { concepto: "Café" }),
    { ...gasto("b", "2026-06-02T13:00", 12, { concepto: "Ramen" }), vale: "si" },
    gasto("v", "2026-05-10T10:00", 800, { concepto: "Vuelo", categoria: "transporte", fijo: true }),
  ],
  notasDia: { "2026-06-02": "Playa en Kamakura", "2026-06-04": "Lluvia todo el día" },
  presupuesto: null,
  ...extra,
});

test("cada día con sus gastos en orden de hora, su total y su nota", () => {
  const d = diarioDelViaje(japon(), new Set(["b"]));
  assert.deepEqual(d.dias.map((x) => x.dia), ["2026-06-01", "2026-06-02", "2026-06-04"]);
  assert.deepEqual(d.dias[1].gastos.map((g) => g.id), ["b", "c"]);
  assert.equal(d.dias[1].nota, "Playa en Kamakura");
  assert.deepEqual(d.dias[1].totales, [{ to: "EUR", total: 42 }]);
  assert.equal(d.dias[1].gastos[0].foto, true);
  assert.equal(d.dias[1].gastos[0].vale, "si");
  assert.equal(d.dias[1].gastos[1].corona, true);
  assert.equal(d.fotos, 1);
});

test("los días van numerados desde el primero, y el que solo tiene nota sale vacío", () => {
  const d = diarioDelViaje(japon());
  assert.deepEqual(d.dias.map((x) => x.numero), [1, 2, 4]);
  assert.deepEqual(d.dias[2].gastos, []);
  assert.equal(d.desde, "2026-06-01");
  assert.equal(d.hasta, "2026-06-04");
});

test("si el viaje empezó antes del primer gasto, cuenta desde la salida", () => {
  const d = diarioDelViaje(japon({ presupuesto: { importe: 900, to: "EUR", desde: "2026-05-31", hasta: "2026-06-05" } }));
  assert.equal(d.dias[0].numero, 2);
});

test("lo pagado aparte va al final y no en el día que se pagó", () => {
  const d = diarioDelViaje(japon());
  assert.deepEqual(d.aparte.map((g) => g.id), ["v"]);
  assert.ok(!d.dias.some((x) => x.dia === "2026-05-10"));
  assert.equal(d.n, 4);
  assert.deepEqual(d.totales, [{ to: "EUR", total: 847 }]);
});

test("el tramo sale solo el día que llegas", () => {
  const tramos = [{ id: "t1", nombre: "Tokio", desde: "2026-06-01" }, { id: "t2", nombre: "Kioto", desde: "2026-06-04" }];
  const d = diarioDelViaje(japon({ tramos }));
  assert.deepEqual(d.dias.map((x) => x.tramo ?? null), ["Tokio", null, "Kioto"]);
});

test("sin gastos ni notas no hay diario", () => {
  assert.equal(diarioDelViaje(null), null);
  assert.equal(diarioDelViaje({ id: "x", nombre: "", gastos: [], presupuesto: null }), null);
});
