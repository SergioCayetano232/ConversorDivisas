const { test } = require("node:test");
const assert = require("node:assert");
const {
  PAPELERA_DIAS, PAPELERA_MAX, leerPapelera, tirarAPapelera, limpiarPapelera, recuperarGasto, diasEnPapelera,
  leerViajes, duplicarViaje, crearPaquete, crearCopia, leerCopia, fotosSinGasto, estadoCopia,
} = require("../logica.js");

const DIA = 86400000;
const ahora = Date.now();
const gasto = (id, haceDias = 1, extra = {}) => ({
  id, from: "JPY", to: "EUR", cantidad: 1000, valor: 6, concepto: id, cuando: ahora - haceDias * DIA, categoria: "comida", pago: "tarjeta", comision: 0, ...extra,
});
const viaje = (gastos, extra = {}) => ({ id: "j", nombre: "Japón", gastos, presupuesto: null, cajero: [], personas: 1, color: "oro", ...extra });

test("lo quitado va a la papelera y vuelve igual, a su sitio por fecha", () => {
  const taxi = gasto("taxi", 2, { nota: "al hotel" });
  const tirado = tirarAPapelera(viaje([gasto("cena", 1), gasto("metro", 3)]), [taxi], ahora);
  assert.equal(tirado.papelera.length, 1);
  assert.equal(tirado.papelera[0].quitadoEl, ahora);
  const vuelto = recuperarGasto(tirado, "taxi");
  assert.deepEqual(vuelto.gastos.map((g) => g.id), ["cena", "taxi", "metro"]);
  assert.deepEqual(vuelto.gastos[1], taxi);
  assert.equal("papelera" in vuelto, false);
});

test("a los treinta días se va, y no caben más de cien", () => {
  const lista = [gasto("a", 1, { quitadoEl: ahora - 29 * DIA }), gasto("b", 1, { quitadoEl: ahora - PAPELERA_DIAS * DIA }), gasto("c")];
  assert.deepEqual(leerPapelera(lista, ahora).map((g) => g.id), ["a"]);
  const muchos = Array.from({ length: 130 }, (_, i) => gasto(`m${i}`));
  assert.equal(tirarAPapelera(viaje([]), muchos, ahora).papelera.length, PAPELERA_MAX);
  assert.deepEqual(leerPapelera("x"), []);
});

test("los días que le quedan", () => {
  assert.equal(diasEnPapelera({ quitadoEl: ahora }, ahora), 30);
  assert.equal(diasEnPapelera({ quitadoEl: ahora - 29.5 * DIA }, ahora), 1);
});

test("si lo deshaces, deja de estar tirado", () => {
  const cena = gasto("cena");
  const tirado = tirarAPapelera(viaje([]), [cena], ahora);
  assert.equal("papelera" in limpiarPapelera({ ...tirado, gastos: [cena] }), false);
  assert.equal(limpiarPapelera(tirado).papelera.length, 1);
});

test("con el viaje lleno se queda en la papelera", () => {
  const lleno = tirarAPapelera(viaje(Array.from({ length: 200 }, (_, i) => gasto(`g${i}`))), [gasto("uno")], ahora);
  assert.equal(recuperarGasto(lleno, "uno"), lleno);
  assert.equal(recuperarGasto(lleno, "otro"), lleno);
});

test("se guarda con el viaje, pero no va al duplicarlo ni al grupo", () => {
  const viajes = leerViajes({ activo: "j", lista: [tirarAPapelera(viaje([gasto("cena")]), [gasto("secreto")], ahora)] });
  assert.equal(viajes.lista[0].papelera.length, 1);
  assert.equal("papelera" in duplicarViaje(viajes, "j", "k").lista[1], false);
  assert.equal(JSON.stringify(crearPaquete(viajes.lista[0])).includes("secreto"), false);
  assert.equal("papelera" in leerViajes({ activo: "j", lista: [viaje([])] }).lista[0], false);
});

test("su foto no se borra y va en la copia, pero no cuenta como gasto por guardar", () => {
  const viajes = { activo: "j", lista: [tirarAPapelera(viaje([]), [gasto("cena")], ahora)] };
  assert.deepEqual(fotosSinGasto(["cena", "otra"], viajes), ["otra"]);
  const copia = leerCopia(JSON.stringify(crearCopia({ viajes }, new Date(), { cena: "data:image/jpeg;base64,AAAA" })));
  assert.deepEqual(Object.keys(copia.tiques), ["cena"]);
  assert.equal(copia.datos.viajes.lista[0].papelera.length, 1);
  assert.equal(estadoCopia(viajes, null).nuevos, 0);
});
