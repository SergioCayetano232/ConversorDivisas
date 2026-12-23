const { test } = require("node:test");
const assert = require("node:assert");
const { leerSombrero, aOctavos, textoSombrero, medidaDeSeleccion } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const texto = (t) => textoSombrero(leerSombrero(t));

test("los cm de aquí o los octavos de allí, como los escribas", () => {
  assert.deepEqual(leerSombrero("sombrero 57"), { cm: 57, de: "eu" });
  for (const t of ["gorra 7 1/8", "sombrero 7⅛", "hat 7-1/8", "sombrero 7,125"]) assert.equal(leerSombrero(t).de, "us", t);
  assert.equal(leerSombrero("hat 7 uk").de, "uk");
  assert.equal(leerSombrero("sombrero uk 7").de, "uk");
  for (const t of ["sombrero", "sombrero 40", "hat 9", "sombrero 57 1/2", "sombrero eu 57 us", "sombrero 7 1/3", "", undefined]) assert.equal(leerSombrero(t), null, String(t));
});

test("a octavos, con su glifo", () => {
  assert.equal(aOctavos(7), "7");
  assert.equal(aOctavos(7.125), "7⅛");
  assert.equal(aOctavos(6.9), "6⅞");
  assert.equal(aOctavos(7.5), "7½");
});

test("las tablas de las tiendas: 55 es 6⅞, 57 es 7⅛, 60 es 7½, 64 es 8", () => {
  ponerIdioma("es");
  for (const [cm, us] of [[55, "6⅞"], [56, "7"], [57, "7⅛"], [58, "7¼"], [60, "7½"], [62, "7¾"], [64, "8"]]) {
    assert.match(texto(`sombrero ${cm}`), new RegExp(`🇺🇸 ${us} ·`), String(cm));
  }
});

test("el texto", () => {
  ponerIdioma("es");
  assert.equal(texto("sombrero 57"), "🎩 Sombrero 🇪🇺 57 = 🇺🇸 7⅛ · 🇬🇧 7 · M · cabeza de 57 cm");
  assert.equal(texto("gorra 7 1/8"), "🎩 Sombrero 🇺🇸 7⅛ = 🇪🇺 57 · 🇬🇧 7 · M · cabeza de 57 cm");
  assert.equal(texto("sombrero uk 7"), "🎩 Sombrero 🇬🇧 7 = 🇪🇺 57 · 🇺🇸 7⅛ · M · cabeza de 57 cm");
  ponerIdioma("en");
  assert.equal(texto("hat 57"), "🎩 Hat 🇪🇺 57 = 🇺🇸 7⅛ · 🇬🇧 7 · M · head 57 cm");
  ponerIdioma("es");
  assert.equal(textoSombrero(null), "");
  assert.match(medidaDeSeleccion("hat 7 1/8").frase, /🇪🇺 57/);
});
