const { test } = require("node:test");
const assert = require("node:assert");
const { TEMAS, leerTema, MEDIA_CLARO, mediaDeTema } = require("../comun/tema.js");
const { limpiarCopia, limpiarSync } = require("../logica.js");
const { TEXTOS } = require("../comun/textos.js");

test("lo que no es un tema es el automático", () => {
  assert.equal(leerTema("claro"), "claro");
  assert.equal(leerTema("oscuro"), "oscuro");
  assert.equal(leerTema("auto"), "auto");
  assert.equal(leerTema(undefined), "auto", "los que vienen de antes no tienen nada guardado");
  assert.equal(leerTema("dark"), "auto");
  assert.equal(leerTema(null), "auto");
});

test("el claro a mano enciende sus estilos siempre, y el oscuro nunca", () => {
  assert.equal(mediaDeTema("claro"), "all");
  assert.equal(mediaDeTema("oscuro"), "not all");
});

test("en automático la regla vuelve a preguntar al sistema", () => {
  assert.equal(mediaDeTema("auto"), MEDIA_CLARO);
  assert.equal(mediaDeTema(undefined), MEDIA_CLARO);
  assert.equal(mediaDeTema("rosa"), MEDIA_CLARO);
});

test("el tema va en la copia y a tus otros ordenadores", () => {
  assert.equal(limpiarCopia({ tema: "oscuro" }).tema, "oscuro");
  assert.equal("tema" in limpiarCopia({ tema: "rosa" }), false);
  assert.equal("tema" in limpiarCopia({}), false);
  assert.deepEqual(limpiarSync({ tema: "claro" }), { tema: "claro" });
});

test("cada tema tiene su nombre en el menú, en los dos idiomas", () => {
  for (const tema of TEMAS) {
    assert.ok(TEXTOS.es[`menu.tema.${tema}`], tema);
    assert.ok(TEXTOS.en[`menu.tema.${tema}`], tema);
  }
});

test("el CSS sigue escribiendo el claro como lo busco", () => {
  const fs = require("node:fs");
  for (const hoja of ["popup/popup.css", "paginas/copia.css"]) {
    assert.ok(fs.readFileSync(`${__dirname}/../${hoja}`, "utf8").includes(`@media ${MEDIA_CLARO}`), hoja);
  }
});

test("el color: latón si no hay otro, y el siguiente da la vuelta", () => {
  const { ACENTOS, leerAcento, siguienteAcento } = require("../comun/tema.js");
  assert.deepEqual(ACENTOS, ["laton", "cobre", "plata"]);
  assert.equal(leerAcento(undefined), "laton", "los de antes siguen en latón");
  assert.equal(leerAcento("oro"), "laton");
  assert.equal(leerAcento("cobre"), "cobre");
  assert.equal(siguienteAcento("laton"), "cobre");
  assert.equal(siguienteAcento("plata"), "laton");
  assert.equal(siguienteAcento(null), "cobre");
});

test("el color va en la copia y a tus otros ordenadores", () => {
  assert.equal(limpiarCopia({ acento: "plata" }).acento, "plata");
  assert.equal("acento" in limpiarCopia({ acento: "verde" }), false);
  assert.equal(limpiarSync({ acento: "cobre" }).acento, "cobre");
});

test("cada color tiene su nombre en los dos idiomas", () => {
  const { ACENTOS } = require("../comun/tema.js");
  for (const a of ACENTOS) for (const idioma of ["es", "en"]) assert.ok(TEXTOS[idioma][`acento.${a}`], `${idioma} ${a}`);
});

test("el modo compacto va en la copia y a tus otros ordenadores, solo si es sí o no", () => {
  assert.equal(limpiarCopia({ compacto: true }).compacto, true);
  assert.equal(limpiarCopia({ compacto: false }).compacto, false);
  assert.equal("compacto" in limpiarCopia({ compacto: "si" }), false);
  assert.equal(limpiarSync({ compacto: true }).compacto, true);
  for (const idioma of ["es", "en"]) assert.ok(TEXTOS[idioma]["menu.compacto"]);
});

test("el tamaño del texto: tres, y lo raro es normal", () => {
  const { TAMANOS_TEXTO, leerTamanoTexto, siguienteTamanoTexto, zoomDeTamanoTexto } = require("../comun/tema.js");
  assert.deepEqual(TAMANOS_TEXTO, ["normal", "grande", "enorme"]);
  assert.equal(leerTamanoTexto("grande"), "grande");
  assert.equal(leerTamanoTexto("gigante"), "normal");
  assert.equal(leerTamanoTexto(undefined), "normal");
  assert.equal(siguienteTamanoTexto("normal"), "grande");
  assert.equal(siguienteTamanoTexto("enorme"), "normal");
  assert.equal(siguienteTamanoTexto("x"), "grande");
  assert.equal(zoomDeTamanoTexto("normal"), 1);
  assert.ok(zoomDeTamanoTexto("grande") > 1 && zoomDeTamanoTexto("enorme") > zoomDeTamanoTexto("grande"));
  for (const t of TAMANOS_TEXTO) for (const idioma of ["es", "en"]) assert.ok(TEXTOS[idioma][`tamano.${t}`], `${idioma} ${t}`);
});

test("en un panel estrecho crece solo hasta donde cabe", () => {
  const { zoomQueCabe, zoomDeTamanoTexto, ANCHO_MINIMO } = require("../comun/tema.js");
  assert.equal(zoomQueCabe("enorme"), zoomDeTamanoTexto("enorme"));
  assert.equal(zoomQueCabe("enorme", 1000), zoomDeTamanoTexto("enorme"));
  assert.equal(zoomQueCabe("enorme", ANCHO_MINIMO), 1);
  assert.equal(zoomQueCabe("grande", 200), 1);
  assert.equal(zoomQueCabe("enorme", 360), 360 / ANCHO_MINIMO);
  assert.equal(zoomQueCabe("normal", 1000), 1);
});

test("el tamaño del texto va en la copia y a tus otros ordenadores", () => {
  assert.equal(limpiarCopia({ tamano: "enorme" }).tamano, "enorme");
  assert.equal("tamano" in limpiarCopia({ tamano: 2 }), false);
  assert.equal(limpiarSync({ tamano: "grande" }).tamano, "grande");
});
