// Sacar las cosas fuera (CSV, copiar, pegar) y los detalles del popup: sonidos,
// animaciones y la insignia del icono.

// El Excel en español separa con punto y coma y lee "12,50"; en inglés, coma y
// "12.50". Si no casan, abre todo en una columna.
const separadorCsv = () => (separadorDecimal() === "," ? ";" : ",");
const numeroCsv = (n) => n.toFixed(2).replace(".", separadorDecimal());

// Comillas solo si hacen falta. Y un concepto que empiece por "=" o "+" lo
// toma Excel por una fórmula: con la comilla simple delante se queda en texto.
function celdaCsv(valor) {
  let texto = String(valor ?? "");
  if (/^[=+\-@]/.test(texto)) texto = `'${texto}`;
  return new RegExp(`["\\r\\n${separadorCsv()}]`).test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}

function filasCsv(cabecera, filas) {
  return [cabecera, ...filas].map((celdas) => celdas.map(celdaCsv).join(separadorCsv())).join("\r\n");
}

const horaLocal = (cuando) => {
  const d = new Date(cuando);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// Los números sin formatear (sin "EUR" pegado ni miles): en la hoja se suman.
function csvHistorial(lista) {
  return filasCsv(
    [tr("csv.fecha"), tr("csv.hora"), tr("csv.cantidad"), tr("csv.de"), tr("csv.resultado"), tr("csv.a")],
    lista.map((e) => [isoLocal(new Date(e.cuando)), horaLocal(e.cuando), numeroCsv(e.cantidad), e.from, textoParaCopiar(e.resultado), e.to]),
  );
}

// Del más antiguo al último: en una hoja de gastos se lee así, al revés que en el popup.
const cabeceraGastosCsv = () => [tr("csv.fecha"), tr("csv.hora"), tr("csv.concepto"), tr("csv.categoria"), tr("csv.cantidad"), tr("csv.de"), tr("csv.importe"), tr("csv.a"), tr("csv.pago"), tr("csv.comision")];

const filaGastoCsv = (g) => [
  isoLocal(new Date(g.cuando)), horaLocal(g.cuando), g.concepto, nombreCategoria(g.categoria ?? CATEGORIA_POR_DEFECTO),
  numeroCsv(g.cantidad), g.from, numeroCsv(g.valor), g.to, tr(`pago.${leerPago(g.pago)}`), numeroCsv(comisionDe(g)),
];

function csvGastos(lista) {
  return filasCsv(cabeceraGastosCsv(), [...lista].reverse().map(filaGastoCsv));
}

// Para pegar en la hoja sin bajar nada. Con tabuladores, que es lo que lee Excel
// al pegar, y además en HTML: Sheets y Docs lo pegan así con la cabecera en negrita.
// Las mismas columnas y números que el CSV, para que dé igual uno que otro.
const COLUMNAS_NUMERO = new Set([4, 6, 9]);

function tablaGastos(lista) {
  if (!lista?.length) return null;
  const cabecera = cabeceraGastosCsv();
  const filas = [...lista].reverse().map(filaGastoCsv);
  // Un tabulador o un salto dentro de un concepto partiría la fila en la hoja.
  const limpia = (c) => {
    const texto = String(c ?? "").replace(/[\t\r\n]+/g, " ");
    return /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  };
  const escapar = (c) => limpia(c).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const celda = (etiqueta) => (c, i) => `<${etiqueta}${COLUMNAS_NUMERO.has(i) ? ' style="text-align:right"' : ""}>${escapar(c)}</${etiqueta}>`;
  return {
    texto: [cabecera, ...filas].map((f) => f.map(limpia).join("\t")).join("\n"),
    html: `<table><thead><tr>${cabecera.map(celda("th")).join("")}</tr></thead>`
      + `<tbody>${filas.map((f) => `<tr>${f.map(celda("td")).join("")}</tr>`).join("")}</tbody></table>`,
    n: filas.length,
  };
}

// Todos en uno, con el viaje delante para poder filtrar o hacer una tabla
// dinámica. Por viajes y no mezclados por fecha: dos viajes a la vez se liaban.
function csvViajes(lista) {
  return filasCsv(
    [tr("csv.viaje"), ...cabeceraGastosCsv()],
    lista.flatMap((v) => [...v.gastos].reverse().map((g) => [v.nombre || tr("viajes.sinNombre"), ...filaGastoCsv(g)])),
  );
}

// Las tasas enteras, que a dos decimales un yen se queda en 0,01. El toFixed
// es por las muy pequeñas, que solas saldrían como 5e-7.
const tasaCsv = (n) => (n > 0 ? n.toFixed(10).replace(/\.?0+$/, "").replace(".", separadorDecimal()) : "");

// Lo del gráfico, un día por fila, con las líneas que tengas puestas encima.
// Van por fecha: si un día falta en una, esa celda se queda vacía.
function csvGrafico(puntos, { from, to, otra = null, pasada = null }) {
  if (!Array.isArray(puntos) || puntos.length < 2) return "";
  const deLaOtra = new Map((otra?.puntos ?? []).map((p) => [p.fecha, p.valor]));
  return filasCsv(
    [tr("csv.fecha"), `${from}/${to}`, ...(otra ? [`${from}/${otra.code}`] : []), ...(pasada ? [`${from}/${to} ${tr("csv.haceUnAnio")}`] : [])],
    puntos.map((p, i) => [p.fecha, tasaCsv(p.valor), ...(otra ? [tasaCsv(deLaOtra.get(p.fecha))] : []), ...(pasada ? [tasaCsv(pasada[i])] : [])]),
  );
}

// El número a secas, sin código ni separador de miles: lo normal es que acabe
// pegado en una hoja de cálculo y ahí estorba. El decimal, el del idioma.
// Con Shift, la frase entera, para mandársela a alguien. Esa sí con los miles,
// que la va a leer una persona y no una hoja de cálculo.
function fraseParaCopiar({ cantidad, from, valor, to }) {
  if (![cantidad, valor].every(Number.isFinite) || !isValidCode(from) || !isValidCode(to)) return "";
  const dinero = (n, code) => `${cifraConversion(n)} ${code}`;
  return `${dinero(cantidad, from)} = ${dinero(valor, to)}`;
}

// Para mandar un gasto suelto: "Cena · 38,90 EUR (4.500,00 JPY)". Sin concepto va
// la categoría, que "· 38,90 EUR" solo no dice nada.
function gastoParaCopiar(gasto) {
  const dinero = (n, code) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${code}`;
  const que = gasto.concepto || nombreCategoria(gasto.categoria);
  const cuanto = gasto.from === gasto.to ? dinero(gasto.valor, gasto.to)
    : `${dinero(gasto.valor, gasto.to)} (${dinero(gasto.cantidad, gasto.from)})`;
  return `${que} · ${cuanto}`;
}

// Por la fecha y no por el orden de la lista, que el hotel y la cena de ayer
// se colocan en su día. Las noches que aún no han llegado no cuentan.
function ultimoGasto(gastos, ahora = Date.now()) {
  const hechos = gastos.filter((g) => g.cuando <= ahora);
  return hechos.length ? hechos.reduce((a, b) => (b.cuando > a.cuando ? b : a)) : null;
}

// El primero de la lista ordenada: lo apuntado en otra divisa va detrás, que
// 50 USD y 40 EUR no se pueden comparar a pelo.
const gastoMasCaro = (gastos) => ordenarPorImporte(gastos)[0] ?? null;

// "Japón: 40,46 EUR en 3 días". Los días, del primer gasto al último, como la media.
function totalParaCopiar(viaje) {
  const totales = sumarPorDivisa(viaje.gastos);
  if (totales.length === 0) return "";
  const dinero = ({ total, to }) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(total)} ${to}`;
  const dias = gastosPorDia(viaje.gastos);
  const n = diasHasta(dias[0].dia, dias[dias.length - 1].dia);
  return tr("copiar.total", {
    viaje: viaje.nombre || tr("viajes.sinNombre"),
    total: totales.map(dinero).join(" + "),
    dias: tr(n === 1 ? "copiar.unDia" : "copiar.dias", { n }),
  });
}

// "Japón, hoy: 42,00 EUR en 3 gastos". Lo que haya en otra divisa no lo cuento,
// como en "cd hoy".
function hoyParaCopiar(viaje, hoyIso = hoy()) {
  const gastado = gastadoHoy(viaje?.gastos ?? [], hoyIso);
  if (!gastado) return "";
  const n = delDiaADia(viaje.gastos).filter((g) => g.to === gastado.to && isoLocal(new Date(g.cuando)) === hoyIso).length;
  return tr(n === 1 ? "copiar.hoyUno" : "copiar.hoy", {
    viaje: viaje.nombre || tr("viajes.sinNombre"),
    gastado: `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(gastado.total)} ${gastado.to}`,
    n,
  });
}

// Lo que se escribe detrás del precio cuando lo seleccionas en un campo de
// texto: "50 USD" se queda en "50 USD (≈ 43,10 EUR)". Con una medida, igual.
function anadidoConvertido({ valor, to, texto } = {}) {
  if (Number.isFinite(valor) && isValidCode(to)) {
    return `(≈ ${cifraConversion(valor)} ${to})`;
  }
  const limpio = String(texto ?? "").trim();
  return limpio ? `(≈ ${limpio})` : "";
}

function textoParaCopiar(valor) {
  // Number() quita los ceros de la cola: 0,0570 es 0,057.
  const decimales = decimalesConversion(valor);
  const texto = decimales > 2 ? String(Number(valor.toFixed(decimales))) : valor.toFixed(2);
  return texto.replace(".", separadorDecimal());
}

// Con su símbolo, para pegarlo en un mensaje o en un formulario: "42,79 $" o
// "$42.79", según el idioma. Si el símbolo lo comparten varias divisas ("$" el
// dólar, el peso, el canadiense…), va el que no deja dudas: MX$, CA$, CN¥.
const simboloCorto = (code) => new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" })
  .formatToParts(1).find((p) => p.type === "currency").value;

let simbolosRepetidos = null;

function simboloDe(code) {
  if (!simbolosRepetidos) {
    const vistos = CURRENCIES.map((c) => simboloCorto(c.code));
    simbolosRepetidos = new Set(vistos.filter((s, i) => vistos.indexOf(s) !== i));
  }
  const corto = simboloCorto(code);
  if (!simbolosRepetidos.has(corto)) return corto;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "symbol" })
    .formatToParts(1).find((p) => p.type === "currency").value;
}

function textoConSimbolo(valor, code) {
  if (!Number.isFinite(valor) || !isValidCode(code)) return "";
  const partes = numeros({ style: "currency", currency: code, currencyDisplay: "narrowSymbol", ...(decimalesConversion(valor) > 2 ? { maximumFractionDigits: decimalesConversion(valor) } : {}) }).formatToParts(valor);
  const texto = partes.map((p) => (p.type === "currency" ? simboloDe(code) : p.value)).join("");
  // En inglés el símbolo va pegado, y "SGD1,234.50" no se lee: con letras, espacio.
  return texto.replace(/^([A-Za-z]+)(\d)/, "$1\u00a0$2");
}

// "38,90 € = 42,79 $": la frase de Shift+C, con el símbolo de cada lado como en la Y.
function fraseConSimbolo({ cantidad, from, valor, to }) {
  if (![cantidad, valor].every(Number.isFinite) || !isValidCode(from) || !isValidCode(to)) return "";
  return `${textoConSimbolo(cantidad, from)} = ${textoConSimbolo(valor, to)}`;
}

// La cantidad en letra, para una transferencia, un contrato o un cheque: "mil
// doscientos cincuenta euros con cincuenta céntimos". Hasta 999.999 millones.
const UNIDADES_ES = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
const DECENAS_ES = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const CENTENAS_ES = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
const UNIDADES_EN = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const DECENAS_EN = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

// Delante del nombre el "uno" se corta, y con libras o coronas va en femenino:
// "veintiún euros", "veintiuna libras", "un millón".
function cortarUno(texto, femenino = false) {
  return texto.replace(/(veinti)?uno$/, (_, veinti) => (veinti ? (femenino ? "veintiuna" : "veintiún") : femenino ? "una" : "un"));
}

function menorDeMilEs(n, femenino) {
  if (n === 100) return "cien";
  const c = Math.floor(n / 100);
  const r = n % 100;
  const partes = [];
  if (c) partes.push(femenino && c > 1 ? CENTENAS_ES[c].replace(/os$/, "as") : CENTENAS_ES[c]);
  if (r) partes.push(r < 30 ? UNIDADES_ES[r] : `${DECENAS_ES[Math.floor(r / 10)]}${r % 10 ? ` y ${UNIDADES_ES[r % 10]}` : ""}`);
  return partes.join(" ");
}

function menorDeUnMillonEs(n, femenino) {
  const miles = Math.floor(n / 1000);
  const r = n % 1000;
  const partes = [];
  if (miles === 1) partes.push("mil");
  else if (miles) partes.push(`${cortarUno(menorDeMilEs(miles, femenino), femenino)} mil`);
  if (r) partes.push(menorDeMilEs(r, femenino));
  return partes.join(" ");
}

function enteroEnLetraEs(n, femenino = false) {
  if (n === 0) return "cero";
  const millones = Math.floor(n / 1e6);
  const r = n % 1e6;
  const partes = [];
  if (millones === 1) partes.push("un millón");
  else if (millones) partes.push(`${cortarUno(menorDeUnMillonEs(millones, false))} millones`);
  if (r) partes.push(menorDeUnMillonEs(r, femenino));
  return partes.join(" ");
}

function menorDeMilEn(n) {
  const c = Math.floor(n / 100);
  const r = n % 100;
  const partes = [];
  if (c) partes.push(`${UNIDADES_EN[c]} hundred`);
  if (r) partes.push(r < 20 ? UNIDADES_EN[r] : `${DECENAS_EN[Math.floor(r / 10)]}${r % 10 ? `-${UNIDADES_EN[r % 10]}` : ""}`);
  return partes.join(" ");
}

function enteroEnLetraEn(n) {
  if (n === 0) return "zero";
  const partes = [];
  for (const [tamano, nombre] of [[1e9, "billion"], [1e6, "million"], [1e3, "thousand"], [1, ""]]) {
    const trozo = Math.floor(n / tamano) % 1000;
    if (trozo) partes.push(`${menorDeMilEn(trozo)}${nombre ? ` ${nombre}` : ""}`);
  }
  return partes.join(" ");
}

// [singular, plural, femenino, céntimo, céntimos]. Las que no están salen con
// su código y los céntimos en fracción, como en los cheques: "con 50/100 MAD".
const DOLAR_ES = (de) => [`dólar${de ? ` ${de[0]}` : ""}`, `dólares${de ? ` ${de[1]}` : ""}`, false, "centavo", "centavos"];
const PESO_ES = (de) => [`peso ${de}`, `pesos ${de}s`, false, "centavo", "centavos"];
const CORONA_ES = (de) => [`corona ${de}`, `coronas ${de}s`, true, "céntimo", "céntimos"];
const EN_LETRA_ES = {
  EUR: ["euro", "euros", false, "céntimo", "céntimos"], USD: DOLAR_ES(null),
  CAD: DOLAR_ES(["canadiense", "canadienses"]), AUD: DOLAR_ES(["australiano", "australianos"]),
  NZD: DOLAR_ES(["neozelandés", "neozelandeses"]), HKD: DOLAR_ES(["de Hong Kong", "de Hong Kong"]),
  SGD: DOLAR_ES(["de Singapur", "de Singapur"]), TWD: DOLAR_ES(["taiwanés", "taiwaneses"]),
  GBP: ["libra", "libras", true, "penique", "peniques"], JPY: ["yen", "yenes", false],
  CHF: ["franco suizo", "francos suizos", false, "céntimo", "céntimos"], CNY: ["yuan", "yuanes", false, "fen", "fen"],
  MXN: PESO_ES("mexicano"), ARS: PESO_ES("argentino"), CLP: PESO_ES("chileno"), COP: PESO_ES("colombiano"),
  UYU: PESO_ES("uruguayo"), DOP: PESO_ES("dominicano"), PHP: PESO_ES("filipino"),
  BRL: ["real", "reales", false, "centavo", "centavos"], TRY: ["lira turca", "liras turcas", true, "kuruş", "kuruş"],
  SEK: CORONA_ES("sueca"), NOK: CORONA_ES("noruega"), DKK: CORONA_ES("danesa"), CZK: CORONA_ES("checa"), ISK: CORONA_ES("islandesa"),
  INR: ["rupia india", "rupias indias", true, "paisa", "paisas"], PLN: ["esloti", "eslotis", false, "grosz", "groszy"],
};
const DOLAR_EN = (de) => [`${de ? `${de} ` : ""}dollar`, `${de ? `${de} ` : ""}dollars`, "cent", "cents"];
const EN_LETRA_EN = {
  EUR: ["euro", "euros", "cent", "cents"], USD: DOLAR_EN(null), CAD: DOLAR_EN("Canadian"), AUD: DOLAR_EN("Australian"),
  NZD: DOLAR_EN("New Zealand"), HKD: DOLAR_EN("Hong Kong"), SGD: DOLAR_EN("Singapore"), TWD: DOLAR_EN("New Taiwan"),
  GBP: ["pound", "pounds", "penny", "pence"], JPY: ["yen", "yen"], CHF: ["Swiss franc", "Swiss francs", "centime", "centimes"],
  CNY: ["yuan", "yuan", "fen", "fen"], MXN: ["Mexican peso", "Mexican pesos", "centavo", "centavos"],
  ARS: ["Argentine peso", "Argentine pesos", "centavo", "centavos"], CLP: ["Chilean peso", "Chilean pesos"],
  COP: ["Colombian peso", "Colombian pesos", "centavo", "centavos"], BRL: ["real", "reais", "centavo", "centavos"],
  TRY: ["Turkish lira", "Turkish liras", "kuruş", "kuruş"], SEK: ["Swedish krona", "Swedish kronor", "öre", "öre"],
  NOK: ["Norwegian krone", "Norwegian kroner", "øre", "øre"], DKK: ["Danish krone", "Danish kroner", "øre", "øre"],
  INR: ["Indian rupee", "Indian rupees", "paisa", "paise"], PLN: ["zloty", "zlotys", "grosz", "groszy"],
};
const EN_LETRA_MAX = 1e12;

