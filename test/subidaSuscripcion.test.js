const { test } = require("node:test");
const assert = require("node:assert");
const { subidasSuscripciones, mensajeSubidas } = require("../logica.js");

const netflix = { id: "n", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-10", tasa: 0.9 };
const icloud = { id: "i", nombre: "iCloud", importe: 30, divisa: "GBP", to: "EUR", periodo: "anio", alta: "2026-02-01", tasa: 1.15 };
const tasas = (usd, gbp) => ({ EUR: { USD: usd, GBP: gbp } });
const plano = (t) => t.replace(/\s/g, " ");

test("al pasar del 5 % por el cambio, avisa de esa", () => {
  const r = subidasSuscripciones([netflix, icloud], tasas(0.96, 1.16), []);
  assert.deepEqual(r.nuevas.map((f) => f.id), ["n"]);
  assert.deepEqual(r.avisadas, ["n"]);
});

test("ya avisada no repite, y si baja se rearma", () => {
  assert.equal(subidasSuscripciones([netflix], tasas(0.97, 1), ["n"]).nuevas.length, 0);
  const bajada = subidasSuscripciones([netflix], tasas(0.92, 1), ["n"]);
  assert.deepEqual(bajada.avisadas, []);
  assert.equal(subidasSuscripciones([netflix], tasas(0.96, 1), bajada.avisadas).nuevas.length, 1);
});

test("sin tasa de hoy no sabe si bajó: se la guarda", () => {
  assert.deepEqual(subidasSuscripciones([netflix], {}, ["n"]).avisadas, ["n"]);
  assert.deepEqual(subidasSuscripciones([netflix], {}, []).nuevas, []);
});

test("las que ya no están se olvidan", () => {
  assert.deepEqual(subidasSuscripciones([icloud], tasas(1, 1.16), ["n"]).avisadas, []);
});

test("bajar no es subir", () => {
  assert.equal(subidasSuscripciones([netflix], tasas(0.8, 1), []).nuevas.length, 0);
});

test("el mensaje de una dice cuánto y lo que es al año", () => {
  const { nuevas } = subidasSuscripciones([netflix], tasas(0.99, 1), []);
  const { titulo, cuerpo } = mensajeSubidas(nuevas);
  assert.equal(plano(titulo), "📈 Netflix te sale un 10 % más cara");
  assert.equal(cuerpo, "Solo por el cambio: 15,49 USD son hoy 15,34 EUR, y al darte de alta eran 13,94 EUR. Al año, 16,73 EUR más.");
});

test("con varias, la lista y lo de todas al año", () => {
  const { nuevas } = subidasSuscripciones([netflix, icloud], tasas(0.99, 1.27), []);
  const { titulo, cuerpo } = mensajeSubidas(nuevas);
  assert.equal(titulo, "📈 2 suscripciones te salen más caras por el cambio");
  assert.match(plano(cuerpo), /^Netflix \+10 % · iCloud \+10,4 %\. Al año, 20,33 EUR más$/);
});
