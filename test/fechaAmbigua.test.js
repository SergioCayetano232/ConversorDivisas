const { test } = require("node:test");
const assert = require("node:assert");
const { fechaAmbigua, textoFechaAmbigua, leerAnioAlli, textoAnioAlli } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("12/10/2026 son dos días: el de Estados Unidos y el de aquí", () => {
  assert.deepEqual(fechaAmbigua("12/10/2026"), { eeuu: "2026-12-10", aqui: "2026-10-12", original: "12/10/2026" });
  assert.deepEqual(fechaAmbigua(" 3.4.26 "), { eeuu: "2026-03-04", aqui: "2026-04-03", original: "3.4.26" });
  assert.equal(fechaAmbigua("05-06-2027").eeuu, "2027-05-06");
});

test("sin duda no dice nada", () => {
  for (const t of ["25/10/2026", "10/10/2026", "13-01-2026", "0/5/2026", "12/10-2026", "12/10", "hola", null]) {
    assert.equal(fechaAmbigua(t), null, t);
  }
});

test("las dos lecturas, con el día de la semana y el año si no es este", () => {
  ponerIdioma("es");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2026"), 2026), "🇺🇸 jue 10 dic · 🇪🇺 lun 12 oct");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2027"), 2026), "🇺🇸 vie 10 dic 2027 · 🇪🇺 mar 12 oct 2027");
  ponerIdioma("en");
  assert.equal(textoFechaAmbigua(fechaAmbigua("12/10/2026"), 2026), "🇺🇸 Thu Dec 10 · 🇪🇺 Mon Oct 12");
  ponerIdioma("es");
});

test("el año de allí: Tailandia, Japón y Taiwán", () => {
  const anio = (t) => leerAnioAlli(t)?.anio ?? null;
  assert.equal(anio("año 2570"), 2027);
  assert.equal(anio("an\u0303o 2569"), 2026);
  assert.equal(anio("year 2569"), 2026);
  assert.equal(anio("reiwa 9"), 2027);
  assert.equal(anio("Heisei 31"), 2019);
  assert.equal(anio("showa 64"), 1989);
  assert.equal(anio("minguo 115"), 2026);
  assert.equal(anio("año 115"), 2026);
  assert.equal(leerAnioAlli("15/03/2570").fecha, "2027-03-15");
  // "2570" a secas es dinero, y una fecha nuestra no es cosa de aquí.
  for (const t of ["2570", "heisei 32", "reiwa 0", "31/02/2570", "03/04/2027", "año 3000", "año", "", undefined]) assert.equal(leerAnioAlli(t), null, String(t));
});

test("el año de allí: el texto, de ida y de vuelta", () => {
  ponerIdioma("es");
  assert.equal(textoAnioAlli(leerAnioAlli("año 2570"), 2026), "📅 2570 en Tailandia = 2027 · el que viene");
  assert.equal(textoAnioAlli(leerAnioAlli("reiwa 8"), 2026), "📅 Reiwa 8 en Japón = 2026 · este año");
  assert.equal(textoAnioAlli(leerAnioAlli("año 2027"), 2026), "📅 2027 es 2570 en Tailandia · Reiwa 9 en Japón · 116 en Taiwán");
  assert.match(textoAnioAlli(leerAnioAlli("año 1990"), 2026), /Heisei 2/);
  assert.match(textoAnioAlli(leerAnioAlli("15/03/2570")), /= 15 de marzo de 2027$/);
  ponerIdioma("en");
  assert.match(textoAnioAlli(leerAnioAlli("year 2570"), 2026), /in Thailand = 2027 · next year/);
  ponerIdioma("es");
});
