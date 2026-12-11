const { test } = require("node:test");
const assert = require("node:assert");
const { leerTasaTuristica, textoTasaTuristica, TASA_TURISTICA, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende la tasa con ciudad, noches y divisa", () => {
  assert.deepEqual(leerTasaTuristica("tasa turística"), { ciudad: null, code: null, noches: null });
  assert.deepEqual(leerTasaTuristica("Tasa turistica Lisboa 5"), { ciudad: "lisboa", code: null, noches: 5 });
  assert.deepEqual(leerTasaTuristica("city tax venice 3 nights"), { ciudad: "venecia", code: null, noches: 3 });
  assert.deepEqual(leerTasaTuristica("ecotasa nueva york"), { ciudad: "nuevayork", code: null, noches: null });
  assert.deepEqual(leerTasaTuristica("tourist tax jpy"), { ciudad: null, code: "JPY", noches: null });
  assert.deepEqual(leerTasaTuristica("tasa turística París"), { ciudad: "paris", code: null, noches: null });
});

test("lo que no es, nada", () => {
  for (const t of ["tasa", "tasa turística madrid", "tasa turística xyz", "tasa turística lisboa 0", "tasa turística lisboa 99", "turística", "", undefined]) {
    assert.equal(leerTasaTuristica(t), null, String(t));
  }
});

test("todas las ciudades llevan una divisa de verdad y una cifra", () => {
  for (const [id, t] of Object.entries(TASA_TURISTICA)) {
    assert.ok(isValidCode(t.code), id);
    assert.ok(t.noche > 0 || t.pct > 0 || t.una > 0, id);
  }
});

test("sin ciudad, todas las de la divisa", () => {
  ponerIdioma("es");
  assert.equal(textoTasaTuristica({ ciudad: null }, "JPY"), "🇯🇵 🏨 Kioto de 200 a 10.000 JPY/noche · Al salir de Japón 3.000 JPY una vez");
  const euro = textoTasaTuristica({ ciudad: null }, "EUR");
  assert.ok(euro.startsWith("🇪🇺 🏨 París hasta 15,93 EUR/noche · Barcelona hasta 12 EUR/noche"), euro);
  assert.ok(euro.includes("Ámsterdam 12,5 % de la habitación"), euro);
  assert.equal(textoTasaTuristica({ ciudad: null }, "THB"), "");
});

test("con ciudad, los detalles; con noches, el total con su tope", () => {
  ponerIdioma("es");
  assert.equal(textoTasaTuristica({ ciudad: "lisboa", noches: 10 }), "🇵🇹 🏨 Lisboa: 4 EUR/noche · como mucho 7 noches · 10 noches: 28,00 EUR por persona");
  assert.equal(textoTasaTuristica({ ciudad: "roma", noches: 3 }), "🇮🇹 🏨 Roma: hasta 10 EUR/noche · 7,50 EUR en un 4★ · como mucho 10 noches · 3 noches: hasta 30,00 EUR por persona");
  assert.equal(textoTasaTuristica({ ciudad: "amsterdam", noches: 3 }), "🇳🇱 🏨 Ámsterdam: 12,5 % de la habitación");
  assert.equal(textoTasaTuristica({ ciudad: "nuevayork" }), "🇺🇸 🏨 Nueva York: 14,75 % de la habitación + 3,50 USD/noche");
  assert.equal(textoTasaTuristica({ ciudad: "japon" }), "🇯🇵 🏨 Al salir de Japón: 3.000 JPY una vez · va ya en el billete de avión");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoTasaTuristica({ ciudad: "lisboa", noches: 2 }), "🇵🇹 🏨 Lisbon: 4 EUR/night · 7 nights at most · 2 nights: 8.00 EUR per person");
  ponerIdioma("es");
});
