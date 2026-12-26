const { test } = require("node:test");
const assert = require("node:assert");
const { guillocheDe, GUILLOCHE } = require("../logica.js");

const puntos = (d) => [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);

test("cuatro anillos de roseta y seis ondas, todo dentro de la cara", () => {
  const g = guillocheDe("JPY");
  assert.equal(g.roseta.length, 4);
  assert.equal(g.ondas.length, 6);
  for (const [x, y] of [...g.roseta, ...g.ondas].flatMap(puntos)) {
    assert.ok(x >= 0 && x <= GUILLOCHE.ancho && y >= 0 && y <= GUILLOCHE.alto, `${x},${y} se sale`);
  }
});

test("la roseta se cierra sobre sí misma", () => {
  for (const d of guillocheDe("EUR").roseta) {
    assert.match(d, /^M.*Z$/);
    assert.ok(!d.includes("NaN"));
  }
});

test("cada divisa el suyo, y siempre el mismo", () => {
  assert.deepEqual(guillocheDe("THB"), guillocheDe("THB"));
  assert.notDeepEqual(guillocheDe("THB").roseta, guillocheDe("USD").roseta);
});

test("sin divisa válida, nada", () => {
  assert.equal(guillocheDe("xx"), null);
  assert.equal(guillocheDe(undefined), null);
});
