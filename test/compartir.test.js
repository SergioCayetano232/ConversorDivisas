const { test } = require("node:test");
const assert = require("node:assert");
const { resumenParaCompartir, destacados, mediaPorGasto } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const hora = (dia, h = 12) => new Date(...dia.split("-").map((n, i) => (i === 1 ? n - 1 : Number(n))), h).getTime();
const gasto = (id, dia, valor, categoria, to = "EUR") => ({
  id, from: "JPY", to, cantidad: valor * 160, valor, concepto: "", cuando: hora(dia), categoria,
});
const HOY = "2026-10-03";
// Como en el popup: lo último apuntado va primero.
const gastos = [
  gasto("3", "2026-10-03", 20, "transporte"),
  gasto("2", "2026-10-02", 30, "comida"),
  gasto("1", "2026-10-01", 50, "comida"),
];

test("sin gastos no hay nada que compartir", () => {
  ponerIdioma("es");
  assert.equal(resumenParaCompartir({ nombre: "Japón", gastos: [], presupuesto: null }, HOY), "");
});

test("el resumen entero, con categorías, días y presupuesto", () => {
  ponerIdioma("es");
  const presupuesto = { importe: 300, to: "EUR", hasta: "2026-10-10" };
  assert.equal(resumenParaCompartir({ nombre: "Japón", gastos, presupuesto }, HOY), [
    "*🧳 Japón*",
    "Total: *100,00 EUR* en 3 gastos (33,33 EUR de media)",
    "🏆 Lo más caro: Comida, 50,00 EUR (1 oct)",
    "📅 El día que más: 1 oct, 50,00 EUR",
    "💱 Cambio medio: 1 EUR = 160,0 JPY",
    "",
    "*En qué se ha ido*",
    "🍽️ Comida: 80,00 EUR (80 %)",
    "🚕 Transporte: 20,00 EUR (20 %)",
    "",
    "*Por días*",
    "1 oct: 50,00 EUR",
    "Ayer: 30,00 EUR",
    "Hoy: 20,00 EUR",
    "",
    "💰 Presupuesto: 100,00 EUR de 300,00 EUR. Quedan 200,00 EUR",
  ].join("\n"));
});

test("lo que no dice nada se queda fuera", () => {
  ponerIdioma("es");
  const uno = [gasto("1", HOY, 12.5, "comida")];
  assert.equal(resumenParaCompartir({ nombre: "Lisboa", gastos: uno, presupuesto: null }, HOY), "*🧳 Lisboa*\nTotal: *12,50 EUR* en 1 gasto");
});

test("si te has pasado del presupuesto, lo dice", () => {
  ponerIdioma("es");
  const presupuesto = { importe: 80, to: "EUR", hasta: "2026-10-10" };
  assert.match(resumenParaCompartir({ nombre: "Japón", gastos, presupuesto }, HOY), /💸 Presupuesto: 100,00 EUR de 80,00 EUR\. Nos hemos pasado 20,00 EUR$/);
});

test("con dos divisas suma cada una por su lado", () => {
  ponerIdioma("es");
  const mezcla = [gasto("1", HOY, 10, "comida", "USD"), gasto("2", HOY, 40, "comida")];
  assert.match(resumenParaCompartir({ nombre: "Viaje", gastos: mezcla, presupuesto: null }, HOY), /Total: \*40,00 EUR \+ 10,00 USD\* en 2 gastos/);
});

test("en inglés, con los números a la inglesa", () => {
  ponerIdioma("en");
  const texto = resumenParaCompartir({ nombre: "Japan", gastos, presupuesto: null }, HOY);
  assert.match(texto, /Total: \*100\.00 EUR\* across 3 expenses/);
  assert.match(texto, /🍽️ Food: 80\.00 EUR \(80%\)/);
  assert.match(texto, /\*By day\*/);
  ponerIdioma("es");
});

test("lo más caro va con su concepto si lo tiene", () => {
  ponerIdioma("es");
  const conHotel = [...gastos, { ...gasto("4", "2026-10-02", 120, "alojamiento"), concepto: "Hotel" }];
  assert.match(resumenParaCompartir({ nombre: "Japón", gastos: conHotel, presupuesto: null }, HOY), /\n🏆 Lo más caro: Hotel, 120,00 EUR \(Ayer\)\n📅 El día que más: Ayer, 150,00 EUR\n/);
});

