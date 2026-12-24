const { test } = require("node:test");
const assert = require("node:assert");
const { leerNoche, textoNoche } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("el importe, las noches y cuántos sois", () => {
  assert.deepEqual(leerNoche("noche 840 usd 4 3"), { code: "USD", total: 840, noches: 4, personas: 3 });
  assert.deepEqual(leerNoche("alquiler 1.200 eur 7"), { code: "EUR", total: 1200, noches: 7, personas: null });
  assert.deepEqual(leerNoche("noche 840"), { code: null, total: 840, noches: null, personas: null });
});

test("con las palabras puestas, da igual el orden", () => {
  const esperado = { code: "USD", total: 840, noches: 4, personas: 3 };
  assert.deepEqual(leerNoche("airbnb 840 usd 3 personas 4 noches"), esperado);
  assert.deepEqual(leerNoche("alojamiento 840 usd entre 3 4"), esperado);
  assert.deepEqual(leerNoche("nights 840 usd 4 nights for 3"), esperado);
});

test("lo que no cuadra, nada", () => {
  for (const t of ["noche hola", "noche 840 xyz 4", "noche 840 usd 400", "noche 840 usd 4 99", "840 usd 4 3", "", undefined]) {
    assert.equal(leerNoche(t), null, String(t));
  }
});

test("por persona y noche, con lo que es en la tuya", () => {
  ponerIdioma("es");
  assert.equal(
    textoNoche({ total: 840, noches: 4, personas: 3 }, "USD", "EUR", 0.92),
    "🇺🇸 🏠 840,00 USD · 4 noches entre 3: 70,00 USD ≈ 64,40 EUR por persona y noche · 210,00 la noche · 280,00 cada uno",
  );
});

test("solo, la noche; sin noches, te las pide", () => {
  ponerIdioma("es");
  assert.equal(textoNoche({ total: 600, noches: 5, personas: null }, "EUR", "EUR", 1), "🇪🇺 🏠 600,00 EUR · 5 noches: 120,00 EUR la noche");
  assert.match(textoNoche({ total: 840, noches: null, personas: null }, "USD", "EUR", 0.92), /¿Cuántas noches\?/);
});

test("sin conexión, sin lo de la tuya", () => {
  ponerIdioma("es");
  assert.ok(!textoNoche({ total: 840, noches: 4, personas: 3 }, "USD", "EUR", null).includes("EUR"));
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.match(textoNoche({ total: 840, noches: 4, personas: 3 }, "USD", "EUR", 0.92), /4 nights for 3: 70\.00 USD ≈ 64\.40 EUR per person per night/);
  ponerIdioma("es");
});
