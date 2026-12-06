const { test } = require("node:test");
const assert = require("node:assert");
const { rebasarSerie, cambiosComparados, trazoConHuecos, coordenadas, buildPaths, fechaHaceUnAnio, alinearAnioPasado, textoHaceUnAnio } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const usd = [
  { fecha: "2026-11-02", valor: 1.1 },
  { fecha: "2026-11-03", valor: 1.12 },
  { fecha: "2026-11-04", valor: 1.111 },
  { fecha: "2026-11-05", valor: 1.122 },
];
const gbp = [
  { fecha: "2026-11-02", valor: 0.85 },
  { fecha: "2026-11-03", valor: 0.86 },
  { fecha: "2026-11-04", valor: 0.8585 },
  { fecha: "2026-11-05", valor: 0.85 },
];

test("la otra sale del mismo punto que la tuya y se mueve lo mismo que ella", () => {
  const r = rebasarSerie(usd, gbp);
  cerca(r[0], 1.1);
  cerca(r[1], 1.1 * (0.86 / 0.85));
  cerca(r[3], 1.1);
});

test("los días que falta uno quedan en hueco, y la base es el primero de las dos", () => {
  const sinElLunes = gbp.slice(1);
  const r = rebasarSerie(usd, sinElLunes);
  assert.equal(r[0], null);
  cerca(r[1], 1.12);
  const huecos = rebasarSerie(usd, [gbp[0], gbp[2], gbp[3]]);
  assert.equal(huecos[1], null);
  cerca(huecos[2], 1.1 * (0.8585 / 0.85));
});

test("sin dos días en común no hay nada que comparar", () => {
  assert.equal(rebasarSerie(usd, [gbp[0]]), null);
  assert.equal(rebasarSerie(usd, [{ fecha: "2025-01-01", valor: 1 }, { fecha: "2025-01-02", valor: 1 }]), null);
  assert.equal(rebasarSerie(usd, null), null);
  assert.equal(rebasarSerie(null, gbp), null);
  assert.equal(rebasarSerie(usd, [{ fecha: "2026-11-02", valor: 0 }, { fecha: "2026-11-03", valor: 0 }]), null);
});

test("cuánto ha subido cada una desde el primer día de las dos", () => {
  const c = cambiosComparados(usd, rebasarSerie(usd, gbp));
  cerca(c.tuya, 1.122 / 1.1 - 1);
  cerca(c.otra, 0);
  const desdeElMartes = cambiosComparados(usd, rebasarSerie(usd, gbp.slice(1)));
  cerca(desdeElMartes.tuya, 1.122 / 1.12 - 1);
  cerca(desdeElMartes.otra, 0.85 / 0.86 - 1);
  assert.equal(cambiosComparados(usd, null), null);
});

test("la escala de las dos juntas: la tuya baja para dejar sitio", () => {
  const values = usd.map((p) => p.valor);
  const r = rebasarSerie(usd, gbp);
  const sola = coordenadas(values);
  const juntas = coordenadas(values, [...values, ...r]);
  assert.deepEqual(sola.map((p) => p.x), juntas.map((p) => p.x));
  // Sin escala aparte, lo mismo que siempre.
  assert.deepEqual(coordenadas(values, values), sola);
  assert.ok(buildPaths(values).line.startsWith("M"));
});

test("el trazo de la otra se corta en los huecos", () => {
  const escala = [1, 2];
  assert.equal(trazoConHuecos([1, 2, null, 1.5, 1], escala), "M1.50,25.00L25.75,3.00M74.25,14.00L98.50,25.00");
  assert.equal(trazoConHuecos([null, 1, 2], escala), "M50.00,25.00L98.50,3.00");
});

test("hace un año es el mismo día, y el 29 de febrero se queda en el 28", () => {
  assert.equal(fechaHaceUnAnio("2026-12-05"), "2025-12-05");
  assert.equal(fechaHaceUnAnio("2028-02-29"), "2027-02-28");
  assert.equal(fechaHaceUnAnio("2026-01-01"), "2025-01-01");
});

test("la línea de hace un año va día a día con la de ahora", () => {
  const ahora = [{ fecha: "2026-11-02", valor: 1.1 }, { fecha: "2026-11-03", valor: 1.12 }, { fecha: "2026-11-04", valor: 1.13 }];
  const antes = [{ fecha: "2025-11-02", valor: 1.05 }, { fecha: "2025-11-03", valor: 1.06 }, { fecha: "2025-11-04", valor: 1.07 }];
  assert.deepEqual(alinearAnioPasado(ahora, antes), [1.05, 1.06, 1.07]);
});

test("si ese día no hubo tasa, la del último que hubo, pero no de más de cuatro días", () => {
  const ahora = [{ fecha: "2026-11-02", valor: 1.1 }, { fecha: "2026-11-03", valor: 1.12 }, { fecha: "2026-11-10", valor: 1.13 }];
  // 2025-11-01 y 02 fueron fin de semana: vale la del viernes 31 de octubre.
  const antes = [{ fecha: "2025-10-31", valor: 1.04 }, { fecha: "2025-11-03", valor: 1.06 }, { fecha: "2025-11-04", valor: 1.07 }];
  assert.deepEqual(alinearAnioPasado(ahora, antes), [1.04, 1.06, null]);
});

test("con menos de dos días, o sin datos, no hay línea", () => {
  const ahora = [{ fecha: "2026-11-02", valor: 1.1 }, { fecha: "2026-11-03", valor: 1.12 }];
  assert.equal(alinearAnioPasado(ahora, [{ fecha: "2025-11-03", valor: 1.06 }, { fecha: "2025-11-02", valor: 0 }]), null);
  assert.equal(alinearAnioPasado(ahora, []), null);
  assert.equal(alinearAnioPasado(ahora, null), null);
});

test("la frase dice si hoy te dan más o menos que hace un año", () => {
  ponerIdioma("es");
  const serie = [{ fecha: "2026-11-02", valor: 1.1 }, { fecha: "2026-11-03", valor: 1.133 }];
  const mas = textoHaceUnAnio(serie, [1.05, 1.1]);
  assert.equal(mas.texto.replace(/ /g, " "), "↺ Hace un año, 1,1000: hoy te dan un 3,0 % más");
  assert.ok(mas.cambio > 0);
  assert.equal(textoHaceUnAnio(serie, [1.2, null]).texto.replace(/ /g, " "), "↺ Hace un año, 1,2000: hoy te dan un 5,6 % menos", "el último día que tiene");
  assert.equal(textoHaceUnAnio(serie, [1.1, 1.1335]).texto, "↺ Hace un año, 1,1335: casi lo mismo que hoy");
  assert.equal(textoHaceUnAnio(serie, [null, null]), null);
  ponerIdioma("en");
  assert.equal(textoHaceUnAnio(serie, [1.05, 1.1]).texto.replace(/ /g, " "), "↺ A year ago, 1.1000: today you get 3.0% more");
  ponerIdioma("es");
});
