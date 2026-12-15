const { test } = require("node:test");
const assert = require("node:assert");
const { HISTORIAL_MAX, leerHistorial, apuntarConversion, quitarConversion, haceCuanto, ultimoDeHoy, textoParaCopiar } = require("../logica.js");

const conv = (cantidad, extra) => ({ from: "EUR", to: "USD", cantidad, resultado: cantidad * 1.1, cuando: 1000, ...extra });

test("la nueva va arriba", () => {
  const lista = apuntarConversion([conv(10)], conv(20, { cuando: 2000 }));
  assert.deepEqual(lista.map((e) => e.cantidad), [20, 10]);
});

test("repetir la misma la sube, no la duplica", () => {
  const lista = apuntarConversion([conv(20), conv(10)], conv(10, { cuando: 5000 }));
  assert.deepEqual(lista.map((e) => e.cantidad), [10, 20]);
  assert.equal(lista[0].cuando, 5000, "con la hora nueva");
});

test("la misma cantidad con otro par es otra conversión", () => {
  const lista = apuntarConversion([conv(10)], conv(10, { to: "GBP" }));
  assert.equal(lista.length, 2);
});

test("no pasa del máximo y se van las más viejas", () => {
  let lista = [];
  for (let i = 1; i <= HISTORIAL_MAX + 3; i++) lista = apuntarConversion(lista, conv(i));
  assert.equal(lista.length, HISTORIAL_MAX);
  assert.equal(lista[0].cantidad, HISTORIAL_MAX + 3);
  assert.equal(lista.at(-1).cantidad, 4);
});

test("lo que no es una conversión no se apunta", () => {
  const lista = [conv(10)];
  for (const mala of [null, conv(0), conv(-5), conv(NaN), conv(10, { from: "XXX" }), conv(10, { resultado: null })]) {
    assert.equal(apuntarConversion(lista, mala), lista);
  }
});

test("no guarda campos de más", () => {
  const [e] = apuntarConversion([], conv(10, { basura: true }));
  assert.deepEqual(Object.keys(e).sort(), ["cantidad", "cuando", "from", "resultado", "to"]);
});

test("leer lo guardado tira lo roto", () => {
  assert.deepEqual(leerHistorial(undefined), []);
  assert.deepEqual(leerHistorial("x"), []);
  const guardado = [conv(10), { from: "EUR" }, null, conv(20, { to: "ZZZ" }), conv(30)];
  assert.deepEqual(leerHistorial(guardado).map((e) => e.cantidad), [10, 30]);
});

test("hace cuánto, en minutos y horas", () => {
  const ahora = new Date(2026, 8, 30, 18, 0).getTime();
  assert.equal(haceCuanto(ahora - 20 * 1000, ahora), "ahora");
  assert.equal(haceCuanto(ahora - 5 * 60000, ahora), "hace 5 min");
  assert.equal(haceCuanto(ahora - 3 * 3600000, ahora), "hace 3 h");
});

test("ayer va por calendario", () => {
  const nueve = new Date(2026, 8, 30, 9, 0).getTime();
  assert.equal(haceCuanto(new Date(2026, 8, 29, 23, 0).getTime(), nueve), "ayer", "solo 10 horas, pero fue ayer");
  assert.equal(haceCuanto(new Date(2026, 8, 30, 0, 30).getTime(), nueve), "hace 8 h");
});

test("días y, pasada la semana, la fecha", () => {
  const ahora = new Date(2026, 8, 30, 12, 0).getTime();
  assert.equal(haceCuanto(new Date(2026, 8, 27, 12, 0).getTime(), ahora), "hace 3 días");
  assert.equal(haceCuanto(new Date(2026, 8, 10, 12, 0).getTime(), ahora), "10 sept");
  assert.equal(haceCuanto(new Date(2025, 11, 20, 12, 0).getTime(), ahora), "20 dic 2025");
});

test("el texto para copiar va con coma y sin miles", () => {
  assert.equal(textoParaCopiar(1234.5), "1234,50");
  assert.equal(textoParaCopiar(0.056), "0,056");
});

test("quitar una conversión deja las demás como estaban", () => {
  const lista = [conv(30), conv(20), conv(10), conv(20, { to: "GBP" })];
  const quedan = quitarConversion(lista, conv(20));
  assert.deepEqual(quedan.map((e) => `${e.cantidad} ${e.to}`), ["30 USD", "10 USD", "20 GBP"]);
  assert.deepEqual(quitarConversion(lista, conv(99)), lista);
});

