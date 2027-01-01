const { test } = require("node:test");
const assert = require("node:assert");
const { leerGasolina, leerSurtidor, pasosSurtidor, SURTIDORES, SURTIDOR_OJO, cuentaGasolina, textoGasolina, leerAlquiler, cuentaAlquiler, textoAlquiler, leerGas, leerDistancia, leerOmnibox } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test("lee la distancia, el consumo, el precio y la divisa", () => {
  assert.deepEqual(leerGasolina("gasolina 350 km"), { distancia: 350, de: "km", consumo: null, precio: null, por: null, code: null });
  assert.deepEqual(leerGasolina("gasolina 350km 1,90"), { distancia: 350, de: "km", consumo: null, precio: 1.9, por: null, code: null });
  assert.deepEqual(leerGasolina("gas 220 mi 30 mpg 3.50 usd"), { distancia: 220, de: "mi", consumo: { valor: 30, de: "mpg" }, precio: 3.5, por: null, code: "USD" });
  assert.deepEqual(leerGasolina("diésel 100 km con 5,5 l/100 km a 1,60/l"), { distancia: 100, de: "km", consumo: { valor: 5.5, de: "l/100 km" }, precio: 1.6, por: "l", code: null });
  assert.deepEqual(leerGasolina("fuel 200 miles 40 mpg uk 1.45 gbp").consumo, { valor: 40, de: "mpg", uk: true });
  assert.equal(leerGasolina("Gasolina 300 km 1.300 ars").precio, 1300);
});

test("lo que no es un trayecto no lo coge", () => {
  for (const t of ["gasolina", "gasolina 350", "gasolina 0 km", "gasolina 350 km xyz", "gasolina 350 km 1,90 xyz", "gasolina 350 km 0", "gasolina 350 km 0 mpg", "gasolina de 350 km", "350 km", "", undefined]) {
    assert.equal(leerGasolina(t), null, String(t));
  }
});

test("no pisa al horno ni a las distancias", () => {
  assert.equal(leerGasolina("gas 4"), null);
  assert.ok(leerGas("gas 4"));
  assert.equal(leerGas("gas 220 mi"), null);
  assert.equal(leerDistancia("gasolina 350 km"), null);
  assert.equal(leerOmnibox("gasolina 350 km 1,90 eur", { from: "EUR", to: "USD" }), null);
});

test("las cuentas: litros con km, galones con millas", () => {
  const km = cuentaGasolina(leerGasolina("gasolina 350 km 1,90"));
  cerca(km.litros, 24.5);
  assert.equal(km.unidad, "l");
  cerca(km.coste, 24.5 * 1.9);
  // 220 mi a 30 mpg son 7,33 galones, se mire por donde se mire.
  const mi = cuentaGasolina(leerGasolina("gas 220 mi 3,50"));
  assert.equal(mi.unidad, "gal");
  cerca(mi.volumen, 220 / 30);
  cerca(mi.coste, (220 / 30) * 3.5);
  // En Reino Unido, millas pero litros.
  assert.equal(cuentaGasolina(leerGasolina("fuel 200 mi 40 mpg uk 1,45")).unidad, "l");
  assert.equal(cuentaGasolina(leerGasolina("gasolina 100 km 7 l/100 4/gal")).unidad, "gal");
  assert.equal(cuentaGasolina(leerGasolina("gasolina 100 km")).coste, null);
});

test("el texto, con lo de allí y lo tuyo", () => {
  ponerIdioma("es");
  assert.equal(textoGasolina(leerGasolina("gasolina 350 km 1,90"), "EUR", "EUR", 1), "⛽ 350 km con 7 l/100 km: 24,5 l · 46,55 EUR");
  assert.equal(textoGasolina(leerGasolina("gas 220 mi 3,50"), "USD", "EUR", 0.9), "⛽ 220 mi con 30 mpg: 7,3 gal (27,8 l) · 25,67 USD ≈ 23,10 EUR");
  // La divisa escrita manda sobre la de arriba.
  assert.equal(textoGasolina(leerGasolina("gasolina 100 km 2 chf"), "EUR", "EUR", 1.05), "⛽ 100 km con 7 l/100 km: 7 l · 14,00 CHF ≈ 14,70 EUR");
  assert.equal(textoGasolina(leerGasolina("gasolina 350 km")), "⛽ 350 km con 7 l/100 km: 24,5 l · pon detrás lo que vale el litro y te digo lo que cuesta");
  assert.equal(textoGasolina(null), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoGasolina(leerGasolina("gas 220 mi"), "USD"), "⛽ 220 mi at 30 mpg: 7.3 gal (27.8 l) · add the price per gallon to see what it costs");
  assert.equal(textoGasolina(leerGasolina("fuel 1000 km 1.5"), "EUR", "USD", 1.1), "⛽ 1,000 km at 7 l/100 km: 70 l · 105.00 EUR ≈ 115.50 USD");
  ponerIdioma("es");
});

