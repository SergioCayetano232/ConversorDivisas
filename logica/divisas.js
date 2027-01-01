// Las divisas, leer lo que escribes en la cantidad, las tasas y el gráfico.

const DIVISAS_BCE = [
  { code: "EUR", name: "Euro", en: "Euro" },
  { code: "USD", name: "Dólar estadounidense", en: "US dollar" },
  { code: "GBP", name: "Libra esterlina", en: "British pound" },
  { code: "JPY", name: "Yen japonés", en: "Japanese yen" },
  { code: "CHF", name: "Franco suizo", en: "Swiss franc" },
  { code: "CAD", name: "Dólar canadiense", en: "Canadian dollar" },
  { code: "AUD", name: "Dólar australiano", en: "Australian dollar" },
  { code: "CNY", name: "Yuan chino", en: "Chinese yuan" },
  { code: "MXN", name: "Peso mexicano", en: "Mexican peso" },
  { code: "BRL", name: "Real brasileño", en: "Brazilian real" },
  { code: "SEK", name: "Corona sueca", en: "Swedish krona" },
  { code: "NOK", name: "Corona noruega", en: "Norwegian krone" },
  { code: "DKK", name: "Corona danesa", en: "Danish krone" },
  { code: "PLN", name: "Esloti polaco", en: "Polish zloty" },
  { code: "TRY", name: "Lira turca", en: "Turkish lira" },
  // Las que se usan menos van detrás, para que el desplegable empiece por las
  // de siempre. Son todas las que publica el BCE; el lev búlgaro ya no está
  // desde que Bulgaria entró en el euro.
  { code: "CZK", name: "Corona checa", en: "Czech koruna" },
  { code: "HKD", name: "Dólar de Hong Kong", en: "Hong Kong dollar" },
  { code: "HUF", name: "Forinto húngaro", en: "Hungarian forint" },
  { code: "IDR", name: "Rupia indonesia", en: "Indonesian rupiah" },
  { code: "ILS", name: "Séquel israelí", en: "Israeli shekel" },
  { code: "INR", name: "Rupia india", en: "Indian rupee" },
  { code: "ISK", name: "Corona islandesa", en: "Icelandic krona" },
  { code: "KRW", name: "Won surcoreano", en: "South Korean won" },
  { code: "MYR", name: "Ringgit malayo", en: "Malaysian ringgit" },
  { code: "NZD", name: "Dólar neozelandés", en: "New Zealand dollar" },
  { code: "PHP", name: "Peso filipino", en: "Philippine peso" },
  { code: "RON", name: "Leu rumano", en: "Romanian leu" },
  { code: "SGD", name: "Dólar de Singapur", en: "Singapore dollar" },
  { code: "THB", name: "Baht tailandés", en: "Thai baht" },
  { code: "ZAR", name: "Rand sudafricano", en: "South African rand" },
];

// Las que no publica el BCE. Van con la v2 de Frankfurter, que las saca de otros
// bancos centrales. Cuba no está: su tasa oficial no se parece a la de la calle.
const DIVISAS_MERCADO = [
  { code: "VND", name: "Dong vietnamita", en: "Vietnamese dong" },
  { code: "ARS", name: "Peso argentino", en: "Argentine peso" },
  { code: "MAD", name: "Dírham marroquí", en: "Moroccan dirham" },
  { code: "PEN", name: "Sol peruano", en: "Peruvian sol" },
  { code: "COP", name: "Peso colombiano", en: "Colombian peso" },
  { code: "CLP", name: "Peso chileno", en: "Chilean peso" },
  { code: "EGP", name: "Libra egipcia", en: "Egyptian pound" },
  { code: "AED", name: "Dírham de los Emiratos", en: "UAE dirham" },
  { code: "TWD", name: "Dólar taiwanés", en: "New Taiwan dollar" },
  { code: "UYU", name: "Peso uruguayo", en: "Uruguayan peso" },
  { code: "CRC", name: "Colón costarricense", en: "Costa Rican colón" },
  { code: "DOP", name: "Peso dominicano", en: "Dominican peso" },
  { code: "TND", name: "Dinar tunecino", en: "Tunisian dinar" },
  { code: "KES", name: "Chelín keniano", en: "Kenyan shilling" },
  { code: "LKR", name: "Rupia de Sri Lanka", en: "Sri Lankan rupee" },
  { code: "NPR", name: "Rupia nepalí", en: "Nepalese rupee" },
  { code: "KHR", name: "Riel camboyano", en: "Cambodian riel" },
  { code: "JOD", name: "Dinar jordano", en: "Jordanian dinar" },
  { code: "QAR", name: "Riyal catarí", en: "Qatari riyal" },
  { code: "SAR", name: "Riyal saudí", en: "Saudi riyal" },
  { code: "GEL", name: "Lari georgiano", en: "Georgian lari" },
  { code: "RSD", name: "Dinar serbio", en: "Serbian dinar" },
  { code: "BOB", name: "Boliviano", en: "Bolivian boliviano" },
  { code: "GTQ", name: "Quetzal guatemalteco", en: "Guatemalan quetzal" },
  { code: "PYG", name: "Guaraní paraguayo", en: "Paraguayan guaraní" },
];

const CURRENCIES = [...DIVISAS_BCE, ...DIVISAS_MERCADO];

// Además de códigos son palabras: "SHOWER GEL 250" no son laris.
const CODIGOS_QUE_SON_PALABRA = new Set(["PEN", "MAD", "COP", "GEL", "BOB"]);

const esDeMercado = (code) => DIVISAS_MERCADO.some((c) => c.code === code);
const parDeMercado = (from, to) => esDeMercado(from) || esDeMercado(to);

// Las 30 del BCE siguen por la v1 aunque la v2 también las tenga: da otra cifra
// (1,1185 en vez de 1,1193) y las cuentas de antes no cuadrarían.
const API_V1 = "https://api.frankfurter.dev/v1";
const API_V2 = "https://api.frankfurter.dev/v2";

const urlTasa = (from, to) => (parDeMercado(from, to)
  ? `${API_V2}/rates?base=${from}&quotes=${to}`
  : `${API_V1}/latest?base=${from}&symbols=${to}`);

const urlTasaDia = (from, to, dia) => (parDeMercado(from, to)
  ? `${API_V2}/rates?date=${dia}&base=${from}&quotes=${to}`
  : `${API_V1}/${dia}?base=${from}&symbols=${to}`);

const urlSerie = (from, to, desde, hasta = "") => (parDeMercado(from, to)
  ? `${API_V2}/rates?from=${desde}${hasta ? `&to=${hasta}` : ""}&base=${from}&quotes=${to}`
  : `${API_V1}/${desde}..${hasta}?base=${from}&symbols=${to}`);

// Primero la que manda; la segunda, si la hay, solo añade las de mercado.
function urlsTodas(from, desde = null) {
  const v2 = (lista) => `${API_V2}/rates?${desde ? `from=${desde}&` : ""}base=${from}&quotes=${lista.map((c) => c.code).filter((c) => c !== from).join(",")}`;
  if (esDeMercado(from)) return [v2(CURRENCIES)];
  return [desde ? `${API_V1}/${desde}..?base=${from}` : `${API_V1}/latest?base=${from}`, v2(DIVISAS_MERCADO)];
}

// La v2 da una lista de filas y la v1 un objeto. Lo dejo todo como la v1, que es
// lo que espera el resto. Cada divisa puede venir de un día distinto: me quedo el último.
function aFormatoV1(datos, serie = false) {
  if (!Array.isArray(datos)) return datos;
  if (serie) {
    const rates = {};
    for (const { date, quote, rate } of datos) (rates[date] ??= {})[quote] = rate;
    return { rates };
  }
  return {
    date: datos.map((f) => f.date).sort().at(-1),
    rates: Object.fromEntries(datos.map((f) => [f.quote, f.rate])),
  };
}

function juntarTasas(principal, extra, serie = false) {
  const a = principal?.rates ?? {};
  const b = extra?.rates ?? {};
  if (!serie) return { ...a, ...b };
  return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((dia) => [dia, { ...a[dia], ...b[dia] }]));
}

// Si la v2 falla, las 30 de siempre siguen saliendo.
async function pedirTodas(from, desde, signal) {
  const pedir = async (url) => {
    const respuesta = await fetch(url, { signal });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    return aFormatoV1(await respuesta.json(), Boolean(desde));
  };
  const [principal, extra] = await Promise.allSettled(urlsTodas(from, desde).map(pedir));
  if (principal.status === "rejected") throw principal.reason;
  if (!principal.value?.rates || typeof principal.value.rates !== "object") throw new Error("Respuesta inesperada");
  return juntarTasas(principal.value, extra?.status === "fulfilled" ? extra.value : null, Boolean(desde));
}

const isValidCode = (code) => CURRENCIES.some((c) => c.code === code);

const nombreDe = (code) => {
  const divisa = CURRENCIES.find((c) => c.code === code);
  if (!divisa) return code;
  return idiomaActual() === "en" ? divisa.en : divisa.name;
};

// En inglés el decimal es el punto, pero mucha gente en Europa tiene el Chrome
// en inglés y escribe "12,50". Así que una coma sola es decimal, salvo que
// lleve tres cifras justas detrás ("1,000"), que entonces son miles.
function importeEnIngles(limpio) {
  const comas = (limpio.match(/,/g) || []).length;
  const puntos = (limpio.match(/\./g) || []).length;
  let normal;
  if (comas && puntos) {
    const decimal = limpio.lastIndexOf(".") > limpio.lastIndexOf(",") ? "." : ",";
    const miles = decimal === "." ? "," : ".";
    normal = limpio.split(miles).join("").replace(",", ".");
  } else if (comas === 1 && !/,\d{3}$/.test(limpio)) {
    normal = limpio.replace(",", ".");
  } else if (puntos > 1) {
    normal = limpio.replace(/\./g, "");
  } else {
    normal = limpio.replace(/,/g, "");
  }
  return normal;
}