function cantidadEnLetra(valor, code, idioma = idiomaActual()) {
  if (!Number.isFinite(valor) || valor < 0 || valor >= EN_LETRA_MAX || !isValidCode(code)) return "";
  const decimales = new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits;
  const base = 10 ** decimales;
  const total = Math.round(valor * base);
  const entero = Math.floor(total / base);
  const centimos = total % base;
  const nombres = idioma === "en" ? EN_LETRA_EN[code] : EN_LETRA_ES[code];
  if (idioma === "en") {
    const palabras = enteroEnLetraEn(entero);
    if (!nombres) return `${palabras} ${code}${centimos ? ` and ${centimos}/${base}` : ""}`;
    const [uno, varios, cent, cents] = nombres;
    const texto = `${palabras} ${entero === 1 ? uno : varios}`;
    return centimos && cent ? `${texto} and ${enteroEnLetraEn(centimos)} ${centimos === 1 ? cent : cents}` : texto;
  }
  const [uno, varios, femenino, cent, cents] = nombres ?? [code, code, false];
  // "Un millón de euros", con el "de", solo si son millones justos.
  const de = entero >= 1e6 && entero % 1e6 === 0 ? " de" : "";
  // "Cincuenta céntimos", mejor que "cero euros con cincuenta céntimos".
  if (!entero && centimos && cent) return `${cortarUno(enteroEnLetraEs(centimos))} ${centimos === 1 ? cent : cents}`;
  const texto = `${cortarUno(enteroEnLetraEs(entero, femenino), femenino)}${de} ${entero === 1 ? uno : varios}`;
  if (!centimos) return texto;
  if (!nombres) return `${texto} con ${centimos}/${base}`;
  return cent ? `${texto} con ${cortarUno(enteroEnLetraEs(centimos))} ${centimos === 1 ? cent : cents}` : texto;
}

// Lo mismo que el botón de copiar, pero con una fila del reloj: Shift la frase,
// Alt el símbolo y los dos juntos la frase con símbolos.
function conversionParaCopiar({ cantidad, from, resultado, to }, { entera = false, conSimbolo = false } = {}) {
  if (!Number.isFinite(resultado)) return "";
  const par = { cantidad, from, valor: resultado, to };
  if (entera) return conSimbolo ? fraseConSimbolo(par) : fraseParaCopiar(par);
  return conSimbolo ? textoConSimbolo(resultado, to) : textoParaCopiar(resultado);
}

// Con tu divisa elegida, un precio de fuera va a la tuya aunque el par diga otra
// cosa. Si ya está en la tuya, o no la has elegido, manda el par como siempre.
function destinoPara(divisa, par, casa = null) {
  if (!divisa) return { from: par.from, to: par.to };
  if (isValidCode(casa) && divisa !== casa) return { from: divisa, to: casa };
  return { from: divisa, to: divisa === par.to ? par.from : par.to };
}

// Pegando con el foco fuera de los campos no hay nada que pegar "como siempre":
// ahí también vale un número a secas, y va a la cantidad.
function leerPegadoSuelto(texto, par) {
  const conDivisa = leerPegado(texto, "amount", par);
  if (conDivisa) return conDivisa;
  const cantidad = leerImporte(String(texto ?? ""));
  if (!Number.isFinite(cantidad) || cantidad < 0) return null;
  return { cantidad, from: par.from, to: par.to };
}

// La insignia del icono corta a partir de unos cuatro caracteres, así que los
// decimales se van quitando según crece la tasa: 1,14 · 20,3 · 178 · 20k.
// Al pegar solo me meto si es un precio entero con su divisa. "20+15" o un
// "49,99" a secas se pegan como siempre. Abajo manda el destino, no el origen.
function leerPegado(texto, lado, par) {
  const precio = precioEntero(texto);
  if (!precio) return null;
  const { cantidad, divisa } = precio;
  if (lado === "result") {
    const al = destinoPara(divisa, { from: par.to, to: par.from });
    return { cantidad, from: al.to, to: al.from };
  }
  return { cantidad, ...destinoPara(divisa, par) };
}

// Lo que tienes copiado al abrir, si es un precio con su divisa ("1.299,00 £").
// Un número a secas no: sería un teléfono o un código. Si ya es lo que hay
// puesto, tampoco: nada que ofrecer.
const COPIADO_MAX = 60;

function sugerenciaCopiado(texto, par, puesto = null) {
  const limpio = String(texto ?? "").trim();
  if (!limpio || limpio.length > COPIADO_MAX) return null;
  const leido = leerPegado(limpio, "amount", par);
  if (!leido || !(leido.cantidad > 0)) return null;
  if (puesto && leido.cantidad === puesto.cantidad && leido.from === puesto.from) return null;
  return leido;
}

// Para no ofrecer dos veces lo mismo sin guardar lo que copiaste: solo una huella.
function huellaCopiado(texto) {
  let h = 2166136261;
  for (const letra of String(texto ?? "")) h = Math.imul(h ^ letra.codePointAt(0), 16777619);
  return (h >>> 0).toString(36);
}

// Una columna de una hoja o las líneas de un tique: cada línea, un precio. Se
// pega como la suma, para que se vean las partes. Si hay una línea que no es un
// precio, o dos divisas distintas, mejor pegarlo como siempre.
const COLUMNA_MAX = 50;

