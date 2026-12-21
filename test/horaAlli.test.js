const { test } = require("node:test");
const assert = require("node:assert");
const { ZONAS, CURRENCIES, desfase, esNoche, horaAlli, textoDiferencia, relojDe, tituloHoraAlli } = require("../logica.js");

const invierno = new Date("2026-01-15T12:00:00Z");
const verano = new Date("2026-07-15T12:00:00Z");

test("hay ciudad para todas las divisas, y su zona existe", () => {
  for (const { code } of CURRENCIES) {
    assert.ok(ZONAS[code], code);
    assert.doesNotThrow(() => desfase(ZONAS[code][0], invierno), code);
  }
});

test("el desfase lleva el horario de verano", () => {
  assert.equal(desfase("Asia/Tokyo", invierno), 540);
  assert.equal(desfase("Europe/Paris", invierno), 60);
  assert.equal(desfase("Europe/Paris", verano), 120);
  assert.equal(desfase("America/New_York", verano), -240);
  assert.equal(desfase("Asia/Kolkata", verano), 330);
});

test("desde Madrid en verano, Tokio va siete horas por delante", () => {
  const h = horaAlli("JPY", verano, 120);
  assert.deepEqual({ ...h, ciudad: undefined }, { ciudad: undefined, horas: 21, minutos: 0, diferencia: 420, dia: 0 });
  assert.equal(h.ciudad, "Tokio");
});

test("con la misma hora que aquí no sale", () => {
  assert.equal(horaAlli("EUR", verano, 120), null);
  assert.equal(horaAlli("XXX", verano, 120), null);
});

test("si allí ya es otro día, lo dice", () => {
  const noche = new Date("2026-07-15T21:30:00Z");
  assert.equal(horaAlli("JPY", noche, 120).dia, 1);
  assert.equal(horaAlli("USD", verano, 120).dia, 0);
  assert.equal(horaAlli("USD", new Date("2026-07-15T23:30:00Z"), 120).dia, -1);
  assert.equal(horaAlli("USD", new Date("2026-07-15T02:00:00Z"), 120).dia, -1);
});

test("la diferencia, con su signo y las medias horas", () => {
  assert.equal(textoDiferencia(420), "+7 h");
  assert.equal(textoDiferencia(-360), "−6 h");
  assert.equal(textoDiferencia(210), "+3 h 30");
  assert.equal(textoDiferencia(-30), "−30 min");
});

test("el reloj y el título", () => {
  const h = { ciudad: "Tokio", horas: 2, minutos: 5, diferencia: 420, dia: 1 };
  assert.equal(relojDe(h), "02:05");
  assert.equal(tituloHoraAlli(h), "En Tokio son las 02:05 de mañana, +7 h respecto a ti");
});

test("de noche, de diez a siete", () => {
  assert.equal(esNoche(22), true);
  assert.equal(esNoche(6), true);
  assert.equal(esNoche(7), false);
  assert.equal(esNoche(21), false);
});

test("cuándo llamar a casa: solo cuando es buena hora en los dos sitios", () => {
  const { ratosParaLlamar } = require("../logica.js");
  assert.deepEqual(ratosParaLlamar(-8 * 60), [{ desde: 17 * 60, hasta: 22 * 60 }], "Tokio desde Madrid, en invierno");
  assert.deepEqual(ratosParaLlamar(6 * 60), [{ desde: 9 * 60, hasta: 16 * 60 }], "Nueva York");
  assert.deepEqual(ratosParaLlamar(12 * 60), [{ desde: 9 * 60, hasta: 10 * 60 }, { desde: 21 * 60, hasta: 22 * 60 }], "Auckland, dos ratos");
  assert.deepEqual(ratosParaLlamar(-4.5 * 60), [{ desde: 13.5 * 60, hasta: 22 * 60 }], "India, con su media hora");
});

test("cd llamar a casa, con la hora que es ahora", () => {
  const { leerLlamada, textoLlamada, leerPrefijo } = require("../logica.js");
  const enInvierno = (h) => new Date(Date.UTC(2026, 11, 21, h));
  assert.equal(textoLlamada("JPY", "EUR", enInvierno(9), 60), "🇯🇵 📞 Tokio · 17:00–22:00 (en casa, 9:00–14:00) · ✅ ahora puedes: en casa son las 10:00");
  assert.match(textoLlamada("JPY", "EUR", enInvierno(3), 60), /ahora no: en casa son las 4:00$/);
  // El portátil ya está en hora de Tokio: casa sale de tu divisa.
  assert.match(textoLlamada("JPY", "GBP", enInvierno(9), 540), /en casa, 9:00–13:00/);
  assert.match(textoLlamada("JPY", "JPY", enInvierno(9), 540), /misma hora/);
  assert.deepEqual(leerLlamada("llamar a casa"), { code: null });
  assert.deepEqual(leerLlamada("call home thb"), { code: "THB" });
  assert.equal(leerLlamada("llamar"), null, "eso sigue siendo el prefijo");
  assert.ok(leerPrefijo("llamar"));
  assert.equal(leerPrefijo("llamar a casa"), null);
});

test("la luna de verdad, contra eclipses y fechas conocidas", () => {
  const { faseLuna, dibujoLuna, textoLuna } = require("../logica.js");
  const el = (iso) => faseLuna(new Date(iso));
  // Los eclipses solo pasan con luna nueva (de sol) o llena (de luna).
  for (const iso of ["2024-04-08T18:21Z", "2026-08-12T17:37Z", "2027-08-02T10:05Z"]) {
    const { angulo, fase } = el(iso);
    assert.ok(Math.min(angulo, 360 - angulo) < 0.5, `${iso}: ${angulo}`);
    assert.equal(fase, "nueva");
  }
  for (const iso of ["2025-03-14T06:55Z", "2025-09-07T18:09Z"]) {
    assert.ok(Math.abs(el(iso).angulo - 180) < 0.5, iso);
    assert.equal(el(iso).fase, "llena");
  }
  assert.equal(el("2026-08-16T12:00Z").fase, "creciente");
  assert.equal(el("2025-03-11T12:00Z").fase, "gibosa");
  assert.equal(el("2025-03-18T12:00Z").fase, "gibosaMengua");
  assert.equal(el("2026-08-09T12:00Z").fase, "menguante");
  assert.equal(textoLuna(el("2025-03-14T06:55Z")), "Luna llena, 100 % iluminada");
  assert.equal(dibujoLuna(60, 5), "M0 -5A5 5 0 0 1 0 5A2.5 5 0 0 0 0 -5Z", "creciente: luz a la derecha");
  assert.equal(dibujoLuna(60, 5, true), "M0 -5A5 5 0 0 0 0 5A2.5 5 0 0 1 0 -5Z", "en el sur, a la izquierda");
  assert.equal(dibujoLuna(300, 5), dibujoLuna(60, 5, true));
});
