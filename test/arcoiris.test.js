const { test } = require("node:test");
const assert = require("node:assert");
const { arcoiris, momentoArcoiris, ARCOIRIS_COLORES, ARCOIRIS_MS, ARCOIRIS_SALE_MS } = require("../logica.js");

test("siete bandas, del rojo por fuera al violeta por dentro, sin huecos", () => {
  const a = arcoiris(400, 600);
  assert.equal(a.bandas.length, 7);
  assert.deepEqual(a.bandas.map((b) => b.color), ARCOIRIS_COLORES);
  for (let i = 1; i < 7; i += 1) assert.equal(Math.round((a.bandas[i - 1].r - a.bandas[i].r) * 1000) / 1000, Math.round(a.grosor * 1000) / 1000);
  // Más ancho que la pantalla y nacido abajo: solo se ve un trozo del arco.
  assert.ok(a.bandas[0].r * 2 > 400 * 1.2);
  assert.ok(a.y > 600 / 2);
});

test("sale dibujándose, se queda y se apaga", () => {
  assert.deepEqual(momentoArcoiris(-10), { luz: 0, barrido: 0 });
  const empieza = momentoArcoiris(100);
  assert.ok(empieza.luz > 0 && empieza.luz < 0.2);
  assert.ok(empieza.barrido > 0 && empieza.barrido < 0.5);
  assert.deepEqual(momentoArcoiris(ARCOIRIS_SALE_MS), { luz: 1, barrido: 1 });
  const casiFin = momentoArcoiris(ARCOIRIS_MS - 100);
  assert.ok(casiFin.luz < 0.1 && casiFin.barrido === 1);
  assert.equal(momentoArcoiris(ARCOIRIS_MS).luz, 0);
  // El barrido nunca vuelve atrás.
  let antes = 0;
  for (let t = 0; t <= ARCOIRIS_MS; t += 50) {
    const { barrido } = momentoArcoiris(t);
    assert.ok(barrido >= antes);
    antes = barrido;
  }
});