// El correo de la reserva pegado tal cual (Booking, Airbnb, el del hotel): el
// alojamiento, lo que cuesta, las noches y si se paga allí. No pretendo leer
// cualquier correo: si no hay pinta de reserva y un precio con su divisa, nada.
const PISTA_RESERVA = /\b(reserva|booking|check-?in|entrada|llegada|alojamiento|hotel|airbnb|noches?|nights?|estancia|stay|confirmaci[oó]n|confirmation)\b/i;
const LINEA_TOTAL = /\b(total|importe|you(?:'ll| will)? pay|pagar[aá]s|a pagar|amount|precio)\b/i;
const PAGAR_ALLI = /\b(pagas|pagar[aá]s|pagar|pago|se paga)\b[^.\n]{0,25}\b(en el|al|en)\b[^.\n]{0,10}\b(alojamiento|hotel|llegar|destino|propiedad)\b|\bpay(?:ment)?\b[^.\n]{0,20}\b(at the property|at the hotel|on arrival|at check-?in)\b/i;
const MESES = { ene: 1, jan: 1, feb: 2, mar: 3, abr: 4, apr: 4, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, dec: 12 };

// "12 de enero de 2027", "Jan 12, 2027", "12/01/2027" o "2027-01-12". Sin año,
// el próximo que caiga a partir de hoy, que una reserva siempre es de adelante.
function leerFechaReserva(texto, hoyIso = hoy()) {
  const t = normalizar(String(texto ?? ""));
  let a, m, d;
  let x = t.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (x) [, a, m, d] = x.map(Number);
  if (!x && (x = t.match(/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})\b/))) [, d, m, a] = x.map(Number);
  if (!x && (x = t.match(/\b(\d{1,2})(?:\s+de)?\s+([a-z]{3})[a-z]*\.?(?:\s+de)?(?:\s+(\d{4}))?/))) {
    [d, m, a] = [Number(x[1]), MESES[x[2]], x[3] ? Number(x[3]) : null];
  }
  if (!x && (x = t.match(/\b([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?(?:\s+(\d{4}))?/))) {
    [m, d, a] = [MESES[x[1]], Number(x[2]), x[3] ? Number(x[3]) : null];
  }
  if (!x || !m || !(d >= 1 && d <= 31) || m > 12) return null;
  if (a && a < 100) a += 2000;
  const anio = Number(hoyIso.slice(0, 4));
  const iso = (y) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  if (!a) a = iso(anio) >= hoyIso ? anio : anio + 1;
  return esIso(iso(a)) ? iso(a) : null;
}

// La fecha va en la misma línea que "Entrada" o en la siguiente, según el correo.
function fechaTras(lineas, patron, hoyIso) {
  const i = lineas.findIndex((l) => patron.test(l));
  if (i === -1) return null;
  return leerFechaReserva(lineas[i].replace(patron, ""), hoyIso) ?? leerFechaReserva(lineas[i + 1] ?? "", hoyIso);
}

function nombreReserva(texto) {
  const deReserva = texto.match(/\b(?:reserva|booking|estancia|stay)\b[^\n]{0,20}?\b(?:en|at|in)\s+([^\n,.!:(]{3,40})/i);
  // Con \b no vale: detrás de la "á" de "está" no hay límite de palabra para JS.
  const limpio = (n) => n.replace(/\s+(est[aá]|is|has|ha)(?=\s|$).*$/i, "").trim();
  if (deReserva) return limpio(deReserva[1]);
  // El nombre en mayúscula: si no, "pay at the hotel on arrival" salía como hotel.
  const alojamiento = texto.match(/\b((?:[Hh]otel|[Hh]ostal|[Hh]ostel|[Rr]yokan|[Aa]partamentos?|[Aa]partments?|[Rr]iad|[Pp]osada)\s+\p{Lu}[^\n,.!:(]{1,30})/u);
  if (alojamiento) return limpio(alojamiento[1]);
  return /airbnb/i.test(texto) ? "Airbnb" : null;
}

function leerReserva(texto, hoyIso = hoy()) {
  if (typeof texto !== "string" || texto.length < 40 || !PISTA_RESERVA.test(texto)) return null;
  const lineas = texto.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lineas.length < 3) return null;
  // El total es el mayor de las líneas de "Total": el subtotal y las tasas son menos.
  const candidatos = [];
  lineas.forEach((l, i) => {
    if (!LINEA_TOTAL.test(l)) return;
    const precios = buscarPrecios(l).length ? buscarPrecios(l) : buscarPrecios(lineas[i + 1] ?? "");
    candidatos.push(...precios);
  });
  const precios = candidatos.length ? candidatos : buscarPrecios(texto);
  if (!precios.length) return null;
  const total = precios.reduce((a, b) => (b.cantidad > a.cantidad ? b : a));
  const entrada = fechaTras(lineas, /\b(entrada|llegada|check-?in|arrival)\b:?/i, hoyIso);
  const salida = fechaTras(lineas, /\b(salida|check-?out|departure)\b:?/i, hoyIso);
  const dichas = Number(texto.match(/\b(\d{1,2})\s*(?:noches?|nights?)\b/i)?.[1]);
  const porFechas = entrada && salida && salida > entrada ? diasHasta(salida, entrada) - 1 : null;
  const noches = dichas > 0 ? dichas : porFechas;
  return {
    nombre: nombreReserva(texto),
    cantidad: total.cantidad,
    divisa: total.divisa,
    noches: noches > 0 ? Math.min(noches, NOCHES_MAX) : null,
    entrada,
    salida,
    aPagar: PAGAR_ALLI.test(texto),
  };
}

function leerColumna(texto, par) {
  const lineas = String(texto ?? "").split(/\r?\n|\t/).map((l) => l.trim()).filter(Boolean);
  if (lineas.length < 2 || lineas.length > COLUMNA_MAX) return null;
  let divisa = null;
  const cantidades = [];
  for (const linea of lineas) {
    const precio = precioEntero(linea);
    if (precio) {
      if (divisa && precio.divisa !== divisa) return null;
      divisa = precio.divisa;
      cantidades.push(precio.cantidad);
      continue;
    }
    // Un descuento del tique viene con su menos delante.
    if (!/^[-−]?\s*\d[\d.,'  ]*$/.test(linea)) return null;
    const n = leerNumero(linea.replace("−", "-"));
    if (!Number.isFinite(n)) return null;
    cantidades.push(n);
  }
  const cantidad = Math.round(cantidades.reduce((a, b) => a + b, 0) * 100) / 100;
  if (cantidad < 0) return null;
  return { cantidades, cantidad, ...destinoPara(divisa, par) };
}

// La misma columna, cada línea convertida, para pegarla de vuelta en la hoja al
// lado de la de antes. Sin miles y con la coma o el punto del CSV, que con el
// punto de los miles Sheets lo leería como texto. Las líneas vacías no vuelven:
// si la hoja tenía huecos, ya no cuadraría fila con fila.
function columnaConvertida(cantidades, tasa) {
  if (!Array.isArray(cantidades) || !cantidades.length || !(tasa > 0)) return null;
  return cantidades.map((n) => numeroCsv(Math.round(n * tasa * 100) / 100)).join("\n");
}

function cuentaDeColumna(cantidades) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return cantidades.map((n, i) => (i === 0 ? dinero.format(n) : `${n < 0 ? "-" : "+"} ${dinero.format(Math.abs(n))}`)).join(" ");
}

// Dónde va el rótulo de cristal que sustituye al recuadro gris del title: encima
// del botón y centrado, salvo que arriba no quepa, que entonces va debajo. Sin
// salirse por los lados, y la flecha sigue apuntando al botón aunque se mueva.
const ROTULO_MARGEN = 6;
const ROTULO_SEPARACION = 7;

function sitioRotulo(objetivo, rotulo, ventana) {
  const { left, top, width, height } = objetivo ?? {};
  if (![left, top, width, height, rotulo?.ancho, rotulo?.alto, ventana?.ancho, ventana?.alto].every(Number.isFinite)) return null;
  const centro = left + width / 2;
  const maxX = Math.max(ROTULO_MARGEN, ventana.ancho - rotulo.ancho - ROTULO_MARGEN);
  const x = Math.min(Math.max(centro - rotulo.ancho / 2, ROTULO_MARGEN), maxX);
  const arriba = top - ROTULO_SEPARACION - rotulo.alto;
  const abajo = arriba < ROTULO_MARGEN && top + height + ROTULO_SEPARACION + rotulo.alto <= ventana.alto - ROTULO_MARGEN;
  const y = abajo ? top + height + ROTULO_SEPARACION : Math.max(arriba, ROTULO_MARGEN);
  // La flecha, a 8 px de los bordes como mucho, que en la esquina redondeada no se ve.
  const flecha = Math.min(Math.max(centro - x, 8), rotulo.ancho - 8);
  return { x: Math.round(x), y: Math.round(y), abajo, flecha: Math.round(flecha) };
}

// La lista de un desplegable pequeño: debajo del botón y alineada con él, o
// encima si abajo no cabe y arriba hay más sitio. Si no cabe entera, se queda
// con el alto que haya y se desplaza por dentro.
const LISTA_MIN = 90;

function sitioLista(boton, lista, ventana) {
  const { left, top, width, height } = boton ?? {};
  if (![left, top, width, height, lista?.ancho, lista?.alto, ventana?.ancho, ventana?.alto].every(Number.isFinite)) return null;
  const ancho = Math.min(Math.max(lista.ancho, width), ventana.ancho - 2 * ROTULO_MARGEN);
  const x = Math.min(Math.max(left, ROTULO_MARGEN), ventana.ancho - ancho - ROTULO_MARGEN);
  const debajo = ventana.alto - (top + height) - ROTULO_MARGEN - 4;
  const encima = top - ROTULO_MARGEN - 4;
  const arriba = debajo < Math.min(lista.alto, LISTA_MIN) && encima > debajo;
  const alto = Math.max(Math.min(lista.alto, arriba ? encima : debajo), 0);
  const y = arriba ? top - 4 - alto : top + height + 4;
  return { x: Math.round(x), y: Math.round(y), ancho: Math.round(ancho), alto: Math.round(alto), arriba };
}

// La onda de un botón sale de donde has pulsado y tiene que llegar a la
// esquina más lejana, o en los botones anchos se quedaría a medias.
function radioOnda(ancho, alto, x, y) {
  if (![ancho, alto, x, y].every(Number.isFinite) || ancho <= 0 || alto <= 0) return 0;
  const dx = Math.max(x, ancho - x);
  const dy = Math.max(y, alto - y);
  return Math.ceil(Math.hypot(dx, dy));
}

// Cuánto se aplasta un botón al pulsarlo, en píxeles y no en proporción: con
// lo mismo para todos, Copiar apenas se movía y los anchos se desbordaban.
const APLASTE_ALTO = 3;
const APLASTE_ANCHO = 2;
function aplaste(ancho, alto) {
  if (!(ancho > 0 && alto > 0)) return null;
  const y = Math.min(0.14, APLASTE_ALTO / alto);
  const x = Math.min(0.06, APLASTE_ANCHO / ancho);
  return { x: +(1 + x).toFixed(3), y: +(1 - y).toFixed(3) };
}

// Deslizar un gasto a la izquierda para quitarlo. Hay que llevarlo un tercio
// largo de la fila (o 72 px en las estrechas), o lanzarlo rápido: con menos,
// un arrastre sin querer al seleccionar te lo borraba.
const DESLIZAR_MIN = 72;
const DESLIZAR_PARTE = 0.35;
const DESLIZAR_RAPIDO = 0.6;
const DESLIZAR_RAPIDO_MIN = 24;

function umbralDeslizar(ancho) {
  return Math.max(DESLIZAR_MIN, (Number.isFinite(ancho) ? ancho : 0) * DESLIZAR_PARTE);
}

// A la derecha se vuelve a apuntar hoy. Los que no se repiten (una devolución)
// tiran un poco, con resistencia, para que se note que por ahí no es.
function tirarGasto(dx, ancho, repetible = false) {
  if (!Number.isFinite(dx)) return { x: 0, progreso: 0 };
  if (dx > 0 && repetible) return { x: Math.round(dx), progreso: Math.min(1, dx / umbralDeslizar(ancho)) };
  if (dx >= 0) return { x: Math.round(Math.sqrt(dx) * 2), progreso: 0 };
  return { x: Math.round(dx), progreso: Math.min(1, -dx / umbralDeslizar(ancho)) };
}

// La velocidad va en píxeles por milisegundo, negativa hacia la izquierda.
function quitarAlSoltar(dx, ancho, velocidad = 0) {
  if (!Number.isFinite(dx) || dx >= 0) return false;
  if (-dx >= umbralDeslizar(ancho)) return true;
  return velocidad <= -DESLIZAR_RAPIDO && -dx >= DESLIZAR_RAPIDO_MIN;
}

const repetirAlSoltar = (dx, ancho, velocidad = 0) => quitarAlSoltar(-dx, ancho, -velocidad);

// La roseta de guilloche de la marca de agua del resultado, como la de los
// billetes. Cada divisa saca la suya del código, así que el yen siempre tiene
// el mismo dibujo y no se parece al del dólar.
const ROSETA_PASOS = 720;

function semillaDivisa(code) {
  let h = 2166136261;
  for (const c of String(code)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
}

function rosetaBillete(code, radio = 60) {
  if (typeof code !== "string" || !/^[A-Z]{3}$/.test(code)) return null;
  const h = semillaDivisa(code);
  const petalos = 7 + (h % 9);
  const hondo = 0.18 + ((h >>> 4) % 8) * 0.02;
  const lazos = 2 + ((h >>> 8) % 3);
  const trazo = (fase, escala) => {
    const puntos = [];
    for (let i = 0; i <= ROSETA_PASOS; i++) {
      const t = (i / ROSETA_PASOS) * Math.PI * 2;
      // Una onda grande de pétalos y otra pequeña de lazos encima: es lo que
      // le da el aire de máquina de grabar.
      const r = radio * escala * (1 - hondo + hondo * Math.cos(petalos * t + fase) + 0.04 * Math.sin(petalos * lazos * t));
      puntos.push(`${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`);
    }
    return `M${puntos.join("L")}Z`;
  };
  return {
    petalos,
    trazos: [trazo(0, 1), trazo(Math.PI / petalos, 0.86), trazo(0, 0.62)],
  };
}

// La tarjeta en postal (4:5, entera en el chat) o en historia (9:16). La de
// historia lleva lo mismo, centrado: arriba y abajo Instagram pone su barra y
// la caja de responder, y lo que cayera ahí no se leería.
const FORMATOS_TARJETA = { postal: 1350, historia: 1920 };

function medidasTarjeta(formato) {
  const ancho = 1080;
  // La de embarque y el tique miden como la postal, pero son otro dibujo: no se estiran.
  if (formato === "embarque" || formato === "tique") return { ancho, alto: FORMATOS_TARJETA.postal, arriba: 0, formato };
  const alto = FORMATOS_TARJETA[formato] ?? FORMATOS_TARJETA.postal;
  return { ancho, alto, arriba: (alto - FORMATOS_TARJETA.postal) / 2, formato: alto === FORMATOS_TARJETA.historia ? "historia" : "postal" };
}

// El código de barras de la tarjeta de embarque: sale del nombre y las fechas,
// así el mismo viaje lleva siempre el mismo y dos viajes no se parecen. No se
// lee con nada; con un FNV de 32 bits para que cambie mucho con poco.
const BARRAS_EMBARQUE = 46;

function barrasEmbarque(semilla, n = BARRAS_EMBARQUE) {
  let h = 2166136261;
  const siguiente = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0;
    return (h ^= h >>> 16) >>> 0;
  };
  for (const c of String(semilla ?? "")) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  // Las de los extremos, finas y juntas, como el arranque de un código de verdad.
  const borde = [{ barra: 1, hueco: 1 }, { barra: 1, hueco: 2 }];
  const medio = Array.from({ length: Math.max(n - 4, 0) }, () => {
    const r = siguiente();
    return { barra: 1 + (r % 4), hueco: 1 + ((r >>> 8) % 3) };
  });
  return [...borde, ...medio, ...borde.slice().reverse()];
}

// La postal del viaje se ladea hacia donde está el ratón, como una de verdad
// que coges por una esquina. Siete grados como mucho: con más se leía mal.
const LADEO_MAX = 7;

function ladeoPostal(x, y, ancho, alto, maximo = LADEO_MAX) {
  if (![x, y, ancho, alto].every(Number.isFinite) || ancho <= 0 || alto <= 0) return null;
  const px = Math.min(1, Math.max(0, x / ancho));
  const py = Math.min(1, Math.max(0, y / alto));
  const redondo = (n) => Math.round(n * 100) / 100 || 0;
  return {
    girarY: redondo((px - 0.5) * 2 * maximo),
    girarX: redondo((0.5 - py) * 2 * maximo),
    luzX: Math.round(px * 100),
    luzY: Math.round(py * 100),
  };
}

// El matasellos de la postal: el sitio dando la vuelta al anillo y la fecha en
// medio, en mayúsculas como en los de correos. La bandera del nombre no entra:
// en tinta de un color sería un borrón.
const MATASELLOS_LARGO = 16;

function matasellos(nombre, hastaIso) {
  const lugar = String(nombre ?? "")
    .replace(/\p{Regional_Indicator}|\p{Extended_Pictographic}|\uFE0F/gu, "")
    .trim()
    .toLocaleUpperCase(localeActual());
  if (!lugar || !/^\d{4}-\d{2}-\d{2}$/.test(hastaIso ?? "")) return null;
  const [a, m, d] = hastaIso.split("-").map(Number);
  const partes = fechas({ day: "numeric", month: "short" }).formatToParts(new Date(a, m - 1, d));
  const dia = partes.find((p) => p.type === "day").value;
  const mes = partes.find((p) => p.type === "month").value.replace(/\./g, "").toLocaleUpperCase(localeActual());
  const corto = [...lugar].length > MATASELLOS_LARGO ? `${[...lugar].slice(0, MATASELLOS_LARGO - 1).join("").trim()}…` : lugar;
  return { lugar: corto, dia, mes, anio: String(a), anillo: `${corto} · CONVERSORDIVISAS · ` };
}

// Las rayas onduladas que salen del matasellos hacia la izquierda, las que
// tachan el sello. En curvas Q para poder pintarlas igual en SVG y en canvas.
function ondasMatasellos({ desde = -62, largo = 112, alto = 5, paso = 14, rayas = [-14, 0, 14] } = {}) {
  return rayas.map((y) => Array.from({ length: Math.round(largo / paso) }, (_, i) => ({
    x0: desde - i * paso, y0: y,
    cx: desde - i * paso - paso / 2, cy: y + (i % 2 ? alto : -alto),
    x1: desde - (i + 1) * paso, y1: y,
  })));
}

// Al pasar de un año a otro en la postal, la vieja se va hacia el pasado y la
// nueva llega del lado contrario: a un año posterior, la vieja sale por la
// izquierda, como al pasar página. 1 hacia delante, -1 hacia atrás.
function sentidoAnio(desde, hasta) {
  if (!Number.isFinite(desde) || !Number.isFinite(hasta) || desde === hasta) return 0;
  return hasta > desde ? 1 : -1;
}

// Lo de billete para la tarjeta de las webs: la misma roseta, el símbolo y el
// microtexto que el resultado del popup. La tarjeta va sola en la página, sin
// la lógica, así que se lo mando hecho. Más corto que el del popup, que la
// tarjeta es más estrecha.
const MICROTEXTO_TARJETA = 150;

// Y el billete de allí, el de la divisa del precio: su color y, en una
// ventana, la marca de agua con su valor, que se ve al trasluz (al pasar el
// ratón). El billete que más se ve de cada una; de las que no tengo, un color
// sacado del código, siempre el mismo, y la marca solo con el símbolo.
const BILLETES_DE_ALLI = {
  EUR: ["#3B6DB3", "20"], USD: ["#5E7F4E", "1"], GBP: ["#7B4F9D", "20"], JPY: ["#3F6FA7", "1000"],
  CHF: ["#C2384F", "20"], CAD: ["#4E8A5A", "20"], AUD: ["#D9A425", "50"], CNY: ["#C8394A", "100"],
  MXN: ["#3E6EB0", "500"], INR: ["#8C8A78", "500"], KRW: ["#5E8E5A", "10000"], THB: ["#8B6B4A", "1000"],
  TRY: ["#C25D84", "200"], HKD: ["#C0392B", "100"], PLN: ["#6B8A4B", "100"], NZD: ["#4E9A62", "20"],
};

function billeteDeAlli(code) {
  if (typeof code !== "string" || !/^[A-Z]{3}$/.test(code)) return null;
  const [color, valor] = BILLETES_DE_ALLI[code] ?? [`hsl(${semillaDivisa(code) % 360} 42% 50%)`, null];
  return { color, ...(valor ? { valor } : {}), simbolo: simboloDe(code) };
}

function billeteTarjeta(from, to) {
  const roseta = rosetaBillete(to);
  if (!roseta || !from) return null;
  const alli = billeteDeAlli(from);
  return { trazos: roseta.trazos, simbolo: simboloDe(to), micro: microtexto(from, to, MICROTEXTO_TARJETA), ...(alli ? { alli } : {}) };
}

// Los sonidos, hechos con osciladores y no con archivos: dos notas cortas
// cada uno. La moneda baja y luego sube, como cuando cae en el bote; copiar es
// un tic más agudo y más corto. Las vibraciones solo valen en Android.
const SONIDO_VOLUMEN = 0.12;
const SONIDO_VOLUMEN_MAX = 0.3;
const SONIDOS = {
  moneda: [
    { hz: 1760, empieza: 0, dura: 0.08, tipo: "triangle" },
    { hz: 2637, empieza: 0.06, dura: 0.22, tipo: "sine" },
  ],
  copiar: [
    { hz: 1320, empieza: 0, dura: 0.05, tipo: "sine" },
    { hz: 1980, empieza: 0.035, dura: 0.08, tipo: "sine" },
  ],
};
const VIBRACIONES = { moneda: [14], copiar: [6] };

function notasDe(nombre, volumen = SONIDO_VOLUMEN) {
  const notas = SONIDOS[nombre];
  if (!notas) return [];
  const v = Math.min(SONIDO_VOLUMEN_MAX, Math.max(0, Number.isFinite(volumen) ? volumen : SONIDO_VOLUMEN));
  return notas.map((n) => ({ ...n, volumen: v }));
}

// El vuelo de la cifra del botón de apuntar hasta el gasto en la lista: una
// curva que sube antes de bajar, como algo que tiras, y no una recta. Cuanto
// más lejos, más alto, con un tope para que no se salga del popup.
const VUELO_PASOS = 12;

function vueloMoneda(desde, hasta) {
  const ok = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y);
  if (!ok(desde) || !ok(hasta)) return null;
  const dx = hasta.x - desde.x;
  const dy = hasta.y - desde.y;
  const alto = Math.min(70, 18 + Math.hypot(dx, dy) * 0.25);
  const pasos = [];
  for (let i = 0; i <= VUELO_PASOS; i++) {
    const t = i / VUELO_PASOS;
    // Como un tiro: sale hacia arriba y cae acelerando. Con una curva de
    // Bézier, si el gasto estaba muy abajo ni llegaba a subir.
    pasos.push({
      offset: t,
      x: Math.round(dx * t),
      y: Math.round(dy * t * t - 4 * alto * t * (1 - t)) || 0,
      // Crece al despegar y se encoge al llegar, como si se metiera dentro.
      escala: +(t < 0.2 ? 0.7 + t * 2 : 1.1 - (t - 0.2) * 0.75).toFixed(3),
      opacidad: t === 0 ? 0 : t === 1 ? 0.3 : 1,
    });
  }
  return pasos;
}

function textoInsignia(rate) {
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) return "";
  const es = (n, dec) => n.toFixed(dec).replace(".", separadorDecimal());
  if (rate >= 999500) return `${Math.round(rate / 1e6)}M`;
  if (rate >= 9999.5) return `${Math.round(rate / 1000)}k`;
  if (rate >= 99.95) return String(Math.round(rate));
  if (rate >= 9.995) return es(rate, 1);
  if (rate >= 0.00995) return es(rate, 2);
  // 1 JPY son 0,0056 EUR: sin el cero de delante cabe una cifra que diga algo.
  return es(rate, 3).replace(/^0/, "");
}

// Lo que ha cambiado del penúltimo día publicado al último. Con la serie de
// varios días y no solo de ayer, porque el lunes el anterior es el viernes.
function cambioDiario(valores) {
  if (!Array.isArray(valores) || valores.length < 2) return null;
  const antes = valores[valores.length - 2];
  const ahora = valores[valores.length - 1];
  if (!antes) return null;
  return (ahora - antes) / antes;
}

// Por debajo de medio punto básico lo doy por igual: son movimientos del
// cuarto decimal que no interesan a nadie.
function sentidoDe(cambio) {
  if (cambio === null || Math.abs(cambio) < 0.00005) return "igual";
  return cambio > 0 ? "sube" : "baja";
}

// Lo de ayer para la línea de la tasa, en el sentido en que la estés viendo:
// al revés, si el euro sube el yen baja. Tiene que ver con lo que pone al lado.
function cambioDelDia(puntos, alReves = false) {
  if (!Array.isArray(puntos) || puntos.length < 2) return null;
  const valores = puntos.slice(-2).map((p) => (alReves ? 1 / p.valor : p.valor));
  if (!valores.every((v) => Number.isFinite(v) && v > 0)) return null;
  const cambio = cambioDiario(valores);
  return { cambio, sentido: sentidoDe(cambio), desde: puntos[puntos.length - 2].fecha };
}

// La racha: cuántos días con tasa seguidos lleva moviéndose hacia el mismo
// lado. Un día quieto la corta. Con menos de tres no es racha, es el día a día.
const RACHA_TASA_MINIMA = 3;

function rachaTasa(puntos, alReves = false) {
  if (!Array.isArray(puntos) || puntos.length < RACHA_TASA_MINIMA + 1) return null;
  const valores = puntos.map((p) => (alReves ? 1 / p.valor : p.valor));
  if (!valores.every((v) => Number.isFinite(v) && v > 0)) return null;
  const sentido = sentidoDe(cambioDiario(valores.slice(-2)));
  if (sentido === "igual") return null;
  let dias = 0;
  for (let i = valores.length - 1; i > 0; i--) {
    if (sentidoDe((valores[i] - valores[i - 1]) / valores[i - 1]) !== sentido) break;
    dias++;
  }
  if (dias < RACHA_TASA_MINIMA) return null;
  const inicio = valores.length - 1 - dias;
  return { dias, sentido, cambio: valores.at(-1) / valores[inicio] - 1, desde: puntos[inicio].fecha };
}

// Si hoy está más alta (o más baja) que en mucho tiempo: desde cuándo no se
// veía, o "en 5 años" si no estuvo así en toda la serie. Por debajo de tres
// meses no lo digo, que eso pasa casi cada semana.
const MARCA_TASA_DIAS = 90;

function marcaTasa(puntos, alReves = false) {
  if (!Array.isArray(puntos) || puntos.length < 2) return null;
  const valores = puntos.map((p) => (alReves ? 1 / p.valor : p.valor));
  if (!valores.every((v) => Number.isFinite(v) && v > 0)) return null;
  const ahora = valores.at(-1);
  const ultima = puntos.at(-1).fecha;
  for (const tipo of ["alta", "baja"]) {
    let i = valores.length - 2;
    while (i >= 0 && (tipo === "alta" ? valores[i] < ahora : valores[i] > ahora)) i--;
    const desde = i >= 0 ? puntos[i].fecha : null;
    const dias = diasEntre(desde ?? puntos[0].fecha, ultima);
    if (dias >= MARCA_TASA_DIAS) return { tipo, desde, dias };
  }
  return null;
}

// Sin la fecha en la que estuvo igual, el tiempo que abarca la serie. Le doy un
// mes de margen: la de cinco años trae algún día de menos por los festivos.
function textoMarcaTasa(m, { largo = false } = {}) {
  const anios = Math.floor((m.dias + 30) / 365);
  const cuanto = m.desde
    ? fechas({ month: "short", year: "numeric" }).format(new Date(`${m.desde}T12:00:00`)).replace(".", "")
    : anios >= 1 ? tr(anios === 1 ? "marca.unAnio" : "marca.anios", { n: anios }) : tr("marca.meses", { n: Math.floor(m.dias / 30) });
  if (!largo) return tr(m.desde ? `marca.${m.tipo}Desde` : `marca.${m.tipo}En`, { cuanto });
  const dia = m.desde ? fechaCorta(m.desde) : "";
  return tr(m.desde ? `marca.${m.tipo}DesdeTitulo` : `marca.${m.tipo}EnTitulo`, { cuanto, dia });
}

function textoRachaTasa(r, { largo = false, fecha = "" } = {}) {
  // Corta, que en la cabecera no cabe más: hacia dónde va lo dicen las flechas.
  if (!largo) return tr("racha.corto", { n: r.dias });
  const pct = numeros({ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "always" });
  return tr(`racha.${r.sentido}Titulo`, { n: r.dias, pct: pct.format(r.cambio), fecha });
}

// Lo que se ha movido desde la última vez que abriste el popup con este par. Si
// fue el día de antes no digo nada, que eso ya lo pone la pastilla de al lado,
// y por debajo de un 0,1 % tampoco: es ruido.
const ULTIMA_VEZ_MINIMO = 0.001;

function desdeLaUltimaVez(visto, puntos, par, alReves = false) {
  if (!visto || visto.par !== par || !Array.isArray(puntos) || puntos.length < 2) return null;
  const ultimo = puntos[puntos.length - 1];
  if (!(visto.fecha < puntos[puntos.length - 2].fecha)) return null;
  const [antes, ahora] = [visto.valor, ultimo.valor].map((v) => (alReves ? 1 / v : v));
  if (!(antes > 0) || !(ahora > 0)) return null;
  const cambio = (ahora - antes) / antes;
  if (Math.abs(cambio) < ULTIMA_VEZ_MINIMO) return null;
  return { cambio, sentido: sentidoDe(cambio), desde: visto.fecha };
}

const ultimoVisto = (puntos, par) => {
  const ultimo = Array.isArray(puntos) ? puntos[puntos.length - 1] : null;
  return ultimo && ultimo.valor > 0 ? { par, fecha: ultimo.fecha, valor: ultimo.valor } : null;
};

const FLECHA_SENTIDO = { sube: "▲", baja: "▼", igual: "=" };

function textoCambioDia({ cambio, sentido }) {
  const pct = numeros({ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${FLECHA_SENTIDO[sentido]} ${pct.format(sentido === "igual" ? 0 : Math.abs(cambio))}`;
}

const tasaLarga = (n) => numeros({ minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(n);

// Con cuatro decimales, el dong se queda en "1 VND = 0,0000 EUR".
function tasaLegible(n) {
  if (!Number.isFinite(n) || n <= 0 || n >= 0.001) return tasaLarga(n);
  const decimales = Math.min(3 - Math.floor(Math.log10(n)), 8);
  return numeros({ minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(n);
}

// Al revés, el yen se queda en "1 JPY = 0,0061 EUR" y con cuatro decimales casi
// no se lee: le pongo los que hagan falta para ver cuatro cifras.
function lineaTasa(rate, from, to, alReves = false) {
  if (!Number.isFinite(rate) || rate <= 0) return "";
  const valor = alReves ? 1 / rate : rate;
  const decimales = valor >= 1 ? 4 : Math.min(Math.max(4, 3 - Math.floor(Math.log10(valor))), 8);
  const texto = numeros({ minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(valor);
  return alReves ? `1 ${to} = ${texto} ${from}` : `1 ${from} = ${texto} ${to}`;
}

// Con la fecha se entiende por qué el sábado no se mueve: el BCE no publica.
const textoDeLaFecha = (par, fecha) => tr(parDeMercado(par.from, par.to) ? "mercado.fecha" : "insignia.fecha", { fecha: fechaCorta(fecha) });

function tituloInsignia(par, rate, cambio, fecha = null) {
  const tasa = `1 ${par.from} = ${tasaLarga(rate)} ${par.to}`;
  const pct = cambio === null ? null : numeros({
    style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero",
  }).format(cambio);
  const linea = pct === null ? tasa : tr("insignia.cambio", { tasa, cambio: pct });
  return fecha ? `${linea}\n${textoDeLaFecha(par, fecha)}` : linea;
}

// Lo de hoy del viaje abierto, para verlo pasando el ratón por el icono. Con
// presupuesto y de viaje, contra lo que toca hoy; si no, lo gastado a secas.
function tituloHoy(viaje, hoyIso = hoy()) {
  if (!viaje) return "";
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const nombre = viaje.nombre || tr("viajes.sinNombre");
  const deHoy = loDeHoy(viaje.presupuesto, viaje.gastos, hoyIso);
  if (deHoy) {
    return tr("insignia.hoyDe", { gastado: dinero(deHoy.gastado), toca: dinero(deHoy.toca), to: viaje.presupuesto.to, viaje: nombre });
  }
  const gastado = gastadoHoy(viaje.gastos, hoyIso);
  const deHoyTexto = gastado ? tr("insignia.hoy", { gastado: `${dinero(gastado.total)} ${gastado.to}`, viaje: nombre }) : "";
  // Antes de salir, lo que falta. Si hoy pagaste algo (el vuelo, el seguro), debajo.
  const faltan = cuentaAtras(viaje.presupuesto, hoyIso);
  if (faltan === null) return deHoyTexto;
  const salida = faltan === 1 ? tr("insignia.salidaManana", { viaje: nombre }) : tr("insignia.salida", { viaje: nombre, n: faltan });
  return [salida, deHoyTexto].filter(Boolean).join("\n");
}

// Lo que va en la foto del gráfico. La curva va de 0 a 1 en los dos ejes (el 0
// de arriba es el máximo), que el canvas la estira al tamaño que tenga. Con
// las fechas siempre con año: la imagen se queda en el chat y se lee meses después.
function piezasGrafico(puntos, { from, to, dias }) {
  if (!Array.isArray(puntos) || puntos.length < 2 || !isValidCode(from) || !isValidCode(to)) return null;
  const valores = puntos.map((p) => p.valor);
  const max = Math.max(...valores);
  const min = Math.min(...valores);
  const alto = max - min || 1;
  const iMax = valores.indexOf(max);
  const iMin = valores.indexOf(min);
  const primero = valores[0];
  const ultimo = valores[valores.length - 1];
  const cambio = primero ? (ultimo - primero) / primero : 0;
  const conAnio = (iso) => fechaCorta(iso, 0);
  return {
    par: `${from} → ${to}`,
    periodo: tr(`rango.${dias}.largo`),
    fechas: `${conAnio(puntos[0].fecha)} – ${conAnio(puntos[puntos.length - 1].fecha)}`,
    tasa: lineaTasa(ultimo, from, to),
    cambio,
    cambioTexto: numeros({ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero" }).format(cambio),
    tono: cambio > 0 ? "sube" : cambio < 0 ? "baja" : "igual",
    max: { i: iMax, texto: `${tasaLegible(max)} · ${conAnio(puntos[iMax].fecha)}` },
    min: { i: iMin, texto: `${tasaLegible(min)} · ${conAnio(puntos[iMin].fecha)}` },
    curva: valores.map((v, i) => ({ x: i / (valores.length - 1), y: max === min ? 0.5 : (max - v) / alto })),
    archivo: `${from}-${to}-${dias}`.toLowerCase(),
  };
}

// En diciembre y hasta Reyes, unos copos al abrir. Una vez al día: cada vez
// que abres el popup cansaría a la tercera.
function tocaNieve(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return m === 12 || (m === 1 && d <= 6);
}

// Dónde empieza cada copo, su tamaño y cómo baja. El azar se pasa para poder
// probarlo con uno fijo. Empiezan escalonados por encima, para que no caigan
// todos a la vez como una cortina.
function crearCopos(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: azar() * ancho,
    y: -10 - azar() * 260,
    r: 1 + azar() * 2.2,
    v: 38 + azar() * 46,
    deriva: 8 + azar() * 18,
    fase: azar() * Math.PI * 2,
  }));
}

// En primavera, pétalos de cerezo: del 20 de marzo, que entra, a final de
// abril, que es cuando florecen en Japón y en el Jerte. Una vez al día también.
function tocaPetalos(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return (m === 3 && d >= 20) || m === 4;
}

// Como los copos, pero más grandes y más lentos, y dando vueltas: un pétalo
// planea. "volteo" es lo rápido que se da la vuelta, que se ve de canto.
const PETALO_TONOS = 4;

function crearPetalos(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: azar() * ancho,
    y: -14 - azar() * 300,
    r: 2.6 + azar() * 2.2,
    v: 26 + azar() * 30,
    deriva: 14 + azar() * 26,
    fase: azar() * Math.PI * 2,
    giro: azar() * Math.PI * 2,
    vgiro: (azar() - 0.5) * 3,
    volteo: 1.5 + azar() * 2.5,
    tono: Math.floor(azar() * PETALO_TONOS),
  }));
}

// Sant Jordi, el 23 de abril: una rosa y un libro. Cae con los pétalos de
// cerezo, y alguna vez con Semana Santa; gana él, que dura un día.
function tocaSantJordi(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-04-23");
}

// La rosa crece por partes, cada una de 0 a 1 con su tiempo: el tallo, luego
// las hojas y al final se abre el capullo, que tarda más.
const frenando = (p) => 1 - (1 - Math.min(1, Math.max(0, p))) ** 3;

function crecerRosa(s) {
  return { tallo: frenando(s / 1.2), hojas: frenando((s - 0.8) / 0.8), abre: frenando((s - 1.4) / 1.8) };
}

// Una página que pasa: de 0 (a la derecha) a 1 (ya en la izquierda), en
// PAGINA_S segundos desde que se pulsa. null si no se está pasando.
const PAGINA_S = 0.7;

function vueltaPagina(s, desde) {
  if (desde === null || s < desde) return null;
  const p = (s - desde) / PAGINA_S;
  return p >= 1 ? null : p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
}

// Nowruz, el año nuevo persa, entra con el equinoccio. Según la hora a la que
// caiga en Teherán es el 20 o el 21, así que salgo los dos días.
function tocaNowruz(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-03-20") || hoyIso.endsWith("-03-21");
}

// Los brotes del sabzeh: muy juntos, cada uno con su alto, su curva y lo que
// tarda en salir, que no brotan todos a la vez.
function crearBrotes(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, () => ({ dx: (azar() - 0.5) * ancho, alto: 18 + azar() * 16, curva: (azar() - 0.5) * 8, retraso: azar() * 0.9 }));
}

function crecerBrote({ retraso }, s) {
  return frenando((s - retraso) / 1.6);
}

// El pez da vueltas por la pecera en un óvalo, más deprisa si se asusta.
// "mira" es hacia dónde va: 1 a la derecha, -1 a la izquierda.
function nadarPez(vuelta, radio) {
  const x = Math.cos(vuelta) * radio * 0.6;
  const y = Math.sin(vuelta * 2) * radio * 0.18;
  return { x, y, mira: Math.sin(vuelta) > 0 ? -1 : 1 };
}

// Las campanitas del jacinto se abren de abajo arriba, una detrás de otra.
function abreCampanita(i, s, desde = 1) {
  return frenando((s - desde - i * 0.18) / 0.5);
}

// En otoño, hojas: del 1 de octubre al 20 de noviembre, que es cuando se ponen
// rojos los arces en Kioto y en Ordesa. Más grandes que los pétalos y cayendo
// más deprisa, con más vaivén. Una vez al día, como los demás.
function tocaHojas(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return m === 10 || (m === 11 && d <= 20);
}

const HOJA_TONOS = 4;

function crearHojas(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: azar() * ancho,
    y: -18 - azar() * 300,
    r: 3.4 + azar() * 2.8,
    v: 34 + azar() * 34,
    deriva: 20 + azar() * 30,
    fase: azar() * Math.PI * 2,
    giro: azar() * Math.PI * 2,
    vgiro: (azar() - 0.5) * 4,
    volteo: 1 + azar() * 2,
    tono: Math.floor(azar() * HOJA_TONOS),
  }));
}

// En pleno invierno, de después de Reyes a que entra la primavera, escarcha:
// crece desde las esquinas de las tarjetas como en un cristal del coche, y con
// el ratón la limpias. Una vez al día, como los demás.
function tocaEscarcha(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return (m === 1 && d >= 7) || m === 2 || (m === 3 && d < 20);
}

// Las ramas de un cristal: un tronco que sale de la esquina hacia dentro y de
// cada rama otras dos más cortas, abiertas unos 60°, como las agujas del hielo.
// "nace" es cuándo empieza a crecer (en ms) y "dura" lo que tarda, así se dibuja
// poco a poco. dx y dy dicen hacia dónde queda el centro de la tarjeta.
const ESCARCHA_HONDO = 4;

function ramasEscarcha({ x, y, dx, dy }, largo, azar = Math.random) {
  const ramas = [];
  const crecer = (x1, y1, angulo, l, nivel, nace) => {
    const x2 = x1 + Math.cos(angulo) * l;
    const y2 = y1 + Math.sin(angulo) * l;
    const dura = 120 + l * 9;
    ramas.push({ x1, y1, x2, y2, nivel, nace, dura });
    if (nivel >= ESCARCHA_HONDO) return;
    // Las hijas salen de un punto del tronco, no siempre de la punta.
    for (const lado of [-1, 1]) {
      const donde = 0.35 + azar() * 0.6;
      const abre = lado * (Math.PI / 3) * (0.8 + azar() * 0.4);
      crecer(x1 + (x2 - x1) * donde, y1 + (y2 - y1) * donde, angulo + abre, l * (0.45 + azar() * 0.2), nivel + 1, nace + dura * donde);
    }
    if (azar() < 0.6) crecer(x2, y2, angulo + (azar() - 0.5) * 0.5, l * 0.55, nivel + 1, nace + dura);
  };
  // Tres troncos abiertos en abanico hacia el centro de la tarjeta.
  const hacia = Math.atan2(dy, dx);
  for (let i = 0; i < 3; i += 1) {
    crecer(x, y, hacia + (i - 1) * 0.45 + (azar() - 0.5) * 0.2, largo * (0.7 + azar() * 0.3), 0, i * 140 + azar() * 200);
  }
  return ramas;
}

// A final de noviembre, entre las hojas y la nieve, lluvia: gotas en el cristal
// que se quedan quietas un rato y de pronto resbalan dejando un reguero.
function tocaLluvia(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return m === 11 && d >= 21;
}

// Acción de Gracias de Estados Unidos: el cuarto jueves de noviembre, que cae
// siempre entre el 22 y el 28, en plena lluvia de final de mes.
function tocaAccionGracias(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [anio, m, d] = hoyIso.split("-").map(Number);
  return m === 11 && d >= 22 && d <= 28 && new Date(anio, 10, d).getDay() === 4;
}

// La tarta en ocho porciones. Con cada clic se va una, empezando por arriba y
// siguiendo el reloj. Lo que queda, como [desde, hasta] en radianes.
const TARTA_PORCIONES = 8;

function porcionesTarta(cortadas) {
  const n = Math.max(0, TARTA_PORCIONES - cortadas);
  const cada = (Math.PI * 2) / TARTA_PORCIONES;
  const desde = -Math.PI / 2 + (TARTA_PORCIONES - n) * cada;
  return Array.from({ length: n }, (_, i) => [desde + i * cada, desde + (i + 1) * cada]);
}

// Loy Krathong, la luna llena del duodécimo mes tailandés: se echan al río
// flores de hoja de plátano con una vela. Va por la luna, como FESTIVOS_LUNA.
const LOY_KRATHONG = ["2026-11-24", "2027-11-13", "2028-11-01"];

function tocaLoyKrathong(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return LOY_KRATHONG.includes(hoyIso);
}

// Los que bajan por el río: entran por la izquierda unos detrás de otros, cada
// uno a su paso, que la corriente no los lleva a todos igual.
function crearKrathongs(n, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({ x0: -30 - i * 70 - azar() * 40, v: 16 + azar() * 10, fase: azar() * Math.PI * 2, tam: 0.85 + azar() * 0.3 }));
}

// Dónde va a los s segundos, cabeceando con el agua. null si ya ha salido.
function flotarKrathong({ x0, v, fase }, s, ancho) {
  const x = x0 + v * s;
  if (x > ancho + 30) return null;
  return { x, y: Math.sin(s * 1.3 + fase) * 2, giro: Math.sin(s * 0.9 + fase) * 0.06 };
}

// Los farolillos que suben al cielo, despacio y meciéndose.
function crearFarolesCielo(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({ x: ancho * (0.15 + azar() * 0.7), v: 14 + azar() * 10, deriva: 6 + azar() * 8, fase: azar() * Math.PI * 2, sale: 0.8 + i * 1.6 + azar() }));
}

// Cada gota aparece en su momento ("nace", en ms), espera pegada y luego cae
// a tirones: "v" es lo rápido que baja y "zigzag" lo que se tuerce. Las
// pequeñas no llegan a resbalar: "espera" infinita.
function crearGotas(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, () => {
    const r = 1.2 + azar() ** 2 * 3.4;
    return {
      x: azar() * ancho,
      y: azar() * alto * 0.85,
      r,
      nace: azar() * 2200,
      espera: r < 2.2 ? Infinity : 400 + azar() * 2600,
      v: 40 + r * 22 + azar() * 40,
      zigzag: (azar() - 0.5) * 0.6,
      fase: azar() * Math.PI * 2,
    };
  });
}

// El pulso al pulsar los botones de verdad: un círculo que nace donde has
// pulsado y crece hasta tapar la esquina más lejana. Con el teclado no hay
// dónde, así que sale del centro.
const PULSO_MS = 520;
const PULSO_MIN = 0.12;

function pulsoDesde(ancho, alto, x, y) {
  const dentro = Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 && x <= ancho && y <= alto;
  const cx = dentro ? x : ancho / 2;
  const cy = dentro ? y : alto / 2;
  const r = Math.max(Math.hypot(cx, cy), Math.hypot(ancho - cx, cy), Math.hypot(cx, alto - cy), Math.hypot(ancho - cx, alto - cy));
  return { x: cx, y: cy, r };
}

// Cuando la lluvia se seca, un arcoíris: se dibuja de izquierda a derecha, se
// queda un momento y se apaga. "dura" es todo, desde que empieza a salir.
const ARCOIRIS_COLORES = ["#E5534B", "#F0806A", "#E8B75C", "#4EA96B", "#3FB8AF", "#5AA9E6", "#A78BFA"];
const ARCOIRIS_MS = 4200;
const ARCOIRIS_SALE_MS = 1400;
const ARCOIRIS_SE_VA_MS = 1300;

// Un arco grande que nace abajo, más ancho que la pantalla, para que se vea
// solo un trozo, como los de verdad. Los radios van de fuera (rojo) a dentro.
function arcoiris(ancho, alto) {
  const r = ancho * 0.72;
  const grosor = Math.max(3, ancho / 90);
  return {
    x: ancho * 0.5,
    y: alto * 0.78,
    bandas: ARCOIRIS_COLORES.map((color, i) => ({ color, r: r - i * grosor })),
    grosor,
  };
}

// Cuánto se ve (0 a 1) y hasta dónde se ha dibujado (0 a 1) a los t ms de salir.
function momentoArcoiris(t) {
  if (!(t >= 0) || t >= ARCOIRIS_MS) return { luz: 0, barrido: t >= ARCOIRIS_MS ? 1 : 0 };
  const sube = Math.min(1, t / ARCOIRIS_SALE_MS);
  const baja = Math.min(1, (ARCOIRIS_MS - t) / ARCOIRIS_SE_VA_MS);
  // Frena al final, como todo lo que entra aquí.
  const barrido = 1 - (1 - sube) ** 3;
  return { luz: Math.min(sube, baja), barrido };
}

// En verano, luciérnagas: de la noche de San Juan, más o menos, a final de
// agosto. No caen: flotan y se encienden cada una a su ritmo.
function tocaLuciernagas(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return (m === 6 && d >= 21) || m === 7 || m === 8;
}

function crearLuciernagas(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: azar() * ancho,
    y: alto * (0.12 + azar() * 0.85),
    r: 1.3 + azar() * 1.1,
    sube: 6 + azar() * 12,
    vaiven: 16 + azar() * 30,
    ritmo: 0.5 + azar() * 0.7,
    late: 1.6 + azar() * 1.8,
    fase: azar() * Math.PI * 2,
  }));
}

// Cuánto brilla, de 0 a 1: un destello corto y luego un buen rato casi apagada.
const brilloLuciernaga = (l, segundos) => 0.08 + 0.92 * Math.max(0, Math.sin(segundos * l.late + l.fase)) ** 3;

// En septiembre, vilanos: entre las luciérnagas y las hojas no había nada. No caen: los lleva el aire de lado, y si les pasas el ratón cerca
// salen volando como si los soplaras.
function tocaVilanos(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.slice(5, 7) === "09";
}

// Oktoberfest: el fin de semana que se abre el primer barril, que es el sábado
// después del 15. Dura más, pero dos semanas de jarras cansan.
function tocaOktoberfest(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [anio, m, d] = hoyIso.split("-").map(Number);
  const sabado = 16 + ((6 - new Date(anio, 8, 16).getDay() + 7) % 7);
  return m === 9 && (d === sabado || d === sabado + 1);
}

// Cada brindis es un trago. Vacías, el siguiente las vuelve a llenar.
const JARRA_TRAGOS = 5;
const nivelJarra = (brindis) => 1 - (brindis % (JARRA_TRAGOS + 1)) / JARRA_TRAGOS;

// Lo que se acercan a los s segundos del brindis: de 0 a 1 al chocar, y de
// vuelta con un par de rebotes.
const BRINDIS_CHOCA_S = 0.16;

function acercaJarras(s) {
  if (!(s >= 0) || s > 1.2) return 0;
  if (s < BRINDIS_CHOCA_S) return (s / BRINDIS_CHOCA_S) ** 2;
  const t = s - BRINDIS_CHOCA_S;
  return Math.exp(-t * 5) * Math.cos(t * 9);
}

// Empiezan repartidos y algunos fuera por la izquierda, para que vayan entrando.
// "rayos" son los pelillos del paraguas, y "cabeceo" lo que se inclina al planear.
function crearVilanos(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: -60 + azar() * (ancho + 40),
    y: alto * (0.1 + azar() * 0.8),
    r: 5 + azar() * 4,
    v: 14 + azar() * 16,
    sube: -6 + azar() * 10,
    vaiven: 6 + azar() * 12,
    ritmo: 0.6 + azar() * 0.8,
    fase: azar() * Math.PI * 2,
    cabeceo: 0.15 + azar() * 0.25,
    rayos: 9 + Math.floor(azar() * 6),
  }));
}

// La víspera y el día de Reyes, la caravana: tres camellos con sus reyes que
// cruzan por abajo detrás de la estrella. Va encima de la nieve, como la guirnalda.
function tocaReyes(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-01-05") || hoyIso.endsWith("-01-06");
}

// Janucá: ocho noches, y la primera vela se enciende al anochecer de estos días.
// Va por la luna, como los de FESTIVOS_LUNA; acabada la tabla, deja de salir.
const JANUCA_EMPIEZA = ["2026-12-04", "2027-12-24", "2028-12-12"];
const JANUCA_NOCHES = 8;

// Qué noche es hoy, de 1 a 8, o null si no es Janucá.
function nocheJanuca(hoyIso) {
  if (!esIso(hoyIso)) return null;
  for (const desde of JANUCA_EMPIEZA) {
    const noche = Math.round((new Date(`${hoyIso}T12:00`) - new Date(`${desde}T12:00`)) / 86400000) + 1;
    if (noche >= 1 && noche <= JANUCA_NOCHES) return noche;
  }
  return null;
}

// Va encima de la nieve, como los Reyes.
function tocaJanuca(hoyIso, vista) {
  if (hoyIso === vista) return false;
  return nocheJanuca(hoyIso) !== null;
}

// Las velas que tocan esa noche, de 0 (la de la izquierda) a 7, en el orden en
// que se encienden: se colocan de derecha a izquierda y se enciende primero la
// nueva, así que van de izquierda a derecha.
function velasJanuca(noche) {
  if (!(noche >= 1 && noche <= JANUCA_NOCHES)) return [];
  return Array.from({ length: noche }, (_, i) => JANUCA_NOCHES - noche + i);
}

// Santa Lucía, el 13 de diciembre: en Suecia salen con una corona de velas. Va
// encima de la nieve. En 2028 cae en Janucá, y dos fuegos abajo no caben.
function tocaLucia(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista || nocheJanuca(hoyIso) !== null) return false;
  return hoyIso.endsWith("-12-13");
}

const LUCIA_VELAS = 7;

// La corona vista casi de lado: x va de -1 a 1 y z dice si está delante (1) o
// detrás (-1). Primero las de detrás, que es como hay que pintarlas.
function velasCorona(giro, n = LUCIA_VELAS) {
  return Array.from({ length: n }, (_, k) => {
    const angulo = giro + (k * Math.PI * 2) / n;
    return { k, x: Math.cos(angulo), z: Math.sin(angulo) };
  }).sort((a, b) => a.z - b.z);
}

// Midsommar: la víspera es el viernes entre el 19 y el 25 de junio, y el sábado
// sigue. Si cae en San Juan, como en 2028, gana la hoguera.
function tocaMidsommar(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista || tocaSanJuan(hoyIso, null)) return false;
  const [anio, m, d] = hoyIso.split("-").map(Number);
  const viernes = 19 + ((5 - new Date(anio, 5, 19).getDay() + 7) % 7);
  return m === 6 && (d === viernes || d === viernes + 1);
}

// Alrededor del palo se baila haciendo la rana, así que son ranas. Dan saltitos
// todo el rato; "brio" es lo que añade un clic, de 0 a 1.
const RANAS = 6;
const RANA_SALTO_S = 0.7;

function saltoRana(s, k, brio = 0) {
  const p = (((s / RANA_SALTO_S + k * 0.5) % 1) + 1) % 1;
  // Medio salto en el aire y medio en el suelo.
  return p < 0.5 ? Math.sin(p * 2 * Math.PI) * (7 + brio * 20) : 0;
}

// El 4 de julio, en vez de luciérnagas, una bengala. Fuegos artificiales no, que
// ya son los de Nochevieja.
function tocaCuatroJulio(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-07-04");
}

// Por dónde va la bengala al dibujar la estrella de un trazo, sin levantar la
// mano: de una punta a la segunda siguiente. p va de 0 a 1 y luego repite.
function puntoEstrella(p, r = 1) {
  const punta = (i) => -Math.PI / 2 + (i * Math.PI * 4) / 5;
  const donde = (((p % 1) + 1) % 1) * 5;
  const i = Math.floor(donde);
  const f = donde - i;
  const [a, b] = [punta(i), punta(i + 1)];
  return { x: r * (Math.cos(a) * (1 - f) + Math.cos(b) * f), y: r * (Math.sin(a) * (1 - f) + Math.sin(b) * f) };
}

// San Fermín, del 6 al 14 de julio. El 7 es Tanabata, que solo dura ese día.
function tocaSanFermin(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso >= `${hoyIso.slice(0, 4)}-07-06` && hoyIso <= `${hoyIso.slice(0, 4)}-07-14`;
}

// El 14 de julio, la fiesta de Francia. Es el último día de San Fermín, pero por la
// noche ya no hay encierro.
function tocaCatorceJulio(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-07-14");
}

// La torre a distintas alturas, de 0 a 1: lo ancha que es por fuera y el hueco entre
// las patas, desde el centro. Medida sobre la de verdad, 125 m de base y 330 de alto.
const EIFFEL = [[0, 0.19, 0.115], [0.17, 0.108, 0.058], [0.35, 0.056, 0.02], [0.5, 0.034, 0], [0.84, 0.013, 0], [0.88, 0.003, 0], [1, 0.001, 0]];
const EIFFEL_PISOS = [0.17, 0.35, 0.84];

function anchoEiffel(t) {
  const alto = Math.max(0, Math.min(1, t));
  const i = Math.max(1, EIFFEL.findIndex(([h]) => h >= alto));
  const [[h0, f0, d0], [h1, f1, d1]] = [EIFFEL[i - 1], EIFFEL[i]];
  const k = (alto - h0) / (h1 - h0);
  // Por fuera va en curva, que es lo que la hace ser ella; recta parece una antena.
  return { fuera: f0 * (f1 / f0) ** k, dentro: d0 + (d1 - d0) * k };
}

// Las luces que centellean, repartidas por el hierro: abajo hay más porque hay más torre.
function crearLucesEiffel(n, azar = Math.random) {
  return Array.from({ length: n }, () => {
    const y = azar() ** 1.5 * 0.86;
    const { fuera, dentro } = anchoEiffel(y);
    const x = dentro + azar() * (fuera - dentro);
    return { x: azar() < 0.5 ? -x : x, y, fase: azar(), ritmo: 2 + azar() * 4 };
  });
}

const TORO_CORRE = 300;
const TORO_TIRA = 5;

// El toro va a donde le llaman, pero pesa: tarda en arrancar y se pasa un poco
// al girar. En px y segundos.
function pasoToro({ x, v }, hacia, dt) {
  const quiere = Math.max(-TORO_CORRE, Math.min(TORO_CORRE, (hacia - x) * 3));
  const rapidez = v + (quiere - v) * Math.min(1, dt * TORO_TIRA);
  return { x: x + rapidez * dt, v: rapidez };
}

// El eclipse total del 2 de agosto de 2027, que pasa por Cádiz, Málaga y Ceuta.
function tocaEclipse(hoyIso, vista) {
  return hoyIso !== vista && hoyIso === "2027-08-02";
}

// La luna, un pelo más grande que el sol, que si no nunca lo taparía entero.
const ECLIPSE_LUNA = 1.05;

// p va de 0 a 1. x es dónde está la luna en radios del sol, y tapado, la parte del
// disco que se come. En medio va más despacio, para que la totalidad se vea.
function momentoEclipse(p) {
  const u = Math.max(-1, Math.min(1, p * 2 - 1));
  const x = 2.2 * (0.12 * u + 0.88 * u ** 3);
  const d = Math.abs(x);
  const r = ECLIPSE_LUNA;
  if (d >= 1 + r) return { x, tapado: 0, total: false };
  if (d <= r - 1) return { x, tapado: 1, total: true };
  const a = Math.acos((d * d + 1 - r * r) / (2 * d));
  const b = Math.acos((d * d + r * r - 1) / (2 * d * r));
  const comun = a - Math.sin(2 * a) / 2 + r * r * (b - Math.sin(2 * b) / 2);
  return { x, tapado: Math.min(1, comun / Math.PI), total: false };
}

// Las Fallas, del 15 al 19 de marzo. El 17 es San Patricio, que solo dura ese día.
function tocaFallas(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso >= `${hoyIso.slice(0, 4)}-03-15` && hoyIso <= `${hoyIso.slice(0, 4)}-03-19`;
}

// La mascletà empieza con petardos sueltos y acaba en traca: cada uno tarda un
// poco menos que el de antes. Devuelve cuándo suena cada uno, en segundos.
function crearMascleta(n, dura) {
  const huecos = Array.from({ length: n }, (_, i) => 0.86 ** i);
  const suma = huecos.reduce((a, b) => a + b, 0);
  let s = 0;
  return huecos.map((h) => {
    s += (h / suma) * dura;
    return s;
  });
}

// Lo que lleva quemado el ninot, de abajo arriba. Prende despacio y luego sube solo.
function quemaNinot(s, dura) {
  const k = Math.max(0, Math.min(1, s / dura));
  return k * k * (3 - 2 * k);
}

// La Feria de Abril: del lunes del alumbrado al domingo, dos semanas después de
// Semana Santa. Hay años que cae en mayo.
function tocaFeria(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const pascua = isoLocal(domingoDePascua(Number(hoyIso.slice(0, 4))));
  return hoyIso >= sumarDiasIso(pascua, 15) && hoyIso <= sumarDiasIso(pascua, 21);
}

// La portada, desde el centro del suelo y con la y hacia arriba. Las bombillas van
// por el borde de los arcos y los tejados; "orden" es cuándo se enciende cada una.
function crearPortada(ancho, cada = 8) {
  const u = ancho / 100;
  const arcos = [{ x: 0, r: 14 * u, pie: 20 * u }, { x: -32 * u, r: 9 * u, pie: 13 * u }, { x: 32 * u, r: 9 * u, pie: 13 * u }];
  const torres = [[-46.5, 34], [-18.5, 49], [18.5, 49], [46.5, 34]].map(([x, alto]) => ({ x: x * u, medio: 3.5 * u, alto: alto * u }));
  const muros = [{ x: -32 * u, medio: 11 * u, alto: 28 * u }, { x: 0, medio: 15 * u, alto: 42 * u }, { x: 32 * u, medio: 11 * u, alto: 28 * u }];
  const luces = [];
  const linea = (x0, y0, x1, y1) => {
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / cada));
    for (let i = 0; i <= n; i++) luces.push({ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n });
  };
  for (const a of arcos) {
    const n = Math.round((Math.PI * a.r) / cada);
    for (let i = 0; i <= n; i++) luces.push({ x: a.x + Math.cos((Math.PI * i) / n) * a.r, y: a.pie + Math.sin((Math.PI * i) / n) * a.r });
    for (const lado of [-1, 1]) linea(a.x + lado * a.r, 0, a.x + lado * a.r, a.pie - cada);
  }
  for (const m of muros) linea(m.x - m.medio, m.alto, m.x + m.medio, m.alto);
  for (const t of torres) {
    for (const lado of [-1, 1]) linea(t.x + lado * t.medio, 0, t.x + lado * t.medio, t.alto);
    linea(t.x - t.medio, t.alto, t.x, t.alto + 7 * u);
    linea(t.x, t.alto + 7 * u, t.x + t.medio, t.alto);
  }
  const alto = Math.max(...luces.map((l) => l.y));
  return { arcos, torres, muros, alto, luces: luces.map((l) => ({ ...l, orden: l.y / alto })) };
}

// El Día del Rey en Países Bajos. Si el 27 cae en domingo lo pasan al sábado.
function tocaDiaDelRey(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [a, m, d] = hoyIso.split("-").map(Number);
  return m === 4 && d === (new Date(a, 3, 27).getDay() === 0 ? 26 : 27);
}

// Las casas del canal, pegadas unas a otras y sin dos iguales seguidas.
const CASAS_TEJADOS = ["escalera", "campana", "pico"];
const CASAS_TONOS = 5;

function crearCasasCanal(ancho, azar = Math.random) {
  const casas = [];
  let x = -6;
  while (x < ancho) {
    const antes = casas.at(-1);
    const otro = (n, previo) => (previo === undefined ? Math.floor(azar() * n) : (previo + 1 + Math.floor(azar() * (n - 1))) % n);
    const w = 32 + azar() * 14;
    casas.push({ x, ancho: w, alto: 62 + azar() * 30, tejado: otro(CASAS_TEJADOS.length, antes?.tejado), tono: otro(CASAS_TONOS, antes?.tono), fase: azar() });
    x += w;
  }
  return casas;
}

// Entra por el lado más cercano a donde pulsas, que así se ve llegar. Las del carril
// de delante son más grandes y van más deprisa.
function crearBarca(ancho, xClic, azar = Math.random) {
  const sentido = xClic < ancho / 2 ? 1 : -1;
  const carril = azar() < 0.5 ? 0 : 1;
  return {
    sentido, carril, x: sentido > 0 ? -60 : ancho + 60,
    v: (carril ? 62 : 46) * (0.85 + azar() * 0.3),
    gente: 3 + Math.floor(azar() * 3), fase: azar() * 6, tono: Math.floor(azar() * 3),
  };
}

// La Tamborrada de San Sebastián: 24 horas de tambores, de medianoche a medianoche.
function tocaTamborrada(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-01-20");
}

// La compañía en dos filas: soldados con tambor y cocineros con barril, a turnos.
function crearCompania(ancho, azar = Math.random) {
  return [0, 1].flatMap((fila) => {
    const n = Math.max(3, Math.floor(ancho / 50)) + (fila ? 0 : 1);
    return Array.from({ length: n }, (_, i) => ({
      fila, x: ((i + 0.5) / n) * ancho, cocinero: (i + fila) % 2 === 0, pelo: Math.floor(azar() * 4), fase: (azar() - 0.5) * 0.05,
    }));
  });
}

// Lo alto que va cada palillo, de 0 (en el parche) a 1. Tras un clic redoblan:
// más rápido y más bajo, que así es como se hace.
const REDOBLE_S = 1.3;
const TAMBOR_COMPAS_S = 0.5;

function palillosTambor(s, desdeClic = Infinity) {
  const redobla = desdeClic >= 0 && desdeClic < REDOBLE_S;
  const vueltas = s / (redobla ? 0.13 : TAMBOR_COMPAS_S * 2);
  const alto = redobla ? 0.5 : 1;
  return [0, 0.5].map((k) => Math.abs(Math.sin((vueltas + k / 2) * Math.PI * 2)) * alto);
}

// Up Helly Aa: el último martes de enero, en las Shetland desfilan de vikingos y
// le tiran las antorchas a un barco hasta que arde entero.
function tocaHelly(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [a, m, d] = hoyIso.split("-").map(Number);
  return m === 1 && d > 24 && new Date(a, 0, d).getDay() === 2;
}

const HELLY_ANTORCHAS = 6;
const HELLY_PRENDE_S = 1.2;
const HELLY_BARBAS = ["#C2632A", "#8A4B22", "#D9A441", "#5A3820"];

// Lo que arde, de 0 a 1: cada antorcha prende poco a poco desde que cae.
const fuegoBarco = (s, impactos) => Math.min(1, impactos.reduce((suma, t) => suma + Math.max(0, Math.min(1, (s - t) / HELLY_PRENDE_S)), 0) / HELLY_ANTORCHAS);

// Dos a cada lado del barco, mirando hacia él. El de fuera, un poco más grande.
function crearVikingos(ancho, azar = Math.random) {
  return [20, 48, ancho - 48, ancho - 20].map((x, i) => ({
    x, lado: i < 2 ? 1 : -1, talla: i % 3 ? 0.95 : 1.12, capa: i, barba: HELLY_BARBAS[Math.floor(azar() * HELLY_BARBAS.length)], fase: azar() * 6,
  }));
}

// La antorcha por el aire: recta de lado y con su arco hacia arriba.
function puntoAntorcha(desde, hasta, k) {
  const sube = 60 + Math.abs(hasta.x - desde.x) * 0.25;
  return { x: desde.x + (hasta.x - desde.x) * k, y: desde.y + (hasta.y - desde.y) * k - Math.sin(k * Math.PI) * sube };
}

// La Candelaria: en Francia, el día de los crepes.
function tocaCandelaria(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-02-02");
}

// Un crepe por el aire: lo alto que va (de 0 a 1), lo que se abre al girar y si ya
// enseña la otra cara. Da vuelta y media, para caer siempre del otro lado.
function vueltaCrepe(k) {
  const giro = k * Math.PI * 3;
  return { alto: 4 * k * (1 - k), abre: Math.abs(Math.sin(giro)), otra: Math.cos(giro) < 0 };
}

// Salta hasta donde pulsas, sin pasarse ni quedarse en nada.
const altoCrepe = (sartenY, clicY) => Math.max(110, Math.min(330, sartenY - clicY));

// De la masa cruda, casi blanca, al dorado.
function colorCrepe(hecho) {
  const [cruda, dorada] = [[250, 236, 200], [236, 184, 100]];
  return `rgb(${cruda.map((c, i) => Math.round(c + (dorada[i] - c) * hecho)).join(", ")})`;
}

// El Día de Pi: el 14 de marzo, que en inglés se escribe 3/14.
function tocaPi(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-03-14");
}

const PI_CIFRAS = "14159265358979323846264338327950288419716939937510";

// La moneda da una vuelta, se queda un rato en la marca y vuelve rodando. "k" es
// el tiempo en idas: 0 en la salida, 1 al llegar.
function vueltaPi(k) {
  const suave = (p) => p * p * (3 - 2 * p);
  const c = ((Math.max(0, k) % 2.6) + 2.6) % 2.6;
  if (c < 1) return suave(c);
  if (c < 1.5) return 1;
  return c < 2.3 ? 1 - suave((c - 1.5) / 0.8) : 0;
}

// Cuantas más cifras, más pequeñas, para que quepan en una línea.
const letraPi = (cuantas, ancho) => Math.min(30, ancho / ((cuantas + 2) * 0.62));

// Los barcos dragón: el día 5 del mes 5 chino. Lo sabe el calendario del propio
// Chrome, así que no hay tabla que se acabe. El mes repetido, "5bis", no cuenta.
function tocaBarcosDragon(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const partes = new Intl.DateTimeFormat("en-u-ca-chinese", { month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(new Date(`${hoyIso}T12:00:00Z`));
  const parte = (tipo) => partes.find((p) => p.type === tipo)?.value;
  return parte("month") === "5" && parte("day") === "5";
}

// Lo que avanza cada barco por segundo, de la salida (0) a la meta (1). El último
// es el tuyo: sin remar no llega, y con unas ocho paladas gana.
const REGATA_RITMOS = [0.088, 0.1, 0.062];
const PALADA_EMPUJE = 0.085;
const REGATA_TOPE = 0.34;
const REGATA_FRENO = 1.7;

// Cada palada empuja de golpe y se va perdiendo hasta volver al ritmo de siempre.
function avanzarBarco({ x, v }, dt, ritmo) {
  const nueva = ritmo + (v - ritmo) * Math.exp(-dt * REGATA_FRENO);
  return { x: Math.min(1.03, x + nueva * dt), v: nueva };
}

// La Mercè, la fiesta de Barcelona.
function tocaMerce(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-09-24");
}

// Un tres de siete: cuántos hay en cada piso, de abajo arriba. Los dos últimos
// son la acotxadora y la enxaneta, que es la que levanta la mano.
const CASTELL = [3, 3, 3, 3, 2, 1, 1];
const CASTELL_CADA_S = 1.3;

// Con cada clic sube un piso ya; si no tocas nada, van subiendo solos.
function pisosCastell(s, clics) {
  return Math.min(CASTELL.length, Math.max(0, Math.floor(s / CASTELL_CADA_S)) + clics);
}

// Cada casteller, con lo que mide su piso: arriba van los pequeños.
function crearCastell(paso) {
  const lista = [];
  let y = 0;
  CASTELL.forEach((cuantos, piso) => {
    const alto = paso * (piso < 4 ? 1 : [0.85, 0.66, 0.6][piso - 4]);
    for (let i = 0; i < cuantos; i++) lista.push({ piso, x: (i - (cuantos - 1) / 2) * alto * 0.52, y, alto });
    y += alto * 0.8;
  });
  return lista;
}

// Las Perseidas, las tres noches que más caen.
function tocaPerseidas(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return /-08-1[123]$/.test(hoyIso);
}

// Salen todas del mismo punto del cielo, como las de verdad: más largas y más
// rápidas cuanto más lejos de él. Con destino pasa por ahí, que es donde pulsas.
function crearPerseida(ancho, alto, radiante, destino = null, azar = Math.random) {
  const x = destino?.x ?? ancho * (0.02 + azar() * 0.96);
  const y = destino?.y ?? alto * (0.05 + azar() * 0.7);
  const lejos = Math.hypot(x - radiante.x, y - radiante.y);
  // Justo encima del punto no hay hacia dónde: hacia abajo.
  const [dx, dy] = lejos < 1 ? [0, 1] : [(x - radiante.x) / lejos, (y - radiante.y) / lejos];
  const recorre = 70 + Math.min(lejos, 500) * 0.35 + azar() * 40;
  return {
    x: x - dx * recorre * 0.6, y: y - dy * recorre * 0.6, dx, dy, recorre,
    cola: recorre * (0.5 + azar() * 0.2),
    dura: 0.45 + azar() * 0.35,
    // Una de cada ocho es un bólido: más gorda y deja humo.
    bolido: azar() < 0.125,
  };
}

// La Tomatina, el último miércoles de agosto.
function tocaTomatina(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [a, m, d] = hoyIso.split("-").map(Number);
  return m === 8 && d >= 25 && new Date(a, 7, d).getDay() === 3;
}

// La mancha de un tomate: el borde a picos desiguales, y los churretes, que salen
// de la mitad de abajo y cada uno cae lo suyo.
function crearMancha(r, azar = Math.random) {
  const picos = 14;
  return {
    borde: Array.from({ length: picos }, (_, i) => ({ a: ((i + (azar() - 0.5) * 0.5) / picos) * Math.PI * 2, r: r * (i % 2 ? 0.62 + azar() * 0.2 : 0.9 + azar() * 0.5) })),
    churretes: Array.from({ length: 3 }, (_, i) => ({ x: r * ((i - 1) * 0.5 + (azar() - 0.5) * 0.25), largo: r * (0.35 + azar() * 1.1), ancho: r * (0.15 + azar() * 0.1) })),
  };
}

const CARAVANA_SEPARA = 64;
const CARAVANA_PASOS = 1.1;

// Dónde va el camello "i" (0 el primero) a los s segundos, cuánto sube el
// lomo y el giro de cada pata. Los camellos andan "de lado": las dos patas de
// un costado van a la vez, así que la de delante y la de detrás que se ven se
// mueven juntas, y las del otro lado al revés.
function pasoCamello(s, i, v) {
  const fase = 2 * Math.PI * CARAVANA_PASOS * s + i * 0.9;
  const vaiven = Math.sin(fase) * 0.38;
  return {
    x: -40 - i * CARAVANA_SEPARA + v * s,
    bote: Math.abs(Math.sin(fase)) * 2.2,
    cerca: vaiven,
    lejos: -vaiven,
  };
}

// Lo que tarda en salir el último por la derecha.
function duraCaravana(ancho, v, n = 3) {
  return (ancho + 80 + (n - 1) * CARAVANA_SEPARA) / v;
}

// San Valentín: corazones en vez de la escarcha, que ese día cae en pleno invierno.
function tocaCorazones(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-02-14");
}

const CORAZON_TONOS = 4;

// Suben desde abajo como globos, unos detrás de otros, meciéndose. "late" es lo
// que tarda cada latido: no todos van al mismo ritmo.
function crearCorazones(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    x: ancho * (0.06 + azar() * 0.88),
    y0: alto + 20 + azar() * 40,
    tam: 7 + azar() * 7,
    sube: 38 + azar() * 40,
    vaiven: 8 + azar() * 14,
    ritmo: 0.6 + azar() * 0.8,
    fase: azar() * Math.PI * 2,
    tono: Math.floor(azar() * CORAZON_TONOS),
    sale: i * 330 + azar() * 300,
    late: 0.8 + azar() * 0.5,
  }));
}

// El tamaño en cada momento: dos golpes seguidos, el segundo más flojo, y luego
// descansa. Como suena un corazón de verdad: pum-pum... pum-pum.
function latidoCorazon(s, periodo) {
  const t = ((s % periodo) + periodo) % periodo;
  const golpe = (centro, fuerza) => fuerza * Math.exp(-(((t - centro) / 0.06) ** 2));
  return 1 + golpe(0.08, 0.14) + golpe(0.3, 0.08);
}

// Al pasar el ratón por uno, estalla en corazoncitos que salen en corona y caen.
function estallidoCorazon(n, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => {
    const angulo = (i / n) * Math.PI * 2 + (azar() - 0.5) * 0.5;
    const v = 60 + azar() * 60;
    return { vx: Math.cos(angulo) * v, vy: Math.sin(angulo) * v - 30, tam: 2.5 + azar() * 2, giro: (azar() - 0.5) * 6 };
  });
}

// Carnaval: del sábado al martes antes de Ceniza, que va a 46 días de Pascua.
// Serpentinas que se desenrollan desde arriba y confeti cayendo.
const CARNAVAL_TONOS = ["oro", "coral", "jade", "azul", "lila", "rosa"];

function tocaCarnaval(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const pascua = isoLocal(domingoDePascua(Number(hoyIso.slice(0, 4))));
  return hoyIso >= sumarDiasIso(pascua, -50) && hoyIso <= sumarDiasIso(pascua, -47);
}

// Una serpentina cae rizándose: como un muelle visto de lado. Si el radio es
// mayor que lo que baja cada vuelta, se cierran bucles, que es lo que hace el papel.
function rizoSerpentina(largo, { vueltas = 5, radio = 7, pasos = 90 } = {}) {
  const puntos = [];
  for (let i = 0; i <= pasos; i += 1) {
    const t = i / pasos;
    const angulo = t * vueltas * Math.PI * 2;
    // Al principio está tirante; los rizos se abren según baja.
    const r = radio * Math.min(1, t * 3);
    puntos.push([r * Math.sin(angulo), t * largo - r * 0.8 * Math.cos(angulo) + r * 0.8]);
  }
  return puntos.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
}

function crearSerpentinas(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    x: ancho * ((i + 0.5 + (azar() - 0.5) * 0.6) / n),
    largo: 70 + azar() * 130,
    vueltas: 3 + Math.round(azar() * 4),
    radio: 4 + azar() * 5,
    tono: CARNAVAL_TONOS[i % CARNAVAL_TONOS.length],
    baja: i * 140 + azar() * 220,
    periodo: 2.4 + azar() * 1.4,
  }));
}

function crearConfetiCarnaval(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    x: azar() * ancho,
    tam: 4 + azar() * 4,
    tira: i % 3 === 0,
    tono: CARNAVAL_TONOS[Math.floor(azar() * CARNAVAL_TONOS.length)],
    cae: 3.2 + azar() * 2.6,
    espera: azar() * 4.5,
    vaiven: 8 + azar() * 22,
    giro: (azar() < 0.5 ? -1 : 1) * (360 + azar() * 540),
  }));
}

// Diwali, el día y el siguiente, con las fechas de "cd festivos": una fila de
// diyas abajo que se encienden del centro hacia fuera, como se van pasando la
// llama de una a otra.
const DIWALI_DIAS = 2;

function tocaDiwali(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return FESTIVOS_LUNA.diwali.some((dia) => hoyIso >= dia && hoyIso < sumarDiasIso(dia, DIWALI_DIAS));
}

function crearDiyas(ancho, azar = Math.random) {
  const n = Math.max(5, Math.round(ancho / 50));
  const centro = (n - 1) / 2;
  return Array.from({ length: n }, (_, i) => ({
    x: ((i + 0.5) / n) * ancho,
    tam: 20 + azar() * 6,
    // Del centro hacia fuera, las dos de cada lado a la vez, con algo de mano.
    enciende: Math.abs(i - centro) * 260 + azar() * 90,
    tiembla: 0.9 + azar() * 0.7,
  }));
}

// Día de Muertos, el 1 y el 2 de noviembre: una tira de papel picado de lado a
// lado y pétalos de caléndula (cempasúchil) cayendo. Va antes que las hojas.
const PICADO_TONOS = ["rosa", "coral", "oro", "jade", "azul", "lila"];

function tocaMuertos(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-11-01") || hoyIso.endsWith("-11-02");
}

// Una banderita con sus agujeros: el contorno con el borde de abajo en picos y,
// con evenodd, cada recorte un hueco. Tres dibujos que se van alternando: una
// flor, una calavera y un rombo con su orla.
function banderaPicada(patron, ancho = 30, alto = 36) {
  const f = (n) => Number(n.toFixed(1));
  const picos = 6;
  let d = `M0 0H${ancho}V${alto - 4}`;
  for (let i = picos; i > 0; i -= 1) d += `L${f(((i - 0.5) / picos) * ancho)} ${alto}L${f(((i - 1) / picos) * ancho)} ${alto - 4}`;
  d += "Z";
  const circulo = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${r} ${r} 0 1 0 ${f(r * 2)} 0a${r} ${r} 0 1 0 ${f(-r * 2)} 0Z`;
  const rombo = (cx, cy, r) => `M${f(cx)} ${f(cy - r)}L${f(cx + r)} ${f(cy)}L${f(cx)} ${f(cy + r)}L${f(cx - r)} ${f(cy)}Z`;
  const cx = ancho / 2;
  const cy = alto * 0.48;
  // La orla de arriba, en todas: una fila de rombitos.
  for (let i = 1; i < 6; i += 1) d += rombo((i / 6) * ancho, 4.5, 1.6);
  if (patron === 0) {
    d += circulo(cx, cy, 2.6);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      d += circulo(cx + Math.cos(a) * 6.5, cy + Math.sin(a) * 6.5, 2.4);
    }
  } else if (patron === 1) {
    d += circulo(cx - 3.6, cy - 1.5, 2.6) + circulo(cx + 3.6, cy - 1.5, 2.6);
    d += `M${f(cx)} ${f(cy + 1.8)}L${f(cx + 1.5)} ${f(cy + 4.2)}H${f(cx - 1.5)}Z`;
    for (let i = -2; i <= 2; i += 1) d += `M${f(cx + i * 2.2 - 0.7)} ${f(cy + 6.4)}h1.4v2.6h-1.4Z`;
  } else {
    d += rombo(cx, cy, 8) + rombo(cx, cy, 3.2);
    for (const [dx, dy] of [[-10, -6], [10, -6], [-10, 8], [10, 8]]) d += circulo(cx + dx, cy + dy, 1.6);
  }
  return d;
}

function crearPapelPicado(ancho, azar = Math.random) {
  const n = Math.max(5, Math.round(ancho / 36));
  return Array.from({ length: n }, (_, i) => ({
    x: ((i + 0.5) / n) * ancho,
    tono: PICADO_TONOS[i % PICADO_TONOS.length],
    patron: i % 3,
    // La cuerda cae un poco en el centro: las de en medio, más abajo.
    caida: Math.sin(((i + 0.5) / n) * Math.PI) * 10,
    baja: i * 90 + azar() * 80,
    periodo: 2.2 + azar() * 1.2,
  }));
}

function crearCalendulas(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: azar() * ancho,
    tam: 5 + azar() * 4,
    tono: azar() < 0.65 ? "naranja" : "amarillo",
    cae: 4.5 + azar() * 3,
    espera: 0.6 + azar() * 5,
    vaiven: 10 + azar() * 24,
    giro: (azar() < 0.5 ? -1 : 1) * (180 + azar() * 360),
  }));
}

