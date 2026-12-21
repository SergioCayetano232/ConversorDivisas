const { test } = require("node:test");
const assert = require("node:assert");
const {
  GASTOS_MAX, CONCEPTO_MAX, crearGasto, leerGastos, efectivoQueda, apuntarGasto, quitarGasto, cambiarConcepto, cambiarImporte, puedeCobrado, margenCobrado, cobradoDeVerdad,deshacerEdicion, fraseEdicion, cambiarDia, cambiarNota, partirPago, partirPorCategoria, juntarTrozo, apuntarPartido, valorarGasto, loQueValio, resumenParaCompartir, buscarGastos, etiquetasDe, etiquetasDelViaje, trozosEtiquetas, repetirGasto, devolverSuelto, devolverGasto, devolverTodos, sumarPorDivisa, gastosPorDia, mediaPorDia, nombreDia, comisionesPagadas, pagadoEnEfectivo, gastadoHoy,
} = require("../logica.js");

const hora = (dia, h = 12) => new Date(...dia.split("-").map((n, i) => (i === 1 ? n - 1 : Number(n))), h).getTime();
const gasto = (extra) => crearGasto({
  id: "a", from: "USD", to: "EUR", cantidad: 45, valor: 38.9, concepto: "Cena", cuando: hora("2026-10-02"), ...extra,
});

test("un gasto bueno se crea tal cual", () => {
  assert.deepEqual(gasto({ categoria: "comida" }), {
    id: "a", from: "USD", to: "EUR", cantidad: 45, valor: 38.9, concepto: "Cena", cuando: hora("2026-10-02"), categoria: "comida", pago: "tarjeta", comision: 0,
  });
});

test("sin categoría o con una que no existe, va a otros", () => {
  assert.equal(gasto().categoria, "otros");
  assert.equal(gasto({ categoria: "lujo" }).categoria, "otros");
});

test("el concepto se limpia y se corta", () => {
  assert.equal(gasto({ concepto: "  cena   en   el puerto " }).concepto, "cena en el puerto");
  assert.equal(gasto({ concepto: undefined }).concepto, "");
  assert.equal(gasto({ concepto: "x".repeat(100) }).concepto.length, CONCEPTO_MAX);
});

test("lo que no tiene sentido no se apunta", () => {
  assert.equal(gasto({ cantidad: 0 }), null);
  assert.equal(gasto({ cantidad: null }), null);
  assert.equal(gasto({ valor: NaN }), null);
  assert.equal(gasto({ from: "XXX" }), null);
  assert.equal(gasto({ to: "USD" }), null, "de una divisa a la misma no es un gasto en el extranjero");
  assert.equal(gasto({ id: undefined }), null);
});

test("sin nada guardado no hay gastos", () => {
  assert.deepEqual(leerGastos(undefined), []);
  assert.deepEqual(leerGastos("hola"), []);
});

test("de lo guardado solo me quedo con lo bueno", () => {
  const bueno = gasto();
  assert.deepEqual(leerGastos([bueno, { id: "b", from: "USD" }, null]), [bueno]);
});

test("a los gastos de antes de las categorías les saco una del concepto", () => {
  const { categoria, ...deAntes } = gasto({ categoria: "ocio" });
  assert.equal(leerGastos([deAntes])[0].categoria, "comida", "«Cena»");
  assert.equal(leerGastos([{ ...deAntes, concepto: "cosas" }])[0].categoria, "otros");
  assert.equal(leerGastos([{ ...deAntes, categoria: "ocio" }])[0].categoria, "ocio", "la que traiga se respeta");
});

test("lo último va arriba y no pasa del máximo", () => {
  let lista = [];
  for (let i = 0; i < GASTOS_MAX + 5; i++) lista = apuntarGasto(lista, gasto({ id: String(i) }));
  assert.equal(lista.length, GASTOS_MAX);
  assert.equal(lista[0].id, String(GASTOS_MAX + 4));
});

test("un gasto malo no cambia la lista", () => {
  const lista = [gasto()];
  assert.equal(apuntarGasto(lista, null), lista);
});

test("quitar uno deja los demás", () => {
  const lista = [gasto({ id: "a" }), gasto({ id: "b" })];
  assert.deepEqual(quitarGasto(lista, "a").map((g) => g.id), ["b"]);
});

