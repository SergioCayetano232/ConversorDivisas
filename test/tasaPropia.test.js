const { test } = require("node:test");
const assert = require("node:assert");
const { TASAS_PROPIAS_MAX, leerTasasPropias, tasaPropia, quitarTasaPropia, ponerTasaPropia, apartePropia, textoTasaPropia } = require("../logica.js");

test("vale para el par y para el par al revés", () => {
  const lista = ponerTasaPropia([], "USD", "ARS", 1200, 1);
  assert.equal(tasaPropia(lista, "USD", "ARS"), 1200);
  assert.equal(tasaPropia(lista, "ARS", "USD"), 1 / 1200);
  assert.equal(tasaPropia(lista, "EUR", "ARS"), null, "con otro par no pinta nada");
});

test("poner otra vez el mismo par la cambia, también puesta al revés", () => {
  let lista = ponerTasaPropia([], "USD", "ARS", 1200, 1);
  lista = ponerTasaPropia(lista, "ARS", "USD", 1 / 1300, 2);
  assert.equal(lista.length, 1);
  assert.ok(Math.abs(tasaPropia(lista, "USD", "ARS") - 1300) < 1e-9);
});

test("la más nueva delante y como mucho seis", () => {
  const codigos = ["ARS", "JPY", "GBP", "MXN", "THB", "TRY", "CHF"];
  const lista = codigos.reduce((l, c, i) => ponerTasaPropia(l, "EUR", c, i + 1, i), []);
  assert.equal(lista.length, TASAS_PROPIAS_MAX);
  assert.equal(lista[0].to, "CHF");
  assert.equal(tasaPropia(lista, "EUR", "ARS"), null, "se va la más vieja");
});

test("quitarla deja el resto como estaba", () => {
  let lista = ponerTasaPropia([], "USD", "ARS", 1200, 1);
  lista = ponerTasaPropia(lista, "EUR", "TRY", 40, 2);
  lista = quitarTasaPropia(lista, "ARS", "USD");
  assert.deepEqual(lista.map((t) => t.to), ["TRY"]);
});

test("una tasa que no vale no se guarda y quita la que hubiera", () => {
  const lista = ponerTasaPropia([], "USD", "ARS", 1200, 1);
  assert.deepEqual(ponerTasaPropia(lista, "USD", "ARS", 0), []);
  assert.deepEqual(ponerTasaPropia(lista, "USD", "ARS", NaN), []);
  assert.deepEqual(ponerTasaPropia([], "USD", "USD", 1), []);
  assert.deepEqual(ponerTasaPropia([], "USD", "XXX", 2), []);
});

test("lo guardado raro o de antes se limpia", () => {
  assert.deepEqual(leerTasasPropias(undefined), []);
  assert.deepEqual(leerTasasPropias([null, { from: "USD", to: "ARS", valor: -1 }, { from: "USD", to: "ARS", valor: 1200 }]),
    [{ from: "USD", to: "ARS", valor: 1200, cuando: 0 }]);
});

// El % de Intl lleva un espacio duro delante.
const plano = (t) => t.replace(/\s/g, " ");

test("cuánto se aparta de la oficial", () => {
  assert.ok(Math.abs(apartePropia(1200, 1000) - 0.2) < 1e-9);
  assert.equal(apartePropia(1200, null), null);
  assert.equal(plano(textoTasaPropia(1200, 1000)), "✋ Tu tasa · +20 % vs. la oficial");
  assert.equal(plano(textoTasaPropia(900, 1000)), "✋ Tu tasa · -10 % vs. la oficial");
  assert.equal(textoTasaPropia(1000.2, 1000), "✋ Tu tasa · como la oficial");
  assert.equal(textoTasaPropia(1200, null), "✋ Tu tasa", "sin la oficial a mano, solo la marca");
});

test("va en la copia de seguridad", () => {
  const { limpiarCopia, CLAVES_COPIA } = require("../logica.js");
  assert.ok(CLAVES_COPIA.includes("tasasPropias"));
  const datos = limpiarCopia({ tasasPropias: [{ from: "USD", to: "ARS", valor: 1200, cuando: 5 }, { from: "USD", valor: 3 }] });
  assert.deepEqual(datos.tasasPropias, [{ from: "USD", to: "ARS", valor: 1200, cuando: 5 }]);
  assert.equal(limpiarCopia({}).tasasPropias, undefined, "una copia vieja no trae ninguna");
});
