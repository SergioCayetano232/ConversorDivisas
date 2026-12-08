const { test } = require("node:test");
const assert = require("node:assert");
const { avisosTopes, mensajeTope } = require("../logica.js");

const presupuesto = { importe: 1000, to: "EUR", desde: "2026-10-05", hasta: "2026-10-12", categorias: { comida: 100, ocio: 50 } };
const gasto = (id, valor, categoria = "comida") => ({ id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "", cuando: 1, categoria });
const viajes = (gastos, extra = {}) => ({ activo: "j", lista: [{ id: "j", nombre: "Japón", gastos, presupuesto, cajero: [], ...extra }] });

test("el gasto que te pasa del tope avisa, con su categoría", () => {
  const antes = viajes([gasto("a", 90)]);
  const despues = viajes([gasto("b", 20), gasto("a", 90)]);
  const { avisos, avisados } = avisosTopes(antes, despues, {});
  assert.equal(avisos.length, 1);
  assert.equal(avisos[0].estado.categoria, "comida");
  assert.equal(avisos[0].gasto.id, "b");
  assert.deepEqual(avisados, { j: { comida: "100|EUR" } });
});

test("ya pasado, otro gasto no vuelve a avisar", () => {
  const antes = viajes([gasto("b", 20), gasto("a", 90)]);
  const despues = viajes([gasto("c", 5), gasto("b", 20), gasto("a", 90)]);
  assert.equal(avisosTopes(antes, despues, { j: { comida: "100|EUR" } }).avisos.length, 0);
  assert.equal(avisosTopes(antes, despues, {}).avisos.length, 0, "aunque no lo tuviera apuntado, ya estaba pasado");
});

test("quitarlo y volver a ponerlo no avisa dos veces", () => {
  const avisados = { j: { comida: "100|EUR" } };
  const sin = viajes([gasto("a", 90)]);
  const { avisados: tras } = avisosTopes(viajes([gasto("b", 20), gasto("a", 90)]), sin, avisados);
  assert.deepEqual(tras, avisados, "se acuerda aunque ya no esté pasado");
  assert.equal(avisosTopes(sin, viajes([gasto("b", 20), gasto("a", 90)]), tras).avisos.length, 0);
});

test("si subes el tope y te vuelves a pasar, avisa otra vez", () => {
  const mas = { ...presupuesto, categorias: { comida: 150 } };
  const antes = viajes([gasto("a", 140)], { presupuesto: mas });
  const despues = viajes([gasto("b", 20), gasto("a", 140)], { presupuesto: mas });
  assert.equal(avisosTopes(antes, despues, { j: { comida: "100|EUR" } }).avisos.length, 1);
});

test("un gasto de otra categoría o bajar el tope no avisan", () => {
  const antes = viajes([gasto("a", 120)], { presupuesto: { ...presupuesto, categorias: { comida: 200 } } });
  const bajado = viajes([gasto("a", 120)]);
  assert.equal(avisosTopes(antes, bajado, {}).avisos.length, 0, "bajar el tope no es gastar");
  const otra = viajes([gasto("b", 60, "ocio"), gasto("a", 120)]);
  const r = avisosTopes(bajado, otra, {});
  assert.deepEqual(r.avisos.map((a) => a.estado.categoria), ["ocio"]);
});

test("sin topes, nada que recordar", () => {
  const sinTopes = { ...presupuesto };
  delete sinTopes.categorias;
  assert.deepEqual(avisosTopes(viajes([]), viajes([gasto("a", 500)], { presupuesto: sinTopes }), {}), { avisos: [], avisados: {} });
});

test("el mensaje dice cuánto te has pasado", () => {
  const { avisos } = avisosTopes(viajes([gasto("a", 90)]), viajes([gasto("b", 20), gasto("a", 90)]), {});
  const { titulo, cuerpo } = mensajeTope(avisos[0]);
  assert.equal(titulo, "Japón · Te has pasado en 🍽️ Comida");
  assert.equal(cuerpo, "110,00 EUR de los 100,00 EUR que te diste: 10,00 EUR de más.");
});
