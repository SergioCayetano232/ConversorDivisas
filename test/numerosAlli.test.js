const { test } = require("node:test");
const assert = require("node:assert");
const { leerNumerosAlli, textoNumerosAlli, NUMEROS_ALLI, CIFRAS_ALLI, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende números y contar, con divisa o sin ella", () => {
  assert.deepEqual(leerNumerosAlli("números"), { code: null });
  assert.deepEqual(leerNumerosAlli(" numeros THB "), { code: "THB" });
  assert.deepEqual(leerNumerosAlli("numbers jpy"), { code: "JPY" });
  assert.deepEqual(leerNumerosAlli("contar mad"), { code: "MAD" });
});

test("lo que no es, nada", () => {
  for (const t of ["números xyz", "contar con los dedos", "20 números", "", undefined]) assert.equal(leerNumerosAlli(t), null, String(t));
});

test("cada sitio trae del 1 al 10, el 100 y el 1.000, y el 10.000 donde se cuenta así", () => {
  for (const [code, { dice }] of Object.entries(NUMEROS_ALLI)) {
    assert.ok(isValidCode(code), code);
    const n = dice.split("/").length;
    assert.ok(n === 12 || n === 13, `${code}: ${n}`);
    assert.ok(n <= CIFRAS_ALLI.length);
  }
  // El 10.000 solo donde tiene palabra propia: Japón, China, Corea.
  assert.deepEqual(Object.keys(NUMEROS_ALLI).filter((c) => NUMEROS_ALLI[c].dice.split("/").length === 13), ["JPY", "CNY", "TWD", "HKD", "KRW"]);
});

test("cada nota tiene texto en los dos idiomas", () => {
  for (const { nota } of Object.values(NUMEROS_ALLI).filter((d) => d.nota)) {
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`numeros.nota.${nota}`), `numeros.nota.${nota}`, `${nota} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí, con cómo se escriben si es con otras cifras", () => {
  ponerIdioma("es");
  assert.ok(textoNumerosAlli("JPY").startsWith("🇯🇵 🔢 1 ichi · 2 ni · 3 san"));
  assert.ok(textoNumerosAlli("JPY").includes("10.000 man"));
  assert.ok(textoNumerosAlli("THB").includes("se escriben ๑ ๒ ๓"));
  assert.ok(textoNumerosAlli("MAD").endsWith("20 rial son 1 dírham"));
  assert.ok(!textoNumerosAlli("TRY").includes("se escriben"));
});

test("donde se habla español o inglés, lo dice", () => {
  ponerIdioma("es");
  assert.equal(textoNumerosAlli("MXN"), "🇲🇽 🔢 Allí se cuenta en español, como tú");
  assert.ok(textoNumerosAlli("USD").includes("inglés"));
  assert.equal(textoNumerosAlli("EUR"), "");
  ponerIdioma("en");
  assert.equal(textoNumerosAlli("GBP"), "🇬🇧 🔢 They count in English, like you");
  assert.ok(textoNumerosAlli("JPY").includes("10,000 man · written 一"));
  ponerIdioma("es");
});
