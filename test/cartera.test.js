const { test } = require("node:test");
const assert = require("node:assert");
const { contarCartera, FAJO_MAX, fajoCartera, cuadrarCartera, gastoSinApuntar, efectivoQueda } = require("../logica.js");

test("suma los billetes por lo que vale cada uno, y lo suelto", () => {
  assert.equal(contarCartera({ 1000: 3, 5000: 1, 10000: 2 }, 740), 28740);
  assert.equal(contarCartera({ 20: 2, 5: 1 }, 1.35), 46.35);
  assert.equal(contarCartera({}), 0);
});

test("lo raro no suma", () => {
  assert.equal(contarCartera({ 1000: -2, 5000: 1.5, 10000: "2" }, -3), 0);
  assert.equal(contarCartera(null, NaN), 0);
});

test("cuadra, falta o sobra contra lo apuntado", () => {
  assert.deepEqual(cuadrarCartera(28740, 30000, "JPY"), { tipo: "falta", diferencia: 1260 });
  assert.deepEqual(cuadrarCartera(31000, 30000, "JPY"), { tipo: "sobra", diferencia: 1000 });
  assert.deepEqual(cuadrarCartera(30000, 30000, "JPY"), { tipo: "cuadra", diferencia: 0 });
});

test("lo de menos de la moneda más pequeña no cuenta", () => {
  assert.equal(cuadrarCartera(29999.5, 30000, "JPY").tipo, "cuadra", "medio yen no existe");
  assert.equal(cuadrarCartera(49.97, 50, "CHF").tipo, "cuadra", "en Suiza no hay de 1 céntimo");
  assert.equal(cuadrarCartera(49.9, 50, "CHF").tipo, "falta");
  assert.equal(cuadrarCartera(49.99, 50, "XAF").tipo, "falta", "sin monedas conocidas, al céntimo");
});

test("lo que falta va como gasto en efectivo y sale de la cartera", () => {
  const gasto = gastoSinApuntar({ id: "g", cuando: 5, divisa: "JPY", to: "EUR", cantidad: 1260, tasa: 0.00625 });
  assert.equal(gasto.concepto, "Sin apuntar");
  assert.equal(gasto.categoria, "otros");
  assert.equal(gasto.pago, "efectivo");
  assert.equal(gasto.comision, 0);
  assert.equal(gasto.valor, 7.88);
  const [cuenta] = efectivoQueda([{ id: "r", cantidad: 30000, divisa: "JPY", cuando: 1 }], [gasto]);
  assert.equal(cuenta.queda, 28740);
});

test("sin tasa o sin cantidad, nada", () => {
  assert.equal(gastoSinApuntar({ id: "g", cuando: 5, divisa: "JPY", to: "EUR", cantidad: 1260, tasa: null }), null);
  assert.equal(gastoSinApuntar({ id: "g", cuando: 5, divisa: "JPY", to: "EUR", cantidad: 0, tasa: 0.006 }), null);
});

test("el montón de billetes: asoma uno menos de los que llevas, hasta cinco", () => {
  assert.deepEqual(fajoCartera(0), []);
  assert.deepEqual(fajoCartera(1), []);
  assert.equal(fajoCartera(3).length, 2);
  assert.equal(fajoCartera(40).length, FAJO_MAX);
  assert.deepEqual(fajoCartera(undefined), []);
  // Al sumar uno, los de antes se quedan donde estaban.
  assert.deepEqual(fajoCartera(4).slice(0, 2), fajoCartera(3));
});
