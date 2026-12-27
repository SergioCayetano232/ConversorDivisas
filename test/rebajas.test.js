const { test } = require("node:test");
const assert = require("node:assert");
const { leerRebajas, textoRebajas } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("el precio y los descuentos, con el menos o sin él", () => {
  assert.deepEqual(leerRebajas("rebajas 120 usd -30% -10%"), { precio: 120, code: "USD", descuentos: [30, 10] });
  assert.deepEqual(leerRebajas("descuento 89,90 30 %"), { precio: 89.9, code: null, descuentos: [30] });
  assert.deepEqual(leerRebajas("sale 120 usd 30% 10% 5%"), { precio: 120, code: "USD", descuentos: [30, 10, 5] });
  assert.deepEqual(leerRebajas("rebajas 120"), { precio: 120, code: null, descuentos: [] });
});

test("lo que no cuadra, nada", () => {
  for (const t of ["rebajas", "rebajas hola", "rebajas 120 xyz -30%", "rebajas 120 -100%", "rebajas 120 -0%", "rebajas 120 -1% -1% -1% -1% -1% -1%", "120 usd -30%", undefined]) {
    assert.equal(leerRebajas(t), null, String(t));
  }
});

test("encadenados no se suman", () => {
  ponerIdioma("es");
  assert.equal(
    textoRebajas({ precio: 120, descuentos: [30, 10] }, "USD", "EUR", 0.9),
    "🇺🇸 🏷️ 120,00 USD −30 % −10 % → 75,60 USD ≈ 68,04 EUR · Es un 37 % menos, no un 40 % · Te ahorras 44,40 USD",
  );
});

test("con uno solo, sin lo del real; en tu divisa, sin el ≈", () => {
  ponerIdioma("es");
  assert.equal(textoRebajas({ precio: 50, descuentos: [20] }, "EUR", "EUR", 1), "🇪🇺 🏷️ 50,00 EUR −20 % → 40,00 EUR · Te ahorras 10,00 EUR");
  assert.match(textoRebajas({ precio: 50, descuentos: [] }, "EUR", "EUR", 1), /¿Qué descuentos\?/);
});

test("sin conexión, sin lo de la tuya", () => {
  ponerIdioma("es");
  assert.ok(!textoRebajas({ precio: 120, descuentos: [30, 10] }, "USD", "EUR", null).includes("EUR"));
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.match(textoRebajas({ precio: 120, descuentos: [30, 10] }, "USD", "EUR", 0.9), /→ 75\.60 USD ≈ 68\.04 EUR · That's 37% off, not 40% · You save 44\.40 USD/);
  ponerIdioma("es");
});