// San Patricio, el 17 de marzo: tréboles en vez de la escarcha. Entre todos va
// uno de cuatro hojas, y si lo pillas con el ratón, suerte.
function tocaTreboles(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-03-17");
}

const TREBOL_TONOS = 3;

// Caen como las hojas, de lado a lado y girando. El de cuatro nunca es el primero
// ni el último: el primero sale antes de que mires y el último ya no da tiempo.
function crearTreboles(n, ancho, alto, azar = Math.random) {
  const suerte = n > 2 ? 1 + Math.floor(azar() * (n - 2)) : 0;
  return Array.from({ length: n }, (_, i) => ({
    x: ancho * (0.06 + azar() * 0.88),
    y0: -24 - azar() * 30,
    tam: 8 + azar() * 6,
    baja: Math.max(alto, 300) / (9 + azar() * 4),
    vaiven: 10 + azar() * 18,
    ritmo: 0.7 + azar() * 0.8,
    fase: azar() * Math.PI * 2,
    giro: (azar() < 0.5 ? -1 : 1) * (0.6 + azar() * 1.2),
    tono: Math.floor(azar() * TREBOL_TONOS),
    hojas: i === suerte ? 4 : 3,
    sale: i * 420 + azar() * 300,
  }));
}

// Semana Santa, del Domingo de Ramos al Lunes de Pascua: tres huevos pintados
// asomando por los bordes. Cae siempre con los pétalos o la escarcha, y gana.
function tocaPascua(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const pascua = isoLocal(domingoDePascua(Number(hoyIso.slice(0, 4))));
  return hoyIso >= sumarDiasIso(pascua, -7) && hoyIso <= sumarDiasIso(pascua, 1);
}

