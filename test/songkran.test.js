const { test } = require("node:test");
const assert = require("node:assert");
const { tocaSongkran, crearChorros, puntoChorro, crearSalpicadura, tocaPetalos, tocaPascua } = require("../logica.js");

test("del 13 al 15 de abril, una vez al día", () => {
  assert.equal(tocaSongkran("2027-04-13", null), true);
  assert.equal(tocaSongkran("2027-04-15", null), true);
  assert.equal(tocaSongkran("2027-04-14", "2027-04-14"), false);
  assert.equal(tocaSongkran("2027-04-12", null), false);
  assert.equal(tocaSongkran("2027-04-16", null), false);
  assert.equal(tocaSongkran("2027-05-14", null), false);
  assert.equal(tocaSongkran("hola", null), false);
  // Cae con los pétalos, y en 2028 también en Semana Santa: va en su lugar.
  assert.equal(tocaPetalos("2027-04-14", null), true);
  assert.equal(tocaPascua("2028-04-14", null), true);
});

test("los chorros entran por un lado y por otro, unos detrás de otros", () => {
  const chorros = crearChorros(6, 400, 600, () => 0.5);
  assert.deepEqual(chorros.map((c) => c.lado), [1, -1, 1, -1, 1, -1]);
  assert.ok(chorros.every((c, k) => k === 0 || c.sale > chorros[k - 1].sale));
  assert.ok(chorros.every((c) => c.y0 > 0 && c.y0 < 600 && c.alcance < 400));
});

test("el agua sale del borde, sube y cae dentro un poco más abajo", () => {
  const izquierda = { lado: 1, y0: 300, alcance: 200, alto: 100 };
  assert.deepEqual(puntoChorro(izquierda, 0, 400), { x: 0, y: 300 });
  const medio = puntoChorro(izquierda, 0.5, 400);
  assert.ok(medio.y < 300 - 80);
  const fin = puntoChorro(izquierda, 1, 400);
  assert.equal(fin.x, 200);
  assert.ok(fin.y > 300);
  assert.equal(puntoChorro({ ...izquierda, lado: -1 }, 0, 400).x, 400);
  assert.equal(puntoChorro({ ...izquierda, lado: -1 }, 1, 400).x, 200);
});

test("la salpicadura salta hacia arriba, y las gotas gordas menos", () => {
  const gotas = crearSalpicadura(30);
  assert.ok(gotas.every((g) => g.vy < 0));
  const [gorda] = crearSalpicadura(1, () => 0);
  const [fina] = crearSalpicadura(1, () => 0.99);
  assert.ok(Math.hypot(fina.vx, fina.vy) > Math.hypot(gorda.vx, gorda.vy) && fina.tam < gorda.tam);
});
