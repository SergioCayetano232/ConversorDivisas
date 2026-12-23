const { test } = require("node:test");
const assert = require("node:assert");
const {
  leerCaducidad, sumarMesesIso, pasaporteHasta, cosaPasaporte, antesDeSalir, progresoMaleta, resumenMaletaBarra, limpiarCopia, CLAVES_COPIA, CLAVES_SYNC,
} = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee la fecha como la escribes", () => {
  assert.equal(leerCaducidad("12/03/2029"), "2029-03-12");
  assert.equal(leerCaducidad("12-3-29"), "2029-03-12");
  assert.equal(leerCaducidad("1.2.2030"), "2030-02-01");
  assert.equal(leerCaducidad(" 2029-03-12 "), "2029-03-12");
  // Con solo el mes, el día 1, que es lo prudente.
  assert.equal(leerCaducidad("03/2029"), "2029-03-01");
  for (const mal of ["", "31/02/2029", "13/2029", "hola", "12/03", "12/03/1999"]) assert.equal(leerCaducidad(mal), null, mal);
});

test("los meses se suman sin pasarse de mes", () => {
  assert.equal(sumarMesesIso("2026-08-31", 6), "2027-02-28");
  assert.equal(sumarMesesIso("2026-11-15", 3), "2027-02-15");
  assert.equal(sumarMesesIso("2026-11-15", 0), "2026-11-15");
});

test("cada sitio pide lo suyo", () => {
  // Tailandia: seis meses desde que llegas.
  assert.deepEqual(pasaporteHasta("THB", "2027-03-01", "2027-03-15"), { dia: "2027-09-01", desdeDonde: "llegada", meses: 6 });
  // Nueva Zelanda: tres más después de irte.
  assert.equal(pasaporteHasta("NZD", "2027-03-01", "2027-03-15").dia, "2027-06-15");
  // Japón: que valga el viaje entero.
  assert.equal(pasaporteHasta("JPY", "2027-03-01", "2027-03-15").dia, "2027-03-15");
  // Sin vuelta, al menos el día que llegas.
  assert.equal(pasaporteHasta("JPY", "2027-03-01").dia, "2027-03-01");
  // Con el DNI basta, o sin fechas no sé.
  assert.equal(pasaporteHasta("PLN", "2027-03-01", "2027-03-15"), null);
  assert.equal(pasaporteHasta("THB", null, null), null);
});

test("sin fecha te pide mirarla; con ella, te dice si vale", () => {
  ponerIdioma("es");
  const fechas = { desde: "2027-03-01", hasta: "2027-03-15" };
  const sin = cosaPasaporte("THB", fechas);
  assert.equal(sin.texto, "Mira cuándo caduca el pasaporte: piden que valga 6 meses desde que llegas");
  assert.ok(!sin.hecha);
  const vale = cosaPasaporte("THB", { ...fechas, caduca: "2029-01-10" });
  assert.equal(vale.texto, "Pasaporte en regla: vale hasta el 10 ene 2029");
  assert.ok(vale.hecha);
  const caduca = cosaPasaporte("THB", { ...fechas, caduca: "2027-07-20" });
  assert.equal(caduca.texto, "Renueva el pasaporte: caduca el 20 jul 2027 y piden que valga 6 meses desde que llegas (hasta el 1 sept 2027)");
  assert.equal(caduca.pasaporte, "caduca");
  ponerIdioma("en");
  assert.match(cosaPasaporte("JPY", { ...fechas, caduca: "2027-03-10" }).texto, /^Renew your passport.*whole trip/);
  ponerIdioma("es");
});

test("va detrás del visado, y en casa o sin fechas no sale", () => {
  const pasaporte = { desde: "2027-03-01", hasta: "2027-03-15" };
  const claves = antesDeSalir("THB", "EUR", null, pasaporte).map((c) => c.clave);
  assert.deepEqual(claves.slice(0, 2), ["visado", "pasaporte"]);
  assert.ok(!antesDeSalir("THB", "EUR").some((c) => c.clave === "pasaporte"), "como antes, sin pasarle nada");
  assert.ok(!antesDeSalir("PLN", "EUR", null, pasaporte).some((c) => c.clave === "pasaporte"));
  assert.ok(!antesDeSalir("USD", "USD", null, pasaporte).some((c) => c.clave === "pasaporte"));
});

test("un pasaporte caducado no cuenta como hecho aunque lo marcaras", () => {
  const pasaporte = { desde: "2027-03-01", hasta: "2027-03-15", caduca: "2027-04-01" };
  const cosas = antesDeSalir("THB", "EUR", null, pasaporte);
  const { hechas } = progresoMaleta(cosas, ["pasaporte"]);
  assert.equal(hechas, 0);
  const bien = antesDeSalir("THB", "EUR", null, { ...pasaporte, caduca: "2030-01-01" });
  assert.equal(progresoMaleta(bien, []).hechas, 1);
});

test("cd maleta avisa del pasaporte", () => {
  ponerIdioma("es");
  const viaje = { nombre: "Tailandia", presupuesto: { importe: 900, to: "EUR", desde: "2027-01-10", hasta: "2027-01-20" }, gastos: [], tramos: [{ id: "t", nombre: "Bangkok", divisa: "THB", desde: "2027-01-10" }], listo: ["visado"] };
  const r = resumenMaletaBarra(viaje, null, "2027-01-05", new Date(2027, 0, 5, 12), "2027-03-01");
  assert.match(r.detalle[0], /^Renueva el pasaporte/);
});

test("va en la copia y a tus otros ordenadores", () => {
  assert.ok(CLAVES_COPIA.includes("pasaporteCaduca"));
  assert.ok(CLAVES_SYNC.includes("pasaporteCaduca"));
  assert.equal(limpiarCopia({ pasaporteCaduca: "2029-03-12" }).pasaporteCaduca, "2029-03-12");
  assert.equal(limpiarCopia({ pasaporteCaduca: "mañana" }).pasaporteCaduca, undefined);
});
