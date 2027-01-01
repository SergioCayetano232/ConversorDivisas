const { test, mock } = require("node:test");
const assert = require("node:assert");
const { leerPlanCambio, planDeCambio, textoPlanCambio, crearRetirada, leerViajes } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// Estas fechas son de 2026, y desde enero saldrían con el año detrás.
mock.timers.enable({ apis: ["Date"], now: new Date("2026-12-01T12:00:00") });

const HOY = "2026-12-26";
const PRES = { importe: 1000, to: "EUR", desde: "2027-01-23", hasta: "2027-01-30" };
const OBJ = { objetivo: 200000, divisa: "JPY" };
const TASA = 1 / 160;
const dia = (iso) => new Date(`${iso}T12:00:00`).getTime();
const compra = (id, cantidad, coste, iso) => crearRetirada({ id, cantidad, divisa: "JPY", cuando: dia(iso), coste, en: "EUR", bce: TASA });

test("sin nada cambiado: a partes iguales, una por semana y como mucho cuatro", () => {
  const p = planDeCambio(OBJ, [], PRES, TASA, "EUR", HOY);
  assert.equal(p.cambiado, 0);
  assert.equal(p.falta, 200000);
  assert.equal(p.tandas, 4, "faltan 27 días: cuatro semanas");
  assert.equal(p.proximo, 50000);
  assert.equal(p.esHoy, true);
  assert.equal(p.faltaEn, 1250);
  assert.equal(p.media, null);
});

test("con poco tiempo, menos veces; con un día, todo de golpe", () => {
  assert.equal(planDeCambio(OBJ, [], { ...PRES, desde: "2027-01-05" }, TASA, "EUR", HOY).tandas, 2);
  const ultimo = planDeCambio(OBJ, [], { ...PRES, desde: "2026-12-27" }, TASA, "EUR", HOY);
  assert.equal(ultimo.tandas, 1);
  assert.equal(ultimo.proximo, 200000);
});

test("lo que cambias cuenta, con tu media contra la de hoy, y la siguiente a la semana", () => {
  const r = [compra("a", 50000, 300, "2026-12-24")];
  const p = planDeCambio(OBJ, r, PRES, TASA, "EUR", HOY);
  assert.equal(p.cambiado, 50000);
  assert.equal(p.falta, 150000);
  assert.ok(Math.abs(p.media - 166.667) < 0.01, "50.000 por 300 EUR");
  assert.ok(p.mejor > 0.04, "te dieron más que hoy");
  assert.equal(p.cuando, "2026-12-31");
  assert.equal(p.esHoy, false);
  assert.equal(p.tandas, 4, "del 31 al 23: 22 días");
  assert.equal(p.proximo, 38000, "150.000 entre 4, a la cifra del cajero");
});

test("si la siguiente semana ya cae en el viaje, hoy; y completo, nada que cambiar", () => {
  const r = [compra("a", 50000, 300, "2026-12-24")];
  assert.equal(planDeCambio(OBJ, r, { ...PRES, desde: "2026-12-29" }, TASA, "EUR", HOY).cuando, HOY);
  const lleno = planDeCambio(OBJ, [compra("a", 120000, 700, "2026-12-10"), compra("b", 90000, 560, "2026-12-17")], PRES, TASA, "EUR", HOY);
  assert.equal(lleno.falta, 0);
  assert.equal(lleno.proximo, 0);
  assert.equal(lleno.fraccion, 1);
});

test("lo que te llevaste a otro viaje no cuenta, ni lo de otra divisa", () => {
  const r = [compra("a", 50000, 300, "2026-12-24"), { ...compra("b", 20000, 0, "2026-12-25"), a: "otro" }, crearRetirada({ id: "c", cantidad: 100, divisa: "USD", cuando: dia(HOY) })];
  assert.equal(planDeCambio(OBJ, r, PRES, TASA, "EUR", HOY).cambiado, 50000);
});

test("ya de viaje, sin salida o sin objetivo, no hay plan", () => {
  assert.equal(planDeCambio(OBJ, [], PRES, TASA, "EUR", "2027-01-23"), null);
  assert.equal(planDeCambio(OBJ, [], { ...PRES, desde: undefined }, TASA, "EUR", HOY), null);
  assert.equal(planDeCambio(null, [], PRES, TASA, "EUR", HOY), null);
  assert.equal(planDeCambio({ objetivo: 0, divisa: "JPY" }, [], PRES, TASA, "EUR", HOY), null);
  assert.equal(planDeCambio({ objetivo: 100, divisa: "EUR" }, [], PRES, TASA, "EUR", HOY), null);
});

test("se guarda con el viaje y los de antes no lo traen", () => {
  assert.deepEqual(leerPlanCambio({ objetivo: 200000.004, divisa: "JPY" }), { objetivo: 200000, divisa: "JPY" });
  assert.equal(leerPlanCambio({ objetivo: 5, divisa: "XXX" }), null);
  const { lista } = leerViajes({ activo: "a", lista: [{ id: "a", gastos: [], planCambio: OBJ }, { id: "b", gastos: [] }] });
  assert.deepEqual(lista[0].planCambio, OBJ);
  assert.equal("planCambio" in lista[1], false);
});

test("los textos, con la media y el próximo", () => {
  ponerIdioma("es");
  const r = [compra("a", 50000, 300, "2026-12-24")];
  const t = textoPlanCambio(planDeCambio(OBJ, r, PRES, TASA, "EUR", HOY), "EUR");
  assert.equal(t.linea, "🗓️ 50.000 de 200.000 JPY cambiados");
  assert.equal(t.media, "Tu media: 1 EUR = 166,7 JPY · hoy 160 (+4,2 %)");
  assert.equal(t.proximo, "Próximo: 38.000 JPY el 31 dic (≈ 238 EUR) · quedan 4 veces");
  const hoy = textoPlanCambio(planDeCambio(OBJ, [], { ...PRES, desde: "2026-12-27" }, TASA, "EUR", HOY), "EUR");
  assert.equal(hoy.proximo, "Cambia hoy 200.000 JPY (≈ 1.250 EUR)");
  assert.equal(hoy.media, "");
  ponerIdioma("en");
  assert.match(textoPlanCambio(planDeCambio(OBJ, r, PRES, TASA, "EUR", HOY), "EUR").linea, /50,000 of 200,000 JPY exchanged/);
  ponerIdioma("es");
});
