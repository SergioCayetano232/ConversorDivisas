const { test } = require("node:test");
const assert = require("node:assert");
const { leerSaludo, textoSaludo, SALUDO, isValidCode, leerGracias } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende saludo y besos, con divisa o sin ella", () => {
  assert.deepEqual(leerSaludo("saludo"), { code: null });
  assert.deepEqual(leerSaludo(" Besos CHF "), { code: "CHF" });
  assert.deepEqual(leerSaludo("greetings jpy"), { code: "JPY" });
});

test("lo que no es, nada, y hola sigue siendo cd hola", () => {
  for (const t of ["saludo xyz", "saludo 2", "hola", "", undefined]) assert.equal(leerSaludo(t), null, String(t));
  assert.ok(leerGracias("hola"));
});

test("las divisas existen y cada manera tiene texto en los dos idiomas", () => {
  for (const [code, manera] of Object.entries(SALUDO)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`saludo.${manera}`), `saludo.${manera}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí", () => {
  ponerIdioma("es");
  assert.equal(textoSaludo("CHF"), "🇨🇭 🤝 Tres besos entre conocidos; con desconocidos, la mano");
  assert.equal(textoSaludo("ARS"), "🇦🇷 🤝 Un beso en la mejilla, también entre hombres");
  assert.equal(textoSaludo("ZAR"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoSaludo("THB"), "🇹🇭 🤝 Palms together at chest height and a slight bow; if someone does it to you, return it");
  ponerIdioma("es");
});
