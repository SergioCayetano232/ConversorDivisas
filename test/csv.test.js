const { test, afterEach } = require("node:test");
const assert = require("node:assert");
const { ponerIdioma } = require("../comun/textos.js");
const { celdaCsv, csvHistorial, csvGastos, csvViajes } = require("../logica.js");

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
