const { test } = require("node:test");
const assert = require("node:assert");
const {
  VIAJES_MAX, NOMBRE_VIAJE_MAX, leerViajes, viajeActivo, crearViaje, renombrarViaje, elegirViaje, borrarViaje, cambiarViaje,
  resumenViaje, archivoGastos, calendarioCalor, leerNotasDia, ponerNotaDia, NOTA_DIA_MAX, resumenParaCompartir, datosTarjeta,
  devolverViaje, devolverArchivado, fraseViajeBorrado, archivarViaje, borrarArchivado, ordenarViajes, moverViajePaso,
  leerAnimosDia, siguienteAnimo, gastoSegunAnimo, diarioDelViaje, semanasDelViaje, gastosPorDia, viajeDeAlLado, pasoAlSoltar,
} = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const gasto = (id, valor = 10, to = "EUR") => ({
  id, from: "USD", to, cantidad: 12, valor, concepto: "", cuando: 1, categoria: "otros",
});
const presupuesto = { importe: 500, to: "EUR", hasta: "2026-10-10" };
const ids = (viajes) => viajes.lista.map((v) => v.id);

test("sin nada guardado hay un viaje vacío", () => {
  const viajes = leerViajes(undefined);
  assert.deepEqual(viajes, { activo: "primero", lista: [{ id: "primero", nombre: "", gastos: [], presupuesto: null, cajero: [], personas: 1, color: "oro" }] });
});

test("los gastos y el presupuesto de antes pasan al primer viaje", () => {
  const viajes = leerViajes(undefined, [gasto("a"), gasto("b")], presupuesto);
  assert.equal(viajes.lista.length, 1);
  assert.deepEqual(viajeActivo(viajes).gastos.map((g) => g.id), ["a", "b"]);
  assert.deepEqual(viajeActivo(viajes).presupuesto, presupuesto);
});

test("si ya hay viajes, lo suelto de antes no se mezcla", () => {
  const guardado = { activo: "j", lista: [{ id: "j", nombre: "Japón", gastos: [gasto("x")], presupuesto: null }] };
  const viajes = leerViajes(guardado, [gasto("a")], presupuesto);
  assert.deepEqual(ids(viajes), ["j"]);
  assert.deepEqual(viajeActivo(viajes).gastos.map((g) => g.id), ["x"]);
});

test("lo guardado se limpia: sin id, repetidos, gastos malos y nombres largos", () => {
  const viajes = leerViajes({
    activo: "nadie",
    lista: [
      null, { nombre: "sin id" },
      { id: "a", nombre: `  ${"x".repeat(40)}  `, gastos: [gasto("1"), { id: "malo" }], presupuesto: { importe: -1 } },
      { id: "a", nombre: "repetido" },
      { id: "b", nombre: "Lisboa", gastos: "hola" },
    ],
  });
  assert.deepEqual(ids(viajes), ["a", "b"]);
  assert.equal(viajes.activo, "a", "si el activo no existe, el primero");
  assert.equal(viajes.lista[0].nombre.length, NOMBRE_VIAJE_MAX);
  assert.deepEqual(viajes.lista[0].gastos.map((g) => g.id), ["1"]);
  assert.equal(viajes.lista[0].presupuesto, null);
  assert.deepEqual(viajes.lista[1].gastos, []);
});

test("crear uno lo añade al final y te lleva a él", () => {
  const viajes = crearViaje(leerViajes(undefined), "j", "  Japón  2026 ");
  assert.deepEqual(ids(viajes), ["primero", "j"]);
  assert.equal(viajes.activo, "j");
  assert.equal(viajeActivo(viajes).nombre, "Japón 2026");
  assert.deepEqual(viajeActivo(viajes).gastos, []);
});

test("sin nombre, con id repetido o pasado el máximo no se crea", () => {
  const uno = leerViajes(undefined);
  assert.equal(crearViaje(uno, "j", "   "), uno);
  assert.equal(crearViaje(uno, "primero", "Otro"), uno);
  let lleno = uno;
  for (let i = 1; i < VIAJES_MAX; i++) lleno = crearViaje(lleno, `v${i}`, `Viaje ${i}`);
  assert.equal(lleno.lista.length, VIAJES_MAX);
  assert.equal(crearViaje(lleno, "mas", "Uno más"), lleno);
});