const HUEVO_TONOS = 4;
const HUEVO_DIBUJOS = ["rayas", "puntos", "zigzag"];
const HUEVO_LADOS = ["abajo", "izquierda", "derecha"];

// Uno por borde, para que haya que buscarlos, y nunca en las esquinas, que ahí
// están los botones. pos es dónde, a lo largo de su borde (de 0 a 1).
function crearHuevos(azar = Math.random) {
  const tonos = Array.from({ length: HUEVO_TONOS }, (_, i) => i).sort(() => azar() - 0.5);
  return HUEVO_LADOS.map((lado, i) => ({
    lado,
    pos: 0.25 + azar() * 0.5,
    giro: (azar() - 0.5) * 30,
    tono: tonos[i],
    dibujo: HUEVO_DIBUJOS[i],
    asoma: 0.45 + azar() * 0.15,
  }));
}

// El Año Nuevo chino y los dos días de después, farolillos rojos en vez de la
// escarcha. Las fechas son las de "cd festivos", que van con la luna.
const FAROLILLOS_DIAS = 3;

function tocaFarolillos(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return FESTIVOS_LUNA.lunar.some((dia) => hoyIso >= dia && hoyIso < sumarDiasIso(dia, FAROLILLOS_DIAS));
}

// El animal del año que empieza. 2020 fue el de la rata, y van de doce en doce.
const ANIMALES_CHINOS = ["rata", "buey", "tigre", "conejo", "dragon", "serpiente", "caballo", "cabra", "mono", "gallo", "perro", "cerdo"];
const animalChino = (anio) => ANIMALES_CHINOS[(((anio - 2020) % 12) + 12) % 12];

