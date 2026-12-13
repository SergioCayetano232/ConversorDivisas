const { test } = require("node:test");
const assert = require("node:assert");
const { leerBuscarBarra, resumenBuscarBarra, leerOmnibox } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = (valor, dia, concepto, categoria = "transporte") => ({
  id: `${dia}-${valor}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto, categoria, pago: "tarjeta",
  cuando: new Date(2026, 9, dia, 13).getTime(),
});
const viaje = (gastos) => ({ id: "v", nombre: "Japón", gastos, presupuesto: null });
const HOY = "2026-10-17";
const japon = viaje([gasto(10, 17, "Taxi"), gasto(20, 16, "Taxi al hotel"), gasto(10, 15, "taxi"), gasto(60, 15, "Cena", "comida")]);

test("entiende buscar con lo que sea detrás", () => {
  assert.deepEqual(leerBuscarBarra(" buscar taxis ayer "), { consulta: "taxis ayer" });
  assert.deepEqual(leerBuscarBarra("find cash"), { consulta: "cash" });
  assert.deepEqual(leerBuscarBarra("buscar"), { consulta: "" });
  for (const t of ["20 usd", "buscador", "", undefined]) assert.equal(leerBuscarBarra(t), null, String(t));
});

test("cuántos, cuánto suman y lo que pesan", () => {
  const r = resumenBuscarBarra(japon, "taxis", HOY);
  assert.equal(r.principal, "🔎 3 gastos: 40,00 EUR");
  assert.deepEqual(r.detalle, ["Japón", "el 40 % del viaje"]);
  assert.deepEqual(r.palabras, ["taxis"]);
});

test("debajo, por concepto, y al elegir uno salen solo esos", () => {
  const conMetro = viaje([...japon.gastos, gasto(5, 14, "Metro")]);
  const r = resumenBuscarBarra(conMetro, "transporte", HOY);
  assert.deepEqual(r.filas.map((f) => [f.concepto.toLowerCase(), f.texto]), [
    ["taxi", "3 gastos: 40,00 EUR"], ["taxi al hotel", "1 gasto: 20,00 EUR"], ["metro", "1 gasto: 5,00 EUR"],
  ]);
  for (const f of r.filas) assert.equal(resumenBuscarBarra(conMetro, f.consulta, HOY).principal, `🔎 ${f.texto}`);
});

test("con un solo concepto no hay filas", () => {
  assert.deepEqual(resumenBuscarBarra(japon, "cena", HOY).filas, []);
});

test("sin nada que buscar, la pista; y sin ninguno, que no hay", () => {
  assert.ok(resumenBuscarBarra(japon, "", HOY).principal.startsWith("Busca en los gastos"));
  assert.equal(resumenBuscarBarra(japon, "museo", HOY).principal, "Ningún gasto así");
  assert.equal(resumenBuscarBarra(viaje([]), "taxi", HOY).principal, "En Japón aún no has apuntado nada");
  assert.equal(resumenBuscarBarra(null, "taxi", HOY), null);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(resumenBuscarBarra(japon, "dinner", HOY).principal, "No expenses like that");
  assert.equal(resumenBuscarBarra(japon, "cena", HOY).principal, "🔎 1 expense: 60.00 EUR");
  ponerIdioma("es");
});
