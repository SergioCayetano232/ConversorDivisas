const { test } = require("node:test");
const assert = require("node:assert");
const { rachaTope, textoRachaTope } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// Diez días y 300 de comida: tocan 30 al día.
const PRES = { importe: 1000, to: "EUR", desde: "2026-12-20", hasta: "2026-12-29", categorias: { comida: 300, alojamiento: 400 } };
const dia = (iso, h = 13) => new Date(`${iso}T${String(h).padStart(2, "0")}:00:00`).getTime();
const g = (iso, valor, categoria = "comida", extra = {}) => ({ id: `${iso}${valor}${categoria}`, to: "EUR", valor, categoria, cuando: dia(iso), ...extra });

test("cuenta hacia atrás desde hoy los días sin pasar de la parte", () => {
  const gastos = [g("2026-12-20", 50), g("2026-12-21", 20), g("2026-12-22", 30), g("2026-12-23", 12), g("2026-12-23", 10)];
  const r = rachaTope(PRES, gastos, "comida", "2026-12-24");
  assert.equal(r.racha, 4, "21, 22 (justo 30), 23 (22) y hoy sin nada");
  assert.equal(r.parte, 30);
  assert.equal(r.mejor, 4);
  assert.equal(r.esRecord, true);
});

test("si hoy te pasas, la racha se rompe hoy; la mejor se recuerda", () => {
  const gastos = [g("2026-12-20", 10), g("2026-12-21", 10), g("2026-12-22", 10), g("2026-12-23", 90), g("2026-12-24", 40)];
  const r = rachaTope(PRES, gastos, "comida", "2026-12-24");
  assert.equal(r.racha, 0);
  assert.equal(r.mejor, 3);
});

test("otra categoría u otra divisa no cuentan", () => {
  const gastos = [g("2026-12-24", 80, "ocio"), g("2026-12-24", 80, "comida", { to: "JPY" })];
  assert.equal(rachaTope(PRES, gastos, "comida", "2026-12-24").racha, 5);
});

test("acabado el viaje, hasta el último día", () => {
  assert.equal(rachaTope(PRES, [], "comida", "2027-01-15").racha, 10);
});

test("sin tope, sin fechas, antes de salir o en alojamiento, nada", () => {
  assert.equal(rachaTope(PRES, [], "ocio", "2026-12-24"), null);
  assert.equal(rachaTope({ ...PRES, desde: undefined }, [], "comida", "2026-12-24"), null);
  assert.equal(rachaTope(PRES, [], "comida", "2026-12-10"), null);
  assert.equal(rachaTope(PRES, [], "alojamiento", "2026-12-24"), null);
});

test("el texto, solo desde dos días", () => {
  ponerIdioma("es");
  const r = rachaTope(PRES, [g("2026-12-20", 50)], "comida", "2026-12-24");
  assert.equal(textoRachaTope(r, "comida"), "🔥 4 días seguidos sin pasar de 30 EUR al día en comida · tu mejor racha del viaje");
  assert.equal(textoRachaTope({ ...r, racha: 1 }, "comida"), "");
  assert.equal(textoRachaTope({ ...r, racha: 2, esRecord: false }, "comida"), "🔥 2 días seguidos sin pasar de 30 EUR al día en comida · la mejor, 4");
  ponerIdioma("en");
  assert.match(textoRachaTope(r, "comida"), /4 days in a row under 30 EUR a day on food/i);
  ponerIdioma("es");
});