test("renombrar cambia solo ese, y en blanco no", () => {
  const viajes = crearViaje(leerViajes(undefined), "j", "Japón");
  const nuevo = renombrarViaje(viajes, "primero", "Lisboa");
  assert.deepEqual(nuevo.lista.map((v) => v.nombre), ["Lisboa", "Japón"]);
  assert.equal(renombrarViaje(viajes, "j", "  "), viajes);
});

test("elegir uno que no existe no cambia nada", () => {
  const viajes = crearViaje(leerViajes(undefined), "j", "Japón");
  assert.equal(elegirViaje(viajes, "primero").activo, "primero");
  assert.equal(elegirViaje(viajes, "nadie"), viajes);
});

test("al borrar el abierto pasas al de al lado, y el último no se borra", () => {
  let viajes = leerViajes(undefined);
  viajes = crearViaje(viajes, "b", "B");
  viajes = crearViaje(viajes, "c", "C");
  viajes = elegirViaje(viajes, "b");
  const sinB = borrarViaje(viajes, "b");
  assert.deepEqual(ids(sinB), ["primero", "c"]);
  assert.equal(sinB.activo, "c");
  const sinC = borrarViaje(elegirViaje(viajes, "c"), "c");
  assert.equal(sinC.activo, "b", "si era el último de la lista, el de antes");
  assert.equal(borrarViaje(viajes, "primero").activo, "b", "borrar otro no te mueve");
  const uno = leerViajes(undefined);
  assert.equal(borrarViaje(uno, "primero"), uno);
});

test("deshacer el borrado lo deja donde estaba", () => {
  let viajes = crearViaje(leerViajes(undefined), "b", "B");
  viajes = crearViaje(viajes, "c", "C");
  const b = viajes.lista[1];
  const otraVez = devolverViaje(borrarViaje(viajes, "b"), b, 1, false);
  assert.deepEqual(ids(otraVez), ["primero", "b", "c"]);
  assert.equal(otraVez.activo, viajes.activo, "si no era el abierto, sigues en el que estabas");
  assert.deepEqual(otraVez.lista[1], b);
});

test("si era el abierto, vuelve abierto", () => {
  let viajes = crearViaje(leerViajes(undefined), "b", "B");
  viajes = elegirViaje(crearViaje(viajes, "c", "C"), "c");
  const sinC = borrarViaje(viajes, "c");
  assert.equal(sinC.activo, "b");
  const otraVez = devolverViaje(sinC, viajes.lista[2], 2, true);
  assert.equal(otraVez.activo, "c");
  assert.deepEqual(ids(otraVez), ["primero", "b", "c"]);
});

test("deshacer no entra si ya no cabe o si ya está", () => {
  let viajes = leerViajes(undefined);
  for (let i = 1; i < VIAJES_MAX; i++) viajes = crearViaje(viajes, `v${i}`, `V${i}`);
  const borrado = viajes.lista[3];
  const lleno = crearViaje(borrarViaje(viajes, borrado.id), "otro", "Otro");
  assert.equal(devolverViaje(lleno, borrado, 3, false), lleno, "con la lista llena se queda como está");
  assert.equal(devolverViaje(viajes, borrado, 3, false), viajes, "dos veces el mismo, no");
  assert.equal(devolverViaje(viajes, null, 0, false), viajes);
});

test("el sitio de antes, aunque la lista haya encogido", () => {
  const viajes = crearViaje(leerViajes(undefined), "b", "B");
  const fuera = { id: "z", nombre: "Z", gastos: [], presupuesto: null, cajero: [], personas: 1, color: "azul" };
  assert.deepEqual(ids(devolverViaje(viajes, fuera, 7, false)), ["primero", "b", "z"]);
  assert.deepEqual(ids(devolverViaje(viajes, fuera, -2, false)), ["z", "primero", "b"]);
});

test("un archivado borrado vuelve a los archivados, a su sitio", () => {
  let viajes = crearViaje(crearViaje(crearViaje(leerViajes(undefined), "b", "B"), "c", "C"), "d", "D");
  viajes = archivarViaje(archivarViaje(viajes, "b"), "c");
  const b = viajes.archivados[1];
  const sinB = borrarArchivado(viajes, "b");
  const otraVez = devolverArchivado(sinB, b, 1);
  assert.deepEqual(otraVez.archivados.map((v) => v.id), ["c", "b"]);
  assert.deepEqual(otraVez.lista, viajes.lista, "la lista de arriba ni se toca");
  assert.equal(devolverArchivado(viajes, b, 1), viajes);
  const soloUno = borrarArchivado(borrarArchivado(viajes, "b"), "c");
  assert.equal("archivados" in soloUno, false);
  assert.deepEqual(devolverArchivado(soloUno, b, 0).archivados.map((v) => v.id), ["b"]);
});

