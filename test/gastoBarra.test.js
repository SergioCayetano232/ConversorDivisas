const { test } = require("node:test");
const assert = require("node:assert");
const { diaDicho, leerGastoBarra, gastoDeBarra, deshacerDeBarra } = require("../logica.js");

const par = { from: "JPY", to: "EUR" };
const base = { id: "x", cuando: 0, tasa: 0.006, comision: 2, pago: "tarjeta" };

test("sin el + delante no es un gasto", () => {
  assert.equal(leerGastoBarra("20 cena", par), null);
  assert.equal(leerGastoBarra("+ cena", par), null, "sin cantidad tampoco");
});

test("cantidad, divisa y concepto", () => {
  assert.deepEqual(leerGastoBarra("+ 1500 cena", par), { cantidad: 1500, from: "JPY", to: "EUR", concepto: "cena", pago: null });
  assert.deepEqual(leerGastoBarra("+1.500 jpy taxi al hotel", par), { cantidad: 1500, from: "JPY", to: "EUR", concepto: "taxi al hotel", pago: null });
  const dolares = leerGastoBarra("+ $20 museo", par);
  assert.equal(dolares.from, "USD");
  assert.equal(dolares.concepto, "museo");
  assert.equal(leerGastoBarra("+ 20 usd a gbp cena", par).to, "GBP");
});

test("las cuentas valen como arriba", () => {
  assert.equal(leerGastoBarra("+ 2k cena", par).cantidad, 2000);
  assert.equal(leerGastoBarra("+ 3*400 metro", par).cantidad, 1200);
});

test("efectivo o tarjeta se leen y no van al concepto", () => {
  const r = leerGastoBarra("+ 800 ramen efectivo", par);
  assert.equal(r.pago, "efectivo");
  assert.equal(r.concepto, "ramen");
  assert.equal(leerGastoBarra("+ 20 card dinner", par).pago, "tarjeta");
});

test("el gasto lleva tasa, comisión y categoría", () => {
  const g = gastoDeBarra(leerGastoBarra("+ 1000 taxi", par), base);
  assert.equal(g.valor, 6.12, "1000 × 0,006 con el 2 %");
  assert.equal(g.comision, 2);
  assert.equal(g.categoria, "transporte");
  const efectivo = gastoDeBarra(leerGastoBarra("+ 1000 taxi efectivo", par), base);
  assert.equal(efectivo.valor, 6, "en efectivo sin comisión");
  assert.equal(efectivo.pago, "efectivo");
});

test("un concepto ya usado se queda con su categoría y cómo lo escribiste", () => {
  const usados = [{ concepto: "Café", categoria: "comida" }, { concepto: "Onsen", categoria: "ocio" }];
  const g = gastoDeBarra(leerGastoBarra("+ 500 onsen", par), { ...base, usados });
  assert.equal(g.concepto, "Onsen");
  assert.equal(g.categoria, "ocio");
  assert.equal(gastoDeBarra(leerGastoBarra("+ 500 cosa rara", par), base).categoria, "otros");
});

test("sin tasa no se apunta", () => {
  assert.equal(gastoDeBarra(leerGastoBarra("+ 500 cena", par), { ...base, tasa: null }), null);
});

test("el mil va con la cantidad solo si va detrás del número", () => {
  const yen = { from: "JPY", to: "EUR" };
  assert.deepEqual(leerGastoBarra("+ 20 mil taxi", yen), { cantidad: 20000, from: "JPY", to: "EUR", concepto: "taxi", pago: null });
  assert.equal(leerGastoBarra("+ 20mil taxi", yen).cantidad, 20000);
  assert.equal(leerGastoBarra("+ 1,5 millones casa", yen).cantidad, 1500000);
  const hojas = leerGastoBarra("+ 20 eur mil hojas", yen);
  assert.equal(hojas.cantidad, 20);
  assert.equal(hojas.concepto, "mil hojas");
  assert.equal(leerGastoBarra("+ 20 millas", yen).concepto, "millas");
});

