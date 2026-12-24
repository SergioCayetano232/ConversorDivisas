const { test } = require("node:test");
const assert = require("node:assert");
const { leerSueldo, sueldoEnCasa, textoSueldo } = require("../logica.js");

const par = { from: "EUR", to: "USD" };

test("lee la cantidad, la divisa y si es al mes o al año", () => {
  assert.deepEqual(leerSueldo("sueldo 60000 usd", par, "EUR"), { cantidad: 60000, code: "USD", casa: "EUR", periodo: "anio" });
  assert.deepEqual(leerSueldo("salario 4000 chf al mes", par, "EUR"), { cantidad: 4000, code: "CHF", casa: "EUR", periodo: "mes" });
  assert.deepEqual(leerSueldo("salary 90k gbp a year", par, "EUR"), { cantidad: 90000, code: "GBP", casa: "EUR", periodo: "anio" });
  assert.equal(leerSueldo("sueldo 3000 usd/mes", par, "EUR").periodo, "mes");
});

test("sin decirlo, lo grande es al año y lo pequeño al mes", () => {
  assert.equal(leerSueldo("sueldo 5000 gbp", par, "EUR").periodo, "mes");
  assert.equal(leerSueldo("sueldo 45000 gbp", par, "EUR").periodo, "anio");
  // En yenes las cifras son enormes: 400.000 al mes es un sueldo normal.
  assert.equal(leerSueldo("sueldo 400000 jpy", par, "EUR").periodo, "mes");
  assert.equal(leerSueldo("sueldo 6000000 jpy", par, "EUR").periodo, "anio");
});

test("sin divisa, la de allí del par", () => {
  assert.equal(leerSueldo("sueldo 2500", par, "EUR").code, "USD");
  assert.equal(leerSueldo("sueldo 2500", { from: "JPY", to: "EUR" }, "EUR").code, "JPY");
});

test("lo que no es un sueldo no lo coge", () => {
  assert.equal(leerSueldo("60000 usd", par, "EUR"), null);
  assert.equal(leerSueldo("sueldo hola", par, "EUR"), null);
  assert.equal(leerSueldo("sueldo 0 usd", par, "EUR"), null);
});

test("al cambio y con los precios de allí", () => {
  const r = sueldoEnCasa({ cantidad: 60000, code: "USD", casa: "EUR" }, 0.92, ["es-ES"]);
  assert.equal(r.alCambio, 55200);
  // Paridad del FMI: 1 en EE. UU., 0,598 en España.
  assert.ok(Math.abs(r.comoEnCasa - 35880) < 0.01);
  assert.ok(Math.abs(r.rinde - (35880 / 55200 - 1)) < 1e-9);
  assert.equal(r.aqui, "ES");
});

test("sin conexión sale lo de la paridad", () => {
  const r = sueldoEnCasa({ cantidad: 60000, code: "USD", casa: "EUR" }, null, ["es-ES"]);
  assert.equal(r.alCambio, null);
  assert.ok(r.comoEnCasa > 0);
  assert.equal(r.rinde, null);
  assert.match(textoSueldo({ cantidad: 60000, code: "USD", casa: "EUR", periodo: "anio" }, null, ["es-ES"]), /como cobrar 35\.880 EUR en España/);
});

test("el texto, con el otro periodo entre paréntesis", () => {
  const t = textoSueldo({ cantidad: 60000, code: "USD", casa: "EUR", periodo: "anio" }, 0.92, ["es-ES"]);
  assert.equal(t.replace(/\s/g, " "), "🇺🇸 💼 60.000 USD al año = 55.200 EUR (4.600 al mes) · con los precios de allí, es como cobrar 35.880 EUR en España · allí cunde un 35 % menos");
});

test("con el euro de casa sin país, compara con la media de la zona", () => {
  assert.match(textoSueldo({ cantidad: 60000, code: "USD", casa: "EUR", periodo: "anio" }, 0.92, []), /en la zona euro/);
});

test("si es tu divisa, te pide la de la oferta", () => {
  assert.match(textoSueldo({ cantidad: 30000, code: "EUR", casa: "EUR", periodo: "anio" }, 1, ["es-ES"]), /es tu divisa/);
});
