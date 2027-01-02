const { test } = require("node:test");
const assert = require("node:assert");
const { leerAire, pasosAire, leerDiarrea, pasosDiarrea, leerMareo, pasosMareo, SILLITAS, leerSillita, pasosSillita, ALCOHOLEMIAS, ALCOHOLEMIAS_TEXTO, leerAlcoholemia, pasosAlcoholemia, MASCOTA_UE, MASCOTA_LISTA, MASCOTA_ENTRADA, leerMascota, pasosMascota, PISTAS_ESQUI, leerPista, pasosPista, EMERGENCIAS, leerEmergencias, textoEmergencias, leerTarjetaRobada, leerMovilRobado, pasosMovilRobado, RABIA_PERROS, leerMordedura, pasosMordedura, leerFiebre, pasosFiebre, pasosTarjetaRobada, leerTerremoto, pasosTerremoto, leerUv, pasosUv, BANDERAS_PLAYA, leerPlaya, pasosPlaya, ALTITUDES, leerAltitud, datosAltitud, pasosAltitud, esEmbajada, pasosEmbajada, CURRENCIES } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende emergencias, emergency y sos, con divisa o sin ella", () => {
  assert.deepEqual(leerEmergencias("emergencias"), { code: null });
  assert.deepEqual(leerEmergencias(" Emergencia jpy "), { code: "JPY" });
  assert.deepEqual(leerEmergencias("emergency usd"), { code: "USD" });
  assert.deepEqual(leerEmergencias("SOS thb"), { code: "THB" });
  assert.equal(leerEmergencias("emergencias xyz"), null);
  assert.equal(leerEmergencias("sos japón"), null);
  assert.equal(leerEmergencias("20 usd"), null);
  assert.equal(leerEmergencias(""), null);
});

test("están las 55 divisas", () => {
  assert.deepEqual(Object.keys(EMERGENCIAS).sort(), CURRENCIES.map((c) => c.code).sort());
});

test("Colombia, el 123 para todo", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("COP"), "🇨🇴 🚨 123 para todo");
});

test("Vietnam, por separado", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("VND"), "🇻🇳 🚨 113 policía · 115 ambulancia · 114 bomberos");
});

test("un número para todo", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("EUR"), "🇪🇺 🚨 112 para todo");
  assert.equal(textoEmergencias("USD"), "🇺🇸 🚨 911 para todo");
});

test("Japón, por separado", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("JPY"), "🇯🇵 🚨 110 policía · 119 ambulancia y bomberos");
});

test("Australia, con el 112 desde el móvil", () => {
  ponerIdioma("es");
  assert.equal(textoEmergencias("AUD"), "🇦🇺 🚨 000 para todo · 112 desde el móvil");
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoEmergencias("CNY"), "🇨🇳 🚨 110 police · 120 ambulance · 119 fire");
  ponerIdioma("es");
});

test("divisa que no conozco, nada", () => {
  assert.equal(textoEmergencias("XYZ"), "");
});

test("tarjeta robada: como lo escribas, y las filas de la lista también", () => {
  for (const t of ["tarjeta robada", "Tarjeta perdida", "robo de la tarjeta", "pérdida de tarjeta", "stolen card", "lost card"]) {
    assert.deepEqual(leerTarjetaRobada(t), { code: null }, t);
  }
  assert.deepEqual(leerTarjetaRobada("tarjeta robada jpy"), { code: "JPY" });
  assert.deepEqual(leerTarjetaRobada("tarjeta robada USD 3"), { code: "USD" });
  for (const t of ["tarjeta", "tarjeta robada xyz", "20 tarjeta", "", undefined]) assert.equal(leerTarjetaRobada(t), null, String(t));
});

test("tarjeta robada: primero bloquearla, y en Estados Unidos los números de allí", () => {
  ponerIdioma("es");
  const pasos = pasosTarjetaRobada("JPY");
  assert.equal(pasos.length, 4);
  assert.match(pasos[0], /bloquéala/);
  assert.match(pasos[1], /\+1 303 967 1096.*\+1 636 722 7111.*cobro revertido/);
  assert.match(pasosTarjetaRobada("USD")[1], /1 800 847 2911.*gratis/);
  ponerIdioma("en");
  assert.match(pasosTarjetaRobada("JPY")[0], /block it/);
  ponerIdioma("es");
});