function parseAmount(raw) {
  if (idiomaActual() === "en") {
    const limpio = raw.trim().replace(/[\s\u00A0]/g, "");
    if (limpio === "") return null;
    const value = Number(importeEnIngles(limpio));
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  // Ahora que el resultado se puede editar me llega ya formateado ("1.084,70"),
  // así que el punto de los miles hay que quitarlo antes de nada: sin esto,
  // "1.000" se leía como un 1.
  const cleaned = raw
    .trim()
    .replace(/\s/g, "")
    .replace(/\u00A0/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  if (cleaned === "") return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

// Acepto los signos que salen en un teclado de móvil o copiando de otro sitio,
// y la x como "por", que es como lo escribe todo el mundo.
const OPERADORES = { "+": "+", "-": "-", "−": "-", "*": "*", "×": "*", x: "*", X: "*", "/": "/", "÷": "/", ":": "/" };
const HAY_OPERACION = /[-+−*×xX/÷:()%]/;

// "2k" y "1,5m", como se escriben los precios de pisos y coches. La letra va
// pegada al número y sola: "2 km" no es nada. Y con la palabra, "20 mil" o
// "1,5 millones", que es como lo dice la gente. "miles" no, que son millas.
const MULTIPLOS = { k: 1e3, m: 1e6 };
const PALABRAS_MULTIPLO = "mill[oó]n(?:es)?|millions?|mil|thousands?";
const PALABRA_MULTIPLO = `${PALABRAS_MULTIPLO}|[km]`;
const HAY_MULTIPLO = new RegExp(`\\d\\s*(?:${PALABRA_MULTIPLO})(?![a-zñáéíóú])`, "i");
const LEER_MULTIPLO = new RegExp(`^\\s*(${PALABRA_MULTIPLO})(?![a-zñáéíóú])`, "i");
const multiplo = (palabra) => (/^(k|mil$|thousand)/i.test(palabra) ? MULTIPLOS.k : MULTIPLOS.m);

function trocear(texto) {
  const fichas = [];
  let i = 0;
  while (i < texto.length) {
    const c = texto[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    // Un número puede llevar espacios de miles ("1 000"); los números se
    // leen con parseAmount, así que "1.000,50" vale igual aquí que suelto.
    const num = texto.slice(i).match(/^\d[\d.,]*(?:[  ]\d[\d.,]*)*/);
    if (num) {
      const v = parseAmount(num[0]);
      if (v === null) return null;
      i += num[0].length;
      const letra = texto.slice(i).match(LEER_MULTIPLO);
      if (letra) i += letra[0].length;
      fichas.push({ tipo: "num", v: letra ? v * multiplo(letra[1]) : v });
    } else if (OPERADORES[c]) {
      fichas.push({ tipo: "op", v: OPERADORES[c] });
      i++;
    } else if (c === "(" || c === ")" || c === "%") {
      fichas.push({ tipo: c });
      i++;
    } else {
      return null;
    }
  }
  return fichas;
}

// Suma, resta, multiplicación, división, paréntesis y porcentajes, con la
// prioridad de siempre. Sin eval: lo que pegues en el campo no se ejecuta.
function evaluar(texto) {
  if (typeof texto !== "string") return null;
  if (!esOperacion(texto)) return parseAmount(texto);

  const fichas = trocear(texto);
  if (!fichas || fichas.length === 0) return null;
  let pos = 0;
  const es = (tipo, cuales) =>
    fichas[pos]?.tipo === tipo && (cuales === undefined || cuales.includes(fichas[pos].v));
  // Un porcentaje suelto vale su centésima; sumado o restado va sobre lo de antes.
  const valorDe = (t) => (t.pct ? t.v / 100 : t.v);

  function primario() {
    if (es("num")) return fichas[pos++].v;
    if (!es("(")) return null;
    pos++;
    const dentro = suma();
    if (!dentro || !es(")")) return null;
    pos++;
    return valorDe(dentro);
  }

  function factor() {
    if (es("op", "+-")) {
      const signo = fichas[pos++].v;
      const f = factor();
      return f && { v: signo === "-" ? -f.v : f.v, pct: f.pct };
    }
    const v = primario();
    if (v === null) return null;
    if (es("%")) {
      pos++;
      return { v, pct: true };
    }
    return { v, pct: false };
  }

  function producto() {
    let izq = factor();
    while (izq && es("op", "*/")) {
      const op = fichas[pos++].v;
      const der = factor();
      if (!der) return null;
      const a = valorDe(izq);
      const b = valorDe(der);
      izq = { v: op === "*" ? a * b : a / b, pct: false };
    }
    return izq;
  }

  function suma() {
    let izq = producto();
    while (izq && es("op", "+-")) {
      const op = fichas[pos++].v;
      const der = producto();
      if (!der) return null;
      const base = valorDe(izq);
      // "100 + 10 %" es 110, como en cualquier calculadora de bolsillo.
      const d = der.pct ? (base * der.v) / 100 : der.v;
      izq = { v: op === "+" ? base + d : base - d, pct: false };
    }
    return izq;
  }

  const r = suma();
  if (!r || pos !== fichas.length) return null;
  const valor = valorDe(r);
  return Number.isFinite(valor) && valor >= 0 ? valor : null;
}

// Mientras escribes "20+" la operación está a medias: cuento hasta el último
// número y cierro los paréntesis que falten, para que el resultado no salte a
// un guion con cada signo que tecleas.
function completar(texto) {
  const t = String(texto).replace(/[\s+\-−*×xX/÷:(]+$/, "");
  const abiertos = (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
  return abiertos > 0 ? t + ")".repeat(abiertos) : t;
}

function leerImporte(texto) {
  return evaluar(completar(quitarUnidad(texto).texto));
}

// En Estados Unidos los precios van por libra, onza o galón, y así no hay quien
// compare. "3,99/lb" vale 3,99 para todo; la unidad solo sirve para el precio
// por kilo o por litro.
const UNIDADES = {
  lb: { a: "kg", factor: 2.20462262 },
  oz: { a: "kg", factor: 35.2739619 },
  floz: { a: "l", factor: 33.8140227 },
  gal: { a: "l", factor: 1 / 3.78541178 },
  galuk: { a: "l", factor: 1 / 4.54609 },
};

const nombreUnidad = (unidad) => ({ floz: "fl oz", galuk: "gal UK" })[unidad] ?? unidad;

// El "fl oz" antes que el "oz", que si no se quedaría con la mitad. El galón
// inglés, con su "uk" detrás, como en la barra.
const HAY_UNIDAD = /\s*(?:\/|\bper\b|\bpor\b)?\s*(fl\.?\s*oz|lbs?|pounds?|libras?|oz|ounces?|onzas?|gal(?:lons?|ones|[oó]n)?(?:\s*\(?\s*(?:uk|imp(?:erial)?)\s*\)?)?)\.?\s*$/i;

function quitarUnidad(texto) {
  const t = String(texto ?? "");
  const m = t.match(HAY_UNIDAD);
  if (!m || m.index === 0) return { texto: t, unidad: null };
  const u = m[1].toLowerCase().replace(/[\s.]/g, "");
  const unidad = u.startsWith("fl") ? "floz" : /^(lb|pound|libra)/.test(u) ? "lb"
    : u.startsWith("gal") ? (/(uk|imp)/.test(u) ? "galuk" : "gal") : "oz";
  return { texto: t.slice(0, m.index), unidad };
}

function porUnidadMetrica(valor, unidad) {
  const u = UNIDADES[unidad];
  if (!u || !Number.isFinite(valor)) return null;
  return { valor: valor * u.factor, unidad: u.a };
}

function esOperacion(texto) {
  const t = String(texto).trim();
  return HAY_OPERACION.test(t) || HAY_MULTIPLO.test(t);
}

// Con las flechas en la cantidad: de uno en uno, o de diez con Shift. Los
// céntimos se quedan ("12,50" sube a "13,50") y de cero no baja.
function pasoCantidad(valor, sentido, grande = false) {
  const base = Number.isFinite(valor) ? valor : 0;
  const nuevo = Math.round((base + sentido * (grande ? 10 : 1)) * 100) / 100;
  return Math.max(nuevo, 0);
}

// Con Alt, de diez en diez veces: de 50 a 500, para pasar de un café a una
// cena sin teclear. Desde cero, multiplicar no haría nada, así que empieza en 10.
function pasoPorDiez(valor, sentido) {
  const base = Number.isFinite(valor) && valor > 0 ? valor : 0;
  if (base === 0) return sentido > 0 ? 10 : 0;
  return Math.round((sentido > 0 ? base * 10 : base / 10) * 100) / 100;
}

// La rueda del ratón da unos 100 por muesca, pero el trackpad manda montones de
// 2 o 3: los voy juntando y cada 100 es un paso. Hacia arriba sube. Si cambias
// de sentido, lo que llevabas hacia el otro lado no cuenta.
const RUEDA_PASO = 100;
function pasosRueda(acumulado, delta) {
  const total = Math.sign(acumulado) === -Math.sign(delta) ? delta : acumulado + delta;
  const pasos = Math.trunc(total / RUEDA_PASO);
  return { pasos: -pasos, resto: total - pasos * RUEDA_PASO };
}

// Con 100 yenes salen 0,57 EUR y el redondeo se come media cifra. Seis cifras
// de verdad bastan; si con dos decimales ya está, no hay nada que enseñar.
// Tres yenes son 0,0172 EUR: con dos decimales salía "0,02", y de uno, "0,01".
// Por debajo de diez céntimos, tres cifras que digan algo.
function decimalesConversion(valor) {
  const n = Math.abs(valor);
  if (!(n > 0) || n >= 0.1) return 2;
  return Math.min(2 - Math.floor(Math.log10(n)), 8);
}

const cifraConversion = (valor) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: decimalesConversion(valor) }).format(valor);

function cifraCompleta(valor) {
  if (!Number.isFinite(valor) || valor === 0) return null;
  const enteras = Math.max(Math.floor(Math.log10(Math.abs(valor))) + 1, 0);
  const completa = Number(valor.toPrecision(Math.max(6, enteras + 2)));
  if (completa === Math.round(valor * 100) / 100) return null;
  const decimales = Math.min(Math.max(String(completa).split(".")[1]?.length ?? 0, 2), 10);
  return { valor: completa, decimales };
}

// La cantidad que dejaste puesta, para encontrarla al volver. Redondeada al
// céntimo: escribiendo abajo sale de dividir por la tasa y trae mil decimales.
function leerCantidad(guardado) {
  if (!Number.isFinite(guardado) || guardado < 0) return null;
  return Math.round(guardado * 100) / 100;
}

// Fecha local en formato ISO. No uso toISOString() porque pasa a UTC y aquí,
// a partir de las dos de la tarde en verano, ya me daba el día siguiente.
function isoLocal(date) {
  const mes = String(date.getMonth() + 1).padStart(2, "0");
  const dia = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mes}-${dia}`;
}

function hoy() {
  return isoLocal(new Date());
}

// Con new Date(a, m, d + n) y no sumando milisegundos: el día del cambio de
// hora tiene 23 horas y me saltaba uno.
function sumarDiasIso(iso, n) {
  const [a, m, d] = iso.split("-").map(Number);
  return isoLocal(new Date(a, m - 1, d + n));
}

function mesVecino(anio, mes, paso) {
  const f = new Date(anio, mes - 1 + paso, 1);
  return { anio: f.getFullYear(), mes: f.getMonth() + 1 };
}

// El calendario de cristal: siempre seis semanas de lunes a domingo, que si
// no el panel cambia de alto al pasar de mes y el botón de la flecha se escapa.
function rejillaMes(anio, mes, { min = "", max = "", elegido = "", desde = "", hasta = "", hoyIso = hoy() } = {}) {
  const primero = new Date(anio, mes - 1, 1);
  const lunes = sumarDiasIso(isoLocal(primero), -((primero.getDay() + 6) % 7));
  // Un rango al revés (vuelta antes de la ida) no lo pinto: ya se queja el formulario.
  const conRango = Boolean(desde && hasta && desde <= hasta);
  return Array.from({ length: 42 }, (_, i) => {
    const iso = sumarDiasIso(lunes, i);
    return {
      iso,
      dia: Number(iso.slice(8)),
      fuera: Number(iso.slice(5, 7)) !== mes,
      apagado: Boolean((min && iso < min) || (max && iso > max)),
      hoy: iso === hoyIso,
      elegido: iso === elegido,
      enRango: conRango && iso >= desde && iso <= hasta,
      inicio: conRango && iso === desde,
      fin: conRango && iso === hasta,
    };
  });
}

// Si el mes entero queda fuera de min/max, la flecha no lleva a ninguna parte.
function mesConDias(anio, mes, min = "", max = "") {
  const primero = `${anio}-${String(mes).padStart(2, "0")}-01`;
  const ultimo = sumarDiasIso(isoLocal(new Date(anio, mes, 1)), -1);
  return !(max && primero > max) && !(min && ultimo < min);
}

// Con las flechas: se queda en el borde en vez de saltar a un día que no vale.
function moverDiaIso(iso, n, min = "", max = "") {
  const nuevo = sumarDiasIso(iso, n);
  if (min && nuevo < min) return min;
  if (max && nuevo > max) return max;
  return nuevo;
}

// El BCE saca las tasas una vez al día laborable, sobre las cuatro de la tarde.
// Guardo el día en que pedí los datos y los doy por buenos mientras siga siendo
// el mismo día: un TTL de horas me haría pedir de madrugada para nada.
// Si en pantalla estaba la guardada y llega otra, de otro día o con otro valor,
// lo enseño con una onda. Sin nada antes, o si es la misma, no hay nada que ver.
function tasaRenovada(antes, nueva) {
  if (!antes || !nueva) return false;
  return antes.date !== nueva.date || antes.rate !== nueva.rate;
}

function isFresh(entry) {
  return Boolean(entry) && entry.day === hoy();
}

// Sin tildes y en minúscula, para que "dolar" encuentre "Dólar" y "peso
// mexicano" no dependa de cómo lo escribas.
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Para marcar en la lista lo que has escrito. Comparo igual que filtrarDivisas,
// sin tildes ni mayúsculas, pero corto el texto de verdad: "dolar" marca "Dólar".
function trozosCoincidencia(texto, consulta, alPrincipio = false) {
  const q = normalizar(consulta.trim());
  const entero = [{ texto, marca: false }];
  if (!q) return entero;
  let plano = "";
  const origen = [];
  for (let i = 0; i < texto.length; i++) {
    for (const letra of normalizar(texto[i])) {
      plano += letra;
      origen.push(i);
    }
  }
  const desde = alPrincipio ? (plano.startsWith(q) ? 0 : -1) : plano.indexOf(q);
  if (desde < 0) return entero;
  const a = origen[desde];
  const b = origen[desde + q.length - 1] + 1;
  return [
    { texto: texto.slice(0, a), marca: false },
    { texto: texto.slice(a, b), marca: true },
    { texto: texto.slice(b), marca: false },
  ].filter((t) => t.texto);
}

function filtrarDivisas(consulta) {
  const q = normalizar(consulta.trim());
  if (q === "") return CURRENCIES;

  // El código primero: si escribes "usd" quieres el dólar arriba del todo, no
  // el peso uruguayo porque su nombre lleva una u.
  const porCodigo = [];
  const porNombre = [];
  const porPais = [];

  for (const divisa of CURRENCIES) {
    // Busco en los dos idiomas: "dollar" y "dólar" encuentran lo mismo.
    if (normalizar(divisa.code).startsWith(q)) porCodigo.push(divisa);
    else if ([divisa.name, divisa.en].some((n) => normalizar(n).includes(q))) porNombre.push(divisa);
    else if (paisQueCoincide(divisa.code, q)) porPais.push(divisa);
  }

  // Por el país, al final: "suiza" no lleva nada de "franco suizo".
  return [...porCodigo, ...porNombre, ...porPais];
}

// Los desplegables pequeños (comparar con, la divisa del tramo, mover a otro
// viaje) mientras escribes encima. Primero lo que empieza por lo escrito, luego
// lo que lo lleva dentro. Con una divisa busco también por su nombre en los dos
// idiomas, como en el de arriba: "yen" encuentra "🇯🇵 JPY".
function filtrarOpciones(opciones, consulta) {
  const q = normalizar(String(consulta ?? "").trim());
  if (!q) return opciones;
  const empiezan = [];
  const llevan = [];
  const porPais = [];
  for (const opcion of opciones) {
    const divisa = CURRENCIES.find((c) => c.code === opcion.valor);
    const textos = [opcion.valor, opcion.texto, divisa?.name, divisa?.en].filter(Boolean).map((t) => normalizar(String(t)));
    if (textos.some((t) => t.split(/[\s·,()-]+/).some((p) => p.startsWith(q)))) empiezan.push(opcion);
    else if (textos.some((t) => t.includes(q))) llevan.push(opcion);
    else if (divisa && paisQueCoincide(divisa.code, q)) porPais.push(opcion);
  }
  return [...empiezan, ...llevan, ...porPais];
}

// Dejo un margen a los lados y arriba: el trazo se pinta centrado sobre la
// línea, así que pegado al borde se le come la mitad.
const PAD_X = 1.5;
const PAD_Y = 3;

// La altura en el viewBox de 100x28 para un valor cualquiera de la serie. Va
// aparte porque la línea de la media también la necesita.
function alturaEn(values) {
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  const bottom = 28 - PAD_Y;
  const height = bottom - PAD_Y;
  // Si la tasa no se ha movido, span es 0: dibujamos una línea centrada.
  return (value) => (span === 0 ? 14 : bottom - ((value - min) / span) * height);
}

// Dónde cae cada valor en el viewBox de 100x28 del gráfico. Con otra divisa
// encima, la escala es la de las dos juntas, para que ninguna se salga.
function coordenadas(values, escala = values) {
  const stepX = (100 - PAD_X * 2) / (values.length - 1);
  const y = alturaEn(escala);
  return values.map((value, index) => ({ x: PAD_X + index * stepX, y: y(value) }));
}

// La línea y el área sombreada que queda por debajo.
function buildPaths(values) {
  return trazos(coordenadas(values));
}

function trazos(puntos) {
  const line = `M${puntos.map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join("L")}`;
  const area = `${line}L${(100 - PAD_X).toFixed(2)},28L${PAD_X.toFixed(2)},28Z`;
  return { line, area };
}

// Con varios años en el gráfico no se sabe dónde cae cada uno: una raya en el
// primer día publicado de cada año. Con uno solo, el tooltip ya lo dice.
function marcasDeAnio(puntos) {
  if (puntos.length < 2) return [];
  const primero = Number(puntos[0].fecha.slice(0, 4));
  const ultimo = Number(puntos[puntos.length - 1].fecha.slice(0, 4));
  if (ultimo - primero < 2) return [];
  const paso = (100 - PAD_X * 2) / (puntos.length - 1);
  const marcas = [];
  for (let i = 1; i < puntos.length; i += 1) {
    const anio = Number(puntos[i].fecha.slice(0, 4));
    if (anio !== Number(puntos[i - 1].fecha.slice(0, 4))) marcas.push({ anio, x: PAD_X + i * paso });
  }
  return marcas;
}

// Al cambiar de periodo una curva se convierte en la otra, y para mezclarlas
// tienen que tener los mismos puntos: 7 días contra 365 no casan uno a uno.
const PUNTOS_TRANSFORMAR = 120;

function remuestrear(puntos, n = PUNTOS_TRANSFORMAR) {
  const ultimo = puntos.length - 1;
  return Array.from({ length: n }, (_, i) => {
    const donde = (i / (n - 1)) * ultimo;
    const a = Math.floor(donde);
    const b = Math.min(a + 1, ultimo);
    const t = donde - a;
    return {
      x: puntos[a].x + (puntos[b].x - puntos[a].x) * t,
      y: puntos[a].y + (puntos[b].y - puntos[a].y) * t,
    };
  });
}

// A mitad de camino entre dos curvas ya remuestreadas. Frena al final, como
// los números que corren.
function curvaEnMedio(desde, hasta, t) {
  const avance = 1 - (1 - Math.min(Math.max(t, 0), 1)) ** 3;
  return trazos(desde.map((p, i) => ({ x: p.x + (hasta[i].x - p.x) * avance, y: p.y + (hasta[i].y - p.y) * avance })));
}

// Lo que mide la línea ya estirada en pantalla. Con non-scaling-stroke el guion
// de la animación va en píxeles, y getTotalLength da unidades del viewBox: se
// quedaba en 104 para una línea de 266 px y dejaba un hueco en medio.
function largoEnPantalla(puntos, ancho, alto) {
  const sx = ancho / 100;
  const sy = alto / 28;
  let total = 0;
  for (let i = 1; i < puntos.length; i++) {
    total += Math.hypot((puntos[i].x - puntos[i - 1].x) * sx, (puntos[i].y - puntos[i - 1].y) * sy);
  }
  return total;
}

// Por dónde va la punta de la línea mientras se dibuja: puntos a la misma
// distancia unos de otros medida en pantalla, como avanza el guion. Medido en
// el viewBox, en un gráfico tan apaisado iría a saltos en las subidas.
function recorridoEnPantalla(puntos, ancho, alto, pasos = 24) {
  if (puntos.length < 2) return puntos.slice();
  const sx = ancho / 100;
  const sy = alto / 28;
  const tramos = puntos.slice(1).map((p, i) => Math.hypot((p.x - puntos[i].x) * sx, (p.y - puntos[i].y) * sy));
  const total = tramos.reduce((a, b) => a + b, 0);
  let i = 0;
  let hecho = 0;
  return Array.from({ length: pasos + 1 }, (_, k) => {
    const falta = (total * k) / pasos;
    while (i < tramos.length - 1 && hecho + tramos[i] < falta) hecho += tramos[i++];
    const t = tramos[i] ? Math.min((falta - hecho) / tramos[i], 1) : 0;
    return { x: puntos[i].x + (puntos[i + 1].x - puntos[i].x) * t, y: puntos[i].y + (puntos[i + 1].y - puntos[i].y) * t };
  });
}

// Lo contrario de coordenadas: de una x del viewBox al punto más cercano.
function indiceCercano(x, total) {
  if (total < 2) return 0;
  const paso = (100 - PAD_X * 2) / (total - 1);
  const i = Math.round((x - PAD_X) / paso);
  return Math.min(Math.max(i, 0), total - 1);
}

// La otra divisa del gráfico, en la escala de la tuya: las dos salen del mismo
// punto, así lo que se ve es cuál ha subido más y no cuál vale más. Los días
// que una tiene y la otra no (algún festivo suelto) quedan en null.
function rebasarSerie(serie, otra) {
  if (!Array.isArray(serie) || !Array.isArray(otra)) return null;
  const porFecha = new Map(otra.filter((p) => p?.valor > 0).map((p) => [p.fecha, p.valor]));
  const base = serie.find((p) => porFecha.has(p.fecha) && p.valor > 0);
  if (!base) return null;
  const factor = base.valor / porFecha.get(base.fecha);
  const rebasada = serie.map((p) => (porFecha.has(p.fecha) ? porFecha.get(p.fecha) * factor : null));
  return rebasada.filter((v) => v !== null).length >= 2 ? rebasada : null;
}

// El mismo día del año anterior. El 29 de febrero se queda en el 28, que el
// Date de JavaScript lo pasaría al 1 de marzo.
function fechaHaceUnAnio(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  const dias = new Date(Date.UTC(a - 1, m, 0)).getUTCDate();
  return `${a - 1}-${String(m).padStart(2, "0")}-${String(Math.min(d, dias)).padStart(2, "0")}`;
}

// La tasa de hace un año para cada día del gráfico. Si ese día no hubo (fin de
// semana, festivo), la del último que hubo, hasta cuatro días antes: un año
// después los fines de semana caen en otros días y la línea saldría a trozos.
const HACE_ANIO_HUECO = 4;
const HACE_ANIO_PERIODOS = [7, 30, 90, 365];

function alinearAnioPasado(serie, anterior) {
  if (!Array.isArray(serie) || !Array.isArray(anterior)) return null;
  const buenas = anterior.filter((p) => p?.valor > 0 && typeof p.fecha === "string").sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  if (!buenas.length) return null;
  const alineada = serie.map((p) => {
    const quiero = fechaHaceUnAnio(p.fecha);
    let hallada = null;
    for (const b of buenas) {
      if (b.fecha > quiero) break;
      hallada = b;
    }
    if (!hallada) return null;
    const hueco = (Date.parse(quiero) - Date.parse(hallada.fecha)) / 864e5;
    return hueco <= HACE_ANIO_HUECO ? hallada.valor : null;
  });
  return alineada.filter((v) => v !== null).length >= 2 ? alineada : null;
}

// Lo de hoy contra lo de hace un año. Por debajo de una décima es lo mismo.
function textoHaceUnAnio(serie, alineada) {
  const antes = alineada?.findLast((v) => v !== null);
  const ahora = serie?.at(-1)?.valor;
  if (!(antes > 0) || !(ahora > 0)) return null;
  const cambio = ahora / antes - 1;
  const tasa = tasaLegible(antes);
  if (Math.abs(cambio) < 0.001) return { texto: tr("haceAnio.igual", { tasa }), cambio: 0 };
  const pct = numeros({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(cambio));
  return { texto: tr(cambio > 0 ? "haceAnio.mas" : "haceAnio.menos", { tasa, pct }), cambio };
}

// Cuánto ha subido cada una desde el primer día que tienen las dos.
function cambiosComparados(serie, rebasada) {
  const desde = rebasada?.findIndex((v) => v !== null) ?? -1;
  if (desde === -1) return null;
  const hasta = rebasada.findLastIndex((v) => v !== null);
  return {
    tuya: serie.at(-1).valor / serie[desde].valor - 1,
    otra: rebasada[hasta] / rebasada[desde] - 1,
  };
}

// La línea de la otra, que puede tener huecos: después de uno empieza otro trazo.
// La media móvil: cada día, la media de los últimos tantos. Con pocos días no
// tiene sentido; con muchos, una ventana larga, que si no copia la línea.
// Los primeros días, sin bastantes detrás, se quedan en hueco.
function ventanaMediaMovil(n) {
  if (n < 15) return 0;
  if (n < 45) return 5;
  if (n < 130) return 20;
  if (n < 600) return 50;
  return 200;
}

function mediaMovil(valores, ventana) {
  if (!(ventana > 1) || valores.length < ventana) return [];
  let suma = 0;
  return valores.map((v, i) => {
    suma += v;
    if (i >= ventana) suma -= valores[i - ventana];
    return i >= ventana - 1 ? suma / ventana : null;
  });
}

// Lo de hoy contra su media: por encima, la divisa de destino está cara.
function lecturaMediaMovil(valores) {
  const ventana = ventanaMediaMovil(valores.length);
  const media = mediaMovil(valores, ventana).at(-1);
  if (!(media > 0)) return null;
  return { ventana, media, sobre: valores.at(-1) / media - 1 };
}

function trazoConHuecos(rebasada, escala) {
  const stepX = (100 - PAD_X * 2) / (rebasada.length - 1);
  const y = alturaEn(escala);
  let d = "";
  let suelto = true;
  rebasada.forEach((v, i) => {
    if (v === null) {
      suelto = true;
      return;
    }
    d += `${suelto ? "M" : "L"}${(PAD_X + i * stepX).toFixed(2)},${y(v).toFixed(2)}`;
    suelto = false;
  });
  return d;
}

// Lo que se ha movido la tasa entre dos días del gráfico, al arrastrar sobre él.
// Da igual hacia qué lado arrastres: siempre del más antiguo al más nuevo.
function medirTramo(serie, a, b) {
  if (!Array.isArray(serie) || a === b) return null;
  const [i, j] = a < b ? [a, b] : [b, a];
  const desde = serie[i];
  const hasta = serie[j];
  if (!desde || !hasta || !(desde.valor > 0)) return null;
  return { i, j, desde, hasta, dias: diasEntre(desde.fecha, hasta.fecha), cambio: hasta.valor / desde.valor - 1 };
}

const diasEntre = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);

// "3 oct → 17 oct (14 días): ▲ 2,10 %". Con una cantidad puesta, lo que eso es
// en dinero: los mismos dólares te daban 18 euros más el día 17 que el 3.
function textoTramo(tramo, { cantidad = null, from = "", to = "" } = {}) {
  if (!tramo) return "";
  const pct = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(tramo.cambio) * 100);
  const flecha = tramo.cambio > 0 ? "▲" : tramo.cambio < 0 ? "▼" : "=";
  const partes = [tr("tramoGrafico.cambio", {
    desde: fechaCorta(tramo.desde.fecha), hasta: fechaCorta(tramo.hasta.fecha),
    dias: tr(tramo.dias === 1 ? "tramoGrafico.dia" : "tramoGrafico.dias", { n: tramo.dias }),
    cambio: `${flecha} ${tr("pct", { n: pct })}`,
  })];
  if (cantidad > 0 && from && to) {
    const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const dif = cantidad * (tramo.hasta.valor - tramo.desde.valor);
    const signo = dif > 0.005 ? "+" : dif < -0.005 ? "−" : "";
    partes.push(tr("tramoGrafico.dinero", { cantidad: `${dinero.format(cantidad)} ${from}`, dif: `${signo}${dinero.format(Math.abs(dif))} ${to}` }));
  }
  return partes.join(" · ");
}

// Si se repite el máximo me quedo con el primero; da igual cuál, pero que sea
// siempre el mismo para que la marca no salte al recargar.
function extremos(values) {
  let max = 0;
  let min = 0;
  values.forEach((v, i) => {
    if (v > values[max]) max = i;
    if (v < values[min]) min = i;
  });
  return { max, min };
}

// Mejor que tres de cada cuatro días del periodo es buen momento; peor que
// tres de cada cuatro, malo. Lo del medio no merece ni verde ni rojo.
const MOMENTO_UMBRAL = 0.75;

// Los empates cuentan medio: si no, con la tasa plana todo salía "mal momento".
function momento(values) {
  if (!Array.isArray(values) || values.length < 3) return null;
  const hoyV = values[values.length - 1];
  const antes = values.slice(0, -1);
  const media = values.reduce((suma, v) => suma + v, 0) / values.length;
  const peores = antes.reduce((n, v) => n + (v < hoyV ? 1 : v === hoyV ? 0.5 : 0), 0);
  const posicion = peores / antes.length;
  const veredicto = posicion >= MOMENTO_UMBRAL ? "bueno" : posicion <= 1 - MOMENTO_UMBRAL ? "malo" : "normal";
  return { media, diferencia: media ? (hoyV - media) / media : 0, posicion, veredicto };
}

// Qué día de la semana suele salir mejor. Cada día se compara con la media de
// su semana: si no, en un año que el dólar sube, ganaría el viernes por llegar
// el último. Con un mes salía un 0,7 % que era pura casualidad: dos meses mínimo.
const SEMANAS_MINIMAS = 8;
// Por debajo de un 0,05 % entre el mejor y el peor, da igual el día.
const DIA_IGUAL = 0.0005;

function mejorDiaSemana(serie) {
  if (!Array.isArray(serie)) return null;
  const semanas = new Map();
  for (const { fecha, valor } of serie) {
    if (!esIso(fecha) || !(valor > 0)) continue;
    const [a, m, d] = fecha.split("-").map(Number);
    const dia = new Date(a, m - 1, d).getDay();
    if (dia === 0 || dia === 6) continue;
    const lunes = isoLocal(new Date(a, m - 1, d - dia + 1));
    if (!semanas.has(lunes)) semanas.set(lunes, []);
    semanas.get(lunes).push({ dia, valor });
  }
  const llenas = [...semanas.values()].filter((s) => s.length >= 3);
  if (llenas.length < SEMANAS_MINIMAS) return null;
  const suma = [0, 0, 0, 0, 0, 0];
  const veces = [0, 0, 0, 0, 0, 0];
  for (const semana of llenas) {
    const media = semana.reduce((t, p) => t + p.valor, 0) / semana.length;
    for (const { dia, valor } of semana) {
      suma[dia] += (valor - media) / media;
      veces[dia] += 1;
    }
  }
  const porDia = [1, 2, 3, 4, 5].filter((d) => veces[d] > 0).map((dia) => ({ dia, media: suma[dia] / veces[dia] }));
  const mejor = porDia.reduce((a, b) => (b.media > a.media ? b : a));
  const peor = porDia.reduce((a, b) => (b.media < a.media ? b : a));
  const ventaja = mejor.media - peor.media;
  return { mejor: mejor.dia, peor: peor.dia, ventaja, igual: ventaja < DIA_IGUAL, semanas: llenas.length, porDia };
}

// Qué mes del año suele salir mejor, con los cinco años del gráfico. Cada mes se
// compara con la media de los doce que lo rodean (seis antes y seis después),
// que es como se le quita la tendencia a una serie para ver la estación: si no,
// en años de euro al alza ganaría siempre diciembre.
const MES_TASA_MINIMO = 24;
// Por debajo de medio punto entre el mejor y el peor, da igual el mes.
const MES_TASA_IGUAL = 0.005;
// Con cuatro o cinco datos por mes, entre el mejor y el peor de doce sale un 2 o
// un 3 % solo por azar. Si la diferencia no pasa de 4,6 veces el error de cada
// media (lo que separa al mejor del peor de doce al azar 19 de cada 20 veces),
// es casualidad y lo digo.
const MES_TASA_AZAR = 4.6;

function mejorMesTasa(serie) {
  if (!Array.isArray(serie)) return null;
  const porMes = new Map();
  for (const { fecha, valor } of serie) {
    if (!esIso(fecha) || !(valor > 0)) continue;
    const [a, m] = fecha.split("-").map(Number);
    const clave = a * 12 + (m - 1);
    const mes = porMes.get(clave) ?? { suma: 0, n: 0 };
    mes.suma += valor;
    mes.n += 1;
    porMes.set(clave, mes);
  }
  const media = (clave) => (porMes.has(clave) ? porMes.get(clave).suma / porMes.get(clave).n : null);
  const suma = Array(12).fill(0);
  const veces = Array(12).fill(0);
  const sueltos = Array.from({ length: 12 }, () => []);
  const anios = new Set();
  for (const clave of porMes.keys()) {
    const alrededor = [];
    for (let k = -6; k <= 6; k += 1) alrededor.push(media(clave + k));
    if (alrededor.some((v) => v === null)) continue;
    // Los dos de las puntas cuentan medio: así son doce meses justos, centrados.
    const centrada = (alrededor[0] / 2 + alrededor.slice(1, 12).reduce((t, v) => t + v, 0) + alrededor[12] / 2) / 12;
    suma[clave % 12] += media(clave) / centrada - 1;
    sueltos[clave % 12].push(media(clave) / centrada - 1);
    veces[clave % 12] += 1;
    anios.add(Math.floor(clave / 12));
  }
  const cuantos = veces.reduce((t, n) => t + n, 0);
  if (cuantos < MES_TASA_MINIMO || veces.some((n) => n === 0)) return null;
  const meses = suma.map((s, mes) => ({ mes, media: s / veces[mes] }));
  const mejor = meses.reduce((a, b) => (b.media > a.media ? b : a));
  const peor = meses.reduce((a, b) => (b.media < a.media ? b : a));
  const ventaja = mejor.media - peor.media;
  const dispersion = sueltos.reduce((t, lista, mes) => t + lista.reduce((u, v) => u + (v - meses[mes].media) ** 2, 0), 0);
  const error = Math.sqrt(dispersion / Math.max(cuantos - 12, 1)) / Math.sqrt(cuantos / 12);
  const azar = ventaja < MES_TASA_AZAR * error;
  return { mejor: mejor.mes, peor: peor.mes, ventaja, igual: ventaja < MES_TASA_IGUAL || azar, azar, anios: anios.size, meses };
}

// Enero es el 0, como getMonth().
const nombreMesTasa = (mes) => fechas({ month: "long" }).format(new Date(2026, mes, 15));

function textoMesTasa(r) {
  const pct = porCiento(numeros({ maximumFractionDigits: 1 }).format(r.ventaja * 100));
  if (r.igual && r.azar && r.ventaja >= MES_TASA_IGUAL) return tr("mesTasa.azar", { anios: r.anios, pct });
  if (r.igual) return tr("mesTasa.igual", { anios: r.anios });
  return tr("mesTasa.mejor", { mes: nombreMesTasa(r.mejor), peor: nombreMesTasa(r.peor), pct });
}

// Lunes es el 1, como getDay(). El 5 de enero de 2026 fue lunes.
const nombreDiaSemana = (dia) => fechas({ weekday: "long" }).format(new Date(2026, 0, 4 + dia));

function textoDiaSemana(r) {
  if (r.igual) return tr("semana.igual", { semanas: r.semanas });
  const pct = porCiento(numeros({ maximumFractionDigits: 2 }).format(r.ventaja * 100));
  return tr("semana.mejor", { dia: nombreDiaSemana(r.mejor), peor: nombreDiaSemana(r.peor), pct });
}

const porCiento = (n) => tr("pct", { n });

// Dónde puede estar la tasa dentro de un mes, sacado de cuánto se ha movido en
// el periodo del gráfico: 8 de cada 10 veces dentro de la franja. No es una
// previsión, es lo que te juegas si esperas. Con menos de 20 tasas el cálculo
// no vale nada.
const ABANICO_MINIMO = 20;
const ABANICO_DIAS = 30;
// El 1,2816 es el que deja un 10 % por cada lado en una normal.
const ABANICO_Z = 1.2816;

function abanicoTasa(serie) {
  if (!Array.isArray(serie)) return null;
  const buenos = serie.filter((p) => esIso(p?.fecha) && p.valor > 0);
  if (buenos.length < ABANICO_MINIMO) return null;
  const saltos = buenos.slice(1).map((p, i) => Math.log(p.valor / buenos[i].valor));
  const media = saltos.reduce((a, b) => a + b, 0) / saltos.length;
  const sigma = Math.sqrt(saltos.reduce((a, b) => a + (b - media) ** 2, 0) / (saltos.length - 1));
  // Las del BCE no publican en fin de semana y otras sí: cuántas tasas caben en
  // un mes lo dicen las propias fechas.
  const dias = diasHasta(buenos[buenos.length - 1].fecha, buenos[0].fecha) - 1;
  if (!(dias > 0)) return null;
  const pasos = (ABANICO_DIAS * saltos.length) / dias;
  const ancho = ABANICO_Z * sigma * Math.sqrt(pasos);
  const actual = buenos[buenos.length - 1].valor;
  return { actual, bajo: actual * Math.exp(-ancho), alto: actual * Math.exp(ancho), pct: Math.exp(ancho) - 1 };
}

// Dónde suele estar la tasa: el periodo en barras, de la más baja a la más alta, y
// cada una con los días que pasó ahí. Con menos de un mes son cuatro días sueltos.
const REPARTO_MINIMO = 15;
const REPARTO_BARRAS = 14;

function repartoTasa(serie, barras = REPARTO_BARRAS) {
  if (!Array.isArray(serie)) return null;
  const buenos = serie.filter((p) => esIso(p?.fecha) && p.valor > 0);
  if (buenos.length < REPARTO_MINIMO) return null;
  const valores = buenos.map((p) => p.valor);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  // Las que van fijas al dólar casi no se mueven: todo sería una barra.
  if ((max - min) / max < 0.0005) return null;
  // En un mes hay veintipico días: con catorce barras saldrían huecos sin sentido.
  const n = Math.min(barras, Math.max(6, Math.floor(buenos.length / 3)));
  const ancho = (max - min) / n;
  const donde = (v) => Math.min(n - 1, Math.floor((v - min) / ancho));
  const lista = Array.from({ length: n }, (_, i) => ({ desde: min + i * ancho, hasta: min + (i + 1) * ancho, dias: 0 }));
  for (const v of valores) lista[donde(v)].dias += 1;
  const mas = Math.max(...lista.map((b) => b.dias));
  return { barras: lista, total: buenos.length, mas, moda: lista.findIndex((b) => b.dias === mas), hoy: donde(valores.at(-1)) };
}

function textoReparto(r, i = null) {
  const b = r.barras[i ?? r.moda];
  const datos = { desde: tasaLegible(b.desde), hasta: tasaLegible(b.hasta), dias: b.dias, pct: porCiento(Math.round((b.dias / r.total) * 100)) };
  if (i !== null) return tr(b.dias === 1 ? "reparto.barraUn" : "reparto.barra", datos);
  return tr(r.hoy === r.moda ? "reparto.hoyAhi" : r.hoy > r.moda ? "reparto.hoyMas" : "reparto.hoyMenos", datos);
}

// El año en cuadritos: una columna por semana y cada día según lo que subió o
// bajó desde la tasa anterior. Los tonos van contra el día que hace el 90 %, que
// con un solo susto los demás se quedaban todos pálidos.
const CUADRITOS_TONOS = 3;

function cuadritosTasa(serie) {
  if (!Array.isArray(serie)) return null;
  const dias = [];
  let antes = null;
  serie.forEach(({ fecha, valor }, i) => {
    if (!esIso(fecha) || !(valor > 0)) return;
    const cambio = antes === null ? null : (valor - antes) / antes;
    dias.push({ i, fecha, cambio, sentido: sentidoDe(cambio) });
    antes = valor;
  });
  const movidos = dias.filter((d) => d.sentido !== "igual");
  if (!movidos.length) return null;
  const saltos = movidos.map((d) => Math.abs(d.cambio)).sort((a, b) => a - b);
  const tope = saltos[Math.floor((saltos.length - 1) * 0.9)];
  const porFecha = new Map(dias.map((d) => [d.fecha, {
    ...d, nivel: d.sentido === "igual" ? 0 : Math.min(CUADRITOS_TONOS, Math.ceil((Math.abs(d.cambio) / tope) * CUADRITOS_TONOS)),
  }]));
  const deLaSemana = (fecha) => (new Date(`${fecha}T12:00`).getDay() + 6) % 7;
  // Las del BCE no tienen fin de semana: dos filas vacías no pintan nada.
  const filas = dias.some((d) => deLaSemana(d.fecha) > 4) ? 7 : 5;
  const [a, m, d] = dias[0].fecha.split("-").map(Number);
  const lunes = d - deLaSemana(dias[0].fecha);
  const ultimo = dias.at(-1).fecha;
  const semanas = [];
  const meses = [];
  for (let s = 0; isoLocal(new Date(a, m - 1, lunes + s * 7)) <= ultimo; s += 1) {
    const semana = Array.from({ length: filas }, (_, f) => isoLocal(new Date(a, m - 1, lunes + s * 7 + f)));
    // El mes se escribe en la semana en la que cae su día 1.
    const uno = isoLocal(new Date(a, m - 1, lunes + s * 7 + 6)).slice(0, 7);
    if (s > 0 && uno !== isoLocal(new Date(a, m - 1, lunes + s * 7 - 1)).slice(0, 7)) meses.push({ semana: s, mes: uno });
    semanas.push(semana.map((fecha) => porFecha.get(fecha) ?? null));
  }
  return {
    semanas, filas, meses,
    suben: movidos.filter((x) => x.sentido === "sube").length,
    bajan: movidos.filter((x) => x.sentido === "baja").length,
    mayor: movidos.reduce((x, y) => (Math.abs(y.cambio) > Math.abs(x.cambio) ? y : x)),
  };
}

// "▲ 0,42 %": la flecha ya dice el lado, así que el número va sin signo.
function textoCuadrito({ cambio, sentido }) {
  if (cambio === null) return "";
  const pct = porCiento(numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(cambio) * 100));
  return `${{ sube: "▲", baja: "▼", igual: "=" }[sentido]} ${pct}`;
}

// Las tasas con los decimales de la línea de arriba, para que se puedan comparar.
function cifraTasa(valor) {
  const decimales = valor >= 1 ? 4 : Math.min(Math.max(4, 3 - Math.floor(Math.log10(valor))), 8);
  return numeros({ minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(valor);
}

function textoAbanico(r, { cantidad, from, to } = {}) {
  if (!r) return null;
  const pct = porCiento(numeros({ maximumFractionDigits: 1 }).format(r.pct * 100));
  const rango = tr("abanico.rango", { bajo: cifraTasa(r.bajo), alto: cifraTasa(r.alto), pct });
  if (!(cantidad > 0) || !from || !to) return { rango, dinero: "" };
  return {
    rango,
    dinero: tr("abanico.dinero", {
      cantidad: `${cifraConversion(cantidad)} ${from}`,
      bajo: cifraConversion(cantidad * r.bajo),
      alto: `${cifraConversion(cantidad * r.alto)} ${to}`,
    }),
  };
}

function textoMomento(m, dias, from, to) {
  const pct = Math.abs(m.diferencia * 100);
  const cuanto = porCiento(numeros({ maximumFractionDigits: 1 }).format(pct));
  const detalle = pct < 0.05
    ? tr("momento.enLaMedia")
    : tr(m.diferencia > 0 ? "momento.sobre" : "momento.bajo", { pct: cuanto });
  const periodo = dias === 365 ? tr("momento.anio")
    : dias > 365 ? tr("momento.anios", { n: Math.round(dias / 365) })
      : tr("momento.dias", { dias });
  const explicacion = tr("momento.explicacion", { pct: porCiento(Math.round(m.posicion * 100)), periodo, from, to });
  return { titulo: tr(`momento.${m.veredicto}`), detalle, explicacion };
}


// new Date("2026-09-29") lo lee como medianoche en UTC, y en América eso
// todavía es el día 28. Montándola a mano sale el día que pone.
// Con el gráfico de un año, "3 oct" puede ser de este o del pasado: el año solo
// cuando no es el de ahora, que si no sobra.
function fechaCorta(iso, anoActual = new Date().getFullYear()) {
  const [a, m, d] = iso.split("-").map(Number);
  const opciones = a === anoActual
    ? { day: "numeric", month: "short" }
    : { day: "numeric", month: "short", year: "numeric" };
  return fechas(opciones).format(new Date(a, m - 1, d)).replace(".", "");
}

// En días, que es lo que pide la API. El año son 365 y no "un año atrás
// exacto": los bisiestos dan igual para un gráfico.
const RANGOS = [7, 30, 90, 365, 1825];
const RANGO_POR_DEFECTO = 30;

function leerRango(guardado) {
  return RANGOS.includes(guardado) ? guardado : RANGO_POR_DEFECTO;
}

// De los cinco años vuelve a la semana, como un dial.
function siguienteRango(dias) {
  return RANGOS[(RANGOS.indexOf(leerRango(dias)) + 1) % RANGOS.length];
}

// El primer día que publicó el BCE; antes la API contesta "not found".
const FECHA_MINIMA = "1999-01-04";

function fechaLarga(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return fechas({ weekday: "short", day: "numeric", month: "short", year: "numeric" })
    .format(new Date(a, m - 1, d))
    .replace(".", "");
}

// Domingo de Pascua, con el algoritmo de siempre (el de Meeus). Hace falta
// por el Viernes Santo y el Lunes de Pascua, que el BCE no publica.
function domingoDePascua(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}

// Los días que el BCE publica tasas: laborables menos los festivos de TARGET.
function hayTasaEl(fecha) {
  const semana = fecha.getDay();
  if (semana === 0 || semana === 6) return false;
  const md = `${fecha.getMonth() + 1}-${fecha.getDate()}`;
  if (["1-1", "5-1", "12-25", "12-26"].includes(md)) return false;
  const pascua = domingoDePascua(fecha.getFullYear()).getTime();
  const dia = 86400000;
  const t = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()).getTime();
  // Con Math.round por el cambio de hora, que cae justo por esas fechas.
  const desdePascua = Math.round((t - pascua) / dia);
  return desdePascua !== -2 && desdePascua !== 1;
}

// Cuántos días con tasa ha habido entre la que tengo y hoy, sin contar hoy:
// la de hoy sale por la tarde y por la mañana es normal no tenerla. Con
// alguno ya me he perdido una publicación.
function tasaVieja(fecha, hoyIso = hoy()) {
  if (!esIso(fecha) || fecha >= hoyIso) return null;
  const [a, m, d] = fecha.split("-").map(Number);
  let dias = 0;
  for (let dia = new Date(a, m - 1, d + 1); isoLocal(dia) < hoyIso; dia.setDate(dia.getDate() + 1)) {
    if (hayTasaEl(dia)) dias++;
    if (dias > 60) break;
  }
  return dias > 0 ? { fecha, dias } : null;
}

// El BCE las publica sobre las cuatro de la tarde de Fráncfort. Lo paso a tu
// hora: desde México, "16:00" sería mentira. Miro qué hora es allí a mediodía
// UTC y así me sale si están en horario de verano o no.
function horaBce(fechaIso) {
  const [a, m, d] = fechaIso.split("-").map(Number);
  const mediodia = Date.UTC(a, m - 1, d, 12);
  const alli = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "numeric", hourCycle: "h23" }).format(mediodia));
  return new Date(mediodia + (16 - alli) * 3600000);
}

// La hora de allí va por una ciudad de cada divisa. En Indonesia pongo Bali y
// no Yakarta: es adonde va casi todo el mundo, y lleva una hora más.
const ZONAS = {
  VND: ["Asia/Ho_Chi_Minh", "Hanói", "Hanoi"], ARS: ["America/Argentina/Buenos_Aires", "Buenos Aires", "Buenos Aires"],
  MAD: ["Africa/Casablanca", "Rabat", "Rabat"], PEN: ["America/Lima", "Lima", "Lima"],
  COP: ["America/Bogota", "Bogotá", "Bogotá"], CLP: ["America/Santiago", "Santiago", "Santiago"],
  EGP: ["Africa/Cairo", "El Cairo", "Cairo"], AED: ["Asia/Dubai", "Dubái", "Dubai"],
  TWD: ["Asia/Taipei", "Taipéi", "Taipei"], UYU: ["America/Montevideo", "Montevideo", "Montevideo"],
  CRC: ["America/Costa_Rica", "San José", "San José"], DOP: ["America/Santo_Domingo", "Santo Domingo", "Santo Domingo"],
  TND: ["Africa/Tunis", "Túnez", "Tunis"], KES: ["Africa/Nairobi", "Nairobi", "Nairobi"],
  LKR: ["Asia/Colombo", "Colombo", "Colombo"], NPR: ["Asia/Kathmandu", "Katmandú", "Kathmandu"],
  KHR: ["Asia/Phnom_Penh", "Nom Pen", "Phnom Penh"], JOD: ["Asia/Amman", "Amán", "Amman"],
  QAR: ["Asia/Qatar", "Doha", "Doha"], SAR: ["Asia/Riyadh", "Riad", "Riyadh"],
  GEL: ["Asia/Tbilisi", "Tiflis", "Tbilisi"], RSD: ["Europe/Belgrade", "Belgrado", "Belgrade"],
  BOB: ["America/La_Paz", "La Paz", "La Paz"], GTQ: ["America/Guatemala", "Guatemala", "Guatemala City"],
  PYG: ["America/Asuncion", "Asunción", "Asunción"],
  EUR: ["Europe/Paris", "París", "Paris"], USD: ["America/New_York", "Nueva York", "New York"],
  GBP: ["Europe/London", "Londres", "London"], JPY: ["Asia/Tokyo", "Tokio", "Tokyo"],
  CHF: ["Europe/Zurich", "Zúrich", "Zurich"], CAD: ["America/Toronto", "Toronto", "Toronto"],
  AUD: ["Australia/Sydney", "Sídney", "Sydney"], CNY: ["Asia/Shanghai", "Pekín", "Beijing"],
  MXN: ["America/Mexico_City", "Ciudad de México", "Mexico City"], BRL: ["America/Sao_Paulo", "São Paulo", "São Paulo"],
  SEK: ["Europe/Stockholm", "Estocolmo", "Stockholm"], NOK: ["Europe/Oslo", "Oslo", "Oslo"],
  DKK: ["Europe/Copenhagen", "Copenhague", "Copenhagen"], PLN: ["Europe/Warsaw", "Varsovia", "Warsaw"],
  TRY: ["Europe/Istanbul", "Estambul", "Istanbul"], CZK: ["Europe/Prague", "Praga", "Prague"],
  HKD: ["Asia/Hong_Kong", "Hong Kong", "Hong Kong"], HUF: ["Europe/Budapest", "Budapest", "Budapest"],
  IDR: ["Asia/Makassar", "Bali", "Bali"], ILS: ["Asia/Jerusalem", "Tel Aviv", "Tel Aviv"],
  INR: ["Asia/Kolkata", "Nueva Delhi", "New Delhi"], ISK: ["Atlantic/Reykjavik", "Reikiavik", "Reykjavik"],
  KRW: ["Asia/Seoul", "Seúl", "Seoul"], MYR: ["Asia/Kuala_Lumpur", "Kuala Lumpur", "Kuala Lumpur"],
  NZD: ["Pacific/Auckland", "Auckland", "Auckland"], PHP: ["Asia/Manila", "Manila", "Manila"],
  RON: ["Europe/Bucharest", "Bucarest", "Bucharest"], SGD: ["Asia/Singapore", "Singapur", "Singapore"],
  THB: ["Asia/Bangkok", "Bangkok", "Bangkok"], ZAR: ["Africa/Johannesburg", "Johannesburgo", "Johannesburg"],
};

// "cd año 2570" o "cd reiwa 9": el año de allí en el nuestro, para una caducidad o
// un tique. Tailandia va 543 por delante y Taiwán cuenta desde 1911.
const ANIO_TAILANDIA = 543;
const ANIO_TAIWAN = 1911;
// [el año de antes de empezar, cuántos duró]. De Reiwa aún no se sabe.
const ERAS = { reiwa: [2018, 60], heisei: [1988, 31], showa: [1925, 64] };
// Tailandia empieza el año en enero solo desde 1941: de antes no me fío.
const TAILANDIA_DESDE = 2484;
const TAILANDIA_HASTA = 2700;
const HAY_ANIO_ALLI = /^\s*(?:(?:año|ano|year)\s+)?(?:(reiwa|heisei|showa|minguo|roc)\s+)?(?:(\d{1,2})[/.-](\d{1,2})[/.-])?(\d{1,4})\s*$/i;

function leerAnioAlli(texto) {
  const t = String(texto ?? "").normalize("NFC");
  const m = t.match(HAY_ANIO_ALLI);
  if (!m) return null;
  const era = m[1]?.toLowerCase() ?? null;
  const n = Number(m[4]);
  const conPalabra = /^\s*(?:año|ano|year)\s/i.test(t);
  let r = null;
  if (era === "minguo" || era === "roc") r = n >= 1 && n <= 200 ? { de: "taiwan", anio: n + ANIO_TAIWAN } : null;
  else if (era) r = n >= 1 && n <= ERAS[era][1] ? { de: era, anio: n + ERAS[era][0] } : null;
  else if (n >= TAILANDIA_DESDE && n <= TAILANDIA_HASTA) r = { de: "tailandia", anio: n - ANIO_TAILANDIA };
  else if (conPalabra && !m[2] && n >= 100 && n <= 200) r = { de: "taiwan", anio: n + ANIO_TAIWAN };
  else if (conPalabra && !m[2] && n >= 1941 && n <= 2150) r = { de: "aqui", anio: n };
  if (!r) return null;
  // "2570" a secas es una cantidad.
  if (!conPalabra && !era && !m[2]) return null;
  if (!m[2]) return { ...r, n, fecha: null };
  // En Tailandia, el día primero; con las eras delante no va así y no adivino.
  if (era) return null;
  const [dia, mes] = [Number(m[2]), Number(m[3])];
  const d = new Date(r.anio, mes - 1, dia);
  if (d.getMonth() !== mes - 1 || d.getDate() !== dia) return null;
  return { ...r, n, fecha: `${r.anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}` };
}

// Un año nuestro, en los suyos. La era cambia a mitad de año: digo la que queda.
function aniosDeAlli(anio) {
  const [era] = Object.entries(ERAS).find(([, [antes]]) => anio > antes) ?? [];
  return { tailandia: anio + ANIO_TAILANDIA, era, enEra: era ? anio - ERAS[era][0] : null, taiwan: anio - ANIO_TAIWAN };
}

function textoAnioAlli(leido, anoActual = new Date().getFullYear()) {
  if (!leido) return "";
  const nombre = (era) => era[0].toUpperCase() + era.slice(1);
  if (leido.de === "aqui") {
    const { tailandia, era, enEra, taiwan } = aniosDeAlli(leido.anio);
    return `📅 ${tr("anioAlli.aqui", { anio: leido.anio, tailandia, era: nombre(era), enEra, taiwan })}`;
  }
  const suyo = ERAS[leido.de] ? tr("anioAlli.era", { era: nombre(leido.de), n: leido.n }) : tr(`anioAlli.${leido.de}`, { n: leido.n });
  if (leido.fecha) {
    const [a, mes, d] = leido.fecha.split("-").map(Number);
    return `📅 ${suyo} = ${fechas({ day: "numeric", month: "long", year: "numeric" }).format(new Date(a, mes - 1, d))}`;
  }
  const partes = [`${suyo} = ${leido.anio}`];
  const dif = leido.anio - anoActual;
  if (dif === 0) partes.push(tr("anioAlli.este"));
  else if (dif === 1) partes.push(tr("anioAlli.que"));
  else if (dif === -1) partes.push(tr("anioAlli.pasado"));
  return `📅 ${partes.join(" · ")}`;
}

// Dónde está cada una de esas ciudades (latitud, longitud), para "cd sol".
const COORDENADAS = {
  VND: [21.03, 105.85], ARS: [-34.6, -58.38], MAD: [34.02, -6.84], PEN: [-12.05, -77.04], COP: [4.71, -74.07],
  CLP: [-33.45, -70.67], EGP: [30.04, 31.24], AED: [25.2, 55.27], TWD: [25.03, 121.57], UYU: [-34.9, -56.16],
  CRC: [9.93, -84.08], DOP: [18.49, -69.93], TND: [36.81, 10.18], KES: [-1.29, 36.82], LKR: [6.93, 79.86],
  NPR: [27.72, 85.32], KHR: [11.56, 104.92], JOD: [31.95, 35.93], QAR: [25.29, 51.53], SAR: [24.71, 46.68],
  GEL: [41.72, 44.79], RSD: [44.79, 20.45], BOB: [-16.5, -68.15], GTQ: [14.63, -90.51], PYG: [-25.26, -57.58],
  EUR: [48.86, 2.35], USD: [40.71, -74.01], GBP: [51.51, -0.13], JPY: [35.68, 139.69], CHF: [47.38, 8.54],
  CAD: [43.65, -79.38], AUD: [-33.87, 151.21], CNY: [39.9, 116.41], MXN: [19.43, -99.13], BRL: [-23.55, -46.63],
  SEK: [59.33, 18.07], NOK: [59.91, 10.75], DKK: [55.68, 12.57], PLN: [52.23, 21.01], TRY: [41.01, 28.98],
  CZK: [50.08, 14.44], HKD: [22.32, 114.17], HUF: [47.5, 19.04], IDR: [-8.65, 115.22], ILS: [32.09, 34.78],
  INR: [28.61, 77.21], ISK: [64.15, -21.94], KRW: [37.57, 126.98], MYR: [3.14, 101.69], NZD: [-36.85, 174.76],
  PHP: [14.6, 120.98], RON: [44.43, 26.1], SGD: [1.35, 103.82], THB: [13.76, 100.5], ZAR: [-26.2, 28.05],
};

// Amanecer y puesta de sol de un día, en milisegundos UTC. Es la ecuación del
// amanecer de toda la vida: se va un par de minutos, que para saber hasta
// cuándo hay luz sobra. Cerca del polo puede no salir o no ponerse.
function solDelDia(lat, lon, fechaIso) {
  const rad = Math.PI / 180;
  const [a, m, d] = fechaIso.split("-").map(Number);
  const juliano = Date.UTC(a, m - 1, d) / 86400000 + 2440587.5;
  const n = Math.ceil(juliano - 2451545 + 0.0008);
  const medio = n - lon / 360;
  const anomalia = (357.5291 + 0.98560028 * medio) % 360;
  const centro = 1.9148 * Math.sin(anomalia * rad) + 0.02 * Math.sin(2 * anomalia * rad) + 0.0003 * Math.sin(3 * anomalia * rad);
  const longitud = (anomalia + centro + 180 + 102.9372) % 360;
  const mediodia = 2451545 + medio + 0.0053 * Math.sin(anomalia * rad) - 0.0069 * Math.sin(2 * longitud * rad);
  const declinacion = Math.asin(Math.sin(longitud * rad) * Math.sin(23.4397 * rad));
  const coseno = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(declinacion)) / (Math.cos(lat * rad) * Math.cos(declinacion));
  if (coseno > 1) return { noche: true };
  if (coseno < -1) return { dia: true };
  const angulo = Math.acos(coseno) / rad / 360;
  const aMs = (j) => Math.round((j - 2440587.5) * 86400000);
  return { sale: aMs(mediodia - angulo), pone: aMs(mediodia + angulo) };
}

// La luna de verdad: el ángulo va de 0 (nueva) a 360, con 180 en la llena. Es
// la fórmula corta de Meeus, que se va unos minutos.
const FASES_LUNA = ["nueva", "creciente", "cuarto", "gibosa", "llena", "gibosaMengua", "cuartoMengua", "menguante"];

function faseLuna(ahora = new Date()) {
  const rad = Math.PI / 180;
  const t = (Number(ahora) / 86400000 + 2440587.5 - 2451545) / 36525;
  const d = 297.8501921 + 445267.1114034 * t;
  const sol = 357.5291092 + 35999.0502909 * t;
  const luna = 134.9633964 + 477198.8675055 * t;
  const sen = (grados) => Math.sin(grados * rad);
  const crudo = d + 6.289 * sen(luna) - 2.1 * sen(sol) + 1.274 * sen(2 * d - luna) + 0.658 * sen(2 * d) + 0.214 * sen(2 * luna) + 0.11 * sen(d);
  const angulo = ((crudo % 360) + 360) % 360;
  // Las cuatro con nombre propio duran su día; lo demás es ir creciendo o menguando.
  const cuarto = Math.round(angulo / 90);
  const justa = Math.abs(angulo - cuarto * 90) < 6.1;
  return { angulo, luz: (1 - Math.cos(angulo * rad)) / 2, fase: FASES_LUNA[justa ? (cuarto % 4) * 2 : Math.floor(angulo / 90) * 2 + 1] };
}

// El trozo iluminado, para un círculo de radio r en el centro. En el sur la
// luna se ve al revés.
function dibujoLuna(angulo, r, alSur = false) {
  const lado = (angulo < 180) !== alSur ? 1 : 0;
  const ancho = Math.round(Math.abs(Math.cos(angulo * Math.PI / 180)) * r * 100) / 100;
  const media = angulo > 90 && angulo < 270 ? lado : 1 - lado;
  return `M0 ${-r}A${r} ${r} 0 0 ${lado} 0 ${r}A${ancho} ${r} 0 0 ${media} 0 ${-r}Z`;
}

const textoLuna = ({ fase, luz }) => tr("luna.titulo", { fase: tr(`luna.${fase}`), pct: Math.round(luz * 100) });

// "cd sol": a qué hora amanece y anochece hoy en la ciudad de la divisa, con
// la hora de allí, y cuántas horas de luz hay.
const HAY_SOL = /^\s*(?:sol|luz|amanecer|atardecer|anochecer|sunrise|sunset|daylight|sun)(?:\s+([a-z]{3}))?\s*$/i;

function leerSol(texto) {
  const m = String(texto ?? "").match(HAY_SOL);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoSol(code, ahora = new Date()) {
  const zona = ZONAS[code];
  const donde = COORDENADAS[code];
  if (!zona || !donde) return "";
  const ciudad = idiomaActual() === "en" ? zona[2] : zona[1];
  const fecha = new Intl.DateTimeFormat("en-CA", { timeZone: zona[0], year: "numeric", month: "2-digit", day: "2-digit" }).format(ahora);
  const sol = solDelDia(donde[0], donde[1], fecha);
  const cabeza = `${banderaDivisa(code)} ${ciudad}`;
  if (sol.noche) return `${cabeza} · 🌑 ${tr("sol.noche")}`;
  if (sol.dia) return `${cabeza} · ☀️ ${tr("sol.dia")}`;
  const hora = (ms) => new Intl.DateTimeFormat(localeActual(), { timeZone: zona[0], hour: "numeric", minute: "2-digit" }).format(ms);
  const minutos = Math.round((sol.pone - sol.sale) / 60000);
  return `${cabeza} · 🌅 ${hora(sol.sale)} · 🌇 ${hora(sol.pone)} · ${tr("sol.luz", { h: Math.floor(minutos / 60), min: minutos % 60 })}`;
}

// Los minutos que va la zona por delante de UTC en ese momento, con su horario
// de verano si lo tiene.
function desfase(zona, ahora) {
  const partes = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: zona, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
  }).formatToParts(ahora).map((p) => [p.type, Number(p.value)]));
  const comoUtc = Date.UTC(partes.year, partes.month - 1, partes.day, partes.hour, partes.minute);
  return Math.round((comoUtc - Math.floor(ahora / 60000) * 60000) / 60000);
}

// De noche (de diez a siete) allí estará casi todo cerrado.
const esNoche = (h) => h >= 22 || h < 7;

// El color del fondo según la hora de allí. El amanecer y el atardecer los
// dejo en tres horas fijas: con la puesta de sol de verdad habría que saber la latitud.
function momentoDelDia(horas) {
  if (!Number.isInteger(horas) || horas < 0 || horas > 23) return null;
  if (horas >= 6 && horas < 9) return "amanecer";
  if (horas >= 9 && horas < 18) return "dia";
  if (horas >= 18 && horas < 21) return "atardecer";
  return "noche";
}

// Los colores de la bandera de cada divisa, para teñir las manchas del fondo.
// Sin el blanco, que en claro no se ve y en oscuro sale gris. Del euro, la de la UE.
const COLORES_BANDERA = {
  EUR: ["#003399", "#FFCC00"], USD: ["#B22234", "#3C3B6E"], GBP: ["#C8102E", "#012169"],
  JPY: ["#BC002D"], CHF: ["#DA291C"], CAD: ["#D80621"], AUD: ["#00008B", "#E4002B"],
  CNY: ["#EE1C25", "#FFDE00"], MXN: ["#006847", "#CE1126"], BRL: ["#009C3B", "#FFDF00", "#002776"],
  SEK: ["#006AA7", "#FECC00"], NOK: ["#BA0C2F", "#00205B"], DKK: ["#C8102E"], PLN: ["#DC143C"],
  TRY: ["#E30A17"], CZK: ["#11457E", "#D7141A"], HKD: ["#DE2910"], HUF: ["#CE2939", "#477050"],
  IDR: ["#CE1126"], ILS: ["#0038B8"], INR: ["#FF9933", "#138808", "#000080"],
  ISK: ["#02529C", "#DC1E35"], KRW: ["#CD2E3A", "#0047A0"], MYR: ["#CC0001", "#010066", "#FFCC00"],
  NZD: ["#00247D", "#CC142B"], PHP: ["#0038A8", "#CE1126", "#FCD116"], RON: ["#002B7F", "#FCD116", "#CE1126"],
  SGD: ["#EF3340"], THB: ["#A51931", "#2D2A4A"], ZAR: ["#007749", "#FFB612", "#DE3831"],
  VND: ["#DA251D", "#FFCD00"], ARS: ["#74ACDF", "#F6B40E"], MAD: ["#C1272D", "#006233"],
  PEN: ["#D91023"], COP: ["#FCD116", "#003893", "#CE1126"], CLP: ["#0039A6", "#D52B1E"],
  EGP: ["#CE1126", "#C09300"], AED: ["#00732F", "#FF0000"], TWD: ["#FE0000", "#000095"],
  UYU: ["#0038A8", "#FCD116"], CRC: ["#002B7F", "#CE1126"], DOP: ["#002D62", "#CE1126"],
  TND: ["#E70013"], KES: ["#BB0000", "#006600"], LKR: ["#8D153A", "#FFBE29", "#00534E"],
  NPR: ["#DC143C", "#003893"], KHR: ["#032EA1", "#E00025"], JOD: ["#CE1126", "#007A3D"],
  QAR: ["#8A1538"], SAR: ["#006C35"], GEL: ["#FF0000"], RSD: ["#C6363C", "#0C4076"],
  BOB: ["#D52B1E", "#F9E300", "#007934"], GTQ: ["#4997D0"], PYG: ["#D52B1E", "#0038A8"],
};

// El contraste de la WCAG entre dos colores #rrggbb: de 1 (iguales) a 21
// (negro y blanco). Para comprobar la paleta de alto contraste con números.
function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

// El título de la bienvenida lleva los colores de tu bandera, pero el azul
// marino de muchas sobre el fondo oscuro no se leía. Cada color se va mezclando
// con blanco (o con negro, en claro) hasta tener contraste de sobra para letra
// grande: 3 es lo mínimo y con 3,5 se lee sin esfuerzo.
const AURORA_CONTRASTE = 3.5;

function mezclarHex(a, b, t) {
  const canal = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  return `#${[1, 3, 5].map((i) => Math.round(canal(a, i) + (canal(b, i) - canal(a, i)) * t).toString(16).padStart(2, "0")).join("")}`;
}

function legibleSobre(hex, fondo, minimo = AURORA_CONTRASTE) {
  const hacia = luminancia(fondo) < 0.5 ? "#ffffff" : "#000000";
  for (let paso = 0; paso <= 20; paso++) {
    const color = mezclarHex(hex, hacia, paso / 20);
    if (contraste(color, fondo) >= minimo) return color;
  }
  return hacia;
}

const auroraBandera = (code, fondo) => (COLORES_BANDERA[code] ?? []).map((c) => legibleSobre(c, fondo));

// Uno por mancha, y la cuarta siempre del cielo. Las banderas de un solo color
// tiñen una mancha y dejan las otras como estaban, que todo rojo era demasiado.
function manchasBandera(code) {
  const colores = COLORES_BANDERA[code] ?? [];
  return [0, 1, 2].map((i) => colores[i] ?? null);
}

// A diferencia de horaAlli, aquí sí cuenta la misma hora que la tuya: el cielo
// se pinta igual. Sin ciudad para la divisa, el tuyo.
function cieloAlli(code, ahora = new Date(), local = -new Date(ahora).getTimezoneOffset()) {
  const zona = ZONAS[code];
  const minutos = zona ? desfase(zona[0], ahora) : local;
  return momentoDelDia(new Date(Number(ahora) + minutos * 60000).getUTCHours());
}

// Si allí es la misma hora que aquí no digo nada. El día va como -1, 0 o 1
// respecto al tuyo.
function horaAlli(code, ahora = new Date(), local = -new Date(ahora).getTimezoneOffset()) {
  const zona = ZONAS[code];
  if (!zona) return null;
  const suyo = desfase(zona[0], ahora);
  if (suyo === local) return null;
  const alli = new Date(Number(ahora) + suyo * 60000);
  const aqui = new Date(Number(ahora) + local * 60000);
  const dia = Math.sign(Date.UTC(alli.getUTCFullYear(), alli.getUTCMonth(), alli.getUTCDate())
    - Date.UTC(aqui.getUTCFullYear(), aqui.getUTCMonth(), aqui.getUTCDate()));
  return {
    ciudad: idiomaActual() === "en" ? zona[2] : zona[1],
    horas: alli.getUTCHours(),
    minutos: alli.getUTCMinutes(),
    diferencia: suyo - local,
    dia,
  };
}

// "cd 15:00 pst": la hora de una llamada o un vuelo, en la tuya. Las siglas que
// se ven en los correos y en las webs. CST y IST son de varios sitios: me quedo
// con Chicago y con India, que son las que más salen.
const SIGLAS_ZONA = {
  pst: "America/Los_Angeles", pdt: "America/Los_Angeles", pt: "America/Los_Angeles",
  mst: "America/Denver", mdt: "America/Denver", mt: "America/Denver",
  cst: "America/Chicago", cdt: "America/Chicago", ct: "America/Chicago",
  est: "America/New_York", edt: "America/New_York", et: "America/New_York",
  gmt: "UTC", utc: "UTC", bst: "Europe/London", cet: "Europe/Paris", cest: "Europe/Paris",
  eet: "Europe/Athens", eest: "Europe/Athens", jst: "Asia/Tokyo", kst: "Asia/Seoul",
  ist: "Asia/Kolkata", hkt: "Asia/Hong_Kong", sgt: "Asia/Singapore", ict: "Asia/Bangkok",
  wib: "Asia/Jakarta", aest: "Australia/Sydney", aedt: "Australia/Sydney",
  nzst: "Pacific/Auckland", nzdt: "Pacific/Auckland", brt: "America/Sao_Paulo",
};

// Con dos puntos, am/pm o la h: "15 usd" es dinero, no las tres de la tarde.
const HORA_SUELTA = /^(\d{1,2})(?:(?::|h)(\d{2})|(h))?\s*(am|pm)?$/;

// Como lo escriben las webs y los correos: "3 p.m. ET", "noon (EST)",
// "Eastern Time", "3–4pm EST". Lo dejo en la forma corta de siempre.
const ZONAS_LARGAS = [
  [/central european (?:summer )?time/g, "cet"], [/eastern(?: standard| daylight)?(?: time)?/g, "et"],
  [/pacific(?: standard| daylight)?(?: time)?/g, "pt"], [/central(?: standard| daylight)?(?: time)?/g, "ct"],
  [/mountain(?: standard| daylight)?(?: time)?/g, "mt"],
];

function normalizarHora(texto) {
  let t = String(texto ?? "").toLowerCase().replace(/[\u00a0\u202f]/g, " ").replace(/\s+/g, " ").trim();
  t = t.replace(/\b([ap])\.\s?m\.?/g, "$1m").replace(/\b(?:noon|mediod[ií]a)\b/g, "12pm").replace(/\b(?:midnight|medianoche)\b/g, "12am");
  for (const [re, corta] of ZONAS_LARGAS) t = t.replace(re, corta);
  // Los paréntesis fuera, que la tarjeta ya se come el de cierre: "3pm (est".
  return t.replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
}

function leerHoraSuelta(texto) {
  const m = texto.match(HORA_SUELTA);
  return m && { h: Number(m[1]), min: Number(m[2] ?? 0), marca: m[2] !== undefined || Boolean(m[3]), ampm: m[4] };
}

function aVeinticuatro(hora, ampm) {
  let { h } = hora;
  if (ampm && (h < 1 || h > 12)) return null;
  if (ampm) h = (h % 12) + (ampm === "pm" ? 12 : 0);
  return h > 23 || hora.min > 59 ? null : { h, min: hora.min };
}

// "utc+2", "gmt-5", "utc+5:30": un desfase fijo, sin horario de verano.
function zonaDeSigla(sigla) {
  const fijo = sigla.match(/^(?:utc|gmt) ?([+-−]) ?(\d{1,2})(?::?(\d{2}))?$/);
  if (fijo) {
    const min = (Number(fijo[2]) * 60 + Number(fijo[3] ?? 0)) * (fijo[1] === "+" ? 1 : -1);
    if (Math.abs(min) > 14 * 60) return null;
    return { fijo: min, nombre: sigla.replace(/\s/g, "").replace("−", "-").toUpperCase() };
  }
  const code = sigla.toUpperCase();
  if (SIGLAS_ZONA[sigla]) return { zona: SIGLAS_ZONA[sigla], nombre: code };
  if (ZONAS[code]) return { zona: ZONAS[code][0], nombre: ZONAS[code][idiomaActual() === "en" ? 2 : 1] };
  return null;
}

function leerHoraZona(texto) {
  let t = normalizarHora(texto);
  // "10am et (pt)" o "et (est)": dos zonas seguidas, manda la primera.
  const pareja = t.match(/^(.*) ([a-z]{2,4}) ([a-z]{2,4})$/);
  if (pareja && zonaDeSigla(pareja[2]) && zonaDeSigla(pareja[3])) t = `${pareja[1]} ${pareja[2]}`;
  const m = t.match(/^(.+?) ?((?:utc|gmt) ?[+-−] ?\d{1,2}(?::?\d{2})?|[a-z]{2,4})$/);
  if (!m) return null;
  const donde = zonaDeSigla(m[2]);
  if (!donde) return null;
  // "3–4pm" o "15:00-16:00": el am/pm del final vale para las dos.
  const [uno, dos, ...sobra] = m[1].trim().split(/ ?[-–—] ?| to | a /);
  if (sobra.length) return null;
  const desde = leerHoraSuelta(uno);
  const hasta = dos === undefined ? null : leerHoraSuelta(dos);
  if (!desde || (dos !== undefined && !hasta)) return null;
  if (!desde.marca && !desde.ampm && !hasta?.marca && !hasta?.ampm) return null;
  const inicio = aVeinticuatro(desde, desde.ampm ?? hasta?.ampm);
  const fin = hasta && aVeinticuatro(hasta, hasta.ampm ?? desde.ampm);
  if (!inicio || (hasta && !fin)) return null;
  const zona = "fijo" in donde ? { fijo: donde.fijo } : { zona: donde.zona };
  return { ...inicio, ...zona, nombre: donde.nombre, ...(fin ? { hasta: fin } : {}) };
}

// Con el horario de verano de hoy allí; si justo cambia esa noche, puede bailar una hora.
function convertirHoraZona({ h, min, zona, fijo }, ahora = new Date(), local = -new Date(ahora).getTimezoneOffset()) {
  const total = h * 60 + min - (fijo ?? desfase(zona, ahora)) + local;
  const dia = Math.floor(total / 1440);
  const resto = total - dia * 1440;
  return { h: Math.floor(resto / 60), min: resto % 60, dia };
}

function textoHoraZona(leido, ahora = new Date(), local = -new Date(ahora).getTimezoneOffset()) {
  if (!leido) return "";
  const hhmm = (h, m) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const aqui = convertirHoraZona(leido, ahora, local);
  const dia = aqui.dia === 0 ? "" : ` (${tr(aqui.dia > 0 ? "horaZona.manana" : "horaZona.ayer")})`;
  if (leido.hasta) {
    const fin = convertirHoraZona({ ...leido, ...leido.hasta }, ahora, local);
    return `${hhmm(leido.h, leido.min)}–${hhmm(leido.hasta.h, leido.hasta.min)} ${leido.nombre} = 🕐 ${hhmm(aqui.h, aqui.min)}–${hhmm(fin.h, fin.min)} ${tr("horaZona.tuya")}${dia}`;
  }
  return `${hhmm(leido.h, leido.min)} ${leido.nombre} = 🕐 ${hhmm(aqui.h, aqui.min)} ${tr("horaZona.tuya")}${dia}`;
}

// "+7 h", "−6 h", "+5 h 30". El menos es el de verdad, no un guion.
function textoDiferencia(min) {
  const signo = min < 0 ? "−" : "+";
  const h = Math.floor(Math.abs(min) / 60);
  const m = Math.abs(min) % 60;
  if (h === 0) return `${signo}${m} min`;
  return m ? `${signo}${h} h ${m}` : `${signo}${h} h`;
}

// "cd llamar a casa": cuándo pillas despiertos a los de casa sin trasnochar tú.
// "cd llamar" a secas ya era el prefijo.
const HAY_LLAMADA = /^\s*(?:(?:llamar|llamada|telefonear)\s+(?:a\s+)?(?:mi\s+)?casa|call(?:ing)?\s+home)(?:\s+([a-z]{3}))?\s*$/i;
const DESPIERTOS = { desde: 9 * 60, hasta: 22 * 60 };

function leerLlamada(texto) {
  const m = String(texto ?? "").match(HAY_LLAMADA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

// Los ratos del día de allí, en minutos, en que es buena hora en los dos sitios.
// dif, lo que va casa por delante. Con mucha diferencia salen dos.
function ratosParaLlamar(dif) {
  const buena = (min) => min >= DESPIERTOS.desde && min < DESPIERTOS.hasta;
  const ratos = [];
  for (let min = 0; min < 1440; min += 15) {
    if (!buena(min) || !buena((((min + dif) % 1440) + 1440) % 1440)) continue;
    const ultimo = ratos.at(-1);
    if (ultimo?.hasta === min) ultimo.hasta = min + 15;
    else ratos.push({ desde: min, hasta: min + 15 });
  }
  return ratos;
}

// Tu casa es la hora del ordenador; si ya la cambió al aterrizar, la de tu divisa.
function textoLlamada(code, casa = null, ahora = new Date(), local = -new Date(ahora).getTimezoneOffset()) {
  const zona = ZONAS[code];
  if (!zona) return "";
  const alli = desfase(zona[0], ahora);
  const suya = local === alli && ZONAS[casa] ? desfase(ZONAS[casa][0], ahora) : local;
  const cabeza = `${banderaDivisa(code)} 📞 ${idiomaActual() === "en" ? zona[2] : zona[1]}`;
  if (suya === alli) return `${cabeza} · ${tr("llamada.igual")}`;
  const hora = (min) => new Intl.DateTimeFormat(localeActual(), { timeZone: "UTC", hour: "numeric", minute: "2-digit" }).format((((min % 1440) + 1440) % 1440) * 60000);
  const dif = suya - alli;
  const ratos = ratosParaLlamar(dif);
  const lista = ratos.map((r) => tr("llamada.rato", {
    alli: `${hora(r.desde)}–${hora(r.hasta)}`, casa: `${hora(r.desde + dif)}–${hora(r.hasta + dif)}`,
  })).join(tr("llamada.o"));
  const minuto = (((Math.floor(ahora / 60000) + alli) % 1440) + 1440) % 1440;
  const puedes = ratos.some((r) => minuto >= r.desde && minuto < r.hasta);
  return `${cabeza} · ${lista} · ${tr(puedes ? "llamada.ahoraSi" : "llamada.ahoraNo", { hora: hora(minuto + dif) })}`;
}

// "cd cambio de hora": cuándo cambian la hora allí y en casa, y si te pilla en
// el viaje, que es cuando llegas tarde a una visita o llamas a las siete.
const HAY_CAMBIO_HORA = /^\s*(?:cambios?\s+(?:de\s+)?hora(?:rio)?|horario\s+de\s+(?:verano|invierno)|hora\s+de\s+verano|dst|daylight\s+saving(?:\s+time)?|clocks?\s+change)(?:\s+([a-z]{3}))?\s*$/i;

function leerCambioHora(texto) {
  const m = String(texto ?? "").match(HAY_CAMBIO_HORA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !ZONAS[code] ? null : { code };
}

// Los cambios de una zona entre dos momentos. Salto de semana en semana, que
// dos cambios nunca van tan juntos, y luego afino al minuto.
function cambiosDeHora(zona, desde, hasta) {
  const semana = 7 * 86400000;
  const cambios = [];
  let t = Number(desde);
  let antes = desfase(zona, t);
  while (t < hasta) {
    const siguiente = Math.min(t + semana, Number(hasta));
    const luego = desfase(zona, siguiente);
    if (luego !== antes) {
      let lo = t;
      let hi = siguiente;
      while (hi - lo > 60000) {
        const medio = lo + Math.floor((hi - lo) / 120000) * 60000;
        if (desfase(zona, medio) === antes) lo = medio;
        else hi = medio;
      }
      cambios.push({ cuando: hi, antes, despues: luego });
    }
    t = siguiente;
    antes = luego;
  }
  return cambios;
}

const isoEnZona = (ms, zona) => new Intl.DateTimeFormat("en-CA", { timeZone: zona, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);

// "1 h" o "30 min", sin signo: el sentido ya lo dice el verbo.
function cuantoCambia(min) {
  const m = Math.abs(min);
  return m % 60 ? `${m} min` : `${m / 60} h`;
}

// El primer cambio durante el viaje que mueve la diferencia con casa. Si
// adelantáis los dos el mismo día, como dentro de Europa, no te enteras.
function cambioEnViaje(code, viaje, { ahora = new Date(), casa = Intl.DateTimeFormat().resolvedOptions().timeZone } = {}) {
  const zona = ZONAS[code]?.[0];
  if (!zona || zona === casa || !esIso(viaje?.desde)) return null;
  const hasta = esIso(viaje.hasta) ? viaje.hasta : viaje.desde;
  const fin = Date.parse(`${hasta}T23:59:00Z`) + 86400000;
  if (fin < ahora) return null;
  const dif = (t) => desfase(zona, t) - desfase(casa, t);
  const cambio = [...cambiosDeHora(zona, ahora, fin), ...cambiosDeHora(casa, ahora, fin)]
    .sort((a, b) => a.cuando - b.cuando)
    .find((c) => {
      const d = isoEnZona(c.cuando, zona);
      return d >= viaje.desde && d <= hasta && dif(c.cuando - 60000) !== dif(c.cuando);
    });
  return cambio ? { cuando: cambio.cuando, zona, antes: dif(cambio.cuando - 60000), despues: dif(cambio.cuando) } : null;
}

const diaCambioHora = (ms, zona) => fechas({ timeZone: zona, weekday: "short", day: "numeric", month: "short" })
  .format(ms).replace(/\./g, "").replace(",", "");

function textoCambioHora(code, { ahora = new Date(), casa = Intl.DateTimeFormat().resolvedOptions().timeZone, viaje = null } = {}) {
  const zona = ZONAS[code];
  if (!zona) return "";
  const ciudad = idiomaActual() === "en" ? zona[2] : zona[1];
  const fin = Number(ahora) + 370 * 86400000;
  const alli = cambiosDeHora(zona[0], ahora, fin);
  const hora = (c) => new Intl.DateTimeFormat(localeActual(), { timeZone: "UTC", hour: "numeric", minute: "2-digit" }).format(c.cuando + c.antes * 60000);
  const frase = (c, z, quien) => tr(`cambioHora.${quien}.${c.despues > c.antes ? "adelanta" : "atrasa"}`, {
    cuanto: cuantoCambia(c.despues - c.antes), dia: diaCambioHora(c.cuando, z), hora: hora(c),
  });
  const partes = [alli[0] ? `${ciudad}: ${frase(alli[0], zona[0], "alli")}` : tr("cambioHora.nunca", { ciudad })];
  if (casa !== zona[0]) {
    const mio = cambiosDeHora(casa, ahora, fin)[0];
    partes.push(mio ? frase(mio, casa, "casa") : tr("cambioHora.casaNunca"));
  }
  const enViaje = cambioEnViaje(code, viaje, { ahora, casa });
  if (enViaje) partes.push(`⚠️ ${textoCambioEnViaje(enViaje)}`);
  return `${banderaDivisa(code)} 🕐 ${partes.join(" · ")}`;
}

const textoCambioEnViaje = (c) => tr("cambioHora.viaje", {
  dia: diaCambioHora(c.cuando, c.zona), antes: textoDiferencia(c.antes), despues: textoDiferencia(c.despues),
});

// Para el anillo del pie: cuánto del camino entre la tasa que tengo y la
// siguiente ha pasado ya, de 0 a 1. Un viernes a las 17:00 el anillo apenas ha
// empezado: la siguiente es la del lunes.
function avanceHastaProxima(fechaIso, ahora = Date.now()) {
  const proxima = proximaTasa(fechaIso, ahora);
  if (!proxima) return null;
  const desde = horaBce(fechaIso).getTime();
  const total = proxima.getTime() - desde;
  if (!(total > 0)) return null;
  return Math.min(1, Math.max(0, (ahora - desde) / total));
}

const relojDe = ({ horas, minutos }) => `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;

function tituloHoraAlli(h) {
  const dia = h.dia > 0 ? tr("alli.manana") : h.dia < 0 ? tr("alli.ayer") : "";
  return tr("alli.titulo", { ciudad: h.ciudad, hora: relojDe(h), dia, dif: textoDiferencia(h.diferencia) });
}

const horaCorta = (instante) => fechas({ hour: "numeric", minute: "2-digit" }).format(instante);

// "BCE hoy 16:00" en vez de la fecha en ISO, que nadie lee así.
function textoActualizado(fechaIso, ahora = Date.now()) {
  if (!esIso(fechaIso)) return "";
  const instante = horaBce(fechaIso);
  const dia = nombreDia(isoLocal(instante), isoLocal(new Date(ahora))).toLocaleLowerCase();
  return tr("actualizado", { cuando: `${dia} ${horaCorta(instante)}` });
}

// La siguiente que publicará: el primer día con tasa después de la que tengo
// cuya hora aún no ha pasado. Con diez días sobra hasta para la Semana Santa.
function proximaTasa(fechaIso, ahora = Date.now()) {
  if (!esIso(fechaIso)) return null;
  const [a, m, d] = fechaIso.split("-").map(Number);
  for (let mas = 1; mas <= 10; mas += 1) {
    const dia = new Date(a, m - 1, d + mas);
    if (!hayTasaEl(dia)) continue;
    const instante = horaBce(isoLocal(dia));
    if (instante.getTime() > ahora) return instante;
  }
  return null;
}

function textoProximaTasa(instante, ahora = Date.now()) {
  if (!instante) return "";
  const hora = horaCorta(instante);
  const dia = isoLocal(instante);
  const hoyIso = isoLocal(new Date(ahora));
  const [a, m, d] = hoyIso.split("-").map(Number);
  if (dia === hoyIso) return tr("bce.proximaHoy", { hora });
  if (dia === isoLocal(new Date(a, m - 1, d + 1))) return tr("bce.proximaManana", { hora });
  return tr("bce.proximaDia", { hora, dia: fechas({ weekday: "long" }).format(instante) });
}

// "del lunes" si es de esta semana, que se entiende mejor; si no, la fecha.
function textoTasaVieja(fecha, hoyIso = hoy()) {
  const [a, m, d] = fecha.split("-").map(Number);
  const desde = diasHasta(hoyIso, fecha) - 1;
  const dia = desde < 7
    ? fechas({ weekday: "long" }).format(new Date(a, m - 1, d))
    : fechaCorta(fecha, Number(hoyIso.slice(0, 4)));
  return tr("vieja.chip", { dia });
}

// El Date se traga el 30 de febrero y lo pasa a marzo, así que compruebo que
// al montarla sigue siendo el mismo día.
function fechaValida(iso, hoyIso = hoy()) {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [a, m, d] = iso.split("-").map(Number);
  const fecha = new Date(a, m - 1, d);
  if (fecha.getFullYear() !== a || fecha.getMonth() !== m - 1 || fecha.getDate() !== d) return false;
  return iso >= FECHA_MINIMA && iso <= hoyIso;
}

// Del 31 de marzo un mes atrás es el 28 (o 29) de febrero, no el 3 de marzo.
function mesesAtras(iso, meses) {
  const [a, m, d] = iso.split("-").map(Number);
  const fecha = new Date(a, m - 1 - meses, 1);
  const ultimo = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDate();
  fecha.setDate(Math.min(d, ultimo));
  return isoLocal(fecha);
}

// El día de un punto del gráfico, para abrirlo en la pestaña del día. Pasa por
// fechaValida porque esa pestaña no acepta otra cosa.
function diaDelGrafico(serie, indice, hoyIso = hoy()) {
  const fecha = Array.isArray(serie) ? serie[indice]?.fecha : undefined;
  return fechaValida(fecha, hoyIso) ? fecha : null;
}

const FECHAS_RAPIDAS = [
  { meses: 1, clave: "fecha.1" },
  { meses: 6, clave: "fecha.6" },
  { meses: 12, clave: "fecha.12" },
];

function leerFecha(guardado, hoyIso = hoy()) {
  return fechaValida(guardado, hoyIso) ? guardado : mesesAtras(hoyIso, 1);
}

// Cuánto ha cambiado desde entonces lo mismo que tenías.
function cambioDesde(antes, ahora) {
  if (!Number.isFinite(antes) || !Number.isFinite(ahora) || antes <= 0) return null;
  return (ahora - antes) / antes;
}

// Los fines de semana y festivos la API da la del último día con tasa.
function notaDiaHabil(pedida, real) {
  if (!real || real === pedida) return "";
  return tr("fecha.otroDia", { fecha: fechaLarga(real) });
}

function startDateFor(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return isoLocal(date);
}
