const { test } = require("node:test");
const assert = require("node:assert");
const {
  leerViajes, RETENCIONES_MAX, RETENCION_DIAS, leerRetenciones, crearRetencion, apuntarRetencion, quitarRetencion,
  totalRetenido, diasRetenida, retencionAtascada, cobrarRetencion, tocaRetenciones, avisadasRetenciones, mensajeRetenciones,
} = require("../logica.js");

const el = (dia, hora = 12) => new Date(`${dia}T${String(hora).padStart(2, "0")}:00:00`);
// La fianza del coche en Islandia: 45.000 coronas, unos 300 €.
const fianza = (id = "f", dia = "2026-11-02", extra = {}) => crearRetencion({
  id, from: "ISK", to: "EUR", cantidad: 45000, valor: 300, concepto: "Fianza coche", cuando: el(dia).getTime(), ...extra,
});

test("apuntar y liberar, sin repetidas ni negativas", () => {
  const una = apuntarRetencion([], fianza());
  assert.deepEqual(una.map((r) => r.id), ["f"]);
  assert.equal(apuntarRetencion(una, fianza()).length, 1);
  assert.equal(apuntarRetencion(una, null).length, 1);
  assert.equal(crearRetencion({ id: "n", from: "ISK", to: "EUR", cantidad: -5, valor: -1, cuando: 1 }), null);
  assert.deepEqual(quitarRetencion(una, "f"), []);
});

test("hasta diez", () => {
  let lista = [];
  for (let i = 0; i < RETENCIONES_MAX + 2; i += 1) lista = apuntarRetencion(lista, fianza(`r${i}`));
  assert.equal(lista.length, RETENCIONES_MAX);
});

test("el total va por divisa", () => {
  const lista = [fianza(), fianza("h", "2026-11-02", { to: "USD", valor: 320 })];
  assert.equal(totalRetenido(lista, "EUR"), 300);
  assert.equal(totalRetenido(lista, "USD"), 320);
  assert.equal(totalRetenido(undefined, "EUR"), 0);
});

test("cuenta los días por el calendario, no por horas", () => {
  const r = fianza("f", "2026-11-02");
  assert.equal(diasRetenida(r, el("2026-11-02", 23)), 0);
  assert.equal(diasRetenida(r, el("2026-11-03", 1)), 1);
  assert.equal(diasRetenida(r, el("2026-11-12")), RETENCION_DIAS);
  assert.equal(retencionAtascada(r, el("2026-11-11")), false);
  assert.equal(retencionAtascada(r, el("2026-11-12")), true);
});

test("cobrada pasa a gasto con la tasa y la comisión de ese día", () => {
  const g = cobrarRetencion(fianza(), { id: "g", cuando: 5, tasa: 0.0068, comision: 2 });
  assert.equal(g.id, "g");
  assert.equal(g.cuando, 5);
  assert.equal(g.valor, Math.round(45000 * 0.0068 * 1.02 * 100) / 100);
  assert.equal(g.concepto, "Fianza coche");
});

test("el viaje la guarda, y los de antes sin ella siguen igual", () => {
  const viajes = leerViajes({ activo: "a", lista: [{ id: "a", nombre: "Islandia", gastos: [], retenciones: [fianza(), { id: "mal" }] }] });
  assert.deepEqual(viajes.lista[0].retenciones.map((r) => r.id), ["f"]);
  const viejo = leerViajes({ activo: "a", lista: [{ id: "a", nombre: "Lisboa", gastos: [] }] });
  assert.equal(viejo.lista[0].retenciones, undefined);
});

test("avisa una vez cuando lleva diez días, y no antes de las nueve", () => {
  const viajes = { lista: [{ id: "a", nombre: "Islandia", retenciones: [fianza()] }] };
  assert.equal(tocaRetenciones(viajes, [], el("2026-11-11", 10)), null);
  assert.equal(tocaRetenciones(viajes, [], el("2026-11-12", 8)), null);
  const aviso = tocaRetenciones(viajes, [], el("2026-11-12", 10));
  assert.deepEqual(aviso.atascadas.map((r) => r.id), ["f"]);
  const avisadas = avisadasRetenciones([], viajes, aviso.atascadas);
  assert.equal(tocaRetenciones(viajes, avisadas, el("2026-11-13", 10)), null);
  // Las ya liberadas no se quedan en la lista para siempre.
  assert.deepEqual(avisadasRetenciones(["viejo", "f"], viajes, []), ["f"]);
});

test("el mensaje dice cuál, cuánto y desde cuándo", () => {
  const m = mensajeRetenciones({ viaje: { nombre: "Islandia" }, atascadas: [fianza()] }, el("2026-11-14"));
  assert.match(m.titulo, /Fianza coche/);
  assert.match(m.cuerpo, /45\.000,00 ISK/);
  assert.match(m.cuerpo, /12 días/);
  assert.match(m.cuerpo, /Islandia/);
  const varias = mensajeRetenciones({ viaje: { nombre: "" }, atascadas: [fianza(), fianza("h", "2026-11-02", { concepto: "Hotel" })] });
  assert.match(varias.titulo, /2/);
  assert.match(varias.cuerpo, /Hotel/);
});

test("lee mal lo que no es una lista", () => {
  assert.deepEqual(leerRetenciones(null), []);
  assert.deepEqual(leerRetenciones("x"), []);
});