test("embajada: también con el pasaporte perdido, y la denuncia lo primero", () => {
  for (const t of ["embajada", "Consulado", "pasaporte perdido", "pasaporte robado", "stolen passport", "embassy 3"]) assert.ok(esEmbajada(t), t);
  for (const t of ["pasaporte", "tarjeta robada", "embajada de francia", "", undefined]) assert.ok(!esEmbajada(t), String(t));
  ponerIdioma("es");
  assert.equal(pasosEmbajada().length, 4);
  assert.match(pasosEmbajada()[0], /denuncia/);
  assert.match(pasosEmbajada()[1], /salvoconducto/);
  ponerIdioma("en");
  assert.match(pasosEmbajada()[0], /police/);
  ponerIdioma("es");
});

test("altitud: en metros, en pies o por el nombre", () => {
  assert.equal(leerAltitud("altitud 3400").metros, 3400);
  assert.equal(leerAltitud("altitud 3.400 m").metros, 3400);
  assert.equal(Math.round(leerAltitud("altitude 11,155 ft").metros), 3400);
  assert.deepEqual(leerAltitud("mal de altura en Bogotá"), { metros: 2640, sitio: "Bogotá" });
  for (const t of ["soroche", "altitud 3", "altitud 9000", "altitud narnia", "altitud constructor"]) assert.equal(leerAltitud(t).metros, null, t);
  for (const t of ["3400 m", "altura", "", undefined]) assert.equal(leerAltitud(t), null, String(t));
  for (const [nombre, metros] of Object.values(ALTITUDES)) assert.ok(nombre && metros > 1000 && metros < 6000, nombre);
});

test("altitud: el agua hierve a 100 en la playa y a unos 89 en Cusco", () => {
  assert.equal(Math.round(datosAltitud(0).hierve), 100);
  assert.equal(Math.round(datosAltitud(3400).hierve), 89);
  assert.equal(Math.round(datosAltitud(8849).hierve), 70);
  assert.ok(Math.abs(datosAltitud(5500).aire - 0.5) < 0.01);
  assert.deepEqual([500, 1500, 2500, 3000, 5500].map((m) => datosAltitud(m).nivel), ["nada", "poco", "algo", "mucho", "extrema"]);
  ponerIdioma("es");
  assert.match(pasosAltitud(leerAltitud("altitud cusco"))[0], /^⛰️ Cusco, .*mal de altura.*66\s?%.*89 °C/);
  assert.equal(pasosAltitud(leerAltitud("altitud 200")).length, 1);
  assert.match(pasosAltitud(leerAltitud("altitud")).at(-1), /baja ya/);
});

test("uv: el índice, con decimales o sin él", () => {
  for (const t of ["uv 8", "índice UV 8", "uv index 8", "ultravioleta 7,6"]) assert.deepEqual(leerUv(t), { indice: 8 }, t);
  for (const t of ["uv", "uv consejo 2", "uv tip 3", "uv 45"]) assert.deepEqual(leerUv(t), { indice: null }, t);
  for (const t of ["8", "uva 3", "uv alto", "", undefined]) assert.equal(leerUv(t), null, String(t));
});

test("uv: los niveles cambian donde dice la OMS", () => {
  ponerIdioma("es");
  const nivel = (n) => pasosUv({ indice: n })[0].match(/, (.+?):/)[1];
  assert.deepEqual([0, 2, 3, 5, 6, 7, 8, 10, 11].map(nivel), ["bajo", "bajo", "moderado", "moderado", "alto", "alto", "muy alto", "muy alto", "extremo"]);
  assert.equal(pasosUv({ indice: 2 }).length, 1);
  assert.match(pasosUv({ indice: 7 })[0], /a la sombra/);
  assert.match(pasosUv({ indice: 8 })[0], /mejor no estar fuera/);
  assert.match(pasosUv({ indice: null })[0], /uv 8/);
});

test("playa: las banderas, la medusa y la corriente", () => {
  const que = (t) => leerPlaya(t)?.que ?? null;
  for (const t of ["playa", "Beach", "banderas de la playa", "beach flags", "playa 3"]) assert.equal(que(t), "banderas", t);
  for (const t of ["medusa", "picadura de medusa", "jellyfish sting"]) assert.equal(que(t), "medusa", t);
  for (const t of ["corriente de resaca", "corrientes en la playa", "rip current"]) assert.equal(que(t), "corriente", t);
  assert.equal(que("bandera roja"), "roja");
  assert.equal(que("bandera roja y amarilla"), "zona");
  assert.equal(que("double red flag"), "dobleRoja");
  assert.equal(que("purple flag"), "morada");
  for (const t of ["bandera de francia", "corriente", "hotel playa", "playa roja", "", undefined]) assert.equal(que(t), null, String(t));
});

