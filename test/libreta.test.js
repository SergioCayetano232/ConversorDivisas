const { test } = require("node:test");
const assert = require("node:assert");
const { leerLibreta, lineasLibreta, leerViajes, LIBRETA_MAX, LIBRETA_LINEAS } = require("../logica.js");

test("se limpia: sin líneas vacías ni espacios de más", () => {
  assert.equal(leerLibreta("  Hotel:   Calle Mayor 3 \r\n\r\n\n Wifi: abc  "), "Hotel: Calle Mayor 3\nWifi: abc");
  assert.equal(leerLibreta(null), "");
  assert.equal(leerLibreta(42), "");
});

test("tiene un tope de largo y de líneas", () => {
  assert.equal(leerLibreta("x".repeat(LIBRETA_MAX + 50)).length, LIBRETA_MAX);
  assert.equal(leerLibreta(Array.from({ length: 40 }, (_, i) => `l${i}`).join("\n")).split("\n").length, LIBRETA_LINEAS);
});

test("de 'Wifi: abc123' se copia solo la clave", () => {
  assert.deepEqual(lineasLibreta("Wifi: abc123\nCalle Mayor 3, Kioto"), [
    { linea: "Wifi: abc123", etiqueta: "Wifi", valor: "abc123" },
    { linea: "Calle Mayor 3, Kioto", etiqueta: "", valor: "Calle Mayor 3, Kioto" },
  ]);
});

test("un enlace o una hora no se parten", () => {
  assert.equal(lineasLibreta("https://maps.app.goo.gl/abc")[0].etiqueta, "");
  assert.equal(lineasLibreta("10:30 check-in")[0].etiqueta, "");
  assert.equal(lineasLibreta("Check-in: 15:00")[0].valor, "15:00");
});

test("va con el viaje, y los de antes no la traen", () => {
  const { lista } = leerViajes({ activo: "a", lista: [{ id: "a", gastos: [], libreta: "Reserva: XK2J" }, { id: "b", gastos: [] }] });
  assert.equal(lista[0].libreta, "Reserva: XK2J");
  assert.equal("libreta" in lista[1], false);
});
