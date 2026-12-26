const { test } = require("node:test");
const assert = require("node:assert");
const { PESO_SIN_SABER, pesoDeCompra, leerEquipaje, leerEquipajeEscrito, pesoMaleta, leerViajes } = require("../logica.js");

const compra = (concepto, cantidad = 10, categoria = "compras") => ({ id: concepto, concepto, cantidad, valor: cantidad, categoria, from: "EUR", to: "EUR", cuando: 1 });

test("cada compra pesa lo suyo, y lo que no conozco, medio kilo", () => {
  assert.deepEqual(pesoDeCompra("Botella de sake"), { kg: 1.3, sabido: true });
  assert.deepEqual(pesoDeCompra("Zapatillas Onitsuka"), { kg: 1, sabido: true });
  assert.deepEqual(pesoDeCompra("Té matcha"), { kg: 0.3, sabido: true });
  assert.deepEqual(pesoDeCompra("Imán de nevera"), { kg: 0.1, sabido: true });
  assert.deepEqual(pesoDeCompra("Regalo para Mamá"), { kg: PESO_SIN_SABER, sabido: false });
  // "te" suelto, no dentro de otra palabra.
  assert.equal(pesoDeCompra("Peluche gatete").sabido, false);
});

test("la aerolínea escrita a mano, con o sin los kilos de ida", () => {
  assert.deepEqual(leerEquipajeEscrito("Ryanair 14"), { aerolinea: "ryanair", kg: 14 });
  assert.deepEqual(leerEquipajeEscrito("british 15,5 kg"), { aerolinea: "britishairways", kg: 15.5 });
  assert.deepEqual(leerEquipajeEscrito("vueling"), { aerolinea: "vueling" });
  assert.equal(leerEquipajeEscrito("Patito Air 14"), null);
  assert.deepEqual(leerEquipaje({ aerolinea: "iberia", kg: 50 }), { aerolinea: "iberia" }, "más de 32 no lo factura nadie");
});

test("maleta de ida más compras, contra el límite", () => {
  const gastos = [compra("Botella de sake"), compra("Kimono"), compra("Algo"), compra("Cena", 30, "comida"), compra("Devuelto: Kimono", -10)];
  const p = pesoMaleta({ aerolinea: "ryanair", kg: 17 }, gastos);
  assert.deepEqual(p, { aerolinea: "ryanair", nombre: "Ryanair", limite: 20, ida: 17, compras: 2.8, n: 3, sinSaber: 1, total: 19.8, queda: 0.2 });
  assert.equal(pesoMaleta({ aerolinea: "ryanair", kg: 18 }, gastos).queda, -0.8);
});

test("sin los kilos de ida, solo lo de las compras; sin nada, nada", () => {
  const p = pesoMaleta({ aerolinea: "iberia" }, [compra("Libro")]);
  assert.equal(p.total, null);
  assert.equal(p.compras, 0.4);
  assert.deepEqual(pesoMaleta(null, [compra("Libro")]), { compras: 0.4, n: 1, sinSaber: 0, limite: null });
  assert.equal(pesoMaleta(null, []), null);
});

test("va con el viaje", () => {
  const viajes = leerViajes({ activo: "x", lista: [{ id: "x", gastos: [], equipaje: { aerolinea: "klm", kg: 12 } }] });
  assert.deepEqual(viajes.lista[0].equipaje, { aerolinea: "klm", kg: 12 });
  assert.equal(leerViajes({ activo: "x", lista: [{ id: "x", gastos: [], equipaje: { aerolinea: "patito" } }] }).lista[0].equipaje, undefined);
});
