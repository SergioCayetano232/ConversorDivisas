const { test } = require("node:test");
const assert = require("node:assert");
const { crearRetirada, leerCajeroDiario, ponerCajeroDiario, sacadoHoy, pasaDelGratis, leerViajes, limpiarCopia } = require("../logica.js");

const a = (dia, hora = "12:00") => new Date(`${dia}T${hora}:00`).getTime();
const sacar = (id, cantidad, cuando, tarjeta = "Revolut", extra = {}) => ({ ...crearRetirada({ id, cantidad, divisa: "JPY", cuando, en: "EUR", bce: 1 / 160, tarjeta }), ...extra });
const viaje = (id, cajero) => ({ id, nombre: id, gastos: [], presupuesto: null, cajero, personas: 1, color: "oro" });
const LIMITE = { importe: 300, en: "EUR" };

test("lo sacado hoy con esa tarjeta, en todos los viajes y solo hoy", () => {
  const viajes = leerViajes({
    activo: "a",
    lista: [viaje("a", [sacar("1", 16000, a("2026-11-19", "09:10")), sacar("2", 16000, a("2026-11-18", "23:50")), sacar("3", 8000, a("2026-11-19"), "BBVA")])],
    archivados: [viaje("b", [sacar("4", 8000, a("2026-11-19", "00:05"))])],
  });
  assert.deepEqual(sacadoHoy(viajes, "Revolut", LIMITE, "2026-11-19"), { usado: 150, queda: 150, importe: 300, en: "EUR" });
  assert.equal(sacadoHoy(viajes, "BBVA", LIMITE, "2026-11-19").usado, 50);
});

test("lo que te llevas de un viaje a otro no cuenta", () => {
  const viajes = leerViajes({ activo: "a", lista: [viaje("a", [sacar("1", 16000, a("2026-11-19"), "Revolut", { de: "x" })])] });
  assert.equal(sacadoHoy(viajes, "Revolut", LIMITE, "2026-11-19").usado, 0);
});

test("pasado del límite, queda cero, y avisa de lo que no te va a dar", () => {
  const viajes = leerViajes({ activo: "a", lista: [viaje("a", [sacar("1", 40000, a("2026-11-19"))])] });
  const h = sacadoHoy(viajes, "Revolut", LIMITE, "2026-11-19");
  assert.equal(h.queda, 50);
  assert.equal(pasaDelGratis(h, 80), 30);
  assert.equal(pasaDelGratis(h, 40), 0);
});

test("sin límite puesto, nada", () => {
  assert.equal(sacadoHoy({ lista: [] }, "Revolut", undefined), null);
});

test("leer y poner, y vacío lo quita", () => {
  assert.deepEqual(leerCajeroDiario({ Revolut: { importe: 300.004, en: "EUR" }, mala: { importe: -1, en: "EUR" }, otra: { importe: 5, en: "XX" } }), { Revolut: { importe: 300, en: "EUR" } });
  assert.deepEqual(leerCajeroDiario(null), {});
  const d = ponerCajeroDiario({}, "", 600, "EUR");
  assert.deepEqual(d, { "": { importe: 600, en: "EUR" } });
  assert.deepEqual(ponerCajeroDiario(d, "", 0, "EUR"), {});
});

test("va en la copia", () => {
  const datos = limpiarCopia({ cajeroDiario: { Revolut: { importe: 300, en: "EUR" } } });
  assert.deepEqual(datos.cajeroDiario, { Revolut: { importe: 300, en: "EUR" } });
});
