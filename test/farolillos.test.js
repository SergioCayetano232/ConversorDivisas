const { test } = require("node:test");
const assert = require("node:assert");
const { tocaFarolillos, animalChino, saludoChino, crearFarolillos, FAROLILLOS_DIAS } = require("../logica.js");

test("el Año Nuevo chino y los dos días de después, una vez al día", () => {
  assert.equal(FAROLILLOS_DIAS, 3);
  assert.equal(tocaFarolillos("2027-02-05", null), false);
  assert.equal(tocaFarolillos("2027-02-06", null), true);
  assert.equal(tocaFarolillos("2027-02-08", "2027-02-07"), true);
  assert.equal(tocaFarolillos("2027-02-08", "2027-02-08"), false);
  assert.equal(tocaFarolillos("2027-02-09", null), false);
  // Cambia de fecha cada año, con la luna.
  assert.equal(tocaFarolillos("2026-02-17", null), true);
  assert.equal(tocaFarolillos("2028-01-26", null), true);
  assert.equal(tocaFarolillos("2028-02-06", null), false);
});

test("el animal del año, de doce en doce", () => {
  assert.equal(animalChino(2026), "caballo");
  assert.equal(animalChino(2027), "cabra");
  assert.equal(animalChino(2028), "mono");
  assert.equal(animalChino(2024), "dragon");
  assert.equal(animalChino(2019), "cerdo");
  assert.equal(animalChino(2039), animalChino(2027));
});

test("el saludo, con del o de la según el animal", () => {
  assert.match(saludoChino(2026), /año del caballo|year of the horse/);
  assert.match(saludoChino(2027), /año de la cabra|year of the goat/);
});

test("repartidos a lo ancho, bajando uno tras otro", () => {
  const faroles = crearFarolillos(6, 400, () => 0.5);
  assert.equal(faroles.length, 6);
  assert.ok(faroles.every((f, i) => i === 0 || f.x > faroles[i - 1].x));
  assert.ok(faroles.every((f) => f.x > 0 && f.x < 400));
  assert.ok(faroles.every((f, i) => i === 0 || f.baja > faroles[i - 1].baja));
});

test("los grandes se balancean más despacio, como un péndulo", () => {
  let n = 0;
  const chico = crearFarolillos(1, 400, () => [0, 0.5, 0.5, 0, 0.5, 0.5][n++ % 6])[0];
  n = 0;
  const grande = crearFarolillos(1, 400, () => [0.99, 0.5, 0.5, 0, 0.5, 0.5][n++ % 6])[0];
  assert.ok(grande.tam > chico.tam);
  assert.ok(grande.periodo > chico.periodo);
});
