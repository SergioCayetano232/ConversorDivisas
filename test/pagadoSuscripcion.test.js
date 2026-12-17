const { test } = require("node:test");
const assert = require("node:assert");
const { crearSuscripcion, pagadoSuscripcion } = require("../logica.js");

const sus = (cambios) => crearSuscripcion({ id: "s", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-31", tasa: 0.92, ...cambios });

test("cuenta los cobros de cada mes desde el alta, el día 31 en los meses cortos también", () => {
  // 31 ene, 28 feb, 31 mar, 30 abr: el 31 may aún no ha llegado
  const p = pagadoSuscripcion(sus({}), "2026-05-20");
  assert.equal(p.n, 4);
  assert.equal(p.importe, 61.96);
  assert.equal(p.divisa, "USD");
  assert.equal(p.desde, "2026-01-31");
});

test("el cobro de hoy aún no cuenta, el de ayer sí", () => {
  assert.equal(pagadoSuscripcion(sus({}), "2026-02-28").n, 1);
  assert.equal(pagadoSuscripcion(sus({}), "2026-03-01").n, 2);
});

test("las de al año, una vez al año", () => {
  const p = pagadoSuscripcion(sus({ periodo: "anio", importe: 119.88, alta: "2023-03-12" }), "2026-12-17");
  assert.equal(p.n, 4);
  assert.equal(p.importe, 479.52);
});

test("la prueba gratis no se paga: cuenta desde que acaba", () => {
  const s = sus({ alta: "2026-03-01", prueba: "2026-03-31" });
  assert.equal(pagadoSuscripcion(s, "2026-03-20"), null);
  const p = pagadoSuscripcion(s, "2026-05-10");
  assert.equal(p.n, 2);
  assert.equal(p.desde, "2026-03-31");
});

test("recién dada de alta o en pausa no hay nada que decir", () => {
  assert.equal(pagadoSuscripcion(sus({}), "2026-01-31"), null);
  assert.equal(pagadoSuscripcion(sus({ pausada: true }), "2026-05-20"), null);
  assert.equal(pagadoSuscripcion(null), null);
});
