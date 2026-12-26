const { test } = require("node:test");
const assert = require("node:assert");
const { cosasDeLaMaleta, hojaMaleta } = require("../logica.js");

const viaje = {
  id: "jp", nombre: "Japón", gastos: [], tramos: [],
  presupuesto: { importe: 1500, to: "EUR", desde: "2027-03-01", hasta: "2027-03-15" },
  listo: ["adaptador", "pasaporte"],
  cosasMias: [{ id: "a", texto: "Cargador", hecha: true }, { id: "b", texto: "Gafas de sol" }],
};

test("la misma lista que el popup: consejos del destino y lo tuyo al final", () => {
  const m = cosasDeLaMaleta(viaje, { from: "JPY", hoyIso: "2027-02-10" });
  assert.equal(m.destino, "JPY");
  assert.ok(m.cosas.some((c) => c.clave === "adaptador"));
  assert.deepEqual(m.cosas.slice(-2).map((c) => c.texto), ["Cargador", "Gafas de sol"]);
});

test("la hoja marca lo hecho; un pasaporte que caduca no se da por hecho", () => {
  const h = hojaMaleta(viaje, { from: "JPY", hoyIso: "2027-02-10" });
  const de = (t) => h.cosas.find((c) => c.texto.includes(t));
  assert.equal(de("Cargador").hecha, true);
  assert.equal(de("Gafas").hecha, false);
  assert.equal(h.cosas.find((c) => /adaptador/i.test(c.texto)).hecha, true);
  assert.equal(h.cosas.find((c) => /caduca/i.test(c.texto)).hecha, true);
  const caducado = hojaMaleta(viaje, { from: "JPY", hoyIso: "2027-02-10", caduca: "2027-03-05" });
  assert.equal(caducado.cosas.find((c) => /renueva/i.test(c.texto)).hecha, false);
  assert.equal(h.hechas, h.cosas.filter((c) => c.hecha).length);
  assert.equal(h.desde, "2027-03-01");
});

test("ya de viaje, o sin fecha de salida, no hay hoja", () => {
  assert.equal(hojaMaleta(viaje, { from: "JPY", hoyIso: "2027-03-02" }), null);
  assert.equal(hojaMaleta({ ...viaje, presupuesto: { importe: 1500, to: "EUR" } }, { from: "JPY" }), null);
});