// "Del caballo", pero "de la cabra".
const ANIMALES_FEMENINOS = new Set(["rata", "serpiente", "cabra"]);
const saludoChino = (anio) => {
  const animal = animalChino(anio);
  return tr(ANIMALES_FEMENINOS.has(animal) ? "farolillos.feliza" : "farolillos.feliz", { animal: tr(`animal.${animal}`) });
};

// Cuelgan de arriba con cuerdas de largos distintos, repartidos a lo ancho, y
// se balancean cada uno a su ritmo, los grandes más despacio, como un péndulo.
function crearFarolillos(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => {
    const tam = 16 + azar() * 10;
    return {
      x: ancho * ((i + 0.5 + (azar() - 0.5) * 0.5) / n),
      cuerda: 14 + azar() * 60,
      tam,
      periodo: 2.2 + tam * 0.05 + azar() * 0.6,
      amplitud: 4 + azar() * 6,
      baja: i * 160 + azar() * 200,
    };
  });
}

// El fin del Ramadán y los dos días de fiesta de después: la media luna, que es
// la que lo marca, y faroles fanous. La fecha puede moverse un día con la luna.
const EID_DIAS = 3;
const FANOUS_TONOS = 3;

function tocaEid(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return FESTIVOS_LUNA.fitr.some((dia) => hoyIso >= dia && hoyIso < sumarDiasIso(dia, EID_DIAS));
}

