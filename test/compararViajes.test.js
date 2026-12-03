const { test } = require("node:test");
const assert = require("node:assert");
const { compararViajes, alMismoDia, textoMismoDia } = require("../logica.js");

const dia = (d) => new Date(2026, 9, d, 12).getTime();
const gasto = (id, valor, d, categoria = "comida", to = "EUR") => ({ id, from: "JPY", to, cantidad: valor * 160, valor, concepto: "", cuando: dia(d), categoria, pago: "tarjeta", comision: 0 });
const viaje = (id, gastos) => ({ id, nombre: id, gastos, presupuesto: null, cajero: [], personas: 1 });

test("la media cuenta del primer día al último, también los que no gastaste", () => {
  const [j] = compararViajes([viaje("j", [gasto("a", 100, 1), gasto("b", 50, 4, "transporte")])]);
  assert.equal(j.dias, 4);
  assert.equal(j.media, 37.5);
  assert.equal(j.categoria.categoria, "comida");
  assert.equal(j.peso, null, "solo uno no se compara con nada");
});

test("un día solo es un día", () => {
  assert.equal(compararViajes([viaje("l", [gasto("a", 80, 3), gasto("b", 20, 3)])])[0].media, 100);
});

test("la barra va contra el que más gasta al día, y marca el caro y el barato", () => {
  const r = compararViajes([
    viaje("j", [gasto("a", 300, 1), gasto("b", 300, 3)]), // 200 al día
    viaje("l", [gasto("c", 100, 5), gasto("d", 100, 6)]), // 100 al día
    viaje("p", [gasto("e", 150, 7)]), // 150 al día
  ]);
  assert.deepEqual(r.map((f) => f.peso), [1, 0.5, 0.75]);
  assert.deepEqual(r.map((f) => f.extremo), ["caro", "barato", null]);
});

test("sin gastos o en otra divisa, fuera de la comparación", () => {
  const r = compararViajes([
    viaje("j", [gasto("a", 200, 1)]),
    viaje("l", [gasto("b", 100, 2)]),
    viaje("u", [gasto("c", 999, 3, "comida", "USD")]),
    viaje("v", []),
  ]);
  assert.equal(r[2].peso, null);
  assert.equal(r[2].extremo, null);
  assert.equal(r[2].media, 999, "su media sí la tiene");
  assert.equal(r[3].media, null);
  assert.equal(r[0].extremo, "caro");
});

test("si todos gastan lo mismo no hay caro ni barato", () => {
  const r = compararViajes([viaje("j", [gasto("a", 50, 1)]), viaje("l", [gasto("b", 50, 2)])]);
  assert.deepEqual(r.map((f) => f.extremo), [null, null]);
});

// Lisboa del 1 al 5 de octubre; Japón empieza el 20.
const lisboa = viaje("Lisboa", [gasto("l1", 100, 1), gasto("l2", 80, 2), gasto("l3", 60, 3), gasto("l4", 300, 5)]);

test("al mismo día: lo que llevabas en el anterior por esos mismos días", () => {
  const japon = viaje("Japón", [gasto("j1", 90, 20), gasto("j2", 60, 21), gasto("j3", 30, 22)]);
  const r = alMismoDia(japon, [lisboa, japon], "2026-10-22");
  // Día 3: Lisboa 240/3 = 80 al día, Japón 180/3 = 60. Lo del día 5 de Lisboa no cuenta.
  assert.equal(r.nombre, "Lisboa");
  assert.equal(r.dia, 3);
  assert.equal(r.antes, 80);
  assert.equal(r.ahora, 60);
  assert.equal(r.tono, "menos");
  assert.match(textoMismoDia(r), /^-25\s% vs\. Lisboa$/);
  assert.equal(textoMismoDia(r, { largo: true }), "Al día 3 de Lisboa llevabas 80,00 EUR al día; ahora, 60,00");
});

test("al mismo día: cuenta los días sin gastos de en medio", () => {
  const japon = viaje("Japón", [gasto("j1", 160, 20), gasto("j2", 160, 22)]);
  const r = alMismoDia(japon, [lisboa], "2026-10-23");
  // Día 4: Japón 320/4 = 80; Lisboa 240/4 = 60.
  assert.equal(r.dia, 4);
  assert.equal(r.ahora, 80);
  assert.equal(r.antes, 60);
  assert.equal(r.tono, "mas");
});

test("al mismo día: por menos de un 5 %, como en el otro", () => {
  const japon = viaje("Japón", [gasto("j1", 100, 20), gasto("j2", 82, 21)]);
  const r = alMismoDia(japon, [lisboa], "2026-10-21");
  assert.equal(r.tono, "igual");
  assert.equal(textoMismoDia(r), "Como en Lisboa");
});

test("al mismo día: el anterior es el último que acabó antes de empezar este", () => {
  const roma = viaje("Roma", [gasto("r1", 50, 10), gasto("r2", 50, 11), gasto("r3", 50, 12)]);
  const japon = viaje("Japón", [gasto("j1", 90, 20), gasto("j2", 60, 21)]);
  assert.equal(alMismoDia(japon, [lisboa, roma, japon], "2026-10-21").nombre, "Roma");
  // Uno que se solapa con este no vale.
  const solapa = viaje("Solapa", [gasto("s1", 50, 18), gasto("s2", 50, 20)]);
  assert.equal(alMismoDia(japon, [solapa], "2026-10-21"), null);
});

test("al mismo día: si el anterior duró menos de lo que llevas, no hay con qué", () => {
  const corto = viaje("Corto", [gasto("c1", 50, 1), gasto("c2", 50, 2)]);
  const japon = viaje("Japón", [gasto("j1", 90, 20), gasto("j2", 60, 21), gasto("j3", 30, 22)]);
  assert.equal(alMismoDia(japon, [corto], "2026-10-22"), null);
});

test("al mismo día: el primer día, de vuelta o en otra divisa, nada", () => {
  const japon = viaje("Japón", [gasto("j1", 90, 20), gasto("j2", 60, 21)]);
  assert.equal(alMismoDia(viaje("Uno", [gasto("u", 90, 20)]), [lisboa], "2026-10-20"), null, "primer día");
  assert.equal(alMismoDia(japon, [lisboa], "2026-10-28"), null, "ya volviste");
  const enDolares = viaje("NY", [gasto("n1", 100, 1, "comida", "USD"), gasto("n2", 100, 3, "comida", "USD")]);
  assert.equal(alMismoDia(japon, [enDolares], "2026-10-21"), null, "otra divisa");
  assert.equal(alMismoDia(japon, [], "2026-10-21"), null, "sin otros");
});

test("al mismo día: lo pagado aparte no cuenta en ninguno", () => {
  const vuelo = { ...gasto("v", 900, 19, "transporte"), fijo: true };
  const japon = viaje("Japón", [vuelo, gasto("j1", 90, 20), gasto("j2", 60, 21), gasto("j3", 30, 22)]);
  const r = alMismoDia(japon, [lisboa], "2026-10-22");
  assert.equal(r.dia, 3);
  assert.equal(r.ahora, 60);
});

test("al mismo día: con fecha de salida, cuenta desde ella", () => {
  const japon = { ...viaje("Japón", [gasto("j1", 120, 21), gasto("j2", 60, 22)]), presupuesto: { importe: 1000, to: "EUR", desde: "2026-10-20", hasta: "2026-10-30" } };
  const r = alMismoDia(japon, [lisboa], "2026-10-22");
  assert.equal(r.dia, 3);
  assert.equal(r.ahora, 60);
});
