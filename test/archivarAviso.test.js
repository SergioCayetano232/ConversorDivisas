const { test } = require("node:test");
const assert = require("node:assert");
const { tocaArchivar, mensajeArchivar, ARCHIVAR_HORA } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = { id: "g", from: "JPY", to: "EUR", cantidad: 1000, valor: 6.2, concepto: "x", cuando: 1, categoria: "comida" };
const japon = { id: "j", nombre: "Japón", gastos: [gasto, { ...gasto, id: "h", valor: 13.8 }], presupuesto: { importe: 500, to: "EUR", desde: "2026-12-01", hasta: "2026-12-06" } };
const otro = { id: "o", nombre: "", gastos: [], presupuesto: null };
const viajes = { activo: "j", lista: [japon, otro] };
const a = (iso, h) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d, h); };

test("el día de vuelta, a partir de la tarde, y hasta dos días después", () => {
  assert.equal(tocaArchivar(viajes, {}, a("2026-12-06", ARCHIVAR_HORA - 1)), null, "por la mañana aún no");
  assert.equal(tocaArchivar(viajes, {}, a("2026-12-06", ARCHIVAR_HORA)).viaje.id, "j");
  assert.equal(tocaArchivar(viajes, {}, a("2026-12-08", 9)).viaje.id, "j", "dos días después, a cualquier hora");
  assert.equal(tocaArchivar(viajes, {}, a("2026-12-09", 20)), null, "al tercero ya no");
  assert.equal(tocaArchivar(viajes, {}, a("2026-12-05", 20)), null, "antes de volver no");
});

test("una vez por fecha de vuelta, y nunca con un solo viaje o sin gastos", () => {
  const tarde = a("2026-12-06", 20);
  assert.equal(tocaArchivar(viajes, { j: "2026-12-06" }, tarde), null);
  assert.equal(tocaArchivar(viajes, { j: "2026-12-04" }, tarde).hasta, "2026-12-06", "si cambió la vuelta, otra vez");
  assert.equal(tocaArchivar({ activo: "j", lista: [japon] }, {}, tarde), null);
  assert.equal(tocaArchivar({ activo: "j", lista: [{ ...japon, gastos: [] }, otro] }, {}, tarde), null);
});

test("el mensaje, con lo gastado", () => {
  ponerIdioma("es");
  assert.deepEqual(mensajeArchivar({ viaje: japon }), {
    titulo: "🧳 ¿Archivas Japón?",
    cuerpo: "Ya estás de vuelta: 2 gastos, 20,00 EUR en total. Archivado sale de la lista, pero sigue en el archivo y en el pasaporte",
  });
  assert.equal(mensajeArchivar({ viaje: { ...japon, nombre: "", gastos: [gasto] } }).titulo, "🧳 ¿Archivas el viaje?");
  ponerIdioma("en");
  assert.equal(mensajeArchivar({ viaje: japon }).titulo, "🧳 Archive Japón?");
  ponerIdioma("es");
});
