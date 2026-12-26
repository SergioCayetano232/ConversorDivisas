const { test } = require("node:test");
const assert = require("node:assert");
const { urlImpresion, leerImpresion, chuletaParaImprimir, filasEscritas, fondoChuleta } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lo que va en la URL se lee igual", () => {
  const url = urlImpresion({ from: "JPY", to: "EUR", rate: 0.00564, comision: 2, fecha: "2026-10-09" });
  assert.ok(url.startsWith("/paginas/imprimir.html?"));
  assert.deepEqual(leerImpresion(url.split("?")[1]), { from: "JPY", to: "EUR", rate: 0.00564, comision: 2, fecha: "2026-10-09", fondo: false });
});

test("sin fecha o sin comisión también vale", () => {
  const r = leerImpresion("?from=USD&to=EUR&rate=0.9");
  assert.equal(r.comision, 0);
  assert.equal(r.fecha, null);
});

test("con algo raro en la URL no se pinta nada", () => {
  assert.equal(leerImpresion("from=XXX&to=EUR&rate=1"), null);
  assert.equal(leerImpresion("from=EUR&to=EUR&rate=1"), null);
  assert.equal(leerImpresion("from=USD&to=EUR&rate=0"), null);
  assert.equal(leerImpresion("from=USD&to=EUR&rate=abc"), null);
  assert.equal(leerImpresion("from=USD&to=EUR&rate=0.9&comision=50").comision, 0, "una comisión imposible es cero");
  assert.equal(leerImpresion("from=USD&to=EUR&rate=0.9&fecha=ayer").fecha, null);
});

test("la ida lleva la comisión y la vuelta no, cada una con su escala", () => {
  const { ida, vuelta } = chuletaParaImprimir({ rate: 0.005, comision: 2 });
  assert.equal(ida[0].cantidad, 100, "los yenes empiezan en 100");
  assert.equal(ida[0].valor, 0.51);
  assert.equal(vuelta[0].cantidad, 1);
  assert.equal(vuelta[0].valor, 200);
  assert.equal(vuelta.length, ida.length);
});

test("el fondo del móvil va por la misma URL, con su marca", () => {
  const url = urlImpresion({ from: "JPY", to: "EUR", rate: 0.00564, fondo: true });
  assert.equal(leerImpresion(url.split("?")[1]).fondo, true);
  assert.equal(leerImpresion("from=USD&to=EUR&rate=0.9&fondo=si").fondo, false, "solo vale el 1");
});

test("las filas de miles van sin céntimos, y todas igual", () => {
  const filas = filasEscritas([{ cantidad: 1, valor: 177.3 }, { cantidad: 10, valor: 1773 }]);
  assert.deepEqual(filas.map((f) => f.der), ["177", "1.773"]);
  assert.deepEqual(filasEscritas([{ cantidad: 100, valor: 0.565 }]).map((f) => f.der), ["0,57"]);
});

test("el fondo trae la tabla, la vuelta de los billetes grandes, el truco y la nota", () => {
  ponerIdioma("es");
  const f = fondoChuleta({ from: "JPY", to: "EUR", rate: 0.00564, comision: 2, fecha: "2026-10-09" });
  assert.equal(f.ida.length, 6);
  assert.deepEqual(f.ida[0], { izq: "100", der: "0,58" }, "con la comisión");
  assert.deepEqual(f.vuelta.map((v) => v.izq), ["20", "50", "100"]);
  assert.equal(f.vuelta[0].der, "3.546", "lo que te dan, sin comisión ni céntimos");
  assert.ok(f.truco.length > 0);
  assert.match(f.nota, /con tu 2 %/);
  assert.match(f.nota, /BCE/);
  assert.equal(f.archivo, "chuleta-jpy-eur.png");
});

test("sin comisión ni fecha, la nota es corta; con algo raro, nada", () => {
  ponerIdioma("es");
  assert.equal(fondoChuleta({ from: "USD", to: "EUR", rate: 0.9 }).nota, "Lo que te cuesta");
  assert.equal(fondoChuleta({ from: "XXX", to: "EUR", rate: 0.9 }), null);
  assert.equal(fondoChuleta({ from: "USD", to: "EUR", rate: 0 }), null);
});

test("en inglés, el archivo y la nota también", () => {
  ponerIdioma("en");
  const f = fondoChuleta({ from: "USD", to: "GBP", rate: 0.79 });
  assert.equal(f.archivo, "cheat-sheet-usd-gbp.png");
  assert.equal(f.nota, "What it costs you");
  ponerIdioma("es");
});
