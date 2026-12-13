const { test } = require("node:test");
const assert = require("node:assert");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");

const raiz = join(__dirname, "..");
const leer = (ruta) => readFileSync(join(raiz, ruta), "utf8");
const logica = readdirSync(join(raiz, "logica")).map((f) => `logica/${f}`);

function repetidos(nombres) {
  return [...new Set(nombres.filter((n, i) => nombres.indexOf(n) !== i))];
}

// Son scripts sueltos que comparten ámbito: la segunda función con el mismo
// nombre pisa a la primera sin decir nada. Así se perdieron las horas de trabajo.
function deArriba(rutas) {
  return rutas.flatMap((r) => [...leer(r).matchAll(/^(?:async )?(?:function|const|let) ([A-Za-z0-9_]+)/gm)].map((m) => m[1]));
}

test("en el popup no hay dos cosas con el mismo nombre", () => {
  assert.deepEqual(repetidos(deArriba(["comun/textos.js", ...logica, "popup/popup.js"])), []);
});

test("ni en el service worker", () => {
  assert.deepEqual(repetidos(deArriba(["comun/textos.js", "comun/tema.js", ...logica, "background.js"])), []);
});

test("ni dos nodos con la misma clave en el", () => {
  const trozo = leer("popup/popup.js").match(/^const el = \{[\s\S]*?^\};/m)[0];
  assert.deepEqual(repetidos([...trozo.matchAll(/^ {2}([A-Za-z0-9_]+):/gm)].map((m) => m[1])), []);
});