test("el aviso dice qué viaje y cuántos gastos se ha llevado", () => {
  ponerIdioma("es");
  assert.equal(fraseViajeBorrado({ gastos: [] }, "🇯🇵 Japón"), "Borrado: 🇯🇵 Japón");
  assert.equal(fraseViajeBorrado({ gastos: [gasto("a")] }, "Lisboa"), "Borrado: Lisboa, con 1 gasto");
  assert.equal(fraseViajeBorrado({ gastos: [gasto("a"), gasto("b")] }, "Lisboa"), "Borrado: Lisboa, con 2 gastos");
  assert.equal(fraseViajeBorrado({}, "Viejo"), "Borrado: Viejo", "los de antes sin gastos guardados");
  ponerIdioma("en");
  assert.equal(fraseViajeBorrado({ gastos: [gasto("a"), gasto("b")] }, "Lisbon"), "Deleted: Lisbon, with 2 expenses");
  ponerIdioma("es");
});

test("arrastrando se queda el orden que dejas, con el mismo abierto", () => {
  const viajes = elegirViaje(crearViaje(crearViaje(leerViajes(undefined), "b", "B"), "c", "C"), "b");
  const nuevo = ordenarViajes(viajes, ["c", "primero", "b"]);
  assert.deepEqual(ids(nuevo), ["c", "primero", "b"]);
  assert.equal(nuevo.activo, "b");
  assert.equal(nuevo.lista[0], viajes.lista[2], "el mismo viaje, sin copiarlo");
});

test("un orden que no trae los mismos viajes no se aplica", () => {
  const viajes = crearViaje(crearViaje(leerViajes(undefined), "b", "B"), "c", "C");
  assert.equal(ordenarViajes(viajes, ["c", "b"]), viajes, "falta uno");
  assert.equal(ordenarViajes(viajes, ["c", "b", "x"]), viajes, "uno que no está");
  assert.equal(ordenarViajes(viajes, ["c", "c", "b"]), viajes, "repetido");
  assert.equal(ordenarViajes(viajes, ["primero", "b", "c"]), viajes, "igual que estaba");
  assert.equal(ordenarViajes(viajes, null), viajes);
});

test("con las flechas sube o baja de uno en uno, sin dar la vuelta", () => {
  const viajes = crearViaje(crearViaje(leerViajes(undefined), "b", "B"), "c", "C");
  assert.deepEqual(ids(moverViajePaso(viajes, "b", -1)), ["b", "primero", "c"]);
  assert.deepEqual(ids(moverViajePaso(viajes, "b", 1)), ["primero", "c", "b"]);
  assert.equal(moverViajePaso(viajes, "primero", -1), viajes);
  assert.equal(moverViajePaso(viajes, "c", 1), viajes);
  assert.equal(moverViajePaso(viajes, "x", 1), viajes);
});

test("cambiar los gastos de uno no toca los otros", () => {
  const viajes = crearViaje(leerViajes(undefined, [gasto("a")]), "j", "Japón");
  const nuevo = cambiarViaje(viajes, "j", { gastos: [gasto("z")], presupuesto });
  assert.deepEqual(nuevo.lista[0].gastos.map((g) => g.id), ["a"]);
  assert.deepEqual(nuevo.lista[1].gastos.map((g) => g.id), ["z"]);
  assert.deepEqual(nuevo.lista[1].presupuesto, presupuesto);
});

test("el resumen cuenta los gastos y suma la divisa principal", () => {
  const viaje = { id: "a", nombre: "", gastos: [gasto("1", 10), gasto("2", 5.5), gasto("3", 3, "USD")], presupuesto: null };
  assert.deepEqual(resumenViaje(viaje), { n: 3, total: { to: "EUR", total: 15.5 } });
  assert.deepEqual(resumenViaje({ ...viaje, gastos: [] }), { n: 0, total: null });
});

