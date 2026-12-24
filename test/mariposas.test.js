const { test } = require("node:test");
const assert = require("node:assert");
const { tocaMariposas, crearMariposas, alasMariposa, vueloMariposa, MARIPOSA_TONOS, tocaPetalos, tocaLuciernagas } = require("../logica.js");

const fija = () => 0.5;

test("en mayo y hasta el 20 de junio, una vez al día", () => {
  assert.equal(tocaMariposas("2027-05-01", null), true);
  assert.equal(tocaMariposas("2027-06-20", "2027-06-19"), true);
  assert.equal(tocaMariposas("2027-06-20", "2027-06-20"), false);
  assert.equal(tocaMariposas("2027-04-30", null), false);
  assert.equal(tocaMariposas("2027-06-21", null), false);
});

test("tapan justo el hueco entre los pétalos y las luciérnagas", () => {
  assert.equal(tocaPetalos("2027-04-30", null), true);
  assert.equal(tocaPetalos("2027-05-01", null), false);
  assert.equal(tocaLuciernagas("2027-06-20", null), false);
  assert.equal(tocaLuciernagas("2027-06-21", null), true);
});

test("entran por los dos lados, escalonadas", () => {
  const bichos = crearMariposas(4, 400, 600, fija);
  assert.deepEqual(bichos.map((m) => m.x0), [-20, 420, -20, 420]);
  assert.ok(bichos[0].vx > 0 && bichos[1].vx < 0);
  assert.ok(bichos.every((m, i) => i === 0 || m.sale > bichos[i - 1].sale));
  assert.ok(bichos.every((m) => m.tono >= 0 && m.tono < MARIPOSA_TONOS));
});

test("las alas van de cerradas a abiertas, y posada mucho más despacio", () => {
  const [m] = crearMariposas(1, 400, 600, fija);
  for (let s = 0; s < 2; s += 0.05) {
    const a = alasMariposa(s, m);
    assert.ok(a >= 0 && a <= 1);
  }
  // En un cuarto de segundo, volando da casi dos aletazos; posada apenas se mueve.
  const volando = Math.abs(alasMariposa(0.03, m) - alasMariposa(0, m));
  const posada = Math.abs(alasMariposa(0.03, m, true) - alasMariposa(0, m, true));
  assert.ok(volando > posada * 5);
});

test("la que se posa llega a su sitio, se queda y luego se va hacia arriba", () => {
  const [m] = crearMariposas(1, 400, 600, fija);
  m.posa = { x: 200, y: 300 };
  const llegando = vueloMariposa(m, m.llega / 2);
  assert.equal(llegando.posada, false);
  assert.deepEqual(vueloMariposa(m, m.llega + 0.1), { x: 200, y: 300, posada: true, rumbo: 1 });
  const ida = vueloMariposa(m, m.llega + m.quieta + 2);
  assert.equal(ida.posada, false);
  assert.ok(ida.y < 300);
});

test("si te acercas, se va antes", () => {
  const [m] = crearMariposas(1, 400, 600, fija);
  m.posa = { x: 200, y: 300 };
  const s = m.llega + 0.5;
  assert.equal(vueloMariposa(m, s).posada, true);
  // Es lo que hace el popup al ver el ratón cerca.
  m.quieta = s - m.llega;
  assert.equal(vueloMariposa(m, s + 0.1).posada, false);
});

test("sin sitio donde posarse, vuela de lado a lado", () => {
  const [m] = crearMariposas(1, 400, 600, fija);
  const a = vueloMariposa(m, 1);
  const b = vueloMariposa(m, 6);
  assert.ok(b.x > a.x);
  assert.equal(b.posada, false);
});