test("deshacer lo devuelve a su sitio", () => {
  const lista = ["a", "b", "c"].map((id) => gasto({ id }));
  const ids = (l) => l.map((g) => g.id);
  assert.deepEqual(ids(devolverGasto(quitarGasto(lista, "b"), lista[1], 1)), ["a", "b", "c"]);
  assert.deepEqual(ids(devolverGasto(quitarGasto(lista, "a"), lista[0], 0)), ["a", "b", "c"]);
  assert.deepEqual(ids(devolverGasto(quitarGasto(lista, "c"), lista[2], 2)), ["a", "b", "c"]);
});

test("si la lista ha encogido mientras tanto, va al final", () => {
  const lista = [gasto({ id: "a" })];
  assert.deepEqual(devolverGasto(lista, gasto({ id: "z" }), 9).map((g) => g.id), ["a", "z"]);
  assert.deepEqual(devolverGasto(lista, gasto({ id: "z" }), NaN).map((g) => g.id), ["z", "a"]);
});

test("deshacer dos veces no lo duplica, y uno malo no entra", () => {
  const lista = [gasto({ id: "a" })];
  assert.equal(devolverGasto(lista, gasto({ id: "a" }), 0), lista);
  assert.equal(devolverGasto(lista, null, 0), lista);
});

test("deshacer el vaciar los devuelve todos, en su orden", () => {
  const vaciados = ["a", "b", "c"].map((id) => gasto({ id }));
  assert.deepEqual(devolverTodos([], vaciados).map((g) => g.id), ["a", "b", "c"]);
});

test("lo apuntado después de vaciar se queda arriba, sin repetir nada", () => {
  const vaciados = ["a", "b"].map((id) => gasto({ id }));
  const ahora = [gasto({ id: "nuevo" }), gasto({ id: "a" })];
  assert.deepEqual(devolverTodos(ahora, vaciados).map((g) => g.id), ["nuevo", "a", "b"]);
});

test("al devolverlos todos tampoco se pasa del máximo", () => {
  const vaciados = Array.from({ length: GASTOS_MAX }, (_, i) => gasto({ id: `g${i}` }));
  const vuelta = devolverTodos([gasto({ id: "nuevo" })], vaciados);
  assert.equal(vuelta.length, GASTOS_MAX);
  assert.equal(vuelta[0].id, "nuevo");
});

test("al devolverlo no se pasa del máximo", () => {
  const llena = Array.from({ length: GASTOS_MAX }, (_, i) => gasto({ id: `g${i}` }));
  const vuelta = devolverGasto(llena, gasto({ id: "z" }), 0);
  assert.equal(vuelta.length, GASTOS_MAX);
  assert.equal(vuelta[0].id, "z");
});

test("suma por divisa, la que más suma primero", () => {
  const lista = [
    gasto({ id: "1", valor: 10 }),
    gasto({ id: "2", from: "EUR", to: "USD", valor: 50 }),
    gasto({ id: "3", valor: 5.5 }),
  ];
  assert.deepEqual(sumarPorDivisa(lista), [{ to: "USD", total: 50 }, { to: "EUR", total: 15.5 }]);
  assert.deepEqual(sumarPorDivisa([]), []);
});

test("agrupa por día, de lo último a lo primero", () => {
  const lista = [
    gasto({ id: "3", cuando: hora("2026-10-02", 21), valor: 20 }),
    gasto({ id: "2", cuando: hora("2026-10-02", 9), valor: 5 }),
    gasto({ id: "1", cuando: hora("2026-09-30", 13), valor: 12 }),
  ];
  const dias = gastosPorDia(lista);
  assert.deepEqual(dias.map((d) => d.dia), ["2026-10-02", "2026-09-30"]);
  assert.deepEqual(dias[0].gastos.map((g) => g.id), ["3", "2"]);
  assert.deepEqual(dias[0].totales, [{ to: "EUR", total: 25 }]);
});

test("pasada la medianoche es otro día, aunque sea la misma noche", () => {
  const lista = [gasto({ id: "2", cuando: hora("2026-10-02", 0) + 60000 }), gasto({ id: "1", cuando: hora("2026-10-01", 23) })];
  assert.equal(gastosPorDia(lista).length, 2);
});

test("cambiar el concepto toca solo ese gasto, y lo limpia como al apuntarlo", () => {
  const lista = [gasto({ id: "2", concepto: "Cna", categoria: "comida" }), gasto({ id: "1", concepto: "Taxi" })];
  const nueva = cambiarConcepto(lista, "2", "  Cena   con   Ana  ");
  assert.equal(nueva[0].concepto, "Cena con Ana");
  assert.equal(nueva[1], lista[1]);
  assert.equal(cambiarConcepto(lista, "2", "x".repeat(60))[0].concepto.length, CONCEPTO_MAX);
});

