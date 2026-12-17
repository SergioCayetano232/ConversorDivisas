const { test } = require("node:test");
const assert = require("node:assert");
const { trozosWhatsapp, resumenParaCompartir, crearGasto } = require("../logica.js");

test("negrita, cursiva y tachado como en WhatsApp", () => {
  assert.deepEqual(trozosWhatsapp("Total: *162,00 EUR* en _3_ ~gastos~"), [[
    { texto: "Total: " }, { texto: "162,00 EUR", negrita: true }, { texto: " en " }, { texto: "3", cursiva: true },
    { texto: " " }, { texto: "gastos", tachado: true },
  ]]);
});

test("una línea por línea, y las vacías se quedan vacías", () => {
  assert.deepEqual(trozosWhatsapp("*🧳 Japón*\n\nHoy"), [[{ texto: "🧳 Japón", negrita: true }], [], [{ texto: "Hoy" }]]);
});

test("lo que no es marca se queda como está", () => {
  assert.deepEqual(trozosWhatsapp("2 * 3 = 6"), [[{ texto: "2 * 3 = 6" }]]);
  assert.deepEqual(trozosWhatsapp("* hola *"), [[{ texto: "* hola *" }]]);
  assert.deepEqual(trozosWhatsapp("a*b*c"), [[{ texto: "a*b*c" }]]);
  assert.deepEqual(trozosWhatsapp("*sin cerrar"), [[{ texto: "*sin cerrar" }]]);
  assert.deepEqual(trozosWhatsapp("mi_archivo_nuevo"), [[{ texto: "mi_archivo_nuevo" }]]);
  // No cruza de una línea a otra
  assert.deepEqual(trozosWhatsapp("*uno\ndos*"), [[{ texto: "*uno" }], [{ texto: "dos*" }]]);
});

test("pegada a la puntuación sí vale", () => {
  assert.deepEqual(trozosWhatsapp("(*ojo*)."), [[{ texto: "(" }, { texto: "ojo", negrita: true }, { texto: ")." }]]);
});

test("el resumen de un viaje sale sin asteriscos sueltos", () => {
  const g = crearGasto({ id: "g1", from: "JPY", to: "EUR", cantidad: 5100, valor: 30, cuando: Date.now(), concepto: "Ramen", categoria: "comida" });
  const lineas = trozosWhatsapp(resumenParaCompartir({ nombre: "Japón", gastos: [g] }));
  assert.ok(lineas.flat().some((t) => t.negrita));
  assert.ok(lineas.flat().every((t) => !t.texto.includes("*")));
});
