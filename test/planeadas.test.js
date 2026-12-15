const { test } = require("node:test");
const assert = require("node:assert");
const { leerPlaneadas, crearPlaneada, planeadaDeTarjeta, apuntarPlaneada, quitarPlaneada, comprarPlaneada, valorPlaneadas, taxFreePlaneada, PLANEADAS_MAX } = require("../logica.js");

const kimono = crearPlaneada({ id: "k", from: "JPY", to: "EUR", cantidad: 12000, concepto: "  Kimono  ", cuando: 1 });

test("crear limpia el concepto y rechaza lo que no vale", () => {
  assert.deepEqual(kimono, { id: "k", from: "JPY", to: "EUR", cantidad: 12000, concepto: "Kimono", cuando: 1 });
  assert.equal(crearPlaneada({ id: "x", from: "JPY", to: "EUR", cantidad: 0, cuando: 1 }), null);
  assert.equal(crearPlaneada({ id: "x", from: "ZZZ", to: "EUR", cantidad: 5, cuando: 1 }), null);
});

test("leer descarta lo roto y se queda con lo suyo", () => {
  const leidas = leerPlaneadas([kimono, { ...kimono, id: "y", cantidad: -3 }, null, { ...kimono, id: "z", valor: 50, sobra: true }]);
  assert.deepEqual(leidas.map((c) => c.id), ["k", "z"]);
  assert.equal("sobra" in leidas[1], false);
  assert.deepEqual(leerPlaneadas("nada"), []);
});

test("apuntar sin repetir ni pasarse del máximo, y quitar", () => {
  let lista = apuntarPlaneada([], kimono);
  lista = apuntarPlaneada(lista, kimono);
  assert.equal(lista.length, 1);
  const llena = Array.from({ length: PLANEADAS_MAX }, (_, i) => ({ ...kimono, id: `c${i}` }));
  assert.equal(apuntarPlaneada(llena, { ...kimono, id: "otra" }).length, PLANEADAS_MAX);
  assert.deepEqual(quitarPlaneada(lista, "k"), []);
});

test("comprar la pasa a gasto de compras con la tasa y la comisión de ahora", () => {
  const gasto = comprarPlaneada(kimono, { id: "g", cuando: 5, tasa: 0.0062, comision: 2 });
  assert.equal(gasto.categoria, "compras");
  assert.equal(gasto.concepto, "Kimono");
  assert.equal(gasto.valor, 75.89);
  assert.equal(gasto.cuando, 5);
  assert.equal(comprarPlaneada(kimono, { id: "g", cuando: 5, tasa: null }), null);
});

test("el total de hoy suma con la tasa de cada una y cuenta las que no tienen", () => {
  const lista = [kimono, crearPlaneada({ id: "b", from: "THB", to: "EUR", cantidad: 1000, cuando: 1 }), crearPlaneada({ id: "e", from: "EUR", to: "EUR", cantidad: 10, cuando: 1 })];
  const r = valorPlaneadas(lista, (from) => (from === "JPY" ? 0.0062 : null));
  assert.deepEqual(r, { total: 84.4, sinTasa: 1 });
});

test("tax free: lo que te devuelven si pasa, lo que falta si se queda cerca", () => {
  assert.deepEqual(taxFreePlaneada(kimono, 74.4), { pasa: true, devolucion: 6.76, to: "EUR" });
  assert.deepEqual(taxFreePlaneada({ from: "JPY", to: "EUR", cantidad: 4200 }, 26), { pasa: false, falta: 800, from: "JPY" });
  assert.equal(taxFreePlaneada({ from: "JPY", to: "EUR", cantidad: 1000 }, 6), null, "lejos, nada");
  assert.equal(taxFreePlaneada({ from: "USD", to: "EUR", cantidad: 1000 }, 900), null, "sin tax free");
  assert.equal(taxFreePlaneada({ from: "SEK", to: "EUR", cantidad: 1000 }, 90), null, "dentro de la UE no");
});

const parJapon = { from: "JPY", to: "EUR" };
const tarjeta = { id: "t", cuando: 5, tasa: 0.006 };

test("de una web a Compras: el precio de allí va tal cual", () => {
  assert.deepEqual(planeadaDeTarjeta({ cantidad: 12000, from: "JPY", to: "EUR", concepto: " Sony  WH " }, parJapon, tarjeta),
    { id: "t", from: "JPY", to: "EUR", cantidad: 12000, concepto: "Sony WH", cuando: 5 });
});

test("si el precio está en tu divisa, pasa a la de allí", () => {
  const p = planeadaDeTarjeta({ cantidad: 60, from: "EUR", to: "JPY", concepto: "Bolso" }, parJapon, { ...tarjeta, tasa: 166.667 });
  assert.deepEqual([p.from, p.to, p.cantidad], ["JPY", "EUR", 10000.02]);
});

test("con presupuesto, en su divisa, menos si es la del propio precio", () => {
  const precio = { cantidad: 10, from: "GBP", to: "EUR", concepto: "" };
  assert.equal(planeadaDeTarjeta(precio, parJapon, { ...tarjeta, tuya: "USD" }).to, "USD");
  assert.equal(planeadaDeTarjeta(precio, parJapon, { ...tarjeta, tuya: "GBP" }).to, "EUR");
});

test("sin tasa o sin precio no hay nada que apuntar", () => {
  for (const mal of [{ cantidad: 0 }, { cantidad: NaN }, { from: "X" }]) {
    assert.equal(planeadaDeTarjeta({ cantidad: 5, from: "JPY", to: "EUR", concepto: "", ...mal }, parJapon, tarjeta), null);
  }
  assert.equal(planeadaDeTarjeta({ cantidad: 5, from: "JPY", to: "EUR", concepto: "" }, parJapon, { ...tarjeta, tasa: null }), null);
});
