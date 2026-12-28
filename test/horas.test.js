const { test } = require("node:test");
const assert = require("node:assert");
const { enHoras, textoHoras, limpiarCopia, CLAVES_COPIA, leerHorasBarra, textoHorasBarra, trabajoEnTarjeta } = require("../logica.js");

const hora = { precio: 12, divisa: "EUR" };

test("cuenta el trabajo con el lado que va en su divisa", () => {
  assert.equal(enHoras(hora, [{ valor: 50, divisa: "USD" }, { valor: 6, divisa: "EUR" }]), 30);
  assert.equal(enHoras(hora, [{ valor: 30, divisa: "EUR" }]), 150);
});

test("sin su divisa o sin sueldo no sale", () => {
  assert.equal(enHoras(hora, [{ valor: 50, divisa: "USD" }]), null);
  assert.equal(enHoras(null, [{ valor: 50, divisa: "EUR" }]), null);
});

test("menos de cinco minutos no lo digo, y redondea de cinco en cinco", () => {
  assert.equal(enHoras(hora, [{ valor: 0.9, divisa: "EUR" }]), null);
  assert.equal(enHoras(hora, [{ valor: 1, divisa: "EUR" }]), 5);
  assert.equal(enHoras(hora, [{ valor: 4.5, divisa: "EUR" }]), 25);
});

test("pasada la hora va de media en media, y desde dos jornadas en días", () => {
  assert.equal(enHoras(hora, [{ valor: 13, divisa: "EUR" }]), 60);
  assert.equal(enHoras(hora, [{ valor: 20, divisa: "EUR" }]), 90);
  assert.equal(enHoras(hora, [{ valor: 191, divisa: "EUR" }]), 960);
  assert.equal(enHoras(hora, [{ valor: 1200, divisa: "EUR" }]), 6000);
});

test("el texto, largo y corto", () => {
  assert.equal(textoHoras(25), "≈ 25 min de trabajo");
  assert.equal(textoHoras(90), "≈ 1,5 h de trabajo");
  assert.equal(textoHoras(6000), "≈ 12,5 días de trabajo");
  assert.equal(textoHoras(90, true), "1,5 h");
  assert.equal(textoHoras(960, true), "2 d");
  assert.equal(textoHoras(null), "");
});

test("va en la copia de seguridad, y uno roto no pasa", () => {
  assert.ok(CLAVES_COPIA.includes("sueldoHora"));
  assert.deepEqual(limpiarCopia({ sueldoHora: hora }).sueldoHora, hora);
  assert.equal(limpiarCopia({ sueldoHora: { precio: 0, divisa: "EUR" } }).sueldoHora, undefined);
});

const par = { from: "USD", to: "EUR" };

test("cd horas lee la cantidad, con su divisa o con la de arriba del par", () => {
  assert.deepEqual(leerHorasBarra("horas 120 usd", par), { cantidad: 120, code: "USD" });
  assert.deepEqual(leerHorasBarra("hours £45", par), { cantidad: 45, code: "GBP" });
  assert.deepEqual(leerHorasBarra("trabajo 2k jpy", par), { cantidad: 2000, code: "JPY" });
  assert.deepEqual(leerHorasBarra("horas 80", par), { cantidad: 80, code: "USD" });
});

test("hours a secas sigue siendo el horario, y sin cantidad no es nada", () => {
  assert.equal(leerHorasBarra("hours", par), null);
  assert.equal(leerHorasBarra("hours usd", par), null);
  assert.equal(leerHorasBarra("horas 0 usd", par), null);
  assert.equal(leerHorasBarra("120 usd", par), null);
});

test("cd horas pasa a la divisa del sueldo y lo cuenta en trabajo", () => {
  assert.equal(textoHorasBarra({ cantidad: 120, code: "USD" }, hora, 0.9),
    "🇺🇸 ⏳ 120 USD = 108,00 EUR · ≈ 9 h de trabajo · ganando 12 EUR a la hora");
  assert.equal(textoHorasBarra({ cantidad: 30, code: "EUR" }, hora),
    "🇪🇺 ⏳ 30 EUR · ≈ 2,5 h de trabajo · ganando 12 EUR a la hora");
  assert.equal(textoHorasBarra({ cantidad: 0.5, code: "EUR" }, hora),
    "🇪🇺 ⏳ 0,5 EUR · menos de 5 min de trabajo · ganando 12 EUR a la hora");
});

test("cd horas sin sueldo te dice dónde ponerlo, y sin tasa lo dice", () => {
  assert.match(textoHorasBarra({ cantidad: 120, code: "USD" }, null, 0.9), /^⏳ Pon lo que ganas a la hora/);
  assert.match(textoHorasBarra({ cantidad: 120, code: "USD" }, hora, null), /^⏳ Ahora no tengo la tasa para pasar USD a EUR/);
});

test("en la tarjeta, con el lado que va en la divisa del sueldo", () => {
  const r = trabajoEnTarjeta(hora, [{ valor: 120, divisa: "USD" }, { valor: 108, divisa: "EUR" }]);
  assert.equal(r.texto, "≈ 9 h de trabajo");
  assert.equal(r.titulo, "Ganando 12 EUR a la hora, jornadas de 8 h");
});

test("en la tarjeta, si ninguno va en su divisa tira de la tasa", () => {
  const precio = [{ valor: 2000, divisa: "JPY" }, { valor: 13, divisa: "USD" }];
  assert.equal(trabajoEnTarjeta(hora, precio), null);
  assert.equal(trabajoEnTarjeta(hora, precio, 0.006).texto, "≈ 1 h de trabajo");
});

test("en la tarjeta, sin sueldo o por poca cosa no sale", () => {
  assert.equal(trabajoEnTarjeta(null, [{ valor: 120, divisa: "EUR" }]), null);
  assert.equal(trabajoEnTarjeta(hora, [{ valor: 0.5, divisa: "EUR" }]), null);
});
