const { test } = require("node:test");
const assert = require("node:assert");
const { diasEnSchengen, cuentaSchengen, esSchengenBarra, textoSchengen } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const viaje = (desde, hasta, divisa, extra = {}) => ({
  id: desde, gastos: [], presupuesto: { desde, hasta, to: "USD" }, tramos: [{ id: "t", nombre: "Ida", desde, divisa }], ...extra,
});

test("cuenta los días del viaje con la divisa de allí, hasta hoy", () => {
  const dias = diasEnSchengen([viaje("2027-01-01", "2027-01-10", "EUR"), viaje("2027-02-01", "2027-02-05", "JPY")], "USD", "2027-03-01");
  assert.equal(dias.size, 10);
  assert.equal(diasEnSchengen([viaje("2027-03-01", "2027-03-20", "EUR")], "USD", "2027-03-05").size, 5);
});

test("con tramos, cada día va con el suyo", () => {
  const v = viaje("2027-01-01", "2027-01-10", "GBP");
  v.tramos.push({ id: "t2", nombre: "París", desde: "2027-01-06", divisa: "EUR" });
  assert.deepEqual([...diasEnSchengen([v], "USD", "2027-02-01")].sort()[0], "2027-01-06");
  assert.equal(diasEnSchengen([v], "USD", "2027-02-01").size, 5);
});

test("sin fechas, del primer gasto al último", () => {
  const g = (dia) => ({ id: dia, from: "CHF", to: "USD", cantidad: 10, valor: 11, cuando: new Date(`${dia}T12:00`).getTime(), categoria: "comida" });
  const v = { id: "x", gastos: [g("2027-01-03"), g("2027-01-07")], presupuesto: {}, tramos: [] };
  assert.equal(diasEnSchengen([v], "USD", "2027-02-01").size, 5);
});

test("lo de fuera de los 180 ya no cuenta", () => {
  const r = cuentaSchengen([viaje("2026-01-01", "2026-03-31", "EUR"), viaje("2027-01-01", "2027-01-20", "EUR")], "USD", "2027-02-01");
  assert.equal(r.usados, 20);
  assert.equal(r.quedan, 70);
  assert.equal(r.dentro, false);
});

test("dentro, hasta cuándo; sin días, cuándo vuelves", () => {
  // 80 días seguidos hasta hoy: te quedan 10, el último el 10 después.
  const dentro = cuentaSchengen([viaje("2027-01-01", "2027-03-21", "EUR")], "USD", "2027-03-21");
  assert.equal(dentro.usados, 80);
  assert.equal(dentro.hasta, "2027-03-31");
  // 90 seguidos y ya fuera: el primero que sale de la ventana deja sitio.
  const lleno = cuentaSchengen([viaje("2027-01-01", "2027-03-31", "EUR")], "USD", "2027-04-10");
  assert.equal(lleno.quedan, 0);
  assert.equal(lleno.libre, "2027-06-30");
});

test("si vives dentro, no va contigo", () => {
  assert.deepEqual(cuentaSchengen([viaje("2027-01-01", "2027-03-31", "CHF")], "EUR", "2027-04-10"), { vivesDentro: true });
});

test("en la barra", () => {
  assert.ok(esSchengenBarra("schengen") && esSchengenBarra(" Schengen ") && esSchengenBarra("90/180"));
  assert.ok(!esSchengenBarra("schengen 3") && !esSchengenBarra(""));
  ponerIdioma("es");
  assert.equal(textoSchengen({ usados: 80, quedan: 10, dentro: true, hasta: "2027-03-31", libre: null }), "🇪🇺 🛂 80 de 90 días en Schengen en los últimos 180 · te quedan 10 · si sigues dentro, hasta el 31 mar");
  assert.match(textoSchengen({ usados: 90, quedan: 0, dentro: false, hasta: null, libre: "2027-06-30" }), /vuelves a poder entrar el 30 jun/);
  assert.match(textoSchengen({ usados: 90, quedan: 0, dentro: true, hasta: null, libre: "2027-06-30" }), /hoy es tu último día dentro/);
  assert.match(textoSchengen({ vivesDentro: true }, "EUR"), /Con EUR vives dentro/);
  ponerIdioma("en");
  assert.match(textoSchengen({ usados: 20, quedan: 70, dentro: false, hasta: null, libre: null }), /20 of 90 days in Schengen in the last 180 · 70 left/);
  ponerIdioma("es");
});
