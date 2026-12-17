const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, leerEstancias, ponerEstancia, entranEnGasto, cuentasViaje, consumoGente, porPersona, leerViajes, resumenParaCompartir } = require("../logica.js");

const dia = (iso) => new Date(`${iso}T20:00`).getTime();
let n = 0;
const gasto = (iso, valor, extra = {}) => crearGasto({ id: `g${(n += 1)}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, cuando: dia(iso), concepto: "Cena", categoria: "comida", ...extra });

// Tú pagas todo. Ana llega el día 3 y Luis se va el día 2.
const estancias = [null, { desde: "2026-07-03" }, { hasta: "2026-07-02" }];
// Como en la app, el más nuevo primero.
const gastos = [gasto("2026-07-04", 40), gasto("2026-07-03", 40), gasto("2026-07-02", 60), gasto("2026-07-01", 90)];

test("cada gasto de todos, solo entre los que estaban ese día", () => {
  assert.deepEqual(entranEnGasto(gastos[3], 3, estancias), [0, 2]);
  assert.deepEqual(entranEnGasto(gastos[1], 3, estancias), [0, 1]);
  const c = cuentasViaje(gastos, 3, [], [], estancias);
  // Tú: 45+30+20+20 · Ana: 20+20 · Luis: 45+30
  assert.deepEqual(c.gente.map((p) => p.parte), [115, 40, 75]);
  assert.deepEqual(c.pagos, [{ de: 2, a: 0, importe: 75 }, { de: 1, a: 0, importe: 40 }]);
});

test("sin fechas, como siempre", () => {
  assert.deepEqual(cuentasViaje(gastos, 3).gente.map((p) => p.parte), [76.67, 76.67, 76.66]);
  assert.deepEqual(cuentasViaje(gastos, 3, [], [], []), cuentasViaje(gastos, 3));
});

test("si elegiste a mano quién entra, eso manda", () => {
  const soloAna = gasto("2026-07-01", 30, { entre: [0, 1] });
  assert.deepEqual(entranEnGasto(soloAna, 3, estancias), [0, 1]);
});

test("si las fechas no dejan a nadie, entran todos", () => {
  assert.deepEqual(entranEnGasto(gastos[0], 2, [{ desde: "2026-08-01" }, { desde: "2026-08-01" }]), [0, 1]);
});

test("con fechas ya no es a partes iguales, y el por cabeza pasa a ser lo tuyo", () => {
  const consumo = consumoGente(gastos, 3, estancias);
  assert.equal(consumo.igual, false);
  assert.deepEqual(consumo.gente.map((p) => p.parte), [115, 40, 75]);
  // Luis estuvo 2 días (30 + 20, que Ana estaba): lo suyo al día, contra sus días
  const luis = consumoGente(gastos, 3, [null, null, { desde: "2026-07-01", hasta: "2026-07-02" }]);
  assert.equal(luis.gente[2].alDia, 50 / 2);
  assert.equal(porPersona(gastos, 3, estancias).tuyo, true);
  assert.equal(porPersona(gastos, 3).tuyo, undefined);
});

test("leer y poner fechas: al revés no vale, y los huecos se quedan", () => {
  assert.deepEqual(leerEstancias([null, { desde: "2026-07-05", hasta: "2026-07-01" }, { desde: "ayer" }]), []);
  assert.deepEqual(leerEstancias("no"), []);
  assert.deepEqual(ponerEstancia([], 2, { desde: "2026-07-03" }), [null, null, { desde: "2026-07-03" }]);
  assert.deepEqual(ponerEstancia([null, null, { desde: "2026-07-03" }], 2, {}), []);
});

test("se guardan con el viaje y salen en el resumen", () => {
  const { lista } = leerViajes({ activo: "v", lista: [{ id: "v", nombre: "Playa", gastos, personas: 3, estancias, gente: ["", "Ana", "Luis"] }] });
  assert.deepEqual(lista[0].estancias, [null, { desde: "2026-07-03" }, { hasta: "2026-07-02" }]);
  const texto = resumenParaCompartir(lista[0], "2026-07-05");
  assert.match(texto, /Ana \*40,00 EUR\*/);
  assert.match(texto, /Luis \*75,00 EUR\*/);
});
