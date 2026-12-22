const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, mensajeCobro, leerDivisasGente, ponerDivisaPersona, divisaDelPago, enSuDivisa, textoEnSuDivisa, leerViajes, BOTE } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("solo divisas que existen, por posición y sin huecos al final", () => {
  assert.deepEqual(leerDivisasGente(["", "GBP", "XXX", 3, ""]), ["", "GBP"]);
  assert.deepEqual(leerDivisasGente("GBP"), []);
  assert.deepEqual(ponerDivisaPersona([], 2, "USD"), ["", "", "USD"]);
  assert.deepEqual(ponerDivisaPersona(["", "", "USD"], 2, ""), []);
  assert.deepEqual(ponerDivisaPersona(["GBP"], -1, "USD"), ["GBP"]);
});

test("la divisa es la del otro, no la tuya", () => {
  const divisas = ["", "GBP", "USD"];
  assert.equal(divisaDelPago({ de: 1, a: 0 }, divisas), "GBP");
  assert.equal(divisaDelPago({ de: 0, a: 2 }, divisas), "USD");
  assert.equal(divisaDelPago({ de: 2, a: 1 }, divisas), "USD");
  assert.equal(divisaDelPago({ de: 1, a: 0, deJuntos: [1, 2] }, ["", "", "CHF"]), "CHF");
  assert.equal(divisaDelPago({ de: BOTE, a: 1 }, divisas), null);
  assert.equal(divisaDelPago({ de: 3, a: 0 }, divisas), null);
});

test("lo pasa con la tasa de hoy, y con la misma divisa o sin tasa, nada", () => {
  const tasas = { GBP: 1.16, USD: 0.93 };
  assert.equal(enSuDivisa(32.75, "EUR", "GBP", tasas).cantidad.toFixed(2), "28.23");
  assert.equal(enSuDivisa(32.75, "EUR", "EUR", tasas), null);
  assert.equal(enSuDivisa(32.75, "EUR", "JPY", tasas), null);
  assert.equal(enSuDivisa(0, "EUR", "GBP", tasas), null);
  ponerIdioma("es");
  assert.equal(textoEnSuDivisa({ cantidad: 28.2327, code: "GBP" }), " (≈ 28,23 GBP)");
  assert.equal(textoEnSuDivisa(null), "");
});

test("el mensaje para cobrar lleva lo suyo en su divisa", () => {
  ponerIdioma("es");
  const gasto = crearGasto({ id: "a", from: "JPY", to: "EUR", cantidad: 14400, valor: 90, concepto: "Cena", cuando: 1, categoria: "comida" });
  const viaje = { nombre: "Japón", gastos: [gasto], personas: 3, gente: ["", "Ana", "Luis"], saldados: [], divisasGente: ["", "GBP"], tasas: { GBP: 1.2 } };
  assert.match(mensajeCobro(viaje, 1), /💸 \*Me debes 30,00 EUR\* \(≈ 25,00 GBP\)$/);
  // Luis no tiene: como siempre.
  assert.match(mensajeCobro(viaje, 2), /💸 \*Me debes 30,00 EUR\*$/);
  // Sin tasas todavía, tampoco.
  assert.match(mensajeCobro({ ...viaje, tasas: null }, 1), /Me debes 30,00 EUR\*$/);
});

test("se guarda con el viaje, y los viajes de antes siguen igual", () => {
  const { lista } = leerViajes({ activo: "v", lista: [{ id: "v", nombre: "Japón", gastos: [], personas: 2, divisasGente: ["", "GBP"] }] });
  assert.deepEqual(lista[0].divisasGente, ["", "GBP"]);
  const viejo = leerViajes({ activo: "v", lista: [{ id: "v", nombre: "Japón", gastos: [], personas: 2 }] });
  assert.equal("divisasGente" in viejo.lista[0], false);
});
