const { test } = require("node:test");
const assert = require("node:assert");
const { REGALOS_MAX, crearRegalo, leerRegalos, apuntarRegalo, quitarRegalo, regaloComprado, cuentaRegalos, leerViajes, limpiarCopia } = require("../logica.js");

const gasto = (id, valor, to = "EUR") => ({ id, valor, to, from: "JPY", cantidad: valor * 160, concepto: "Regalo", cuando: 1 });

test("un regalo es para alguien, con tope si quieres", () => {
  assert.deepEqual(crearRegalo({ id: "a", para: "  Mamá  ", tope: 30, to: "EUR" }), { id: "a", para: "Mamá", tope: 30, to: "EUR" });
  assert.deepEqual(crearRegalo({ id: "b", para: "Luis" }), { id: "b", para: "Luis" });
  assert.deepEqual(crearRegalo({ id: "c", para: "Ana", tope: 30 }), { id: "c", para: "Ana" }, "sin divisa no hay tope");
  assert.equal(crearRegalo({ id: "d", para: " " }), null);
});

test("la misma persona no dos veces, y hasta veinte", () => {
  const una = apuntarRegalo([], { id: "a", para: "Mamá" });
  assert.equal(apuntarRegalo(una, { id: "b", para: "mama" }), null);
  const llenos = Array.from({ length: REGALOS_MAX }, (_, i) => ({ id: `r${i}`, para: `P${i}` }));
  assert.equal(apuntarRegalo(llenos, { id: "x", para: "Otro" }), null);
  assert.deepEqual(leerRegalos([...llenos, { id: "x", para: "Otro" }, null]).length, REGALOS_MAX);
});

test("lo que falta y lo que queda de los topes", () => {
  const lista = [
    { id: "a", para: "Mamá", tope: 30, to: "EUR", gastos: ["g1"] },
    { id: "b", para: "Luis", tope: 20, to: "EUR" },
    { id: "c", para: "Ana", tope: 15, to: "EUR", gastos: ["g2"] },
    { id: "d", para: "Abuela" },
  ];
  const c = cuentaRegalos(lista, [gasto("g1", 18.4), gasto("g2", 21)]);
  assert.deepEqual(c.faltan, ["Luis", "Abuela"]);
  // Mamá deja 11,60 y Luis 20; Ana se pasó y no resta de los otros.
  assert.equal(c.queda, 31.6);
  assert.deepEqual(c.filas.map((f) => [f.para, f.comprado, f.gastado, f.pasa]), [["Mamá", true, 18.4, false], ["Luis", false, 0, false], ["Ana", true, 21, true], ["Abuela", false, 0, false]]);
});

test("si quitas el gasto, el regalo vuelve a faltar", () => {
  const lista = regaloComprado([{ id: "a", para: "Mamá" }], "a", "g1");
  assert.deepEqual(lista[0].gastos, ["g1"]);
  assert.deepEqual(cuentaRegalos(lista, []).faltan, ["Mamá"]);
  assert.deepEqual(cuentaRegalos(lista, [gasto("g1", 10)]).faltan, []);
});

test("sin topes no hay cuenta de lo que queda; sin regalos, nada", () => {
  assert.equal(cuentaRegalos([{ id: "a", para: "Mamá" }], []).queda, null);
  assert.equal(cuentaRegalos([], []), null);
  assert.deepEqual(quitarRegalo([{ id: "a", para: "Mamá" }, { id: "b", para: "Luis" }], "a").map((r) => r.id), ["b"]);
});

test("van con el viaje y en la copia", () => {
  const viajes = leerViajes({ activo: "x", lista: [{ id: "x", gastos: [], regalos: [{ id: "a", para: "Mamá", tope: 30, to: "EUR" }] }] });
  assert.deepEqual(viajes.lista[0].regalos, [{ id: "a", para: "Mamá", tope: 30, to: "EUR" }]);
  assert.equal(leerViajes({ activo: "x", lista: [{ id: "x", gastos: [] }] }).lista[0].regalos, undefined);
  assert.equal(limpiarCopia({ viajes }).viajes.lista[0].regalos.length, 1);
});
