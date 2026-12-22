const { test } = require("node:test");
const assert = require("node:assert");
const { cintaCotizaciones } = require("../logica.js");

const rates = {
  "2026-12-17": { USD: 1.06, JPY: 165, GBP: 0.84 },
  "2026-12-18": { USD: 1.07, JPY: 166, GBP: 0.84 },
  "2026-12-21": { USD: 1.0707, JPY: 164.34, GBP: 0.84 },
};

test("cada una con su tasa de hoy y lo que se ha movido desde el día anterior", () => {
  const [usd, jpy, gbp] = cintaCotizaciones(rates, ["USD", "JPY", "GBP"]);
  assert.equal(usd.tasa, 1.0707);
  assert.equal(usd.sentido, "sube");
  assert.ok(Math.abs(usd.cambio - 0.0007 / 1.07) < 1e-12);
  assert.equal(jpy.sentido, "baja");
  assert.ok(Math.abs(jpy.cambio + 0.01) < 1e-9);
  assert.equal(gbp.sentido, "igual");
});

test("la que no viene en la semana, o con un día solo, se queda fuera", () => {
  assert.deepEqual(cintaCotizaciones(rates, ["CHF"]), []);
  assert.deepEqual(cintaCotizaciones({ "2026-12-21": { USD: 1.07 } }, ["USD"]), []);
  assert.deepEqual(cintaCotizaciones(null, ["USD"]), []);
});
