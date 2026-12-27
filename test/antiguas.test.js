const { test } = require("node:test");
const assert = require("node:assert");
const { leerAntigua, textoAntigua, leerOmnibox } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("las de antes del euro, por su nombre o su código", () => {
  assert.deepEqual(leerAntigua("1000 pesetas"), { cantidad: 1000, code: "ESP" });
  assert.deepEqual(leerAntigua("25.000 pts"), { cantidad: 25000, code: "ESP" });
  assert.deepEqual(leerAntigua("50 marcos"), { cantidad: 50, code: "DEM" });
  assert.deepEqual(leerAntigua("50 marcos finlandeses"), { cantidad: 50, code: "FIM" });
  assert.deepEqual(leerAntigua("100 Francos  Franceses"), { cantidad: 100, code: "FRF" });
  assert.deepEqual(leerAntigua("10000 lire"), { cantidad: 10000, code: "ITL" });
  assert.deepEqual(leerAntigua("1000 escudos"), { cantidad: 1000, code: "PTE" });
  assert.deepEqual(leerAntigua("100 florines"), { cantidad: 100, code: "NLG" });
  assert.deepEqual(leerAntigua("500 dracmas"), { cantidad: 500, code: "GRD" });
  assert.deepEqual(leerAntigua("20 hrk"), { cantidad: 20, code: "HRK" });
});

test("los francos y las liras a secas no: son el suizo y la turca", () => {
  for (const t of ["100 francos", "100 liras", "100 eur", "pesetas", "0 pesetas", "1000 pesetas de 1995", "", undefined]) {
    assert.equal(leerAntigua(t), null, String(t));
  }
});

test("al cambio fijo, y en la tuya si no es el euro", () => {
  ponerIdioma("es");
  assert.equal(textoAntigua({ cantidad: 1000, code: "ESP" }), "🇪🇸 🪙 1.000 pesetas = 6,01 EUR · 166,386 por euro, fijo desde 1999");
  assert.equal(
    textoAntigua({ cantidad: 100, code: "DEM" }, "USD", 1.07),
    "🇩🇪 🪙 100 marcos alemanes = 51,13 EUR ≈ 54,71 USD · 1,95583 por euro, fijo desde 1999",
  );
  assert.match(textoAntigua({ cantidad: 100, code: "HRK" }), /fijo desde 2023/);
  ponerIdioma("en");
  assert.equal(textoAntigua({ cantidad: 1000, code: "ESP" }), "🇪🇸 🪙 1,000 pesetas = 6.01 EUR · 166.386 to the euro, fixed since 1999");
  ponerIdioma("es");
});
