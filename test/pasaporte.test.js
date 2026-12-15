const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, FORMAS_SELLO, sellosPasaporte, resumenPasaporte, SELLOS_IMAGEN, rejillaSellos, LOGROS, medidasViajero, logrosViajero, logrosNuevos } = require("../logica.js");

let n = 0;
const el = (iso) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d, 12).getTime();
};
const gasto = (iso, from = "JPY", extra = {}) => crearGasto({
  id: `g${n++}`, from, to: "EUR", cantidad: 1000, valor: 10, concepto: "x", cuando: el(iso), categoria: "comida", ...extra,
});

test("un sello por cada divisa, con sus días y en orden de llegada", () => {
  const viajes = [
    { id: "jp", nombre: "Japón", color: "oro", gastos: [gasto("2025-04-03"), gasto("2025-04-01"), gasto("2025-04-01")] },
    { id: "uk", nombre: "Londres", color: "azul", gastos: [gasto("2024-10-10", "GBP")] },
  ];
  const sellos = sellosPasaporte(viajes);
  assert.deepEqual(sellos.map((s) => [s.divisa, s.region, s.desde, s.hasta, s.dias, s.color]), [
    ["GBP", "GB", "2024-10-10", "2024-10-10", 1, "azul"],
    ["JPY", "JP", "2025-04-01", "2025-04-03", 2, "oro"],
  ]);
  assert.equal(sellos[1].bandera, "🇯🇵");
  assert.equal(sellos[1].nombre, "Japón");
  assert.equal(sellos[0].nombre, "Reino Unido", "sin el artículo");
});

test("volver al mismo sitio no es otro sello, pero cuenta las veces", () => {
  const viajes = [
    { id: "a", nombre: "Tokio", color: "lila", gastos: [gasto("2023-01-05")] },
    { id: "b", nombre: "Kioto", color: "oro", gastos: [gasto("2025-01-05")] },
  ];
  const [sello] = sellosPasaporte(viajes);
  assert.equal(sello.veces, 2);
  assert.equal(sello.viaje, "a", "abre el primero");
  assert.equal(sello.color, "lila");
  assert.equal(sello.dias, 2);
});

test("un viaje con dos divisas da dos sellos", () => {
  const viajes = [{ id: "v", nombre: "Viena y Budapest", gastos: [gasto("2025-06-01", "HUF"), gasto("2025-06-02", "CZK")] }];
  assert.deepEqual(sellosPasaporte(viajes).map((s) => s.divisa), ["HUF", "CZK"]);
});

test("el euro sale como la zona euro", () => {
  const [sello] = sellosPasaporte([{ id: "pt", nombre: "Lisboa", gastos: [gasto("2025-03-01", "EUR", { to: "GBP" })] }]);
  assert.equal(sello.region, null);
  assert.equal(sello.nombre, "zona euro");
});

test("lo pagado aparte no da sello: el vuelo se paga desde casa", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-01-01", "USD", { fijo: true })] }];
  assert.deepEqual(sellosPasaporte(viajes), []);
  assert.deepEqual(sellosPasaporte([]), []);
  assert.deepEqual(sellosPasaporte(undefined), []);
});

test("la forma y el giro son siempre los mismos para el mismo sitio", () => {
  const viajes = [{ id: "jp", nombre: "Japón", gastos: [gasto("2025-01-01")] }];
  const a = sellosPasaporte(viajes)[0];
  const b = sellosPasaporte([{ id: "otro", nombre: "Otro", gastos: [gasto("2026-02-02")] }])[0];
  assert.equal(a.forma, b.forma);
  assert.equal(a.giro, b.giro);
  assert.ok(FORMAS_SELLO.includes(a.forma));
  assert.ok(a.giro >= -12 && a.giro <= 12);
});

test("el resumen no cuenta dos veces el día con dos divisas", () => {
  const viajes = [{ id: "v", nombre: "V", gastos: [gasto("2025-06-01", "HUF"), gasto("2025-06-01", "CZK"), gasto("2025-06-02", "CZK")] }];
  const r = resumenPasaporte(viajes);
  assert.equal(r.sitios, 2);
  assert.equal(r.dias, 2);
});

const viajeDe = (id, gastos, extra = {}) => ({ id, nombre: id, gastos, presupuesto: null, personas: 1, ...extra });
const logro = (logros, id) => logros.find((l) => l.id === id);

test("sin viajes, ningún logro, y todos con lo que piden", () => {
  const logros = logrosViajero([], "2026-12-06");
  assert.equal(logros.length, LOGROS.length);
  assert.ok(logros.every((l) => !l.conseguido && l.n === 0 && l.de >= 1));
});

