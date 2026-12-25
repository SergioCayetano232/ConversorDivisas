const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { contraste, limpiarCopia, limpiarSync } = require("../logica.js");
const { TEXTOS } = require("../comun/textos.js");

// Las cuatro paletas para daltónicos, tal cual del CSS, con el fondo de cada una.
const css = fs.readFileSync(path.join(__dirname, "..", "popup", "popup.css"), "utf8");
const bloque = css.slice(css.indexOf("/* Para daltónicos"), css.indexOf("/* En claro, más oscuros"));
const paletas = [...bloque.matchAll(/:root\[data-daltonico\] \{([^}]*)\}/g)].map(([, cuerpo]) =>
  Object.fromEntries([...cuerpo.matchAll(/--([a-z]+): (#[0-9A-F]{6});/g)].map(([, nombre, color]) => [nombre, color])));
const fondos = [["oscuro", "#0B0E13", 4.5], ["claro", "#F4F1EA", 4.5], ["oscuro con alto contraste", "#05070A", 7], ["claro con alto contraste", "#FFFFFF", 7]];

// Rojo, verde y azul de 0 a 255.
const canales = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

test("están las cuatro: oscuro, claro y las dos de alto contraste", () => {
  assert.equal(paletas.length, 4);
  for (const p of paletas) assert.ok(p.jade && p.cinnabar);
});

fondos.forEach(([nombre, fondo, minimo], i) => {
  test(`en ${nombre}, se leen sobre el fondo`, () => {
    for (const color of ["jade", "cinnabar"]) {
      const c = contraste(paletas[i][color], fondo);
      assert.ok(c >= minimo, `${color} ${paletas[i][color]}: ${c.toFixed(2)}`);
    }
  });

  test(`en ${nombre}, lo que sube es azul y lo que baja naranja`, () => {
    const [r1, g1, b1] = canales(paletas[i].jade);
    const [r2, , b2] = canales(paletas[i].cinnabar);
    assert.ok(b1 > r1 && b1 > g1, `sube ${paletas[i].jade}`);
    assert.ok(r2 > b2, `baja ${paletas[i].cinnabar}`);
  });
});

test("va en la copia y a tus otros ordenadores, solo si es sí o no", () => {
  assert.equal(limpiarCopia({ daltonico: true }).daltonico, true);
  assert.equal("daltonico" in limpiarCopia({ daltonico: "si" }), false);
  assert.equal(limpiarSync({ daltonico: true }).daltonico, true);
  for (const idioma of ["es", "en"]) for (const clave of ["menu.daltonico", "daltonico.si", "daltonico.no"]) assert.ok(TEXTOS[idioma][clave]);
});
