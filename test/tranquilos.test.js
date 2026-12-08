const { test } = require("node:test");
const assert = require("node:assert");
const { TRANQUILOS_MAX, leerTranquilos, cambiarTranquilos, marcarTranquilo, diasDelHueco, tranquilosDelHueco, huecoEntre, viajesSinApuntar, leerViajes } = require("../logica.js");

const presupuesto = { importe: 1000, to: "EUR", desde: "2026-10-05", hasta: "2026-10-12" };
const gasto = (id, dia) => ({ id, from: "JPY", to: "EUR", cantidad: 1600, valor: 10, concepto: "", cuando: new Date(2026, 9, dia, 13).getTime() });
const viajes = () => ({ activo: "j", lista: [{ id: "j", nombre: "Japón", gastos: [gasto("a", 7)], presupuesto, cajero: [] }] });

test("marcar hoy como sin gastos quita el aviso de la noche", () => {
  const antes = viajes();
  assert.equal(viajesSinApuntar(antes, "2026-10-08").length, 1);
  const despues = marcarTranquilo(antes, "j", "2026-10-08");
  assert.deepEqual(despues.lista[0].tranquilos, ["2026-10-08"]);
  assert.deepEqual(viajesSinApuntar(despues, "2026-10-08"), []);
  assert.equal(viajesSinApuntar(despues, "2026-10-09").length, 1, "mañana vuelve a preguntar");
});

test("deshacerlo deja el viaje como estaba, sin la clave", () => {
  const marcado = marcarTranquilo(viajes(), "j", "2026-10-08");
  const deshecho = marcarTranquilo(marcado, "j", "2026-10-08", false);
  assert.equal("tranquilos" in deshecho.lista[0], false);
});

test("con un viaje que no está o un día raro, nada", () => {
  assert.equal(marcarTranquilo(viajes(), "x", "2026-10-08"), null);
  assert.equal(marcarTranquilo(viajes(), "j", "ayer"), null);
});

test("sin repetidos, de lo último a lo primero y con tope", () => {
  assert.deepEqual(cambiarTranquilos(["2026-10-06"], ["2026-10-08", "2026-10-06"]), ["2026-10-08", "2026-10-06"]);
  assert.deepEqual(cambiarTranquilos(["2026-10-06", "2026-10-08"], ["2026-10-06"], false), ["2026-10-08"]);
  const muchos = Array.from({ length: 200 }, (_, i) => `2026-${String(1 + Math.floor(i / 28) % 12).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}`);
  assert.equal(leerTranquilos(muchos).length, TRANQUILOS_MAX);
  assert.deepEqual(leerTranquilos("2026-10-08"), []);
  assert.deepEqual(leerTranquilos(["2026-10-08", 3, null]), ["2026-10-08"]);
});

test("cuántos días del hueco fueron a propósito", () => {
  const hueco = huecoEntre("2026-10-10", "2026-10-06");
  assert.deepEqual(diasDelHueco(hueco), ["2026-10-07", "2026-10-08", "2026-10-09"]);
  assert.equal(tranquilosDelHueco(hueco, ["2026-10-08", "2026-10-11"]), 1);
  assert.equal(tranquilosDelHueco(hueco, undefined), 0);
});

test("se guardan con el viaje, y los viajes de antes siguen igual", () => {
  const leidos = leerViajes({ activo: "j", lista: [{ ...viajes().lista[0], tranquilos: ["2026-10-08", "mal"] }] });
  assert.deepEqual(leidos.lista[0].tranquilos, ["2026-10-08"]);
  assert.equal("tranquilos" in leerViajes(viajes()).lista[0], false);
});