test("playa: lo que preguntas sale lo primero y sin repetirse", () => {
  ponerIdioma("es");
  for (const q of ["banderas", "medusa", "corriente", ...Object.keys(BANDERAS_PLAYA)]) {
    const pasos = pasosPlaya({ que: q });
    assert.equal(new Set(pasos).size, pasos.length, q);
    for (const p of pasos) assert.doesNotMatch(p, /undefined|playa\./, q);
  }
  assert.equal(pasosPlaya({ que: "banderas" }).length, 5);
  assert.match(pasosPlaya({ que: "corriente" })[0], /paralelo a la orilla/);
  assert.match(pasosPlaya({ que: "medusa" })[0], /agua de mar/);
  assert.match(pasosPlaya({ que: "roja" })[0], /^🔴/);
});

test("terremoto: la magnitud, si la dices", () => {
  for (const t of ["terremoto 6,2", "Seísmo de magnitud 6.2", "earthquake 6.2", "temblor de 6,2"]) assert.deepEqual(leerTerremoto(t), { magnitud: 6.2 }, t);
  for (const t of ["terremoto", "terremoto consejo 3", "earthquake tip 2", "terremoto 45"]) assert.deepEqual(leerTerremoto(t), { magnitud: null }, t);
  for (const t of ["6,2", "terremoto japon", "", undefined]) assert.equal(leerTerremoto(t), null, String(t));
});

test("terremoto: los tramos, y sin magnitud solo qué hacer", () => {
  ponerIdioma("es");
  const icono = (m) => [...pasosTerremoto({ magnitud: m })[0]][0];
  assert.deepEqual([2.4, 2.5, 5.4, 5.5, 6, 6.1, 9.5].map(icono), ["🟢", "🟡", "🟡", "🟠", "🟠", "🔴", "🔴"]);
  assert.match(pasosTerremoto({ magnitud: 6.2 })[0], /Magnitud 6,2: puede hacer mucho daño/);
  assert.match(pasosTerremoto({ magnitud: 7 })[0], /7,0: daños graves/);
  assert.equal(pasosTerremoto({ magnitud: null }).length, 4);
  assert.match(pasosTerremoto({ magnitud: null })[0], /debajo de una mesa/);
});

test("móvil robado: como lo escribas, y sin quitarle nada a la tarjeta", () => {
  for (const t of ["móvil robado", "Movil perdido", "robo del móvil", "me han robado el móvil", "iphone robado", "stolen phone", "lost phone", "stolen cell phone", "móvil robado 3"]) {
    assert.deepEqual(leerMovilRobado(t), { code: null }, t);
  }
  assert.deepEqual(leerMovilRobado("móvil robado jpy"), { code: "JPY" });
  assert.deepEqual(leerMovilRobado("móvil robado JPY 4"), { code: "JPY" });
  for (const t of ["móvil", "móvil robado xyz", "tarjeta robada", "20 móvil", "", undefined]) assert.equal(leerMovilRobado(t), null, String(t));
  assert.equal(leerTarjetaRobada("móvil robado"), null);
});

test("móvil robado: primero marcarlo, y la policía de allí", () => {
  ponerIdioma("es");
  const pasos = pasosMovilRobado("JPY");
  assert.equal(pasos.length, 5);
  assert.match(pasos[0], /márcalo como perdido/);
  assert.match(pasos[3], /🇯🇵 policía, 110$/);
  assert.match(pasosMovilRobado("USD")[3], /policía, 911$/);
  // Sin teléfono apuntado, la denuncia a secas.
  assert.doesNotMatch(pasosMovilRobado(null)[3], /policía/);
  ponerIdioma("en");
  assert.match(pasosMovilRobado("JPY")[0], /mark it as lost/);
  ponerIdioma("es");
});

