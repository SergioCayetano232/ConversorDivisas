const { test } = require("node:test");
const assert = require("node:assert");
const {
  AVISOS_MAX, sentidoAviso, crearAviso, leerAvisos, avisoCumplido, repartirAvisos, mensajeAviso, faltaParaAviso, cercaniaAviso, textoFalta,
  avisosEnGrafico, apuntarSaltados, leerSaltados, textoSaltado, SALTADOS_MAX, conCaducidad, quitarCaducados, textoHasta, curvaDelAviso,
} = require("../logica.js");

const aviso = (extra) => ({ id: "a1", from: "EUR", to: "USD", sentido: "sube", umbral: 1.15, ...extra });

test("el sentido sale de dónde está el umbral respecto a la tasa", () => {
  assert.equal(sentidoAviso(1.15, 1.1355), "sube");
  assert.equal(sentidoAviso(1.10, 1.1355), "baja");
});

test("sin sentido si el umbral es la tasa de ahora o falta algo", () => {
  assert.equal(sentidoAviso(1.1355, 1.1355), null);
  assert.equal(sentidoAviso(null, 1.1355), null);
  assert.equal(sentidoAviso(1.15, null), null);
});

test("crearAviso monta el aviso con su sentido", () => {
  assert.deepEqual(crearAviso("EUR", "USD", 1.15, 1.1355, "x"), { id: "x", from: "EUR", to: "USD", sentido: "sube", umbral: 1.15 });
  assert.equal(crearAviso("EUR", "USD", 1.10, 1.1355, "x").sentido, "baja");
});

test("crearAviso rechaza lo que no tiene sentido", () => {
  assert.equal(crearAviso("EUR", "USD", 1.1355, 1.1355, "x"), null, "igual que ahora");
  assert.equal(crearAviso("EUR", "EUR", 2, 1, "x"), null, "misma divisa");
  assert.equal(crearAviso("EUR", "XXX", 2, 1, "x"), null, "divisa rara");
  assert.equal(crearAviso("EUR", "USD", null, 1.1355, "x"), null, "sin umbral");
  assert.equal(crearAviso("EUR", "USD", 0, 1.1355, "x"), null, "cero");
});

test("leerAvisos aguanta lo que venga", () => {
  assert.deepEqual(leerAvisos(undefined), []);
  assert.deepEqual(leerAvisos("x"), []);
  const guardado = [aviso(), aviso({ id: 5 }), aviso({ to: "XXX" }), aviso({ sentido: "raro" }), aviso({ umbral: -1 }), null];
  assert.deepEqual(leerAvisos(guardado), [aviso()]);
});

test("leerAvisos no pasa del máximo", () => {
  const muchos = Array.from({ length: 7 }, (_, i) => aviso({ id: `a${i}` }));
  assert.equal(leerAvisos(muchos).length, AVISOS_MAX);
});

test("uno que sube se cumple al llegar o pasar", () => {
  assert.equal(avisoCumplido(aviso(), 1.14), false);
  assert.equal(avisoCumplido(aviso(), 1.15), true);
  assert.equal(avisoCumplido(aviso(), 1.16), true);
});

test("uno que baja se cumple al llegar o quedarse por debajo", () => {
  const baja = aviso({ sentido: "baja", umbral: 1.10 });
  assert.equal(avisoCumplido(baja, 1.11), false);
  assert.equal(avisoCumplido(baja, 1.10), true);
  assert.equal(avisoCumplido(baja, 1.09), true);
});

test("sin tasa no se cumple", () => {
  assert.equal(avisoCumplido(aviso(), undefined), false);
});

test("repartirAvisos separa los cumplidos de los que siguen esperando", () => {
  const a = aviso({ id: "a" });
  const b = aviso({ id: "b", to: "GBP", sentido: "baja", umbral: 0.85 });
  const c = aviso({ id: "c", from: "USD", to: "JPY", umbral: 200 });
  const tasas = { EUR: { USD: 1.16, GBP: 0.86 } };
  const { cumplidos, pendientes } = repartirAvisos([a, b, c], tasas);
  assert.deepEqual(cumplidos, [{ aviso: a, rate: 1.16 }]);
  assert.deepEqual(pendientes.map((x) => x.id), ["b", "c"], "c sigue aunque no haya tasas de USD");
});

