const { test } = require("node:test");
const assert = require("node:assert");
const { tocaCuatroJulio, puntoEstrella, tocaLuciernagas } = require("../logica.js");

test("solo el 4 de julio y una vez, cuando tocarían luciérnagas", () => {
  assert.equal(tocaCuatroJulio("2027-07-04", null), true);
  assert.equal(tocaCuatroJulio("2027-07-04", "2027-07-04"), false);
  for (const d of ["2027-07-03", "2027-07-05", "2027-04-07", "hola"]) assert.equal(tocaCuatroJulio(d, null), false, d);
  assert.equal(tocaLuciernagas("2027-07-04", null), true);
});

test("la estrella empieza arriba, se cierra y no da saltos", () => {
  const cerca = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  assert.ok(cerca(puntoEstrella(0, 10), { x: 0, y: -10 }) < 1e-9);
  assert.ok(cerca(puntoEstrella(0.99999, 10), puntoEstrella(0, 10)) < 0.01);
  assert.ok(cerca(puntoEstrella(1.3, 10), puntoEstrella(0.3, 10)) < 1e-9);
  for (let p = 0; p < 1; p += 0.01) {
    assert.ok(cerca(puntoEstrella(p, 10), puntoEstrella(p + 0.01, 10)) < 1);
    assert.ok(Math.hypot(puntoEstrella(p, 10).x, puntoEstrella(p, 10).y) <= 10 + 1e-9);
  }
});
