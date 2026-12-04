const { test } = require("node:test");
const assert = require("node:assert");
const { leerCuenta, repartirPorPlatos, platosParaCompartir } = require("../logica.js");

const sin = { propina: 0, personas: 3 };

test("lo de antes no trae el modo: a partes iguales", () => {
  assert.equal(leerCuenta({ propina: 10, personas: 2 }).porPlatos, false);
  assert.equal(leerCuenta({ propina: 10, personas: 2, porPlatos: true }).porPlatos, true);
  assert.equal(leerCuenta({ porPlatos: "sí" }).porPlatos, false);
});

test("cada uno lo suyo y el pan entre todos", () => {
  // 60 de cuenta: 20 tú, 25 Ana, nada Luis; quedan 15 de todos, 5 cada uno.
  const r = repartirPorPlatos(60, null, sin, [20, 25]);
  assert.equal(r.comun, 15);
  assert.deepEqual(r.partes.map((p) => p.paga), [25, 30, 5]);
  assert.equal(r.cadaUno, 25, "lo de arriba es lo tuyo");
  assert.equal(r.sobra, 0);
});

test("la propina va en proporción a lo que pidió cada uno", () => {
  const r = repartirPorPlatos(100, null, { propina: 10, personas: 2 }, [70, 30]);
  assert.deepEqual(r.partes.map((p) => p.paga), [77, 33]);
  assert.ok(Math.abs(r.total - 110) < 1e-9);
});

test("sin poner nada es lo mismo que a partes iguales", () => {
  const r = repartirPorPlatos(85, 0.9, { propina: 15, personas: 4 }, []);
  assert.deepEqual(r.partes.map((p) => p.paga), [24.44, 24.44, 24.44, 24.44]);
  assert.equal(r.cadaUnoTuyo, 22);
});

test("cada parte se redondea hacia arriba al céntimo, que no falte nada", () => {
  const r = repartirPorPlatos(10, null, sin, []);
  assert.deepEqual(r.partes.map((p) => p.paga), [3.34, 3.34, 3.34]);
  assert.ok(r.partes.reduce((s, p) => s + p.paga, 0) >= 10);
  assert.ok(Math.abs(r.sobra - 0.02) < 1e-9);
});

test("con redondear, cada uno una cifra redonda", () => {
  const r = repartirPorPlatos(2347, null, { propina: 0, personas: 2, redondear: true }, [1500]);
  // 1.923,5 va a la decena y 423,5 a la unidad, como en el resto de la cuenta.
  assert.deepEqual(r.partes.map((p) => p.paga), [1930, 424]);
});

test("si lo pedido pasa de la cuenta, dice cuánto", () => {
  const r = repartirPorPlatos(50, null, sin, [30, 25]);
  assert.ok(Math.abs(r.pasa - 5) < 1e-9);
  assert.equal(r.partes, undefined);
});

test("los decimales del ordenador no cuentan como pasarse", () => {
  const r = repartirPorPlatos(15.3, null, { propina: 0, personas: 2 }, [12.1, 3.2]);
  assert.equal(r.pasa, undefined);
  assert.deepEqual(r.partes.map((p) => p.paga), [12.1, 3.2]);
});

test("el que no pidió nada y no hay nada de todos no paga", () => {
  const r = repartirPorPlatos(30, null, sin, [10, 20, 0]);
  assert.deepEqual(r.partes.map((p) => p.paga), [10, 20, 0]);
});

test("lo raro que se cuele en los platos cuenta como nada", () => {
  const r = repartirPorPlatos(30, null, { propina: 0, personas: 2 }, [NaN, -5]);
  assert.deepEqual(r.partes.map((p) => p.paga), [15, 15]);
  assert.equal(repartirPorPlatos(0, null, sin, []), null);
});

test("para el grupo, una línea por persona con su nombre", () => {
  const r = repartirPorPlatos(60, null, { propina: 10, personas: 3 }, [20, 25]);
  const texto = platosParaCompartir(r, "EUR", { propina: 10 }, ["", "Ana"]);
  assert.match(texto, /\*🧾 La cuenta: 66,00 EUR\*/);
  assert.match(texto, /Lo de todos, 15,00/);
  assert.match(texto, /• Tú: \*27,50 EUR\*/);
  assert.match(texto, /• Ana: \*33,00 EUR\*/);
  assert.match(texto, /• Persona 3: \*5,50 EUR\*/);
  assert.equal(platosParaCompartir(null, "EUR", { propina: 0 }), "");
  assert.equal(platosParaCompartir({ pasa: 3 }, "EUR", { propina: 0 }), "");
});
