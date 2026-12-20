const { test } = require("node:test");
const assert = require("node:assert");
const { leerLibreta, lineasLibreta, wifiDeLibreta, abrirDeLibreta, textoQRWifi, leerViajes, LIBRETA_MAX, LIBRETA_LINEAS } = require("../logica.js");

test("se limpia: sin líneas vacías ni espacios de más", () => {
  assert.equal(leerLibreta("  Hotel:   Calle Mayor 3 \r\n\r\n\n Wifi: abc  "), "Hotel: Calle Mayor 3\nWifi: abc");
  assert.equal(leerLibreta(null), "");
  assert.equal(leerLibreta(42), "");
});

test("tiene un tope de largo y de líneas", () => {
  assert.equal(leerLibreta("x".repeat(LIBRETA_MAX + 50)).length, LIBRETA_MAX);
  assert.equal(leerLibreta(Array.from({ length: 40 }, (_, i) => `l${i}`).join("\n")).split("\n").length, LIBRETA_LINEAS);
});

test("de 'Wifi: abc123' se copia solo la clave", () => {
  assert.deepEqual(lineasLibreta("Wifi: abc123\nCalle Mayor 3, Kioto"), [
    { linea: "Wifi: abc123", etiqueta: "Wifi", valor: "abc123" },
    { linea: "Calle Mayor 3, Kioto", etiqueta: "", valor: "Calle Mayor 3, Kioto" },
  ]);
});

test("un enlace o una hora no se parten", () => {
  assert.equal(lineasLibreta("https://maps.app.goo.gl/abc")[0].etiqueta, "");
  assert.equal(lineasLibreta("10:30 check-in")[0].etiqueta, "");
  assert.equal(lineasLibreta("Check-in: 15:00")[0].valor, "15:00");
});

test("va con el viaje, y los de antes no la traen", () => {
  const { lista } = leerViajes({ activo: "a", lista: [{ id: "a", gastos: [], libreta: "Reserva: XK2J" }, { id: "b", gastos: [] }] });
  assert.equal(lista[0].libreta, "Reserva: XK2J");
  assert.equal("libreta" in lista[1], false);
});

test("del wifi con red y clave sale el QR", () => {
  const [l] = lineasLibreta("Wifi: Sakura_Guest / sakura2026");
  assert.deepEqual(wifiDeLibreta(l), { red: "Sakura_Guest", clave: "sakura2026" });
  assert.equal(textoQRWifi(wifiDeLibreta(l)), "WIFI:T:WPA;S:Sakura_Guest;P:sakura2026;;");
  assert.deepEqual(wifiDeLibreta(lineasLibreta("Wi-Fi hotel: Red 5G / abc/def:123")[0]), { red: "Red 5G", clave: "abc/def:123" });
});

test("los signos del formato van escapados, y sin clave es una red abierta", () => {
  assert.equal(textoQRWifi({ red: "Bar;Luis", clave: 'a:b,c\\d"e' }), 'WIFI:T:WPA;S:Bar\\;Luis;P:a\\:b\\,c\\\\d\\"e;;');
  assert.deepEqual(wifiDeLibreta(lineasLibreta("Wifi: Aeropuerto /")[0]), { red: "Aeropuerto", clave: "" });
  assert.equal(textoQRWifi({ red: "Aeropuerto", clave: "" }), "WIFI:T:nopass;S:Aeropuerto;;");
});

test("sin red, con una clave imposible o si no es el wifi, no hay QR", () => {
  for (const linea of ["Wifi: sakura2026", "Wifi: Casa / corta", "Hotel: Calle 3 / piso segundo", "Casa / sakura2026"]) {
    assert.equal(wifiDeLibreta(lineasLibreta(linea)[0]), null, linea);
  }
});

const abre = (linea) => abrirDeLibreta(lineasLibreta(linea)[0]);

test("los enlaces se abren, con o sin https", () => {
  assert.deepEqual(abre("https://maps.app.goo.gl/abc"), { tipo: "web", url: "https://maps.app.goo.gl/abc" });
  assert.equal(abre("Reserva: mira https://booking.com/x?id=1&b=2.").url, "https://booking.com/x?id=1&b=2");
  assert.equal(abre("Tren: www.jreast.co.jp").url, "https://www.jreast.co.jp/");
  assert.equal(abre("Entradas: ghibli.jp/tickets").url, "https://ghibli.jp/tickets");
  assert.equal(abre("javascript:alert(1)"), null);
  assert.equal(abre("Web: file:///etc/hosts"), null);
});

test("las direcciones van al mapa", () => {
  const mapa = (q) => ({ tipo: "mapa", url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` });
  assert.deepEqual(abre("Hotel: Calle Mayor 3, Kioto"), mapa("Calle Mayor 3, Kioto"));
  assert.deepEqual(abre("Hotel: Park Hyatt & Spa"), mapa("Park Hyatt & Spa"));
  assert.deepEqual(abre("Dirección: 2-1 Dotonbori, Osaka"), mapa("2-1 Dotonbori, Osaka"));
  assert.deepEqual(abre("12 Baker Street, London"), mapa("12 Baker Street, London"));
  assert.deepEqual(abre("Friedrichstraße 43, Berlin"), mapa("Friedrichstraße 43, Berlin"));
});

test("lo que no es un sitio no lleva chincheta", () => {
  for (const linea of ["Reserva: XK2J9", "Hotel: XK2J9", "Hotel: entrada 15:00", "Hotel: +34 911 222 333", "Hotel: hola@hotel.es", "Vuelo: IB 6801", "Wifi: Calle 3 / sakura2026", "Comprar sellos", "Llamar a la calle"]) {
    assert.equal(abre(linea), null, linea);
  }
});

const { leerNotaBarra, resumenNotaBarra } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("cd nota: la línea que buscas, sin tildes ni mayúsculas", () => {
  ponerIdioma("es");
  const viaje = { nombre: "Japón", libreta: "Hotel: Calle Mayor 3, Kioto\nReserva: XK2J9\nWifi: Sakura_Guest / sakura2026\nRyokan: https://ryokan.jp/r/1" };
  assert.deepEqual(leerNotaBarra("nota hotel"), { consulta: "hotel" });
  assert.deepEqual(leerNotaBarra("Notes  "), { consulta: "" });
  for (const t of ["notario", "anota", "20 usd", undefined]) assert.equal(leerNotaBarra(t), null, String(t));
  const hotel = resumenNotaBarra(viaje, "HOTÉL");
  assert.equal(hotel.principal, "📝 Hotel: Calle Mayor 3, Kioto");
  assert.equal(hotel.abrir.tipo, "mapa");
  assert.equal(resumenNotaBarra(viaje, "wifi").abrir, null);
  assert.equal(resumenNotaBarra(viaje, "ryokan").abrir.url, "https://ryokan.jp/r/1");
  assert.equal(resumenNotaBarra(viaje, "").filas.length, 4);
  assert.equal(resumenNotaBarra(viaje, "a").filas.length, 4);
});

test("cd nota: sin notas o sin nada que encaje, lo dice", () => {
  ponerIdioma("es");
  assert.equal(resumenNotaBarra({ nombre: "Lisboa", libreta: "" }, "hotel").principal, "En Lisboa aún no tienes notas: el hotel, la reserva, el wifi…");
  assert.equal(resumenNotaBarra({ nombre: "Lisboa", libreta: "Reserva: 123" }, "wifi").principal, "En las notas de Lisboa no sale «wifi»");
  assert.equal(resumenNotaBarra(null, "x"), null);
});
