const { test } = require("node:test");
const assert = require("node:assert");
const { CAMBIAR_ANTES_DIAS, porMirarCambio, cambiarAntes, mensajeCambiarAntes } = require("../logica.js");

const a = (dia, hora = 12) => new Date(2026, 9, dia, hora);
const viaje = (desde, extra = {}) => ({
  id: "j", nombre: "Japón", cajero: [], gastos: [],
  presupuesto: { importe: 1000, to: "EUR", desde, hasta: "2026-10-30" },
  tramos: [{ id: "t", nombre: "Tokio", desde, divisa: "JPY" }], ...extra,
});
const viajes = (...lista) => ({ activo: lista[0].id, lista });
// Tres meses subiendo y hoy lo más alto: un buen día para comprar yenes.
const subiendo = Array.from({ length: 60 }, (_, i) => 160 + i * 0.1);

test("a menos de dos semanas, con el destino, toca mirarlo", () => {
  const [c] = porMirarCambio(viajes(viaje("2026-10-15")), {}, {}, a(6));
  assert.deepEqual([c.from, c.to, c.faltan], ["EUR", "JPY", 9]);
});

test("ni muy lejos, ni ya de viaje, ni antes de las diez", () => {
  assert.deepEqual(porMirarCambio(viajes(viaje("2026-10-30")), {}, {}, a(6)), [], "a 24 días aún no");
  assert.deepEqual(porMirarCambio(viajes(viaje("2026-10-06")), {}, {}, a(6)), [], "el mismo día ya no");
  assert.equal(porMirarCambio(viajes(viaje(`2026-10-${6 + CAMBIAR_ANTES_DIAS}`)), {}, {}, a(6)).length, 1, "a catorce justos sí");
  assert.deepEqual(porMirarCambio(viajes(viaje("2026-10-15")), {}, {}, a(6, 9)), []);
});

test("una vez por salida, y una mirada al día", () => {
  const v = viajes(viaje("2026-10-15"));
  assert.deepEqual(porMirarCambio(v, { j: "2026-10-15" }, {}, a(6)), []);
  assert.equal(porMirarCambio(v, { j: "2026-10-10" }, {}, a(6)).length, 1, "si cambias la salida, vuelve a mirar");
  assert.deepEqual(porMirarCambio(v, {}, { j: "2026-10-06" }, a(6)), []);
});

test("sin saber adónde vas, o yendo a tu propia divisa, nada", () => {
  assert.deepEqual(porMirarCambio(viajes(viaje("2026-10-15", { tramos: [] })), {}, {}, a(6)), []);
  assert.deepEqual(porMirarCambio(viajes(viaje("2026-10-15", { tramos: [{ id: "t", nombre: "Roma", desde: "2026-10-15", divisa: "EUR" }] })), {}, {}, a(6)), []);
});

test("solo avisa si hoy es buen momento", () => {
  const [c] = porMirarCambio(viajes(viaje("2026-10-15")), {}, {}, a(6));
  assert.equal(cambiarAntes(c, [...subiendo].reverse()), null, "bajando, no");
  assert.equal(cambiarAntes(c, [1, 2]), null, "sin serie, no");
  const r = cambiarAntes(c, subiendo);
  assert.equal(r.momento.veredicto, "bueno");
  assert.equal(r.tasa, subiendo.at(-1));
});

test("el mensaje dice cuánto falta y qué te dan", () => {
  const [c] = porMirarCambio(viajes(viaje("2026-10-15")), {}, {}, a(6));
  const { titulo, cuerpo } = mensajeCambiarAntes(cambiarAntes(c, subiendo));
  assert.equal(titulo, "🇯🇵 Buen momento para cambiar a JPY");
  assert.match(cuerpo.replace(/\s/g, " "), /^Faltan 9 días para Japón y 1 EUR da 165,9000 JPY: más que el 100 % de los días/);
  const [manana] = porMirarCambio(viajes(viaje("2026-10-07")), {}, {}, a(6));
  assert.match(mensajeCambiarAntes(cambiarAntes(manana, subiendo)).cuerpo, /^Mañana te vas a Japón/);
});
