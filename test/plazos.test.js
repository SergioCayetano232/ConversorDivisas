const { test } = require("node:test");
const assert = require("node:assert");
const { leerPlazos, textoPlazos } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("el total, la divisa y cuántas cuotas", () => {
  assert.deepEqual(leerPlazos("plazos 1200 usd 12"), { total: 1200, code: "USD", n: 12 });
  assert.deepEqual(leerPlazos("cuotas 1.499,90 gbp en 6 meses"), { total: 1499.9, code: "GBP", n: 6 });
  assert.deepEqual(leerPlazos("installments 600 3"), { total: 600, code: null, n: 3 });
  assert.deepEqual(leerPlazos("plazos 1200 usd"), { total: 1200, code: "USD", n: null });
});

test("lo que no cuadra, nada", () => {
  for (const t of ["plazos", "plazos hola", "plazos 1200 xyz 12", "plazos 1200 usd 1", "plazos 1200 usd 61", "1200 usd 12", undefined]) {
    assert.equal(leerPlazos(t), null, String(t));
  }
});

test("la cuota, lo de hoy y lo que baila", () => {
  ponerIdioma("es");
  // Con un 2 % al mes, la última (k = 11) puede ir un 2 %·√11 ≈ 6,8 % arriba.
  const texto = textoPlazos({ total: 1200, n: 12 }, "USD", "EUR", 0.9, { pct: 0.02 });
  assert.match(texto, /^🇺🇸 🗓️ 1\.200,00 USD · 12 cuotas de 100,00 USD · hoy ≈ 90,00 EUR al mes, 1\.080,00 EUR en total · Si el USD se mueve como suele, el total irá de ([\d.,]+) a ([\d.,]+) EUR 8 de cada 10 veces$/);
  const [, bajo, alto] = texto.match(/irá de ([\d.,]+) a ([\d.,]+)/).map((x) => Number(String(x).replace(/\./g, "").replace(",", ".")));
  assert.ok(bajo < 1080 && alto > 1080 && alto - 1080 > 1080 - bajo, `${bajo} ${alto}`);
  assert.ok(alto < 1080 * 1.068, String(alto));
});

test("sin serie, sin conexión o en la tuya, lo que se pueda", () => {
  ponerIdioma("es");
  assert.ok(!textoPlazos({ total: 1200, n: 12 }, "USD", "EUR", 0.9, null).includes("suele"));
  assert.equal(textoPlazos({ total: 1200, n: 12 }, "USD", "EUR", null), "🇺🇸 🗓️ 1.200,00 USD · 12 cuotas de 100,00 USD");
  assert.equal(textoPlazos({ total: 600, n: 3 }, "EUR", "EUR", 1, { pct: 0.02 }), "🇪🇺 🗓️ 600,00 EUR · 3 cuotas de 200,00 EUR");
  assert.match(textoPlazos({ total: 600, n: null }, "EUR", "EUR", 1), /¿En cuántas cuotas\?/);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.match(textoPlazos({ total: 1200, n: 12 }, "USD", "EUR", 0.9, { pct: 0.02 }), /12 payments of 100\.00 USD · today ≈ 90\.00 EUR a month, 1,080\.00 EUR in all · If the USD moves as usual/);
  ponerIdioma("es");
});
