const { test } = require("node:test");
const assert = require("node:assert");
const { crearSuscripcion, pausarAcabadas, tocaCobrar, avisadosCobros, mensajeCobros, cuentaSuscripciones, limpiarCopia } = require("../logica.js");

// Una eSIM de Airalo que se cobra el 20 de cada mes, para un viaje que vuelve el 8 de enero.
const esim = (cambios) => ({ id: "e", nombre: "Airalo", importe: 9, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-12-20", tasa: 0.9, hasta: "2027-01-08", ...cambios });
const a = (iso, hora = 10) => new Date(`${iso}T${String(hora).padStart(2, "0")}:00`);
const tasas = { EUR: { USD: 0.9 } };

test("guarda hasta cuándo, si es una fecha de después del alta", () => {
  assert.equal(crearSuscripcion(esim({})).hasta, "2027-01-08");
  assert.equal(crearSuscripcion(esim({ hasta: "2026-12-01" })).hasta, undefined);
  assert.equal(crearSuscripcion(esim({ hasta: "mañana" })).hasta, undefined);
  assert.equal(crearSuscripcion(esim({ hasta: undefined })).hasta, undefined, "las de siempre no lo llevan");
});

test("la víspera de volver avisa para cancelarla, a partir de las nueve", () => {
  assert.equal(tocaCobrar([esim({})], [], a("2027-01-06")), null);
  assert.equal(tocaCobrar([esim({})], [], a("2027-01-07", 8)), null);
  const [r] = tocaCobrar([esim({})], [], a("2027-01-07"));
  assert.deepEqual([r.id, r.fin, r.clave], ["e", true, "e:2027-01-08:fin"]);
});

test("si la víspera no abriste Chrome, el mismo día; y una vez", () => {
  assert.equal(tocaCobrar([esim({})], [], a("2027-01-08"))[0].fin, true);
  const r = tocaCobrar([esim({})], [], a("2027-01-07"));
  const avisados = avisadosCobros([], [esim({})], r, "2027-01-07");
  assert.equal(tocaCobrar([esim({})], avisados, a("2027-01-08")), null);
});

test("el mensaje dice qué cancelar y lo que te cobra si no", () => {
  const r = tocaCobrar([esim({})], [], a("2027-01-07"));
  const m = mensajeCobros(r, tasas, "2027-01-07");
  assert.match(m.titulo, /mañana.*Airalo/i);
  assert.match(m.cuerpo, /20 de enero/);
  assert.match(m.cuerpo, /9,00 USD ≈ 8,10 EUR/);
  const hoy = mensajeCobros(tocaCobrar([esim({})], [], a("2027-01-08")), tasas, "2027-01-08");
  assert.match(hoy.titulo, /hoy/i);
  const dos = mensajeCobros(tocaCobrar([esim({}), esim({ id: "s", nombre: "Seguro" })], [], a("2027-01-07")), tasas, "2027-01-07");
  assert.match(dos.titulo, /Airalo, Seguro/);
});

test("pasada la vuelta se pausa sola y deja de ser del viaje", () => {
  const antes = pausarAcabadas([esim({})], "2027-01-08");
  assert.deepEqual(antes.pausadas, []);
  assert.equal(antes.lista[0].pausada, undefined);
  const despues = pausarAcabadas([esim({}), { ...esim({ id: "n", nombre: "Netflix" }), hasta: undefined }], "2027-01-09");
  assert.deepEqual(despues.pausadas, ["Airalo"]);
  assert.deepEqual([despues.lista[0].pausada, despues.lista[0].hasta], [true, undefined]);
  assert.equal(despues.lista[1].pausada, undefined, "las de siempre no se tocan");
  assert.equal(cuentaSuscripciones(despues.lista, { EUR: { USD: 0.9 } }, "EUR")?.alMes ?? null, cuentaSuscripciones([despues.lista[1]], { EUR: { USD: 0.9 } }, "EUR")?.alMes ?? null);
});

test("una ya pausada a mano solo pierde el día", () => {
  const r = pausarAcabadas([esim({ pausada: true })], "2027-02-01");
  assert.deepEqual(r.pausadas, []);
  assert.deepEqual([r.lista[0].pausada, r.lista[0].hasta], [true, undefined]);
});

test("va en la copia de seguridad", () => {
  assert.equal(limpiarCopia({ suscripciones: [esim({})] }).suscripciones[0].hasta, "2027-01-08");
});
