const { test } = require("node:test");
const assert = require("node:assert");
const { reglaCobro, calendarioSuscripciones } = require("../logica.js");

const sus = (cambios) => ({ id: "s1", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-15", tasa: 0.92, ...cambios });
const tasas = { EUR: { USD: 0.9 } };
const ahora = Date.UTC(2026, 11, 17, 10);

test("cada mes el día del alta, y del 29 en adelante el último que tenga el mes", () => {
  assert.equal(reglaCobro(sus({})), "RRULE:FREQ=MONTHLY;BYMONTHDAY=15");
  assert.equal(reglaCobro(sus({ alta: "2026-01-31" })), "RRULE:FREQ=MONTHLY;BYMONTHDAY=28,29,30,31;BYSETPOS=-1");
  assert.equal(reglaCobro(sus({ alta: "2026-01-29" })), "RRULE:FREQ=MONTHLY;BYMONTHDAY=28,29;BYSETPOS=-1");
});

test("las de al año, en su mes; y la prueba gratis empieza a cobrar el día que acaba", () => {
  assert.equal(reglaCobro(sus({ periodo: "anio", alta: "2024-02-29" })), "RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=28,29;BYSETPOS=-1");
  assert.equal(reglaCobro(sus({ alta: "2026-12-10", prueba: "2027-01-04" })), "RRULE:FREQ=MONTHLY;BYMONTHDAY=4");
});

test("un evento por suscripción, con su uid fijo, lo de tu divisa y aviso la víspera a las nueve", () => {
  const ics = calendarioSuscripciones([sus({}), sus({ id: "s2", nombre: "iCloud", importe: 2.99, divisa: "GBP", alta: "2026-03-31" })], tasas, { ahora });
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 2);
  assert.match(ics, /UID:suscripcion-s1@conversordivisas/);
  assert.match(ics, /DTSTART;VALUE=DATE:20260115\r\nDTEND;VALUE=DATE:20260116/);
  assert.match(ics, /SUMMARY:💳 Netflix · 15\\,49 USD/);
  assert.match(ics, /DESCRIPTION:≈ 13\\,94 EUR/);
  assert.match(ics, /TRIGGER;RELATED=START:-PT15H/);
  // Sin tasa de la libra, sin cifra en la tuya
  assert.match(ics, /DESCRIPTION:Cobro de la suscripción/);
  assert.ok(ics.split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75));
});

test("las pausadas no van, y sin ninguna no hay calendario", () => {
  const ics = calendarioSuscripciones([sus({}), sus({ id: "s2", nombre: "Spotify", pausada: true })], tasas, { ahora });
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 1);
  assert.equal(calendarioSuscripciones([sus({ pausada: true })], tasas, { ahora }), null);
  assert.equal(calendarioSuscripciones([], tasas, { ahora }), null);
});