test("el primer sello y los países cuentan por divisa", () => {
  const lista = [viajeDe("a", [gasto("2026-03-01", "JPY"), gasto("2026-03-02", "THB")]), viajeDe("b", [gasto("2026-05-01", "MXN")])];
  const logros = logrosViajero(lista, "2026-12-06");
  assert.equal(logro(logros, "primerSello").conseguido, true);
  assert.deepEqual([logro(logros, "cincoPaises").n, logro(logros, "cincoPaises").de], [3, 5]);
  assert.equal(logro(logros, "cincoPaises").conseguido, false);
});

test("los días y los gastos de todos los viajes juntos, sin pasarse de la meta", () => {
  // 56 días distintos: 28 de enero y 28 de febrero, y vuelta a empezar.
  const gastos = Array.from({ length: 120 }, (_, i) => gasto(`2026-0${1 + Math.floor((i % 56) / 28)}-${String(1 + (i % 28)).padStart(2, "0")}`));
  const m = medidasViajero([viajeDe("a", gastos)], "2026-12-06");
  assert.equal(m.gastos, 120);
  assert.equal(m.dias, 56);
  const logros = logrosViajero([viajeDe("a", gastos)], "2026-12-06");
  assert.equal(logro(logros, "cienGastos").conseguido, true);
  assert.equal(logro(logros, "cienGastos").n, 100, "la barra no pasa del 100 %");
  assert.equal(logro(logros, "treintaDias").conseguido, true);
});

test("sin pasarte es un viaje acabado que no pasó del presupuesto", () => {
  const presupuesto = { importe: 100, to: "EUR", desde: "2026-03-01", hasta: "2026-03-05" };
  const bien = viajeDe("a", [gasto("2026-03-02")], { presupuesto });
  const mal = viajeDe("b", [gasto("2026-03-02", "JPY", { valor: 150 })], { presupuesto });
  assert.equal(medidasViajero([bien, mal], "2026-12-06").sinPasarte, 1);
  assert.equal(medidasViajero([bien], "2026-03-04").sinPasarte, 0, "sin acabar aún no cuenta");
});

test("en grupo es de cuatro para arriba, y tres viajes en un mismo año", () => {
  const lista = [
    viajeDe("a", [gasto("2025-03-01")], { personas: 3 }),
    viajeDe("b", [gasto("2026-03-01")], { personas: 4 }),
    viajeDe("c", [gasto("2026-06-01")]),
    viajeDe("d", [gasto("2026-09-01")]),
    viajeDe("vacio", [], { personas: 6 }),
  ];
  const m = medidasViajero(lista, "2026-12-06");
  assert.equal(m.enGrupo, 1, "el vacío no cuenta");
  assert.equal(m.viajesAnio, 3);
});

test("nuevos son los ganados desde la última vez, y la primera vez ninguno", () => {
  const logros = [{ id: "a", conseguido: true }, { id: "b", conseguido: true }, { id: "c", conseguido: false }];
  assert.deepEqual(logrosNuevos(logros, ["a"]), ["b"]);
  assert.deepEqual(logrosNuevos(logros, undefined), []);
  assert.deepEqual(logrosNuevos(logros, ["a", "b"]), []);
});

test("los sellos de la imagen caben todos y no se pisan", () => {
  for (const n of [1, 2, 3, 5, 7, 12, 20, 55]) {
    const { lado, sitios } = rejillaSellos(n, 840, 560);
    assert.equal(sitios.length, Math.min(n, SELLOS_IMAGEN), `${n}`);
    for (const [i, a] of sitios.entries()) {
      assert.ok(a.x - lado / 2 >= -0.5 && a.x + lado / 2 <= 840.5 && a.y - lado / 2 >= -0.5 && a.y + lado / 2 <= 560.5, `${n}: el ${i} se sale`);
      for (const b of sitios.slice(i + 1)) assert.ok(Math.abs(a.x - b.x) >= lado - 0.5 || Math.abs(a.y - b.y) >= lado - 0.5, `${n}: se pisan`);
    }
  }
});

test("uno solo va en el centro, y la última fila, centrada", () => {
  assert.deepEqual(rejillaSellos(1, 840, 560).sitios, [{ x: 420, y: 280 }]);
  const { columnas, sitios } = rejillaSellos(5, 840, 560);
  assert.equal(columnas, 3);
  assert.equal((sitios[3].x + sitios[4].x) / 2, 420);
});
