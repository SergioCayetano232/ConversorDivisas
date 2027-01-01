const { test } = require("node:test");
const assert = require("node:assert");
const { ENVASES, leerEnvase, pasosEnvase } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("lee el envase, cuántos y de dónde", () => {
  for (const t of ["envase", "envases", "pfand", "Pant", "statiegeld", "bottle deposit"]) assert.deepEqual(leerEnvase(t), { n: 1, code: null }, t);
  assert.deepEqual(leerEnvase("envase 12 sek"), { n: 12, code: "SEK" });
  assert.deepEqual(leerEnvase("envase nok"), { n: 1, code: "NOK" });
  // Lo que se queda escrito al bajar por la lista.
  assert.deepEqual(leerEnvase("envase 12 SEK consejo 2"), { n: 12, code: "SEK" });
  for (const t of ["envase 0", "envase xyz", "botella de agua", "12 envases", "", undefined]) assert.equal(leerEnvase(t), null, String(t));
});

test("lo que te devuelven, allí y en la tuya", () => {
  ponerIdioma("es");
  assert.match(pasosEnvase({ n: 1 }, "SEK", "EUR", 0.09)[0], /2–3 SEK \(≈ 0,18–0,27 EUR\) de fianza/);
  assert.match(pasosEnvase({ n: 12 }, "SEK", "EUR", 0.09)[0], /12 envases: te devuelven 24–36 SEK \(≈ 2,16–3,24 EUR\)/);
  assert.match(pasosEnvase({ n: 1 }, "PLN", "EUR", 0.23)[0], /0,50 PLN \(≈ 0,12 EUR\)/);
  // Sin tasa, o si es la tuya, solo lo de allí.
  assert.doesNotMatch(pasosEnvase({ n: 1 }, "SEK", "EUR")[0], /≈/);
  assert.match(pasosEnvase({ n: 1 }, "EUR", "EUR", 1)[0], /0,10–0,25 EUR de fianza/);
});

test("donde no devuelven nada, o no lo sé", () => {
  ponerIdioma("es");
  assert.match(pasosEnvase({ n: 1 }, "GBP", "EUR")[0], /octubre de 2027/);
  assert.match(pasosEnvase({ n: 1 }, "KRW", "EUR")[0], /No tengo apuntado/);
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of Object.keys(ENVASES)) for (const p of pasosEnvase({ n: 2 }, code, "EUR", 1)) assert.doesNotMatch(p, /envase\.|undefined|NaN|\{/, p);
  }
  ponerIdioma("es");
});
