const { test } = require("node:test");
const assert = require("node:assert");
const { vacacionesDelViaje, festivosDeCasa } = require("../logica.js");

const pres = (desde, hasta) => ({ importe: 1000, to: "EUR", desde, hasta });
const es = { casa: "EUR", idiomas: ["es-ES", "es"] };

test("una semana de lunes a domingo: cinco días de vacaciones", () => {
  const v = vacacionesDelViaje(pres("2027-03-01", "2027-03-07"), [], es);
  assert.deepEqual([v.dias, v.laborables, v.finde, v.festivos.length], [7, 5, 2, 0]);
});

test("el puente de diciembre en España: la Constitución y la Inmaculada no se piden", () => {
  // Del sábado 4 al domingo 12 de diciembre de 2027: el 6 (lunes) y el 8 (miércoles) son festivos
  const v = vacacionesDelViaje(pres("2027-12-04", "2027-12-12"), [], es);
  assert.equal(v.laborables, 3);
  assert.equal(v.finde, 4);
  assert.deepEqual(v.festivos.map((f) => [f.fecha, f.clave]), [["2027-12-06", "constitucion"], ["2027-12-08", "inmaculada"]]);
});

test("con el euro fuera de España, solo los de toda la zona", () => {
  const v = vacacionesDelViaje(pres("2027-12-04", "2027-12-12"), [], { casa: "EUR", idiomas: ["de-DE"] });
  assert.equal(v.laborables, 5);
  assert.ok(festivosDeCasa("EUR", ["es-ES"], [2027]).has("2027-03-26"), "Viernes Santo de 2027");
});

test("el viaje que cruza el año coge los festivos de los dos", () => {
  // Del lunes 27 dic 2027 al viernes 7 ene 2028: el 1 cae en sábado y Reyes en jueves
  const v = vacacionesDelViaje(pres("2027-12-27", "2028-01-07"), [], es);
  assert.deepEqual(v.festivos.map((f) => f.fecha), ["2028-01-06"]);
  assert.equal(v.laborables, 9);
});

test("un finde no gasta vacaciones", () => {
  assert.equal(vacacionesDelViaje(pres("2027-03-06", "2027-03-07"), [], es).laborables, 0);
});

test("sin los festivos de tu país, solo quito los findes", () => {
  const v = vacacionesDelViaje(pres("2027-03-01", "2027-03-07"), [], { casa: "XXX" });
  assert.equal(v.conFestivos, false);
  assert.equal(v.laborables, 5);
});

test("sin fecha de vuelta, o con un viaje imposible, nada", () => {
  assert.equal(vacacionesDelViaje(null, [], es), null);
  assert.equal(vacacionesDelViaje({ importe: 1, to: "EUR" }, [], es), null);
  assert.equal(vacacionesDelViaje(pres("2020-01-01", "2027-01-01"), [], es), null);
});