test("si no cambia nada, o el gasto no está, la lista es la misma", () => {
  const lista = [gasto({ concepto: "Cena" })];
  assert.equal(cambiarConcepto(lista, "a", " Cena "), lista);
  assert.equal(cambiarConcepto(lista, "otro", "Taxi"), lista);
});

test("se puede dejar sin concepto", () => {
  assert.equal(cambiarConcepto([gasto()], "a", "   ")[0].concepto, "");
});

test("la categoría se adivina solo si estaba en otros", () => {
  assert.equal(cambiarConcepto([gasto({ concepto: "Tazi", categoria: "otros" })], "a", "Taxi")[0].categoria, "transporte");
  assert.equal(cambiarConcepto([gasto({ concepto: "Tazi", categoria: "otros" })], "a", "Cosas")[0].categoria, "otros");
  assert.equal(cambiarConcepto([gasto({ concepto: "Cena", categoria: "ocio" })], "a", "Taxi")[0].categoria, "ocio");
});

test("repetir un gasto lo apunta hoy con la tasa y la comisión de hoy", () => {
  const original = gasto({ concepto: "Metro", cantidad: 3, valor: 2.7, categoria: "transporte" });
  const otro = repetirGasto(original, { id: "b", cuando: hora("2026-10-04"), tasa: 0.95, comision: 2 });
  assert.deepEqual(otro, {
    id: "b", from: "USD", to: "EUR", cantidad: 3, valor: 2.91, concepto: "Metro", cuando: hora("2026-10-04"), categoria: "transporte", pago: "tarjeta", comision: 2,
  });
});

test("sin la tasa de hoy se repite con la que tuvo", () => {
  const original = gasto({ cantidad: 3, valor: 2.7 });
  assert.equal(repetirGasto(original, { id: "b", cuando: hora("2026-10-04") }).valor, 2.7);
  assert.equal(repetirGasto(original, { id: "b", cuando: hora("2026-10-04"), tasa: 0 }).valor, 2.7);
});

test("la media cuenta del primer día al último, también los que no gastaste", () => {
  const lista = [
    gasto({ id: "3", valor: 30, cuando: hora("2026-10-04") }),
    gasto({ id: "2", valor: 50, cuando: hora("2026-10-01", 20) }),
    gasto({ id: "1", valor: 40, cuando: hora("2026-10-01", 9) }),
  ];
  assert.deepEqual(mediaPorDia(lista), { media: 30, to: "EUR", dias: 4 });
});

test("con un solo día no hay media, y sin gastos tampoco", () => {
  assert.equal(mediaPorDia([gasto({ id: "2" }), gasto({ id: "1", cuando: hora("2026-10-02", 8) })]), null);
  assert.equal(mediaPorDia([]), null);
});

test("si cambiaste de divisa, la media es de la que más suma", () => {
  const lista = [
    gasto({ id: "2", from: "EUR", to: "USD", valor: 10, cuando: hora("2026-10-02") }),
    gasto({ id: "1", valor: 100, cuando: hora("2026-10-01") }),
  ];
  assert.deepEqual(mediaPorDia(lista), { media: 50, to: "EUR", dias: 2 });
});

test("hoy y ayer con nombre; lo de antes, con fecha", () => {
  assert.equal(nombreDia("2026-10-02", "2026-10-02"), "Hoy");
  assert.equal(nombreDia("2026-10-01", "2026-10-02"), "Ayer");
  assert.equal(nombreDia("2026-09-30", "2026-10-01"), "Ayer", "el día antes del 1 es el 30");
  assert.equal(nombreDia("2026-09-28", "2026-10-02"), "28 sept");
});

test("repetir en efectivo no lleva comisión aunque la tengas puesta", () => {
  const original = gasto({ pago: "efectivo", cantidad: 3, valor: 2.7 });
  assert.equal(repetirGasto(original, { id: "b", cuando: 2, tasa: 0.95, comision: 2 }).comision, 0);
});

test("lo que se ha llevado el banco sale de quitar la comisión al valor", () => {
  const lista = [
    gasto({ id: "1", valor: 102, comision: 2 }),
    gasto({ id: "2", valor: 51.5, comision: 3 }),
    gasto({ id: "3", valor: 20, comision: 0, pago: "efectivo" }),
  ];
  const c = comisionesPagadas(lista);
  assert.equal(c.to, "EUR");
  assert.ok(Math.abs(c.total - 3.5) < 1e-9, String(c.total));
});

