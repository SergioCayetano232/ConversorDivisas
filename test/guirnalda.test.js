const { test } = require("node:test");
const assert = require("node:assert");
const { tocaGuirnalda, guirnalda, GUIRNALDA_TONOS, tocaNieve } = require("../logica.js");

test("solo en Nochebuena y Navidad, y una vez al día", () => {
  assert.equal(tocaGuirnalda("2026-12-24", "2026-12-23"), true);
  assert.equal(tocaGuirnalda("2026-12-25", null), true);
  assert.equal(tocaGuirnalda("2026-12-24", "2026-12-24"), false);
  assert.equal(tocaGuirnalda("2026-12-23", null), false);
  assert.equal(tocaGuirnalda("2026-12-26", null), false);
  assert.equal(tocaGuirnalda("hoy", null), false);
});

test("va con la nieve, no en su lugar", () => {
  assert.equal(tocaNieve("2026-12-24", null), true);
});

test("las bombillas cuelgan del cable: arriba en las puntas y más abajo en medio", () => {
  const { bombillas } = guirnalda(300, { festones: 3, porFeston: 5, caida: 16 });
  assert.equal(bombillas.length, 15);
  const primero = bombillas.slice(0, 5);
  // La del medio está en lo más bajo, justo la caída.
  assert.equal(primero[2].y, 16);
  assert.ok(primero[0].y < primero[1].y && primero[1].y < primero[2].y);
  assert.ok(Math.abs(primero[0].y - primero[4].y) < 1e-9);
  // Giradas como el cable: hacia un lado y hacia el otro, y rectas en medio.
  assert.ok(primero[0].giro > 0 && primero[4].giro < 0);
  assert.equal(primero[2].giro, 0);
});

test("el cable va de lado a lado sin salirse", () => {
  const { camino, bombillas } = guirnalda(400);
  assert.match(camino, /^M0\.0 0Q/);
  assert.ok(camino.endsWith("400.0 0"));
  assert.ok(bombillas.every((b) => b.x > 0 && b.x < 400));
});

test("se encienden en orden, con los colores de los viajes", () => {
  const { bombillas } = guirnalda(400);
  assert.deepEqual(bombillas.slice(0, 6).map((b) => b.tono), GUIRNALDA_TONOS);
  assert.ok(bombillas.every((b, i) => i === 0 || b.enciende > bombillas[i - 1].enciende));
  assert.ok(bombillas.every((b) => b.ritmo >= 1.6 && b.ritmo <= 3));
});
