const { test } = require("node:test");
const assert = require("node:assert");
const { efectivoADeclarar, efectivoQueda } = require("../logica.js");

const aEur = { EUR: 1, USD: 0.934, JPY: 0.00578 };

test("suma todas las divisas en euros y avisa desde 10.000", () => {
  const r = efectivoADeclarar([{ divisa: "USD", queda: 6000 }, { divisa: "JPY", queda: 800000 }], aEur);
  assert.ok(Math.abs(r.euros - (6000 * 0.934 + 800000 * 0.00578)) < 1e-6);
  assert.equal(r.limite, 10000);
  assert.ok(efectivoADeclarar([{ divisa: "EUR", queda: 10000 }], aEur));
  assert.equal(efectivoADeclarar([{ divisa: "EUR", queda: 9999.99 }], aEur), null);
});

test("cuenta lo que te queda, no lo que sacaste", () => {
  const cuentas = efectivoQueda(
    [{ id: "a", cantidad: 12000, divisa: "USD", cuando: 1 }],
    [{ from: "USD", cantidad: 3000, pago: "efectivo" }],
  );
  assert.equal(efectivoADeclarar(cuentas, aEur), null);
});

test("sin la tasa de alguna, o con la cartera en negativo, no me la juego", () => {
  assert.equal(efectivoADeclarar([{ divisa: "THB", queda: 500000 }, { divisa: "EUR", queda: 20000 }], aEur), null);
  assert.equal(efectivoADeclarar([{ divisa: "EUR", queda: 20000 }], null), null);
  assert.ok(efectivoADeclarar([{ divisa: "EUR", queda: 20000 }, { divisa: "THB", queda: -50 }], aEur));
  assert.equal(efectivoADeclarar([], aEur), null);
});
