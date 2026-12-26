const { test } = require("node:test");
const assert = require("node:assert");
const { tocaDiwali, DIWALI_DIAS, crearDiyas } = require("../logica.js");

test("el día de Diwali y el siguiente, una vez al día", () => {
  assert.equal(DIWALI_DIAS, 2);
  assert.equal(tocaDiwali("2026-11-07", null), false);
  assert.equal(tocaDiwali("2026-11-08", null), true);
  assert.equal(tocaDiwali("2026-11-09", "2026-11-08"), true);
  assert.equal(tocaDiwali("2026-11-09", "2026-11-09"), false);
  assert.equal(tocaDiwali("2026-11-10", null), false);
  // Va con la luna: otro día cada año.
  assert.equal(tocaDiwali("2027-10-29", null), true);
  assert.equal(tocaDiwali("2027-11-08", null), false);
});

test("las diyas llenan el ancho y se encienden del centro hacia fuera", () => {
  const d = crearDiyas(380, () => 0);
  assert.equal(d.length, 8);
  assert.ok(d.every((x, i) => !i || x.x > d[i - 1].x));
  const orden = d.map((x) => x.enciende);
  // Las dos del medio, primero; las de los bordes, las últimas.
  assert.equal(orden[3], orden[4]);
  assert.ok(orden[3] < orden[2] && orden[2] < orden[0]);
  assert.equal(orden[0], orden[7]);
  assert.equal(crearDiyas(100).length, 5);
});
