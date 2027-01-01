const { test } = require("node:test");
const assert = require("node:assert");
const { buscarCiudad, ciudadDeCasa, leerVuelo, datosVuelo, textoVuelo, leerRetraso, leerRetrasoTren, pasosRetrasoTren, leerOverbooking, pasosOverbooking, indemnizacion, textoRetraso, leerCancelado, pasosCancelado, leerEscala, pasosEscala } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("encuentra la ciudad como la escribas, o por su divisa", () => {
  ponerIdioma("es");
  for (const t of ["tokio", "Tokio", "tokyo", "TOKYO", "jpy"]) assert.equal(buscarCiudad(t).nombre, "Tokio", t);
  for (const t of ["nueva york", "Nueva-York", "new york"]) assert.equal(buscarCiudad(t)?.nombre, "Nueva York", t);
  assert.equal(buscarCiudad("lisboa").nombre, "Lisboa");
  assert.equal(buscarCiudad("narnia"), null);
  assert.equal(buscarCiudad(""), null);
});

test("tu ciudad: la de tu zona si cuadra con tu divisa", () => {
  ponerIdioma("es");
  assert.equal(ciudadDeCasa("EUR", "Europe/Madrid").nombre, "Madrid");
  assert.equal(ciudadDeCasa(null, "Europe/Madrid").nombre, "Madrid");
  // Con el euro pero en Chicago, la del euro.
  assert.equal(ciudadDeCasa("EUR", "America/Chicago").nombre, "París");
  assert.equal(ciudadDeCasa(null, "Asia/Tokyo").nombre, "Tokio");
  assert.equal(ciudadDeCasa(null, "Antarctica/Troll"), null);
});

test("lee el destino, y el origen si lo dices", () => {
  assert.equal(leerVuelo("vuelo tokio").desde, null);
  assert.equal(leerVuelo("vuelo tokio").hasta.nombre, "Tokio");
  const doble = leerVuelo("vuelo de lisboa a tokio");
  assert.deepEqual([doble.desde.nombre, doble.hasta.nombre], ["Lisboa", "Tokio"]);
  assert.equal(leerVuelo("flight from lisbon to tokyo").desde.nombre, "Lisboa");
  for (const t of ["vuelo narnia", "vuelo de narnia a tokio", "vuelo", "tokio", "", undefined]) assert.equal(leerVuelo(t), null, String(t));
});

test("km, horas a cuartos y la huella de ida y vuelta", () => {
  ponerIdioma("es");
  const v = datosVuelo(buscarCiudad("madrid"), buscarCiudad("tokio"));
  assert.equal(v.km, 10760);
  assert.equal(v.horas, 14);
  assert.equal(v.co2, 2152);
  assert.equal(v.horas * 4 % 1, 0);
  assert.equal(datosVuelo(buscarCiudad("madrid"), buscarCiudad("madrid")), null);
  // Lo corto lo marca, que igual compensa el tren.
  assert.equal(datosVuelo(buscarCiudad("madrid"), buscarCiudad("lisboa")).corto, false);
});

test("el texto", () => {
  ponerIdioma("es");
  assert.equal(textoVuelo(leerVuelo("vuelo tokio"), "EUR", "Europe/Madrid"), "✈️ Madrid → Tokio: 10.760 km · ≈ 14 h en directo · ≈ 2,2 t de CO₂ ida y vuelta");
  assert.match(textoVuelo(leerVuelo("vuelo nueva york"), "EUR", "Europe/Madrid"), /≈ 7 h 45 min en directo/);
  assert.match(textoVuelo(leerVuelo("vuelo madrid"), "EUR", "Europe/Madrid"), /Ya estás ahí/);
  assert.match(textoVuelo(leerVuelo("vuelo tokio"), null, "Antarctica/Troll"), /No sé desde dónde sales/);
  ponerIdioma("en");
  assert.equal(textoVuelo(leerVuelo("flight tokyo"), "USD", "America/Chicago"), "✈️ Chicago → Tokyo: 10,140 km · ≈ 13 h 15 min nonstop · ≈ 2 t of CO₂ return");
  ponerIdioma("es");
  assert.equal(textoVuelo(null), "");
});

