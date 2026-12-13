const { test, afterEach } = require("node:test");
const assert = require("node:assert");
const { ponerIdioma } = require("../comun/textos.js");
const { celdaCsv, csvHistorial, csvGastos, csvViajes, tablaGastos, csvGrafico } = require("../logica.js");

afterEach(() => ponerIdioma("es"));

const hora = (dia, h, m = 0) => {
  const [a, mes, d] = dia.split("-").map(Number);
  return new Date(a, mes - 1, d, h, m).getTime();
};

const historial = [
  { from: "USD", to: "EUR", cantidad: 1250.5, resultado: 1106.82, cuando: hora("2026-10-02", 9, 5) },
];

const gastos = [
  { id: "b", from: "USD", to: "EUR", cantidad: 12, valor: 10.62, concepto: "Taxi", cuando: hora("2026-10-02", 21, 30) },
  { id: "a", from: "USD", to: "EUR", cantidad: 45, valor: 39.83, concepto: "Cena; con vino", categoria: "comida", cuando: hora("2026-10-01", 14) },
];

test("en español, punto y coma y la coma decimal, sin miles", () => {
  assert.equal(
    csvHistorial(historial),
    "Fecha;Hora;Cantidad;Divisa;Resultado;En\r\n2026-10-02;09:05;1250,50;USD;1106,82;EUR",
  );
});

test("en inglés, coma y punto decimal", () => {
  ponerIdioma("en");
  assert.equal(
    csvHistorial(historial),
    "Date,Time,Amount,Currency,Result,In\r\n2026-10-02,09:05,1250.50,USD,1106.82,EUR",
  );
});

test("los gastos van del primero al último, con el concepto", () => {
  const lineas = csvGastos(gastos).split("\r\n");
  assert.equal(lineas[0], "Fecha;Hora;Concepto;Categoría;Cantidad;Divisa;Importe;En;Pago;Comisión");
  assert.equal(lineas[1], '2026-10-01;14:00;"Cena; con vino";Comida;45,00;USD;39,83;EUR;Tarjeta;0,00', "el ; del concepto va entre comillas");
  assert.equal(lineas[2], "2026-10-02;21:30;Taxi;Otros;12,00;USD;10,62;EUR;Tarjeta;0,00", "sin categoría, otros");
});

test("sin nada, solo la cabecera", () => {
  assert.equal(csvGastos([]), "Fecha;Hora;Concepto;Categoría;Cantidad;Divisa;Importe;En;Pago;Comisión");
});

test("las comillas se doblan", () => {
  assert.equal(celdaCsv('El "Rincón"'), '"El ""Rincón"""');
});

test("lo que Excel tomaría por una fórmula se queda en texto", () => {
  assert.equal(celdaCsv("=SUMA(A1)"), "'=SUMA(A1)");
  assert.equal(celdaCsv("+34 600"), "'+34 600");
  assert.equal(celdaCsv("@hola"), "'@hola");
});

test("la coma solo obliga a comillas cuando es el separador", () => {
  assert.equal(celdaCsv("pan, leche"), "pan, leche");
  ponerIdioma("en");
  assert.equal(celdaCsv("pan, leche"), '"pan, leche"');
});

test("la comisión va en su columna, en la divisa del importe", () => {
  const conTarjeta = [{ ...gastos[0], valor: 102, comision: 2 }];
  assert.equal(csvGastos(conTarjeta).split("\r\n")[1], "2026-10-02;21:30;Taxi;Otros;12,00;USD;102,00;EUR;Tarjeta;2,00");
  ponerIdioma("en");
  assert.match(csvGastos(conTarjeta), /^Date,Time,What for,Category,Amount,Currency,Cost,In,Paid with,Fee\r\n.*,2\.00$/);
});