test("fiebre: en grados de allí o de aquí", () => {
  const ver = (t) => leerFiebre(t)?.c;
  assert.equal(ver("fiebre 101"), 38.3);
  assert.equal(ver("fever 100.4"), 38, "justo en el corte");
  assert.equal(ver("fiebre 38,5"), 38.5);
  assert.equal(ver("fiebre de 39 °C"), 39);
  assert.equal(ver("tengo fiebre"), null);
  assert.equal(ver("fiebre 3"), null, "la fila elegida");
  for (const t of ["fiebre 20", "fiebre 200", "fiebre 101 c", "fiebre amarilla", "38,5", "", undefined]) assert.equal(leerFiebre(t), null, String(t));
});

test("fiebre: el corte, la ida y vuelta y la ambulancia de allí", () => {
  ponerIdioma("es");
  const decir = (t, code = "USD") => pasosFiebre(leerFiebre(t), code);
  assert.match(decir("fiebre 101")[0], /^🟠 101 °F = 38,3 °C: es fiebre/);
  assert.match(decir("fiebre 37,9")[0], /^🟢 37,9 °C = 100,2 °F: no llega/);
  assert.match(decir("fiebre 104")[0], /^🔴/);
  assert.match(decir("fiebre")[0], /desde 38 °C/);
  assert.match(decir("fiebre", "JPY")[3], /🇯🇵 119$/);
  assert.match(decir("fiebre", "CHF")[3], /112$/);
  assert.match(decir("fiebre", null)[3], /dormido$/);
});

test("mordedura: como lo escribas, y la fila elegida", () => {
  for (const t of ["mordedura", "mordedura de perro", "Arañazo", "rabia", "me ha mordido un mono", "me ha mordido", "dog bite", "bite", "rabies", "mordedura 3"]) {
    assert.deepEqual(leerMordedura(t), { code: null }, t);
  }
  assert.deepEqual(leerMordedura("rabia thb"), { code: "THB" });
  assert.deepEqual(leerMordedura("mordedura THB 4"), { code: "THB" });
  for (const t of ["perro", "mordedura xyz", "20 bite", "", undefined]) assert.equal(leerMordedura(t), null, String(t));
});

test("mordedura: lavar primero, y el riesgo de cada país", () => {
  ponerIdioma("es");
  assert.match(pasosMordedura("THB")[0], /15 minutos/);
  assert.match(pasosMordedura("THB")[2], /^🇹🇭 🐕 Allí hay riesgo/);
  // Aunque no haya riesgo, al médico se va igual.
  assert.match(pasosMordedura("JPY")[2], /No está en la lista.*ve igual/);
  const conocidas = new Set(CURRENCIES.map((c) => c.code));
  for (const code of RABIA_PERROS) assert.ok(conocidas.has(code), code);
});

test("aire: el número de la app, de varias formas", () => {
  for (const t of ["aire 150", "AQI 150", "ica 150", "calidad del aire 150", "air quality 150", "contaminación 150"]) assert.deepEqual(leerAire(t), { indice: 150 }, t);
  for (const t of ["aire", "smog", "aire consejo 2", "air tip 3"]) assert.deepEqual(leerAire(t), { indice: null }, t);
  for (const t of ["150", "aire 1500", "airbnb 840 usd 4", "aire acondicionado", "", undefined]) assert.equal(leerAire(t), null, String(t));
});

test("aire: los niveles cambian donde dice la EPA", () => {
  ponerIdioma("es");
  const color = (n) => [...pasosAire({ indice: n })[0]][0];
  assert.deepEqual([0, 50, 51, 100, 101, 150, 151, 200, 201, 300, 301, 500].map(color).join(""), "🟢🟢🟡🟡🟠🟠🔴🔴🟣🟣🟤🟤");
  assert.ok(pasosAire({ indice: 180 }).some((p) => /FFP2/.test(p)));
  assert.ok(!pasosAire({ indice: 40 }).some((p) => /FFP2/.test(p)), "con aire bueno la mascarilla sobra");
});

test("aire: está todo en los dos idiomas", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const indice of [null, 20, 80, 120, 180, 250, 400]) for (const p of pasosAire({ indice })) assert.doesNotMatch(p, /aire\.|undefined|\{/, p);
  }
  ponerIdioma("es");
});

