const { test } = require("node:test");
const assert = require("node:assert");
const { tasaOfrecida, analizarCambio, VENTANILLAS_MAX, VENTANILLA_DIAS, leerVentanillas, ponerVentanilla, compararVentanillas } = require("../logica.js");

const cerca = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg ?? ""} ${a} ≠ ${b}`);

test("la tasa escrita en el sentido del par se lee tal cual", () => {
  assert.deepEqual(tasaOfrecida(1.12, 1.17), { tasa: 1.12, invertida: false });
});

test("si la escriben al revés, le doy la vuelta", () => {
  const leida = tasaOfrecida(0.89, 1.17);
  assert.equal(leida.invertida, true, "1 USD = 0,89 EUR con el par EUR→USD");
  cerca(leida.tasa, 1 / 0.89);
});

test("con tasas cerca de 1 decide la más parecida", () => {
  assert.equal(tasaOfrecida(0.9, 0.94).invertida, false, "EUR→CHF a 0,90 es un margen normal");
  assert.equal(tasaOfrecida(1.1, 0.94).invertida, true, "1,10 se parece más a 1/0,94");
  assert.equal(tasaOfrecida(1, 1).invertida, false, "si empatan, la del par");
});

test("sin número o sin tasa no hay nada que analizar", () => {
  assert.equal(tasaOfrecida(null, 1.17), null);
  assert.equal(tasaOfrecida(0, 1.17), null);
  assert.equal(tasaOfrecida(-1, 1.17), null);
  assert.equal(tasaOfrecida(1.1, null), null);
  assert.equal(analizarCambio(null, 1.17, 100), null);
  assert.equal(analizarCambio(1.1, 1.17, NaN), null);
});

test("por debajo de la real vendes: te dan menos", () => {
  const r = analizarCambio(1.1, 1.2, 100);
  assert.equal(r.sentido, "vendes");
  cerca(r.margen, 1 - 1.1 / 1.2);
  cerca(r.justo, 120);
  cerca(r.ofrecido, 110);
  cerca(r.perdida, 10);
});

test("por encima de la real compras: pagas más", () => {
  // Pagar 0,90 EUR por cada dólar cuando vale 0,855.
  const r = analizarCambio(0.9, 0.855, 100);
  assert.equal(r.sentido, "compras");
  cerca(r.margen, 1 - 0.855 / 0.9);
  cerca(r.ofrecido, 90);
  cerca(r.perdida, 4.5);
});

test("el veredicto va por el margen", () => {
  assert.equal(analizarCambio(1, 1, 1).veredicto, "bien", "a la real");
  assert.equal(analizarCambio(0.99, 1, 1).veredicto, "bien", "justo el 1 %");
  assert.equal(analizarCambio(0.98, 1, 1).veredicto, "normal");
  assert.equal(analizarCambio(0.95, 1, 1).veredicto, "caro");
  assert.equal(analizarCambio(0.85, 1, 1).veredicto, "timo", "un 15 %, como en el aeropuerto");
});

test("comprando y vendiendo, el mismo atraco da el mismo veredicto", () => {
  assert.equal(analizarCambio(0.85, 1, 1).veredicto, "timo");
  assert.equal(analizarCambio(1 / 0.85, 1, 1).veredicto, "timo");
});

test("la tasa al revés da el mismo resultado que al derecho", () => {
  const derecho = analizarCambio(1.1, 1.2, 50);
  const reves = analizarCambio(1 / 1.1, 1.2, 50);
  assert.equal(reves.invertida, true);
  cerca(reves.margen, derecho.margen);
  cerca(reves.perdida, derecho.perdida);
});

test("sin comisión puesta no comparo con la tarjeta", () => {
  assert.equal(analizarCambio(0.98, 1, 100).tarjeta, null);
});

test("dice si sale mejor la tarjeta o la ventanilla", () => {
  assert.equal(analizarCambio(0.95, 1, 100, 2).tarjeta, "tarjeta", "un 5 % contra un 2 %");
  assert.equal(analizarCambio(0.995, 1, 100, 2).tarjeta, "aqui", "medio punto contra un 2 %");
});

test("la tarjeta se compara sobre lo mismo que la comisión", () => {
  // Comprando a 1,03 cuando vale 1 pagas justo un 3 % de más, como la tarjeta.
  assert.equal(analizarCambio(1.03, 1, 100, 3).tarjeta, "aqui");
  assert.equal(analizarCambio(1.031, 1, 100, 3).tarjeta, "tarjeta");
});

test("con cantidad cero no se pierde nada, pero el margen sigue", () => {
  const r = analizarCambio(0.9, 1, 0);
  assert.equal(r.perdida, 0);
  assert.equal(r.veredicto, "timo");
});

test("sin comisión fija todo sigue igual", () => {
  const r = analizarCambio(1.1, 1.2, 100);
  assert.equal(r.fija, 0);
  assert.equal(r.desde, null);
  cerca(r.efectivo, r.margen);
});

test("la comisión fija se suma a lo que pierdes y cuenta en el veredicto", () => {
  // 1 % en la tasa es "bien", pero 5 USD fijos sobre 100 EUR lo dejan en caro.
  const r = analizarCambio(0.99, 1, 100, 0, 5);
  cerca(r.perdida, 6);
  cerca(r.efectivo, 0.06);
  assert.equal(r.veredicto, "caro");
  assert.equal(analizarCambio(0.99, 1, 100).veredicto, "bien");
});

test("comprando, la fija se paga encima", () => {
  const r = analizarCambio(1 / 0.99, 1, 100, 0, 3);
  cerca(r.perdida, 100 / 0.99 - 100 + 3);
  cerca(r.efectivo, 1 - 100 / (100 / 0.99 + 3));
});

test("sin tarjeta, desde dónde la parte fija pesa menos de un 1 %", () => {
  // 3 USD fijos con 1 EUR = 1,20 USD: un 1 % son 3 USD a partir de 250 EUR.
  cerca(analizarCambio(1.19, 1.2, 50, 0, 3).desde, 250);
});

test("con tarjeta, desde cuánto compensa la ventanilla", () => {
  // Un 0,5 % en la tasa y 2 fijos contra una tarjeta del 2 %.
  const r = analizarCambio(0.995, 1, 50, 2, 2);
  const delaTasa = 0.005 / 0.995;
  cerca(r.desde, 2 / (0.02 - delaTasa));
  assert.equal(r.tarjeta, "tarjeta", "con 50 aún sale mejor la tarjeta");
  assert.equal(analizarCambio(0.995, 1, 500, 2, 2).tarjeta, "aqui", "con 500 ya compensa");
  // Si la tasa ya es peor que la tarjeta, no compensa nunca.
  assert.equal(analizarCambio(0.97, 1, 50, 2, 2).desde, Infinity);
});

test("si lo fijo se come todo, no se rompe", () => {
  const r = analizarCambio(0.99, 1, 1, 0, 5);
  assert.equal(r.veredicto, "timo");
  assert.ok(r.efectivo > 1);
});

const ahoraV = Date.UTC(2026, 11, 14);
const oferta = (id, nombre, tasa, extra = {}) => ({ id, nombre, from: "EUR", to: "USD", tasa, fija: 0, sentido: "vendes", cuando: ahoraV, ...extra });
const guardar = (...ofertas) => ofertas.reduce((lista, o) => ponerVentanilla(lista, o), []);
const par = { from: "EUR", to: "USD", real: 1.1, cantidad: 100 };

test("las ofertas, de la que menos quita a la que más", () => {
  const filas = compararVentanillas(guardar(oferta("a", "Aeropuerto", 0.99), oferta("c", "Centro", 1.08)), par);
  assert.deepEqual(filas.map((f) => [f.nombre, f.mejor]), [["Centro", true], ["Aeropuerto", false]]);
  cerca(filas[0].perdida, 2);
  cerca(filas[1].perdida, 11);
  assert.equal(filas[1].peso, 1);
});

test("lo fijo cambia quién gana según la cantidad", () => {
  const lista = guardar(oferta("a", "Sin fijo", 1.05), oferta("b", "Con fijo", 1.09, { fija: 5 }));
  assert.equal(compararVentanillas(lista, { ...par, cantidad: 50 })[0].nombre, "Sin fijo");
  assert.equal(compararVentanillas(lista, { ...par, cantidad: 1000 })[0].nombre, "Con fijo");
});

test("tu tarjeta compite si tiene comisión, pero no sola", () => {
  const filas = compararVentanillas(guardar(oferta("a", "Centro", 1.05)), { ...par, comision: 3 });
  assert.deepEqual(filas.map((f) => f.id), ["tarjeta", "a"]);
  cerca(filas[0].perdida, 3.3);
  assert.deepEqual(compararVentanillas([], { ...par, comision: 3 }), []);
});

test("comprando, pierde quien más te cobra", () => {
  const lista = guardar(oferta("a", "Cara", 1.2, { sentido: "compras" }), oferta("b", "Buena", 1.12, { sentido: "compras" }));
  assert.equal(compararVentanillas(lista, par)[0].nombre, "Buena");
});

test("el mismo sitio se actualiza, sin nombre se numera y caben cuatro por par", () => {
  const dos = guardar(oferta("a", "Centro", 1.05), oferta("b", "centro ", 1.07));
  assert.deepEqual(dos.map((v) => [v.id, v.tasa]), [["a", 1.07]]);
  const llena = guardar(...["1", "2", "3", "4", "5"].map((id) => oferta(id, "", 1)));
  assert.equal(llena.length, VENTANILLAS_MAX);
  assert.equal(new Set(llena.map((v) => v.nombre)).size, VENTANILLAS_MAX);
  assert.equal(ponerVentanilla(llena, oferta("x", "Otra", 1, { to: "GBP" })).length, VENTANILLAS_MAX + 1);
});

test("no valen al revés del par, y a la semana se van", () => {
  const lista = guardar(oferta("a", "Centro", 1.05));
  assert.deepEqual(compararVentanillas(lista, { ...par, from: "USD", to: "EUR", real: 0.9 }), []);
  assert.equal(leerVentanillas(lista, ahoraV + (VENTANILLA_DIAS - 1) * 86400000).length, 1);
  assert.equal(leerVentanillas(lista, ahoraV + VENTANILLA_DIAS * 86400000).length, 0);
  assert.deepEqual(leerVentanillas([{ id: "z" }, null, oferta("m", "Mal", -1)], ahoraV), []);
});