test("retraso: las horas y las ciudades, escritas como salgan", () => {
  ponerIdioma("es");
  const ver = (t) => {
    const r = leerRetraso(t);
    return r && [r.horas, r.desde?.nombre ?? null, r.hasta?.nombre ?? null];
  };
  assert.deepEqual(ver("retraso 4h madrid nueva york"), [4, "Madrid", "Nueva York"]);
  assert.deepEqual(ver("retraso madrid a tokio 3:30"), [3.5, "Madrid", "Tokio"]);
  assert.deepEqual(ver("vuelo retrasado 4 horas de nueva york a madrid"), [4, "Nueva York", "Madrid"]);
  assert.deepEqual(ver("retraso de 3h30 tokio"), [3.5, null, "Tokio"]);
  assert.deepEqual(ver("delay 200 min mexico city lisbon"), [200 / 60, "Ciudad de México", "Lisboa"]);
  assert.deepEqual(ver("retraso"), [null, null, null]);
  assert.deepEqual(ver("retraso 5h narnia"), [5, null, null]);
  for (const t of ["vuelo tokio", "4h", "", undefined]) assert.equal(leerRetraso(t), null, String(t));
});

test("retraso: lo que toca según los km, las horas y de dónde sales", () => {
  const toca = (a, b, h) => {
    const { euros, regla } = indemnizacion(buscarCiudad(a), buscarCiudad(b), h);
    return [euros, regla];
  };
  assert.deepEqual(toca("madrid", "lisboa", 3), [250, "siempre"]);
  assert.deepEqual(toca("madrid", "atenas", 5), [400, "siempre"]);
  assert.deepEqual(toca("madrid", "tokio", 4), [600, "siempre"]);
  assert.deepEqual(toca("madrid", "tokio", 3.5), [300, "siempre"]);
  assert.deepEqual(toca("madrid", "tokio", 2.9), [0, "siempre"]);
  assert.deepEqual(toca("tokio", "madrid", 4), [600, "europea"]);
  assert.deepEqual(toca("tokio", "bangkok", 9), [0, "ninguna"]);
  assert.deepEqual(toca("londres", "nueva york", 9), [0, "reinoUnido"]);
  // Dentro de Europa nunca pasa de 400, por lejos que esté: Canarias cuenta.
  assert.deepEqual(toca("las palmas", "estocolmo", 6), [400, "siempre"]);
});

test("retraso: el texto", () => {
  ponerIdioma("es");
  const decir = (t) => textoRetraso(leerRetraso(t), "EUR", "Europe/Madrid");
  assert.equal(decir("retraso 4h tokio"), "⏰ Madrid → Tokio: 600 € por persona · 10.760 km · salvo temporal u otra causa que no dependa de ellos");
  assert.match(decir("retraso tokio madrid 4h"), /solo si la aerolínea es europea/);
  assert.match(decir("retraso tokio"), /hasta 600 €/);
  assert.match(decir("retraso 2h tokio"), /menos de 3 h/);
  assert.match(decir("retraso madrid"), /Ya estás ahí/);
  assert.match(decir("retraso"), /250 €.*400 €.*600 €/);
  assert.match(textoRetraso(leerRetraso("retraso 4h tokio"), null, "Antarctica/Troll"), /No sé desde dónde/);
  ponerIdioma("en");
  assert.match(decir("delay 4h tokyo"), /^⏰ Madrid → Tokyo: €600 per person/);
  ponerIdioma("es");
});

test("retraso de tren: el tiempo, el billete y que no lo coja el de los vuelos", () => {
  const par = { from: "EUR", to: "JPY" };
  const ver = (t) => {
    const r = leerRetrasoTren(t, par);
    return r && [r.horas, r.precio, r.code];
  };
  assert.deepEqual(ver("retraso tren 90 min 45"), [1.5, 45, "EUR"]);
  assert.deepEqual(ver("retraso del tren 2h 60 chf"), [2, 60, "CHF"]);
  assert.deepEqual(ver("retraso tren 2h 45 mxn"), [2, 45, "MXN"]);
  assert.deepEqual(ver("retraso tren 1h 30"), [1.5, null, null]);
  assert.deepEqual(ver("retraso tren 1h 30 min 20"), [1.5, 20, "EUR"]);
  assert.deepEqual(ver("tren con retraso de 1:15"), [1.25, null, null]);
  assert.deepEqual(ver("tren retrasado 3 horas 29,90"), [3, 29.9, "EUR"]);
  assert.deepEqual(ver("train delay 2h £45"), [2, 45, "GBP"]);
  assert.deepEqual(ver("delayed train 70 min"), [70 / 60, null, null]);
  assert.deepEqual(ver("retraso 90 min tren"), [1.5, null, null]);
  for (const t of ["retraso tren", "retraso tren 3"]) assert.deepEqual(ver(t), [null, null, null], t);
  for (const t of ["retraso 4h madrid", "tren", "tren 90 min", "", undefined]) assert.equal(ver(t), null, String(t));
  for (const t of ["retraso tren 90 min", "train delay 2h"]) assert.equal(leerRetraso(t), null, t);
});

