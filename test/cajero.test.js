const { test } = require("node:test");
const assert = require("node:assert");
const {
  RETIRADAS_MAX, leerRetiradas, crearRetirada, apuntarRetirada, quitarRetirada, efectivoQueda, tonoEfectivo, leerViajes, hastaCuandoEfectivo, textoHastaCuando, retiradasEnSerie, resumenRetiradas,
} = require("../logica.js");

const retirada = (id, cantidad, divisa = "JPY") => ({ id, cantidad, divisa, cuando: 1 });
const gasto = (id, cantidad, pago, from = "JPY") => ({ id, from, to: "EUR", cantidad, valor: cantidad / 175, concepto: "", cuando: 1, categoria: "otros", pago });

test("sin nada guardado, sin retiradas", () => {
  assert.deepEqual(leerRetiradas(undefined), []);
  assert.deepEqual(leerRetiradas("hola"), []);
});

test("lo guardado malo se descarta", () => {
  const leidas = leerRetiradas([retirada("a", 20000), { id: "b", cantidad: -5, divisa: "JPY", cuando: 1 }, { id: "c", cantidad: 10, divisa: "XXX", cuando: 1 }, null, { ...retirada("d", 5000), otra: 1 }]);
  assert.deepEqual(leidas, [retirada("a", 20000), retirada("d", 5000)]);
});

test("los viajes de antes no traen cajero y salen con la lista vacía", () => {
  const viajes = leerViajes({ activo: "j", lista: [{ id: "j", nombre: "Japón", gastos: [], presupuesto: null }] });
  assert.deepEqual(viajes.lista[0].cajero, []);
});

test("crear una retirada redondea al céntimo y rechaza lo que no vale", () => {
  assert.deepEqual(crearRetirada({ id: "a", cantidad: 100.456, divisa: "USD", cuando: 1 }), { id: "a", cantidad: 100.46, divisa: "USD", cuando: 1 });
  assert.equal(crearRetirada({ id: "a", cantidad: 0, divisa: "USD", cuando: 1 }), null);
  assert.equal(crearRetirada({ id: "a", cantidad: 50, divisa: "PESOS", cuando: 1 }), null);
});

test("apuntar la pone la primera y no pasa del máximo", () => {
  let lista = [];
  for (let i = 0; i < RETIRADAS_MAX + 3; i++) lista = apuntarRetirada(lista, retirada(String(i), 100));
  assert.equal(lista.length, RETIRADAS_MAX);
  assert.equal(lista[0].id, String(RETIRADAS_MAX + 2));
  assert.equal(apuntarRetirada(lista, { id: "malo" }), lista);
});

test("quitar una", () => {
  assert.deepEqual(quitarRetirada([retirada("a", 1), retirada("b", 2)], "a"), [retirada("b", 2)]);
});

test("lo que queda: lo sacado menos lo pagado en efectivo, en yenes", () => {
  const [jpy] = efectivoQueda([retirada("a", 20000), retirada("b", 10000)], [gasto("1", 5000, "efectivo"), gasto("2", 3000, "tarjeta"), gasto("3", 7000, "efectivo")]);
  assert.deepEqual(jpy, { divisa: "JPY", sacado: 30000, gastado: 12000, queda: 18000, fraccion: 0.6 });
});

test("cada divisa por su lado, y solo las que has sacado", () => {
  const cuentas = efectivoQueda([retirada("a", 20000), retirada("b", 100, "USD")], [gasto("1", 30, "efectivo", "USD"), gasto("2", 10, "efectivo", "THB")]);
  assert.deepEqual(cuentas.map((c) => [c.divisa, c.queda]), [["JPY", 20000], ["USD", 70]]);
});

test("sin retiradas no hay nada que contar", () => {
  assert.deepEqual(efectivoQueda([], [gasto("1", 500, "efectivo")]), []);
});

