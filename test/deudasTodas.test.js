const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, cuentasViaje, deudasDeTodos, mensajeDeudasTodas, saldarDeudasTodas } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

let reloj = 0;
const gasto = (id, valor, { pagador, to = "EUR" } = {}) => crearGasto({
  id, from: "JPY", to, cantidad: valor * 160, valor, concepto: "Cena", cuando: ++reloj, categoria: "comida", pagador,
});

const viaje = (id, nombre, gastos, gente, extra = {}) => ({ id, nombre, color: "dorado", gastos, personas: gente.length, gente, saldados: [], ...extra });

// Japón: 90 tuyos entre tres, Ana y Luis te deben 30 cada uno.
// Lisboa: 60 de Ana entre dos, le debes 30... y en Roma te debe 40 más.
const japon = viaje("j", "Japón", [gasto("j1", 90)], ["", "Ana", "Luis"]);
const lisboa = viaje("l", "Lisboa", [gasto("l1", 20, { pagador: 1 })], ["", "ana"]);
const roma = viaje("r", "Roma", [gasto("r1", 80)], ["", "Ana"]);

test("junta a Ana de todos los viajes por el nombre, sin mirar mayúsculas, y compensa", () => {
  ponerIdioma("es");
  const d = deudasDeTodos({ activo: "j", lista: [japon, lisboa], archivados: [roma] });
  const ana = d.personas.find((p) => p.nombre === "Ana");
  // 30 de Japón + 40 de Roma − 10 de Lisboa.
  assert.equal(ana.neto, 60);
  assert.deepEqual(ana.viajes.map((v) => [v.nombre, v.importe]), [["Japón", 30], ["Lisboa", -10], ["Roma", 40]]);
  assert.equal(d.personas[0].nombre, "Ana", "la que más debe, delante");
  assert.equal(d.personas.find((p) => p.nombre === "Luis").neto, 30);
  assert.equal(d.teDeben, 90);
  assert.equal(d.debes, 0);
  assert.equal(d.to, "EUR");
});

test("si todo es del viaje abierto no sale, que eso ya está en sus cuentas", () => {
  assert.equal(deudasDeTodos({ activo: "j", lista: [japon] }), null);
  assert.ok(deudasDeTodos({ activo: "l", lista: [japon, lisboa] }), "con lo de otro viaje, sí");
});

test("sin nombre no sé quién es en otro viaje, y en paz no sale", () => {
  const sinNombre = viaje("s", "Sin", [gasto("s1", 90)], ["", "", ""]);
  assert.equal(deudasDeTodos({ activo: "x", lista: [sinNombre] }), null);
  // 20 de Ana en Lisboa (te toca 10) contra 10 tuyos en otro (le toca 5): no quedáis a cero, pero con 20 y 20 sí.
  const ida = viaje("a", "Ida", [gasto("a1", 20, { pagador: 1 })], ["", "Ana"]);
  const vuelta = viaje("b", "Vuelta", [gasto("b1", 20)], ["", "Ana"]);
  assert.equal(deudasDeTodos({ activo: "x", lista: [ida, vuelta] }), null);
});

test("cada divisa por su lado, y entonces no hay total", () => {
  const usa = viaje("u", "EE. UU.", [gasto("u1", 50, { to: "USD" })], ["", "Ana"]);
  const d = deudasDeTodos({ activo: "x", lista: [japon, usa] });
  assert.deepEqual(d.personas.filter((p) => p.nombre === "Ana").map((p) => [p.to, p.neto]), [["EUR", 30], ["USD", 25]]);
  assert.equal(d.to, null);
});

test("el mensaje trae viaje por viaje y lo que queda, con el enlace de pago", () => {
  ponerIdioma("es");
  const d = deudasDeTodos({ activo: "j", lista: [japon, lisboa], archivados: [roma] });
  const ana = d.personas.find((p) => p.nombre === "Ana");
  assert.equal(mensajeDeudasTodas(ana, "paypal.me/yo"), [
    "*💸 Ana, lo de los viajes*",
    "🧳 Japón: 30,00 EUR",
    "🧳 Lisboa: te debía 10,00 EUR",
    "🧳 Roma: 40,00 EUR",
    "*Me debes 60,00 EUR*",
    "👉 https://paypal.me/yo/60EUR",
  ].join("\n"));
  assert.equal(mensajeDeudasTodas({ ...ana, neto: -5 }), "", "si le debes tú, no hay nada que cobrar");
});

test("pagado todo: cada viaje apunta lo suyo y Ana deja de deber en todos", () => {
  const viajes = { activo: "j", lista: [japon, lisboa], archivados: [roma] };
  const ana = deudasDeTodos(viajes).personas.find((p) => p.nombre === "Ana");
  const despues = saldarDeudasTodas(viajes, ana, { id: "x", cuando: 1 });
  for (const v of [...despues.lista, ...despues.archivados]) {
    const pagos = cuentasViaje(v.gastos, v.personas, v.saldados).pagos;
    assert.ok(!pagos.some((p) => p.de === 1 || p.a === 1), `${v.nombre} queda en paz con Ana`);
  }
  assert.equal(despues.lista[1].saldados[0].de, 0, "en Lisboa el que paga eres tú");
  assert.equal(new Set([...despues.lista, ...despues.archivados].flatMap((v) => v.saldados.map((s) => s.id))).size, 3, "cada uno con su id");
  // Luis sigue debiendo lo suyo, y como es del viaje abierto, ya no sale aquí.
  assert.equal(deudasDeTodos(despues), null);
  assert.equal(deudasDeTodos({ ...despues, activo: "otro" }).personas.map((p) => p.nombre).join(), "Luis");
});

test("en inglés, también", () => {
  ponerIdioma("en");
  const ana = deudasDeTodos({ activo: "j", lista: [japon, lisboa] }).personas.find((p) => p.nombre === "Ana");
  assert.match(mensajeDeudasTodas(ana), /Lisboa: I owed you 10\.00 EUR/);
  ponerIdioma("es");
});