// Los faroles en los dos tercios de la izquierda: la esquina de la derecha es de la luna.
function crearFanous(n, ancho, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    x: ancho * 0.66 * ((i + 0.5 + (azar() - 0.5) * 0.4) / n),
    cuerda: 10 + azar() * 46,
    tam: 15 + azar() * 7,
    periodo: 2.6 + azar() * 1.2,
    amplitud: 3 + azar() * 4,
    tono: i % FANOUS_TONOS,
    baja: 300 + i * 260 + azar() * 160,
  }));
}

// Por arriba, que abajo están los números. Cada una parpadea a su ritmo.
function crearEstrellasEid(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, () => ({
    x: ancho * (0.04 + azar() * 0.92),
    y: alto * (0.03 + azar() * 0.3),
    tam: 4 + azar() * 6,
    ritmo: 1.4 + azar() * 1.8,
    espera: 400 + azar() * 1800,
  }));
}

// Holi, la fiesta de los colores: el día de la tabla, un solo día.
const HOLI_TONOS = 5;

function tocaHoli(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return FESTIVOS_LUNA.holi.includes(hoyIso);
}

// Dónde revienta cada puñado: repartidos por el popup, unos detrás de otros y
// sin repetir color seguido.
function crearRafagas(n, ancho, alto, azar = Math.random) {
  let antes = -1;
  return Array.from({ length: n }, (_, i) => {
    let tono = Math.floor(azar() * HOLI_TONOS);
    if (tono === antes) tono = (tono + 1) % HOLI_TONOS;
    antes = tono;
    return { x: ancho * (0.12 + azar() * 0.76), y: alto * (0.12 + azar() * 0.7), sale: i * 450 + azar() * 250, tono };
  });
}

// El polvo de un puñado: sale en todas direcciones, el fino más lejos y más
// despacio en caer, como el de verdad, que se queda flotando.
function crearPolvo(n, azar = Math.random) {
  return Array.from({ length: n }, () => {
    const angulo = azar() * Math.PI * 2;
    const fino = azar();
    const v = 40 + fino * 160;
    return { vx: Math.cos(angulo) * v, vy: Math.sin(angulo) * v - 30, tam: 2 + (1 - fino) * 5, vida: 1.6 + fino * 1.8 };
  });
}

// El Orgullo, el 28 de junio: una cinta arcoíris que ondea por arriba, en vez
// de las luciérnagas de esas noches.
function tocaOrgullo(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-06-28");
}

// La noche de San Juan: la víspera y el día, 23 y 24 de junio.
function tocaSanJuan(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-06-23") || hoyIso.endsWith("-06-24");
}

// Las lenguas de la hoguera: las del centro, más altas. Cada una con su ritmo,
// que si van a la vez parece un dibujo y no fuego.
function crearLenguas(n, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => {
    const centro = 1 - Math.abs(i - (n - 1) / 2) / ((n - 1) / 2 || 1);
    return { dx: (i - (n - 1) / 2) * 9, alto: 26 + centro * 30 + azar() * 8, ancho: 9 + centro * 5, ritmo: 5 + azar() * 4, fase: azar() * Math.PI * 2 };
  });
}

// Lo alta que está una lengua en el segundo s: entre el 75 % y el 110 %, con
// dos ondas mezcladas para que no se vea el compás.
function alturaLengua({ alto, ritmo, fase }, s) {
  const baile = (Math.sin(s * ritmo + fase) + Math.sin(s * ritmo * 1.7 + fase * 2) * 0.5) / 1.5;
  return alto * (0.925 + baile * 0.175);
}

// Las pavesas: suben deprisa, se frenan y se apagan. Las pequeñas suben más.
function crearPavesas(n, azar = Math.random) {
  return Array.from({ length: n }, () => {
    const chica = azar();
    return { vx: (azar() - 0.5) * 40, vy: -(50 + chica * 90), tam: 0.8 + (1 - chica) * 1.8, vida: 1.4 + chica * 1.8, fase: azar() * Math.PI * 2 };
  });
}

// Tanabata, el 7 de julio: las dos estrellas que el río del cielo separa todo
// el año se encuentran esa noche, y se cuelgan deseos en tiras de papel.
function tocaTanabata(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-07-07");
}

// Los cinco colores de siempre, sin repetir uno al lado de otro.
const TANZAKU_TONOS = 5;

function crearTanzaku(n, ancho, azar = Math.random) {
  let antes = -1;
  return Array.from({ length: n }, (_, i) => {
    let tono = Math.floor(azar() * TANZAKU_TONOS);
    if (tono === antes) tono = (tono + 1) % TANZAKU_TONOS;
    antes = tono;
    return { x: ancho * (0.08 + (0.84 * (i + 0.5)) / n), cuerda: 10 + azar() * 34, largo: 30 + azar() * 10, tono, fase: azar() * Math.PI * 2 };
  });
}

// Lo que se inclina una tira, en radianes: un vaivén suave, y el viento las
// empuja a todas hacia el mismo lado, que si no se cruzan como tijeras.
function anguloTanzaku({ fase }, s, viento = 0) {
  return Math.sin(s * 1.6 + fase) * (0.08 + viento * 0.1) + viento * 0.32;
}

