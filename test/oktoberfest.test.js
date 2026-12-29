const { test } = require("node:test");
const assert = require("node:assert");
const { tocaOktoberfest, tocaVilanos, JARRA_TRAGOS, nivelJarra, BRINDIS_CHOCA_S, acercaJarras } = require("../logica.js");

test("el fin de semana que se abre el barril, y solo ese", () => {
  for (const d of ["2026-09-19", "2026-09-20", "2027-09-18", "2028-09-16", "2028-09-17"]) assert.equal(tocaOktoberfest(d, null), true, d);
  for (const d of ["2026-09-18", "2026-09-21", "2026-09-26", "2028-09-15", "2026-10-03", "hola"]) assert.equal(tocaOktoberfest(d, null), false, d);
  assert.equal(tocaOktoberfest("2026-09-19", "2026-09-19"), false);
  assert.equal(tocaVilanos("2026-09-19", null), true);
});

test("cada brindis baja la jarra, y vacía se vuelve a llenar", () => {
  assert.equal(nivelJarra(0), 1);
  assert.equal(nivelJarra(JARRA_TRAGOS), 0);
  assert.equal(nivelJarra(JARRA_TRAGOS + 1), 1);
  assert.ok(nivelJarra(2) < nivelJarra(1));
});

test("chocan una vez y acaban donde estaban", () => {
  assert.equal(acercaJarras(0), 0);
  assert.equal(acercaJarras(BRINDIS_CHOCA_S), 1);
  assert.equal(acercaJarras(2), 0);
  assert.equal(acercaJarras(-1), 0);
});
