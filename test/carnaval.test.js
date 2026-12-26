const { test } = require("node:test");
const assert = require("node:assert");
const { tocaCarnaval, CARNAVAL_TONOS, rizoSerpentina, crearSerpentinas, crearConfetiCarnaval } = require("../logica.js");

test("del sábado al martes de Carnaval, una vez al día", () => {
  // Pascua de 2027, el 28 de marzo: Ceniza el 10 de febrero.
  assert.equal(tocaCarnaval("2027-02-05", null), false);
  assert.equal(tocaCarnaval("2027-02-06", null), true);
  assert.equal(tocaCarnaval("2027-02-09", null), true);
  assert.equal(tocaCarnaval("2027-02-10", null), false);
  assert.equal(tocaCarnaval("2027-02-08", "2027-02-08"), false);
  // Cambia con la Pascua: en 2028 es el 16 de abril.
  assert.equal(tocaCarnaval("2028-02-29", null), true);
  assert.equal(tocaCarnaval("2028-02-09", null), false);
  assert.equal(tocaCarnaval("nada", null), false);
});

test("la serpentina baja lo que mide y se riza", () => {
  const d = rizoSerpentina(100, { vueltas: 4, radio: 6, pasos: 40 });
  assert.match(d, /^M0\.0 0\.0L/);
  const ys = [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[2]));
  assert.ok(Math.abs(ys.at(-1) - 100) < 6);
  // Hace bucles: en algún punto sube un poco antes de seguir bajando.
  assert.ok(ys.some((y, i) => i && y < ys[i - 1]));
});

test("serpentinas repartidas a lo ancho y confeti de todos los colores", () => {
  let n = 0;
  const azar = () => ((n = (n * 9301 + 49297) % 233280) / 233280);
  const s = crearSerpentinas(6, 360, azar);
  assert.equal(s.length, 6);
  assert.ok(s.every((x, i) => x.x > 0 && x.x < 360 && (!i || x.x > s[i - 1].x)));
  assert.deepEqual(s.map((x) => x.tono), CARNAVAL_TONOS);
  const c = crearConfetiCarnaval(60, 360, azar);
  assert.ok(c.every((t) => t.x >= 0 && t.x <= 360 && CARNAVAL_TONOS.includes(t.tono)));
  assert.ok(c.some((t) => t.tira));
});
