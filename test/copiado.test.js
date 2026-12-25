const { test } = require("node:test");
const assert = require("node:assert");
const { sugerenciaCopiado, huellaCopiado, COPIADO_MAX } = require("../logica.js");

const PAR = { from: "USD", to: "EUR" };

test("un precio con su divisa, listo para convertir", () => {
  assert.deepEqual(sugerenciaCopiado("1.299,00 £", PAR), { cantidad: 1299, from: "GBP", to: "EUR" });
  assert.deepEqual(sugerenciaCopiado("  ¥4,500 \n", PAR), { cantidad: 4500, from: "JPY", to: "EUR" });
});

test("un número a secas no: sería un teléfono o un código", () => {
  assert.equal(sugerenciaCopiado("600123456", PAR), null);
  assert.equal(sugerenciaCopiado("49,99", PAR), null);
});

test("ni un texto largo, ni nada, ni cero", () => {
  assert.equal(sugerenciaCopiado(`Total 45 € ${"x".repeat(COPIADO_MAX)}`, PAR), null);
  assert.equal(sugerenciaCopiado("", PAR), null);
  assert.equal(sugerenciaCopiado(undefined, PAR), null);
  assert.equal(sugerenciaCopiado("0 €", PAR), null);
});

test("si ya es lo que hay puesto, nada que ofrecer", () => {
  assert.equal(sugerenciaCopiado("45 USD", PAR, { cantidad: 45, from: "USD" }), null);
  assert.ok(sugerenciaCopiado("45 USD", PAR, { cantidad: 1, from: "USD" }));
});

test("en tu divisa, le da la vuelta como al pegar", () => {
  assert.deepEqual(sugerenciaCopiado("30 €", PAR), { cantidad: 30, from: "EUR", to: "USD" });
});

test("la huella: igual para lo mismo, distinta para otra cosa, y sin el texto dentro", () => {
  assert.equal(huellaCopiado("1.299,00 £"), huellaCopiado("1.299,00 £"));
  assert.notEqual(huellaCopiado("1.299,00 £"), huellaCopiado("1.299,01 £"));
  assert.ok(!huellaCopiado("45 USD").includes("45"));
});
