const { test } = require("node:test");
const assert = require("node:assert");
const { EMERGENCIAS, leerEmergencias, textoEmergencias, leerTarjetaRobada, pasosTarjetaRobada, esEmbajada, pasosEmbajada, CURRENCIES } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende emergencias, emergency y sos, con divisa o sin ella", () => {
  assert.deepEqual(leerEmergencias("emergencias"), { code: null });
  assert.deepEqual(leerEmergencias(" Emergencia jpy "), { code: "JPY" });
  assert.deepEqual(leerEmergencias("emergency usd"), { code: "USD" });
  assert.deepEqual(leerEmergencias("SOS thb"), { code: "THB" });
  assert.equal(leerEmergencias("emergencias xyz"), null);
  assert.equal(leerEmergencias("sos japón"), null);
  assert.equal(leerEmergencias("20 usd"), null);
  assert.equal(leerEmergencias(""), null);
});

test("están las 55 divisas", () => {
  assert.deepEqual(Object.keys(EMERGENCIAS).sort(), CURRENCIES.map((c) => c.code).sort());
});

test("Colombia, el 123 para todo", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("COP"), "🇨🇴 🚨 123 para todo");
});

test("Vietnam, por separado", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("VND"), "🇻🇳 🚨 113 policía · 115 ambulancia · 114 bomberos");
});

test("un número para todo", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("EUR"), "🇪🇺 🚨 112 para todo");
  assert.equal(textoEmergencias("USD"), "🇺🇸 🚨 911 para todo");
});

test("Japón, por separado", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("JPY"), "🇯🇵 🚨 110 policía · 119 ambulancia y bomberos");
});

test("Australia, con el 112 desde el móvil", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("AUD"), "🇦🇺 🚨 000 para todo · 112 desde el móvil");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoEmergencias("CNY"), "🇨🇳 🚨 110 police · 120 ambulance · 119 fire");
  ponerIdioma("es");
});

test("divisa que no conozco, nada", () => {
  assert.equal(textoEmergencias("XYZ"), "");
});

test("tarjeta robada: como lo escribas, y las filas de la lista también", () => {
  for (const t of ["tarjeta robada", "Tarjeta perdida", "robo de la tarjeta", "pérdida de tarjeta", "stolen card", "lost card"]) {
    assert.deepEqual(leerTarjetaRobada(t), { code: null }, t);
  }
  assert.deepEqual(leerTarjetaRobada("tarjeta robada jpy"), { code: "JPY" });
  assert.deepEqual(leerTarjetaRobada("tarjeta robada USD 3"), { code: "USD" });
  for (const t of ["tarjeta", "tarjeta robada xyz", "20 tarjeta", "", undefined]) assert.equal(leerTarjetaRobada(t), null, String(t));
});

test("tarjeta robada: primero bloquearla, y en Estados Unidos los números de allí", () => {
  ponerIdioma("es");
  const pasos = pasosTarjetaRobada("JPY");
  assert.equal(pasos.length, 4);
  assert.match(pasos[0], /bloquéala/);
  assert.match(pasos[1], /\+1 303 967 1096.*\+1 636 722 7111.*cobro revertido/);
  assert.match(pasosTarjetaRobada("USD")[1], /1 800 847 2911.*gratis/);
  ponerIdioma("en");
  assert.match(pasosTarjetaRobada("JPY")[0], /block it/);
  ponerIdioma("es");
});

test("embajada: también con el pasaporte perdido, y la denuncia lo primero", () => {
  for (const t of ["embajada", "Consulado", "pasaporte perdido", "pasaporte robado", "stolen passport", "embassy 3"]) assert.ok(esEmbajada(t), t);
  for (const t of ["pasaporte", "tarjeta robada", "embajada de francia", "", undefined]) assert.ok(!esEmbajada(t), String(t));
  ponerIdioma("es");
  assert.equal(pasosEmbajada().length, 4);
  assert.match(pasosEmbajada()[0], /denuncia/);
  assert.match(pasosEmbajada()[1], /salvoconducto/);
  ponerIdioma("en");
  assert.match(pasosEmbajada()[0], /police/);
  ponerIdioma("es");
});
