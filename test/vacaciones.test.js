const { test } = require("node:test");
const assert = require("node:assert");
const { vacacionesDelViaje, festivosDeCasa, leerVacacionesAnio, vacacionesDelAnio, limpiarCopia, CLAVES_COPIA, CLAVES_SYNC } = require("../logica.js");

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

const viaje = (id, desde, hasta, nombre = id) => ({ id, nombre, gastos: [], presupuesto: desde || hasta ? pres(desde, hasta) : null });

test("los días al año: solo enteros con sentido", () => {
  assert.deepEqual([23, 0, -3, 22.5, 400, "23", null].map(leerVacacionesAnio), [23, null, null, null, null, null, null]);
});

test("sin días puestos no hay cuenta", () => {
  assert.equal(vacacionesDelAnio([viaje("a", "2027-03-01", "2027-03-07")], null, 2027, es), null);
});

test("lo pasado gastado, lo que viene planeado y lo que queda", () => {
  const lista = [viaje("a", "2027-03-01", "2027-03-07"), viaje("b", "2027-07-05", "2027-07-09", "Japón")];
  const v = vacacionesDelAnio(lista, 23, 2027, { ...es, hoyIso: "2027-05-01" });
  assert.deepEqual([v.usados, v.planeados, v.queda], [5, 5, 13]);
  assert.deepEqual(v.planes, [{ id: "b", nombre: "Japón", dias: 5 }]);
});

test("en medio del viaje, lo de hasta hoy gastado y el resto planeado", () => {
  const v = vacacionesDelAnio([viaje("a", "2027-03-01", "2027-03-07")], 23, 2027, { ...es, hoyIso: "2027-03-03" });
  assert.deepEqual([v.usados, v.planeados], [3, 2]);
});

test("dos viajes que se pisan cuentan los días una vez", () => {
  const lista = [viaje("a", "2027-03-01", "2027-03-05"), viaje("b", "2027-03-04", "2027-03-10")];
  const v = vacacionesDelAnio(lista, 23, 2027, { ...es, hoyIso: "2027-12-31" });
  assert.equal(v.usados, 8);
});

test("el viaje de Nochevieja reparte sus días entre los dos años", () => {
  const lista = [viaje("a", "2027-12-27", "2028-01-07")];
  const antes = vacacionesDelAnio(lista, 23, 2027, { ...es, hoyIso: "2027-12-01" });
  const despues = vacacionesDelAnio(lista, 23, 2028, { ...es, hoyIso: "2027-12-01" });
  // 2027: del 27 al 31 de diciembre; 2028: del 3 al 7, que el 1 es sábado y el 6, Reyes.
  assert.deepEqual([antes.planeados, despues.planeados], [5, 4]);
});

test("los festivos de casa no gastan vacaciones", () => {
  const v = vacacionesDelAnio([viaje("a", "2027-12-06", "2027-12-10")], 23, 2027, { ...es, hoyIso: "2027-12-31" });
  assert.equal(v.usados, 3);
});

test("si los viajes que vienen no caben, queda en negativo", () => {
  const v = vacacionesDelAnio([viaje("a", "2027-06-01", "2027-06-30")], 10, 2027, { ...es, hoyIso: "2027-01-10" });
  assert.equal(v.queda, -12);
});

test("los viajes sin vuelta no cuentan", () => {
  const lista = [viaje("a"), { id: "b", gastos: [], presupuesto: { importe: 100, to: "EUR" } }];
  const v = vacacionesDelAnio(lista, 23, 2027, es);
  assert.deepEqual([v.usados, v.planeados, v.queda], [0, 0, 23]);
});

test("los días al año van en la copia y a tus otros ordenadores", () => {
  assert.ok(CLAVES_COPIA.includes("vacacionesAnio") && CLAVES_SYNC.includes("vacacionesAnio"));
  assert.equal(limpiarCopia({ vacacionesAnio: 23 }).vacacionesAnio, 23);
  assert.equal(limpiarCopia({ vacacionesAnio: "muchos" }).vacacionesAnio, undefined);
});