const viajesBarra = () => ({
  activo: "japon",
  lista: [
    { id: "japon", nombre: "Japón", gastos: [gastoDeBarra(leerGastoBarra("+ 1500 taxi", par), { ...base, id: "t" }), gastoDeBarra(leerGastoBarra("+ 800 cafe", par), { ...base, id: "c" })] },
    { id: "lisboa", nombre: "Lisboa", gastos: [] },
  ],
});

test("deshacer desde la notificación quita solo ese gasto", () => {
  const r = deshacerDeBarra(viajesBarra(), "japon", "t");
  assert.deepEqual(r.viajes.lista[0].gastos.map((g) => g.id), ["c"]);
  assert.equal(r.gasto.cantidad, 1500, "devuelve el que quita, para decir cuál");
  assert.equal(r.viaje.nombre, "Japón");
  assert.equal(r.viajes.activo, "japon");
  assert.deepEqual(r.viajes.lista[1], viajesBarra().lista[1], "los otros viajes ni se tocan");
});

test("si ya no está, no toca nada", () => {
  const antes = viajesBarra();
  assert.equal(deshacerDeBarra(antes, "japon", "nada"), null);
  assert.equal(deshacerDeBarra(antes, "borrado", "t"), null, "ni con el viaje borrado");
  assert.equal(deshacerDeBarra(undefined, "japon", "t"), null);
  assert.deepEqual(antes, viajesBarra());
});

// Un martes.
const MARTES = "2026-12-15";

test("el día al final va aparte y no al concepto", () => {
  const casos = [
    ["+ 20 cena ayer", "cena", "2026-12-14"], ["+ 20 cena de ayer", "cena", "2026-12-14"], ["+ 20 cena ANTEAYER", "cena", "2026-12-13"],
    ["+ 1500 jpy taxi al hotel el lunes", "taxi al hotel", "2026-12-14"], ["+ 20 museo miércoles", "museo", "2026-12-09"],
    ["+ 20 museo 12 dic", "museo", "2026-12-12"], ["+ 20 museo el 3 de diciembre", "museo", "2026-12-03"], ["+ 20 museum dec 3rd", "museum", "2026-12-03"],
    ["+ 20 cena hace 4 días", "cena", "2026-12-11"], ["+ 20 dinner 2 days ago", "dinner", "2026-12-13"], ["+ 20 dinner last tuesday", "dinner", "2026-12-08"],
    ["+ 20 ayer", "", "2026-12-14"], ["+ 20 12 dic", "", "2026-12-12"],
  ];
  for (const [texto, concepto, dia] of casos) {
    const r = leerGastoBarra(texto, par, MARTES);
    assert.deepEqual([r?.concepto, r?.dia, r?.cantidad], [concepto, dia, texto.includes("1500") ? 1500 : 20], texto);
  }
});

test("el día y el pago, en el orden que sea", () => {
  for (const texto of ["+ 20 cena ayer efectivo", "+ 20 cena efectivo ayer"]) {
    const r = leerGastoBarra(texto, par, MARTES);
    assert.deepEqual([r.concepto, r.dia, r.pago], ["cena", "2026-12-14", "efectivo"], texto);
  }
});

test("hoy no hace falta guardarlo, y lo que no es un día se queda en el concepto", () => {
  assert.equal("dia" in leerGastoBarra("+ 20 cena hoy", par, MARTES), false);
  assert.equal(leerGastoBarra("+ 20 cena hoy", par, MARTES).concepto, "cena");
  for (const c of ["Domingo's Pizza", "ayer noche", "menu 2 mares", "cena 31 feb"]) {
    const r = leerGastoBarra(`+ 20 ${c}`, par, MARTES);
    assert.equal(r.concepto, c);
    assert.equal("dia" in r, false, c);
  }
});

test("una fecha que aún no ha llegado es la del año pasado", () => {
  assert.equal(diaDicho("20 dic", MARTES), "2025-12-20");
  assert.equal(diaDicho("martes", MARTES), MARTES);
  assert.equal(diaDicho("martes pasado", MARTES), "2026-12-08");
});