test("el tono: bien, poco por debajo del 20 % y falta si te has pasado", () => {
  const [bien] = efectivoQueda([retirada("a", 10000)], [gasto("1", 5000, "efectivo")]);
  const [poco] = efectivoQueda([retirada("a", 10000)], [gasto("1", 8500, "efectivo")]);
  const [falta] = efectivoQueda([retirada("a", 10000)], [gasto("1", 12000, "efectivo")]);
  assert.equal(tonoEfectivo(bien), "bien");
  assert.equal(tonoEfectivo(poco), "poco");
  assert.equal(tonoEfectivo(falta), "falta");
  assert.equal(falta.fraccion, 0, "la barra no baja de cero");
});

const el = (dia, h = 12) => new Date(`${dia}T${String(h).padStart(2, "0")}:00`).getTime();
const saco = (cantidad, dia) => ({ id: `r${dia}`, cantidad, divisa: "JPY", cuando: el(dia, 9) });
const pago = (cantidad, dia, extra = {}) => ({ id: `${dia}-${cantidad}`, from: "JPY", to: "EUR", cantidad, valor: cantidad / 160, pago: "efectivo", concepto: "", cuando: el(dia), ...extra });

test("a 2.000 yenes al día, con 6.000 te llega hasta el jueves", () => {
  // Lunes 30 nov: sacaste el sábado y llevas 3 días a 2.000.
  const gastos = [pago(2000, "2026-11-28"), pago(2000, "2026-11-29"), pago(2000, "2026-11-30")];
  const r = hastaCuandoEfectivo([saco(12000, "2026-11-28")], gastos, "JPY", "2026-11-30");
  assert.equal(r.alDia, 2000);
  assert.equal(r.dias, 3);
  assert.equal(r.fecha, "2026-12-03");
  assert.equal(textoHastaCuando(r, "2026-11-30"), "hasta el jueves");
});

test("solo cuenta la última semana, lo de tarjeta no y lo que pagó otro tampoco", () => {
  const gastos = [
    pago(50000, "2026-11-10"),
    pago(1000, "2026-11-25"), pago(1000, "2026-11-30"),
    pago(9000, "2026-11-29", { pago: "tarjeta" }),
    pago(9000, "2026-11-29", { pagador: 1 }),
  ];
  const r = hastaCuandoEfectivo([saco(70000, "2026-11-01")], gastos, "JPY", "2026-11-30");
  assert.equal(Math.round(r.alDia), 286, "2.000 en 7 días");
});

test("con un solo día de datos no se atreve", () => {
  const r = hastaCuandoEfectivo([saco(10000, "2026-11-30")], [pago(3000, "2026-11-30")], "JPY", "2026-11-30");
  assert.equal(r, null);
});

test("sin billetes, sin gastar o sin cartera de esa divisa, nada", () => {
  assert.equal(hastaCuandoEfectivo([saco(1000, "2026-11-20")], [pago(1000, "2026-11-29")], "JPY", "2026-11-30"), null, "no queda");
  assert.equal(hastaCuandoEfectivo([saco(1000, "2026-11-20")], [], "JPY", "2026-11-30"), null, "sin gastar no hay ritmo");
  assert.equal(hastaCuandoEfectivo([saco(1000, "2026-11-20")], [pago(10, "2026-11-29")], "USD", "2026-11-30"), null);
});

test("si pasa del final del viaje, te llega; si es hoy o mañana, lo dice", () => {
  const gastos = [pago(1000, "2026-11-29")];
  const r = hastaCuandoEfectivo([saco(10000, "2026-11-29")], gastos, "JPY", "2026-11-30", "2026-12-04");
  assert.equal(r.llega, true);
  assert.equal(textoHastaCuando(r), "te llega");
  assert.equal(textoHastaCuando({ dias: 0, fecha: "2026-11-30" }), "se acaba hoy");
  assert.equal(textoHastaCuando({ dias: 1, fecha: "2026-12-01" }), "hasta mañana");
  assert.equal(textoHastaCuando({ dias: 12, fecha: "2026-12-12" }, "2026-11-30"), "hasta el 12 dic");
});

