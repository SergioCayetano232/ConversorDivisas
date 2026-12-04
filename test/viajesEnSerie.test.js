const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, viajesEnSerie } = require("../logica.js");

let n = 0;
const el = (iso) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d, 12).getTime();
};
const gasto = (iso, from = "JPY", to = "EUR", extra = {}) => crearGasto({
  id: `g${n++}`, from, to, cantidad: 1000, valor: 6, concepto: "x", cuando: el(iso), categoria: "comida", ...extra,
});
// Del lunes 2 al viernes 13 de marzo de 2026, sin fines de semana.
const serie = ["02", "03", "04", "05", "06", "09", "10", "11", "12", "13"].map((d, i) => ({ fecha: `2026-03-${d}`, valor: 0.006 + i / 1e5 }));
const lista = (...v) => ({ activo: v[0]?.id ?? null, lista: v, archivados: [] });

test("la franja va del primer al último día que pagaste con el par", () => {
  const v = { id: "jp", nombre: "Japón", color: "lila", gastos: [gasto("2026-03-10"), gasto("2026-03-04"), gasto("2026-03-05")] };
  const [f] = viajesEnSerie(lista(v), "EUR", "JPY", serie);
  assert.deepEqual([f.id, f.nombre, f.color, f.bandera, f.desde, f.hasta, f.i1, f.i2], ["jp", "Japón", "lila", "🇯🇵", "2026-03-04", "2026-03-10", 2, 6]);
});

test("vale en los dos sentidos del par, pero no con otro par", () => {
  const v = { id: "jp", nombre: "Japón", gastos: [gasto("2026-03-04")] };
  assert.equal(viajesEnSerie(lista(v), "JPY", "EUR", serie).length, 1);
  assert.equal(viajesEnSerie(lista(v), "EUR", "USD", serie).length, 0);
});

test("un viaje de fin de semana se queda en el viernes", () => {
  const v = { id: "x", nombre: "Finde", gastos: [gasto("2026-03-07"), gasto("2026-03-08")] };
  const [f] = viajesEnSerie(lista(v), "EUR", "JPY", serie);
  assert.equal(f.i1, 4);
  assert.equal(f.i2, 4);
});

test("lo que se sale del periodo se recorta, y lo de fuera no sale", () => {
  const largo = { id: "a", nombre: "Largo", gastos: [gasto("2026-02-20"), gasto("2026-03-03")] };
  const viejo = { id: "b", nombre: "Viejo", gastos: [gasto("2025-01-01")] };
  const res = viajesEnSerie(lista(largo, viejo), "EUR", "JPY", serie);
  assert.deepEqual(res.map((f) => [f.id, f.i1, f.i2]), [["a", 0, 1]]);
});

test("lo pagado aparte no estira la franja", () => {
  const v = { id: "jp", nombre: "Japón", gastos: [gasto("2026-03-02", "JPY", "EUR", { fijo: true }), gasto("2026-03-11")] };
  const [f] = viajesEnSerie(lista(v), "EUR", "JPY", serie);
  assert.equal(f.i1, 7);
});

test("sin serie o sin viajes, nada", () => {
  assert.deepEqual(viajesEnSerie(lista(), "EUR", "JPY", serie), []);
  assert.deepEqual(viajesEnSerie(lista({ id: "a", gastos: [gasto("2026-03-04")] }), "EUR", "JPY", []), []);
  assert.deepEqual(viajesEnSerie(null, "EUR", "JPY", serie), []);
});