test("el mensaje dice cuánto vale y qué pediste", () => {
  const limpio = (t) => t.replace(/ /g, " ");
  const m = mensajeAviso(aviso(), 1.1512);
  assert.equal(limpio(m.titulo), "1 EUR ya está a 1,1512 USD");
  assert.equal(limpio(m.cuerpo), "Ha subido de 1,1500, como pediste.");
  assert.equal(mensajeAviso(aviso({ sentido: "baja", umbral: 1.1 }), 1.09).cuerpo, "Ha bajado de 1,1000, como pediste.");
});

test("compara con la tasa como se ve, a cuatro decimales", () => {
  // El caso de la captura: 1 AUD = 0,70049… USD se enseña como 0,7005.
  assert.equal(sentidoAviso(0.7005, 0.700494), null);
  assert.equal(sentidoAviso(0.7005, 0.700512), null);
  assert.equal(sentidoAviso(0.7006, 0.700494), "sube");
  assert.equal(sentidoAviso(0.7004, 0.700512), "baja");
  assert.equal(crearAviso("AUD", "USD", 0.7005, 0.700494, "x"), null);
});

test("con tasas grandes también redondea a cuatro decimales", () => {
  assert.equal(sentidoAviso(20350.09, 20350.090004), null);
  assert.equal(sentidoAviso(20351, 20350.09), "sube");
});

const eurUsd = { from: "EUR", to: "USD" };

test("lo que falta para que salte, en los dos sentidos", () => {
  const sube = { from: "EUR", to: "USD", sentido: "sube", umbral: 1.15 };
  const baja = { from: "EUR", to: "USD", sentido: "baja", umbral: 1.0 };
  assert.ok(Math.abs(faltaParaAviso(sube, eurUsd, 1.1) - 0.05 / 1.1) < 1e-12);
  assert.ok(Math.abs(faltaParaAviso(baja, eurUsd, 1.25) - 0.2) < 1e-12);
  // Si ya ha pasado y aún no ha llegado la notificación, cero, no negativo.
  assert.equal(faltaParaAviso(sube, eurUsd, 1.2), 0);
});

test("con el par dado la vuelta también sale, y con otro par no", () => {
  const sube = { from: "EUR", to: "USD", sentido: "sube", umbral: 1.1 };
  assert.ok(Math.abs(faltaParaAviso(sube, { from: "USD", to: "EUR" }, 1 / 1.0) - 0.1) < 1e-12);
  assert.equal(faltaParaAviso(sube, { from: "EUR", to: "GBP" }, 0.85), null);
  assert.equal(faltaParaAviso(sube, eurUsd, null), null);
});

test("la pastilla se llena según se acerca, y el texto va con un decimal", () => {
  const { ponerIdioma } = require("../comun/textos.js");
  ponerIdioma("es");
  assert.equal(cercaniaAviso(0), 1);
  assert.ok(Math.abs(cercaniaAviso(0.01) - 0.8) < 1e-12);
  assert.equal(cercaniaAviso(0.05), 0);
  assert.equal(cercaniaAviso(0.3), 0);
  assert.equal(textoFalta(0.0291).replace(/\u00a0/g, " "), "Le falta un 2,9 % para saltar");
  assert.equal(textoFalta(0.0004), "Está al caer");
});

const escala = [1.10, 1.12, 1.14, 1.16];

test("en el gráfico, cada aviso del par es una raya a su altura", () => {
  const [raya] = avisosEnGrafico([aviso({ umbral: 1.13 })], { from: "EUR", to: "USD" }, 1.12, escala);
  assert.equal(raya.id, "a1");
  assert.equal(raya.valor, 1.13);
  assert.equal(raya.fuera, null);
  assert.ok(Math.abs(raya.y - 14) < 1e-9, "a mitad de 1,10-1,16 va en medio");
  assert.ok(Math.abs(raya.falta - (1.13 / 1.12 - 1)) < 1e-9);
});

test("los de otros pares no salen, y el par al revés sale dado la vuelta", () => {
  assert.deepEqual(avisosEnGrafico([aviso({ to: "GBP" })], { from: "EUR", to: "USD" }, 1.12, escala), []);
  const [raya] = avisosEnGrafico([aviso({ from: "USD", to: "EUR", umbral: 1 / 1.13 })], { from: "EUR", to: "USD" }, 1.12, escala);
  assert.ok(Math.abs(raya.valor - 1.13) < 1e-9);
});

