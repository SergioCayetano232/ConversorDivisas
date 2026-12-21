const { test } = require("node:test");
const assert = require("node:assert");
const { tocaPetalos, crearPetalos, PETALO_TONOS, tocaNieve, tocaFuegos, tocaHojas, crearHojas, HOJA_TONOS } = require("../logica.js");

test("del 20 de marzo a final de abril, una vez al día", () => {
  assert.equal(tocaPetalos("2027-03-19", null), false);
  assert.equal(tocaPetalos("2027-03-20", null), true);
  assert.equal(tocaPetalos("2027-04-30", null), true);
  assert.equal(tocaPetalos("2027-05-01", null), false);
  assert.equal(tocaPetalos("2027-04-02", "2027-04-02"), false);
  assert.equal(tocaPetalos("2027-04-03", "2027-04-02"), true);
  assert.equal(tocaPetalos("mañana", null), false);
});

test("no pisa la nieve ni los fuegos", () => {
  for (let m = 1; m <= 12; m += 1) {
    for (const d of [1, 6, 15, 20, 31]) {
      const iso = `2027-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (tocaPetalos(iso, null)) assert.ok(!tocaNieve(iso, null) && !tocaFuegos(iso, null), iso);
    }
  }
});

test("cada pétalo empieza arriba, dentro del ancho y con su tono", () => {
  let i = 0;
  const azar = () => ((i += 1) * 0.618034) % 1;
  const petalos = crearPetalos(40, 400, azar);
  assert.equal(petalos.length, 40);
  for (const p of petalos) {
    assert.ok(p.x >= 0 && p.x <= 400);
    assert.ok(p.y < 0);
    assert.ok(p.v > 0 && p.r > 0);
    assert.ok(Number.isInteger(p.tono) && p.tono >= 0 && p.tono < PETALO_TONOS);
  }
  // Unos giran a un lado y otros al otro
  assert.ok(petalos.some((p) => p.vgiro > 0) && petalos.some((p) => p.vgiro < 0));
});

test("hojas de otoño: del 1 de octubre al 20 de noviembre, una vez al día", () => {
  assert.equal(tocaHojas("2026-09-30", null), false);
  assert.equal(tocaHojas("2026-10-01", null), true);
  assert.equal(tocaHojas("2026-11-20", null), true);
  assert.equal(tocaHojas("2026-11-21", null), false);
  assert.equal(tocaHojas("2026-10-15", "2026-10-15"), false);
  assert.equal(tocaHojas("otoño", null), false);
  // Ningún día se pisa con la nieve, los pétalos ni los fuegos.
  for (let m = 1; m <= 12; m += 1) {
    for (let d = 1; d <= 31; d += 1) {
      const iso = `2027-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      if (tocaHojas(iso, null)) assert.ok(!tocaNieve(iso, null) && !tocaFuegos(iso, null) && !tocaPetalos(iso, null), iso);
    }
  }
});

test("cada hoja empieza arriba, dentro del ancho y con su tono", () => {
  let i = 0;
  const azar = () => ((i += 1) * 0.618034) % 1;
  const hojas = crearHojas(30, 400, azar);
  assert.equal(hojas.length, 30);
  for (const h of hojas) {
    assert.ok(h.x >= 0 && h.x <= 400 && h.y < 0);
    assert.ok(Number.isInteger(h.tono) && h.tono >= 0 && h.tono < HOJA_TONOS);
  }
});

test("luciérnagas del 21 de junio a final de agosto, sin pisar a las demás", () => {
  const { tocaLuciernagas, crearLuciernagas, brilloLuciernaga } = require("../logica.js");
  assert.equal(tocaLuciernagas("2027-06-20", null), false);
  assert.equal(tocaLuciernagas("2027-06-21", null), true);
  assert.equal(tocaLuciernagas("2027-08-31", null), true);
  assert.equal(tocaLuciernagas("2027-09-01", null), false);
  assert.equal(tocaLuciernagas("2027-07-10", "2027-07-10"), false);
  for (const iso of ["2027-06-21", "2027-07-15", "2027-08-31"]) {
    assert.ok(!tocaNieve(iso, null) && !tocaPetalos(iso, null) && !tocaHojas(iso, null) && !tocaFuegos(iso, null));
  }
  for (const l of crearLuciernagas(40, 420, 600)) {
    assert.ok(l.x >= 0 && l.x <= 420 && l.y > 0 && l.y < 600);
    for (let s = 0; s < 7; s += 0.1) assert.ok(brilloLuciernaga(l, s) > 0 && brilloLuciernaga(l, s) <= 1);
  }
});