test("el CSV se llama como el viaje, sin tildes ni espacios", () => {
  ponerIdioma("es");
  assert.equal(archivoGastos("Japón 2026"), "gastos-japon-2026");
  assert.equal(archivoGastos("  Nueva York / NYC! "), "gastos-nueva-york-nyc");
  assert.equal(archivoGastos(""), "gastos-viaje", "sin nombre, el de siempre");
  assert.equal(archivoGastos("¡¡!!"), "gastos-viaje");
  ponerIdioma("en");
  assert.equal(archivoGastos("Lisboa"), "expenses-lisboa");
  assert.equal(archivoGastos(""), "trip-expenses");
  ponerIdioma("es");
});

const enDia = (dia, h = 12) => new Date(`${dia}T${String(h).padStart(2, "0")}:00`).getTime();
const gc = (dia, valor, extra = {}) => ({ id: `${dia}-${valor}`, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "", cuando: enDia(dia), ...extra });

test("por semanas de lunes a domingo, con el nivel de cada día", () => {
  // Miércoles 25 nov a lunes 30 nov.
  const c = calendarioCalor([gc("2026-11-25", 100), gc("2026-11-26", 30), gc("2026-11-26", 20), gc("2026-11-30", 10)], {}, "2026-11-30");
  assert.equal(c.semanas.length, 2);
  assert.equal(c.semanas[0][0].dia, "2026-11-23", "empieza en lunes");
  assert.equal(c.semanas[1][6].dia, "2026-12-06", "acaba en domingo");
  const dia = (d) => c.semanas.flat().find((x) => x.dia === d);
  assert.equal(dia("2026-11-25").nivel, 4);
  assert.equal(dia("2026-11-26").total, 50);
  assert.equal(dia("2026-11-26").nivel, 2);
  assert.equal(dia("2026-11-30").nivel, 1, "lo poco también se ve");
  assert.equal(dia("2026-11-27").nivel, 0);
  assert.equal(dia("2026-11-23").fuera, true, "antes del primer gasto");
  assert.equal(dia("2026-11-30").hoy, true);
  assert.equal(c.dias, 3);
});

test("lo pagado aparte, las devoluciones y otra divisa no tiñen", () => {
  const c = calendarioCalor([gc("2026-11-25", 50), gc("2026-11-26", 900, { fijo: true }), gc("2026-11-27", -20, { cantidad: -3200 }), gc("2026-11-28", 9, { to: "USD" })], {}, "2026-11-28");
  const dias = c.semanas.flat().filter((d) => d.total > 0).map((d) => d.dia);
  assert.deepEqual(dias, ["2026-11-25"]);
});

test("con fecha de vuelta, llega hasta ella aunque sea en el futuro", () => {
  const c = calendarioCalor([gc("2026-11-28", 50)], { desde: "2026-11-27", hasta: "2026-12-09" }, "2026-11-30");
  const todos = c.semanas.flat();
  assert.equal(c.inicio, "2026-11-27");
  assert.equal(c.fin, "2026-12-09");
  assert.equal(todos.find((d) => d.dia === "2026-12-05").futuro, true);
  assert.equal(todos.find((d) => d.dia === "2026-12-05").fuera, false);
});

test("marca los días que pasan de lo que toca al día", () => {
  const c = calendarioCalor([gc("2026-11-28", 50), gc("2026-11-29", 120)], { porDia: 100 }, "2026-11-30");
  const todos = c.semanas.flat();
  assert.equal(todos.find((d) => d.dia === "2026-11-29").pasa, true);
  assert.equal(todos.find((d) => d.dia === "2026-11-28").pasa, false);
});

test("un viaje muy largo se queda en las últimas ocho semanas", () => {
  const c = calendarioCalor([gc("2026-05-01", 10), gc("2026-11-30", 10)], {}, "2026-11-30");
  assert.ok(c.semanas.length <= 9);
  assert.equal(c.inicio, "2026-10-06");
});

test("sin gastos no hay calendario", () => {
  assert.equal(calendarioCalor([], {}, "2026-11-30"), null);
});

test("la nota del día se pone, se cambia y vacía se quita", () => {
  let notas = ponerNotaDia({}, "2026-11-28", "  Playa en   Kamakura ");
  assert.deepEqual(notas, { "2026-11-28": "Playa en Kamakura" });
  notas = ponerNotaDia(notas, "2026-11-29", "Templos");
  notas = ponerNotaDia(notas, "2026-11-28", "");
  assert.deepEqual(notas, { "2026-11-29": "Templos" });
  assert.equal(ponerNotaDia(notas, "ayer", "x")["ayer"], undefined);
  assert.equal(ponerNotaDia({}, "2026-11-28", "x".repeat(100))["2026-11-28"].length, NOTA_DIA_MAX);
});