test("diarrea: cómo se pide, y lo que no puede faltar", () => {
  for (const t of ["diarrea", "Diarrea 3", "gastroenteritis", "suero oral", "diarrhea", "diarrhoea", "traveler's diarrhea", "food poisoning"]) assert.ok(leerDiarrea(t), t);
  for (const t of ["diario", "suero 20 usd", "20 diarrea", "", undefined]) assert.ok(!leerDiarrea(t), String(t));
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    const pasos = pasosDiarrea();
    assert.equal(pasos.length, 6);
    for (const p of pasos) assert.doesNotMatch(p, /diarrea\.|undefined|\{/, p);
    assert.match(pasos.find((p) => p.startsWith("💊")), /(fiebre|fever).*(sangre|blood).*12/, "con fiebre o sangre no se corta");
  }
  ponerIdioma("es");
});

test("mareo: a secas o en qué vas", () => {
  for (const t of ["mareo", "mareo 2", "me mareo", "biodramina", "motion sickness 3"]) assert.deepEqual(leerMareo(t), { en: null }, t);
  for (const t of ["mareo barco", "mareo en el ferry", "me mareo en barco 2", "seasick", "motion sickness on a boat"]) assert.deepEqual(leerMareo(t), { en: "barco" }, t);
  assert.deepEqual(leerMareo("mareo avión"), { en: "avion" });
  assert.deepEqual(leerMareo("carsick"), { en: "coche" });
  for (const t of ["mar", "mareo usd", "marea", "20 mareo", "", undefined]) assert.equal(leerMareo(t), null, String(t));
});

test("mareo: está todo en los dos idiomas, y lo que propone se vuelve a leer", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const en of [null, "barco", "avion", "coche", "bus"]) {
      for (const p of pasosMareo({ en })) assert.doesNotMatch(p, /mareo\.|undefined|\{/, p);
      if (en) assert.deepEqual(leerMareo(`${tr("mareo.orden")} ${tr(`mareo.orden.${en}`)} 2`), { en });
    }
  }
  ponerIdioma("es");
});

test("sillita: a secas o con divisa", () => {
  for (const t of ["sillita", "alzador", "silla de coche", "silla bebé", "car seat", "booster seat"]) assert.deepEqual(leerSillita(t), { code: null }, t);
  for (const t of ["sillita gbp", "car seat GBP tip 2", "sillita gbp consejo 3"]) assert.deepEqual(leerSillita(t), { code: "GBP" }, t);
  for (const t of ["silla", "20 sillita", "sillita xxq", "car", "", undefined]) assert.equal(leerSillita(t), null, String(t));
});

test("sillita: cada país en los dos idiomas, y donde no hay datos lo dice", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of SILLITAS) {
      const pasos = pasosSillita(code);
      assert.ok(pasos.length >= 4, code);
      for (const p of pasos) assert.doesNotMatch(p, /sillita\.|undefined| \| /, p);
    }
    assert.ok(pasosSillita("THB")[0].endsWith(tr("sillita.sinDatos")));
    assert.deepEqual(leerSillita(`${tr("sillita.orden")} EUR ${tr("sillita.consejo")} 2`), { code: "EUR" });
  }
  ponerIdioma("es");
});

test("alcoholemia: a secas o con divisa, sin pisar cd alcohol", () => {
  for (const t of ["alcoholemia", "tasa de alcohol", "límite alcohol", "drink driving", "drunk driving"]) assert.deepEqual(leerAlcoholemia(t), { code: null }, t);
  for (const t of ["alcoholemia jpy", "drink driving JPY tip 2", "alcoholemia jpy consejo 3"]) assert.deepEqual(leerAlcoholemia(t), { code: "JPY" }, t);
  for (const t of ["alcohol", "alcohol jpy", "drinking", "alcoholemia xxq", "", undefined]) assert.equal(leerAlcoholemia(t), null, String(t));
});

test("alcoholemia: los números de cada idioma, el cero y los noveles", () => {
  ponerIdioma("en");
  assert.match(pasosAlcoholemia("JPY", "2027-01-02")[0], /0\.03% blood alcohol$/);
  ponerIdioma("es");
  assert.match(pasosAlcoholemia("JPY", "2027-01-02")[0], /0,3 g por litro/);
  assert.match(pasosAlcoholemia("CZK", "2027-01-02")[0], /Cero/);
  assert.match(pasosAlcoholemia("CHF", "2027-01-02")[1], /0,1$/);
  assert.match(pasosAlcoholemia("AUD", "2027-01-02")[1], /cero$/);
  assert.ok(pasosAlcoholemia("EGP", "2027-01-02")[0].endsWith(tr("alcoholemia.sinDatos")));
});