test("con un gasto no hay destacados, y con dos días tampoco el día", () => {
  assert.deepEqual(destacados([gasto("1", HOY, 10, "comida")]), { caro: null, dia: null, barato: null });
  const dos = destacados([gasto("2", HOY, 10, "comida"), gasto("1", "2026-10-02", 30, "comida")]);
  assert.equal(dos.caro.id, "1");
  assert.equal(dos.dia, null);
});

test("los destacados solo miran la divisa que más suma", () => {
  const mezcla = [gasto("4", HOY, 60, "comida", "USD"), ...gastos];
  const { caro, dia } = destacados(mezcla);
  assert.equal(caro.id, "1");
  assert.deepEqual(dia, { dia: "2026-10-01", total: 50, to: "EUR" });
});

test("con comisiones, dice lo que se ha llevado el banco", () => {
  ponerIdioma("es");
  const conComision = [{ ...gastos[0], valor: 20.4, comision: 2 }, ...gastos.slice(1)];
  const lineas = resumenParaCompartir({ nombre: "Japón", gastos: conComision, presupuesto: null }, HOY).split("\n");
  assert.equal(lineas[4], "💳 Comisiones del banco: 0,40 EUR");
});

test("con tarjeta y efectivo, dice cuánto de cada", () => {
  ponerIdioma("es");
  const mezcla = [{ ...gastos[0], pago: "efectivo" }, ...gastos.slice(1)];
  const lineas = resumenParaCompartir({ nombre: "Japón", gastos: mezcla, presupuesto: null }, HOY).split("\n");
  assert.equal(lineas[4], "💳 80 % con tarjeta · 💵 20 % en efectivo");
  ponerIdioma("en");
  const ingles = resumenParaCompartir({ nombre: "Japan", gastos: mezcla, presupuesto: null }, HOY);
  assert.ok(ingles.includes("💳 80% by card · 💵 20% in cash"));
});

test("si todo fue de una manera, no lo dice", () => {
  ponerIdioma("es");
  const todoEfectivo = gastos.map((g) => ({ ...g, pago: "efectivo" }));
  for (const lista of [gastos, todoEfectivo]) {
    assert.ok(!resumenParaCompartir({ nombre: "Japón", gastos: lista, presupuesto: null }, HOY).includes("en efectivo"));
  }
});

test("un poco de efectivo que redondea a 0 % no sale", () => {
  ponerIdioma("es");
  const casiNada = [gasto("4", "2026-10-03", 0.2, "comida"), ...gastos].map((g, i) => ({ ...g, pago: i === 0 ? "efectivo" : "tarjeta" }));
  assert.ok(!resumenParaCompartir({ nombre: "Japón", gastos: casiNada, presupuesto: null }, HOY).includes("en efectivo"));
});

test("el día que menos, sin contar hoy, que aún no ha acabado", () => {
  ponerIdioma("es");
  const cuatro = [...gastos, gasto("0", "2026-09-30", 40, "comida")];
  const lineas = resumenParaCompartir({ nombre: "Japón", gastos: cuatro, presupuesto: null }, HOY).split("\n");
  assert.equal(lineas[3], "📅 El día que más: 1 oct, 50,00 EUR");
  assert.equal(lineas[4], "🪶 El día que menos: Ayer, 30,00 EUR");
  ponerIdioma("en");
  assert.ok(resumenParaCompartir({ nombre: "Japan", gastos: cuatro, presupuesto: null }, HOY).includes("🪶 Quietest day: Yesterday, 30.00 EUR"));
  ponerIdioma("es");
});

test("con dos días acabados, o si todos gastan igual, no hay día barato", () => {
  assert.equal(destacados(gastos, HOY).barato, null);
  const iguales = [gasto("3", "2026-10-03", 30, "comida"), gasto("2", "2026-10-02", 30, "comida"), gasto("1", "2026-10-01", 30, "comida")];
  assert.equal(destacados(iguales, "2026-10-05").barato, null);
});

test("la media por gasto, solo en la divisa que más suma", () => {
  assert.deepEqual(mediaPorGasto(gastos), { media: 100 / 3, to: "EUR" });
  // El de dólares no entra ni en la suma ni en la cuenta de gastos.
  assert.deepEqual(mediaPorGasto([gasto("9", HOY, 5, "comida", "USD"), ...gastos]), { media: 100 / 3, to: "EUR" });
  assert.equal(mediaPorGasto([gasto("1", HOY, 10, "comida")]), null, "con uno, la media es él");
  assert.equal(mediaPorGasto([]), null);
  ponerIdioma("en");
  assert.match(resumenParaCompartir({ nombre: "Japan", gastos, presupuesto: null }, HOY), /across 3 expenses \(33\.33 EUR on average\)/);
  ponerIdioma("es");
});
