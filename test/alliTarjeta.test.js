const { test } = require("node:test");
const assert = require("node:assert");
const { comoAlliEnTarjeta } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("el precio de fuera, escrito como allí y con su idioma", () => {
  ponerIdioma("es");
  const t = comoAlliEnTarjeta({ cantidad: 300, from: "THB", to: "EUR" });
  assert.equal(t.texto, new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(300));
  assert.equal(t.lang, "th-TH");
  assert.equal(t.rtl, false);
  assert.match(t.titulo, /Pulsa para oírlo/);
});

test("pasado de cien sin céntimos; en árabe, de derecha a izquierda", () => {
  assert.doesNotMatch(comoAlliEnTarjeta({ cantidad: 84000.4, from: "JPY", to: "EUR" }).texto, /[.,]4/);
  assert.equal(comoAlliEnTarjeta({ cantidad: 120, from: "MAD", to: "EUR" }).rtl, true);
});

test("ya en tu divisa, en euros o sin cantidad, nada", () => {
  assert.equal(comoAlliEnTarjeta({ cantidad: 20, from: "USD", to: "USD" }), null);
  assert.equal(comoAlliEnTarjeta({ cantidad: 20, from: "EUR", to: "USD" }), null);
  assert.equal(comoAlliEnTarjeta({ cantidad: 0, from: "JPY", to: "EUR" }), null);
});
