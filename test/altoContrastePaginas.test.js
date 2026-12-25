const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { contraste } = require("../logica.js");

// Las páginas cargan todas copia.css: sus paletas de alto contraste, tal cual.
const css = fs.readFileSync(path.join(__dirname, "..", "paginas", "copia.css"), "utf8");
const bloque = css.slice(css.indexOf("/* Alto contraste, como en el popup"));
const leer = (cuerpo) => Object.fromEntries([...cuerpo.matchAll(/--([a-z-]+): (#[0-9A-F]{6});/g)].map(([, nombre, color]) => [nombre, color]));
const paletas = [...bloque.matchAll(/:root \{([^}]*)\}/g)].map(([, cuerpo]) => leer(cuerpo));
const daltonicas = [...bloque.matchAll(/:root\[data-daltonico\] \{([^}]*)\}/g)].map(([, cuerpo]) => leer(cuerpo));

test("están las dos, la oscura y la clara, y sus versiones para daltónicos", () => {
  assert.equal(paletas.length, 2);
  assert.equal(daltonicas.length, 2);
  for (const p of paletas) assert.ok(p.fondo && p.texto && p.tenue && p.dorado && p.jade && p.cinabrio);
});

for (const [nombre, i] of [["oscuro", 0], ["claro", 1]]) {
  test(`en ${nombre}, todo el texto por encima de 7:1 sobre el fondo`, () => {
    const p = paletas[i];
    for (const color of ["texto", "tenue", "dorado", "jade", "cinabrio"]) {
      const c = contraste(p[color], p.fondo);
      assert.ok(c >= 7, `${color} ${p[color]} sobre ${p.fondo}: ${c.toFixed(2)}`);
    }
    for (const color of ["jade", "cinabrio"]) {
      const c = contraste(daltonicas[i][color], p.fondo);
      assert.ok(c >= 7, `daltónico ${color} ${daltonicas[i][color]}: ${c.toFixed(2)}`);
    }
  });
}

test("sin manchas ni grano detrás del texto", () => {
  assert.match(bloque, /@media \(prefers-contrast: more\), \(prefers-reduced-transparency: reduce\) \{\s*html::before,\s*html::after,\s*body::before/);
});
