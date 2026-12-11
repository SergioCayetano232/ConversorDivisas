const { test } = require("node:test");
const assert = require("node:assert");
const { leerSujetador, textoSujetador, medidaDeSeleccion } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("la europea, a las demás", () => {
  ponerIdioma("es");
  assert.equal(textoSujetador(leerSujetador("sujetador 75B")), "Sujetador 🇪🇺 75B = 🇬🇧🇺🇸 34B · 🇫🇷 90B");
  assert.equal(textoSujetador(leerSujetador("sostén 85 e")), "Sujetador 🇪🇺 85E = 🇬🇧🇺🇸 38DD · 🇫🇷 100E");
});

test("desde las copas que cambian, cada uno la suya", () => {
  ponerIdioma("es");
  assert.equal(textoSujetador(leerSujetador("sujetador 80F")), "Sujetador 🇪🇺 80F = 🇬🇧 36E · 🇺🇸 36DDD · 🇫🇷 95F");
  assert.equal(textoSujetador(leerSujetador("bra 34E")), "Sujetador 🇬🇧 34E = 🇺🇸 34DDD · 🇪🇺 75F · 🇫🇷 90F");
  assert.equal(textoSujetador(leerSujetador("bra 34DDD")), "Sujetador 🇺🇸 34DDD = 🇬🇧 34E · 🇪🇺 75F · 🇫🇷 90F");
});

test("Francia hay que decirla, que choca con la europea", () => {
  ponerIdioma("es");
  assert.deepEqual(leerSujetador("sujetador 90B").de, "eu");
  assert.equal(textoSujetador(leerSujetador("sujetador fr 90B")), "Sujetador 🇫🇷 90B = 🇪🇺 75B · 🇬🇧🇺🇸 34B");
});

test("lo que no es, nada", () => {
  for (const t of ["sujetador 76B", "sujetador 75Z", "sujetador 75", "sujetador", "bra 34DDD eu", "75B", "", undefined]) {
    assert.equal(leerSujetador(t), null, String(t));
  }
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoSujetador(leerSujetador("bra 34C")), "Bra 🇬🇧🇺🇸 34C = 🇪🇺 75C · 🇫🇷 90C");
  ponerIdioma("es");
});
