const { test } = require("node:test");
const assert = require("node:assert");
const { leerTimos, textoTimos, TIMOS, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende timos, estafas y scams, con divisa o sin ella", () => {
  assert.deepEqual(leerTimos("timos"), { code: null });
  assert.deepEqual(leerTimos(" Estafa THB "), { code: "THB" });
  assert.deepEqual(leerTimos("scams zar"), { code: "ZAR" });
});

test("lo que no es, nada", () => {
  for (const t of ["timos xyz", "timo 200", "timos en el metro", "optimos", "", undefined]) assert.equal(leerTimos(t), null, String(t));
});

test("cada divisa existe, tiene texto en los dos idiomas y cabe en la barra", () => {
  for (const code of TIMOS) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`timos.${code}`), `timos.${code}`, `${code} ${idioma}`);
      assert.ok(tr(`timos.${code}`).length <= 200, `${code} ${idioma}: ${tr(`timos.${code}`).length}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí, y nada donde no lo tengo", () => {
  assert.equal(textoTimos("MXN"), "🇲🇽 🎭 En la gasolinera, que el surtidor esté a cero antes de empezar: si no, pagas también lo del anterior");
  assert.equal(textoTimos("ISK"), "");
});
