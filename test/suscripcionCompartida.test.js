const { test } = require("node:test");
const assert = require("node:assert");
const { crearSuscripcion, leerSuscripciones, cuentaSuscripciones, pagadoSuscripcion, mensajeSubidas, calendarioSuscripciones, SUSCRIPCION_ENTRE_MAX } = require("../logica.js");

const base = { id: "s", nombre: "Spotify", importe: 20, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-10", tasa: 0.9 };
const tasas = { EUR: { USD: 0.99 } };

test("entre cuántos se guarda si va de 2 al máximo; lo demás, solo tuya", () => {
  assert.equal(crearSuscripcion({ ...base, entre: 4 }).entre, 4);
  assert.equal(crearSuscripcion({ ...base, entre: 1 }).entre, undefined);
  assert.equal(crearSuscripcion({ ...base, entre: 2.5 }).entre, undefined);
  assert.equal(crearSuscripcion({ ...base, entre: SUSCRIPCION_ENTRE_MAX + 1 }).entre, undefined);
  assert.equal(crearSuscripcion({ ...base, entre: "4" }).entre, undefined);
  // Las de antes, sin el campo, siguen igual
  assert.equal(leerSuscripciones([base])[0].entre, undefined);
});

test("al mes, al año y lo que sube por el cambio, solo tu parte; el porcentaje es el mismo", () => {
  const sola = cuentaSuscripciones([base], tasas).filas[0];
  const entre4 = cuentaSuscripciones([{ ...base, entre: 4 }], tasas).filas[0];
  assert.equal(entre4.alMes.toFixed(2), (sola.alMes / 4).toFixed(2));
  assert.equal(entre4.alAnio.toFixed(2), (sola.alAnio / 4).toFixed(2));
  assert.equal(entre4.diferenciaAnio.toFixed(2), (sola.diferenciaAnio / 4).toFixed(2));
  assert.equal(entre4.cambio, sola.cambio);
  assert.equal(cuentaSuscripciones([{ ...base, entre: 4 }], tasas).totales[0].alMes.toFixed(2), "4.95");
});

test("lo pagado desde el alta, tu parte", () => {
  const p = pagadoSuscripcion(crearSuscripcion({ ...base, entre: 4 }), "2026-03-20");
  assert.equal(p.n, 3);
  assert.equal(p.importe, 15);
});

test("el aviso de subida compara tu parte con tu parte", () => {
  const f = cuentaSuscripciones([{ ...base, entre: 4 }], tasas).filas[0];
  const { cuerpo } = mensajeSubidas([f]);
  assert.match(cuerpo, /5,00 USD son hoy 4,95 EUR/);
  assert.match(cuerpo, /4,50 EUR/);
});

test("en el calendario va el cobro entero y, en la nota, tu parte", () => {
  const ics = calendarioSuscripciones([{ ...base, entre: 4 }], tasas, { ahora: 0 });
  assert.match(ics, /SUMMARY:💳 Spotify · 20\\,00 USD/);
  assert.match(ics, /DESCRIPTION:Entre 4: tu parte\\, ≈ 4\\,95 EUR/);
});
