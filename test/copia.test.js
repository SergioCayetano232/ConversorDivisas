const { test } = require("node:test");
const assert = require("node:assert");
const { COPIA_APP, COPIA_VERSION, CLAVES_COPIA, limpiarCopia, crearCopia, leerCopia, resumenCopia, apuntadoEn, estadoCopia, textoEstadoCopia } = require("../logica.js");

const gasto = (id) => ({ id, from: "USD", to: "EUR", cantidad: 12, valor: 10, concepto: "", cuando: 1, categoria: "otros", pago: "tarjeta", comision: 0 });
const viajes = {
  activo: "j",
  lista: [
    { id: "j", nombre: "Japón", gastos: [gasto("1"), gasto("2")], presupuesto: null, cajero: [{ id: "r1", cantidad: 20000, divisa: "JPY", cuando: 1 }], personas: 3, color: "coral" },
    { id: "l", nombre: "Lisboa", gastos: [gasto("3")], presupuesto: { importe: 300, to: "EUR", hasta: "2026-11-01" }, cajero: [], personas: 1, color: "oro" },
  ],
};
const aviso = { id: "a", from: "EUR", to: "USD", sentido: "sube", umbral: 1.2 };
const guardado = {
  viajes,
  lastPair: { from: "JPY", to: "EUR" },
  avisos: [aviso],
  comisionBanco: 2,
  cuentaReparto: { propina: 15, personas: 3 },
  idioma: "en",
  insigniaActiva: false,
  rateCache: { USDEUR: { rate: 0.9 } },
  avisarIdioma: true,
};

test("la copia lleva lo tuyo, con su marca y su fecha", () => {
  const copia = crearCopia(guardado, new Date("2026-10-03T10:00:00Z"));
  assert.equal(copia.app, COPIA_APP);
  assert.equal(copia.version, COPIA_VERSION);
  assert.equal(copia.creada, "2026-10-03T10:00:00.000Z");
  assert.deepEqual(copia.datos.viajes, viajes);
  assert.deepEqual(copia.datos.lastPair, { from: "JPY", to: "EUR" });
  assert.deepEqual(copia.datos.avisos, [aviso]);
  assert.equal(copia.datos.comisionBanco, 2);
  assert.deepEqual(copia.datos.cuentaReparto, { propina: 15, personas: 3, redondear: false, porPlatos: false });
  assert.equal(copia.datos.idioma, "en");
  assert.equal(copia.datos.insigniaActiva, false);
});

test("la caché de tasas y lo de paso no van en la copia", () => {
  const { datos } = crearCopia(guardado);
  assert.equal("rateCache" in datos, false);
  assert.equal("avisarIdioma" in datos, false);
  for (const clave of Object.keys(datos)) assert.ok(CLAVES_COPIA.includes(clave), clave);
});

test("lo que no tenías no aparece inventado", () => {
  const { datos } = crearCopia({});
  assert.deepEqual(Object.keys(datos), ["viajes"]);
  assert.equal(datos.viajes.lista.length, 1);
});

test("si aún tenías los gastos de antes de los viajes, la copia los lleva dentro del primero", () => {
  const { datos } = crearCopia({ gastosViaje: [gasto("x")] });
  assert.deepEqual(datos.viajes.lista[0].gastos.map((g) => g.id), ["x"]);
  assert.equal("gastosViaje" in datos, false);
});

test("ida y vuelta: lo que se descarga se restaura igual", () => {
  const copia = crearCopia(guardado, new Date("2026-10-03T10:00:00Z"));
  const leida = leerCopia(JSON.stringify(copia));
  assert.deepEqual(leida, { datos: copia.datos, creada: "2026-10-03T10:00:00.000Z" });
});

test("un archivo que no es una copia no se acepta, y dice por qué", () => {
  assert.deepEqual(leerCopia("hola"), { error: "json" });
  assert.deepEqual(leerCopia(""), { error: "json" });
  assert.deepEqual(leerCopia("null"), { error: "otra" });
  assert.deepEqual(leerCopia(JSON.stringify({ app: "OtraCosa", version: 1, datos: {} })), { error: "otra" });
  assert.deepEqual(leerCopia(JSON.stringify({ app: COPIA_APP, version: 1 })), { error: "otra" });
  assert.deepEqual(leerCopia(JSON.stringify({ app: COPIA_APP, version: COPIA_VERSION + 1, datos: {} })), { error: "version" });
  assert.deepEqual(leerCopia(JSON.stringify({ app: COPIA_APP, version: "1", datos: {} })), { error: "version" });
});

