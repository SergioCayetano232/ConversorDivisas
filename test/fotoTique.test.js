const { test } = require("node:test");
const assert = require("node:assert");
const { medidasFoto, fotosSinGasto, FOTO_LADO, galeriaTiques } = require("../logica.js");

test("la foto se reduce por el lado largo y no se agranda", () => {
  assert.deepEqual(medidasFoto(4032, 3024), { ancho: FOTO_LADO, alto: 1200 });
  assert.deepEqual(medidasFoto(3024, 4032), { ancho: 1200, alto: FOTO_LADO });
  assert.deepEqual(medidasFoto(800, 600), { ancho: 800, alto: 600 });
  assert.deepEqual(medidasFoto(1000, 500, 100), { ancho: 100, alto: 50 });
});

test("sin medidas no hay foto", () => {
  assert.equal(medidasFoto(0, 100), null);
  assert.equal(medidasFoto(NaN, 100), null);
  assert.equal(medidasFoto(100), null);
});

test("las fotos sin gasto, mirando todos los viajes", () => {
  const viajes = {
    lista: [{ gastos: [{ id: "a" }], empresa: [{ id: "e" }] }, { gastos: [{ id: "b" }] }],
    archivados: [{ gastos: [{ id: "c" }] }],
  };
  assert.deepEqual(fotosSinGasto(["a", "b", "c", "e", "x", "y"], viajes), ["x", "y"]);
  assert.deepEqual(fotosSinGasto(["x", "y"], viajes, ["y"]), ["x"], "lo que se puede deshacer aún es suyo");
  assert.deepEqual(fotosSinGasto(["a"], { lista: [] }), ["a"]);
  assert.deepEqual(fotosSinGasto([], viajes), []);
});

const gastoT = (id, cuando, valor) => ({ id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: id, cuando, categoria: "comida", pago: "tarjeta" });

test("la galería, del más nuevo al más viejo y con los de empresa marcados", () => {
  const g = galeriaTiques([gastoT("a", 1, 10), gastoT("b", 3, 5), gastoT("c", 2, 7)], [gastoT("e", 2.5, 20), gastoT("f", 4, 9)], new Set(["a", "b", "e"]));
  assert.deepEqual(g.fotos.map((f) => [f.gasto.id, f.empresa]), [["b", false], ["e", true], ["a", false]]);
  assert.deepEqual(g.totales, [{ to: "EUR", total: 35 }]);
  assert.equal(g.faltanEmpresa, 1);
});

test("sin ninguna foto no hay galería", () => {
  assert.equal(galeriaTiques([gastoT("a", 1, 10)], undefined, new Set(["z"])), null);
  assert.equal(galeriaTiques([], [], new Set()), null);
});
