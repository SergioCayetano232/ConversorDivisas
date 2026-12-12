const { test } = require("node:test");
const assert = require("node:assert");
const { leerTemporada, textoTemporada, temporadaDelViaje, nubeDelViaje, TEMPORADA, isValidCode } = require("../logica.js");
const { ponerIdioma, tr } = require("../comun/textos.js");

test("entiende temporada, lluvias y monzón, con divisa o sin ella", () => {
  assert.deepEqual(leerTemporada("temporada"), { code: null });
  assert.deepEqual(leerTemporada(" Lluvias THB "), { code: "THB" });
  assert.deepEqual(leerTemporada("monzón inr"), { code: "INR" });
  assert.deepEqual(leerTemporada("rainy season jpy"), { code: "JPY" });
});

test("lo que no es, nada", () => {
  for (const t of ["temporada xyz", "temporada 3", "lluvia de estrellas", "", undefined]) assert.equal(leerTemporada(t), null, String(t));
});

test("las divisas existen, los meses van de 1 a 12 y las notas tienen texto", () => {
  for (const [code, datos] of Object.entries(TEMPORADA)) {
    assert.ok(isValidCode(code), code);
    for (const clave of ["lluvia", "tifones", "huracanes", "ciclones", "alta"]) {
      for (const tramo of datos[clave] ?? []) assert.ok(tramo.every((m) => m >= 1 && m <= 12), `${code} ${clave}`);
    }
    if (!datos.nota) continue;
    for (const idioma of ["es", "en"]) {
      ponerIdioma(idioma);
      assert.notEqual(tr(`temporada.nota.${datos.nota}`), `temporada.nota.${datos.nota}`, `${code} ${idioma}`);
    }
  }
  ponerIdioma("es");
});

test("lo de allí, con la nota", () => {
  ponerIdioma("es");
  assert.equal(textoTemporada("THB"), "🇹🇭 🌦️ Lluvias may-oct · Temporada alta nov-feb · en Koh Samui, al revés: llueve de oct a dic");
  assert.equal(textoTemporada("JPY"), "🇯🇵 🌀 Lluvias jun-jul · Tifones ago-oct · Temporada alta abr y nov · la Golden Week (fin de abril) y el Obon (mitad de agosto) van llenos");
  assert.equal(textoTemporada("GBP"), "🇬🇧 🗓️ Temporada alta jul-ago");
  assert.equal(textoTemporada("PLN"), "");
});

test("el viaje: lo que le toca, también pasando por enero", () => {
  assert.deepEqual(temporadaDelViaje("THB", "2026-06-10", "2026-06-20"), ["lluvia"]);
  assert.deepEqual(temporadaDelViaje("THB", "2026-12-28", "2027-01-05"), ["alta"]);
  assert.deepEqual(temporadaDelViaje("JPY", "2026-07-25", "2026-08-05"), ["lluvia", "tifones"]);
  assert.deepEqual(temporadaDelViaje("GBP", "2026-03-01", "2026-03-10"), []);
  // Sin la salida, el mes de la vuelta.
  assert.deepEqual(temporadaDelViaje("INR", undefined, "2026-07-15"), ["lluvia"]);
  assert.deepEqual(temporadaDelViaje("PLN", "2026-07-01", "2026-07-10"), []);
});

test("y lo dice al final", () => {
  ponerIdioma("es");
  const texto = textoTemporada("PHP", { desde: "2026-08-01", hasta: "2026-08-10" });
  assert.ok(texto.endsWith("Tu viaje cae en lluvias y tifones"), texto);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoTemporada("KES"), "🇰🇪 🌦️ Rains Mar-May and Nov · High season Jul-Oct · July to October is the wildebeest migration in the Maasai Mara");
  ponerIdioma("es");
});

test("la nube del viaje: la peor, y solo si no ha acabado", () => {
  const agosto = { desde: "2027-08-01", hasta: "2027-08-10" };
  assert.deepEqual(nubeDelViaje("JPY", agosto, "2027-07-01"), { clave: "tifones", tormenta: true });
  assert.deepEqual(nubeDelViaje("INR", agosto, "2027-08-05"), { clave: "lluvia", tormenta: false });
  // Ya ha vuelto.
  assert.equal(nubeDelViaje("JPY", agosto, "2027-08-11"), null);
  // La temporada alta sola no es una nube.
  assert.equal(nubeDelViaje("GBP", agosto, "2027-07-01"), null);
  assert.equal(nubeDelViaje("JPY", null, "2027-07-01"), null);
  assert.equal(nubeDelViaje("PLN", agosto, "2027-07-01"), null);
});
