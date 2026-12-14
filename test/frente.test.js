const { test } = require("node:test");
const assert = require("node:assert");
const { frenteAFrente, textoFrente } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

let n = 0;
const gasto = (dia, valor, categoria, extra = {}) => ({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "", cuando: new Date(2026, 9, dia, 12).getTime(), categoria, pago: "tarjeta", comision: 0, ...extra,
});
const japon = { id: "j", gastos: [gasto(1, 80, "alojamiento"), gasto(1, 20, "comida"), gasto(2, 80, "alojamiento"), gasto(2, 20, "comida")] };
const lisboa = { id: "l", gastos: [gasto(5, 30, "alojamiento"), gasto(5, 25, "comida")] };

test("va por días, no por totales", () => {
  const r = frenteAFrente(japon, lisboa);
  assert.equal(r.a.media, 100);
  assert.equal(r.a.dias, 2);
  assert.equal(r.b.media, 55);
  assert.equal(r.barato, "b");
  assert.deepEqual(r.filas.map((f) => [f.categoria, f.a, f.b]), [["alojamiento", 80, 30], ["comida", 20, 25]]);
  assert.equal(r.filas[0].pesoA, 1);
  assert.deepEqual(r.porQue, { categoria: "alojamiento", cuanto: 50 });
});

test("al revés dice lo mismo", () => {
  const r = frenteAFrente(lisboa, japon);
  assert.equal(r.barato, "a");
  assert.equal(r.porQue.categoria, "alojamiento");
});

test("una categoría que solo está en uno cuenta como cero en el otro", () => {
  const r = frenteAFrente(japon, { id: "x", gastos: [gasto(5, 10, "ocio")] });
  assert.deepEqual(r.filas.find((f) => f.categoria === "ocio"), { categoria: "ocio", a: 0, b: 10, pesoA: 0, pesoB: 0.125 });
});

test("el vuelo pagado aparte no cuenta", () => {
  const conVuelo = { ...lisboa, gastos: [...lisboa.gastos, gasto(1, 400, "transporte", { fijo: true })] };
  assert.equal(frenteAFrente(japon, conVuelo).b.media, 55);
});

test("si no se pueden comparar, nada", () => {
  assert.equal(frenteAFrente(japon, japon), null);
  assert.equal(frenteAFrente(japon, { id: "v", gastos: [] }), null);
  assert.equal(frenteAFrente(japon, { id: "v", gastos: [gasto(1, 10, "comida", { from: "EUR", to: "USD" })] }), null);
});

test("la frase de abajo", () => {
  ponerIdioma("es");
  assert.equal(textoFrente(frenteAFrente(japon, lisboa), "Japón", "Lisboa"), "En Lisboa gastaste un 45 % menos al día, sobre todo en 🏨 Alojamiento (−50,00)");
  const casi = { id: "c", gastos: [gasto(1, 98, "comida")] };
  assert.equal(textoFrente(frenteAFrente(japon, casi), "Japón", "Casi"), "Casi lo mismo al día en los dos");
});
