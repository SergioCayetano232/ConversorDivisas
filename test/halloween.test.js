const { test } = require("node:test");
const assert = require("node:assert");
const { tocaHalloween, crearMurcielagos, alaMurcielago, tocaHojas } = require("../logica.js");

test("solo el 31 de octubre, y una vez", () => {
  assert.equal(tocaHalloween("2026-10-31", null), true);
  assert.equal(tocaHalloween("2027-10-31", "2026-10-31"), true);
  assert.equal(tocaHalloween("2026-10-31", "2026-10-31"), false);
  for (const d of ["2026-10-30", "2026-11-01", "2026-12-31", "nada"]) assert.equal(tocaHalloween(d, null), false, d);
  // Ese día también tocarían hojas: el popup elige los murciélagos primero.
  assert.equal(tocaHojas("2026-10-31", null), true);
});

test("salen de los dos lados, escalonados y volando hacia dentro", () => {
  let semilla = 3;
  const azar = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);
  const bichos = crearMurcielagos(8, 400, 600, azar);
  assert.equal(bichos.filter((m) => m.izquierda).length, 4);
  for (const m of bichos) {
    assert.ok(m.izquierda ? m.x < 0 && m.v > 0 : m.x > 400 && m.v < 0, "entran por fuera y cruzan");
    assert.ok(m.y >= 600 * 0.08 && m.y <= 600 * 0.63);
    assert.ok(m.tam >= 7 && m.tam <= 15);
    assert.ok(m.aleteo > 3, "aletean deprisa");
  }
  const salidas = bichos.map((m) => m.sale);
  assert.ok(salidas.every((s, i) => i === 0 || s > salidas[i - 1] - 300), "escalonados");
});

test("las alas van y vienen entre -1 y 1", () => {
  const m = { aleteo: 5, fase: 0 };
  assert.equal(Math.round(alaMurcielago(m, 0) * 100) / 100, 0);
  assert.equal(Math.round(alaMurcielago(m, 0.05) * 100) / 100, 1);
  for (let s = 0; s < 1; s += 0.013) assert.ok(Math.abs(alaMurcielago(m, s)) <= 1);
});