test("lo último apuntado hoy, a partir de una hora", () => {
  const ahora = new Date(2026, 9, 13, 18, 0).getTime();
  const a = (h, d = 13) => ({ cuando: new Date(2026, 9, d, h, 0).getTime() });
  assert.equal(ultimoDeHoy([a(15), a(10)], ahora), a(15).cuando);
  assert.equal(ultimoDeHoy([{ cuando: ahora - 20 * 60000 }, a(10)], ahora), null, "hace nada, no hace falta");
  assert.equal(ultimoDeHoy([a(20, 12)], ahora), null, "lo de ayer no es de hoy");
  assert.equal(ultimoDeHoy([a(12, 14), a(9)], ahora), a(9).cuando, "la noche de hotel de mañana no cuenta");
  assert.equal(ultimoDeHoy([], ahora), null);
});

const fijadas = require("../logica.js");
const c = (cantidad, cuando, extra = {}) => ({ from: "EUR", to: "USD", cantidad, resultado: cantidad * 1.1, cuando, ...extra });

test("la fijada sube arriba y al soltarla vuelve a su sitio por la fecha", () => {
  const lista = [c(1, 300), c(2, 200), c(3, 100)];
  const fija = fijadas.fijarConversion(lista, c(3, 100));
  assert.deepEqual(fija.map((e) => [e.cantidad, Boolean(e.fija)]), [[3, true], [1, false], [2, false]]);
  const suelta = fijadas.fijarConversion(fija, c(3, 100));
  assert.deepEqual(suelta.map((e) => e.cantidad), [1, 2, 3]);
  assert.ok(suelta.every((e) => !("fija" in e)));
});

test("las fijadas no se van aunque se pasen de cincuenta", () => {
  let lista = fijadas.fijarConversion([c(999, 1)], c(999, 1));
  for (let i = 1; i <= HISTORIAL_MAX + 5; i++) lista = apuntarConversion(lista, c(i, 1000 + i));
  assert.equal(lista.length, HISTORIAL_MAX);
  assert.equal(lista[0].cantidad, 999);
  assert.equal(lista[1].cantidad, HISTORIAL_MAX + 5);
});

test("volver a convertir una fijada la deja fijada, con la hora nueva", () => {
  const lista = fijadas.fijarConversion([c(1, 300), c(2, 200)], c(2, 200));
  const otra = apuntarConversion(lista, c(2, 900));
  assert.equal(otra[0].cuando, 900);
  assert.equal(otra[0].fija, true);
  assert.equal(fijadas.ultimaConversion(otra).cuando, 900);
});

test("como mucho diez fijadas", () => {
  let lista = Array.from({ length: 12 }, (_, i) => c(i + 1, i));
  for (let i = 1; i <= 12; i++) lista = fijadas.fijarConversion(lista, c(i, 0));
  assert.equal(lista.filter((e) => e.fija).length, fijadas.FIJADAS_MAX);
});

test("vaciar deja las fijadas, y leer lo guardado las pone arriba", () => {
  const lista = fijadas.fijarConversion([c(1, 300), c(2, 200)], c(2, 200));
  assert.deepEqual(fijadas.vaciarHistorial(lista).map((e) => e.cantidad), [2]);
  assert.deepEqual(leerHistorial([c(1, 300), c(2, 200, { fija: true }), c(3, 100, { fija: "sí" })]).map((e) => e.cantidad), [2, 1, 3]);
});

test("por días: las fijadas aparte, luego hoy, ayer y la fecha", () => {
  const ahora = new Date(2026, 11, 10, 12).getTime();
  const dia = (d, h = 10) => new Date(2026, 11, d, h).getTime();
  const lista = leerHistorial([c(1, dia(10, 11)), c(2, dia(10, 9)), c(3, dia(9)), c(4, dia(3)), c(5, dia(1), { fija: true })]);
  const grupos = fijadas.gruposHistorial(lista, ahora);
  assert.deepEqual(grupos.map((g) => [g.titulo, g.entradas.map((e) => e.cantidad)]), [
    ["★ Fijadas", [5]], ["Hoy", [1, 2]], ["Ayer", [3]], ["3 dic", [4]],
  ]);
});

test("todo de hoy y sin fijadas: sin cabecera", () => {
  const ahora = new Date(2026, 11, 10, 12).getTime();
  const grupos = fijadas.gruposHistorial([c(1, ahora - 1000), c(2, ahora - 2000)], ahora);
  assert.equal(grupos.length, 1);
  assert.equal(grupos[0].titulo, "");
  assert.deepEqual(fijadas.gruposHistorial([], ahora), []);
});
