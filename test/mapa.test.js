const { test } = require("node:test");
const assert = require("node:assert");
const { MAPA_DIVISAS, MAPA_ANCHO, MAPA_FILAS, puntoDelMapa, mapaPasaporte, isValidCode, CURRENCIES, COORDENADAS } = require("../logica.js");

const letraEn = ([x, y]) => MAPA_FILAS[y]?.[x];

test("cada punto es tierra sin divisa o de una que existe", () => {
  for (const letra of new Set(MAPA_FILAS.join("").replace(/[ .]/g, ""))) assert.ok(isValidCode(MAPA_DIVISAS[letra]), letra);
  assert.ok(MAPA_FILAS.every((f) => f.length <= MAPA_ANCHO));
});

test("las ciudades del interior caen en su país", () => {
  for (const [code, lat, lon] of [["EUR", 40.4, -3.7], ["USD", 39.7, -105], ["BRL", -15.8, -47.9], ["INR", 23, 79], ["AUD", -25, 134], ["ZAR", -29, 25]]) {
    assert.equal(MAPA_DIVISAS[letraEn(puntoDelMapa(lat, lon))], code);
  }
});

test("todas las divisas se pueden encender", () => {
  for (const { code } of CURRENCIES) {
    const { sitios } = mapaPasaporte([{ divisa: code }]);
    assert.ok(sitios[0]?.puntos.length, code);
  }
});

test("lo encendido sale de la tierra, y los pequeños van por su ciudad", () => {
  const todo = mapaPasaporte([]).tierra.length;
  const { tierra, sitios } = mapaPasaporte([{ divisa: "JPY" }, { divisa: "SGD" }]);
  assert.equal(tierra.length, todo - sitios[0].puntos.length);
  assert.deepEqual(sitios[1].puntos, [puntoDelMapa(...COORDENADAS.SGD)]);
  assert.deepEqual(mapaPasaporte().sitios, []);
});
