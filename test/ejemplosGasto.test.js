const { test } = require("node:test");
const assert = require("node:assert");
const { ejemplosDeGasto } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("los ejemplos de la lista vacía llevan su categoría", () => {
  assert.deepEqual(ejemplosDeGasto("Café|Metro|Museo"), [
    { concepto: "Café", categoria: "comida" },
    { concepto: "Metro", categoria: "transporte" },
    { concepto: "Museo", categoria: "ocio" },
  ]);
});

test("en los dos idiomas salen tres, y ninguno cae en «otros»", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    const ejemplos = ejemplosDeGasto(tr("gastos.ejemplos"));
    assert.equal(ejemplos.length, 3);
    assert.ok(ejemplos.every((e) => e.categoria !== "otros"), idioma);
  }
  ponerIdioma("es");
});

test("sin adivinar va a «otros»; vacíos fuera y como mucho tres", () => {
  assert.deepEqual(ejemplosDeGasto(" Xyz | |a|b|c"), [
    { concepto: "Xyz", categoria: "otros" },
    { concepto: "a", categoria: "otros" },
    { concepto: "b", categoria: "otros" },
  ]);
  assert.deepEqual(ejemplosDeGasto(null), []);
});
