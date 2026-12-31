const { test } = require("node:test");
const assert = require("node:assert");
const { DENGUE, MALARIA_DONDE, leerMosquitos, pasosMosquitos, isValidCode, VACUNAS, leerVacunas, textoVacunas, antesDeSalir, CURRENCIES } = require("../logica.js");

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

test("mosquitos: lee la orden con y sin divisa", () => {
  for (const t of ["mosquitos", "Repelente", "dengue", "malaria", "mosquitos 3"]) assert.deepEqual(leerMosquitos(t), { code: null }, t);
  assert.deepEqual(leerMosquitos("mosquitoes thb"), { code: "THB" });
  for (const t of ["mosquitos xyz", "mosquitera", "cena mosquito", "", undefined]) assert.equal(leerMosquitos(t), null, String(t));
});

test("mosquitos: cada divisa en una sola lista y con su texto en los dos idiomas", () => {
  const todas = Object.values(DENGUE).flat();
  assert.equal(new Set(todas).size, todas.length);
  for (const code of [...todas, ...MALARIA_DONDE]) assert.ok(isValidCode(code), code);
  for (const idioma of ["en", "es"]) {
    ponerIdioma(idioma);
    for (const { code } of CURRENCIES) for (const p of pasosMosquitos(code)) assert.doesNotMatch(p, /undefined|mosquitos\./, code);
  }
});

test("mosquitos: donde hay malaria en las vacunas, aquí también sale", () => {
  ponerIdioma("es");
  for (const code of Object.keys(VACUNAS).filter((c) => VACUNAS[c].includes("malaria"))) assert.match(pasosMosquitos(code)[0], /Malaria/, code);
  assert.match(pasosMosquitos("THB")[0], /Dengue: habitual · Malaria: .*Myanmar/);
  assert.doesNotMatch(pasosMosquitos("SGD")[0], /Malaria/);
  assert.match(pasosMosquitos("KHR")[0], /Sin datos contrastados.*Malaria en algunas zonas/);
  assert.deepEqual(pasosMosquitos("XYZ"), []);
});