test("alcoholemia: Singapur la baja el 1 de marzo de 2027", () => {
  const [antes, despues] = [pasosAlcoholemia("SGD", "2027-02-28"), pasosAlcoholemia("SGD", "2027-03-01")];
  assert.match(antes[0], /0,8 g/);
  assert.match(antes[1], /marzo/);
  assert.match(despues[0], /0,3 g/);
  assert.ok(despues.every((p) => !p.includes("marzo")));
});

test("alcoholemia: está todo en los dos idiomas", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const { code } of CURRENCIES) for (const p of pasosAlcoholemia(code, "2027-01-02")) assert.doesNotMatch(p, /alcoholemia\.|undefined|NaN|\{| \| /, p);
    for (const code of ALCOHOLEMIAS_TEXTO) assert.equal(ALCOHOLEMIAS[code], undefined, code);
    assert.deepEqual(leerAlcoholemia(`${tr("alcoholemia.orden")} EUR ${tr("alcoholemia.consejo")} 2`), { code: "EUR" });
  }
  ponerIdioma("es");
});

test("mascota: a secas o con divisa, sin pisar la mordedura", () => {
  for (const t of ["mascota", "perro", "mi gato", "viajar con perro", "travelling with my dog", "pet"]) assert.deepEqual(leerMascota(t), { code: null }, t);
  for (const t of ["perro mad", "dog MAD", "mascota mad consejo 2", "pet MAD tip 3"]) assert.deepEqual(leerMascota(t), { code: "MAD" }, t);
  for (const t of ["mordedura perro", "dog bite", "perro xxq", "20 perro", "", undefined]) assert.equal(leerMascota(t), null, String(t));
});

test("mascota: el análisis para volver, solo desde fuera de la lista", () => {
  ponerIdioma("es");
  const pide = (code) => pasosMascota(code).some((p) => p.includes("hace falta un análisis"));
  for (const code of ["MAD", "TRY", "EGP", "THB", "BRL"]) assert.ok(pide(code) && pasosMascota(code)[0].includes("análisis"), code);
  for (const code of [...MASCOTA_UE, ...MASCOTA_LISTA]) assert.ok(!pide(code), code);
  assert.ok(MASCOTA_UE.every((c) => !MASCOTA_LISTA.includes(c)));
});

test("mascota: todas las divisas en los dos idiomas", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const { code } of CURRENCIES) {
      const pasos = pasosMascota(code);
      assert.ok(pasos.length >= 3, code);
      for (const p of pasos) assert.doesNotMatch(p, /mascota\.|undefined| \| /, p);
    }
    for (const code of MASCOTA_ENTRADA) assert.notEqual(tr(`mascota.${code}`), `mascota.${code}`);
    assert.deepEqual(leerMascota(`${tr("mascota.orden")} EUR ${tr("mascota.consejo")} 2`), { code: "EUR" });
  }
  ponerIdioma("es");
});

test("pista: por el color, esquí o ski, con divisa o sin ella", () => {
  for (const t of ["pista negra", "pistas", "esquí", "esquiar", "ski", "black run", "black diamond", "pista de esquí"]) assert.deepEqual(leerPista(t), { code: null }, t);
  for (const t of ["pista negra usd", "ski USD tip 2", "pista usd consejo 3"]) assert.deepEqual(leerPista(t), { code: "USD" }, t);
  for (const t of ["pis", "autopista", "20 pista", "pista xxq", "black", "", undefined]) assert.equal(leerPista(t), null, String(t));
});

test("pista: los colores de cada país en los dos idiomas", () => {
  for (const idioma of ["es", "en"]) {
    ponerIdioma(idioma);
    for (const code of PISTAS_ESQUI) for (const p of pasosPista(code)) assert.doesNotMatch(p, /pista\.|undefined| \| /, p);
    for (const code of ["USD", "CAD", "AUD", "NZD"]) assert.doesNotMatch(pasosPista(code)[0], /🔴|🟥/u, code);
    assert.doesNotMatch(pasosPista("CHF")[0], /🟢/u);
    assert.ok(pasosPista("THB")[0].endsWith(tr("pista.sinDatos")));
    assert.deepEqual(leerPista(`${tr("pista.orden")} EUR ${tr("pista.consejo")} 2`), { code: "EUR" });
  }
  ponerIdioma("es");
});