// Las estrellas del río: a lo largo de una franja en diagonal, más juntas en el
// centro, que es como se ve la Vía Láctea.
function crearViaLactea(n, ancho, alto, azar = Math.random) {
  const y0 = alto * 0.34;
  const y1 = alto * 0.12;
  return Array.from({ length: n }, () => {
    const t = azar();
    const desvio = (azar() + azar() + azar() - 1.5) * alto * 0.05;
    return { x: t * ancho, y: y0 + (y1 - y0) * t + desvio, r: 0.5 + azar() * 1.2, fase: azar() * Math.PI * 2 };
  });
}

// Dónde va cada una a los s segundos: salen de cada orilla y a los "dura" se
// juntan en medio, frenando al final como quien llega.
function encuentroEstrellas(s, ancho, dura) {
  const p = Math.min(1, Math.max(0, s / dura));
  const llega = 1 - (1 - p) ** 3;
  return { orihime: ancho * (0.14 + 0.32 * llega), hikoboshi: ancho * (0.86 - 0.32 * llega), llega, juntas: p >= 1 };
}

const CINTA_FRANJAS = 6;

// Cuánto sube o baja la cinta en x a los s segundos. La onda viaja hacia la
// derecha, y la punta suelta se mueve más que la que va sujeta a la izquierda.
// "roce" es lo que la agita el ratón: más cerca, más.
function ondaCinta(x, s, ancho, { amplitud = 7, longitud = 140, velocidad = 1.6, raton = null } = {}) {
  const suelta = 0.35 + 0.65 * Math.min(1, Math.max(0, x / ancho));
  let y = Math.sin((x / longitud - s * velocidad) * Math.PI * 2) * amplitud * suelta;
  if (raton) {
    const d = Math.abs(x - raton.x);
    const roce = Math.max(0, 1 - d / 90) * Math.max(0, 1 - Math.abs(raton.y) / 120);
    y += Math.sin(s * 8 + x / 30) * 7 * roce;
  }
  return y;
}

// Chuseok son tres días: el de la luna llena de la tabla, el de antes y el de
// después. Sale la luna con el conejo que machaca los pasteles de arroz.
function tocaChuseok(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return FESTIVOS_LUNA.chuseok.some((dia) => hoyIso >= sumarDiasIso(dia, -1) && hoyIso <= sumarDiasIso(dia, 1));
}

// El mazo del conejo, en grados: sube despacio, baja de golpe y se queda un
// momento en el mortero. 0 es abajo, golpeando.
const MAZO_ARRIBA = 70;

function mazoConejo(s, periodo = 1.1) {
  const t = ((s % periodo) + periodo) % periodo / periodo;
  if (t < 0.55) return MAZO_ARRIBA * (1 - (1 - t / 0.55) ** 2);
  if (t < 0.7) return MAZO_ARRIBA * (1 - ((t - 0.55) / 0.15) ** 2);
  return 0;
}

// Songkran, el año nuevo tailandés: del 13 al 15 de abril, siempre los mismos
// días, y la gente se moja a cubos y con pistolas de agua por la calle.
function tocaSongkran(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return m === 4 && d >= 13 && d <= 15;
}

// Los chorros de las pistolas: entran por los dos lados, uno a cada lado por
// turnos, y caen dentro del popup. "alto" es lo que sube el arco.
function crearChorros(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    lado: i % 2 === 0 ? 1 : -1,
    y0: alto * (0.35 + azar() * 0.45),
    alcance: ancho * (0.35 + azar() * 0.4),
    alto: alto * (0.12 + azar() * 0.18),
    sale: i * 700 + azar() * 300,
  }));
}

// Dónde va el agua de un chorro a una parte s del camino, de 0 (la pistola) a 1
// (donde cae). Una parábola: sube, y cae un poco más abajo de donde salió.
function puntoChorro({ lado, y0, alcance, alto }, s, ancho) {
  const x = lado === 1 ? s * alcance : ancho - s * alcance;
  return { x, y: y0 - 4 * alto * s * (1 - s) + s * s * alto * 0.4 };
}

// Las gotas de una salpicadura: saltan hacia arriba en abanico y la gravedad
// las baja. Las gordas suben menos.
function crearSalpicadura(n, azar = Math.random) {
  return Array.from({ length: n }, () => {
    const angulo = -Math.PI / 2 + (azar() - 0.5) * Math.PI * 0.9;
    const fina = azar();
    const v = 80 + fina * 140;
    return { vx: Math.cos(angulo) * v, vy: Math.sin(angulo) * v, tam: 1.2 + (1 - fina) * 2.8, vida: 0.7 + azar() * 0.6 };
  });
}

// Mayo y junio no tenían nada: entre los pétalos y las luciérnagas, mariposas.
function tocaMariposas(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  const [, m, d] = hoyIso.split("-").map(Number);
  return m === 5 || (m === 6 && d <= 20);
}

// Cuatro de las de aquí: la monarca, la limonera, una azul y la de la col.
const MARIPOSA_TONOS = 4;

// Entran por los lados, unas por cada uno. Las que llevan "posa" bajan a esa
// tarjeta, se quedan un rato abriendo y cerrando las alas despacio y se van.
// "posa" lo pone el popup, que es quien sabe dónde están las tarjetas.
function crearMariposas(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => {
    const izquierda = i % 2 === 0;
    return {
      x0: izquierda ? -20 : ancho + 20,
      y0: alto * (0.15 + azar() * 0.7),
      vx: (28 + azar() * 26) * (izquierda ? 1 : -1),
      vy: -6 + azar() * 12,
      tam: 7.5 + azar() * 4,
      aleteo: 7 + azar() * 4,
      vaiven: 10 + azar() * 18,
      ritmo: 0.7 + azar() * 0.9,
      fase: azar() * Math.PI * 2,
      tono: Math.floor(azar() * MARIPOSA_TONOS),
      sale: i * 450 + azar() * 400,
      llega: 2.6 + azar() * 1.2,
      quieta: 3 + azar() * 2,
    };
  });
}

// Lo abiertas que van las alas, de 0 (juntas, de canto) a 1. Posada, despacio.
function alasMariposa(s, m, posada = false) {
  const ritmo = posada ? 0.45 : m.aleteo;
  return (1 + Math.sin(2 * Math.PI * ritmo * s + m.fase)) / 2;
}

const suave = (t) => t * t * (3 - 2 * t);

// Dónde está a los s segundos de salir. Al aletear sube un poco y al planear
// baja, que es lo que hace que una mariposa no vuele recta.
function vueloMariposa(m, s) {
  const libre = (x0, y0, t) => ({
    x: x0 + m.vx * t + Math.sin(t * m.ritmo * 1.7 + m.fase) * m.vaiven * 0.6,
    y: y0 + m.vy * t + Math.sin(t * m.ritmo + m.fase) * m.vaiven - alasMariposa(t, m) * 2.5,
  });
  if (!m.posa || s < 0) return { ...libre(m.x0, m.y0, Math.max(s, 0)), posada: false, rumbo: Math.sign(m.vx) };
  if (s < m.llega) {
    // Se acerca dando tumbos, que se calman según llega.
    const k = suave(s / m.llega);
    const sin = libre(m.x0, m.y0, s);
    return { x: sin.x + (m.posa.x - sin.x) * k, y: sin.y + (m.posa.y - sin.y) * k, posada: false, rumbo: Math.sign(m.posa.x - m.x0) || 1 };
  }
  if (s < m.llega + m.quieta) return { x: m.posa.x, y: m.posa.y, posada: true, rumbo: Math.sign(m.vx) };
  // Se va hacia arriba y hacia donde iba.
  const t = s - m.llega - m.quieta;
  const sigue = libre(m.posa.x, m.posa.y, t);
  return { x: sigue.x, y: sigue.y - 22 * t, posada: false, rumbo: Math.sign(m.vx) };
}

// El soplido del ratón: empuja hacia fuera, más cuanto más cerca, y a partir
// del alcance ya no llega. Devuelve px/s, que se suman a lo que lleva.
const SOPLIDO_ALCANCE = 70;
const SOPLIDO_FUERZA = 260;

function soplido(x, y, raton, alcance = SOPLIDO_ALCANCE) {
  if (!raton) return { fx: 0, fy: 0 };
  const dx = x - raton.x;
  const dy = y - raton.y;
  const d = Math.hypot(dx, dy);
  if (d >= alcance) return { fx: 0, fy: 0 };
  // Justo encima, hacia arriba, que es hacia donde se va un vilano soplado.
  if (d < 0.5) return { fx: 0, fy: -SOPLIDO_FUERZA };
  const fuerza = SOPLIDO_FUERZA * (1 - d / alcance) ** 2;
  return { fx: (dx / d) * fuerza, fy: (dy / d) * fuerza };
}

// Una estrella fugaz de vez en cuando, en el cielo de noche. Pocas: si cayera
// una cada dos segundos dejaría de tener gracia. La primera no tarda mucho,
// que el popup se abre un rato y hay que verla alguna vez.
const FUGAZ_PRIMERA = [2500, 7000];
const FUGAZ_CADA = [10000, 24000];

// Sale de la mitad de arriba y baja en diagonal, hacia un lado o hacia el otro.
// El ángulo va en grados, como lo quiere el CSS.
function estrellaFugaz(ancho, alto, primera = false, azar = Math.random) {
  const [min, max] = primera ? FUGAZ_PRIMERA : FUGAZ_CADA;
  const izquierda = azar() < 0.5;
  const inclina = 12 + azar() * 18;
  return {
    espera: Math.round(min + azar() * (max - min)),
    x: Math.round(ancho * (izquierda ? 0.35 + azar() * 0.6 : 0.05 + azar() * 0.6)),
    y: Math.round(alto * (0.04 + azar() * 0.4)),
    angulo: Math.round(izquierda ? 180 - inclina : inclina),
    largo: Math.round(70 + azar() * 70),
    recorre: Math.round(140 + azar() * 140),
    dura: Math.round(650 + azar() * 450),
  };
}

// La noche de Halloween, en vez de hojas, murciélagos que cruzan delante de
// una luna naranja. Como los fuegos con la nieve: ese día manda este.
function tocaHalloween(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-10-31");
}

// Salen escalonados, unos de cada lado, y van haciendo olas al aletear.
// "aleteo" son aletazos por segundo; los pequeños aletean más deprisa.
function crearMurcielagos(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => {
    const tam = 7 + azar() * 8;
    const izquierda = i % 2 === 0;
    return {
      izquierda,
      x: izquierda ? -30 : ancho + 30,
      y: alto * (0.08 + azar() * 0.55),
      tam,
      v: (60 + azar() * 70) * (izquierda ? 1 : -1),
      sale: i * 420 + azar() * 300,
      aleteo: 9 - tam * 0.35 + azar() * 1.5,
      ola: 10 + azar() * 22,
      ritmo: 1.5 + azar() * 1.5,
      fase: azar() * Math.PI * 2,
    };
  });
}

// Lo abiertas que van las alas, de -1 (abajo) a 1 (arriba).
const alaMurcielago = (m, segundos) => Math.sin(segundos * m.aleteo * Math.PI * 2 + m.fase);

// Nochevieja y Año Nuevo: en vez de nieve, fuegos artificiales. También una vez al día.
function tocaFuegos(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-12-31") || hoyIso.endsWith("-01-01");
}

// Las uvas, solo en Nochevieja. Al acabarlas salen los fuegos.
function tocaUvas(hoyIso, vista) {
  return tocaFuegos(hoyIso, vista) && hoyIso.endsWith("-12-31");
}

const UVAS = 12;
const UVAS_EMPIEZA_S = 1.6;
const CAMPANADA_S = 1.3;

// Las campanadas van solas y cada clic adelanta una: aunque no toques nada, se
// llega a las doce.
function uvasComidas(s, clics = 0) {
  const solas = s < UVAS_EMPIEZA_S ? 0 : Math.floor((s - UVAS_EMPIEZA_S) / CAMPANADA_S) + 1;
  return Math.min(UVAS, solas + clics);
}

// Dónde va cada una en la esfera: la primera en la una y la última en las doce.
function sitioUva(i, r) {
  const a = ((i + 1) / UVAS) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
}

// En Nochebuena y Navidad, además de la nieve, una guirnalda de bombillas que
// cuelga de arriba un rato.
function tocaGuirnalda(hoyIso, vista) {
  if (!esIso(hoyIso) || hoyIso === vista) return false;
  return hoyIso.endsWith("-12-24") || hoyIso.endsWith("-12-25");
}

// Los colores de los viajes, en el orden en que se encienden.
const GUIRNALDA_TONOS = ["oro", "coral", "jade", "azul", "lila", "rosa"];

// Varios festones de lado a lado, cada uno una curva que cae en medio. Las
// bombillas cuelgan siguiendo el cable, giradas como él en ese punto.
function guirnalda(ancho, { festones = 3, porFeston = 5, caida = 16 } = {}) {
  const tramo = ancho / festones;
  const trozos = [];
  const bombillas = [];
  for (let f = 0; f < festones; f += 1) {
    const x0 = f * tramo;
    // Una cuadrática con el control al doble de la caída baja justo eso en medio.
    trozos.push(`M${x0.toFixed(1)} 0Q${(x0 + tramo / 2).toFixed(1)} ${2 * caida} ${(x0 + tramo).toFixed(1)} 0`);
    for (let i = 0; i < porFeston; i += 1) {
      const t = (i + 0.5) / porFeston;
      const n = f * porFeston + i;
      bombillas.push({
        x: x0 + t * tramo,
        y: 4 * caida * t * (1 - t),
        giro: (Math.atan2(4 * caida * (1 - 2 * t), tramo) * 180) / Math.PI,
        tono: GUIRNALDA_TONOS[n % GUIRNALDA_TONOS.length],
        // Se encienden de izquierda a derecha, y luego cada una parpadea a su aire.
        enciende: n * 70,
        ritmo: 1.6 + ((n * 7) % 5) * 0.35,
      });
    }
  }
  return { camino: trozos.join(""), bombillas };
}

// El año que se celebra: en Nochevieja, el que entra.
const anioQueEntra = (hoyIso) => Number(hoyIso.slice(0, 4)) + (hoyIso.endsWith("-12-31") ? 1 : 0);

// Cada cohete sube desde abajo hasta su altura y revienta. Salen escalonados,
// no todos a la vez, y repartidos a lo ancho sin pegarse a los bordes.
function crearCohetes(n, ancho, alto, azar = Math.random) {
  return Array.from({ length: n }, (_, i) => ({
    x: ancho * (0.15 + 0.7 * ((i + azar() * 0.8) / n)),
    hasta: alto * (0.12 + azar() * 0.3),
    sale: i * 380 + azar() * 220,
    sube: 650 + azar() * 250,
    color: Math.floor(azar() * 1000),
    chispas: 26 + Math.floor(azar() * 14),
  }));
}

// Las chispas de un cohete: en círculo, cada una con su velocidad, para que el
// estallido no salga como un anillo perfecto.
function chispasDe(cohete, azar = Math.random) {
  return Array.from({ length: cohete.chispas }, (_, i) => {
    const angulo = (i / cohete.chispas) * Math.PI * 2 + azar() * 0.2;
    const v = 70 + azar() * 70;
    return { vx: Math.cos(angulo) * v, vy: Math.sin(angulo) * v };
  });
}

// La primera superficie que hay debajo del copo: el borde de arriba de la
// tarjeta más alta que le pilla por debajo. Si no hay ninguna, sigue cayendo.
function dondeSePosa(x, y, superficies) {
  let mejor = null;
  for (const s of superficies) {
    if (x < s.left + 6 || x > s.right - 6 || s.top < y) continue;
    if (mejor === null || s.top < mejor) mejor = s.top;
  }
  return mejor;
}

// Para ver el resumen como lo verá el otro: cada línea en trozos, con el
// formato de WhatsApp. Como allí, la marca va pegada al texto ("*hola*" sí,
// "* hola *" no) y no cruza líneas; si no cierra, se queda tal cual.
const MARCAS_WHATSAPP = { "*": "negrita", _: "cursiva", "~": "tachado" };

function trozosWhatsapp(texto) {
  const patron = /([*_~])(?=\S)([^\n]*?\S)\1(?![\p{L}\p{N}])/gu;
  return String(texto ?? "").split("\n").map((linea) => {
    const trozos = [];
    let desde = 0;
    for (const m of linea.matchAll(patron)) {
      // Delante, inicio, espacio o puntuación: "a*b*c" no es negrita en WhatsApp.
      if (m.index > 0 && /[\p{L}\p{N}]/u.test(linea[m.index - 1])) continue;
      if (m.index > desde) trozos.push({ texto: linea.slice(desde, m.index) });
      trozos.push({ texto: m[2], [MARCAS_WHATSAPP[m[1]]]: true });
      desde = m.index + m[0].length;
    }
    if (desde < linea.length) trozos.push({ texto: linea.slice(desde) });
    return trozos;
  });
}
