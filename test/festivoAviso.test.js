const { test } = require("node:test");
const assert = require("node:assert");
const { tocaFestivo, mensajeFestivo, FESTIVO_HORA, leerViajes } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = (id, from = "JPY") => ({
  id, from, to: "EUR", cantidad: 1600, valor: 10, concepto: "Cena", cuando: new Date(2026, 10, 1, 21).getTime(),
  categoria: "comida", pago: "tarjeta", comision: 0,
});
// Japón, del 1 al 10 de noviembre. El 3 es el Día de la Cultura.
const japon = (extra = {}) => ({
  id: "j", nombre: "Japón", personas: 1, color: "oro", cajero: [],
  presupuesto: { importe: 1000, to: "EUR", desde: "2026-11-01", hasta: "2026-11-10" },
  gastos: [gasto("a")],
  ...extra,
});
const viajes = (...lista) => leerViajes({ activo: lista[0].id, lista });
const el = (mes, dia, hora = 19) => new Date(2026, mes - 1, dia, hora);

test("la víspera por la tarde, con el festivo de mañana", () => {
  const aviso = tocaFestivo(viajes(japon()), {}, el(11, 2));
  assert.equal(aviso.viaje.id, "j");
  assert.equal(aviso.code, "JPY");
  assert.equal(aviso.fecha, "2026-11-03");
  assert.equal(aviso.dias, 1);
});

test("ni por la mañana, ni si mañana no es festivo, ni dos veces", () => {
  assert.equal(tocaFestivo(viajes(japon()), {}, el(11, 2, FESTIVO_HORA - 1)), null);
  assert.ok(tocaFestivo(viajes(japon()), {}, el(11, 2, FESTIVO_HORA)));
  assert.equal(tocaFestivo(viajes(japon()), {}, el(11, 4)), null);
  assert.equal(tocaFestivo(viajes(japon()), { j: "2026-11-03" }, el(11, 2)), null);
});

test("solo si mañana estás de viaje", () => {
  // El 23 es festivo, pero ya has vuelto.
  assert.equal(tocaFestivo(viajes(japon()), {}, el(11, 22)), null);
  // La víspera de salir sí: mañana ya estás allí.
  const antes = japon({ presupuesto: { importe: 1000, to: "EUR", desde: "2026-11-03", hasta: "2026-11-10" } });
  assert.ok(tocaFestivo(viajes(antes), {}, el(11, 2)));
  assert.equal(tocaFestivo(viajes(japon({ presupuesto: { importe: 1000, to: "EUR" } })), {}, el(11, 2)), null);
});

test("cuenta los que van seguidos", () => {
  const golden = japon({ presupuesto: { importe: 1000, to: "EUR", desde: "2026-05-01", hasta: "2026-05-10" } });
  assert.equal(tocaFestivo(viajes(golden), {}, el(5, 2)).dias, 3);
});

test("con la divisa del tramo de mañana, y en casa no avisa", () => {
  const tramos = [
    { id: "t1", nombre: "Viena", desde: "2026-10-20", divisa: "EUR" },
    { id: "t2", nombre: "Budapest", desde: "2026-10-22", divisa: "HUF" },
  ];
  const ruta = japon({
    id: "r", nombre: "Centroeuropa", tramos, gastos: [gasto("a", "HUF")],
    presupuesto: { importe: 1000, to: "EUR", desde: "2026-10-20", hasta: "2026-10-28" },
  });
  const aviso = tocaFestivo(viajes(ruta), {}, el(10, 22));
  assert.equal(aviso.code, "HUF");
  assert.equal(aviso.clave, "nacional");
  // Navidad en Viena: allí el euro es el de casa.
  const enViena = japon({ id: "v", tramos: [tramos[0]], gastos: [], presupuesto: { importe: 1000, to: "EUR", desde: "2026-12-20", hasta: "2026-12-28" } });
  assert.equal(tocaFestivo(viajes(enViena), {}, el(12, 24)), null);
});

test("el mensaje dice dónde, cuál y que saques efectivo", () => {
  ponerIdioma("es");
  const golden = mensajeFestivo({ code: "JPY", clave: "golden", dias: 3 });
  assert.match(golden.titulo, /Mañana es festivo en 🇯🇵 Japón/);
  assert.match(golden.cuerpo, /^Golden Week, 3 días seguidos\. Bancos/);
  // "festivo" a secas no lleva nombre delante.
  assert.match(mensajeFestivo({ code: "JPY", clave: "festivo", dias: 1 }).cuerpo, /^Bancos/);
  assert.match(mensajeFestivo({ code: "EUR", clave: "navidad", dias: 2 }).titulo, /la zona euro/);
  ponerIdioma("en");
  assert.match(mensajeFestivo({ code: "JPY", clave: "golden", dias: 3 }).titulo, /Tomorrow is a holiday in 🇯🇵 Japan/);
  ponerIdioma("es");
});