test("solo cuenta la divisa que más suma, como el total", () => {
  const lista = [
    gasto({ id: "1", valor: 102, comision: 2 }),
    gasto({ id: "2", to: "GBP", valor: 10.5, comision: 5 }),
  ];
  assert.ok(Math.abs(comisionesPagadas(lista).total - 2) < 1e-9);
});

test("sin comisiones, o con gastos de antes que no la guardaban, no sale nada", () => {
  assert.equal(comisionesPagadas([]), null);
  assert.equal(comisionesPagadas([gasto({ comision: 0 })]), null);
  const antiguo = { id: "v", from: "USD", to: "EUR", cantidad: 10, valor: 9, concepto: "", cuando: 1 };
  const [leido] = leerGastos([antiguo]);
  assert.equal(leido.comision, 0);
  assert.equal(comisionesPagadas([leido]), null);
});

test("una comisión rara guardada a mano se queda en cero", () => {
  assert.equal(gasto({ comision: 50 }).comision, 0);
  assert.equal(gasto({ comision: "2" }).comision, 0);
  assert.equal(gasto({ comision: -1 }).comision, 0);
});

test("el valor se guarda al céntimo", () => {
  assert.equal(gasto({ valor: 90.5148 }).valor, 90.51);
  assert.equal(gasto({ valor: 0.005 }).valor, 0.01);
  assert.equal(gasto({ valor: null }), null, "sin valor no hay gasto");
});

test("lo pagado en efectivo suma solo esos, en la divisa del total", () => {
  const lista = [
    gasto({ id: "1", valor: 102, comision: 2 }),
    gasto({ id: "2", valor: 20, pago: "efectivo" }),
    gasto({ id: "3", valor: 7.5, pago: "efectivo" }),
    gasto({ id: "4", to: "GBP", valor: 15, pago: "efectivo" }),
  ];
  const e = pagadoEnEfectivo(lista);
  assert.equal(e.to, "EUR");
  assert.ok(Math.abs(e.total - 27.5) < 1e-9, String(e.total));
});

test("sin nada en efectivo, o con gastos de antes sin pago, no sale", () => {
  assert.equal(pagadoEnEfectivo([]), null);
  assert.equal(pagadoEnEfectivo([gasto({ comision: 2 })]), null);
  const [antiguo] = leerGastos([{ id: "v", from: "USD", to: "EUR", cantidad: 10, valor: 9, concepto: "", cuando: 1 }]);
  assert.equal(pagadoEnEfectivo([antiguo]), null);
});

test("lo de hoy suma solo los de ese día, en la divisa del total", () => {
  const lista = [
    gasto({ id: "1", valor: 30, cuando: hora("2026-10-04", 9) }),
    gasto({ id: "2", valor: 12.5, cuando: hora("2026-10-04", 22) }),
    gasto({ id: "3", valor: 80, cuando: hora("2026-10-03") }),
    gasto({ id: "4", to: "GBP", valor: 5, cuando: hora("2026-10-04") }),
  ];
  assert.deepEqual(gastadoHoy(lista, "2026-10-04"), { total: 42.5, to: "EUR" });
  assert.equal(gastadoHoy(lista, "2026-10-05"), null);
  assert.equal(gastadoHoy([], "2026-10-04"), null);
});

test("corregir el importe escala el valor con la tasa que tuvo, no la de hoy", () => {
  const cena = { ...gasto({ id: "c", from: "JPY", cantidad: 4500, valor: 27.6, comision: 2 }), nota: "pedir factura" };
  const [nueva] = cambiarImporte([cena], "c", 450);
  assert.equal(nueva.cantidad, 450);
  assert.equal(nueva.valor, 2.76);
  assert.equal(nueva.comision, 2);
  assert.equal(nueva.nota, "pedir factura", "lo demás se queda");
  assert.equal(nueva.cuando, cena.cuando);
});

test("una devolución sigue en negativo aunque escribas el importe en positivo", () => {
  const vuelta = gasto({ id: "d", cantidad: -100, valor: -90 });
  const [nueva] = cambiarImporte([vuelta], "d", 50);
  assert.equal(nueva.cantidad, -50);
  assert.equal(nueva.valor, -45);
});

test("lo que se cobró de más sobre el BCE se escala con él", () => {
  const banco = { ...gasto({ id: "b", cantidad: 200, valor: 184 }), alBce: 180 };
  const [nueva] = cambiarImporte([banco], "b", 100);
  assert.equal(nueva.valor, 92);
  assert.equal(nueva.alBce, 90);
});

