const { test } = require("node:test");
const assert = require("node:assert");
const { mejorMesTasa, textoMesTasa } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// Un dato por día durante cinco años, desde el 20 de diciembre de 2021.
function serie(valorDe) {
  const puntos = [];
  for (let d = 0; d < 1825; d += 1) {
    const fecha = new Date(2021, 11, 20 + d);
    const iso = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
    puntos.push({ fecha: iso, valor: valorDe(d, fecha.getMonth()) });
  }
  return puntos;
}

// Un paseo al azar que siempre sale igual, sin nada de estación.
function alAzar() {
  let semilla = 7;
  let v = 1;
  return serie(() => {
    semilla = (semilla * 16807) % 2147483647;
    v *= 1 + (semilla / 2147483647 - 0.5) * 0.01;
    return v;
  });
}

test("con menos de dos años no digo nada", () => {
  assert.equal(mejorMesTasa(serie(() => 1).slice(0, 500)), null);
  assert.equal(mejorMesTasa([]), null);
  assert.equal(mejorMesTasa(null), null);
});

test("marzo sale mejor aunque la tasa suba los cinco años", () => {
  const r = mejorMesTasa(serie((d, mes) => (1 + d * 0.0002) * (mes === 2 ? 1.01 : 1)));
  assert.equal(r.mejor, 2);
  assert.equal(r.igual, false);
  assert.equal(r.azar, false);
  assert.ok(r.ventaja > 0.008 && r.ventaja < 0.012, String(r.ventaja));
});

test("sin estación, lo que sale es azar y lo digo", () => {
  const r = mejorMesTasa(alAzar());
  assert.equal(r.azar, true);
  assert.equal(r.igual, true);
  ponerIdioma("es");
  assert.match(textoMesTasa(r), /^Ningún mes sale mejor de verdad: lo que va de uno a otro \(hasta un 2,3\s%\) es azar$/);
});

test("con la tasa plana, da igual el mes", () => {
  const r = mejorMesTasa(serie(() => 1.1));
  assert.equal(r.igual, true);
  assert.equal(textoMesTasa(r), "En estos 5 años, da igual el mes en que cambies");
});

test("el texto, en los dos idiomas", () => {
  const r = mejorMesTasa(serie((d, mes) => (1 + d * 0.0002) * (mes === 2 ? 1.01 : 1)));
  ponerIdioma("es");
  assert.match(textoMesTasa(r), /^En marzo suele darte un 1\s% más que en /);
  ponerIdioma("en");
  assert.match(textoMesTasa(r), /^March tends to get you 1\s?% more than /);
  ponerIdioma("es");
});