test("retraso de tren: un cuarto desde la hora y la mitad desde las dos", () => {
  ponerIdioma("es");
  const decir = (t) => pasosRetrasoTren(leerRetrasoTren(t, { from: "EUR" }));
  assert.match(decir("retraso tren 60 min 45")[0], /11,25 EUR, el 25/);
  assert.match(decir("retraso tren 119 min")[0], /el 25/);
  assert.match(decir("retraso tren 2h 45 eur")[0], /22,50 EUR, el 50/);
  assert.match(decir("retraso tren 59 min 45")[0], /menos de 1 h/);
  assert.match(decir("retraso tren")[0], /25 %.*50 %/);
  assert.equal(decir("retraso tren").length, 5);
  ponerIdioma("en");
  assert.match(decir("train delay 120 min 45")[0], /22\.50 EUR, 50%/);
  ponerIdioma("es");
  assert.deepEqual(pasosRetrasoTren(null), []);
});

test("cancelado: las ciudades, el aviso y el número de la sugerencia", () => {
  const ver = (t) => {
    const c = leerCancelado(t);
    return [c.aviso, c.desde?.nombre ?? null, c.hasta?.nombre ?? null];
  };
  assert.deepEqual(ver("cancelado"), [null, null, null]);
  assert.deepEqual(ver("vuelo cancelado madrid tokio"), [null, "Madrid", "Tokio"]);
  assert.deepEqual(ver("cancelado 20 días madrid nueva york"), [20, "Madrid", "Nueva York"]);
  assert.deepEqual(ver("cancelled flight tokyo 3 days before"), [3, null, "Tokio"]);
  assert.deepEqual(ver("cancelado 3"), [null, null, null]);
  for (const t of ["vuelo tokio", "retraso 4h", "cancelar netflix", "", undefined]) assert.equal(leerCancelado(t), null, String(t));
  assert.equal(leerRetraso("vuelo cancelado"), null);
});

test("cancelado: lo que toca según la ruta y con cuánto avisan", () => {
  ponerIdioma("es");
  const decir = (t) => pasosCancelado(leerCancelado(t), "EUR", "Europe/Madrid");
  assert.match(decir("cancelado tokio")[0], /Madrid → Tokio: hasta 600 € .*menos de 14 días/);
  assert.match(decir("cancelado madrid lisboa")[0], /hasta 250 €/);
  assert.doesNotMatch(decir("cancelado 5 días tokio")[0], /si te avisan/);
  assert.match(decir("cancelado 14 días tokio")[0], /no hay indemnización/);
  assert.match(decir("cancelado tokio madrid")[0], /solo si la aerolínea es europea/);
  assert.equal(decir("cancelado tokio nueva york").length, 1);
  assert.match(decir("cancelado tokio nueva york")[0], /no vale la norma europea/);
  assert.match(decir("cancelado")[0], /Tú eliges/);
  assert.match(decir("cancelado")[2], /250, 400 o 600 €/);
  assert.match(decir("cancelado madrid")[0], /Ya estás ahí/);
  assert.deepEqual(pasosCancelado(null), []);
});

