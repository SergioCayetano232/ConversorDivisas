const { test } = require("node:test");
const assert = require("node:assert");
const { repartoTasa, textoReparto } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const serie = (valores) => valores.map((valor, i) => ({ fecha: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), valor }));
// Casi siempre en 160 y pico, con dos escapadas.
const normal = serie([150, ...Array(40).fill(161), ...Array(10).fill(165), 170]);

test("cada día cae en una barra y en ninguna más", () => {
  const r = repartoTasa(normal);
  assert.equal(r.barras.reduce((n, b) => n + b.dias, 0), normal.length);
  assert.equal(r.total, normal.length);
  const b = r.barras[r.moda];
  assert.ok(b.desde <= 161 && b.hasta > 161 && b.dias === 40);
  // El máximo entra en la última, no en una de más.
  assert.equal(r.hoy, r.barras.length - 1);
  assert.equal(r.barras[0].desde, 150);
  assert.ok(Math.abs(r.barras.at(-1).hasta - 170) < 1e-9);
});

test("con pocos días, menos barras; y sin movimiento, ninguna", () => {
  const mes = repartoTasa(serie(Array.from({ length: 22 }, (_, i) => 1 + i / 100)));
  assert.ok(mes.barras.length >= 6 && mes.barras.length < 14);
  assert.equal(repartoTasa(serie([1, 2, 3])), null);
  assert.equal(repartoTasa(serie(Array(60).fill(3.75))), null);
  assert.equal(repartoTasa(null), null);
  assert.equal(repartoTasa([{ fecha: "ayer", valor: 1 }]), null);
});

test("lo que dice, según dónde esté hoy", () => {
  ponerIdioma("es");
  assert.match(textoReparto(repartoTasa(normal)), /de 160[\d,]* a 161[\d,]*\. Hoy te dan más$/);
  assert.match(textoReparto(repartoTasa(serie([...normal.map((p) => p.valor), 151]))), /Hoy te dan menos$/);
  assert.match(textoReparto(repartoTasa(serie([...normal.map((p) => p.valor), 161]))), /ahí está hoy$/);
  const r = repartoTasa(normal);
  assert.match(textoReparto(r, r.moda), /40 días \(77/);
  assert.match(textoReparto(r, 0), /1 día/);
});
