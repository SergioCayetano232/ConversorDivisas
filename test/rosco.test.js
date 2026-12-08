const { test } = require("node:test");
const assert = require("node:assert");
const { arcosRosco, ROSCO_HUECO, desglose } = require("../logica.js");

const cerca = (a, b) => Math.abs(a - b) < 1e-9;

test("sin nada, no hay rosco", () => {
  assert.deepEqual(arcosRosco([]), []);
  assert.deepEqual(arcosRosco(null), []);
  assert.deepEqual(arcosRosco([{ categoria: "comida", fraccion: 0 }]), []);
});

test("una categoría sola es la vuelta entera, sin rayita", () => {
  assert.deepEqual(arcosRosco([{ categoria: "comida", fraccion: 1 }]), [{ categoria: "comida", desde: 0, hasta: 1 }]);
});

test("cada arco empieza donde acabó el anterior, con su rayita", () => {
  const arcos = arcosRosco([{ categoria: "comida", fraccion: 0.6 }, { categoria: "ocio", fraccion: 0.4 }]);
  assert.equal(arcos[0].desde, 0);
  assert.ok(cerca(arcos[0].hasta, 0.6 - ROSCO_HUECO));
  assert.ok(cerca(arcos[1].desde, 0.6));
  assert.ok(cerca(arcos[1].hasta, 1 - ROSCO_HUECO));
});

test("a un trozo diminuto la rayita no se lo come", () => {
  const [, fino] = arcosRosco([{ categoria: "comida", fraccion: 0.995 }, { categoria: "ocio", fraccion: 0.005 }]);
  assert.ok(fino.hasta > fino.desde);
  assert.ok(cerca(fino.hasta - fino.desde, 0.0025));
});

test("si las partes no suman uno, se reparten la vuelta igual", () => {
  const arcos = arcosRosco([{ categoria: "a", fraccion: 2 }, { categoria: "b", fraccion: 2 }]);
  assert.ok(cerca(arcos[1].desde, 0.5));
});

test("sale del desglose de siempre, en su orden", () => {
  const g = (categoria, valor) => ({ categoria, valor, to: "JPY" });
  const arcos = arcosRosco(desglose([g("ocio", 100), g("comida", 300)]));
  assert.deepEqual(arcos.map((a) => a.categoria), ["comida", "ocio"]);
  assert.ok(cerca(arcos[1].desde, 0.75));
});