test("todos los viajes en uno, con el viaje delante y cada uno en orden", () => {
  const lisboa = [{ id: "c", from: "EUR", to: "EUR", cantidad: 8, valor: 8, concepto: "Pastéis", categoria: "comida", cuando: hora("2026-09-10", 11) }];
  const lineas = csvViajes([{ nombre: "Nueva York", gastos }, { nombre: "", gastos: lisboa }, { nombre: "Vacío", gastos: [] }]).split("\r\n");
  assert.equal(lineas[0], "Viaje;Fecha;Hora;Concepto;Categoría;Cantidad;Divisa;Importe;En;Pago;Comisión");
  assert.equal(lineas.length, 4, "un viaje sin gastos no deja filas");
  assert.match(lineas[1], /^Nueva York;2026-10-01;14:00;"Cena; con vino";/);
  assert.match(lineas[2], /^Nueva York;2026-10-02;21:30;Taxi;/);
  assert.match(lineas[3], /^Mi viaje;2026-09-10;11:00;Pastéis;/, "sin nombre, el de siempre");
});

test("en inglés, la cabecera también", () => {
  ponerIdioma("en");
  assert.match(csvViajes([]), /^Trip,Date,Time,/);
});

test("la tabla para pegar va con tabuladores y lo mismo que el CSV", () => {
  const tabla = tablaGastos(gastos);
  const lineas = tabla.texto.split("\n");
  assert.equal(lineas[0], "Fecha\tHora\tConcepto\tCategoría\tCantidad\tDivisa\tImporte\tEn\tPago\tComisión");
  assert.equal(lineas[1], "2026-10-01\t14:00\tCena; con vino\tComida\t45,00\tUSD\t39,83\tEUR\tTarjeta\t0,00", "sin comillas: el ; ya no separa");
  assert.equal(lineas.length, 3);
  assert.equal(tabla.n, 2);
});

test("en HTML, con la cabecera y las cifras a la derecha", () => {
  const { html } = tablaGastos(gastos);
  assert.match(html, /^<table><thead><tr><th>Fecha<\/th>/);
  assert.match(html, /<td style="text-align:right">45,00<\/td>/);
  assert.equal((html.match(/<tr>/g) ?? []).length, 3);
});

test("un concepto raro no rompe la tabla ni se cuela como fórmula", () => {
  const raro = [{ ...gastos[0], concepto: "Cena\tcon <b>vino</b>\n2" }, { ...gastos[1], concepto: "=1+1" }];
  const { texto, html } = tablaGastos(raro);
  assert.equal(texto.split("\n").length, 3, "el salto no parte la fila");
  assert.ok(texto.includes("Cena con <b>vino</b> 2"));
  assert.ok(texto.includes("\t'=1+1\t"));
  assert.ok(html.includes("Cena con &lt;b&gt;vino&lt;/b&gt; 2"));
});

test("en inglés, punto decimal; y sin gastos no hay tabla", () => {
  ponerIdioma("en");
  assert.ok(tablaGastos(gastos).texto.includes("\t45.00\tUSD\t39.83\t"));
  assert.equal(tablaGastos([]), null);
});

const dias = [{ fecha: "2026-12-09", valor: 1.0855 }, { fecha: "2026-12-10", valor: 1.09 }, { fecha: "2026-12-11", valor: 1.082 }];

test("el gráfico, un día por fila y con la tasa entera", () => {
  assert.equal(csvGrafico(dias, { from: "EUR", to: "USD" }), "Fecha;EUR/USD\r\n2026-12-09;1,0855\r\n2026-12-10;1,09\r\n2026-12-11;1,082");
  assert.ok(csvGrafico([{ fecha: "2026-12-09", valor: 0.0000005 }, dias[1]], { from: "IDR", to: "EUR" }).includes("2026-12-09;0,0000005"));
});

test("con lo que tengas encima, por fecha, y vacío donde falta", () => {
  ponerIdioma("en");
  const otra = { code: "GBP", puntos: [{ fecha: "2026-12-11", valor: 0.87 }, { fecha: "2026-12-09", valor: 0.86 }] };
  assert.equal(
    csvGrafico(dias, { from: "EUR", to: "USD", otra, pasada: [1.05, null, 1.06] }),
    "Date,EUR/USD,EUR/GBP,EUR/USD a year ago\r\n2026-12-09,1.0855,0.86,1.05\r\n2026-12-10,1.09,,\r\n2026-12-11,1.082,0.87,1.06",
  );
});

test("sin serie no hay nada que bajar", () => {
  assert.equal(csvGrafico([], { from: "EUR", to: "USD" }), "");
});
