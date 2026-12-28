const { test } = require("node:test");
const assert = require("node:assert");
const { tocaTanabata, TANZAKU_TONOS, crearTanzaku, anguloTanzaku, crearViaLactea, encuentroEstrellas, tocaLuciernagas } = require("../logica.js");

test("solo el 7 de julio, una vez", () => {
  assert.equal(tocaTanabata("2027-07-07", null), true);
  assert.equal(tocaTanabata("2027-07-07", "2027-07-07"), false);
  assert.equal(tocaTanabata("2027-07-06", null), false);
  assert.equal(tocaTanabata("2027-08-07", null), false);
  assert.equal(tocaTanabata("hola", null), false);
  assert.equal(tocaLuciernagas("2027-07-07", null), true);
});

test("las tiras, repartidas por la rama y sin repetir color al lado", () => {
  const tiras = crearTanzaku(8, 340, () => 0.4);
  assert.ok(tiras.every((t, i) => i === 0 || t.x > tiras[i - 1].x));
  assert.ok(tiras.every((t) => t.x > 0 && t.x < 340));
  assert.ok(tiras.every((t, i) => i === 0 || t.tono !== tiras[i - 1].tono));
  assert.ok(tiras.every((t) => t.tono >= 0 && t.tono < TANZAKU_TONOS));
});

test("sin viento se mecen poco, y con viento todas hacia el mismo lado", () => {
  for (let fase = 0; fase < 6.3; fase += 0.3) {
    assert.ok(Math.abs(anguloTanzaku({ fase }, 0, 0)) <= 0.08);
    assert.ok(anguloTanzaku({ fase }, 0, 1) > 0.1);
  }
});

test("el río va en diagonal, subiendo hacia la derecha", () => {
  const izquierda = crearViaLactea(1, 340, 600, () => 0)[0];
  const derecha = crearViaLactea(1, 340, 600, () => 0.999)[0];
  assert.ok(derecha.x > izquierda.x && derecha.y < izquierda.y);
});

test("las dos estrellas salen de cada orilla y se juntan al final", () => {
  const empiezan = encuentroEstrellas(0, 340, 6);
  assert.ok(empiezan.orihime < 340 / 4 && empiezan.hikoboshi > (340 * 3) / 4);
  assert.equal(empiezan.juntas, false);
  const acaban = encuentroEstrellas(6, 340, 6);
  assert.equal(acaban.juntas, true);
  assert.equal(acaban.llega, 1);
  assert.ok(Math.abs(acaban.hikoboshi - acaban.orihime) < 340 * 0.1);
  assert.deepEqual(encuentroEstrellas(9, 340, 6), acaban);
});