test("escala: el tiempo y el sitio, en cualquier orden", () => {
  ponerIdioma("es");
  assert.deepEqual(leerEscala("escala 1:30 londres"), { minutos: 90, sitio: "Londres", eeuu: false });
  assert.deepEqual(leerEscala("escala de 1h30 en Londres"), { minutos: 90, sitio: "Londres", eeuu: false });
  assert.deepEqual(leerEscala("layover 50 min miami"), { minutos: 50, sitio: "Miami", eeuu: true });
  assert.deepEqual(leerEscala("escala nueva york 2h"), { minutos: 120, sitio: "Nueva York", eeuu: true });
  assert.deepEqual(leerEscala("transbordo 2,5 h jfk"), { minutos: 150, sitio: "JFK", eeuu: true });
  assert.deepEqual(leerEscala("escala 3h doha"), { minutos: 180, sitio: "Doha", eeuu: false });
  for (const t of ["escala", "escala 2"]) assert.deepEqual(leerEscala(t), { minutos: null, sitio: null, eeuu: false }, t);
  for (const t of ["escalada 20", "escala richter", "vuelo tokio", "1:30", "", undefined]) assert.equal(leerEscala(t), null, String(t));
});

test("escala: justa o no, y en Estados Unidos con más margen", () => {
  ponerIdioma("es");
  const decir = (t) => pasosEscala(leerEscala(t));
  assert.match(decir("escala 59 min londres")[0], /^🔴 59 min en Londres: muy justa/);
  assert.match(decir("escala 1h londres")[0], /^🟠/);
  assert.match(decir("escala 1:30 londres")[0], /^🟢 1 h 30 min en Londres: bien/);
  assert.match(decir("escala 1:30 miami")[0], /^🟠/);
  assert.match(decir("escala 2:30 miami")[0], /^🟢/);
  assert.match(decir("escala 6h doha")[0], /de sobra/);
  assert.match(decir("escala 2h miami")[1], /ESTA/);
  assert.match(decir("escala 40 min").at(-1), /^🏃/);
  assert.equal(decir("escala 2h londres").length, 4);
  assert.match(decir("escala")[0], /hora y media/);
  assert.deepEqual(pasosEscala(null), []);
  ponerIdioma("en");
  assert.match(decir("layover 1:30 london")[0], /1 h 30 min in London: fine/);
  ponerIdioma("es");
});

test("overbooking: las ciudades y el número de la sugerencia", () => {
  const ver = (t) => {
    const o = leerOverbooking(t);
    return o && [o.desde?.nombre ?? null, o.hasta?.nombre ?? null];
  };
  assert.deepEqual(ver("overbooking madrid tokio"), ["Madrid", "Tokio"]);
  assert.deepEqual(ver("denied boarding new york to madrid"), ["Nueva York", "Madrid"]);
  for (const t of ["overbooking", "overbooking 3", "sobreventa", "me dejan en tierra", "me han dejado en tierra", "vuelo lleno", "bumped"]) assert.deepEqual(ver(t), [null, null], t);
  for (const t of ["vuelo tokio", "cancelado", "booking", "", undefined]) assert.equal(ver(t), null, String(t));
});

test("overbooking: en la UE por los km y en Estados Unidos por el billete", () => {
  ponerIdioma("es");
  const decir = (t) => pasosOverbooking(leerOverbooking(t), "EUR", "Europe/Madrid");
  assert.match(decir("overbooking tokio")[0], /Madrid → Tokio: 600 € .*la mitad/);
  assert.match(decir("overbooking madrid lisboa")[0], /250 €/);
  // El temporal aquí no los libra.
  assert.doesNotMatch(decir("overbooking tokio").join(" "), /temporal/);
  assert.match(decir("overbooking tokio madrid")[0], /solo si la aerolínea es europea/);
  const vuelta = decir("overbooking nueva york madrid");
  assert.match(vuelta[0], /1\.075 \$.*2\.150 \$.*4 h/);
  assert.match(vuelta[1], /600 €.*europea/);
  const dentro = decir("overbooking nueva york chicago");
  assert.match(dentro[0], /más de 2 h/);
  assert.equal(dentro.length, 3);
  assert.match(decir("overbooking tokio bangkok")[0], /no vale la norma europea/);
  assert.match(decir("overbooking")[0], /250, 400 o 600 €/);
  assert.match(decir("overbooking madrid")[0], /Ya estás ahí/);
  ponerIdioma("en");
  assert.match(decir("overbooking new york madrid")[0], /up to \$1,075/);
  ponerIdioma("es");
  assert.deepEqual(pasosOverbooking(null), []);
});
