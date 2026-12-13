const { test } = require("node:test");
const assert = require("node:assert");
const { cuadritosTasa, textoCuadrito } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// El 2 de marzo de 2026 es lunes.
const dia = (fecha, valor) => ({ fecha, valor });
const semana = [dia("2026-03-04", 1), dia("2026-03-05", 1.01), dia("2026-03-06", 1.005), dia("2026-03-09", 1.005), dia("2026-03-10", 1.03)];

test("una columna por semana, de lunes a viernes", () => {
  const r = cuadritosTasa(semana);
  assert.equal(r.filas, 5);
  assert.deepEqual(r.semanas.map((s) => s.map((d) => d?.sentido ?? null)), [
    [null, null, "igual", "sube", "baja"],
    ["igual", "sube", null, null, null],
  ]);
  // El lunes va contra el viernes, que es la tasa anterior.
  assert.equal(r.semanas[1][0].cambio, 0);
  assert.equal(r.semanas[1][1].i, 4);
});

test("la cuenta, el que más y los tonos", () => {
  const r = cuadritosTasa(semana);
  assert.deepEqual([r.suben, r.bajan], [2, 1]);
  assert.equal(r.mayor.fecha, "2026-03-10");
  assert.deepEqual([r.semanas[0][2].nivel, r.semanas[0][4].nivel, r.semanas[1][1].nivel], [0, 2, 3]);
});

test("con fines de semana, siete filas", () => {
  const r = cuadritosTasa([...semana, dia("2026-03-14", 1.04)]);
  assert.equal(r.filas, 7);
  assert.equal(r.semanas[1][5].sentido, "sube");
});

test("los meses, en la semana de su día 1", () => {
  const r = cuadritosTasa([dia("2026-03-04", 1), dia("2026-03-31", 1.1), dia("2026-06-01", 1.2)]);
  assert.deepEqual(r.meses, [{ semana: 4, mes: "2026-04" }, { semana: 8, mes: "2026-05" }, { semana: 13, mes: "2026-06" }]);
});

test("si no se mueve o no hay, nada", () => {
  assert.equal(cuadritosTasa([dia("2026-03-04", 3.67), dia("2026-03-05", 3.67)]), null);
  assert.equal(cuadritosTasa([]), null);
  assert.equal(cuadritosTasa(null), null);
});

test("el texto, con la flecha y sin signo", () => {
  ponerIdioma("es");
  assert.equal(textoCuadrito({ cambio: -0.0042, sentido: "baja" }).replace(/\s/g, " "), "▼ 0,42 %");
  assert.equal(textoCuadrito({ cambio: null, sentido: "igual" }), "");
});