test("sin cambio, a cero o sin número, la lista se queda igual", () => {
  const lista = [gasto({ id: "x", cantidad: 10, valor: 9 })];
  assert.equal(cambiarImporte(lista, "x", 10), lista);
  assert.equal(cambiarImporte(lista, "x", 0), lista);
  assert.equal(cambiarImporte(lista, "x", NaN), lista);
  assert.equal(cambiarImporte(lista, "otro", 20), lista);
});

test("partir una cena de 4.500 yenes: 2.000 en efectivo y el resto con tarjeta", () => {
  const cena = { ...gasto({ id: "c", from: "JPY", cantidad: 4500, valor: 27.54, comision: 2, nota: "con Ana" }) };
  const [tarjeta, efectivo] = partirPago(cena, 2000, { id: "c2", comision: 2 });
  assert.equal(tarjeta.id, "c", "el de tarjeta se queda con el id y la foto");
  assert.equal(tarjeta.cantidad, 2500);
  assert.equal(tarjeta.pago, "tarjeta");
  assert.equal(tarjeta.valor, 15.3);
  assert.equal(tarjeta.nota, "con Ana");
  assert.equal(efectivo.id, "c2");
  assert.equal(efectivo.cantidad, 2000);
  assert.equal(efectivo.pago, "efectivo");
  assert.equal(efectivo.comision, 0, "en efectivo no hay comisión del banco");
  assert.equal(efectivo.valor, 12, "27,54 sin el 2 % son 27, y 2.000 de 4.500 son 12");
  assert.equal(efectivo.nota, undefined);
  assert.equal(tarjeta.mixto, "c");
  assert.equal(efectivo.mixto, "c");
  assert.equal(efectivo.cuando, cena.cuando);
});

test("si era en efectivo, la parte de tarjeta lleva la comisión que le digas", () => {
  const taxi = gasto({ id: "t", from: "JPY", cantidad: 3000, valor: 18, pago: "efectivo", comision: 0 });
  const [tarjeta, efectivo] = partirPago(taxi, 1000, { id: "t2", comision: 3 });
  assert.equal(efectivo.valor, 6);
  assert.equal(tarjeta.valor, 12.36);
  assert.equal(tarjeta.comision, 3);
});

test("la cartera solo descuenta la parte en efectivo", () => {
  const cena = gasto({ id: "c", from: "JPY", cantidad: 4500, valor: 27 });
  const lista = apuntarPartido([gasto({ id: "x" }), cena], partirPago(cena, 2000, { id: "c2" }));
  assert.deepEqual(lista.map((g) => g.id), ["x", "c", "c2"]);
  const [cuenta] = efectivoQueda([{ id: "r", divisa: "JPY", cantidad: 10000, cuando: 1 }], lista);
  assert.equal(cuenta.queda, 8000);
});

test("no se parte con todo o nada en efectivo, ni una devolución, ni dos veces", () => {
  const cena = gasto({ id: "c", cantidad: 100, valor: 90 });
  assert.equal(partirPago(cena, 0, { id: "n" }), null);
  assert.equal(partirPago(cena, 100, { id: "n" }), null);
  assert.equal(partirPago(gasto({ id: "d", cantidad: -10, valor: -9 }), 5, { id: "n" }), null);
  const [yaPartido] = partirPago(cena, 40, { id: "n" });
  assert.equal(partirPago(yaPartido, 10, { id: "m" }), null);
});

test("la marca de mixto se guarda y se lee", () => {
  const [a] = leerGastos([{ ...gasto({ id: "a" }), mixto: "a" }]);
  assert.equal(a.mixto, "a");
  const [b] = leerGastos([{ ...gasto({ id: "b" }), mixto: 3 }]);
  assert.equal(b.mixto, undefined);
});

test("valorar un gasto: 👍, 👎, y pulsando otra vez el mismo se quita", () => {
  const lista = [gasto({ id: "r" })];
  const si = valorarGasto(lista, "r", "si");
  assert.equal(si[0].vale, "si");
  assert.equal(valorarGasto(si, "r", "no")[0].vale, "no");
  assert.equal("vale" in valorarGasto(si, "r", "si")[0], false);
  assert.equal(valorarGasto(lista, "r", "quizá"), lista);
  assert.equal(valorarGasto(lista, "otro", "si"), lista);
});

test("se guarda y se lee; lo raro se tira", () => {
  const [a, b] = leerGastos([{ ...gasto({ id: "a" }), vale: "si" }, { ...gasto({ id: "b" }), vale: "mucho" }]);
  assert.equal(a.vale, "si");
  assert.equal(b.vale, undefined);
});

