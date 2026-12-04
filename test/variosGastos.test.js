const { test } = require("node:test");
const assert = require("node:assert");
const {
  crearGasto, moverGasto, GASTOS_MAX, alternarVarios, rangoVarios, resumenVarios, recategorizarVarios, deshacerCategorias,
  quitarVarios, devolverVarios, moverVarios,
} = require("../logica.js");

const gasto = (id, valor = 10, extra = {}) => crearGasto({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Taxi", cuando: Date.now(), categoria: "transporte", ...extra,
});
const lista = () => [gasto("a"), gasto("b", 25), gasto("c", 5), gasto("d", 40)];
const ids = (l) => l.map((g) => g.id);

test("marcar y desmarcar, en el orden en que los eliges", () => {
  let e = alternarVarios([], "c");
  e = alternarVarios(e, "a");
  assert.deepEqual(e, ["c", "a"]);
  assert.deepEqual(alternarVarios(e, "c"), ["a"]);
});

test("con Shift se marca todo el tramo, hacia arriba o hacia abajo", () => {
  const orden = ["a", "b", "c", "d"];
  assert.deepEqual(rangoVarios(["a"], orden, "a", "c"), ["a", "b", "c"]);
  assert.deepEqual(rangoVarios(["d"], orden, "d", "b"), ["d", "b", "c"]);
  assert.deepEqual(rangoVarios(["b"], orden, "b", "b"), ["b"], "el mismo no se desmarca");
  assert.deepEqual(rangoVarios([], orden, "z", "c"), ["c"], "sin uno de partida es marcar uno");
});

test("cuántos y cuánto suman", () => {
  assert.deepEqual(resumenVarios(lista(), ["b", "d"]), { n: 2, total: 65, to: "EUR" });
  assert.deepEqual(resumenVarios(lista(), []), { n: 0, total: null, to: null });
  const mezcla = [...lista(), gasto("u", 10, { to: "USD" })];
  assert.deepEqual(resumenVarios(mezcla, ["a", "u"]), { n: 2, total: null, to: null }, "en dos divisas no se suman");
});

test("cambiar la categoría de varios, y deshacerlo", () => {
  const antes = [gasto("a"), gasto("b", 25, { categoria: "comida" }), gasto("c")];
  const { lista: nueva, antes: eran } = recategorizarVarios(antes, ["a", "b"], "ocio");
  assert.deepEqual(nueva.map((g) => g.categoria), ["ocio", "ocio", "transporte"]);
  assert.deepEqual(eran, [{ id: "a", categoria: "transporte" }, { id: "b", categoria: "comida" }]);
  assert.deepEqual(deshacerCategorias(nueva, eran).map((g) => g.categoria), ["transporte", "comida", "transporte"]);
});

test("los que ya eran de esa categoría no cuentan como cambiados", () => {
  const antes = lista();
  const r = recategorizarVarios(antes, ["a", "b"], "transporte");
  assert.equal(r.lista, antes);
  assert.deepEqual(r.antes, []);
  assert.equal(recategorizarVarios(antes, ["a"], "inventada").lista, antes);
  assert.equal(recategorizarVarios(antes, ["a"], "p-buceo").lista[0].categoria, "p-buceo", "las tuyas también valen");
});

test("quitar varios y que deshacer los deje cada uno en su sitio", () => {
  const { lista: quedan, quitados } = quitarVarios(lista(), ["d", "b"]);
  assert.deepEqual(ids(quedan), ["a", "c"]);
  assert.deepEqual(quitados.map((q) => [q.gasto.id, q.indice]), [["b", 1], ["d", 3]]);
  assert.deepEqual(ids(devolverVarios(quedan, quitados)), ["a", "b", "c", "d"]);
  assert.deepEqual(ids(devolverVarios(quedan, [...quitados].reverse())), ["a", "b", "c", "d"], "da igual el orden");
});

test("si mientras tanto apuntas otro, vuelven igual y el nuevo se queda", () => {
  const { lista: quedan, quitados } = quitarVarios(lista(), ["a", "c"]);
  const conOtro = [gasto("n"), ...quedan];
  assert.deepEqual(ids(devolverVarios(conOtro, quitados)), ["a", "n", "c", "b", "d"]);
});

const viajes = (gastosLisboa = [gasto("x")]) => ({
  activo: "japon",
  lista: [
    { id: "japon", nombre: "Japón", gastos: lista() },
    { id: "lisboa", nombre: "Lisboa", gastos: gastosLisboa },
  ],
});

test("mover varios a otro viaje, y volverlos uno a uno al revés", () => {
  const { viajes: ida, movidos } = moverVarios(viajes(), ["b", "d"], "japon", "lisboa");
  assert.deepEqual(ids(ida.lista[0].gastos), ["a", "c"]);
  assert.equal(ida.lista[1].gastos.length, 3);
  assert.deepEqual(movidos.map((m) => m.gasto.id), ["b", "d"]);
  const vuelta = [...movidos].reverse()
    .reduce((v, { gasto: g, indice }) => moverGasto(v, g.id, "lisboa", "japon", indice), ida);
  assert.deepEqual(ids(vuelta.lista[0].gastos), ["a", "b", "c", "d"]);
  assert.deepEqual(ids(vuelta.lista[1].gastos), ["x"]);
});

test("si el otro viaje se llena, los que no caben se quedan", () => {
  const casiLleno = Array.from({ length: GASTOS_MAX - 1 }, (_, i) => gasto(`l${i}`));
  const { viajes: ida, movidos } = moverVarios(viajes(casiLleno), ["a", "b"], "japon", "lisboa");
  assert.deepEqual(movidos.map((m) => m.gasto.id), ["a"]);
  assert.deepEqual(ids(ida.lista[0].gastos), ["b", "c", "d"]);
});

test("a un viaje que no existe no se mueve nada", () => {
  const antes = viajes();
  const r = moverVarios(antes, ["a"], "japon", "marte");
  assert.equal(r.viajes, antes);
  assert.deepEqual(r.movidos, []);
});
