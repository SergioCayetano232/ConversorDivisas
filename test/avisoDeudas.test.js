const { test } = require("node:test");
const assert = require("node:assert");
const { tocaDeudas, mensajeDeudas, DEUDAS_HORA, leerViajes } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = (id, valor, pagador = 0) => ({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Cena", cuando: new Date(2026, 10, 3, 21).getTime(),
  categoria: "comida", pago: "tarjeta", comision: 0, ...(pagador ? { pagador } : {}),
});
// Japón, del 1 al 10 de noviembre, entre tres: pagas tú 90 y Ana 30. Tocan a
// 40, así que Luis te debe 40 y Ana 10.
const japon = (extra = {}) => ({
  id: "j", nombre: "Japón", personas: 3, gente: ["", "Ana", "Luis"], color: "oro", cajero: [],
  presupuesto: { importe: 1000, to: "EUR", desde: "2026-11-01", hasta: "2026-11-10" },
  gastos: [gasto("a", 90), gasto("b", 30, 1)],
  ...extra,
});
const viajes = (...lista) => leerViajes({ activo: lista[0].id, lista });
const el = (dia, hora = 12) => new Date(2026, 10, dia, hora);

test("el día después de volver, con lo que te deben", () => {
  const aviso = tocaDeudas(viajes(japon()), {}, el(11));
  assert.equal(aviso.viaje.id, "j");
  assert.equal(aviso.hasta, "2026-11-10");
  assert.deepEqual(aviso.pagos.map((p) => [p.de, p.a, p.importe]), [[2, 0, 40], [1, 0, 10]]);
});

test("ni antes de volver ni pasados tres días, ni antes de las diez", () => {
  assert.equal(tocaDeudas(viajes(japon()), {}, el(10)), null);
  assert.equal(tocaDeudas(viajes(japon()), {}, el(5)), null);
  assert.ok(tocaDeudas(viajes(japon()), {}, el(13)));
  assert.equal(tocaDeudas(viajes(japon()), {}, el(14)), null);
  assert.equal(tocaDeudas(viajes(japon()), {}, el(11, DEUDAS_HORA - 1)), null);
  assert.ok(tocaDeudas(viajes(japon()), {}, el(11, DEUDAS_HORA)));
});

test("una vez por viaje y fecha de vuelta", () => {
  assert.equal(tocaDeudas(viajes(japon()), { j: "2026-11-10" }, el(11)), null);
  const alargado = japon({ presupuesto: { importe: 1000, to: "EUR", desde: "2026-11-01", hasta: "2026-11-12" } });
  assert.equal(tocaDeudas(viajes(alargado), { j: "2026-11-10" }, el(13)).hasta, "2026-11-12");
});

test("sin cuentas de verdad no molesta", () => {
  // Solo pagaste tú: la gente estaba para el por cabeza.
  assert.equal(tocaDeudas(viajes(japon({ gastos: [gasto("a", 90)] })), {}, el(11)), null);
  // Sin fecha de vuelta no sé cuándo acabó.
  assert.equal(tocaDeudas(viajes(japon({ presupuesto: null })), {}, el(11)), null);
  // Ya os lo habéis dado todo.
  const saldados = [
    { id: "s1", de: 2, a: 0, importe: 40, to: "EUR", cuando: 1 },
    { id: "s2", de: 1, a: 0, importe: 10, to: "EUR", cuando: 2 },
  ];
  assert.equal(tocaDeudas(viajes(japon({ saldados })), {}, el(11)), null);
});

test("con lo que pagó otro aunque ya te dieran algo, solo lo que queda", () => {
  const saldados = [{ id: "s1", de: 2, a: 0, importe: 40, to: "EUR", cuando: 1 }];
  const aviso = tocaDeudas(viajes(japon({ saldados })), {}, el(11));
  assert.deepEqual(aviso.pagos.map((p) => [p.de, p.a, p.importe]), [[1, 0, 10]]);
});

test("lo que les debes a otros también", () => {
  const aviso = tocaDeudas(viajes(japon({ gastos: [gasto("a", 30), gasto("b", 90, 1)] })), {}, el(11));
  assert.deepEqual(aviso.pagos.map((p) => [p.de, p.a, p.importe]), [[0, 1, 10]]);
});

test("el mensaje: primero lo que te deben, del más al menos", () => {
  ponerIdioma("es");
  const aviso = { viaje: { nombre: "Japón", gente: ["", "Ana", "Luis"] }, to: "EUR", pagos: [
    { de: 0, a: 2, importe: 5 }, { de: 1, a: 0, importe: 10 }, { de: 2, a: 0, importe: 40 },
  ] };
  assert.deepEqual(mensajeDeudas(aviso), {
    titulo: "💸 Cuentas de Japón sin cerrar",
    cuerpo: "Luis te debe 40,00 EUR · Ana te debe 10,00 EUR · Le debes 5,00 EUR a Luis. Cuando os lo deis, márcalo como pagado.",
  });
  const muchos = { ...aviso, viaje: { nombre: "", gente: [] }, pagos: [1, 2, 3, 4, 5].map((i) => ({ de: i, a: 0, importe: i })) };
  const { titulo, cuerpo } = mensajeDeudas(muchos);
  assert.equal(titulo, "💸 Cuentas del viaje sin cerrar");
  assert.match(cuerpo, /^Persona 6 te debe 5,00 EUR · Persona 5 te debe 4,00 EUR · Persona 4 te debe 3,00 EUR · y 2 más\./);
});

test("en inglés", () => {
  ponerIdioma("en");
  const { titulo, cuerpo } = mensajeDeudas({ viaje: { nombre: "Japan", gente: ["", "Ana"] }, to: "EUR", pagos: [{ de: 1, a: 0, importe: 10 }] });
  assert.equal(titulo, "💸 Japan accounts still open");
  assert.equal(cuerpo, "Ana owes you 10.00 EUR. Once you've settled up, mark it as paid.");
  ponerIdioma("es");
});