test("lo que mereció la pena, de lo más caro a lo menos, y lo que sobró", () => {
  const lista = [
    { ...gasto({ id: "1", concepto: "Ryokan", valor: 120 }), vale: "si" },
    { ...gasto({ id: "2", concepto: "Sushi", valor: 45 }), vale: "si" },
    { ...gasto({ id: "3", concepto: "Museo", valor: 15 }), vale: "no" },
    { ...gasto({ id: "4", concepto: "Taxi", valor: 30 }), vale: "no" },
    gasto({ id: "5", concepto: "Café", valor: 4 }),
  ];
  const v = loQueValio(lista);
  assert.deepEqual(v.buenos.map((g) => g.concepto), ["Ryokan", "Sushi"]);
  assert.equal(v.malos, 2);
  assert.equal(v.sobro, 45);
  assert.equal(loQueValio([gasto({ id: "x" })]), null);
  const texto = resumenParaCompartir({ nombre: "Japón", gastos: lista, presupuesto: null, personas: 1 }, "2026-10-04");
  assert.match(texto, /👍 Lo que mereció la pena: Ryokan, Sushi/);
  assert.match(texto, /👎 Lo que no: 45,00 EUR en 2 cosas/);
});

test("las etiquetas se sacan del texto, sin tildes ni mayúsculas para juntarlas", () => {
  assert.deepEqual(etiquetasDe("Cena #cumpleAna con #Málaga y #malaga"), [
    { clave: "cumpleana", nombre: "cumpleAna" }, { clave: "malaga", nombre: "Málaga" },
  ]);
  assert.deepEqual(etiquetasDe("Precio 20 # nada"), []);
  assert.deepEqual(etiquetasDe(undefined), []);
});

