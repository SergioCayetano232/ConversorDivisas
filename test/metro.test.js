const { test } = require("node:test");
const assert = require("node:assert");
const { leerMetro, textoMetro, METRO, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende metro, transporte y bus, con divisa o sin ella", () => {
  assert.deepEqual(leerMetro("metro"), { code: null });
  assert.deepEqual(leerMetro(" Transporte público GBP "), { code: "GBP" });
  assert.deepEqual(leerMetro("autobús jpy"), { code: "JPY" });
  assert.deepEqual(leerMetro("subway usd"), { code: "USD" });
});

test("lo que no es, nada", () => {
  for (const t of ["metro xyz", "2 metros", "metro 3", "bus de las 8", "", undefined]) assert.equal(leerMetro(t), null, String(t));
});

test("cada divisa tiene la tarjeta y la nota en los dos idiomas", () => {
  for (const [code, datos] of Object.entries(METRO)) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      if (datos.tarjeta) assert.notEqual(tr(`metro.tarjeta.${code}`), `metro.tarjeta.${code}`, `${code} ${idioma}`);
      if (datos.nota) assert.notEqual(tr(`metro.nota.${datos.nota}`), `metro.nota.${datos.nota}`, `${code} ${idioma}`);
      // Si no digo si vale la del banco, que lo diga la nota.
      if (datos.banco === null && !datos.tarjeta) assert.ok(datos.nota, code);
    }
  }
  ponerIdioma("es");
});

test("la tarjeta, si vale la del banco y la nota", () => {
  ponerIdioma("es");
  assert.equal(textoMetro("GBP"), "🇬🇧 🚇 Oyster · La del banco sin contacto vale en el torno · y te pone el mismo tope al día que la Oyster");
  assert.equal(textoMetro("KRW"), "🇰🇷 🚇 T-money · La del banco no vale en el torno: saca la de allí");
  assert.equal(textoMetro("CHF"), "🇨🇭 🚇 No hay tornos: el billete, en la app de SBB; para varios días, el Swiss Travel Pass");
  assert.equal(textoMetro("PLN"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoMetro("HKD"), "🇭🇰 🚇 Octopus · Your contactless bank card works at the gates");
  ponerIdioma("es");
});
