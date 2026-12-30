const { test } = require("node:test");
const assert = require("node:assert");
const { fechaAmbigua, textoFechaAmbigua, leerAnioAlli, textoAnioAlli, leerDias, textoDias } = require("../logica.js");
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

test("días: dos fechas, escritas como salgan", () => {
  const ver = (t) => {
    const d = leerDias(t, "2026-12-30");
    return d && [d.desde, d.hasta];
  };
  const bien = ["2027-01-03", "2027-01-20"];
  for (const t of ["días 3 ene 20 ene", "noches 3 de enero a 20 de enero", "dias del 3 al 20 de enero", "días entre el 3 ene y el 20 ene", "days jan 3 jan 20",
    "días 3/1 20/1", "días 2027-01-03 2027-01-20", "días 3 ene 20 ene 2027", "días 3 ene 2027 20 ene", "días 20 ene 2027 3 ene 2027"]) assert.deepEqual(ver(t), bien, t);
  assert.deepEqual(ver("días 20 dic 5 ene"), ["2026-12-20", "2027-01-05"]);
  assert.deepEqual(ver("días 20 dic 5 ene 2027"), ["2026-12-20", "2027-01-05"]);
  assert.deepEqual(ver("días hasta el 14 de marzo"), ["2026-12-30", "2027-03-14"]);
  assert.deepEqual(ver("días 29 feb"), ["2026-12-30", "2028-02-29"]);
  for (const t of ["días", "días 31 feb", "días 3 mil", "días 3 ene 20 ene 4 feb", "alquiler 45 3 días", "3 días", "", undefined]) assert.equal(ver(t), null, String(t));
});

test("días: las noches son una menos que los días", () => {
  ponerIdioma("es");
  const decir = (t) => textoDias(leerDias(t, "2026-12-30"), 2027);
  assert.equal(decir("días 3 ene 20 ene"), "📅 dom 3 ene → mié 20 ene: 17 noches · 18 días contando los dos, que es como cuentan los visados · 2 semanas y 3 días");
  assert.match(decir("días 3 ene 4 ene"), /: 1 noche · 2 días/);
  assert.match(decir("días 6 ene"), /^📅 7 días hasta el mié 6 ene · 1 semana$/);
  assert.match(decir("días 1 dic 2026"), /^📅 29 días desde el/);
  assert.match(decir("días 30 dic 2026"), /Es hoy/);
  // Por el cambio de hora, un día de 23 h sigue siendo un día.
  assert.match(decir("días 27 mar 2027 29 mar 2027"), /: 2 noches/);
});
