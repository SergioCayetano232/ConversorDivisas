const { test } = require("node:test");
const assert = require("node:assert");
const { tocaMuertos, PICADO_TONOS, banderaPicada, crearPapelPicado, crearCalendulas } = require("../logica.js");

test("el 1 y el 2 de noviembre, una vez al día", () => {
  assert.equal(tocaMuertos("2027-10-31", null), false);
  assert.equal(tocaMuertos("2027-11-01", null), true);
  assert.equal(tocaMuertos("2027-11-02", "2027-11-01"), true);
  assert.equal(tocaMuertos("2027-11-02", "2027-11-02"), false);
  assert.equal(tocaMuertos("2027-11-03", null), false);
});

test("cada banderita tiene su contorno y sus recortes", () => {
  for (const patron of [0, 1, 2]) {
    const d = banderaPicada(patron);
    assert.match(d, /^M0 0H30V32/);
    // Más de un trazo cerrado: el contorno y los agujeros.
    assert.ok(d.split("Z").length > 6, `patrón ${patron}`);
    assert.ok(!/NaN/.test(d));
  }
  assert.notEqual(banderaPicada(0), banderaPicada(1));
});

test("la tira llena el ancho y alterna colores y dibujos", () => {
  const tira = crearPapelPicado(360, () => 0.5);
  assert.equal(tira.length, 10);
  assert.deepEqual(tira.slice(0, 6).map((b) => b.tono), PICADO_TONOS);
  assert.deepEqual(tira.slice(0, 4).map((b) => b.patron), [0, 1, 2, 0]);
  // Las de en medio cuelgan más que las de los lados.
  assert.ok(tira[4].caida > tira[0].caida);
  assert.equal(crearPapelPicado(100).length, 5);
});

test("los pétalos, casi todos naranjas", () => {
  let n = 0;
  const azar = () => ((n = (n * 9301 + 49297) % 233280) / 233280);
  const p = crearCalendulas(80, 360, azar);
  const naranjas = p.filter((x) => x.tono === "naranja").length;
  assert.ok(naranjas > 40 && naranjas < 70);
  assert.ok(p.every((x) => x.x >= 0 && x.x <= 360 && x.espera > 0));
});