test("lo que se sale del gráfico va pegado al borde", () => {
  const [arriba] = avisosEnGrafico([aviso({ umbral: 1.25 })], { from: "EUR", to: "USD" }, 1.12, escala);
  assert.equal(arriba.fuera, "arriba");
  assert.equal(arriba.y, 0);
  const [abajo] = avisosEnGrafico([aviso({ sentido: "baja", umbral: 1.0 })], { from: "EUR", to: "USD" }, 1.12, escala);
  assert.equal(abajo.fuera, "abajo");
  assert.equal(abajo.y, 28);
});

test("el de un porcentaje a cualquier lado son dos rayas", () => {
  const rayas = avisosEnGrafico([aviso({ sentido: "mueve", umbral: 1.13, pct: 2 })], { from: "EUR", to: "USD" }, 1.13, escala);
  assert.equal(rayas.length, 2);
  assert.ok(Math.abs(rayas[0].valor - 1.1526) < 1e-9);
  assert.ok(Math.abs(rayas[1].valor - 1.1074) < 1e-9);
});

test("sin serie no hay rayas", () => {
  assert.deepEqual(avisosEnGrafico([aviso()], { from: "EUR", to: "USD" }, 1.12, []), []);
  assert.deepEqual(avisosEnGrafico(undefined, { from: "EUR", to: "USD" }, 1.12, escala), []);
});

const { ponerIdioma: idiomaSaltados } = require("../comun/textos.js");
const cuando = new Date(2026, 10, 3, 10).getTime();

test("lo que salta se apunta arriba, con la tasa y el momento", () => {
  const lista = apuntarSaltados([], [{ aviso: aviso(), rate: 1.1503 }], cuando);
  assert.deepEqual(lista, [{ id: "a1", from: "EUR", to: "USD", sentido: "sube", umbral: 1.15, tasa: 1.1503, cuando }]);
  const otra = apuntarSaltados(lista, [{ aviso: aviso({ id: "a2", sentido: "baja", umbral: 1.1 }), rate: 1.09 }], cuando + 1);
  assert.deepEqual(otra.map((s) => s.id), ["a2", "a1"]);
});

test("solo se guardan los últimos cinco, y sin tasa no se apunta", () => {
  let lista = [];
  for (let i = 0; i < 7; i++) lista = apuntarSaltados(lista, [{ aviso: aviso({ id: `s${i}` }), rate: 1.2 }], cuando + i);
  assert.equal(lista.length, SALTADOS_MAX);
  assert.equal(lista[0].id, "s6");
  assert.deepEqual(apuntarSaltados(lista, [{ aviso: aviso({ id: "x" }), rate: undefined }]), lista);
});

test("el de compra guarda el precio y lo que pediste", () => {
  const compra = aviso({ sentido: "baja", umbral: 0.8, precio: 180, maximo: 144 });
  const [s] = apuntarSaltados([], [{ aviso: compra, rate: 0.79 }], cuando);
  assert.equal(s.precio, 180);
  assert.equal(s.maximo, 144);
});

test("al leer se tira lo que no vale", () => {
  const bueno = { id: "a", from: "EUR", to: "USD", sentido: "sube", umbral: 1.1, tasa: 1.11, cuando };
  assert.deepEqual(leerSaltados([bueno, { ...bueno, tasa: 0 }, { ...bueno, from: "XXX" }, null, { ...bueno, cuando: "ayer" }]), [bueno]);
  assert.deepEqual(leerSaltados(undefined), []);
});

test("la frase dice a cuánto llegó y qué día", () => {
  idiomaSaltados("es");
  const base = { id: "a", from: "EUR", to: "USD", sentido: "sube", umbral: 1.15, tasa: 1.1503, cuando };
  assert.equal(textoSaltado(base, 2026), "EUR → USD llegó a 1,1503 · 3 nov");
  assert.equal(textoSaltado({ ...base, sentido: "mejor" }, 2026), "EUR → USD, su mejor en 3 meses: 1,1503 · 3 nov");
  assert.equal(textoSaltado({ ...base, from: "USD", to: "EUR", precio: 180, maximo: 144, tasa: 0.79 }, 2026).replace(/ /g, " "), "180,00 USD costó 142,20 EUR · 3 nov");
  assert.equal(textoSaltado(base, 2027), "EUR → USD llegó a 1,1503 · 3 nov 2026", "de otro año, con el año");
  idiomaSaltados("en");
  assert.equal(textoSaltado(base, 2026), "EUR → USD reached 1.1503 · Nov 3");
  idiomaSaltados("es");
});

