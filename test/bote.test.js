const { test } = require("node:test");
const assert = require("node:assert");
const {
  crearGasto, leerViajes, cuentasViaje, leerBote, ponerEnBote, quitarDelBote, aportesPorPersona, llenadoBote,
  frasePago, fraseSaldado, saldarPago, hayOtrosPagadores, BOTE, resumenParaCompartir, mensajeCobro,
} = require("../logica.js");

const gasto = (id, valor, pagador, to = "EUR") => crearGasto({
  id, from: "JPY", to, cantidad: valor * 160, valor, concepto: "Cena", cuando: Date.now(), categoria: "comida", pagador,
});

// Tres ponen 50: 150 en el bote.
const cincuenta = ponerEnBote([], { importe: 50, to: "EUR", personas: 3 }, { id: "a", cuando: 1 });

test("con todos, cada uno echa lo suyo", () => {
  assert.equal(cincuenta.length, 3);
  assert.deepEqual(cincuenta.map((a) => a.quien), [0, 1, 2]);
  assert.deepEqual(aportesPorPersona(cincuenta, 3, "EUR"), [50, 50, 50]);
});

test("el gasto del bote guarda su pagador y sobrevive a la lectura", () => {
  const g = gasto("g", 90, BOTE);
  assert.equal(g.pagador, BOTE);
  const { lista } = leerViajes({ activo: "v", lista: [{ id: "v", gastos: [g], personas: 3, bote: cincuenta }] });
  assert.equal(lista[0].gastos[0].pagador, BOTE);
  assert.equal(lista[0].bote.length, 3);
});

test("lo que sobra del bote se devuelve a partes iguales", () => {
  const c = cuentasViaje([gasto("g", 90, BOTE)], 3, [], cincuenta);
  assert.deepEqual(c.bote, { puesto: 150, gastado: 90, queda: 60 });
  assert.deepEqual(c.gente.map((p) => p.pagado), [50, 50, 50]);
  assert.deepEqual(c.gente.map((p) => p.saldo), [20, 20, 20]);
  assert.equal(c.pagos.length, 3);
  assert.ok(c.pagos.every((p) => p.de === BOTE && p.importe === 20));
});

test("el bote se cruza con lo que alguien pagó por su cuenta", () => {
  // 150 en el bote, 150 gastados de él y Ana paga 30 de su bolsillo: los otros le deben 10.
  const c = cuentasViaje([gasto("g", 150, BOTE), gasto("h", 30, 1)], 3, [], cincuenta);
  assert.equal(c.bote.queda, 0);
  assert.deepEqual(c.pagos.map((p) => [p.de, p.a, p.importe]).sort(), [[0, 1, 10], [2, 1, 10]]);
});

test("si se gasta más de lo que había, toca poner", () => {
  const c = cuentasViaje([gasto("g", 180, BOTE)], 3, [], cincuenta);
  assert.equal(c.bote.queda, -30);
  assert.ok(c.pagos.every((p) => p.a === BOTE && p.importe === 10));
  assert.equal(llenadoBote(c.bote), 0);
});

test("lo que el bote ya devolvió no se vuelve a pedir", () => {
  const saldados = saldarPago([], { de: BOTE, a: 1, importe: 20 }, "EUR", { id: "s" });
  const c = cuentasViaje([gasto("g", 90, BOTE)], 3, saldados, cincuenta);
  assert.equal(c.pagos.length, 2);
  assert.ok(!c.pagos.some((p) => p.a === 1));
  assert.deepEqual(c.saldados[0], { ...c.saldados[0], de: BOTE, a: 1 });
});

test("sin bote las cuentas salen igual que antes", () => {
  const c = cuentasViaje([gasto("a", 90)], 3);
  assert.equal(c.bote, null);
  assert.deepEqual(c.pagos, [{ de: 1, a: 0, importe: 30 }, { de: 2, a: 0, importe: 30 }]);
});

test("quitar una aportación", () => {
  const otro = quitarDelBote(cincuenta, cincuenta[1].id);
  assert.deepEqual(aportesPorPersona(otro, 3, "EUR"), [50, 0, 50]);
});

test("lo que no vale no entra", () => {
  assert.deepEqual(leerBote([{ id: "x", quien: 0, importe: -5, to: "EUR" }, { id: "y", quien: 0, importe: 5, to: "XXX" }, null]), []);
  assert.deepEqual(ponerEnBote([], { importe: 0, to: "EUR", personas: 2 }, { id: "z" }), []);
});

test("el tarro: lleno según lo que queda", () => {
  assert.equal(llenadoBote({ puesto: 150, queda: 60 }), 0.4);
  assert.equal(llenadoBote(null), 0);
});

test("las frases del bote", () => {
  assert.equal(frasePago({ de: BOTE, a: 0, importe: 20 }, [], "EUR"), "🫙 Del bote te tocan 20,00 EUR");
  assert.equal(frasePago({ de: 2, a: BOTE, importe: 10 }, ["", "Ana", "Luis"], "EUR"), "🫙 Luis tiene que poner 10,00 EUR en el bote");
  assert.equal(fraseSaldado({ de: BOTE, a: 1, importe: 20 }, ["", "Ana"], "EUR"), "El bote le devolvió 20,00 EUR a Ana");
});

test("con bote hay cuentas que contar, también en el resumen", () => {
  assert.equal(hayOtrosPagadores([gasto("g", 90, BOTE)], 3), true);
  assert.equal(hayOtrosPagadores([gasto("g", 90)], 3, cincuenta), true);
  assert.equal(hayOtrosPagadores([gasto("g", 90)], 3), false);
  const texto = resumenParaCompartir({ nombre: "Japón", gastos: [gasto("g", 90, BOTE)], personas: 3, bote: cincuenta });
  assert.match(texto, /Del bote te tocan 20,00 EUR/);
});

test("el mensaje de cobro no cuenta lo del bote como tuyo", () => {
  const gastos = [gasto("g", 90, BOTE), gasto("h", 60, 0)];
  const texto = mensajeCobro({ nombre: "Japón", gastos, personas: 3, gente: ["", "Ana"], bote: cincuenta }, 1);
  assert.ok(!/Cena 90/.test(texto));
});
