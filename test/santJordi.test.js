const { test } = require("node:test");
const assert = require("node:assert");
const { tocaSantJordi, crecerRosa, PAGINA_S, vueltaPagina, tocaPetalos, tocaPascua } = require("../logica.js");

test("solo el 23 de abril, una vez", () => {
  assert.equal(tocaSantJordi("2027-04-23", null), true);
  assert.equal(tocaSantJordi("2027-04-23", "2027-04-23"), false);
  assert.equal(tocaSantJordi("2027-04-22", null), false);
  assert.equal(tocaSantJordi("2027-05-23", null), false);
  assert.equal(tocaSantJordi("hola", null), false);
  // Con los pétalos siempre, y en 2038 en plena Semana Santa: va en su lugar.
  assert.equal(tocaPetalos("2027-04-23", null), true);
  assert.equal(tocaPascua("2038-04-23", null), true);
});

test("la rosa crece por orden: tallo, hojas y luego se abre", () => {
  assert.deepEqual(crecerRosa(0), { tallo: 0, hojas: 0, abre: 0 });
  const temprano = crecerRosa(0.7);
  assert.ok(temprano.tallo > 0 && temprano.hojas === 0 && temprano.abre === 0);
  const medio = crecerRosa(1.6);
  assert.ok(medio.tallo === 1 && medio.hojas > 0 && medio.abre > 0 && medio.abre < 1);
  assert.deepEqual(crecerRosa(10), { tallo: 1, hojas: 1, abre: 1 });
});

test("la página pasa de 0 a 1 y luego ya no se está pasando", () => {
  assert.equal(vueltaPagina(5, null), null);
  assert.equal(vueltaPagina(4.9, 5), null);
  assert.equal(vueltaPagina(5, 5), 0);
  assert.ok(Math.abs(vueltaPagina(5 + PAGINA_S / 2, 5) - 0.5) < 1e-9);
  assert.ok(vueltaPagina(5 + PAGINA_S * 0.9, 5) > 0.9);
  assert.equal(vueltaPagina(5 + PAGINA_S, 5), null);
});
