const { test } = require("node:test");
const assert = require("node:assert");
const { leerMultas, textoMultas, MULTAS, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende multas y fines, con divisa o sin ella", () => {
  assert.deepEqual(leerMultas("multas"), { code: null });
  assert.deepEqual(leerMultas(" Multa SGD "), { code: "SGD" });
  assert.deepEqual(leerMultas("fines nzd"), { code: "NZD" });
});

test("lo que no es, nada", () => {
  for (const t of ["multas xyz", "multa 200", "multas en el metro", "", undefined]) assert.equal(leerMultas(t), null, String(t));
});

test("cada divisa existe y tiene texto en los dos idiomas", () => {
  for (const code of MULTAS) {
    assert.ok(isValidCode(code), code);
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`multas.${code}`), `multas.${code}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("las mismas cifras en los dos idiomas", () => {
  const cifras = (code, idioma) => {
    ponerIdioma(idioma);
    return (tr(`multas.${code}`).replace(/(\d)[.,](?=\d{3})/g, "$1").match(/\d+/g) ?? []).join();
  };
  for (const code of MULTAS) assert.equal(cifras(code, "es"), cifras(code, "en"), code);
  ponerIdioma("es");
});

test("lo de allí, y nada donde no lo tengo", () => {
  ponerIdioma("es");
  assert.equal(textoMultas("TWD"), "🇹🇼 👮 Comer o beber en el metro, de 1.500 a 7.500 TWD");
  assert.equal(textoMultas("MXN"), "");
});
