const { test } = require("node:test");
const assert = require("node:assert");
const { sumarDiasIso, mesVecino, rejillaMes, mesConDias, moverDiaIso } = require("../logica.js");

test("seis semanas, empezando en lunes", () => {
  // Diciembre de 2026 empieza en martes: el lunes de delante es el 30 de noviembre.
  const dias = rejillaMes(2026, 12, { hoyIso: "2026-12-11" });
  assert.equal(dias.length, 42);
  assert.equal(dias[0].iso, "2026-11-30");
  assert.equal(dias[0].fuera, true);
  assert.equal(dias[1].iso, "2026-12-01");
  assert.equal(dias[1].fuera, false);
  assert.equal(dias[41].iso, "2027-01-10");
  assert.equal(dias.find((d) => d.hoy).iso, "2026-12-11");
});

test("un mes que empieza en lunes no lleva días del anterior", () => {
  assert.equal(rejillaMes(2027, 2)[0].iso, "2027-02-01");
});

test("lo de fuera de min y max sale apagado", () => {
  const dias = rejillaMes(2026, 12, { min: "2026-12-05", max: "2026-12-20" });
  const apagado = (iso) => dias.find((d) => d.iso === iso).apagado;
  assert.equal(apagado("2026-12-04"), true);
  assert.equal(apagado("2026-12-05"), false);
  assert.equal(apagado("2026-12-20"), false);
  assert.equal(apagado("2026-12-21"), true);
});

test("el rango del viaje, con su principio y su final", () => {
  const dias = rejillaMes(2026, 12, { desde: "2026-12-03", hasta: "2026-12-06", elegido: "2026-12-03" });
  const marcados = dias.filter((d) => d.enRango).map((d) => d.dia);
  assert.deepEqual(marcados, [3, 4, 5, 6]);
  assert.ok(dias.find((d) => d.dia === 3 && !d.fuera).inicio);
  assert.ok(dias.find((d) => d.dia === 6 && !d.fuera).fin);
  assert.equal(dias.filter((d) => d.elegido).length, 1);
});

test("un rango al revés no se pinta", () => {
  const dias = rejillaMes(2026, 12, { desde: "2026-12-10", hasta: "2026-12-03" });
  assert.equal(dias.some((d) => d.enRango), false);
});

test("el cambio de hora no se come ningún día", () => {
  assert.equal(sumarDiasIso("2026-03-28", 1), "2026-03-29");
  assert.equal(sumarDiasIso("2026-03-29", 1), "2026-03-30");
  assert.equal(sumarDiasIso("2026-10-25", 1), "2026-10-26");
  assert.equal(sumarDiasIso("2026-01-01", -1), "2025-12-31");
});

test("pasar de mes cruza el año", () => {
  assert.deepEqual(mesVecino(2026, 12, 1), { anio: 2027, mes: 1 });
  assert.deepEqual(mesVecino(2026, 1, -1), { anio: 2025, mes: 12 });
});

test("un mes entero fuera de los límites no tiene días", () => {
  assert.equal(mesConDias(2026, 11, "2026-12-11"), false);
  assert.equal(mesConDias(2026, 12, "2026-12-31"), true);
  assert.equal(mesConDias(2027, 1, "", "2026-12-31"), false);
  assert.equal(mesConDias(2026, 2), true);
});

test("con las flechas se para en el borde", () => {
  assert.equal(moverDiaIso("2026-12-11", 7), "2026-12-18");
  assert.equal(moverDiaIso("2026-12-11", -7, "2026-12-08"), "2026-12-08");
  assert.equal(moverDiaIso("2026-12-11", 1, "", "2026-12-11"), "2026-12-11");
});