test("alquiler: el precio de un día, los días, los km y la gasolina, en cualquier orden", () => {
  assert.deepEqual(leerAlquiler("alquiler 45 3 días 600 km gasolina 1,90"), { precio: 45, dias: 3, distancia: 600, de: "km", gasolina: 1.9, por: null, code: null });
  assert.deepEqual(leerAlquiler("coche de alquiler 600 km 3 dias 45/día"), { precio: 45, dias: 3, distancia: 600, de: "km", gasolina: null, por: null, code: null });
  assert.deepEqual(leerAlquiler("car rental 60 usd a day 2 days 300 miles gas 3.50/gal"), { precio: 60, dias: 2, distancia: 300, de: "mi", gasolina: 3.5, por: "gal", code: "USD" });
  assert.equal(leerAlquiler("alquiler 45 1.200 km").distancia, 1200);
  for (const t of ["alquiler", "alquiler 45", "alquiler 45 3 días", "alquiler 600 km", "alquiler 45 xyz 600 km", "alquiler 0 600 km", "coche", "", undefined]) assert.equal(leerAlquiler(t), null, String(t));
});

test("alquiler: la cuenta y a cuánto el km", () => {
  // 600 km a 7 l/100 son 42 l, a 1,90.
  const c = cuentaAlquiler(leerAlquiler("alquiler 45 3 días 600 km gasolina 1,90"));
  assert.deepEqual([c.coche, c.deposito, c.total], [135, 79.8, 214.8]);
  assert.ok(Math.abs(c.porUno - 0.358) < 1e-9);
  // 300 millas a 30 mpg, 10 galones.
  assert.equal(cuentaAlquiler(leerAlquiler("rental 60 2 days 300 mi gas 3.50")).deposito, 35);
});

test("alquiler: el texto", () => {
  ponerIdioma("es");
  assert.equal(textoAlquiler(leerAlquiler("alquiler 45 3 días 600 km gasolina 1,90"), "EUR", "EUR"), "🚗 135,00 el coche + 79,80 de gasolina = 214,80 EUR · a 0,36 EUR el km");
  assert.equal(textoAlquiler(leerAlquiler("alquiler 60 2 días 300 mi"), "USD", "EUR", 0.9), "🚗 120,00 USD ≈ 108,00 EUR · a 0,40 USD el mi · falta la gasolina: ponla detrás, gasolina 1,90");
  assert.equal(textoAlquiler(null), "");
});

test("el surtidor: sin km, que con ellos es la cuenta del trayecto", () => {
  for (const x of ["gasóleo", "gasoil", "diésel", "gasolina", "repostar", "petrol", "diesel 3", "gas station"]) assert.deepEqual(leerSurtidor(x), { code: null }, x);
  assert.deepEqual(leerSurtidor("gasolina jpy"), { code: "JPY" });
  assert.deepEqual(leerSurtidor("gasóleo CZK 2"), { code: "CZK" });
  for (const x of ["gasolina 350 km", "diésel xyz", "gas 4", "gas", "", undefined]) assert.equal(leerSurtidor(x), null, String(x));
  assert.ok(leerGasolina("gasolina 350 km"));
});

test("el surtidor: la nafta de cada sitio, y la pegatina solo en Europa", () => {
  ponerIdioma("es");
  assert.match(pasosSurtidor("ARS")[0], /Gasolina: Nafta · Diésel: Gasoil/);
  assert.match(pasosSurtidor("CZK")[0], /Diésel: Nafta/);
  assert.match(pasosSurtidor("CZK").join(" "), /B7/);
  assert.doesNotMatch(pasosSurtidor("USD").join(" "), /B7/);
  assert.match(pasosSurtidor("KES")[0], /No tengo apuntado/);
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of ["EUR", ...Object.keys(SURTIDORES)]) for (const p of pasosSurtidor(code)) assert.doesNotMatch(p, /surtidor\.|undefined|\{/, `${code} ${p}`);
  }
  for (const code of SURTIDOR_OJO) assert.ok(SURTIDORES[code], code);
  ponerIdioma("es");
});
