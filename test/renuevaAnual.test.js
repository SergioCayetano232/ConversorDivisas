const { test } = require("node:test");
const assert = require("node:assert");
const { tocaCobrar, avisadosCobros, mensajeCobros, RENUEVA_AVISO_DIAS } = require("../logica.js");

// Se renueva el 16 de enero
const anual = (cambios) => ({ id: "d", nombre: "Dropbox", importe: 119.88, divisa: "USD", to: "EUR", periodo: "anio", alta: "2025-01-16", tasa: 0.9, ...cambios });
const mensual = { id: "n", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2025-01-16", tasa: 0.9 };
const a = (iso, hora = 10) => new Date(`${iso}T${String(hora).padStart(2, "0")}:00`);
const tasas = { EUR: { USD: 0.9 } };

test("las de al año avisan un mes antes, a partir de las nueve", () => {
  assert.equal(RENUEVA_AVISO_DIAS, 30);
  assert.equal(tocaCobrar([anual({})], [], a("2026-12-16")), null);
  assert.equal(tocaCobrar([anual({})], [], a("2026-12-17", 8)), null);
  const [r] = tocaCobrar([anual({})], [], a("2026-12-17"));
  assert.equal(r.renueva, true);
  assert.equal(r.cobro, "2027-01-16");
  assert.equal(r.clave, "d:2027-01-16:renueva");
});

test("una vez: con la clave guardada no vuelve, y la víspera sigue avisando del cobro", () => {
  const [r] = tocaCobrar([anual({})], [], a("2026-12-17"));
  const avisados = avisadosCobros([], [anual({})], [r], "2026-12-17");
  assert.equal(tocaCobrar([anual({})], avisados, a("2026-12-20")), null);
  const [vispera] = tocaCobrar([anual({})], avisados, a("2027-01-15"));
  assert.equal(vispera.renueva, undefined);
});

test("las mensuales, las pausadas y las que están en prueba no", () => {
  assert.equal(tocaCobrar([mensual], [], a("2026-12-20")), null);
  assert.equal(tocaCobrar([anual({ pausada: true })], [], a("2026-12-20")), null);
  // La prueba acaba el 10 de enero: de esa ya avisa la prueba, tres días antes
  assert.equal(tocaCobrar([anual({ alta: "2026-12-10", prueba: "2027-01-10" })], [], a("2026-12-20")), null);
});

test("si coincide con un cobro de mañana, la renovación espera a la siguiente vuelta", () => {
  const otra = { ...mensual, alta: "2025-01-18" };
  const cobros = tocaCobrar([anual({}), otra], [], a("2026-12-17"));
  assert.deepEqual(cobros.map((s) => s.id), ["n"]);
  const avisados = avisadosCobros([], [anual({}), otra], cobros, "2026-12-17");
  assert.deepEqual(tocaCobrar([anual({}), otra], avisados, a("2026-12-17", 11)).map((s) => s.id), ["d"]);
});

test("el mensaje dice cuándo, cuánto y que es el momento de cancelarla", () => {
  const una = mensajeCobros(tocaCobrar([anual({})], [], a("2026-12-17")), tasas, "2026-12-17");
  assert.equal(una.titulo, "🔁 Dropbox se renueva en 30 días");
  assert.match(una.cuerpo, /16 de enero/);
  assert.match(una.cuerpo, /119,88 USD ≈ 107,89 EUR/);
  assert.match(una.cuerpo, /cancelarla/);
  const dos = mensajeCobros(tocaCobrar([anual({}), anual({ id: "o", nombre: "Office", alta: "2025-01-02" })], [], a("2026-12-17")), tasas, "2026-12-17");
  assert.match(dos.titulo, /2 suscripciones/);
  assert.match(dos.cuerpo, /Dropbox \(16 de enero\), Office \(2 de enero\)/);
});
