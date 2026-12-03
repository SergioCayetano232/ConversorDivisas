const { test } = require("node:test");
const assert = require("node:assert");
const { RANGOS, RANGO_POR_DEFECTO, leerRango, siguienteRango, marcasDeAnio, textoMomento } = require("../logica.js");

test("hay periodo de un año", () => {
  assert.ok(RANGOS.includes(365));
});

test("van de menos a más, como los botones", () => {
  assert.deepEqual(RANGOS, [...RANGOS].sort((a, b) => a - b));
});

test("el periodo guardado se respeta", () => {
  for (const r of RANGOS) assert.equal(leerRango(r), r);
});

test("sin nada guardado, o algo raro, el de por defecto", () => {
  assert.ok(RANGOS.includes(RANGO_POR_DEFECTO));
  for (const malo of [undefined, null, 0, 14, "30", 366]) {
    assert.equal(leerRango(malo), RANGO_POR_DEFECTO, String(malo));
  }
});

test("hay periodo de cinco años", () => {
  assert.ok(RANGOS.includes(1825));
  assert.equal(leerRango(1825), 1825);
});

test("la M va pasando de periodo y de los cinco años vuelve a la semana", () => {
  assert.equal(siguienteRango(7), 30);
  assert.equal(siguienteRango(30), 90);
  assert.equal(siguienteRango(90), 365);
  assert.equal(siguienteRango(365), 1825);
  assert.equal(siguienteRango(1825), 7);
});

test("con cinco años el veredicto dice 'los últimos 5 años'", () => {
  const t = textoMomento({ veredicto: "bueno", diferencia: 0.02, posicion: 0.9 }, 1825, "EUR", "USD");
  assert.match(t.explicacion, /de los últimos 5 años\./);
});

const serie = (fechas) => fechas.map((fecha) => ({ fecha, valor: 1 }));

test("marcas de año: una en el primer día publicado de cada año", () => {
  const m = marcasDeAnio(serie(["2023-12-28", "2024-01-02", "2024-06-01", "2025-01-02", "2025-12-31"]));
  assert.deepEqual(m.map((x) => x.anio), [2024, 2025]);
  // Cinco puntos de 1,5 a 98,5: el segundo cae en 25,75 y el cuarto en 74,25.
  assert.ok(Math.abs(m[0].x - 25.75) < 1e-9);
  assert.ok(Math.abs(m[1].x - 74.25) < 1e-9);
});

test("marcas de año: con un año o menos, ninguna", () => {
  assert.deepEqual(marcasDeAnio(serie(["2025-12-01", "2026-01-02", "2026-11-30"])), []);
  assert.deepEqual(marcasDeAnio(serie(["2026-01-02"])), []);
  assert.deepEqual(marcasDeAnio([]), []);
});

test("con un periodo raro, el siguiente al de por defecto", () => {
  assert.equal(siguienteRango(14), siguienteRango(RANGO_POR_DEFECTO));
});