test("cada etiqueta con cuántos gastos y cuánto suman", () => {
  const lista = [
    gasto({ id: "1", concepto: "Cena #cumpleAna", valor: 80, cuando: 1 }),
    gasto({ id: "2", concepto: "Tarta", nota: "para #CumpleAna", valor: 25, cuando: 2 }),
    gasto({ id: "3", concepto: "Taxi #boda", valor: 15, cuando: 3 }),
    gasto({ id: "4", concepto: "Café", valor: 3, cuando: 4 }),
  ];
  assert.deepEqual(etiquetasDelViaje(lista).map((e) => [e.nombre, e.n, e.total]), [["cumpleAna", 2, 105], ["boda", 1, 15]]);
  const texto = resumenParaCompartir({ nombre: "Japón", gastos: lista, presupuesto: null, personas: 1 }, "2026-10-04");
  assert.match(texto, /🏷️ #cumpleAna: 105,00 EUR en 2 gastos/);
  assert.match(texto, /🏷️ #boda: 15,00 EUR/);
});

test("buscar #cumple trae esa etiqueta entera, no las que empiezan igual", () => {
  const lista = [
    gasto({ id: "1", concepto: "Cena #cumple" }),
    gasto({ id: "2", concepto: "Tarta #cumpleAna" }),
    gasto({ id: "3", concepto: "Cumpleaños" }),
  ];
  assert.deepEqual(buscarGastos(lista, "#cumple").map((g) => g.id), ["1"]);
  assert.deepEqual(buscarGastos(lista, "#CUMPLEANA").map((g) => g.id), ["2"]);
  assert.deepEqual(buscarGastos(lista, "cumple").map((g) => g.id), ["1", "2", "3"], "sin # busca como siempre");
});

test("el concepto en trozos, con las etiquetas aparte", () => {
  assert.deepEqual(trozosEtiquetas("Cena #cumpleAna ya"), [
    { texto: "Cena ", etiqueta: false }, { texto: "#cumpleAna", etiqueta: true }, { texto: " ya", etiqueta: false },
  ]);
  assert.deepEqual(trozosEtiquetas("Cena"), [{ texto: "Cena", etiqueta: false }]);
});

test("deshacer la edición deja el gasto como estaba", () => {
  const cena = gasto({ id: "c", cantidad: 4500, from: "JPY", valor: 27.6 });
  const taxi = gasto({ id: "t", concepto: "Taxi", cuando: hora("2026-10-01") });
  const antes = [cena, taxi];
  const editado = cambiarConcepto(cambiarImporte(antes, "c", 450), "c", "Comida");
  const vuelto = deshacerEdicion(editado, cena);
  assert.deepEqual(vuelto, antes);
  assert.equal(vuelto[1], taxi, "los demás ni se tocan");
});

test("deshacer un cambio de día lo devuelve a su sitio en la lista", () => {
  const hoy = gasto({ id: "h", cuando: hora("2026-10-03") });
  const ayer = gasto({ id: "y", cuando: hora("2026-10-02") });
  const otro = gasto({ id: "o", cuando: hora("2026-10-01") });
  const movido = cambiarDia([hoy, ayer, otro], "h", "2026-09-30", "2026-10-03");
  assert.deepEqual(movido.map((g) => g.id), ["y", "o", "h"]);
  assert.deepEqual(deshacerEdicion(movido, hoy).map((g) => g.id), ["h", "y", "o"]);
});

test("si ya no está o no cambió nada, la lista se queda igual", () => {
  const cena = gasto({ id: "c" });
  const lista = [cena];
  assert.equal(deshacerEdicion(lista, cena), lista);
  assert.equal(deshacerEdicion(lista, gasto({ id: "borrado" })), lista);
  assert.equal(deshacerEdicion(lista, undefined), lista);
});

test("el aviso dice lo que más se nota", () => {
  const cena = gasto({ id: "c", cantidad: 4500, from: "JPY" });
  assert.equal(fraseEdicion(cena, cambiarImporte([cena], "c", 450)[0]), "Cena: 4.500,00 → 450,00 JPY");
  assert.equal(fraseEdicion(cena, cambiarConcepto([cena], "c", "Ramen")[0]), "«Cena» ahora es «Ramen»");
  const otroDia = cambiarDia([cena], "c", "2026-10-01", "2026-10-03")[0];
  assert.match(fraseEdicion(cena, otroDia), /^Cena pasa al 1 oct/);
  assert.equal(fraseEdicion(cena, cambiarNota([cena], "c", "pedir factura")[0]), "Cambiado: Cena");
  assert.equal(fraseEdicion(gasto({ concepto: "" }), gasto({ concepto: "" , nota: "x" })), "Cambiado: Gasto", "sin concepto, como en la lista");
});

// 4.500 JPY a 0,006 con un 2 %: al BCE eran 27,00 y apuntado, 27,54.
const conTarjeta = () => gasto({ id: "c", from: "JPY", cantidad: 4500, valor: 27.54, comision: 2, pago: "tarjeta" });

test("lo que te cargó el banco pasa a ser el valor y su comisión, la real", () => {
  const [g] = cobradoDeVerdad([conTarjeta()], "c", 27.81);
  assert.equal(g.valor, 27.81);
  assert.equal(g.comision, 3, "27,81 sobre 27,00 es un 3 %");
  assert.equal(g.alBce, 27);
  assert.equal(g.cobrado, true);
  assert.equal(g.cantidad, 4500, "lo de allí no se toca");
});

test("corregirlo otra vez compara con el BCE, no con lo de la primera vez", () => {
  const una = cobradoDeVerdad([conTarjeta()], "c", 27.81);
  const [dos] = cobradoDeVerdad(una, "c", 27.27);
  assert.equal(dos.comision, 1);
  assert.equal(dos.alBce, 27);
});

test("si el banco te dio mejor que el BCE, sin comisión", () => {
  const [g] = cobradoDeVerdad([conTarjeta()], "c", 26.8);
  assert.equal(g.comision, 0);
  assert.equal(g.valor, 26.8);
});

test("una errata, en efectivo o una devolución no se tocan", () => {
  const lista = [conTarjeta()];
  assert.equal(cobradoDeVerdad(lista, "c", 278.1), lista, "un cero de más");
  assert.equal(cobradoDeVerdad(lista, "c", 20), lista, "un 26 % por debajo");
  assert.equal(cobradoDeVerdad(lista, "c", 0), lista);
  assert.equal(cobradoDeVerdad(lista, "nada", 27.8), lista);
  const efectivo = [gasto({ id: "e", pago: "efectivo", comision: 0 })];
  assert.equal(cobradoDeVerdad(efectivo, "e", 40), efectivo);
  assert.equal(puedeCobrado(efectivo[0]), false);
  assert.equal(puedeCobrado({ ...conTarjeta(), cantidad: -4500 }), false);
  assert.equal(margenCobrado(conTarjeta(), 27.81).toFixed(4), "0.0300");
  assert.equal(margenCobrado(conTarjeta(), 278), null);
});

test("al cambiarle el importe deja de ser lo cobrado; y se guarda y se lee", () => {
  const cobrado = cobradoDeVerdad([conTarjeta()], "c", 27.81);
  const [cambiado] = cambiarImporte(cobrado, "c", 450);
  assert.equal(cambiado.cobrado, undefined);
  assert.equal(leerGastos(JSON.parse(JSON.stringify(cobrado)))[0].cobrado, true);
  assert.equal(leerGastos([{ ...conTarjeta(), cobrado: "sí" }])[0].cobrado, undefined);
});

test("lo suelto vuelve a su sitio al deshacer", () => {
  const lista = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const sin = (id) => lista.filter((c) => c.id !== id);
  const ids = (l) => l.map((c) => c.id);
  assert.deepEqual(ids(devolverSuelto(sin("a"), lista[0], 0)), ["a", "b", "c"]);
  assert.deepEqual(ids(devolverSuelto(sin("b"), lista[1], 1)), ["a", "b", "c"]);
  assert.deepEqual(ids(devolverSuelto([], lista[2], 2)), ["c"]);
});

test("si ya no cabe o le han quitado el sitio, la lista se queda igual", () => {
  const lista = [{ id: "a", desde: "2026-12-10" }, { id: "b", desde: "2026-12-12" }];
  assert.equal(devolverSuelto(lista, { id: "a" }, 0), lista, "ya estaba");
  assert.equal(devolverSuelto(lista, { id: "c" }, 0, { max: 2 }), lista, "llena");
  const nuevo = { id: "c", desde: "2026-12-12" };
  assert.equal(devolverSuelto(lista, nuevo, 0, { choca: (t) => t.desde === nuevo.desde }), lista, "otro tramo ese día");
});

test("un tique del súper: 30 de comida y 12 de compras, y todo cuadra", () => {
  const super_ = gasto({ id: "s", from: "JPY", cantidad: 4200, valor: 25.99, categoria: "comida", comision: 2, nota: "el de la estación" });
  const [comida, compras] = partirPorCategoria(super_, 1200, { id: "s2", categoria: "compras" });
  assert.deepEqual([comida.id, comida.cantidad, comida.categoria], ["s", 3000, "comida"]);
  assert.deepEqual([compras.id, compras.cantidad, compras.categoria], ["s2", 1200, "compras"]);
  assert.equal(Math.round((comida.valor + compras.valor) * 100), 2599);
  assert.equal(compras.comision, 2);
  assert.equal(comida.nota, "el de la estación");
  assert.equal(compras.nota, undefined);
  assert.deepEqual([comida.trozo, compras.trozo], ["s", "s"]);
  assert.deepEqual(leerGastos([comida, compras]).map((g) => g.trozo), ["s", "s"], "se guarda");
});

test("un trozo se puede volver a partir, y juntarlo lo deja como estaba", () => {
  const todo = gasto({ id: "s", cantidad: 50, valor: 45, categoria: "comida" });
  const partes = partirPorCategoria(todo, 20, { id: "s2", categoria: "compras" });
  const [, ocio] = partirPorCategoria(partes[0], 10, { id: "s3", categoria: "ocio" });
  assert.equal(ocio.trozo, "s");
  const lista = apuntarPartido([gasto({ id: "x" }), todo], partes);
  assert.deepEqual(lista.map((g) => g.id), ["x", "s", "s2"]);
  assert.deepEqual(juntarTrozo(lista, todo, "s2")[1], todo);
});

test("si lo pagaron entre dos, lo de cada uno se parte igual", () => {
  const cena = { ...gasto({ id: "c", cantidad: 100, valor: 90, categoria: "comida" }), pusieron: { 0: 33.33, 1: 66.67 } };
  const partes = partirPorCategoria(cena, 33, { id: "c2", categoria: "ocio" });
  for (const i of [0, 1]) assert.equal(Math.round((partes[0].pusieron[i] + partes[1].pusieron[i]) * 100), Math.round(cena.pusieron[i] * 100));
  for (const p of partes) assert.equal(Math.round((p.pusieron[0] + p.pusieron[1]) * 100), Math.round(p.cantidad * 100));
});

test("por categorías no se parte ni todo, ni nada, ni a la misma categoría", () => {
  const g = gasto({ id: "c", cantidad: 100, valor: 90, categoria: "comida" });
  assert.equal(partirPorCategoria(g, 0, { id: "n", categoria: "ocio" }), null);
  assert.equal(partirPorCategoria(g, 100, { id: "n", categoria: "ocio" }), null);
  assert.equal(partirPorCategoria(g, 20, { id: "n", categoria: "comida" }), null);
  assert.equal(partirPorCategoria(g, 20, { id: "n", categoria: "nada" }), null);
  assert.equal(partirPorCategoria({ ...g, mixto: "c" }, 20, { id: "n", categoria: "ocio" }), null);
  assert.equal(partirPorCategoria(gasto({ id: "d", cantidad: 100, valor: 0.01 }), 1, { id: "n", categoria: "ocio" }), null);
});