test("al leer, se tira lo que no es una fecha o no es texto", () => {
  assert.deepEqual(leerNotasDia({ "2026-11-28": "Bien", ayer: "No", "2026-11-29": 3, "2026-11-30": "  " }), { "2026-11-28": "Bien" });
  assert.deepEqual(leerNotasDia(null), {});
  assert.deepEqual(leerNotasDia(["a"]), {});
  const viajes = leerViajes({ activo: "v", lista: [{ id: "v", notasDia: { "2026-11-28": "Bien" } }, { id: "w" }] });
  assert.deepEqual(viajes.lista[0].notasDia, { "2026-11-28": "Bien" });
  assert.equal("notasDia" in viajes.lista[1], false, "los de antes siguen igual");
});

test("va con su día en el resumen y en la tarjeta", () => {
  const gastos = [gc("2026-11-29", 30), gc("2026-11-28", 80), gc("2026-11-27", 20)];
  const notasDia = { "2026-11-28": "Ryokan en Hakone" };
  const texto = resumenParaCompartir({ nombre: "Japón", gastos, presupuesto: null, personas: 1, notasDia }, "2026-11-30");
  assert.match(texto, /28 nov: 80,00 EUR · _Ryokan en Hakone_/);
  assert.equal(datosTarjeta({ nombre: "Japón", gastos, presupuesto: null, personas: 1, notasDia }, "2026-11-30").diaMas.nota, "Ryokan en Hakone");
});

const delDia = (id, dia, valor, extra = {}) => ({ id, from: "JPY", to: "EUR", cantidad: valor * 160, valor, concepto: "Cena", cuando: new Date(`${dia}T12:00`).getTime(), categoria: "comida", ...extra });

test("la carita del día va de bien a regular, a mal y vuelve a nada", () => {
  let animos = siguienteAnimo({}, "2026-11-28");
  assert.deepEqual(animos, { "2026-11-28": "bien" });
  animos = siguienteAnimo(animos, "2026-11-28");
  assert.equal(animos["2026-11-28"], "regular");
  animos = siguienteAnimo(siguienteAnimo(animos, "2026-11-28"), "2026-11-28");
  assert.deepEqual(animos, {});
  assert.deepEqual(siguienteAnimo({}, "ayer"), {});
});

test("lo guardado raro no entra, y los viajes de antes no traen caritas", () => {
  assert.deepEqual(leerAnimosDia({ "2026-11-28": "genial", nope: "bien", "2026-11-29": "mal" }), { "2026-11-29": "mal" });
  assert.deepEqual(leerAnimosDia(null), {});
  const viajes = leerViajes({ activo: "a", lista: [{ id: "a", nombre: "", gastos: [], presupuesto: null }] });
  assert.equal("animosDia" in viajes.lista[0], false);
  const con = leerViajes({ activo: "a", lista: [{ id: "a", nombre: "", gastos: [], presupuesto: null, animosDia: { "2026-11-28": "bien" } }] });
  assert.deepEqual(con.lista[0].animosDia, { "2026-11-28": "bien" });
});

test("lo que gastas al día según cómo lo pasaste, sin lo pagado aparte", () => {
  const gastos = [
    delDia("a", "2026-06-01", 40), delDia("b", "2026-06-01", 20), delDia("c", "2026-06-02", 30),
    delDia("d", "2026-06-03", 10), delDia("v", "2026-06-03", 900, { fijo: true }),
  ];
  const r = gastoSegunAnimo(gastos, { "2026-06-01": "bien", "2026-06-02": "bien", "2026-06-03": "mal", "2026-06-04": "mal" });
  assert.equal(r.to, "EUR");
  assert.deepEqual(r.grupos, [{ animo: "bien", dias: 2, media: 45 }, { animo: "mal", dias: 2, media: 5 }]);
});

test("con una sola carita no hay nada que comparar", () => {
  assert.equal(gastoSegunAnimo([delDia("a", "2026-06-01", 40)], { "2026-06-01": "bien" }), null);
  assert.equal(gastoSegunAnimo([], { "2026-06-01": "bien", "2026-06-02": "mal" }), null);
});

