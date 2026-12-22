const { test } = require("node:test");
const assert = require("node:assert");
const { VACUNAS, leerVacunas, textoVacunas, antesDeSalir, CURRENCIES } = require("../logica.js");

test("lee la orden con y sin divisa", () => {
  assert.deepEqual(leerVacunas("vacunas"), { code: null });
  assert.deepEqual(leerVacunas(" Vacunas brl "), { code: "BRL" });
  assert.deepEqual(leerVacunas("vaccines thb"), { code: "THB" });
  assert.equal(leerVacunas("vacunas xyz"), null);
  assert.equal(leerVacunas("vacunas para brasil"), null);
});

test("todas las de la tabla existen y llevan algo que se sabe decir", () => {
  const codes = new Set(CURRENCIES.map((c) => c.code));
  const sabidas = new Set(["amarilla", "malaria", "tifoidea", "hepatitis", "meningitis"]);
  for (const [code, lista] of Object.entries(VACUNAS)) {
    assert.ok(codes.has(code), code);
    assert.ok(lista.length && lista.every((v) => sabidas.has(v)), code);
  }
});

test("con algo que hacer, manda a pedir cita; sin nada, no", () => {
  const brasil = textoVacunas("BRL");
  assert.match(brasil, /Fiebre amarilla/);
  assert.match(brasil, /Malaria/);
  assert.match(brasil, /Vacunación Internacional/);
  const japon = textoVacunas("JPY");
  assert.match(japon, /Nada especial/);
  assert.doesNotMatch(japon, /Vacunación Internacional/);
  assert.equal(textoVacunas("XYZ"), "");
});

test("en la maleta, detrás de la sanitaria y solo si toca", () => {
  const claves = (alli) => antesDeSalir(alli, "EUR").map((c) => c.clave);
  assert.deepEqual(claves("BRL").slice(0, 3), ["visado", "sanitaria", "vacunas"]);
  assert.ok(!claves("JPY").includes("vacunas"));
  assert.match(antesDeSalir("SAR", "EUR").find((c) => c.clave === "vacunas").texto, /meningitis si vas a La Meca/);
});
