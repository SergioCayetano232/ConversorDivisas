const { test } = require("node:test");
const assert = require("node:assert");
const {
  SUSCRIPCIONES_MAX, crearSuscripcion, leerSuscripciones, ponerSuscripcion, cambiarSuscripcion, fichasSuscripciones, quitarSuscripcion, cuentaSuscripciones, proximoCobro, tocaCobrar, avisadosCobros, mensajeCobros, cobrosDelMes, pausarSuscripcion, subidasSuscripciones,
} = require("../logica.js");

const netflix = { id: "n", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2024-03-01", tasa: 0.92 };
const icloud = { id: "i", nombre: "iCloud", importe: 99, divisa: "GBP", to: "EUR", periodo: "anio", alta: "2025-01-10", tasa: 1.2 };

test("se crean limpias, y las malas no", () => {
  assert.deepEqual(crearSuscripcion({ ...netflix, nombre: "  Netflix   4K " }).nombre, "Netflix 4K");
  assert.equal(crearSuscripcion({ ...netflix, importe: 0 }), null);
  assert.equal(crearSuscripcion({ ...netflix, divisa: "EUR" }), null, "en tu misma divisa no hay cambio que mirar");
  assert.equal(crearSuscripcion({ ...netflix, periodo: "semana" }), null);
  assert.equal(crearSuscripcion({ ...netflix, alta: "1 mar" }), null);
  assert.equal(crearSuscripcion({ ...netflix, tasa: NaN }), null);
  assert.equal(crearSuscripcion({ ...netflix, nombre: "  " }), null);
});

test("leer lo guardado: sin repetidas ni rotas", () => {
  assert.deepEqual(leerSuscripciones(undefined), []);
  const leidas = leerSuscripciones([netflix, { ...netflix, nombre: "Otra" }, null, { id: "x" }, icloud]);
  assert.deepEqual(leidas.map((s) => s.id), ["n", "i"]);
});

test("poner una con el mismo nombre le cambia el precio", () => {
  const una = ponerSuscripcion([], netflix);
  const subida = ponerSuscripcion(una, { ...netflix, id: "z", nombre: "netflix", importe: 17.99 });
  assert.equal(subida.length, 1);
  assert.deepEqual([subida[0].id, subida[0].importe], ["n", 17.99], "se queda con su id");
});

test("caben doce, y se quitan", () => {
  let lista = [];
  for (let i = 0; i < SUSCRIPCIONES_MAX + 2; i += 1) lista = ponerSuscripcion(lista, { ...netflix, id: `s${i}`, nombre: `S${i}` });
  assert.equal(lista.length, SUSCRIPCIONES_MAX);
  assert.equal(quitarSuscripcion(lista, "s0").length, SUSCRIPCIONES_MAX - 1);
});

test("al mes, al año y lo que te ha subido por el cambio", () => {
  const { filas, totales } = cuentaSuscripciones([icloud, netflix], { EUR: { USD: 0.95, GBP: 1.14 } });
  const [n, i] = filas;
  assert.equal(n.id, "n", "la más cara al mes primero");
  assert.ok(Math.abs(n.alMes - 15.49 * 0.95) < 1e-9);
  assert.ok(Math.abs(n.alAnio - 15.49 * 0.95 * 12) < 1e-9);
  assert.ok(Math.abs(n.cambio - (0.95 / 0.92 - 1)) < 1e-9);
  assert.ok(Math.abs(n.diferenciaAnio - 15.49 * 0.03 * 12) < 1e-9);
  assert.ok(Math.abs(i.alMes - (99 * 1.14) / 12) < 1e-9);
  assert.ok(Math.abs(i.cambio - (1.14 / 1.2 - 1)) < 1e-9, "la libra ha bajado: te sale más barata");
  assert.ok(i.diferenciaAnio < 0);
  assert.equal(totales.length, 1);
  assert.equal(totales[0].n, 2);
  assert.ok(Math.abs(totales[0].alMes - (n.alMes + i.alMes)) < 1e-9);
});

test("un cambio de nada es que no ha cambiado", () => {
  const { filas } = cuentaSuscripciones([netflix], { EUR: { USD: 0.921 } });
  assert.equal(filas[0].cambio, 0);
});

test("sin la tasa de hoy sale sin cifras y no cuenta en el total", () => {
  const { filas, totales } = cuentaSuscripciones([icloud, netflix], { EUR: { USD: 0.95 } });
  assert.equal(filas.find((f) => f.id === "i").alMes, null);
  assert.equal(filas.at(-1).id, "i", "las que no tienen cifra, al final");
  assert.equal(totales[0].n, 1);
});

test("si tu divisa cambió, los totales no se mezclan", () => {
  const { totales } = cuentaSuscripciones([netflix, { ...icloud, to: "USD", divisa: "GBP" }, { ...netflix, id: "m", nombre: "Max" }], { EUR: { USD: 0.95 }, USD: { GBP: 1.3 } });
  assert.deepEqual(totales.map((t) => [t.to, t.n]), [["EUR", 2], ["USD", 1]]);
});

test("tu divisa: la de tus gastos, si no la de tu idioma, si no la de abajo", () => {
  const { tuDivisa } = require("../logica.js");
  const g = (to) => ({ to });
  assert.equal(tuDivisa({ viajes: [{ gastos: [g("EUR"), g("EUR"), g("USD")] }], idiomas: ["en-US"] }), "EUR");
  assert.equal(tuDivisa({ viajes: [{ gastos: [] }], idiomas: ["es", "es-MX"] }), "MXN", "el primero que tenga país");
  assert.equal(tuDivisa({ idiomas: ["fr"], par: { from: "EUR", to: "CHF" } }), "CHF");
  assert.equal(tuDivisa(), "EUR");
});

test("van en la copia de seguridad, limpias", () => {
  const { limpiarCopia, CLAVES_COPIA } = require("../logica.js");
  assert.ok(CLAVES_COPIA.includes("suscripciones"));
  assert.deepEqual(limpiarCopia({ suscripciones: [netflix, { id: "rota" }] }).suscripciones.map((s) => s.id), ["n"]);
  assert.equal("suscripciones" in limpiarCopia({}), false, "las copias de antes no traen nada");
});

const sus = (extra) => crearSuscripcion({ id: "n", nombre: "Netflix", importe: 15.49, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-03-05", tasa: 0.9, ...extra });

test("el próximo cobro es cada mes el día de alta", () => {
  assert.equal(proximoCobro(sus(), "2026-11-30"), "2026-12-05");
  assert.equal(proximoCobro(sus(), "2026-12-05"), "2026-12-05", "el mismo día cuenta");
  assert.equal(proximoCobro(sus(), "2026-12-06"), "2027-01-05");
});

test("la del 31 cobra el último día en los meses cortos, y vuelve al 31", () => {
  const s = sus({ alta: "2026-01-31" });
  assert.equal(proximoCobro(s, "2026-02-01"), "2026-02-28");
  assert.equal(proximoCobro(s, "2026-03-01"), "2026-03-31");
  assert.equal(proximoCobro(s, "2026-11-01"), "2026-11-30");
});

test("la anual, una vez al año", () => {
  const s = sus({ periodo: "anio", alta: "2025-02-10" });
  assert.equal(proximoCobro(s, "2026-02-11"), "2027-02-10");
  assert.equal(proximoCobro(s, "2026-01-01"), "2026-02-10");
});

test("avisa el día antes desde las nueve, y una sola vez por cobro", () => {
  const lista = [sus(), sus({ id: "i", nombre: "iCloud", alta: "2026-01-20", divisa: "GBP" })];
  assert.equal(tocaCobrar(lista, [], new Date(2026, 11, 4, 8)), null, "antes de las nueve no");
  const cobros = tocaCobrar(lista, [], new Date(2026, 11, 4, 9));
  assert.deepEqual(cobros.map((s) => [s.nombre, s.cobro]), [["Netflix", "2026-12-05"]]);
  const avisados = avisadosCobros([], lista, cobros, "2026-12-04");
  assert.deepEqual(avisados, ["n:2026-12-05"]);
  assert.equal(tocaCobrar(lista, avisados, new Date(2026, 11, 5, 10)), null, "ese cobro ya lo avisé");
});

test("si el día antes no abriste Chrome, avisa el mismo día", () => {
  const cobros = tocaCobrar([sus()], [], new Date(2026, 11, 5, 12));
  assert.equal(cobros[0].cobro, "2026-12-05");
});

test("las claves viejas y las de las que ya no están se van", () => {
  const avisados = avisadosCobros(["n:2026-11-05", "x:2026-12-01", "n:2026-12-05"], [sus()], [], "2026-12-01");
  assert.deepEqual(avisados, ["n:2026-12-05"]);
});

test("el mensaje dice cuánto es en tu divisa con lo de hoy", () => {
  const [s] = tocaCobrar([sus()], [], new Date(2026, 11, 4, 9));
  const m = mensajeCobros([s], { EUR: { USD: 0.92 } }, "2026-12-04");
  assert.equal(m.titulo, "Mañana te cobra Netflix");
  assert.equal(m.cuerpo, "15,49 USD ≈ 14,25 EUR al cambio de hoy");
  assert.equal(mensajeCobros([s], {}, "2026-12-04").cuerpo, "15,49 USD");
});

test("varias el mismo día, sumadas si son de la misma divisa tuya", () => {
  const lista = [sus(), sus({ id: "s", nombre: "Spotify", importe: 10, alta: "2026-06-05" })];
  const cobros = tocaCobrar(lista, [], new Date(2026, 11, 5, 9));
  const m = mensajeCobros(cobros, { EUR: { USD: 1 } }, "2026-12-05");
  assert.equal(m.titulo, "Hoy te cobran 2 suscripciones");
  assert.equal(m.cuerpo, "Netflix, Spotify · unos 25,49 EUR al cambio de hoy");
});

// Prueba de 30 días de Disney+ dada de alta el 1 de diciembre: el primer cobro, el 31.
const disney = { id: "d", nombre: "Disney+", importe: 13.99, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-12-01", tasa: 0.9, prueba: "2026-12-31" };

test("la prueba gratis se guarda solo si acaba después del alta", () => {
  assert.equal(crearSuscripcion(disney).prueba, "2026-12-31");
  assert.equal(crearSuscripcion({ ...disney, prueba: "2026-11-01" }).prueba, undefined);
  assert.equal(crearSuscripcion({ ...disney, prueba: "mañana" }).prueba, undefined);
  assert.equal(leerSuscripciones([disney])[0].prueba, "2026-12-31");
});

test("con prueba, el primer cobro es el día que acaba y luego cada mes desde ahí", () => {
  const { enPrueba } = require("../logica.js");
  assert.equal(proximoCobro(disney, "2026-12-10"), "2026-12-31");
  assert.equal(proximoCobro(disney, "2027-01-01"), "2027-01-31");
  assert.equal(proximoCobro(disney, "2027-02-01"), "2027-02-28");
  assert.equal(enPrueba(disney, "2026-12-31"), true);
  assert.equal(enPrueba(disney, "2027-01-01"), false);
  assert.equal(enPrueba(netflix, "2026-12-10"), false);
});

test("avisa tres días antes de que acabe la prueba, y otra vez la víspera", () => {
  const tres = tocaCobrar([disney], [], new Date(2026, 11, 28, 10));
  assert.equal(tres.length, 1);
  assert.equal(tres[0].clave, "d:2026-12-31:antes");
  const m = mensajeCobros(tres, { EUR: { USD: 0.9 } }, "2026-12-28");
  assert.equal(m.titulo, "🎁 En 3 días acaba la prueba de Disney+");
  assert.equal(m.cuerpo, "Si no la cancelas, te cobra 13,99 USD ≈ 12,59 EUR al cambio de hoy");
  const avisados = avisadosCobros([], [disney], tres, "2026-12-28");
  assert.equal(tocaCobrar([disney], avisados, new Date(2026, 11, 29, 10)), null, "el antes no se repite");
  const vispera = tocaCobrar([disney], avisados, new Date(2026, 11, 30, 10));
  assert.equal(vispera[0].clave, undefined);
  assert.equal(mensajeCobros(vispera, {}, "2026-12-30").titulo, "🎁 Mañana acaba la prueba de Disney+");
  assert.equal(mensajeCobros(vispera, {}, "2026-12-30").cuerpo, "Si no la cancelas, te cobra 13,99 USD");
});

test("pasada la prueba, los avisos son los de siempre", () => {
  const enero = tocaCobrar([disney], [], new Date(2027, 0, 30, 10));
  assert.equal(mensajeCobros(enero, {}, "2027-01-30").titulo, "Mañana te cobra Disney+");
});

const tasasMes = { EUR: { USD: 0.9, GBP: 1.2 } };
const spotify = { ...netflix, id: "s", nombre: "Spotify", importe: 10, alta: "2024-05-31" };

test("el mes de cobros: lo pasado, lo de hoy y lo que queda", () => {
  const mes = cobrosDelMes([netflix, spotify, icloud], tasasMes, "2026-11-30");
  assert.equal(mes.dias, 30);
  assert.deepEqual(mes.puntos.map((p) => [p.dia, p.estado]), [[1, "pagado"], [30, "hoy"]], "el 31 cae en 30, y la anual no toca");
  assert.equal(mes.pendientes, 1);
  assert.equal(mes.queda.toFixed(2), "9.00");
  assert.equal(mes.total.toFixed(2), "22.94");
});

test("la anual sale entera en su mes", () => {
  const mes = cobrosDelMes([icloud], tasasMes, "2027-01-05");
  assert.deepEqual(mes.puntos.map((p) => [p.dia, p.estado]), [[10, "falta"]]);
  assert.equal(mes.queda.toFixed(2), "118.80");
  assert.equal(cobrosDelMes([icloud], tasasMes, "2027-02-05"), null);
});

test("dos el mismo día van en un punto, y la prueba cobra al acabar", () => {
  const disney = { ...netflix, id: "d", nombre: "Disney+", alta: "2026-11-20", prueba: "2026-12-20" };
  const mes = cobrosDelMes([netflix, { ...spotify, alta: "2025-01-01" }, disney], tasasMes, "2026-12-14");
  assert.deepEqual(mes.puntos.map((p) => [p.dia, p.cobros.length, p.prueba]), [[1, 2, false], [20, 1, true]]);
  assert.equal(cobrosDelMes([disney], tasasMes, "2026-11-25"), null);
});

test("sin tasa salen los días, pero no la cifra", () => {
  const mes = cobrosDelMes([netflix], {}, "2026-12-01");
  assert.equal(mes.puntos.length, 1);
  assert.equal(mes.queda, null);
});

test("en pausa sigue en la lista, al final, pero no suma", () => {
  const tasas = { EUR: { USD: 0.9, GBP: 1.2 } };
  const lista = pausarSuscripcion([netflix, icloud], "n");
  assert.equal(lista[0].pausada, true);
  const { filas, totales } = cuentaSuscripciones(lista, tasas);
  assert.deepEqual(filas.map((f) => f.id), ["i", "n"]);
  assert.deepEqual([totales[0].n, totales[0].alAnio], [1, 99 * 1.2]);
  assert.deepEqual(cuentaSuscripciones(pausarSuscripcion([netflix], "n"), tasas).totales, []);
});

test("en pausa ni avisa, ni sale en el mes, ni dice que sube", () => {
  const lista = pausarSuscripcion([netflix], "n");
  const vispera = new Date(2026, 11, 31, 10);
  assert.equal(tocaCobrar([netflix], [], vispera).length, 1);
  assert.equal(tocaCobrar(lista, [], vispera), null);
  assert.equal(cobrosDelMes(lista, {}, "2026-12-14"), null);
  const cara = { EUR: { USD: 1.2 } };
  assert.equal(subidasSuscripciones([netflix], cara).nuevas.length, 1);
  assert.deepEqual(subidasSuscripciones(lista, cara), { nuevas: [], avisadas: [] });
  assert.deepEqual(subidasSuscripciones(lista, cara, ["n"]).avisadas, ["n"], "si ya avisé, al volver no repito");
});

test("reanudar la deja como estaba, y lo guardado de antes no cambia", () => {
  const [antes] = leerSuscripciones([netflix]);
  assert.equal("pausada" in antes, false);
  assert.deepEqual(pausarSuscripcion(pausarSuscripcion([netflix], "n"), "n"), [antes]);
  assert.equal("pausada" in leerSuscripciones([{ ...netflix, pausada: "si" }])[0], false);
});

test("cambiarla sin volver a ponerla: en su sitio, con su id y su pausa", () => {
  const lista = leerSuscripciones([{ ...netflix, pausada: true }, icloud]);
  const nueva = cambiarSuscripcion(lista, "n", { nombre: "Netflix 4K", importe: 19.99 });
  assert.deepEqual(nueva, [{ ...netflix, nombre: "Netflix 4K", importe: 19.99, pausada: true }, icloud]);
  assert.equal(cambiarSuscripcion(lista, "n", { nombre: "NETFLIX" })[0].nombre, "NETFLIX", "el suyo no cuenta como repetido");
});

test("lo que no vale no la toca", () => {
  const lista = [netflix, icloud];
  assert.equal(cambiarSuscripcion(lista, "n", { nombre: "icloud" }), lista, "ya hay otra");
  assert.equal(cambiarSuscripcion(lista, "n", { importe: 0 }), lista);
  assert.equal(cambiarSuscripcion(lista, "n", { divisa: "EUR" }), lista);
  assert.equal(cambiarSuscripcion(lista, "x", { importe: 3 }), lista);
  const conPrueba = [{ ...netflix, prueba: "2024-04-01" }];
  assert.equal("prueba" in cambiarSuscripcion(conPrueba, "n", { prueba: undefined })[0], false);
});

test("cada una con su letra y su color, y sin repetir hasta la séptima", () => {
  const de = (...nombres) => [...fichasSuscripciones(nombres.map((nombre, i) => ({ id: `s${i}`, nombre }))).values()];
  assert.deepEqual(de("iCloud", "¡Ñam!", "3Cat", "🎵").map((f) => f.letra), ["I", "Ñ", "3", "🎵"]);
  const seis = de("Netflix", "iCloud", "Disney+", "Spotify", "HBO", "Prime");
  assert.equal(new Set(seis.map((f) => f.color)).size, 6);
  assert.deepEqual(de("Netflix", "iCloud", "Disney+"), seis.slice(0, 3), "añadir otra no cambia las de antes");
  assert.equal(de("Netflix")[0].color, de("NETFLIX")[0].color);
  assert.equal(fichasSuscripciones([]).size, 0);
});

const { esSuscripcionesBarra, resumenSuscripcionesBarra } = require("../logica.js");

test("cd suscripciones: lo del mes y el próximo cobro", () => {
  require("../comun/textos.js").ponerIdioma("es");
  for (const t of ["suscripciones", "Suscripción", "subs", "subscriptions"]) assert.ok(esSuscripcionesBarra(t), t);
  assert.ok(!esSuscripcionesBarra("suscripciones netflix"));
  const base = { divisa: "USD", to: "EUR", tasa: 0.9 };
  const lista = [
    { ...base, id: "n", nombre: "Netflix", importe: 15.49, periodo: "mes", alta: "2026-01-21" },
    { ...base, id: "s", nombre: "Spotify", importe: 11.99, periodo: "mes", alta: "2026-03-21" },
    { ...base, id: "i", nombre: "iCloud", importe: 120, periodo: "anio", alta: "2026-05-02", entre: 2 },
    { ...base, id: "p", nombre: "Viejo", importe: 5, periodo: "mes", alta: "2026-01-01", pausada: true },
  ];
  const r = resumenSuscripcionesBarra(lista, { EUR: { USD: 0.9 } }, "2026-12-20");
  // (15,49 + 11,99 + 60/12) × 0,9 = 29,23
  assert.equal(r.principal, "🔁 29,23 EUR al mes en 3 suscripciones");
  assert.deepEqual(r.detalle, ["Próximo cobro: Netflix y Spotify, mañana", "350,78 EUR al año"]);
  assert.equal(resumenSuscripcionesBarra(lista.slice(2), { EUR: { USD: 0.9 } }, "2026-12-20").detalle[0], "Próximo cobro: iCloud, 2 may 2027 (120,00 USD)");
});

test("cd suscripciones: sin tasa, en prueba, en pausa o sin ninguna", () => {
  require("../comun/textos.js").ponerIdioma("es");
  const prueba = { id: "d", nombre: "Disney+", importe: 9.99, divisa: "USD", to: "EUR", tasa: 0.9, periodo: "mes", alta: "2026-12-01", prueba: "2026-12-20" };
  const r = resumenSuscripcionesBarra([prueba], {}, "2026-12-20");
  assert.equal(r.principal, "🔁 1 suscripción (sin conexión no sé cuánto en la tuya)");
  assert.deepEqual(r.detalle, ["Acaba la prueba de Disney+, hoy"]);
  assert.equal(resumenSuscripcionesBarra([{ ...prueba, pausada: true }]).principal, "Todas tus suscripciones están en pausa");
  assert.equal(resumenSuscripcionesBarra([]).detalle.length, 0);
});

const { compensaAnual } = require("../logica.js");

test("¿compensa el plan anual?", () => {
  // 9,99 al mes son 119,88 al año: con 99, ahorras 20,88 y a partir del décimo mes ya compensa.
  const r = compensaAnual(9.99, 99);
  assert.equal(r.ahorro, 20.88);
  assert.equal(Math.round(r.pct * 1000) / 1000, 0.174);
  assert.equal(r.meses, 10);
  // Justo diez meses de precio: el décimo ya iguala, compensa desde el undécimo.
  assert.equal(compensaAnual(10, 100).meses, 11);
  assert.equal(compensaAnual(10, 119.99).meses, 12);
  assert.deepEqual(compensaAnual(10, 120), { ahorro: 0, pct: 0, meses: null });
  assert.equal(compensaAnual(10, 130).ahorro, -10);
  assert.equal(compensaAnual(10, 130).meses, null);
  for (const [a, b] of [[0, 99], [9.99, 0], [NaN, 1], [1, Infinity], [null, 5]]) assert.equal(compensaAnual(a, b), null);
});

test("los doce meses que vienen: la anual cae en el suyo y las de cada mes, en todos", () => {
  const { cobrosDelAnio, textoCobrosAnio } = require("../logica.js");
  const s = (extra) => ({ id: "n", nombre: "Netflix", importe: 10, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-31", tasa: 0.9, ...extra });
  const tasas = { EUR: { USD: 0.5 } };
  const lista = [s(), s({ id: "d", nombre: "Dropbox", importe: 120, periodo: "anio", alta: "2025-02-10" }), s({ id: "p", nombre: "Parada", importe: 99, pausada: true })];
  const r = cobrosDelAnio(lista, tasas, "2026-12-21");
  assert.equal(r.meses.length, 12);
  assert.equal(r.meses[0].mes, "2026-12");
  assert.deepEqual(r.meses.map((m) => m.total), [5, 5, 65, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
  assert.deepEqual([r.caro, r.meses[2].anual, r.total], [2, 60, 120]);
  assert.equal(textoCobrosAnio(r), "El más caro, febrero: 65,00 EUR (Dropbox, Netflix)");
  assert.equal(textoCobrosAnio(r, 0), "diciembre: 5,00 EUR (Netflix)");
  assert.equal(textoCobrosAnio(cobrosDelAnio([s()], tasas, "2026-12-21")), "Todos los meses, 5,00 EUR");
});

test("los doce meses: la prueba gratis no cobra hasta que acaba, la compartida cuenta tu parte y sin tasa no hay gráfico", () => {
  const { cobrosDelAnio, textoCobrosAnio } = require("../logica.js");
  const s = { id: "n", nombre: "Disney+", importe: 12, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-12-01", prueba: "2027-02-04", entre: 3, tasa: 1 };
  const r = cobrosDelAnio([s], { EUR: { USD: 1 } }, "2026-12-21");
  assert.deepEqual(r.meses.slice(0, 4).map((m) => m.total), [0, 0, 4, 4]);
  assert.equal(textoCobrosAnio(r, 1), "enero: nada");
  assert.equal(cobrosDelAnio([s], {}, "2026-12-21"), null);
  assert.equal(cobrosDelAnio([], {}, "2026-12-21"), null);
});

const conTope = (extra) => ({ id: "a", nombre: "Netflix", importe: 10, divisa: "USD", to: "EUR", periodo: "mes", alta: "2026-01-05", tasa: 0.9, ...extra });
const TASAS_TOPE = { EUR: { USD: 0.9, GBP: 1.2 } };

test("el tope al mes: lo que llevas y lo que queda, con las anuales entre doce", () => {
  const { cuentaTopeSubs } = require("../logica.js");
  const lista = [conTope(), conTope({ id: "b", nombre: "Dropbox", importe: 120, divisa: "GBP", periodo: "anio" })];
  assert.deepEqual(cuentaTopeSubs(lista, TASAS_TOPE, { importe: 30, to: "EUR" }),
    { to: "EUR", tope: 30, gastado: 21, suma: 0, queda: 9, tono: "" });
  assert.equal(cuentaTopeSubs(lista, TASAS_TOPE, { importe: 22, to: "EUR" }).tono, "justo");
  assert.equal(cuentaTopeSubs(lista, TASAS_TOPE, { importe: 20, to: "EUR" }).tono, "pasas");
});

test("la que escribes cuenta antes de apuntarla, con tu parte si es compartida", () => {
  const { cuentaTopeSubs } = require("../logica.js");
  const r = cuentaTopeSubs([conTope()], TASAS_TOPE, { importe: 10, to: "EUR" }, { importe: 20, divisa: "USD", periodo: "mes", entre: 2 });
  assert.equal(r.suma, 9);
  assert.equal(r.queda, -8);
});

test("al cambiar una, la de antes no cuenta dos veces", () => {
  const { cuentaTopeSubs } = require("../logica.js");
  const r = cuentaTopeSubs([conTope()], TASAS_TOPE, { importe: 20, to: "EUR" }, { id: "a", importe: 15, divisa: "USD", periodo: "mes" });
  assert.equal(r.gastado, 0);
  assert.equal(r.suma, 13.5);
});

test("las pausadas no gastan tope, y sin tope no hay cuenta", () => {
  const { cuentaTopeSubs } = require("../logica.js");
  assert.equal(cuentaTopeSubs([conTope({ pausada: true })], TASAS_TOPE, { importe: 20, to: "EUR" }).gastado, 0);
  assert.equal(cuentaTopeSubs([conTope()], TASAS_TOPE, null), null);
});

test("el tope va en la copia", () => {
  const { limpiarCopia, CLAVES_COPIA } = require("../logica.js");
  assert.ok(CLAVES_COPIA.includes("topeSuscripciones"));
  assert.deepEqual(limpiarCopia({ topeSuscripciones: { importe: 30, to: "EUR" } }).topeSuscripciones, { importe: 30, to: "EUR" });
  assert.equal(limpiarCopia({ topeSuscripciones: { importe: -1, to: "EUR" } }).topeSuscripciones, undefined);
});
