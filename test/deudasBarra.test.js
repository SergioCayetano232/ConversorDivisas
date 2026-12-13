const { test } = require("node:test");
const assert = require("node:assert");
const { esDeudasBarra, resumenDeudasBarra } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = (id, valor, pagador = 0) => ({
  id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Cena", cuando: new Date(2026, 10, 3, 21).getTime(),
  categoria: "comida", pago: "tarjeta", comision: 0, ...(pagador ? { pagador } : {}),
});
const viaje = (gastos, extra = {}) => ({ id: "j", nombre: "Japón", personas: 3, gente: ["", "Ana", "Luis"], gastos, ...extra });

test("entiende deudas y quién debe, y nada más", () => {
  for (const t of ["deudas", " Deuda ", "quién debe", "quien debe", "debts", "who owes"]) assert.equal(esDeudasBarra(t), true, t);
  for (const t of ["deudas 20", "cuentas", "", undefined]) assert.equal(esDeudasBarra(t), false, String(t));
});

test("lo que te deben, de más a menos", () => {
  ponerIdioma("es");
  const r = resumenDeudasBarra(viaje([gasto("a", 90), gasto("b", 30, 1)]));
  assert.equal(r.principal, "💸 Luis te debe 40,00 EUR · Ana te debe 10,00 EUR");
  assert.deepEqual(r.detalle, ["Japón"]);
});

test("lo tuyo va delante aunque lo de los demás sea más", () => {
  ponerIdioma("es");
  // Entre cuatro a 30: tú pones 20, Ana 90, Luis 10 y Eva nada.
  const r = resumenDeudasBarra(viaje([gasto("a", 20), gasto("b", 90, 1), gasto("c", 10, 2)], { personas: 4, gente: ["", "Ana", "Luis", "Eva"] }));
  assert.equal(r.principal, "💸 Le debes 10,00 EUR a Ana · Eva le debe 30,00 EUR a Ana · Luis le debe 20,00 EUR a Ana");
});

test("con más de tres, los demás van contados", () => {
  ponerIdioma("es");
  assert.ok(resumenDeudasBarra(viaje([gasto("a", 100)], { personas: 5, gente: [] })).principal.endsWith(" · y 1 más"));
});

test("en paz, sin nadie más y sin gastos", () => {
  ponerIdioma("es");
  assert.equal(resumenDeudasBarra(viaje([gasto("a", 30), gasto("b", 30, 1), gasto("c", 30, 2)])).principal, "🤝 Las cuentas cuadran: nadie debe nada");
  assert.equal(resumenDeudasBarra(viaje([gasto("a", 30)], { personas: 1 })).principal, "En Japón solo vas tú: no hay cuentas que hacer");
  assert.equal(resumenDeudasBarra(viaje([])).principal, "En Japón aún no has apuntado nada");
  assert.equal(resumenDeudasBarra(null), null);
});

test("lo ya pagado no sale, y en inglés", () => {
  ponerIdioma("en");
  const saldados = [{ id: "s", de: 2, a: 0, importe: 40, to: "EUR", cuando: 1 }];
  assert.equal(resumenDeudasBarra(viaje([gasto("a", 90), gasto("b", 30, 1)], { saldados })).principal, "💸 Ana owes you 10.00 EUR");
  ponerIdioma("es");
});
