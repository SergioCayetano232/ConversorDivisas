const { test } = require("node:test");
const assert = require("node:assert");
const { marcaTasa, textoMarcaTasa, MARCA_TASA_DIAS, sumarDiasIso } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

// Un punto al día desde el 1 ene 2024, con los valores que le pases.
const serie = (valores) => valores.map((valor, i) => ({ fecha: sumarDiasIso("2024-01-01", i), valor }));

test("la más alta desde la última vez que estuvo así", () => {
  const v = Array(400).fill(1);
  v[10] = 1.3;
  v[399] = 1.2;
  const m = marcaTasa(serie(v));
  assert.deepEqual(m, { tipo: "alta", desde: "2024-01-11", dias: 389 });
});

test("si nunca estuvo así, abarca toda la serie", () => {
  const v = Array(1827).fill(1);
  v[1826] = 0.8;
  const m = marcaTasa(serie(v));
  assert.equal(m.tipo, "baja");
  assert.equal(m.desde, null);
  assert.equal(m.dias, 1826);
  ponerIdioma("es");
  assert.equal(textoMarcaTasa(m), "Mín. en 5 años");
  assert.match(textoMarcaTasa(m, { largo: true }), /^La tasa más baja en 5 años/);
  ponerIdioma("en");
  assert.equal(textoMarcaTasa(m), "5-year low");
  assert.match(textoMarcaTasa(m, { largo: true }), /^A 5-year low/);
  ponerIdioma("es");
});

test("por debajo de tres meses no es noticia; igual que ayer tampoco", () => {
  const v = Array(200).fill(1);
  v[150] = 1.5;
  v[199] = 1.4;
  assert.equal(marcaTasa(serie(v)), null);
  assert.equal(marcaTasa(serie(Array(200).fill(1))), null);
  const corta = Array(MARCA_TASA_DIAS).fill(1);
  corta.push(2);
  assert.equal(marcaTasa(serie(corta)).dias, MARCA_TASA_DIAS);
  corta.shift();
  assert.equal(marcaTasa(serie(corta)), null);
});

test("al revés, la alta pasa a ser la baja", () => {
  const v = Array(400).fill(1);
  v[399] = 1.2;
  assert.equal(marcaTasa(serie(v)).tipo, "alta");
  assert.equal(marcaTasa(serie(v), true).tipo, "baja");
});

test("el texto corto con el mes, y menos de un año en meses", () => {
  ponerIdioma("es");
  assert.equal(textoMarcaTasa({ tipo: "alta", desde: "2025-03-03", dias: 300 }), "Máx. desde mar 2025");
  assert.match(textoMarcaTasa({ tipo: "alta", desde: "2025-03-03", dias: 300 }, { largo: true }), /desde el 3 mar/);
  assert.equal(textoMarcaTasa({ tipo: "baja", desde: null, dias: 200 }), "Mín. en 6 meses");
  assert.equal(textoMarcaTasa({ tipo: "alta", desde: null, dias: 370 }), "Máx. en un año");
});

test("con datos rotos o pocos, nada", () => {
  for (const p of [null, [], serie([1]), serie([1, NaN, 2]), serie([1, 0, 2])]) assert.equal(marcaTasa(p), null);
});
