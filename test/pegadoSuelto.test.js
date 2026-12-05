const { test } = require("node:test");
const assert = require("node:assert");
const { leerPegadoSuelto, leerSoltado } = require("../logica.js");

const par = { from: "EUR", to: "USD" };

test("un número a secas va a la cantidad, con el par que hay", () => {
  assert.deepEqual(leerPegadoSuelto("42,5", par), { cantidad: 42.5, from: "EUR", to: "USD" });
  assert.deepEqual(leerPegadoSuelto("  1.299,00 ", par), { cantidad: 1299, from: "EUR", to: "USD" });
  assert.equal(leerPegadoSuelto("20+5", par).cantidad, 25);
});

test("con su divisa, la cambia como al pegar en la cantidad", () => {
  assert.deepEqual(leerPegadoSuelto("$49.99", par), { cantidad: 49.99, from: "USD", to: "EUR" });
});

test("lo que no es un precio, nada", () => {
  for (const t of ["hola", "", "   ", "3 cafés", null, undefined]) assert.equal(leerPegadoSuelto(t, par), null, String(t));
});

test("un precio arrastrado de una web cambia la divisa, como al pegarlo", () => {
  assert.deepEqual(leerSoltado("$49.99", par), { cantidad: 49.99, from: "USD", to: "EUR" });
  assert.deepEqual(leerSoltado("  Total: 1.299,00 £\n", par), { cantidad: 1299, from: "GBP", to: "USD" });
  assert.deepEqual(leerSoltado("¥84,000", { from: "EUR", to: "USD" }), { cantidad: 84000, from: "JPY", to: "USD" });
});

test("varios precios arrastrados se suman, con las partes a la vista", () => {
  const r = leerSoltado("Camiseta 12,50 €\nCalcetines 3,20 €", { from: "USD", to: "GBP" });
  assert.equal(r.cantidad, 15.7);
  assert.equal(r.from, "EUR");
  assert.equal(r.texto, "12,50 + 3,20");
});

test("un número a secas va con el par; un enlace o un párrafo sin divisa, no", () => {
  assert.deepEqual(leerSoltado("49,99", par), { cantidad: 49.99, from: "EUR", to: "USD" });
  assert.equal(leerSoltado("https://amazon.es/dp/B0123", par), null);
  assert.equal(leerSoltado("Llámanos al 900 123 456 de lunes a viernes, de 9 a 18 h", par), null);
  assert.equal(leerSoltado("", par), null);
  assert.equal(leerSoltado(undefined, par), null);
  assert.equal(leerSoltado("Sin precio", par), null);
});
