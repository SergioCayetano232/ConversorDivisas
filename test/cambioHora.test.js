const { test } = require("node:test");
const assert = require("node:assert");
const { leerCambioHora, cambiosDeHora, cambioEnViaje, textoCambioHora, antesDeSalir } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const navidad = new Date("2026-12-23T12:00:00Z");
const madrid = "Europe/Madrid";

test("entiende cómo se pide", () => {
  for (const t of ["cambio de hora", "Cambio horario", "horario de verano", "cambios de hora usd", "dst", "daylight saving time", "clocks change gbp"]) {
    assert.ok(leerCambioHora(t), t);
  }
  assert.deepEqual(leerCambioHora("cambio de hora jpy"), { code: "JPY" });
  assert.deepEqual(leerCambioHora("cambio de hora"), { code: null });
  assert.equal(leerCambioHora("cambio de hora xyz"), null);
  assert.equal(leerCambioHora("cambio"), null);
  assert.equal(leerCambioHora("horario"), null, "ese es el de las comidas");
});

test("encuentra los cambios al minuto", () => {
  const [marzo, octubre] = cambiosDeHora(madrid, navidad, Date.parse("2027-12-01"));
  // El último domingo de marzo, a las 2:00 de allí (la 1:00 UTC).
  assert.equal(new Date(marzo.cuando).toISOString(), "2027-03-28T01:00:00.000Z");
  assert.deepEqual([marzo.antes, marzo.despues], [60, 120]);
  assert.equal(new Date(octubre.cuando).toISOString(), "2027-10-31T01:00:00.000Z");
  assert.deepEqual(cambiosDeHora("Asia/Tokyo", navidad, Date.parse("2027-12-01")), []);
});

test("allí y en casa, cada uno con su día", () => {
  ponerIdioma("es");
  assert.equal(textoCambioHora("USD", { ahora: navidad, casa: madrid }),
    "🇺🇸 🕐 Nueva York: adelantan 1 h el dom 14 mar, a las 2:00 · en casa adelantáis 1 h el dom 28 mar");
  assert.match(textoCambioHora("JPY", { ahora: navidad, casa: madrid }), /^🇯🇵 🕐 Tokio: no cambian la hora · en casa adelantáis/);
  // En el hemisferio sur, al revés.
  assert.match(textoCambioHora("AUD", { ahora: navidad, casa: madrid }), /Sídney: atrasan 1 h el dom 4 abr, a las 3:00/);
  // En casa misma no hay "en casa".
  assert.equal(textoCambioHora("EUR", { ahora: navidad, casa: "Europe/Paris" }), "🇪🇺 🕐 París: adelantan 1 h el dom 28 mar, a las 2:00");
  ponerIdioma("en");
  assert.match(textoCambioHora("USD", { ahora: navidad, casa: madrid }), /New York: clocks go forward 1 h on Sun Mar 14, at 2:00 AM · at home they go forward/);
  ponerIdioma("es");
});

test("avisa si te pilla en el viaje y la diferencia cambia", () => {
  ponerIdioma("es");
  const nuevaYork = cambioEnViaje("USD", { desde: "2027-03-10", hasta: "2027-03-20" }, { ahora: navidad, casa: madrid });
  assert.deepEqual([nuevaYork.antes, nuevaYork.despues], [-360, -300]);
  assert.match(textoCambioHora("USD", { ahora: navidad, casa: madrid, viaje: { desde: "2027-03-10", hasta: "2027-03-20" } }),
    /⚠️ Te pilla en el viaje: el dom 14 mar la diferencia pasa de −6 h a −5 h$/);
  // A Tokio cambia la tuya, y también se nota.
  assert.equal(cambioEnViaje("JPY", { desde: "2027-03-25", hasta: "2027-04-02" }, { ahora: navidad, casa: madrid }).despues, 420);
  // Londres y Madrid cambian a la vez: la diferencia no se mueve.
  assert.equal(cambioEnViaje("GBP", { desde: "2027-03-25", hasta: "2027-04-02" }, { ahora: navidad, casa: madrid }), null);
  // Fuera de las fechas, nada.
  assert.equal(cambioEnViaje("USD", { desde: "2027-05-01", hasta: "2027-05-10" }, { ahora: navidad, casa: madrid }), null);
  assert.equal(cambioEnViaje("USD", null, { ahora: navidad, casa: madrid }), null);
});

test("y en la maleta, para revisar las alarmas", () => {
  ponerIdioma("es");
  const viaje = { desde: "2027-03-10", hasta: "2027-03-20", ahora: navidad, casa: madrid };
  const cosa = antesDeSalir("USD", "EUR", -360, viaje).find((c) => c.clave === "cambiohora");
  assert.equal(cosa.texto, "Cambian la hora durante el viaje: el dom 14 mar la diferencia pasa de −6 h a −5 h. Revisa las alarmas y las reservas");
  assert.ok(!antesDeSalir("USD", "EUR", -360, { ...viaje, desde: "2027-05-01", hasta: "2027-05-10" }).some((c) => c.clave === "cambiohora"));
});
