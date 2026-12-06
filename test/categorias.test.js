const { test } = require("node:test");
const assert = require("node:assert");
const { CATEGORIAS, adivinarCategoria, desglose, categoriaDelDia, trozosBarraDia } = require("../logica.js");

test("adivina por el concepto, con tildes o sin ellas", () => {
  assert.equal(adivinarCategoria("Cena en el puerto"), "comida");
  assert.equal(adivinarCategoria("café"), "comida");
  assert.equal(adivinarCategoria("Taxi al aeropuerto"), "transporte");
  assert.equal(adivinarCategoria("Hotel Ritz"), "alojamiento");
  assert.equal(adivinarCategoria("Entradas museo"), "ocio");
  assert.equal(adivinarCategoria("Regalo para mamá"), "compras");
  assert.equal(adivinarCategoria("dinner"), "comida");
  assert.equal(adivinarCategoria("train to Paris"), "transporte");
});

test("las palabras cortas no se cuelan dentro de otras", () => {
  assert.equal(adivinarCategoria("barco a la isla"), "transporte", "barco no es bar");
  assert.equal(adivinarCategoria("algo barato"), null, "barato tampoco");
  assert.equal(adivinarCategoria("bar de tapas"), "comida");
  assert.equal(adivinarCategoria("superhéroe"), null);
});

test("sin pistas no se inventa nada", () => {
  assert.equal(adivinarCategoria(""), null);
  assert.equal(adivinarCategoria(undefined), null);
  assert.equal(adivinarCategoria("cosas"), null);
});

test("lo que adivina es siempre una categoría que existe", () => {
  for (const c of ["cena", "taxi", "hotel", "museo", "tienda"]) assert.ok(CATEGORIAS.includes(adivinarCategoria(c)));
});

const g = (valor, categoria, to = "EUR") => ({ id: `${valor}${categoria}`, from: "USD", to, cantidad: valor, valor, concepto: "", cuando: 0, categoria });

test("el desglose va de lo que más a lo que menos, con su parte", () => {
  const d = desglose([g(30, "comida"), g(60, "alojamiento"), g(10, "comida")]);
  assert.deepEqual(d.map((x) => x.categoria), ["alojamiento", "comida"]);
  assert.equal(d[0].total, 60);
  assert.equal(d[1].total, 40);
  assert.equal(d[0].fraccion, 0.6);
  assert.equal(d[0].to, "EUR");
});

test("solo cuenta la divisa que más suma", () => {
  const d = desglose([g(100, "comida"), g(5, "ocio", "USD")]);
  assert.deepEqual(d.map((x) => x.categoria), ["comida"]);
});

test("sin gastos no hay desglose", () => {
  assert.deepEqual(desglose([]), []);
});

test("la categoría que manda en el día", () => {
  const g = (valor, categoria, to = "EUR") => ({ id: String(Math.random()), from: "JPY", to, cantidad: valor * 160, valor, concepto: "", cuando: 1, categoria });
  assert.equal(categoriaDelDia([g(40, "comida"), g(10, "transporte"), g(15, "comida")]).categoria, "comida");
  assert.equal(categoriaDelDia([g(40, "comida"), g(15, "comida")]).fraccion, 1);
  assert.equal(categoriaDelDia([g(40, "comida")]), null, "con uno ya lo dice su icono");
  assert.equal(categoriaDelDia([g(20, "comida"), g(20, "ocio")]), null, "empate, ninguna");
  // Los dólares no cuentan: la del día es la de la divisa que más suma.
  assert.equal(categoriaDelDia([g(50, "ocio", "USD"), g(30, "comida"), g(80, "transporte")]).categoria, "transporte");
});

test("la barrita del día va en trozos por categoría, el más grande primero", () => {
  const trozos = trozosBarraDia([g(10, "transporte"), g(30, "comida"), g(10, "comida")]);
  assert.deepEqual(trozos.map((t) => t.categoria), ["comida", "transporte"]);
  assert.equal(trozos[0].parte, 0.8);
  assert.equal(trozos[1].parte, 0.2);
});

test("las devoluciones no descuadran los trozos", () => {
  const trozos = trozosBarraDia([g(30, "comida"), g(10, "compras"), g(-10, "compras")]);
  assert.equal(trozos.reduce((s, t) => s + t.parte, 0), 1);
  assert.deepEqual(trozos.map((t) => t.categoria), ["comida", "compras"]);
});

test("un día con solo devoluciones no tiene trozos", () => {
  assert.deepEqual(trozosBarraDia([g(-10, "compras")]), []);
  assert.deepEqual(trozosBarraDia([]), []);
});