test("las caritas van en el resumen y en el diario", () => {
  const viaje = { nombre: "Japón", gastos: [delDia("a", "2026-06-01", 40), delDia("b", "2026-06-02", 10)], presupuesto: null, personas: 1, animosDia: { "2026-06-01": "bien", "2026-06-02": "mal" } };
  const texto = resumenParaCompartir(viaje, "2026-06-10").replace(/[  ]/g, " ");
  assert.ok(texto.includes("Según cómo fue el día: 😄 40,00 EUR · 😩 10,00 EUR al día"), texto);
  assert.ok(/😄 .*: 40,00 EUR/.test(texto));
  const d = diarioDelViaje({ id: "j", ...viaje });
  assert.deepEqual(d.dias.map((x) => x.animo), ["bien", "mal"]);
  assert.equal(d.segunAnimo.grupos.length, 2);
});

const porDias = (gastos) => gastosPorDia([...gastos].sort((a, b) => b.cuando - a.cuando));

test("las semanas cuentan desde el primer día del viaje, de la más nueva a la más vieja", () => {
  const gastos = [delDia("a", "2026-06-01", 10), delDia("b", "2026-06-07", 20), delDia("c", "2026-06-08", 5), delDia("d", "2026-06-16", 7), delDia("e", "2026-06-16", 3)];
  const semanas = semanasDelViaje(porDias(gastos));
  assert.deepEqual(semanas.map((s) => [s.numero, s.desde, s.hasta, s.n]), [[3, "2026-06-15", "2026-06-21", 2], [2, "2026-06-08", "2026-06-14", 1], [1, "2026-06-01", "2026-06-07", 2]]);
  assert.deepEqual(semanas[2].totales, [{ to: "EUR", total: 30 }]);
  assert.deepEqual(semanas[2].dias, ["2026-06-07", "2026-06-01"]);
  // El 1 de junio es la mitad del 7: las barritas van contra el día que más.
  assert.deepEqual(semanas[2].barras, [0.5, 0, 0, 0, 0, 0, 1]);
  assert.deepEqual(semanas[0].barras, [0, 1, 0, 0, 0, 0, 0]);
});

test("si el viaje empezó antes del primer gasto, la semana cuenta desde la salida", () => {
  const semanas = semanasDelViaje(porDias([delDia("a", "2026-06-03", 10), delDia("b", "2026-06-10", 20)]), "2026-05-30");
  assert.deepEqual(semanas.map((s) => [s.numero, s.desde]), [[2, "2026-06-06"], [1, "2026-05-30"]]);
});

test("en una semana no hay nada que plegar", () => {
  assert.equal(semanasDelViaje(porDias([delDia("a", "2026-06-01", 10), delDia("b", "2026-06-07", 20)])), null);
  assert.equal(semanasDelViaje(porDias([delDia("a", "2026-06-01", 10)])), null);
});

test("las semanas salen de la más nueva a la más vieja aunque los días vengan al revés", () => {
  const dias = gastosPorDia([delDia("a", "2026-06-01", 10), delDia("b", "2026-06-09", 20)]);
  assert.deepEqual(semanasDelViaje(dias).map((s) => s.numero), [2, 1]);
});

test("el viaje de al lado, sin dar la vuelta en las puntas", () => {
  const v = { activo: "b", lista: [{ id: "a" }, { id: "b" }, { id: "c" }] };
  assert.equal(viajeDeAlLado(v, 1), "c");
  assert.equal(viajeDeAlLado(v, -1), "a");
  assert.equal(viajeDeAlLado({ ...v, activo: "c" }, 1), null);
  assert.equal(viajeDeAlLado({ ...v, activo: "a" }, -1), null);
  assert.equal(viajeDeAlLado({ ...v, activo: "z" }, 1), null);
});

test("al soltar el nombre pasa si has tirado bastante o lo has lanzado", () => {
  assert.equal(pasoAlSoltar(-60), 1, "a la izquierda, el siguiente");
  assert.equal(pasoAlSoltar(60), -1);
  assert.equal(pasoAlSoltar(20), 0);
  assert.equal(pasoAlSoltar(-20, -0.9), 1, "corto pero lanzado");
  assert.equal(pasoAlSoltar(-20, 0.9), 0, "si vuelve atrás, se queda");
});
