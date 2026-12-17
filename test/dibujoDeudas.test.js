const { test } = require("node:test");
const assert = require("node:assert");
const { dibujoDeudas, DEUDAS_MAX } = require("../logica.js");

test("una deuda: dos caras a la misma altura y la cifra en medio", () => {
  const d = dibujoDeudas([{ de: 1, a: 0, importe: 32.75 }]);
  assert.equal(d.nodos.length, 2);
  const [debe, cobra] = d.nodos;
  assert.deepEqual([debe.quien, debe.lado, cobra.quien, cobra.lado], [1, "debe", 0, "cobra"]);
  assert.equal(debe.y, cobra.y);
  assert.ok(debe.x < cobra.x);
  const [f] = d.flechas;
  assert.equal(f.grosor, 3);
  assert.equal(f.etiqueta.y, debe.y);
  assert.ok(Math.abs(f.etiqueta.x - d.ancho / 2) <= 3);
  assert.match(f.d, /^M[\d.]+ [\d.]+C/);
});

test("el que debe a dos sale una vez, y cada cobrador con su fila", () => {
  const d = dibujoDeudas([{ de: 2, a: 0, importe: 40 }, { de: 2, a: 1, importe: 10 }, { de: 3, a: 1, importe: 5 }]);
  const izquierda = d.nodos.filter((n) => n.lado === "debe").map((n) => n.quien);
  const derecha = d.nodos.filter((n) => n.lado === "cobra").map((n) => n.quien);
  assert.deepEqual(izquierda, [2, 3]);
  assert.deepEqual(derecha, [0, 1]);
  // La pequeña es más fina, pero no menos de 1
  assert.ok(d.flechas[2].grosor < d.flechas[0].grosor && d.flechas[2].grosor >= 1);
  // Todo dentro del dibujo
  for (const n of d.nodos) assert.ok(n.y > 0 && n.y < d.alto);
});

test("con varias flechas las cifras se acercan al que paga, para que no se pisen", () => {
  const d = dibujoDeudas([{ de: 1, a: 0, importe: 10 }, { de: 2, a: 3, importe: 10 }]);
  for (const f of d.flechas) assert.ok(f.etiqueta.x < d.ancho / 2);
});

test("el bote es una cara más", () => {
  const d = dibujoDeudas([{ de: "bote", a: 1, importe: 20 }]);
  assert.equal(d.nodos[0].quien, "bote");
});

test("sin deudas o con demasiada gente, nada que dibujar", () => {
  assert.equal(dibujoDeudas([]), null);
  assert.equal(dibujoDeudas(null), null);
  const muchos = Array.from({ length: DEUDAS_MAX }, (_, i) => ({ de: i + 1, a: 0, importe: 1 }));
  assert.equal(dibujoDeudas(muchos), null);
});
