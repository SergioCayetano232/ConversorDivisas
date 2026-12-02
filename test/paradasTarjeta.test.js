const { test } = require("node:test");
const assert = require("node:assert");
const { datosTarjeta, paradasTarjeta, textoParada, crearGasto } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const dia = (d) => new Date(2026, 10, d, 12).getTime();
const gasto = (id, valor, d, extra = {}) => crearGasto({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: id, cuando: dia(d), categoria: "comida", comision: 0, ...extra,
});
// Tokio del 1 al 3, Kioto del 4 al 5 y Osaka el 6, de vuelta el 6.
const tramos = [
  { id: "t", nombre: "Tokio", desde: "2026-11-01" },
  { id: "k", nombre: "Kioto", desde: "2026-11-04" },
  { id: "o", nombre: "Osaka", desde: "2026-11-06" },
];
const viaje = (extra = {}) => ({
  id: "j", nombre: "Japón", color: "oro", personas: 1,
  presupuesto: { importe: 1000, to: "EUR", desde: "2026-11-01", hasta: "2026-11-06" },
  gastos: [gasto("a", 60, 1), gasto("b", 30, 2), gasto("c", 90, 4), gasto("d", 80, 5), gasto("e", 40, 6), gasto("Vuelo", 900, 1, { fijo: true })],
  tramos,
  ...extra,
});

test("cada sitio con sus días y lo que gastaste al día, y el más caro marcado", () => {
  assert.deepEqual(paradasTarjeta(viaje(), "2026-11-10"), [
    { nombre: "Tokio", dias: 3, alDia: 30, to: "EUR", caro: false },
    { nombre: "Kioto", dias: 2, alDia: 85, to: "EUR", caro: true },
    { nombre: "Osaka", dias: 1, alDia: 40, to: "EUR", caro: false },
  ]);
  assert.deepEqual(datosTarjeta(viaje(), "2026-11-10").ruta.map((p) => p.nombre), ["Tokio", "Kioto", "Osaka"]);
});

test("con un tramo o ninguno no hay ruta", () => {
  assert.equal(paradasTarjeta(viaje({ tramos: [tramos[0]] }), "2026-11-10"), null);
  assert.equal(paradasTarjeta(viaje({ tramos: undefined }), "2026-11-10"), null);
  assert.equal(datosTarjeta(viaje({ tramos: [] }), "2026-11-10").ruta, null);
  assert.equal(paradasTarjeta(null), null);
});

test("un tramo sin gastos sale, pero sin lo del día", () => {
  const sinOsaka = viaje({ gastos: viaje().gastos.filter((g) => g.id !== "e") });
  assert.equal(paradasTarjeta(sinOsaka, "2026-11-10").at(-1).alDia, null);
});

test("el texto de cada parada, corto", () => {
  ponerIdioma("es");
  assert.equal(textoParada({ nombre: "Kioto", alDia: 85 }), "Kioto 85/día");
  assert.equal(textoParada({ nombre: "Kioto", alDia: 1234.4 }), "Kioto 1.234/día");
  assert.equal(textoParada({ nombre: "Hanói", alDia: 7.25 }), "Hanói 7,3/día");
  assert.equal(textoParada({ nombre: "Osaka", alDia: null }), "Osaka");
  ponerIdioma("en");
  assert.equal(textoParada({ nombre: "Kyoto", alDia: 85 }), "Kyoto 85/day");
  ponerIdioma("es");
});