test("un aviso puede caducar un día, que aún vale", () => {
  assert.deepEqual(conCaducidad(aviso(), "2026-12-20", "2026-12-06"), { ...aviso(), hasta: "2026-12-20" });
  assert.deepEqual(conCaducidad(aviso(), "2026-12-06", "2026-12-06").hasta, "2026-12-06", "hoy mismo vale");
  assert.deepEqual(conCaducidad(aviso(), "2026-12-05", "2026-12-06"), aviso(), "un día pasado no se pone");
  assert.deepEqual(conCaducidad(aviso(), "mañana", "2026-12-06"), aviso());
  assert.equal(conCaducidad(null, "2026-12-20"), null);
});

test("al día siguiente se quita", () => {
  const a = { ...aviso({ id: "a" }), hasta: "2026-12-06" };
  const b = aviso({ id: "b" });
  const c = { ...aviso({ id: "c" }), hasta: "2026-12-05" };
  const { siguen, caducados } = quitarCaducados([a, b, c], "2026-12-06");
  assert.deepEqual(siguen.map((x) => x.id), ["a", "b"]);
  assert.deepEqual(caducados.map((x) => x.id), ["c"]);
});

test("al leer, una fecha rota deja el aviso sin caducidad", () => {
  const [bueno, roto] = leerAvisos([{ ...aviso({ id: "a" }), hasta: "2026-12-20" }, { ...aviso({ id: "b" }), hasta: 7 }]);
  assert.equal(bueno.hasta, "2026-12-20");
  assert.equal("hasta" in roto, false);
});

test("la caducidad se lee como un día", () => {
  const { ponerIdioma } = require("../comun/textos.js");
  ponerIdioma("es");
  assert.equal(textoHasta(`${new Date().getFullYear()}-12-20`), "hasta el 20 dic");
});

const serieAviso = (...valores) => valores.map((valor, i) => ({ fecha: `2026-11-${String(i + 10).padStart(2, "0")}`, valor }));

test("la curva de la notificación acaba en la tasa que hizo saltar el aviso", () => {
  const c = curvaDelAviso(serieAviso(1.0, 1.05), { sentido: "sube", umbral: 1.08 }, 1.1, { ancho: 100, alto: 50 });
  assert.equal(c.trazo.length, 3);
  assert.equal(c.trazo[0].x, 0);
  assert.equal(c.ultimo.x, 100);
  assert.equal(c.sube, true);
  // La más alta arriba y la más baja abajo, con un poco de aire.
  assert.ok(c.ultimo.y < c.trazo[0].y);
  assert.ok(c.ultimo.y > 0 && c.trazo[0].y < 50);
  assert.equal(c.rayas.length, 1);
  assert.ok(c.rayas[0].y > c.ultimo.y && c.rayas[0].y < c.trazo[0].y);
});

test("si hoy ya está en la serie no se repite, y el de porcentaje lleva dos rayas", () => {
  const c = curvaDelAviso(serieAviso(1.1, 1.0), { sentido: "mueve", umbral: 1.1, pct: 5 }, 1.0, { ancho: 100, alto: 50, margen: 5 });
  assert.equal(c.trazo.length, 2);
  assert.equal(c.trazo[0].x, 5);
  assert.equal(c.sube, false);
  assert.deepEqual(c.rayas.map((r) => Math.round(r.valor * 1000) / 1000), [1.155, 1.045]);
});

test("sin serie no hay curva", () => {
  assert.equal(curvaDelAviso([], { sentido: "sube", umbral: 1 }, 1.1, { ancho: 100, alto: 50 }), null);
  assert.equal(curvaDelAviso(null, { sentido: "sube", umbral: 1 }, null, { ancho: 100, alto: 50 }), null);
});