test("la versión corta cabe al lado de lo que queda", () => {
  assert.equal(textoHastaCuando({ dias: 3, fecha: "2026-12-03" }, "2026-11-30", true), "jue");
  assert.equal(textoHastaCuando({ dias: 0, fecha: "2026-11-30" }, "2026-11-30", true), "hoy");
  assert.equal(textoHastaCuando({ dias: 1, fecha: "2026-12-01" }, "2026-11-30", true), "mañana");
  assert.equal(textoHastaCuando({ llega: true }, "2026-11-30", true), "✓");
});

const serieEurJpy = [
  { fecha: "2026-11-20", valor: 160 }, { fecha: "2026-11-23", valor: 162 }, { fecha: "2026-11-24", valor: 163 },
];
const conCajero = (cajero, archivados = []) => leerViajes({ activo: "v", lista: [{ id: "v", cajero }], archivados });

test("la retirada cae en su día del gráfico, con lo que te costó sobre el BCE", () => {
  // 20.000 JPY por 129,60 EUR el lunes 23, con el BCE a 162: 123,46 al BCE.
  const viajes = conCajero([{ id: "r", cantidad: 20000, divisa: "JPY", cuando: el("2026-11-23", 10), coste: 129.6, en: "EUR" }]);
  const [r] = retiradasEnSerie(viajes, "EUR", "JPY", serieEurJpy);
  assert.equal(r.i, 1);
  assert.equal(Math.round(r.tuya * 10) / 10, 154.3, "te dieron 154,3 yenes por euro");
  assert.equal(Math.round(r.sobre * 1000) / 10, 5, "un 5 % sobre el BCE");
  // Con el par al revés, la tasa también va al revés.
  const [alReves] = retiradasEnSerie(viajes, "JPY", "EUR", serieEurJpy.map((p) => ({ ...p, valor: 1 / p.valor })));
  assert.equal(Math.round(alReves.tuya * 1e6), 6480);
  assert.equal(Math.round(alReves.sobre * 1000) / 10, 5);
});

test("el sábado va con la tasa del viernes; fuera del periodo, no sale", () => {
  const viajes = conCajero([
    { id: "s", cantidad: 10000, divisa: "JPY", cuando: el("2026-11-21", 10), coste: 66, en: "EUR" },
    { id: "v", cantidad: 10000, divisa: "JPY", cuando: el("2026-10-01", 10), coste: 66, en: "EUR" },
  ]);
  const lista = retiradasEnSerie(viajes, "EUR", "JPY", serieEurJpy);
  assert.deepEqual(lista.map((r) => [r.id, r.i]), [["s", 0]]);
});

test("sin lo que costó, de otro par o traída de otro viaje, no cuenta; archivados sí", () => {
  const viajes = conCajero([
    { id: "a", cantidad: 10000, divisa: "JPY", cuando: el("2026-11-24", 10) },
    { id: "b", cantidad: 100, divisa: "USD", cuando: el("2026-11-24", 10), coste: 95, en: "EUR" },
    { id: "c", cantidad: 5000, divisa: "JPY", cuando: el("2026-11-24", 10), coste: 33, en: "EUR", de: "otro" },
  ], [{ id: "x", cajero: [{ id: "d", cantidad: 10000, divisa: "JPY", cuando: el("2026-11-24", 10), coste: 64, en: "EUR" }] }]);
  assert.deepEqual(retiradasEnSerie(viajes, "EUR", "JPY", serieEurJpy).map((r) => r.id), ["d"]);
});

test("la media de lo que se quedó el banco pesa por lo que sacaste", () => {
  const m = resumenRetiradas([{ coste: 105, sobre: 0.05, en: "EUR" }, { coste: 10, sobre: 0, en: "EUR" }]);
  assert.equal(m.n, 2);
  assert.equal(Math.round(m.sobre * 10000) / 100, 4.55);
  assert.equal(resumenRetiradas([]), null);
});
