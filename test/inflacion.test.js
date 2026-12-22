const { test } = require("node:test");
const assert = require("node:assert");
const { leerInflacion, inflacionDesde, textoInflacion, INFLACION, INFLACION_DESDE, leerOmnibox } = require("../logica.js");

const par = { from: "EUR", to: "USD" };

test("lee la cantidad, la divisa y el año", () => {
  assert.deepEqual(leerInflacion("100 eur 2015", par), { cantidad: 100, code: "EUR", anio: 2015 });
  assert.deepEqual(leerInflacion("50 GBP de 2008", par), { cantidad: 50, code: "GBP", anio: 2008 });
  assert.deepEqual(leerInflacion("100 € 2000", par), { cantidad: 100, code: "EUR", anio: 2000 });
  assert.deepEqual(leerInflacion("1.500 usd in 2010", par), { cantidad: 1500, code: "USD", anio: 2010 });
});

test("sin divisa, la de casa; sin casa, la de abajo", () => {
  assert.equal(leerInflacion("100 2015", par, "EUR").code, "EUR");
  assert.equal(leerInflacion("100 2015", par).code, "USD");
});

test("no se mete con las fechas ni con las cuentas", () => {
  assert.equal(leerInflacion("100 eur 1 ene 2025", par), null);
  assert.equal(leerInflacion("100 eur", par), null);
  assert.equal(leerInflacion("100 eur 15", par), null);
  assert.equal(leerInflacion("100 xyz 2015", par), null);
  // Antes esto se leía como 1.002.015 EUR.
  assert.equal(leerOmnibox("100 eur 2015", par).cantidad, 1002015);
});

test("el factor encadena los años de después, hasta el último", () => {
  const ultimo = INFLACION_DESDE + INFLACION.EUR.length - 1;
  const r = inflacionDesde("EUR", ultimo - 1);
  assert.equal(r.hasta, ultimo);
  assert.ok(Math.abs(r.factor - (1 + INFLACION.EUR.at(-1) / 100)) < 1e-12);
  // Dólar de 2015 a 2025: el IPC de EE. UU. pasó de 237 a unos 322.
  assert.ok(Math.abs(inflacionDesde("USD", 2015).factor - 322 / 237) < 0.02);
  assert.equal(inflacionDesde("EUR", ultimo), null);
  assert.equal(inflacionDesde("EUR", 1999), null);
  assert.equal(inflacionDesde("THB", 2015), null);
});

test("todas las series llegan al mismo año", () => {
  const largos = new Set(Object.values(INFLACION).map((t) => t.length));
  assert.equal(largos.size, 1);
});

test("el texto", () => {
  const t = textoInflacion({ cantidad: 100, code: "EUR", anio: 2015 }).replace(/\s/g, " ");
  assert.match(t, /100 EUR de 2015 ≈ 129 EUR de hoy · \+29 % de inflación, hasta 2025/);
  assert.match(textoInflacion({ cantidad: 100, code: "THB", anio: 2015 }), /No tengo la inflación de THB/);
  assert.match(textoInflacion({ cantidad: 100, code: "EUR", anio: 1990 }), /de 2000 a 2024/);
});
