const { test } = require("node:test");
const assert = require("node:assert");
const { COORDENADAS, solDelDia, leerSol, textoSol, CURRENCIES } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// La hora en esa zona, en minutos desde medianoche, para comparar con las tablas.
const enZona = (ms, zona) => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: zona, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms).split(":").map(Number);
  return h * 60 + m;
};
const cerca = (real, esperado, nombre) => assert.ok(Math.abs(real - esperado) <= 3, `${nombre}: ${real} vs ${esperado}`);

test("cuadra con las tablas a un par de minutos", () => {
  const tokio = solDelDia(...COORDENADAS.JPY, "2026-12-10");
  cerca(enZona(tokio.sale, "Asia/Tokyo"), 6 * 60 + 38, "Tokio sale");
  cerca(enZona(tokio.pone, "Asia/Tokyo"), 16 * 60 + 28, "Tokio se pone");
  const reikiavik = solDelDia(...COORDENADAS.ISK, "2026-12-21");
  cerca(enZona(reikiavik.sale, "Atlantic/Reykjavik"), 11 * 60 + 22, "Reikiavik sale");
  cerca(enZona(reikiavik.pone, "Atlantic/Reykjavik"), 15 * 60 + 30, "Reikiavik se pone");
  const sidney = solDelDia(...COORDENADAS.AUD, "2026-12-10");
  cerca(enZona(sidney.sale, "Australia/Sydney"), 5 * 60 + 38, "Sídney sale");
});

test("cerca del polo puede no salir o no ponerse", () => {
  assert.deepEqual(solDelDia(78, 15, "2026-12-21"), { noche: true });
  assert.deepEqual(solDelDia(78, 15, "2026-06-21"), { dia: true });
});

test("están las 55 divisas", () => {
  assert.deepEqual(Object.keys(COORDENADAS).sort(), CURRENCIES.map((c) => c.code).sort());
});

test("entiende sol, amanecer, atardecer y sunset, con divisa o sin ella", () => {
  assert.deepEqual(leerSol("sol"), { code: null });
  assert.deepEqual(leerSol(" Amanecer jpy"), { code: "JPY" });
  assert.deepEqual(leerSol("sunset thb"), { code: "THB" });
  assert.equal(leerSol("sol xyz"), null);
  assert.equal(leerSol("2 sol"), null);
});

test("la línea: la ciudad, las dos horas de allí y la luz que hay", () => {
  ponerIdioma("es");
  const linea = textoSol("JPY", new Date(Date.UTC(2026, 11, 10, 3)));
  assert.match(linea, /^🇯🇵 Tokio · 🌅 6:3\d · 🌇 16:2\d · 9 h \d+ min de luz$/);
  assert.equal(textoSol("XYZ"), "");
  ponerIdioma("en");
  assert.match(textoSol("ISK", new Date(Date.UTC(2026, 11, 21, 12))), /^🇮🇸 Reykjavik · 🌅 11:2\d\s?AM · 🌇 3:\d\d\s?PM · 4 h \d+ min of daylight$/);
  ponerIdioma("es");
});