test("una copia tocada a mano se limpia como al abrir el popup", () => {
  const leida = leerCopia(JSON.stringify({
    app: COPIA_APP, version: 1, creada: "ayer",
    datos: {
      viajes: { activo: "j", lista: [{ id: "j", nombre: "Japón", gastos: [gasto("1"), { id: "malo" }] }] },
      lastPair: { from: "XXX", to: "EUR" },
      avisos: [aviso, { id: "b" }],
      comisionBanco: 99,
      idioma: "fr",
      insigniaActiva: "sí",
      otraCosa: 1,
    },
  }));
  assert.equal(leida.creada, null);
  assert.deepEqual(leida.datos.viajes.lista[0].gastos.map((g) => g.id), ["1"]);
  assert.equal("lastPair" in leida.datos, false);
  assert.deepEqual(leida.datos.avisos, [aviso]);
  assert.equal(leida.datos.comisionBanco, 0);
  assert.equal("idioma" in leida.datos, false);
  assert.equal("insigniaActiva" in leida.datos, false);
  assert.equal("otraCosa" in leida.datos, false);
});

test("el idioma automático también se guarda", () => {
  assert.equal(limpiarCopia({ idioma: "auto" }).idioma, "auto");
});

test("el resumen cuenta viajes, gastos, avisos y conversiones", () => {
  assert.deepEqual(resumenCopia(crearCopia(guardado).datos), { viajes: 2, gastos: 3, avisos: 1, conversiones: 0 });
  assert.deepEqual(resumenCopia(crearCopia({}).datos), { viajes: 1, gastos: 0, avisos: 0, conversiones: 0 });
});

const DIA = 86400000;
const ahora = Date.UTC(2026, 11, 14, 12);
const apuntado = (haceDias, extra = {}) => ({ ...gasto(`${(ahora - haceDias * DIA).toString(36)}abcd`), cuando: ahora - haceDias * DIA, ...extra });
const conGastos = (...gastos) => ({ activo: "j", lista: [{ ...viajes.lista[0], gastos }] });

test("toca copia al mes de la última, y solo si hay gastos nuevos", () => {
  const lista = conGastos(apuntado(2), apuntado(3), apuntado(50));
  assert.deepEqual(estadoCopia(lista, ahora - 34 * DIA, ahora), { hecha: ahora - 34 * DIA, dias: 34, nuevos: 2, toca: true });
  assert.equal(estadoCopia(lista, ahora - 29 * DIA, ahora).toca, false);
  assert.equal(estadoCopia(conGastos(apuntado(50)), ahora - 40 * DIA, ahora).toca, false);
});

test("sin ninguna copia, cuenta desde el primer gasto", () => {
  assert.equal(estadoCopia(conGastos(apuntado(5)), undefined, ahora).toca, false);
  const estado = estadoCopia(conGastos(apuntado(5), apuntado(31)), undefined, ahora);
  assert.equal(estado.toca, true);
  assert.equal(estado.nuevos, 2);
  assert.equal(estadoCopia({ lista: [] }, null, ahora).toca, false);
});

test("un gasto de hace dos meses apuntado hoy tampoco está en la copia", () => {
  const atrasado = apuntado(0, { cuando: ahora - 60 * DIA });
  assert.equal(apuntadoEn(atrasado, ahora), ahora);
  assert.equal(apuntadoEn({ ...atrasado, id: `b${ahora.toString(36)}0` }, ahora), ahora);
  assert.equal(apuntadoEn({ id: "a1", cuando: 7 }, ahora), 7);
});

test("los de empresa y los viajes archivados también se perderían", () => {
  const lista = { activo: "j", lista: [{ ...viajes.lista[0], gastos: [], empresa: [apuntado(1)] }], archivados: [{ ...viajes.lista[1], gastos: [apuntado(2)] }] };
  assert.equal(estadoCopia(lista, ahora - 31 * DIA, ahora).nuevos, 2);
});

test("lo que dice de la última copia", () => {
  ponerIdioma("es");
  assert.equal(textoEstadoCopia({ hecha: 1, dias: 34, nuevos: 12 }), "Última copia hace 34 días · 12 gastos sin guardar");
  assert.equal(textoEstadoCopia({ hecha: 1, dias: 0, nuevos: 0 }), "Última copia hoy · todo guardado");
  assert.equal(textoEstadoCopia({ hecha: null, dias: 40, nuevos: 1 }), "Aún no tienes ninguna copia · 1 gasto sin guardar");
  assert.equal(textoEstadoCopia({ hecha: null, dias: 0, nuevos: 0 }), "");
});
