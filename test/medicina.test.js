const { test } = require("node:test");
const assert = require("node:assert");
const { leerMedicina, textoMedicina, MEDICINAS, isValidCode } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende las dos, en los dos idiomas, y la farmacia para las dos", () => {
  assert.deepEqual(leerMedicina("paracetamol"), { code: null, cual: "paracetamol" });
  assert.deepEqual(leerMedicina(" Ibuprofeno USD "), { code: "USD", cual: "ibuprofeno" });
  assert.deepEqual(leerMedicina("acetaminophen gbp"), { code: "GBP", cual: "paracetamol" });
  assert.deepEqual(leerMedicina("farmacia jpy"), { code: "JPY", cual: null });
  assert.deepEqual(leerMedicina("medicinas"), { code: null, cual: null });
});

test("lo que no es, nada", () => {
  for (const t of ["paracetamol xyz", "aspirina", "paracetamol 500", "", undefined]) assert.equal(leerMedicina(t), null, String(t));
});

test("todas las divisas existen", () => {
  for (const code of Object.keys(MEDICINAS)) assert.ok(isValidCode(code), code);
});

test("en Estados Unidos, el nombre, la marca y los miligramos", () => {
  ponerIdioma("es");
  assert.equal(textoMedicina({ cual: "paracetamol" }, "USD"), "🇺🇸 💊 Paracetamol: Acetaminophen (Tylenol) · allí van de 325 o 500 mg, no de 650 ni de 1 g");
  assert.equal(textoMedicina({ cual: "ibuprofeno" }, "USD"), "🇺🇸 💊 Ibuprofeno: Ibuprofen (Advil, Motrin)");
});

test("la farmacia trae las dos", () => {
  ponerIdioma("es");
  assert.equal(textoMedicina({ cual: null }, "JPY"), "🇯🇵 💊 Paracetamol: アセトアミノフェン «asetoaminofen» (Tylenol A) · Ibuprofeno: イブプロフェン «ibupurofen» (EVE)");
});

test("con el euro se llaman igual; sin datos, nada", () => {
  ponerIdioma("es");
  assert.equal(textoMedicina({ cual: "paracetamol" }, "EUR"), "🇪🇺 💊 Se llaman igual que aquí: paracetamol e ibuprofeno");
  assert.equal(textoMedicina({ cual: null }, "THB"), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoMedicina({ cual: "paracetamol" }, "GBP"), "🇬🇧 💊 Paracetamol: Paracetamol (Panadol) · outside pharmacies, packs of 16 at most");
  ponerIdioma("es");
});
