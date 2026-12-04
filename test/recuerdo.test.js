const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, recuerdoDeHoy, textoRecuerdo } = require("../logica.js");

const el = (iso, hora = 12) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d, hora).getTime();
};
let n = 0;
const gasto = (iso, valor, concepto = "Ramen", extra = {}) => crearGasto({
  id: `g${n++}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto, cuando: el(iso), categoria: "comida", ...extra,
});

test("lo de este día de hace un año, con lo más caro", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-12-04", 9), gasto("2025-12-04", 33, "Ryokan"), gasto("2025-12-05", 50)] }];
  const r = recuerdoDeHoy(viajes, "2026-12-04");
  assert.deepEqual(
    { viaje: r.viaje, dia: r.dia, anios: r.anios, n: r.n, total: r.total, to: r.to, from: r.from, caro: r.caro, nota: r.nota },
    { viaje: "jp", dia: "2025-12-04", anios: 1, n: 2, total: 42, to: "EUR", from: "JPY", caro: "Ryokan", nota: null },
  );
  assert.deepEqual(textoRecuerdo(r), { titulo: "Hace un año, en 🇯🇵 Japón", detalle: "42,00 EUR en 2 gastos · Ryokan" });
});

test("de este año no es un recuerdo, ni de otro día", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2026-12-04", 9), gasto("2025-12-03", 9)] }];
  assert.equal(recuerdoDeHoy(viajes, "2026-12-04"), null);
  assert.equal(recuerdoDeHoy([], "2026-12-04"), null);
  assert.equal(textoRecuerdo(null), null);
});

test("con varios años, el más cercano", () => {
  const viajes = [
    { id: "pt", nombre: "Lisboa", gastos: [gasto("2023-12-04", 100, "Cena", { from: "USD" })] },
    { id: "jp", nombre: "Japón", gastos: [gasto("2024-12-04", 5)] },
  ];
  const r = recuerdoDeHoy(viajes, "2026-12-04");
  assert.equal(r.viaje, "jp");
  assert.equal(textoRecuerdo(r).titulo, "Hace 2 años, en 🇯🇵 Japón");
});

test("la nota del día va delante de las cifras", () => {
  const viajes = [{ id: "jp", nombre: "Japón", notasDia: { "2025-12-04": "Playa en Kamakura" }, gastos: [gasto("2025-12-04", 12)] }];
  assert.equal(textoRecuerdo(recuerdoDeHoy(viajes, "2026-12-04")).detalle, "«Playa en Kamakura» · 12,00 EUR en 1 gasto");
});

test("lo pagado aparte no cuenta como de ese día", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-12-04", 900, "Vuelo", { fijo: true })] }];
  assert.equal(recuerdoDeHoy(viajes, "2026-12-04"), null);
});

test("un viaje sin nombre ya trae su bandera y no se repite", () => {
  const viajes = [{ id: "jp", nombre: "🇯🇵 Japón", gastos: [gasto("2025-12-04", 9)] }];
  assert.equal(textoRecuerdo(recuerdoDeHoy(viajes, "2026-12-04")).titulo, "Hace un año, en 🇯🇵 Japón");
  const sin = [{ id: "x", nombre: "", gastos: [gasto("2025-12-04", 9, "Café", { from: "THB" })] }];
  assert.match(textoRecuerdo(recuerdoDeHoy(sin, "2026-12-04")).titulo, /Mi viaje$/);
});

test("el 29 de febrero sale el 28 en los años que no lo tienen", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2024-02-29", 9)] }];
  assert.equal(recuerdoDeHoy(viajes, "2026-02-28").dia, "2024-02-29");
  assert.equal(recuerdoDeHoy(viajes, "2026-03-01"), null);
  assert.equal(recuerdoDeHoy(viajes, "2028-02-28"), null, "en bisiesto espera a su día");
  assert.equal(recuerdoDeHoy(viajes, "2028-02-29").anios, 4);
});

test("en dos divisas no se suma: solo cuántos", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-12-04", 9), gasto("2025-12-04", 5, "Taxi", { to: "USD" })] }];
  const r = recuerdoDeHoy(viajes, "2026-12-04");
  assert.equal(r.total, null);
  assert.equal(textoRecuerdo(r).detalle, "2 gastos · Ramen");
});
