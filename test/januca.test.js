const { test } = require("node:test");
const assert = require("node:assert");
const { nocheJanuca, tocaJanuca, velasJanuca, JANUCA_NOCHES, tocaNieve } = require("../logica.js");

test("cuenta la noche desde la primera vela, de 1 a 8", () => {
  assert.equal(nocheJanuca("2027-12-24"), 1);
  assert.equal(nocheJanuca("2027-12-26"), 3);
  assert.equal(nocheJanuca("2027-12-31"), 8);
  assert.equal(nocheJanuca("2026-12-11"), 8);
  assert.equal(nocheJanuca("2028-12-12"), 1);
  assert.equal(nocheJanuca("2027-12-23"), null);
  assert.equal(nocheJanuca("2028-01-01"), null);
  assert.equal(nocheJanuca("2029-12-01"), null);
  assert.equal(nocheJanuca("hola"), null);
});

test("sale una vez al día, y siempre con la nieve debajo", () => {
  assert.equal(tocaJanuca("2027-12-26", null), true);
  assert.equal(tocaJanuca("2027-12-26", "2027-12-26"), false);
  assert.equal(tocaJanuca("2027-12-20", null), false);
  assert.ok(["2026-12-04", "2027-12-24", "2028-12-19"].every((d) => tocaNieve(d, null)));
});

test("las velas, colocadas desde la derecha y encendidas desde la nueva", () => {
  assert.deepEqual(velasJanuca(1), [7]);
  assert.deepEqual(velasJanuca(3), [5, 6, 7]);
  assert.deepEqual(velasJanuca(JANUCA_NOCHES), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(velasJanuca(0), []);
  assert.deepEqual(velasJanuca(9), []);
});
