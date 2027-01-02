// Lo de allí: la propina, el enchufe, el visado, los billetes, la cuenta del
// restaurante y lo que te ofrece la casa de cambio.

// Las propinas de siempre: en Europa poco o nada (el 5 es redondear en el bar),
// en Estados Unidos del 15 al 25, que los datáfonos de allí ya empiezan a
// proponerla. El 18 porque es lo normal allí, y la sugerencia lo pone.
const PROPINAS_RAPIDAS = [0, 5, 10, 15, 18, 20, 25];
const PROPINA_MAX = 30;
const PERSONAS_MAX = 20;
const CUENTA_POR_DEFECTO = { propina: 10, personas: 2, redondear: false, porPlatos: false };

// Lo que se suele dejar en un restaurante, por la divisa de la cuenta. Es a ojo:
// en el euro cambia de un país a otro, y en Japón o Corea dejarla queda raro.
// La libra, 12,5: es el service charge que ya viene en la cuenta en Reino Unido.
const PROPINA_HABITUAL = {
  USD: 18, CAD: 15, MXN: 10, BRL: 10, GBP: 12.5, EUR: 5, CHF: 5, JPY: 0, KRW: 0, CNY: 0,
  HKD: 10, SGD: 0, AUD: 5, NZD: 5, THB: 5, IDR: 5, INR: 10, PHP: 10, MYR: 0, ZAR: 10,
  ILS: 12, TRY: 10, PLN: 10, CZK: 10, HUF: 10, RON: 10, SEK: 5, NOK: 5, DKK: 5, ISK: 0,
};

const propinaHabitual = (code) => PROPINA_HABITUAL[code] ?? null;

// "cd propina", "cd propina 60" o "cd tip 60 usd": la de allí y, con la cuenta,
// cuánto es. Sin divisa, la de arriba, igual que el enchufe.
const HAY_PROPINA = /^\s*(?:propinas?|tips?)(?:\s+(\d+(?:[.,]\d+)*))?(?:\s+([a-z]{3}))?\s*$/i;

function leerPropina(texto) {
  const m = String(texto ?? "").match(HAY_PROPINA);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  // Una divisa de las que no tengo la propina vale: así dice que no la tengo.
  if (code && !isValidCode(code)) return null;
  const cuenta = m[1] ? leerNumero(m[1]) : null;
  if (m[1] && !(cuenta > 0)) return null;
  return { code, cuenta };
}

function textoPropina(code, cuenta = null) {
  const pct = propinaHabitual(code);
  if (pct === null) return "";
  if (pct === 0) return `${banderaDivisa(code)} ${tr("cuenta.habitualNada")}`;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tanto = tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(pct) });
  // Redondeo la propina antes de sumar, para que la cuenta cuadre al céntimo.
  const propina = Math.round(cuenta * pct) / 100;
  const partes = [cuenta
    ? tr("propina.conCuenta", { pct: tanto, cuenta: dinero.format(cuenta), propina: dinero.format(propina), total: `${dinero.format(cuenta + propina)} ${code}` })
    : tr("propina.habitual", { pct: tanto })];
  if (code === "GBP") partes.push(tr("propina.servicio"));
  return `${banderaDivisa(code)} ${partes.join(" · ")}`;
}

// "cd dividir 120 4", "cd dividir 120 usd entre 4" o "cd split 120 by 4": lo que
// pone cada uno, con la propina de allí ya dentro.
const HAY_DIVIDIR = /^\s*(?:dividir|divide|split)\s+(\d+(?:[.,]\d+)*)(?:\s*([a-z]{3}))?(?:\s+(?:entre|between|by)?\s*(\d{1,3})(?:\s+([a-z]{3}))?)?\s*$/i;

function leerDividir(texto) {
  const m = String(texto ?? "").match(HAY_DIVIDIR);
  if (!m || (m[2] && m[4])) return null;
  const code = (m[2] ?? m[4])?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const cuenta = leerNumero(m[1]);
  if (!(cuenta > 0)) return null;
  const personas = Number(m[3]);
  // Mientras escribes aún no está el cuántos: se lo pido en vez de callarme.
  return { code, cuenta, personas: personas >= 2 && personas <= PERSONAS_MAX ? personas : null };
}

function textoDividir({ cuenta, personas }, code, tuya = null, tasa = null) {
  if (!personas) return `🧾 ${tr("dividir.cuantos", { max: PERSONAS_MAX })}`;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = propinaHabitual(code) ?? 0;
  const propina = Math.round(cuenta * pct) / 100;
  const cadaUno = alCentimo((cuenta + propina) / personas);
  const enLaTuya = tuya && tuya !== code && tasa > 0 ? ` ≈ ${dinero.format(cadaUno * tasa)} ${tuya}` : "";
  const partes = [
    tr("dividir.cada", { n: personas, cada: `${dinero.format(cadaUno)} ${code}${enLaTuya}` }),
    pct
      ? tr("propina.conCuenta", { pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(pct) }), cuenta: dinero.format(cuenta), propina: dinero.format(propina), total: `${dinero.format(cuenta + propina)} ${code}` })
      : tr(propinaHabitual(code) === 0 ? "cuenta.habitualNada" : "dividir.sinPropina"),
  ];
  if (code === "GBP") partes.push(tr("propina.servicio"));
  return `${banderaDivisa(code)} 🧾 ${partes.join(" · ")}`;
}

// "cd noche 840 usd 4 3": el piso o el hotel, por persona y noche, que es como
// se comparan. Lo primero el importe, luego las noches y luego cuántos sois; con
// las palabras puestas da igual el orden de esas dos.
const HAY_NOCHE = /^\s*(?:noches?|alojamiento|alquiler|airbnb|nights?|rental|stay)\s+(\d+(?:[.,]\d+)*)(?:\s*([a-z]{3}))?((?:\s+(?:entre|between|for|para)?\s*\d{1,3}\s*(?:noches?|nights?|n|personas?|people|pax|adultos?|adults?|p)?){0,2})\s*$/i;
const NOCHE_BARRA_MAX = 90;

function leerNoche(texto) {
  const m = String(texto ?? "").match(HAY_NOCHE);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const total = leerNumero(m[1]);
  if (!(total > 0)) return null;
  let noches = null;
  let personas = null;
  const sueltos = [];
  for (const [, entre, n, palabra = ""] of m[3].matchAll(/(entre|between|for|para)?\s*(\d{1,3})\s*([a-z]+)?/gi)) {
    const valor = Number(n);
    if (/^(noches?|nights?|n)$/i.test(palabra)) noches = valor;
    else if (entre || palabra) personas = valor;
    else sueltos.push(valor);
  }
  for (const valor of sueltos) {
    if (noches === null) noches = valor;
    else if (personas === null) personas = valor;
  }
  if (noches !== null && !(noches >= 1 && noches <= NOCHE_BARRA_MAX)) return null;
  if (personas !== null && !(personas >= 1 && personas <= PERSONAS_MAX)) return null;
  return { code, total, noches, personas };
}

function textoNoche({ total, noches, personas }, code, tuya = null, tasa = null) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const enLaTuya = (n) => (tuya && tuya !== code && tasa > 0 ? ` ≈ ${dinero.format(n * tasa)} ${tuya}` : "");
  const inicio = `${banderaDivisa(code)} 🏠 ${dinero.format(total)} ${code}`;
  if (!noches) return `${inicio} · ${tr("noche.cuantas", { max: NOCHE_BARRA_MAX })}`;
  const laNoche = total / noches;
  if (!personas || personas === 1) {
    return `${inicio} · ${tr("noche.sola", { n: noches, noche: `${dinero.format(laNoche)} ${code}${enLaTuya(laNoche)}` })}`;
  }
  const cada = laNoche / personas;
  return `${inicio} · ${tr("noche.entre", {
    n: noches, p: personas, cada: `${dinero.format(cada)} ${code}${enLaTuya(cada)}`,
    noche: dinero.format(laNoche), estancia: dinero.format(total / personas),
  })}`;
}

// "cd planta", "cd planta 3 usd" o "cd floor b1": cómo cuentan las plantas allí.
// base 1: la de la calle ya es la 1 (EE. UU., Japón, Chile…), así que su 3 es
// tu 2ª. base 0: como aquí, la baja y luego la 1. Lo que dice el ascensor de
// allí lo paso a como lo cuentas tú, que es lo que no se entiende al llegar.
const PLANTAS = {
  USD: [1, "trece"], CAD: [1, "trece"], JPY: [1], KRW: [1, "coreaF"], CNY: [1, "cuatro"], TWD: [1, "cuatro"],
  SGD: [1, "cuatro"], HKD: [0, "cuatro"], THB: [1], PHP: [1], CLP: [1], COP: [1], PEN: [1], NOK: [1], ISK: [1],
  EUR: [0, "euro"], GBP: [0, "uk"], AUD: [0], NZD: [0], INR: [0], MXN: [0, "pb"], ARS: [0, "pb"], BRL: [0, "terreo"],
  TRY: [0], CHF: [0], DKK: [0], PLN: [0], CZK: [0], HUF: [0], ILS: [0],
};

const HAY_PLANTA = /^\s*(?:plantas?|floors?)(?:\s+(b?\d{1,3}))?(?:\s+([a-z]{3}))?\s*$/i;

function leerPlanta(texto) {
  const m = String(texto ?? "").match(HAY_PLANTA);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  if (!m[1]) return { code, numero: null, sotano: false };
  const sotano = /^b/i.test(m[1]);
  const numero = Number(m[1].replace(/^b/i, ""));
  if (!(numero >= 1)) return null;
  return { code, numero, sotano };
}

function textoPlanta({ numero = null, sotano = false }, code) {
  const datos = PLANTAS[code];
  if (!datos) return "";
  const [base, nota] = datos;
  const partes = [];
  if (sotano) {
    partes.push(tr("planta.sotano", { n: numero, menos: -numero }));
  } else if (numero === null) {
    partes.push(tr(base ? "planta.base1" : "planta.base0"));
  } else {
    // Con base 1, su 1 es tu baja y su 3, tu 2ª.
    const tuya = numero - base;
    partes.push(tuya === 0 ? tr("planta.esLaBaja", { n: numero }) : tr(base ? "planta.esLa" : "planta.igual", { n: numero, tuya }));
  }
  if (nota && !sotano) partes.push(tr(`planta.nota.${nota}`));
  return `${banderaDivisa(code)} 🛗 ${partes.join(" · ")}`;
}

// "cd alcohol": desde qué edad allí, si se puede beber en la calle y lo que
// pilla de nuevas (dónde lo venden, a qué horas). calle: true se puede, false
// no, null depende del sitio. La nota, solo donde hay algo que saber.
const ALCOHOL = {
  EUR: ["18", null, "euro"], USD: ["21", false], CAD: ["18-19", false, "canada"], GBP: ["18", true, "zonas"],
  JPY: ["20", true], KRW: ["19", true], CNY: ["18", true], HKD: ["18", true], TWD: ["18", true],
  THB: ["20", null, "horas"], VND: ["18", true], PHP: ["18", null], SGD: ["18", null, "noche"],
  MYR: ["21", false], IDR: ["21", false, "tiendas"], INR: ["18-25", false, "secos"], LKR: ["21", false, "poya"],
  NPR: ["18", null], AUD: ["18", null, "zonas"], NZD: ["18", null, "zonas"], MXN: ["18", false],
  BRL: ["18", true], ARS: ["18", null], CLP: ["18", false], PEN: ["18", false, "ley"], COP: ["18", false, "ley"],
  CRC: ["18", false], DOP: ["18", null], GTQ: ["18", false], UYU: ["18", null], BOB: ["18", false],
  TRY: ["18", null, "turquia"], ILS: ["18", null], JOD: ["18", false, "licencia"], EGP: ["21", false, "licencia"],
  MAD: ["18", false, "licencia"], TND: ["18", false, "licencia"], AED: ["21", false, "licencia"],
  QAR: ["21", false, "licencia"], SAR: [null, false, "prohibido"], ZAR: ["18", false], KES: ["18", false],
  SEK: ["18-20", false, "systembolaget"], NOK: ["18-20", false, "vinmonopolet"], ISK: ["20", false, "vinbudin"],
  DKK: ["16-18", true, "dinamarca"], CHF: ["16-18", true, "suiza"], PLN: ["18", false], CZK: ["18", null],
  HUF: ["18", null], RON: ["18", false], GEL: ["18", true], RSD: ["18", true],
};

const HAY_ALCOHOL = /^\s*(?:alcohol|beber|bebida|drinking|drinks?|cervezas?|beers?)(?:\s+([a-z]{3}))?\s*$/i;

function leerAlcohol(texto) {
  const m = String(texto ?? "").match(HAY_ALCOHOL);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoAlcohol(code) {
  const datos = ALCOHOL[code];
  if (!datos) return "";
  const [edad, calle, nota] = datos;
  const partes = [];
  if (edad) partes.push(tr("alcohol.edad", { edad }));
  if (calle !== null) partes.push(tr(calle ? "alcohol.calleSi" : "alcohol.calleNo"));
  if (nota) partes.push(tr(`alcohol.nota.${nota}`));
  return `${banderaDivisa(code)} 🍺 ${partes.join(" · ")}`;
}

// "cd temporada": cuándo llueve allí, cuándo hay tifones o huracanes y cuándo
// va todo lleno. Meses de [desde, hasta]; si desde > hasta, pasa por enero.
// Solo los sitios donde se nota de verdad, y en los grandes, la zona a la que se va.
const TEMPORADA = {
  THB: { lluvia: [[5, 10]], alta: [[11, 2]], nota: "samui" },
  VND: { lluvia: [[5, 10]], tifones: [[9, 11]], nota: "vietnam" },
  KHR: { lluvia: [[5, 10]], alta: [[11, 3]] },
  IDR: { lluvia: [[11, 3]], alta: [[7, 8], [12, 12]], nota: "bali" },
  PHP: { lluvia: [[6, 10]], tifones: [[7, 10]], alta: [[12, 4]] },
  SGD: { lluvia: [[11, 1]] },
  INR: { lluvia: [[6, 9]], alta: [[10, 3]] },
  LKR: { lluvia: [[5, 9]], alta: [[12, 3]], nota: "esteLanka" },
  NPR: { lluvia: [[6, 9]], alta: [[3, 4], [10, 11]] },
  JPY: { lluvia: [[6, 7]], tifones: [[8, 10]], alta: [[4, 4], [11, 11]], nota: "japon" },
  CNY: { lluvia: [[6, 7]], tifones: [[7, 9]], nota: "china" },
  HKD: { lluvia: [[5, 9]], tifones: [[7, 9]], alta: [[10, 12]] },
  TWD: { lluvia: [[5, 6]], tifones: [[7, 9]] },
  KRW: { lluvia: [[7, 7]], tifones: [[8, 9]], alta: [[4, 5], [10, 10]] },
  MXN: { lluvia: [[6, 10]], huracanes: [[6, 11]], alta: [[12, 4]], nota: "caribe" },
  DOP: { huracanes: [[6, 11]], alta: [[12, 4]] },
  CRC: { lluvia: [[5, 11]], alta: [[12, 4]] },
  GTQ: { lluvia: [[5, 10]], alta: [[11, 4]] },
  COP: { lluvia: [[4, 5], [10, 11]], alta: [[12, 1]] },
  PEN: { lluvia: [[12, 3]], alta: [[6, 8]], nota: "inca" },
  BOB: { lluvia: [[12, 3]], alta: [[6, 8]], nota: "salar" },
  BRL: { alta: [[12, 2]], nota: "carnaval" },
  AUD: { ciclones: [[11, 4]], alta: [[12, 1]], nota: "norteAus" },
  NZD: { alta: [[12, 2]] },
  USD: { huracanes: [[6, 11]], alta: [[6, 8]], nota: "florida" },
  EGP: { alta: [[10, 4]], nota: "calor" },
  MAD: { alta: [[3, 5], [9, 10]], nota: "calor" },
  AED: { alta: [[11, 3]], nota: "golfo" },
  QAR: { alta: [[11, 3]], nota: "golfo" },
  JOD: { alta: [[3, 5], [9, 11]] },
  KES: { lluvia: [[3, 5], [11, 11]], alta: [[7, 10]], nota: "migracion" },
  ZAR: { alta: [[12, 1]], nota: "cabo" },
  ISK: { alta: [[6, 8]], nota: "auroras" },
  CHF: { alta: [[12, 3], [7, 8]] },
  EUR: { alta: [[7, 8]] },
  GBP: { alta: [[7, 8]] },
  TRY: { alta: [[6, 9]] },
};

const HAY_TEMPORADA = /^\s*(?:temporada|estaci[oó]n|lluvias?|monz[oó]n|tifones|huracanes|season|rainy season|monsoon|typhoons?|hurricanes?)(?:\s+([a-z]{3}))?\s*$/i;

function leerTemporada(texto) {
  const m = String(texto ?? "").match(HAY_TEMPORADA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

const enTramo = (mes, [desde, hasta]) => (desde <= hasta ? mes >= desde && mes <= hasta : mes >= desde || mes <= hasta);

// Los meses que toca un viaje, de la salida a la vuelta. Si no sé la salida,
// solo el de la vuelta.
function mesesDelViaje(desde, hasta) {
  const [a1, m1] = (desde ?? hasta).split("-").map(Number);
  const [a2, m2] = hasta.split("-").map(Number);
  const meses = new Set();
  for (let a = a1, m = m1; a < a2 || (a === a2 && m <= m2); m === 12 ? (a++, m = 1) : m++) {
    meses.add(m);
    if (meses.size === 12) break;
  }
  return [...meses];
}

// Qué le toca a un viaje de lo de allí: ["lluvia", "tifones"]…, en ese orden.
function temporadaDelViaje(code, desde, hasta) {
  const datos = TEMPORADA[code];
  if (!datos || !hasta) return [];
  const meses = mesesDelViaje(desde, hasta);
  return ["lluvia", "tifones", "huracanes", "ciclones", "alta"].filter((clave) =>
    datos[clave]?.some((tramo) => meses.some((mes) => enTramo(mes, tramo))));
}

// La nube del panel del viaje: la peor de lo que le toca (un tifón pesa más que
// la lluvia) y solo si el viaje aún no ha acabado. La temporada alta no es tiempo.
const NUBES = ["tifones", "huracanes", "ciclones", "lluvia"];

function nubeDelViaje(code, presupuesto, hoyIso) {
  if (!presupuesto?.hasta || presupuesto.hasta < hoyIso) return null;
  const toca = temporadaDelViaje(code, presupuesto.desde, presupuesto.hasta);
  const clave = NUBES.find((c) => toca.includes(c));
  return clave ? { clave, tormenta: clave !== "lluvia" } : null;
}

const mesCorto = (mes) => fechas({ month: "short" }).format(new Date(2026, mes - 1, 1)).replace(".", "");

function textoMeses(tramos) {
  return tramos.map(([desde, hasta]) => (desde === hasta ? mesCorto(desde) : tr("temporada.tramo", { desde: mesCorto(desde), hasta: mesCorto(hasta) })))
    .join(tr("temporada.y"));
}

function textoTemporada(code, viaje = null) {
  const datos = TEMPORADA[code];
  if (!datos) return "";
  const claves = ["lluvia", "tifones", "huracanes", "ciclones", "alta"].filter((clave) => datos[clave]);
  const partes = claves.map((clave) => tr(`temporada.${clave}`, { meses: textoMeses(datos[clave]) }));
  if (datos.nota) partes.push(tr(`temporada.nota.${datos.nota}`));
  const toca = viaje ? temporadaDelViaje(code, viaje.desde, viaje.hasta) : [];
  if (toca.length) partes.push(tr("temporada.tuViaje", { que: toca.map((c) => tr(`temporada.cae.${c}`)).join(tr("temporada.y")) }));
  const icono = datos.tifones || datos.huracanes || datos.ciclones ? "🌀" : datos.lluvia ? "🌦️" : "🗓️";
  return `${banderaDivisa(code)} ${icono} ${partes.join(" · ")}`;
}

// "cd metro": la tarjeta del transporte de allí y si en el torno vale la del
// banco sin contacto. banco: true vale, false no, null según la línea o la
// ciudad (entonces lo dice la nota). La tarjeta, en los textos: lleva ciudades.
const METRO = {
  GBP: { tarjeta: true, banco: true, nota: "londres" },
  JPY: { tarjeta: true, banco: null, nota: "japon" },
  KRW: { tarjeta: true, banco: false },
  HKD: { tarjeta: true, banco: true },
  SGD: { tarjeta: true, banco: true },
  TWD: { tarjeta: true, banco: null },
  CNY: { tarjeta: true, banco: null, nota: "qr" },
  THB: { tarjeta: true, banco: null, nota: "bangkok" },
  USD: { tarjeta: true, banco: null, nota: "eeuu" },
  CAD: { tarjeta: true, banco: null, nota: "canada" },
  AUD: { tarjeta: true, banco: null, nota: "sidney" },
  TRY: { tarjeta: true, banco: false },
  AED: { tarjeta: true, banco: false },
  MXN: { tarjeta: true, banco: false },
  ARS: { tarjeta: true, banco: null },
  CLP: { tarjeta: true, banco: null },
  EUR: { tarjeta: false, banco: null, nota: "euro" },
  CHF: { tarjeta: false, banco: null, nota: "suiza" },
  DKK: { tarjeta: false, banco: null, nota: "dinamarca" },
};

const HAY_METRO = /^\s*(?:metro|transporte(?: p[uú]blico)?|autob[uú]s|bus|subway|transit|tube|underground)(?:\s+([a-z]{3}))?\s*$/i;

function leerMetro(texto) {
  const m = String(texto ?? "").match(HAY_METRO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoMetro(code) {
  const datos = METRO[code];
  if (!datos) return "";
  const partes = [];
  if (datos.tarjeta) partes.push(tr(`metro.tarjeta.${code}`));
  if (datos.banco !== null) partes.push(tr(datos.banco ? "metro.bancoSi" : "metro.bancoNo"));
  if (datos.nota) partes.push(tr(`metro.nota.${datos.nota}`));
  return `${banderaDivisa(code)} 🚇 ${partes.join(" · ")}`;
}

// "cd dedos": cómo cuentan con la mano allí, para pedir dos cafés o regatear
// sin hablar. Varios países cuentan igual, así que va por maneras.
const DEDOS = {
  CNY: "china", TWD: "china", HKD: "china",
  JPY: "japon", KRW: "japon",
  EUR: "pulgar", CHF: "pulgar",
  GBP: "indiceV", AUD: "indiceV", NZD: "indiceV",
  USD: "indice", CAD: "indice",
  INR: "falanges", NPR: "falanges", LKR: "falanges",
};

const HAY_DEDOS = /^\s*(?:dedos|contar con (?:la mano|los dedos)|fingers|finger counting)(?:\s+([a-z]{3}))?\s*$/i;

function leerDedos(texto) {
  const m = String(texto ?? "").match(HAY_DEDOS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoDedos(code) {
  const manera = DEDOS[code];
  return manera ? `${banderaDivisa(code)} ✋ ${tr(`dedos.${manera}`)}` : "";
}

// "cd templo": dónde hay que descalzarse y qué tapar al entrar en templos,
// mezquitas e iglesias, para no quedarte en la puerta. Los que se parecen
// comparten texto.
const TEMPLO = {
  JPY: "japon", KRW: "corea", THB: "tailandia", KHR: "camboya",
  IDR: "bali", INR: "india", LKR: "lanka", NPR: "nepal", VND: "vietnam", MYR: "mezquita",
  TRY: "mezquita", AED: "emiratos", EGP: "mezquita", JOD: "mezquita", TND: "mezquita",
  MAD: "marruecos", SAR: "golfo", QAR: "golfo", ILS: "israel", EUR: "iglesia",
};

const HAY_TEMPLO = /^\s*(?:templos?|mezquitas?|iglesias?|descalzarse|descalzo|temples?|mosques?|churches?|shoes off)(?:\s+([a-z]{3}))?\s*$/i;

function leerTemplo(texto) {
  const m = String(texto ?? "").match(HAY_TEMPLO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoTemplo(code) {
  const manera = TEMPLO[code];
  return manera ? `${banderaDivisa(code)} 🛕 ${tr(`templo.${manera}`)}` : "";
}

// "cd baño": lo que pilla de nuevas en el váter de allí, que nadie te cuenta.
// Solo donde hay algo que saber; los que se parecen comparten texto.
const BANO = {
  TRY: "papelera", MXN: "papelera", PEN: "papelera", BOB: "papelera", GTQ: "papelera",
  CRC: "papelera", DOP: "papelera", EGP: "papelera",
  EUR: "europa", CHF: "suiza", JPY: "japon", KRW: "corea", CNY: "china",
  THB: "manguera", VND: "manguera", IDR: "manguera", MYR: "manguera", PHP: "manguera", KHR: "manguera",
  INR: "india", NPR: "india", LKR: "india",
  AED: "golfo", QAR: "golfo", SAR: "golfo",
};

const HAY_BANO = /^\s*(?:ba[nñ]os?|v[aá]ter|wc|aseos?|toilets?|restrooms?|bathrooms?)(?:\s+([a-z]{3}))?\s*$/i;

function leerBano(texto) {
  const m = String(texto ?? "").match(HAY_BANO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoBano(code) {
  const manera = BANO[code];
  return manera ? `${banderaDivisa(code)} 🚻 ${tr(`bano.${manera}`)}` : "";
}

// "cd gestos": los que allí ofenden o se entienden al revés. Lo de que la
// izquierda es la del baño vale para muchos sitios, así que va por zonas.
const GESTOS = {
  MAD: "arabe", EGP: "arabe", JOD: "arabe", TND: "arabe", AED: "arabe", QAR: "arabe", SAR: "arabe",
  INR: "india", NPR: "india", LKR: "india",
  IDR: "malayo", MYR: "malayo",
  THB: "tailandia", KHR: "tailandia",
  JPY: "japon", KRW: "corea", CNY: "china", TWD: "china", HKD: "china", SGD: "china", VND: "vietnam",
  BRL: "brasil", TRY: "turquia", EUR: "grecia",
  GBP: "britanico", AUD: "britanico", NZD: "britanico", PHP: "filipinas",
};

const HAY_GESTOS = /^\s*(?:gestos?|gestures?)(?:\s+([a-z]{3}))?\s*$/i;

function leerGestos(texto) {
  const m = String(texto ?? "").match(HAY_GESTOS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoGestos(code) {
  const zona = GESTOS[code];
  return zona ? `${banderaDivisa(code)} 🙅 ${tr(`gestos.${zona}`)}` : "";
}

// "cd saludo": cómo se saluda allí, con la mano, con besos (¿cuántos?) o con
// una reverencia. Las palabras van en "cd hola"; esto es lo que haces.
const SALUDO = {
  EUR: "europa", CHF: "suiza", SEK: "norte", NOK: "norte", DKK: "norte", ISK: "norte",
  GBP: "mano", USD: "mano", CAD: "mano", AUD: "mano", NZD: "mano",
  JPY: "japon", KRW: "corea", THB: "wai", KHR: "wai", INR: "namaste", NPR: "namaste", LKR: "namaste",
  CNY: "china", TWD: "china", HKD: "china", VND: "vietnam", IDR: "salam", MYR: "salam", PHP: "filipinas",
  AED: "arabe", QAR: "arabe", SAR: "arabe", JOD: "arabe", EGP: "arabe", MAD: "arabe", TND: "arabe",
  TRY: "turquia", BRL: "brasil",
  MXN: "latino", ARS: "rioplatense", UYU: "rioplatense", CLP: "latino", COP: "latino", PEN: "latino",
  CRC: "latino", DOP: "latino", GTQ: "latino", BOB: "latino", PYG: "latino",
};

const HAY_SALUDO = /^\s*(?:saludos?|saludar|besos?|greetings?|greet)(?:\s+([a-z]{3}))?\s*$/i;

function leerSaludo(texto) {
  const m = String(texto ?? "").match(HAY_SALUDO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoSaludo(code) {
  const manera = SALUDO[code];
  return manera ? `${banderaDivisa(code)} 🤝 ${tr(`saludo.${manera}`)}` : "";
}

// "cd mesa": cómo se come allí, que en "cd horario" ya va a qué hora. Lo de los
// palillos en el arroz está en "cd gestos" y aquí no lo repito.
const MESA = {
  JPY: "japon", KRW: "corea", CNY: "china", TWD: "china", HKD: "hongkong", VND: "vietnam",
  THB: "cuchara", KHR: "cuchara", PHP: "filipinas", IDR: "malayo", MYR: "malayo",
  INR: "india", NPR: "india", LKR: "india",
  MAD: "marruecos", TND: "derecha", EGP: "derecha", JOD: "golfo", AED: "golfo", QAR: "golfo", SAR: "golfo",
  TRY: "turquia", EUR: "euro", CHF: "suiza", HUF: "hungria", SEK: "norte", NOK: "norte", DKK: "norte",
  GBP: "rondas", AUD: "rondas", NZD: "rondas", USD: "usa", CAD: "usa",
  MXN: "mexico", ARS: "asado", UYU: "asado", BRL: "brasil", PEN: "peru", CLP: "chile",
};

const HAY_MESA = /^\s*(?:(?:en la )?mesa|palillos|modales|table manners|manners|chopsticks)(?:\s+([a-z]{3}))?\s*$/i;

function leerMesa(texto) {
  const m = String(texto ?? "").match(HAY_MESA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoMesa(code) {
  const manera = MESA[code];
  return manera ? `${banderaDivisa(code)} 🥢 ${tr(`mesa.${manera}`)}` : "";
}

// "cd regalo": qué no llevar cuando te invitan a una casa, que unas flores pueden
// ser de funeral y un reloj, un mal deseo.
const REGALO = {
  JPY: "japon", KRW: "corea", CNY: "china", TWD: "china", HKD: "china", VND: "vietnam", THB: "tailandia",
  INR: "india", NPR: "india",
  MAD: "musulman", TND: "musulman", EGP: "musulman", JOD: "musulman", AED: "musulman", QAR: "musulman", SAR: "saudi",
  IDR: "musulman", MYR: "musulman", TRY: "turquia",
  EUR: "euro", CHF: "lirios", GBP: "lirios", PLN: "impar", CZK: "impar", HUF: "impar", RON: "impar",
  SEK: "norte", NOK: "norte", ISK: "norte", USD: "usa", CAD: "usa", MXN: "mexico", BRL: "brasil",
};

const HAY_REGALO = /^\s*(?:regalos?|regalar|gifts?|presents?)(?:\s+([a-z]{3}))?\s*$/i;

function leerRegalo(texto) {
  const m = String(texto ?? "").match(HAY_REGALO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoRegalo(code) {
  const manera = REGALO[code];
  return manera ? `${banderaDivisa(code)} 🎁 ${tr(`regalo.${manera}`)}` : "";
}

// "cd fumar": dónde no se puede fumar y, sobre todo, dónde vapear te puede
// salir muy caro. Cada país es distinto, así que el texto va por divisa.
const FUMAR = ["THB", "SGD", "JPY", "QAR", "INR", "KHR", "MXN", "BRL", "ARS", "AUD", "USD", "GBP", "VND", "HKD", "TWD", "MYR"];

const HAY_FUMAR = /^\s*(?:fumar|tabaco|vapear|vapeo|vaper|vape|vaping|smoking|cigarettes?)(?:\s+([a-z]{3}))?\s*$/i;

function leerFumar(texto) {
  const m = String(texto ?? "").match(HAY_FUMAR);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoFumar(code) {
  return FUMAR.includes(code) ? `${banderaDivisa(code)} 🚭 ${tr(`fumar.${code}`)}` : "";
}

// "cd multas": lo que aquí no es nada y allí se paga. Las cifras están miradas en
// diciembre de 2026; donde no las encontré claras, el texto va sin ellas.
const MULTAS = ["SGD", "JPY", "THB", "HKD", "TWD", "KRW", "AED", "EUR", "GBP", "CHF", "ISK", "AUD", "NZD"];

const HAY_MULTAS = /^\s*(?:multas?|fines?)(?:\s+([a-z]{3}))?\s*$/i;

function leerMultas(texto) {
  const m = String(texto ?? "").match(HAY_MULTAS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoMultas(code) {
  return MULTAS.includes(code) ? `${banderaDivisa(code)} 👮 ${tr(`multas.${code}`)}` : "";
}

// "cd timos": el engaño que te van a intentar allí, para reconocerlo a tiempo.
// Solo los que he encontrado contados en varios sitios.
const TIMOS = ["EUR", "USD", "GBP", "JPY", "THB", "CNY", "IDR", "INR", "TRY", "CZK", "HUF", "MXN", "BRL", "ZAR"];

const HAY_TIMOS = /^\s*(?:timos?|estafas?|scams?)(?:\s+([a-z]{3}))?\s*$/i;

function leerTimos(texto) {
  const m = String(texto ?? "").match(HAY_TIMOS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoTimos(code) {
  return TIMOS.includes(code) ? `${banderaDivisa(code)} 🎭 ${tr(`timos.${code}`)}` : "";
}

// "cd paracetamol", "cd ibuprofeno usd" o "cd farmacia": cómo pedirlos allí.
// El nombre que pone la caja y la marca que te van a dar. Solo los países que
// tengo claros; en la zona euro se llaman igual que aquí.
const MEDICINAS = {
  USD: { paracetamol: ["Acetaminophen", "Tylenol"], ibuprofeno: ["Ibuprofen", "Advil, Motrin"], nota: "mg" },
  CAD: { paracetamol: ["Acetaminophen", "Tylenol"], ibuprofeno: ["Ibuprofen", "Advil, Motrin"] },
  GBP: { paracetamol: ["Paracetamol", "Panadol"], ibuprofeno: ["Ibuprofen", "Nurofen"], nota: "cajas" },
  AUD: { paracetamol: ["Paracetamol", "Panadol"], ibuprofeno: ["Ibuprofen", "Nurofen"] },
  NZD: { paracetamol: ["Paracetamol", "Panadol"], ibuprofeno: ["Ibuprofen", "Nurofen"] },
  JPY: { paracetamol: ["アセトアミノフェン «asetoaminofen»", "Tylenol A"], ibuprofeno: ["イブプロフェン «ibupurofen»", "EVE"] },
  KRW: { paracetamol: ["아세트아미노펜 «aseteuaminopen»", "타이레놀 Tylenol"], ibuprofeno: ["이부프로펜 «ibupeuropen»", "부루펜 Brufen"] },
  MXN: { paracetamol: ["Paracetamol", "Tempra, Tylenol"], ibuprofeno: ["Ibuprofeno", "Advil, Motrin"] },
  INR: { paracetamol: ["Paracetamol", "Crocin, Dolo"], ibuprofeno: ["Ibuprofen", "Brufen"] },
  EUR: { igual: true },
};

const HAY_MEDICINA = /^\s*(paracetamol|acetaminophen|ibuprofeno|ibuprofen|farmacia|pharmacy|medicinas?|medicamentos?|medicines?)(?:\s+([a-z]{3}))?\s*$/i;

function leerMedicina(texto) {
  const m = String(texto ?? "").match(HAY_MEDICINA);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const palabra = m[1].toLowerCase();
  const cual = /^(paracetamol|acetaminophen)$/.test(palabra) ? "paracetamol" : /^ibuprofen/.test(palabra) ? "ibuprofeno" : null;
  return { code, cual };
}

function textoMedicina({ cual = null }, code) {
  const datos = MEDICINAS[code];
  if (!datos) return "";
  if (datos.igual) return `${banderaDivisa(code)} 💊 ${tr("medicina.igual")}`;
  const cuales = cual ? [cual] : ["paracetamol", "ibuprofeno"];
  const partes = cuales.map((c) => tr("medicina.linea", { que: tr(`medicina.${c}`), nombre: datos[c][0], marca: datos[c][1] }));
  if (datos.nota && (!cual || cual === "paracetamol")) partes.push(tr(`medicina.nota.${datos.nota}`));
  return `${banderaDivisa(code)} 💊 ${partes.join(" · ")}`;
}

// "cd tasa turística", "cd tasa turística lisboa 5": lo que te cobra el hotel
// aparte por noche. Es de cada ciudad y no del país, así que solo van las que
// he podido comprobar a diciembre de 2026; Budapest y Praga no las tenía claras.
// noche: por persona y noche (hasta: según las estrellas, con la de un 4★ al
// lado); pct: sobre la habitación; una: una vez al entrar o al salir.
const TASA_TURISTICA = {
  paris: { code: "EUR", bandera: "🇫🇷", es: "París", en: "Paris", noche: 15.93, hasta: true, cuatro: 8.45 },
  barcelona: { code: "EUR", bandera: "🇪🇸", es: "Barcelona", en: "Barcelona", noche: 12, hasta: true, cuatro: 8.4 },
  roma: { code: "EUR", bandera: "🇮🇹", es: "Roma", en: "Rome", noche: 10, hasta: true, cuatro: 7.5, tope: 10 },
  venecia: { code: "EUR", bandera: "🇮🇹", es: "Venecia", en: "Venice", noche: 5, hasta: true, tope: 5, nota: "venecia" },
  lisboa: { code: "EUR", bandera: "🇵🇹", es: "Lisboa", en: "Lisbon", noche: 4, tope: 7 },
  oporto: { code: "EUR", bandera: "🇵🇹", es: "Oporto", en: "Porto", noche: 3, tope: 7 },
  amsterdam: { code: "EUR", bandera: "🇳🇱", es: "Ámsterdam", en: "Amsterdam", pct: 12.5 },
  berlin: { code: "EUR", bandera: "🇩🇪", es: "Berlín", en: "Berlin", pct: 7.5 },
  // Sube al 8 % en julio de 2027.
  viena: { code: "EUR", bandera: "🇦🇹", es: "Viena", en: "Vienna", pct: 5 },
  // Por tramos del precio de la habitación: de 200 por debajo de 6.000 a 10.000 desde 100.000.
  kioto: { code: "JPY", bandera: "🇯🇵", es: "Kioto", en: "Kyoto", noche: 10000, desdeNoche: 200 },
  japon: { code: "JPY", bandera: "🇯🇵", es: "Al salir de Japón", en: "Leaving Japan", una: 3000, nota: "billete" },
  edimburgo: { code: "GBP", bandera: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", es: "Edimburgo", en: "Edinburgh", pct: 5, tope: 5 },
  bali: { code: "IDR", bandera: "🇮🇩", es: "Bali", en: "Bali", una: 150000 },
  nz: { code: "NZD", bandera: "🇳🇿", es: "Nueva Zelanda", en: "New Zealand", una: 100, nota: "nzeta" },
  // El impuesto de hotel de Nueva York: un 14,75 % y 3,50 por noche encima.
  nuevayork: { code: "USD", bandera: "🇺🇸", es: "Nueva York", en: "New York", pct: 14.75, mas: 3.5 },
};

const NOMBRES_TASA = {
  paris: "paris", barcelona: "barcelona", bcn: "barcelona", roma: "roma", rome: "roma", venecia: "venecia",
  venice: "venecia", venezia: "venecia", lisboa: "lisboa", lisbon: "lisboa", oporto: "oporto", porto: "oporto",
  amsterdam: "amsterdam", berlin: "berlin", viena: "viena", vienna: "viena", wien: "viena", kioto: "kioto",
  kyoto: "kioto", japon: "japon", japan: "japon", edimburgo: "edimburgo", edinburgh: "edimburgo", bali: "bali",
  "nueva zelanda": "nz", "new zealand": "nz", "nueva york": "nuevayork", "new york": "nuevayork", nyc: "nuevayork",
};

const HAY_TASA_TURISTICA = /^\s*(?:tasas?\s+tur[ií]sticas?|ecotasas?|city\s+tax(?:es)?|tourist\s+tax(?:es)?)(?:\s+(.*?))?\s*$/i;
const NOCHES_TASA_MAX = 60;

function leerTasaTuristica(texto) {
  const m = String(texto ?? "").match(HAY_TASA_TURISTICA);
  if (!m) return null;
  let resto = normalizar(m[1] ?? "").replace(/\s+/g, " ").trim();
  let noches = null;
  const conNoches = resto.match(/(?:^| )(\d+)(?: noches?| nights?)?$/);
  if (conNoches) {
    noches = Number(conNoches[1]);
    if (!(noches >= 1 && noches <= NOCHES_TASA_MAX)) return null;
    resto = resto.slice(0, -conNoches[0].length).trim();
  }
  if (!resto) return { ciudad: null, code: null, noches };
  if (NOMBRES_TASA[resto]) return { ciudad: NOMBRES_TASA[resto], code: null, noches };
  const code = resto.toUpperCase();
  return /^[A-Z]{3}$/.test(code) && isValidCode(code) ? { ciudad: null, code, noches } : null;
}

// Sin decimales si no los tiene, y si los tiene, los dos: "4 EUR", "3,50 USD".
function cifraTuristica(n, code) {
  const decimales = Number.isInteger(n) ? 0 : 2;
  return `${numeros({ minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(n)} ${code}`;
}

function cuantoTasa(t) {
  if (t.una) return tr("tasaTuristica.una", { cifra: cifraTuristica(t.una, t.code) });
  if (t.pct) {
    const pct = tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(t.pct) });
    return t.mas ? tr("tasaTuristica.pctMas", { pct, mas: cifraTuristica(t.mas, t.code) }) : tr("tasaTuristica.pct", { pct });
  }
  if (t.desdeNoche) return tr("tasaTuristica.deA", { de: numeros({ maximumFractionDigits: 0 }).format(t.desdeNoche), a: cifraTuristica(t.noche, t.code) });
  return tr(t.hasta ? "tasaTuristica.hasta" : "tasaTuristica.noche", { cifra: cifraTuristica(t.noche, t.code) });
}

// Sin ciudad, todas las de esa divisa en una línea; con ciudad, la suya con
// los detalles, y con las noches, cuánto te sale por persona.
function textoTasaTuristica({ ciudad, noches = null }, code = null) {
  const nombre = (t) => t[idiomaActual()] ?? t.es;
  if (!ciudad) {
    const todas = Object.values(TASA_TURISTICA).filter((t) => t.code === code);
    if (!todas.length) return "";
    return `${banderaDivisa(code)} 🏨 ${todas.map((t) => `${nombre(t)} ${cuantoTasa(t)}`).join(" · ")}`;
  }
  const t = TASA_TURISTICA[ciudad];
  const partes = [`${nombre(t)}: ${cuantoTasa(t)}`];
  if (t.cuatro) partes.push(tr("tasaTuristica.cuatro", { cifra: cifraTuristica(t.cuatro, t.code) }));
  if (t.tope) partes.push(tr("tasaTuristica.tope", { n: t.tope }));
  if (t.nota) partes.push(tr(`tasaTuristica.nota.${t.nota}`));
  // Las noches solo cuentan con una cifra fija por noche; con el % depende de la habitación.
  if (noches && t.noche && !t.desdeNoche) {
    const cuenta = Math.min(noches, t.tope ?? noches);
    const total = Math.round(cuenta * t.noche * 100) / 100;
    const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    partes.push(tr(t.hasta ? "tasaTuristica.totalHasta" : "tasaTuristica.total", { n: noches, total: `${dinero.format(total)} ${t.code}` }));
  }
  return `${t.bandera} 🏨 ${partes.join(" · ")}`;
}

// "cd enchufe jpy": qué enchufe hay allí y si entra el tuyo. Por la divisa, así
// que el euro va con el de casi toda la zona y aviso aparte de los de la G.
// Pongo la C donde el europeo entra aunque no sea el oficial (Suiza, Israel…).
const ENCHUFES = {
  EUR: ["CF", [230]], USD: ["AB", [120]], GBP: ["G", [230]], JPY: ["AB", [100]], CHF: ["CJ", [230]],
  CAD: ["AB", [120]], AUD: ["I", [230]], CNY: ["ACI", [220]], MXN: ["AB", [127]], BRL: ["CN", [127, 220]],
  SEK: ["CF", [230]], NOK: ["CF", [230]], DKK: ["CFK", [230]], PLN: ["CE", [230]], TRY: ["CF", [230]],
  CZK: ["CE", [230]], HKD: ["G", [220]], HUF: ["CF", [230]], IDR: ["CF", [230]], ILS: ["CH", [230]],
  INR: ["CDM", [230]], ISK: ["CF", [230]], KRW: ["CF", [220]], MYR: ["G", [240]], NZD: ["I", [230]],
  PHP: ["ABC", [220]], RON: ["CF", [230]], SGD: ["G", [230]], THB: ["ABCO", [230]], ZAR: ["CMN", [230]],
  VND: ["AC", [220]], ARS: ["CI", [220]], MAD: ["CE", [220]], PEN: ["AC", [220]], COP: ["AB", [120]],
  CLP: ["CL", [220]], EGP: ["CF", [220]], AED: ["G", [230]], TWD: ["AB", [110]], UYU: ["CFIL", [230]],
  CRC: ["AB", [120]], DOP: ["AB", [120]], TND: ["CE", [230]], KES: ["G", [240]], LKR: ["DGM", [230]],
  NPR: ["CDM", [230]], KHR: ["ACG", [230]], JOD: ["CDFGJ", [230]], QAR: ["DG", [240]], SAR: ["G", [230]],
  GEL: ["CF", [220]], RSD: ["CF", [230]], GTQ: ["AB", [120]], PYG: ["C", [220]],
  // En La Paz y El Alto quedan barrios a 115 V; en el resto, 230.
  BOB: ["AC", [115, 230]],
};

const HAY_ENCHUFE = /^\s*(?:enchufes?|plugs?)(?:\s+([a-z]{3}))?\s*$/i;

function leerEnchufe(texto) {
  const m = String(texto ?? "").match(HAY_ENCHUFE);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !ENCHUFES[code] ? null : { code };
}

// De 100 a 127 V y de 220 a 240 son dos mundos: un secador de aquí allí se quema.
const voltajeBajo = (v) => v < 200;

function enchufeDe(alli, aqui) {
  const [tipos, voltios] = ENCHUFES[alli] ?? [];
  if (!tipos) return null;
  const casa = alli === aqui ? null : ENCHUFES[aqui];
  return {
    code: alli,
    tipos: [...tipos],
    voltios,
    entra: casa ? [...casa[0]].some((t) => tipos.includes(t)) : null,
    otroVoltaje: casa ? !voltios.some((v) => casa[1].some((c) => voltajeBajo(c) === voltajeBajo(v))) : false,
  };
}

// Cada tipo visto de frente, en un cuadro de 28: ["o", x, y, radio] las patas
// redondas y ["r", x, y, ancho, alto, giro] las planas, por su centro.
const REDONDAS = [["o", 9, 14, 2], ["o", 19, 14, 2]];
const PLANAS = [["r", 10, 12, 2, 7, 0], ["r", 18, 12, 2, 7, 0]];
const PATAS = {
  A: PLANAS,
  B: [...PLANAS, ["o", 14, 20, 2]],
  C: REDONDAS,
  D: [["o", 14, 8, 2.6], ["o", 8.5, 18, 2], ["o", 19.5, 18, 2]],
  E: [...REDONDAS, ["o", 14, 7.5, 1.8]],
  F: [...REDONDAS, ["r", 14, 5, 5, 2, 0], ["r", 14, 23, 5, 2, 0]],
  G: [["r", 14, 8, 2.6, 6, 0], ["r", 8.5, 18.5, 5.5, 2.6, 0], ["r", 19.5, 18.5, 5.5, 2.6, 0]],
  H: [["o", 9, 11, 2], ["o", 19, 11, 2], ["o", 14, 19, 2]],
  I: [["r", 9.5, 11, 2, 7, 30], ["r", 18.5, 11, 2, 7, -30], ["r", 14, 20, 2, 6, 0]],
  J: [...REDONDAS, ["o", 14, 18.5, 2]],
  K: [...REDONDAS, ["r", 14, 20, 5, 3, 0]],
  L: [["o", 14, 7.5, 2], ["o", 14, 14, 2], ["o", 14, 20.5, 2]],
  M: [["o", 14, 7.5, 3.2], ["o", 8, 18.5, 2.7], ["o", 20, 18.5, 2.7]],
  N: [...REDONDAS, ["o", 14, 16.8, 2]],
  O: [["o", 9, 11, 2], ["o", 19, 11, 2], ["o", 14, 18.5, 2]],
};

// Qué dos dibujar: si comparten alguno, ese en los dos lados; si no, el más
// corriente de cada uno, que va el primero. Sin nada que comparar, nada.
function escenaEnchufe(alli, aqui) {
  const e = enchufeDe(alli, aqui);
  if (!e || e.entra === null) return null;
  const tuyos = [...ENCHUFES[aqui][0]];
  const comun = tuyos.find((t) => e.tipos.includes(t));
  return { tuyo: comun ?? tuyos[0], suyo: comun ?? e.tipos[0], tuyos, suyos: e.tipos, entra: e.entra, voltios: e.voltios };
}

// "cd emergencias jpy": a qué número llamar allí. Con el euro, el 112 vale en
// toda la zona. En Australia y Sudáfrica el 112 solo va desde el móvil.
const EMERGENCIAS = {
  EUR: [["112", "todo"]], USD: [["911", "todo"]], GBP: [["999", "todo"]], CAD: [["911", "todo"]],
  MXN: [["911", "todo"]], PHP: [["911", "todo"]], HKD: [["999", "todo"]], MYR: [["999", "todo"]],
  NZD: [["111", "todo"]], SEK: [["112", "todo"]], DKK: [["112", "todo"]], PLN: [["112", "todo"]],
  TRY: [["112", "todo"]], CZK: [["112", "todo"]], HUF: [["112", "todo"]], IDR: [["112", "todo"]],
  INR: [["112", "todo"]], ISK: [["112", "todo"]], RON: [["112", "todo"]],
  AUD: [["000", "todo"], ["112", "movil"]],
  JPY: [["110", "policia"], ["119", "ambulanciaBomberos"]],
  KRW: [["112", "policia"], ["119", "ambulanciaBomberos"]],
  SGD: [["999", "policia"], ["995", "ambulanciaBomberos"]],
  CNY: [["110", "policia"], ["120", "ambulancia"], ["119", "bomberos"]],
  BRL: [["190", "policia"], ["192", "ambulancia"], ["193", "bomberos"]],
  NOK: [["112", "policia"], ["113", "ambulancia"], ["110", "bomberos"]],
  ILS: [["100", "policia"], ["101", "ambulancia"], ["102", "bomberos"]],
  THB: [["191", "policia"], ["1669", "ambulancia"], ["199", "bomberos"]],
  CHF: [["112", "todo"], ["144", "ambulancia"]],
  ZAR: [["10111", "policia"], ["10177", "ambulancia"], ["112", "movil"]],
  COP: [["123", "todo"]], UYU: [["911", "todo"]], CRC: [["911", "todo"]], DOP: [["911", "todo"]],
  JOD: [["911", "todo"]], SAR: [["911", "todo"]], PYG: [["911", "todo"]], QAR: [["999", "todo"]],
  KES: [["999", "todo"]], GEL: [["112", "todo"]],
  TWD: [["110", "policia"], ["119", "ambulanciaBomberos"]],
  MAD: [["19", "policia"], ["15", "ambulanciaBomberos"]],
  // En Guatemala la ambulancia la llevan los bomberos voluntarios.
  GTQ: [["110", "policia"], ["122", "ambulanciaBomberos"]],
  VND: [["113", "policia"], ["115", "ambulancia"], ["114", "bomberos"]],
  ARS: [["911", "policia"], ["107", "ambulancia"], ["100", "bomberos"]],
  PEN: [["105", "policia"], ["106", "ambulancia"], ["116", "bomberos"]],
  CLP: [["133", "policia"], ["131", "ambulancia"], ["132", "bomberos"]],
  EGP: [["122", "policia"], ["123", "ambulancia"], ["180", "bomberos"]],
  AED: [["999", "policia"], ["998", "ambulancia"], ["997", "bomberos"]],
  TND: [["197", "policia"], ["190", "ambulancia"], ["198", "bomberos"]],
  LKR: [["119", "policia"], ["1990", "ambulancia"], ["110", "bomberos"]],
  NPR: [["100", "policia"], ["102", "ambulancia"], ["101", "bomberos"]],
  KHR: [["117", "policia"], ["119", "ambulancia"], ["118", "bomberos"]],
  RSD: [["192", "policia"], ["194", "ambulancia"], ["193", "bomberos"]],
  BOB: [["110", "policia"], ["118", "ambulancia"], ["119", "bomberos"]],
};

const HAY_EMERGENCIAS = /^\s*(?:emergencias?|emergency|sos)(?:\s+([a-z]{3}))?\s*$/i;

function leerEmergencias(texto) {
  const m = String(texto ?? "").match(HAY_EMERGENCIAS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !EMERGENCIAS[code] ? null : { code };
}

function textoEmergencias(code) {
  const telefonos = EMERGENCIAS[code];
  if (!telefonos) return "";
  const lista = telefonos.map(([n, para]) => `${n} ${tr(`emergencias.${para}`)}`).join(" · ");
  return `${banderaDivisa(code)} 🚨 ${lista}`;
}

// "cd tarjeta robada": qué hacer, por orden. Los teléfonos son los de Visa y
// Mastercard desde fuera de Estados Unidos; allí tienen los suyos, gratis.
const TARJETA_ROBADA = {
  fuera: { visa: "+1 303 967 1096", mastercard: "+1 636 722 7111" },
  USD: { visa: "1 800 847 2911", mastercard: "1 800 627 8372" },
};

// El número de detrás es el de la fila: Chrome no deja repetir lo que has escrito.
const HAY_TARJETA_ROBADA = /^\s*(?:tarjeta\s+(?:robada|perdida)|(?:robo|p[eé]rdida)\s+(?:de\s+(?:la\s+)?)?tarjeta|(?:lost|stolen)\s+card|card\s+(?:lost|stolen))(?:\s+([a-z]{3}))?(?:\s+\d)?\s*$/i;

function leerTarjetaRobada(texto) {
  const m = String(texto ?? "").match(HAY_TARJETA_ROBADA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosTarjetaRobada(code) {
  const enEeuu = code === "USD";
  return [
    `💳 ${tr("robada.bloquear")}`,
    `☎️ ${tr(enEeuu ? "robada.llamarEeuu" : "robada.llamar", TARJETA_ROBADA[enEeuu ? "USD" : "fuera"])}`,
    `👮 ${tr("robada.denuncia")}`,
    `🛡️ ${tr("robada.tope")}`,
  ];
}

// "cd móvil robado": el orden importa. Lo de perdido va antes que la SIM, que sin
// línea puede que el móvil ya no reciba la orden.
const HAY_MOVIL_ROBADO = /^\s*(?:(?:m[oó]vil|tel[eé]fono|iphone)\s+(?:robado|perdido)|(?:robo|p[eé]rdida)\s+(?:del?\s+)?(?:m[oó]vil|tel[eé]fono|iphone)|me\s+han\s+robado\s+el\s+(?:m[oó]vil|tel[eé]fono|iphone)|(?:lost|stolen)\s+(?:(?:mobile|cell)\s+)?(?:phone|iphone|mobile)|(?:phone|iphone|mobile)\s+(?:lost|stolen))(?:\s+([a-z]{3}))?(?:\s+\d)?\s*$/i;

function leerMovilRobado(texto) {
  const m = String(texto ?? "").normalize("NFC").match(HAY_MOVIL_ROBADO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosMovilRobado(code) {
  const policia = EMERGENCIAS[code]?.find(([, para]) => para === "policia" || para === "todo")?.[0];
  return [
    `📱 ${tr("movilRobado.perdido")}`,
    `📵 ${tr("movilRobado.sim")}`,
    `💳 ${tr("movilRobado.banco")}`,
    `👮 ${tr("movilRobado.denuncia")}${policia ? ` · ${banderaDivisa(code)} ${tr("movilRobado.policia", { n: policia })}` : ""}`,
    `🎣 ${tr("movilRobado.timo")}`,
  ];
}

// "cd maleta perdida", y también rota o que no llega: los plazos son del Convenio
// de Montreal, que vale en casi todos los vuelos. El tope lo revisan cada cinco años.
const MALETA_PERDIDA = { rota: 7, tarde: 21, deg: 1519, euros: 1800 };
const HAY_MALETA_PERDIDA = /^\s*(?:(?:maleta|equipaje)\s+(?:perdid[ao]|rot[ao]|dañad[ao]|retrasad[ao]|extraviad[ao])|(?:lost|damaged|delayed|broken)\s+(?:luggage|baggage|bag|suitcase))(?:\s+\d)?\s*$/i;

const esMaletaPerdida = (texto) => HAY_MALETA_PERDIDA.test(String(texto ?? "").normalize("NFC"));

function pasosMaletaPerdida() {
  const { rota, tarde, deg, euros } = MALETA_PERDIDA;
  const n = (v) => numeros({ maximumFractionDigits: 0, useGrouping: "always" }).format(v);
  return [
    `🧳 ${tr("perdida.parte")}`,
    `🧾 ${tr("perdida.compras")}`,
    `📅 ${tr("perdida.plazos", { rota, tarde })}`,
    `💶 ${tr("perdida.tope", { deg: n(deg), euros: n(euros) })}`,
  ];
}

// "cd embajada" o "cd pasaporte perdido": quedarte sin pasaporte allí. Sin
// teléfonos: cada consulado tiene el suyo y los cambian.
const HAY_EMBAJADA = /^\s*(?:embajadas?|consulados?|embassy|consulate|(?:pasaporte|dni)\s+(?:perdido|robado)|(?:lost|stolen)\s+passport|passport\s+(?:lost|stolen))(?:\s+\d)?\s*$/i;

const esEmbajada = (texto) => HAY_EMBAJADA.test(String(texto ?? ""));

const pasosEmbajada = () => [
  `👮 ${tr("embajada.denuncia")}`,
  `🏛️ ${tr("embajada.consulado")}`,
  `🇪🇺 ${tr("embajada.otra")}`,
  `⚠️ ${tr("embajada.anulado")}`,
];

// "cd líquidos" o "cd líquidos 150 ml": lo que pasa el control. Cuenta lo que pone
// el bote, no lo que le queda.
const LIQUIDO_MAX_ML = 100;
const HAY_LIQUIDOS = /^\s*(?:l[ií]quidos?|liquids?|control(?:\s+de\s+seguridad)?|airport\s+security|power\s*banks?|bater[ií]a\s+externa)(?:\s+(\d+(?:[.,]\d+)?)\s*(ml|cl|l|fl\s*oz|oz))?(?:\s+\d)?\s*$/i;
// 3,4 onzas son 100,5 ml, pero es lo que ponen los botes de viaje de allí y pasan.
const ML_DE = { ml: 1, cl: 10, l: 1000, oz: LIQUIDO_MAX_ML / 3.4 };

function leerLiquidos(texto) {
  const m = String(texto ?? "").match(HAY_LIQUIDOS);
  if (!m) return null;
  if (!m[1]) return { ml: null };
  return { ml: Number(m[1].replace(",", ".")) * ML_DE[m[2].toLowerCase().replace(/^fl\s*/, "")] };
}

function pasosLiquidos({ ml }) {
  const cabe = ml === null ? "liquidos.regla" : ml <= LIQUIDO_MAX_ML + 0.001 ? "liquidos.pasa" : "liquidos.noPasa";
  return [
    `${cabe === "liquidos.noPasa" ? "⛔" : "🧴"} ${tr(cabe)}`,
    `🪥 ${tr("liquidos.tambien")}`,
    `💊 ${tr("liquidos.medicinas")}`,
    `🔋 ${tr("liquidos.baterias")}`,
    `🛍️ ${tr("liquidos.tienda")}`,
  ];
}

// "cd uv 8": lo que dice el tiempo del móvil, en qué hacer. No digo minutos hasta
// quemarte: cambia con la piel y no hay una tabla oficial.
const UV_MAX = 20;
const HAY_UV = /^\s*(?:(?:[ií]ndice\s+)?(?:uv|ultravioletas?)(?:\s+index)?|ultraviolet(?:\s+index)?)(?:\s+(\d{1,2}(?:[.,]\d)?)|\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerUv(texto) {
  const m = String(texto ?? "").match(HAY_UV);
  if (!m) return null;
  const indice = m[1] ? Math.round(Number(m[1].replace(",", "."))) : null;
  return { indice: indice !== null && indice <= UV_MAX ? indice : null };
}

function pasosUv({ indice }) {
  const consejos = [`🧴 ${tr("uv.crema")}`, `☁️ ${tr("uv.nubes")}`];
  if (indice === null) return [`☀️ ${tr("uv.pista")}`, ...consejos];
  const nivel = indice < 3 ? "bajo" : indice < 6 ? "moderado" : indice < 8 ? "alto" : indice < 11 ? "muyAlto" : "extremo";
  const haz = tr(indice < 3 ? "uv.nada" : indice < 8 ? "uv.protege" : "uv.evita");
  const primero = `${{ bajo: "🟢", moderado: "🟡", alto: "🟠", muyAlto: "🔴", extremo: "🟣" }[nivel]} UV ${indice}, ${tr(`uv.${nivel}`)}: ${haz}`;
  return indice < 3 ? [primero] : [primero, ...consejos];
}

// "cd aire 150": el número de la app del tiempo, en si conviene salir. Los cortes y
// lo que hay que hacer son los de la EPA, que es la escala de casi todas las apps.
const HAY_AIRE = /^\s*(?:(?:calidad\s+del\s+)?aire|aqi|ica|contaminaci[oó]n|smog|air(?:\s+quality)?|pollution)(?:\s+(?:aqi|index))?(?:\s+(\d{1,3})|\s+(?:consejo|tip)\s+\d)?\s*$/i;
const NIVELES_AIRE = [[50, "bueno", "🟢"], [100, "moderado", "🟡"], [150, "sensibles", "🟠"], [200, "malo", "🔴"], [300, "muyMalo", "🟣"], [Infinity, "peligroso", "🟤"]];

function leerAire(texto) {
  const m = String(texto ?? "").match(HAY_AIRE);
  return m ? { indice: m[1] ? Number(m[1]) : null } : null;
}

function pasosAire({ indice }) {
  const escala = `🌏 ${tr("aire.escala")}`;
  const consejos = [`😷 ${tr("aire.mascarilla")}`, `🏠 ${tr("aire.dentro")}`, `🫁 ${tr("aire.quien")}`, escala];
  if (indice === null) return [`🌫️ ${tr("aire.pista")}`, ...consejos];
  const [, nivel, color] = NIVELES_AIRE.find(([hasta]) => indice <= hasta);
  const primero = `${color} ${tr("aire.nombre")} ${indice}, ${tr(`aire.${nivel}`)}: ${tr(`aire.haz.${nivel}`)}`;
  return indice <= 50 ? [primero, escala] : [primero, ...(indice <= 100 ? consejos.slice(2) : consejos)];
}

// "cd diarrea": lo que dicen el NHS y el CDC. Lo de la fiebre y la sangre va
// pegado a la pastilla a propósito: ahí cortarla es peor.
const HAY_DIARREA = /^\s*(?:diarreas?|gastroenteritis|descomposici[oó]n|suero(?:\s+oral)?|diarrh?o?ea|travell?er'?s?\s+diarrh?o?ea|food\s+poisoning|upset\s+stomach)(?:\s+\d)?\s*$/i;
const leerDiarrea = (texto) => HAY_DIARREA.test(String(texto ?? ""));
const pasosDiarrea = () => [`💧 ${tr("diarrea.bebe")}`, `🍚 ${tr("diarrea.come")}`, `💊 ${tr("diarrea.pastilla")}`,
  `🩺 ${tr("diarrea.medico")}`, `🚨 ${tr("diarrea.urgencias")}`, `🧼 ${tr("diarrea.contagio")}`];

// "cd mareo barco": dónde sentarse y qué tomar, según el NHS y el CDC. De las
// pulseras digo que no funcionan con todos, que en los estudios no ganan al placebo.
const MAREOS = {
  barco: /^(?:barco|ferry|crucero|boat|ship|cruise)$/, avion: /^(?:avi[oó]n|plane|flight)$/,
  coche: /^(?:coche|car)$/, bus: /^(?:bus|autob[uú]s|autocar|coach)$/,
};
const HAY_MAREO = /^\s*(?:mareos?|marearse|me\s+mareo|biodramina|(?:motion|car|sea|travel)\s*sick(?:ness)?)(?:\s+(?:en\s+(?:el\s+)?|on\s+(?:a\s+|the\s+)?)?([a-zóú]+))?(?:\s+\d)?\s*$/i;

function leerMareo(texto) {
  const m = String(texto ?? "").match(HAY_MAREO);
  if (!m) return null;
  if (!m[1]) return { en: /sea\s*sick/i.test(m[0]) ? "barco" : /car\s*sick/i.test(m[0]) ? "coche" : null };
  const en = Object.keys(MAREOS).find((k) => MAREOS[k].test(m[1].toLowerCase()));
  return en ? { en } : null;
}

function pasosMareo({ en }) {
  return [`${{ barco: "⛴️", avion: "✈️", coche: "🚗", bus: "🚌" }[en] ?? "🤢"} ${tr(`mareo.${en ?? "donde"}`)}`,
    `👀 ${tr("mareo.mira")}`, `💊 ${tr("mareo.pastilla")}`, `🧒 ${tr("mareo.ninos")}`, `🍽️ ${tr("mareo.come")}`, `🫚 ${tr("mareo.jengibre")}`];
}

// "cd sillita": hasta cuándo llevan silla los niños en coche y qué pasa en el taxi.
// Solo países con la norma confirmada (enero de 2027); España, del BOE.
const SILLITAS = ["EUR", "GBP", "USD", "CAD", "BRL", "SEK", "DKK", "JPY", "AUD", "NZD", "AED"];
const HAY_SILLITA = /^\s*(?:sillitas?|alzador(?:es)?|silla\s+(?:de\s+)?(?:coche|beb[eé]|ni[nñ]os?)|(?:child\s+|baby\s+)?car\s*seats?|child\s+seats?|booster(?:\s+seats?)?)(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerSillita(texto) {
  const m = String(texto ?? "").match(HAY_SILLITA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosSillita(code) {
  const [primero, ...pasos] = tr(SILLITAS.includes(code) ? `sillita.${code}` : "sillita.sinDatos").split(" | ");
  return [`${banderaDivisa(code)} 🧒 ${primero}`, ...pasos, tr("sillita.siempre"), tr("sillita.airbag")];
}

// "cd alcoholemia": con cuánto alcohol no se puede conducir, en g por litro de
// sangre y, el segundo, con el carné recién sacado. De ETSC y la OMS, enero de 2027.
// No están los sitios donde las fuentes no se ponen de acuerdo.
const ALCOHOLEMIAS = {
  CHF: [0.5, 0.1], SEK: [0.2], NOK: [0.2], DKK: [0.5, 0.2], ISK: [0.2], PLN: [0.2], CZK: [0], HUF: [0], RON: [0],
  BRL: [0], ARS: [0], CLP: [0.3], COP: [0.2], PEN: [0.5], JPY: [0.3], KRW: [0.3], CNY: [0.2], HKD: [0.5], TWD: [0.3],
  THB: [0.5, 0.2], VND: [0], MYR: [0.5], PHP: [0.5], INR: [0.3], AED: [0], TRY: [0.5, 0.2], ILS: [0.5, 0.1],
  MAD: [0.2], ZAR: [0.5], AUD: [0.5, 0], NZD: [0.5, 0], SGD: [0.8],
};
// Aquí un número solo engaña: cambia según el país, el estado o la provincia.
const ALCOHOLEMIAS_TEXTO = ["EUR", "GBP", "USD", "CAD", "MXN", "SAR"];
// Singapur la baja ese día de 0,8 a 0,3.
const ALCOHOLEMIA_SINGAPUR = "2027-03-01";
const HAY_ALCOHOLEMIA = /^\s*(?:alcoholemia|tasa\s+(?:de\s+)?alcohol(?:emia)?|l[ií]mite\s+(?:de\s+)?alcohol|alcohol\s+(?:al\s+volante|limit)|beber\s+y\s+conducir|drink(?:ing)?\s+(?:and\s+)?driv(?:e|ing)|drunk\s+driving)(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerAlcoholemia(texto) {
  const m = String(texto ?? "").match(HAY_ALCOHOLEMIA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosAlcoholemia(code, hoyIso) {
  // En español, gramos por litro; en inglés, el tanto por ciento, que es como lo dicen.
  const tasa = (n) => (idiomaActual() === "es"
    ? n.toLocaleString(localeActual(), { minimumFractionDigits: 1 })
    : (n / 10).toLocaleString(localeActual(), { minimumFractionDigits: 2 }));
  const dice = [];
  if (ALCOHOLEMIAS_TEXTO.includes(code)) dice.push(...tr(`alcoholemia.${code}`).split(" | "));
  else if (!ALCOHOLEMIAS[code]) dice.push(tr("alcoholemia.sinDatos"));
  else {
    const [hoyVale, novel] = code === "SGD" && hoyIso >= ALCOHOLEMIA_SINGAPUR ? [0.3] : ALCOHOLEMIAS[code];
    dice.push(hoyVale ? tr("alcoholemia.limite", { tasa: tasa(hoyVale) }) : tr("alcoholemia.cero"));
    if (novel !== undefined) dice.push(novel ? tr("alcoholemia.novel", { tasa: tasa(novel) }) : tr("alcoholemia.novelCero"));
    if (code === "SGD" && hoyVale === 0.8) dice.push(tr("alcoholemia.SGD"));
  }
  const [primero, ...pasos] = dice;
  return [`${banderaDivisa(code)} 🍺 ${primero}`, ...pasos, tr("alcoholemia.tiempo"), tr("alcoholemia.siempre")];
}

// "cd mascota": viajar con el perro o el gato. Lo que más se olvida es la vuelta: si
// el país no está en la lista de la UE (2026/636, con Serbia desde junio de 2026),
// hace falta un análisis de la rabia, y hacerlo fuera son tres meses de espera.
const MASCOTA_UE = ["EUR", "SEK", "DKK", "PLN", "CZK", "HUF", "RON", "NOK"];
const MASCOTA_LISTA = [
  "GBP", "USD", "JPY", "CHF", "CAD", "AUD", "MXN", "HKD", "ISK", "MYR", "NZD", "SGD", "ARS", "CLP", "AED", "TWD", "RSD",
];
const MASCOTA_ENTRADA = ["NOK", "GBP", "CHF", "ISK", "USD", "CAD", "MXN", "JPY", "AUD", "NZD"];
const HAY_MASCOTA = /^\s*(?:(?:viajar\s+con\s+|travel(?:l?ing)?\s+with\s+)?(?:(?:el|mi|un|my|a)\s+)?(?:mascotas?|perros?|gatos?|pets?|dogs?|cats?))(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerMascota(texto) {
  const m = String(texto ?? "").match(HAY_MASCOTA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosMascota(code) {
  const ue = MASCOTA_UE.includes(code);
  const entrada = MASCOTA_ENTRADA.includes(code) ? `mascota.${code}` : ue ? "mascota.ue" : "mascota.sinDatos";
  const vuelta = ue ? [] : MASCOTA_LISTA.includes(code) ? [tr("mascota.vuelta")] : tr("mascota.analisis").split(" | ");
  const [primero, ...pasos] = tr(entrada).split(" | ");
  // Si de la entrada no sé nada, lo primero es la vuelta, que eso sí.
  const dice = entrada === "mascota.sinDatos" ? [...vuelta, primero] : [primero, ...pasos, ...vuelta];
  return [`${banderaDivisa(code)} 🐾 ${dice[0]}`, ...dice.slice(1), tr("mascota.vacuna"), tr("mascota.avion")];
}

// "cd pista negra": qué color es cada dificultad, que una roja no existe en Estados
// Unidos ni una verde en Suiza. Solo los países con los colores confirmados.
const PISTAS_ESQUI = ["EUR", "CHF", "NOK", "SEK", "PLN", "USD", "CAD", "JPY", "AUD", "NZD", "CLP", "ARS"];
const HAY_PISTA = /^\s*(?:pistas?(?:\s+(?:de\s+esqu[ií]|verdes?|azul(?:es)?|rojas?|negras?))?|esqu[ií](?:ar)?|ski(?:ing)?(?:\s+(?:runs?|slopes?))?|(?:green|blue|red|black)\s+(?:runs?|slopes?|pistes?|diamonds?)|pistes?)(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerPista(texto) {
  const m = String(texto ?? "").match(HAY_PISTA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosPista(code) {
  const [primero, ...pasos] = tr(PISTAS_ESQUI.includes(code) ? `pista.${code}` : "pista.sinDatos").split(" | ");
  return [`${banderaDivisa(code)} ⛷️ ${primero}`, ...pasos, tr("pista.empieza"), tr("pista.abajo"), tr("pista.aludes")];
}

// "cd playa", "cd bandera roja" o "cd medusa". Lo del vinagre y el frío lo cuentan
// al revés según el país y la medusa, así que solo digo en lo que coinciden todos.
const BANDERAS_PLAYA = {
  dobleRoja: /^(?:doble roja|dos rojas|double red|two red)$/,
  zona: /^(?:(?:roja|rojo) y amarill[ao]|red (?:and|over) yellow)$/,
  tablas: /^(?:(?:blanca y negra|negra y blanca|ajedrez|a cuadros)|black and white|chequered|checkered)$/,
  verde: /^(?:verde|green)$/,
  amarilla: /^(?:amarilla|yellow)$/,
  roja: /^(?:roja|red)$/,
  morada: /^(?:morada|violeta|purple|violet)$/,
};
const EMOJI_BANDERA = { dobleRoja: "⛔", zona: "🛟", tablas: "🏄", verde: "🟢", amarilla: "🟡", roja: "🔴", morada: "🟣" };
const HAY_PLAYA = /^\s*(?:playas?|beach|banderas?(?:\s+de\s+(?:la\s+)?playa)?|beach\s+flags?)(?:\s+[2-5])?\s*$/;
const HAY_MEDUSA = /^\s*(?:(?:picadura\s+de\s+)?medusas?|jellyfish(?:\s+sting)?)\s*$/;
const HAY_RESACA = /^\s*(?:corrientes?\s+(?:de\s+resaca|(?:de|en)\s+(?:la\s+)?playa)|rip\s+(?:currents?|tide))\s*$/;

function leerPlaya(texto) {
  const t = normalizar(String(texto ?? ""));
  if (HAY_PLAYA.test(t)) return { que: "banderas" };
  if (HAY_MEDUSA.test(t)) return { que: "medusa" };
  if (HAY_RESACA.test(t)) return { que: "corriente" };
  const color = t.match(/^\s*banderas?\s+(.+?)\s*$/)?.[1] ?? t.match(/^\s*(.+?)\s+(?:beach\s+)?flags?\s*$/)?.[1];
  const que = color && Object.keys(BANDERAS_PLAYA).find((k) => BANDERAS_PLAYA[k].test(color));
  return que ? { que } : null;
}

function pasosPlaya({ que }) {
  const pasos = {
    banderas: `🚩 ${tr("playa.banderas")}`,
    otras: `🛟 ${tr("playa.otras")}`,
    corriente: `🌊 ${tr("playa.corriente")}`,
    medusa: `🪼 ${tr("playa.medusa")}`,
    urgencia: `🚑 ${tr("playa.urgencia")}`,
  };
  if (que === "medusa") return [pasos.medusa, pasos.urgencia];
  if (que in BANDERAS_PLAYA) return [`${EMOJI_BANDERA[que]} ${tr(`playa.${que}`)}`, ...Object.values(pasos).slice(2)];
  const { [que]: primero, ...resto } = pasos;
  return [primero, ...Object.values(resto)];
}

// "cd terremoto 6,2": qué suele hacer uno así. Lo que se nota de verdad depende
// también de lo hondo y lo lejos que sea, y eso la magnitud no lo dice.
const HAY_TERREMOTO = /^\s*(?:terremotos?|sismos?|se[ií]smos?|temblor(?:es)?|earthquakes?|quakes?)(?:\s+(?:consejo|tip)\s+\d|\s+(?:de\s+|of\s+)?(?:(?:magnitud|magnitude|grado)\s+)?(\d{1,2}(?:[.,]\d)?))?\s*$/i;

function leerTerremoto(texto) {
  const m = String(texto ?? "").match(HAY_TERREMOTO);
  if (!m) return null;
  const magnitud = m[1] ? Number(m[1].replace(",", ".")) : null;
  return { magnitud: magnitud !== null && magnitud <= 10 ? magnitud : null };
}

function pasosTerremoto({ magnitud }) {
  const pasos = [`🪑 ${tr("terremoto.dentro")}`, `🌳 ${tr("terremoto.fuera")}`, `🌊 ${tr("terremoto.costa")}`, `🔁 ${tr("terremoto.luego")}`];
  if (magnitud === null) return pasos;
  const nivel = magnitud < 2.5 ? "nada" : magnitud < 5.5 ? "poco" : magnitud <= 6 ? "algo" : magnitud < 7 ? "bastante" : magnitud < 8 ? "grave" : "enorme";
  const n = numeros({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(magnitud);
  return [`${{ nada: "🟢", poco: "🟡", algo: "🟠" }[nivel] ?? "🔴"} ${tr("terremoto.magnitud", { n })}: ${tr(`terremoto.${nivel}`)} · ${tr("terremoto.escala")}`, ...pasos];
}

// "cd altitud 3400" o "cd altitud cusco": cuánto se nota y qué hacer.
const ALTITUDES = {
  cusco: ["Cusco", 3400], cuzco: ["Cusco", 3400], "la paz": ["La Paz", 3640], bogota: ["Bogotá", 2640], quito: ["Quito", 2850],
  "ciudad de mexico": ["Ciudad de México", 2240], cdmx: ["Ciudad de México", 2240], "mexico city": ["Mexico City", 2240],
  puno: ["Puno", 3830], titicaca: ["Titicaca", 3810], uyuni: ["Uyuni", 3660], potosi: ["Potosí", 4070], arequipa: ["Arequipa", 2330],
  "machu picchu": ["Machu Picchu", 2430], lhasa: ["Lhasa", 3650], katmandu: ["Katmandú", 1400], kathmandu: ["Kathmandu", 1400],
  everest: ["Everest, campo base", 5364], kilimanjaro: ["Kilimanjaro", 5895], teide: ["Teide", 3715], jungfraujoch: ["Jungfraujoch", 3454],
};
const HAY_ALTITUD = /^\s*(?:altitud|altitude|mal\s+de\s+altura|altitude\s+sickness|soroche)(?:\s+(?:de\s+|en\s+|in\s+)?(.+?))?\s*$/;
const ALTITUD_MAX = 8849;

function leerAltitud(texto) {
  const m = normalizar(String(texto ?? "")).match(HAY_ALTITUD);
  if (!m) return null;
  const dicho = m[1] ?? "";
  // El 2 a 5 suelto es la sugerencia elegida.
  if (!dicho || /^[2-5]$/.test(dicho)) return { metros: null, sitio: null };
  if (Object.hasOwn(ALTITUDES, dicho)) return { metros: ALTITUDES[dicho][1], sitio: ALTITUDES[dicho][0] };
  const n = dicho.match(/^(\d{1,2}[.,]?\d{3}|\d{1,4})\s*(m|metros?|meters?|metres?|ft|feet|pies?)?$/);
  if (!n) return { metros: null, sitio: null };
  const metros = Number(n[1].replace(/[.,]/, "")) * (/^(?:f|p)/.test(n[2] ?? "") ? 0.3048 : 1);
  return { metros: metros <= ALTITUD_MAX ? metros : null, sitio: null };
}

// La presión de la atmósfera estándar y, con ella, a cuánto hierve (Antoine).
function datosAltitud(metros) {
  const parte = (1 - 2.25577e-5 * metros) ** 5.25588;
  const hierve = 1730.63 / (8.07131 - Math.log10(760 * parte)) - 233.426;
  const nivel = metros < 1500 ? "nada" : metros < 2500 ? "poco" : metros < 3000 ? "algo" : metros < 5500 ? "mucho" : "extrema";
  return { aire: parte, hierve, nivel };
}

function pasosAltitud({ metros, sitio }) {
  const consejos = [`🛌 ${tr("altitud.sube")}`, `💧 ${tr("altitud.bebe")}`, `💊 ${tr("altitud.medico")}`, `🚑 ${tr("altitud.grave")}`];
  if (metros === null) return [`⛰️ ${tr("altitud.pista")}`, ...consejos];
  const { aire, hierve, nivel } = datosAltitud(metros);
  const n = (v) => numeros({ maximumFractionDigits: 0 }).format(v);
  const alto = `${sitio ? `${sitio}, ` : ""}${n(metros)} m (${n(Math.round(metros / 0.3048 / 10) * 10)} ft)`;
  const primero = `⛰️ ${alto}: ${tr(`altitud.${nivel}`)} · ${tr("altitud.aire", { pct: numeros({ style: "percent", maximumFractionDigits: 0 }).format(aire) })} · ${tr("altitud.hierve", { grados: n(hierve) })}`;
  return nivel === "nada" ? [primero] : [primero, ...consejos];
}

// "cd agua": si se puede beber la del grifo. En Turquía o Brasil es potable en
// las ciudades, pero fuera de ahí no me la jugaría.
const AGUA = {
  si: ["EUR", "USD", "GBP", "JPY", "CHF", "CAD", "AUD", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ISK",
    "KRW", "NZD", "SGD", "HKD", "ILS", "RON", "AED", "QAR", "UYU", "CLP", "ARS", "RSD", "CRC"],
  ciudades: ["TRY", "BRL", "ZAR", "MYR", "COP", "GEL", "SAR"],
  no: ["CNY", "MXN", "IDR", "INR", "PHP", "THB", "VND", "MAD", "PEN", "EGP", "TWD", "DOP", "TND", "KES",
    "LKR", "NPR", "KHR", "JOD", "BOB", "GTQ", "PYG"],
};

const HAY_AGUA = /^\s*(?:agua|grifo|water)(?:\s+([a-z]{3}))?\s*$/i;

function aguaDe(code) {
  return Object.keys(AGUA).find((k) => AGUA[k].includes(code)) ?? null;
}

function leerAgua(texto) {
  const m = String(texto ?? "").match(HAY_AGUA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !aguaDe(code) ? null : { code };
}

function textoAgua(code) {
  const agua = aguaDe(code);
  if (!agua) return "";
  return `${banderaDivisa(code)} ${agua === "si" ? "🚰" : "🚱"} ${tr(`agua.${agua}`)}`;
}

// Cómo se dice el precio allí: el idioma de cada divisa para la voz del
// navegador. Con el precio escrito como allí ("￥84,000"), la voz japonesa ya
// dice "hachiman en", sin tablas de números en palabras. El euro no está: no hay
// un idioma del euro.
const IDIOMA_DE_DIVISA = {
  USD: "en-US", GBP: "en-GB", JPY: "ja-JP", CHF: "de-CH", CAD: "en-CA", AUD: "en-AU", CNY: "zh-CN", MXN: "es-MX",
  BRL: "pt-BR", SEK: "sv-SE", NOK: "nb-NO", DKK: "da-DK", PLN: "pl-PL", TRY: "tr-TR", CZK: "cs-CZ", HKD: "zh-HK",
  HUF: "hu-HU", IDR: "id-ID", ILS: "he-IL", INR: "hi-IN", ISK: "is-IS", KRW: "ko-KR", MYR: "ms-MY", NZD: "en-NZ",
  PHP: "fil-PH", RON: "ro-RO", SGD: "en-SG", THB: "th-TH", ZAR: "en-ZA", VND: "vi-VN", ARS: "es-AR", MAD: "ar-MA",
  PEN: "es-PE", COP: "es-CO", CLP: "es-CL", EGP: "ar-EG", AED: "ar-AE", TWD: "zh-TW", UYU: "es-UY", CRC: "es-CR",
  DOP: "es-DO", TND: "ar-TN", KES: "sw-KE", LKR: "si-LK", NPR: "ne-NP", KHR: "km-KH", JOD: "ar-JO", QAR: "ar-QA",
  SAR: "ar-SA", GEL: "ka-GE", RSD: "sr-RS", BOB: "es-BO", GTQ: "es-GT", PYG: "es-PY",
};

// Pasado de cien, sin céntimos: nadie dice "ochenta y cuatro mil yenes con cero".
function paraDecir(cantidad, code) {
  const lang = IDIOMA_DE_DIVISA[code];
  if (!lang || !Number.isFinite(cantidad) || cantidad <= 0) return null;
  const valor = cantidad >= 100 ? Math.round(cantidad) : Math.round(cantidad * 100) / 100;
  const decimales = Number.isInteger(valor) ? 0 : 2;
  const texto = new Intl.NumberFormat(lang, {
    style: "currency", currency: code, minimumFractionDigits: decimales, maximumFractionDigits: decimales,
  }).format(valor);
  return { lang, texto };
}

// En la tarjeta del clic derecho, el precio de la web escrito como allí
// ("฿300"), para decirlo con la voz de allí. Solo cuando es de fuera: lo que ya
// está en tu divisa no hace falta oírlo, y el euro no tiene idioma propio.
function comoAlliEnTarjeta({ cantidad, from, to }) {
  if (from === to) return null;
  const dicho = paraDecir(cantidad, from);
  if (!dicho) return null;
  return { texto: dicho.texto, lang: dicho.lang, rtl: dicho.lang.startsWith("ar"), titulo: tr("tarjeta.alli", { texto: dicho.texto }) };
}

// Enseñar el precio al vendedor: grande y escrito como allí. Donde se regatea,
// con la frase para pedirlo por ese precio. Solo las que sé decir bien; en el
// resto de mercados (Nepal, Camboya, Kenia…) va en inglés, que lo entienden.
const FRASE_REGATEO = {
  es: "¿Me lo deja en {p}?", en: "Can you do {p}?", zh: "{p}可以吗？", "zh-HK": "{p}得唔得？",
  th: "{p} ได้ไหม", vi: "{p} được không?", id: "Boleh {p}?", ms: "Boleh {p}?", fil: "Pwede ba {p}?",
  tr: "{p} olur mu?", ar: "ممكن {p}؟", hi: "क्या {p} में दे सकते हैं?",
};

function paraEnsenar(cantidad, code) {
  if (!isValidCode(code) || !Number.isFinite(cantidad) || cantidad <= 0) return null;
  const dicho = paraDecir(cantidad, code);
  // Con el euro no hay idioma de allí: en el tuyo.
  const lang = dicho?.lang ?? localeActual();
  const precio = dicho?.texto ?? new Intl.NumberFormat(lang, { style: "currency", currency: code }).format(cantidad);
  const regatea = Object.values(REGATEO).some((r) => r.codes.includes(code));
  const plantilla = regatea ? FRASE_REGATEO[lang] ?? FRASE_REGATEO[lang.split("-")[0]] ?? FRASE_REGATEO.en : null;
  return { precio, lang, rtl: lang.startsWith("ar"), frase: plantilla ? plantilla.replace("{p}", precio) : null };
}

// Las de broma de macOS: "Albert" diciendo un precio suena a robot de feria.
// Chrome las da con el nombre traducido al idioma del sistema y sin ningún id
// fijo, así que van en inglés y en español, que son los idiomas de la extensión.
const VOCES_DE_BROMA = new Set([
  "Albert", "Bad News", "Bahh", "Bells", "Boing", "Bubbles", "Cellos", "Good News", "Jester", "Organ",
  "Superstar", "Trinoids", "Whisper", "Wobble", "Zarvox", "Eddy", "Flo", "Grandma", "Grandpa", "Reed",
  "Rocko", "Sandy", "Shelley", "Fred", "Junior", "Ralph", "Kathy",
  "Malas noticias", "Buenas noticias", "Campanas", "Burbujas", "Violonchelos", "Bufón", "Órgano",
  "Superestrella", "Susurro",
]);

// La voz que más se parezca: la del país, y si no, otra de la misma lengua. De
// esas, las de Google (suenan mejor) y la que el sistema tenga por defecto.
function elegirVoz(voces, lang) {
  if (!Array.isArray(voces) || !lang) return null;
  const norm = (l) => String(l ?? "").replace("_", "-").toLowerCase();
  const nombre = (v) => String(v.name ?? "").split(" (")[0];
  const buenas = voces.filter((v) => !VOCES_DE_BROMA.has(nombre(v)));
  const puntos = (v) => (/google/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
  const mejor = (lista) => lista.reduce((a, b) => (a && puntos(a) >= puntos(b) ? a : b), null);
  const lengua = norm(lang).split("-")[0];
  return mejor(buenas.filter((v) => norm(v.lang) === norm(lang)))
    ?? mejor(buenas.filter((v) => norm(v.lang).split("-")[0] === lengua));
}

// "cd prefijo": el código para llamar allí. El euro no tiene uno, así que van
// los de los países a los que más se viaja. La República Dominicana comparte el +1.
const PREFIJOS = {
  EUR: ["🇪🇸 +34", "🇫🇷 +33", "🇩🇪 +49", "🇮🇹 +39", "🇵🇹 +351", "🇳🇱 +31", "🇬🇷 +30", "🇮🇪 +353"],
  USD: "+1", GBP: "+44", JPY: "+81", CHF: "+41", CAD: "+1", AUD: "+61", CNY: "+86", MXN: "+52",
  BRL: "+55", SEK: "+46", NOK: "+47", DKK: "+45", PLN: "+48", TRY: "+90", CZK: "+420", HKD: "+852",
  HUF: "+36", IDR: "+62", ILS: "+972", INR: "+91", ISK: "+354", KRW: "+82", MYR: "+60", NZD: "+64",
  PHP: "+63", RON: "+40", SGD: "+65", THB: "+66", ZAR: "+27", VND: "+84", ARS: "+54", MAD: "+212",
  PEN: "+51", COP: "+57", CLP: "+56", EGP: "+20", AED: "+971", TWD: "+886", UYU: "+598", CRC: "+506",
  DOP: "+1 809", TND: "+216", KES: "+254", LKR: "+94", NPR: "+977", KHR: "+855", JOD: "+962",
  QAR: "+974", SAR: "+966", GEL: "+995", RSD: "+381", BOB: "+591", GTQ: "+502", PYG: "+595",
};

const HAY_PREFIJO = /^\s*(?:prefijo|prefix|llamar)(?:\s+([a-z]{3}))?\s*$/i;

function leerPrefijo(texto) {
  const m = String(texto ?? "").match(HAY_PREFIJO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !PREFIJOS[code] ? null : { code };
}

function textoPrefijo(code) {
  const prefijo = PREFIJOS[code];
  if (!prefijo) return "";
  return `${banderaDivisa(code)} 📞 ${[prefijo].flat().join(" · ")}`;
}

// "cd gracias": hola, gracias y la cuenta allí, escrito como suena. Donde se
// habla español o inglés no hace falta tabla, salvo la cuenta de EE. UU., que es "check".
const ESPANOL = ["Hola", "Gracias", "La cuenta, por favor"];
const INGLES = ["Hello", "Thank you", "The bill, please"];
const FRASES = {
  MXN: "es", ARS: "es", PEN: "es", COP: "es", CLP: "es", UYU: "es", CRC: "es", DOP: "es", BOB: "es", GTQ: "es", PYG: "es",
  GBP: "en", AUD: "en", NZD: "en", SGD: "en", ZAR: "en",
  USD: ["Hello", "Thank you", "The check, please"], CAD: ["Hello", "Thank you", "The check, please"],
  JPY: ["Konnichiwa", "Arigatō", "Okaikei onegaishimasu"],
  CHF: ["Grüezi", "Merci", "Zahlen, bitte"],
  CNY: ["Nǐ hǎo", "Xièxie", "Mǎidān"], TWD: ["Nǐ hǎo", "Xièxie", "Mǎidān"],
  HKD: ["Nei hou", "M goi", "Maai daan"],
  BRL: ["Olá", "Obrigado", "A conta, por favor"],
  SEK: ["Hej", "Tack", "Notan, tack"], NOK: ["Hei", "Takk", "Regningen, takk"], DKK: ["Hej", "Tak", "Regningen, tak"],
  ISK: ["Halló", "Takk", "Reikninginn, takk"],
  PLN: ["Dzień dobry", "Dziękuję", "Poproszę rachunek"], CZK: ["Dobrý den", "Děkuji", "Zaplatím, prosím"],
  HUF: ["Jó napot", "Köszönöm", "A számlát, kérem"], RON: ["Bună ziua", "Mulțumesc", "Nota, vă rog"],
  RSD: ["Zdravo", "Hvala", "Račun, molim"], GEL: ["Gamarjoba", "Madloba", "Angarishi, tu sheidzleba"],
  TRY: ["Merhaba", "Teşekkürler", "Hesap, lütfen"],
  ILS: ["Shalom", "Todá", "Heshbón, bevakashá"],
  AED: ["Marhaba", "Shukran", "Al-hisab, min fadlak"], QAR: ["Marhaba", "Shukran", "Al-hisab, min fadlak"],
  SAR: ["Marhaba", "Shukran", "Al-hisab, min fadlak"], JOD: ["Marhaba", "Shukran", "Al-hisab, min fadlak"],
  EGP: ["Ahlan", "Shukran", "El hesab, law samaht"], MAD: ["Salam", "Shukran", "L'hsab, afak"],
  TND: ["Aslema", "Yaishek", "L'addition, s'il vous plaît"],
  INR: ["Namaste", "Dhanyavaad", "Bill dijiye"], NPR: ["Namaste", "Dhanyabad", "Bill dinus"],
  LKR: ["Ayubowan", "Stuti", "Bill eka denna"],
  IDR: ["Halo", "Terima kasih", "Minta bon"], MYR: ["Helo", "Terima kasih", "Minta bil"],
  PHP: ["Kumusta", "Salamat", "Bill po"], KRW: ["Annyeonghaseyo", "Gamsahamnida", "Gyesanhalgeyo"],
  THB: ["Sawasdee", "Khob khun", "Check bin"], VND: ["Xin chào", "Cảm ơn", "Tính tiền"],
  KHR: ["Suostei", "Arkun", "Som kit luy"], KES: ["Jambo", "Asante", "Bili, tafadhali"],
  // El euro no tiene un idioma: solo el gracias de los sitios a los que más se va.
  EUR: ["🇫🇷 Merci", "🇩🇪 Danke", "🇮🇹 Grazie", "🇵🇹 Obrigado", "🇳🇱 Dank je", "🇬🇷 Efcharistó"],
};

const HAY_GRACIAS = /^\s*(?:gracias|hola|frases|thanks|hello)(?:\s+([a-z]{3}))?\s*$/i;

function leerGracias(texto) {
  const m = String(texto ?? "").match(HAY_GRACIAS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !FRASES[code] ? null : { code };
}

function textoGracias(code) {
  const frases = FRASES[code];
  if (!frases) return "";
  const inicio = `${banderaDivisa(code)} 💬`;
  if (code === "EUR") return `${inicio} 🙏 ${frases.join(" · ")}`;
  if (frases === idiomaActual()) return `${inicio} ${tr(`gracias.${frases}`)}`;
  const lista = typeof frases === "string" ? (frases === "es" ? ESPANOL : INGLES) : frases;
  const [hola, gracias, cuenta] = lista;
  return `${inicio} 👋 ${hola} · 🙏 ${gracias} · 🧾 ${cuenta}`;
}

// "cd números": del 1 al 10, el 100 y el 1.000 allí, escritos como suenan, para
// entender el precio en el mercado o decirlo tú. Donde se escriben con otras
// cifras (los precios de un puesto chino o tailandés), van también.
const NUMEROS_ALLI = {
  JPY: { dice: "ichi/ni/san/yon/go/roku/nana/hachi/kyū/jū/hyaku/sen/man", escribe: "一 二 三 四 五 六 七 八 九 十 百 千 万" },
  CNY: { dice: "yī/èr/sān/sì/wǔ/liù/qī/bā/jiǔ/shí/bǎi/qiān/wàn", escribe: "一 二 三 四 五 六 七 八 九 十 百 千 万", nota: "liang" },
  TWD: { dice: "yī/èr/sān/sì/wǔ/liù/qī/bā/jiǔ/shí/bǎi/qiān/wàn", escribe: "一 二 三 四 五 六 七 八 九 十 百 千 萬", nota: "liang" },
  HKD: { dice: "yat/yi/saam/sei/ng/luk/chat/baat/gau/sap/baak/chin/maan", escribe: "一 二 三 四 五 六 七 八 九 十 百 千 萬" },
  // Para el dinero, los de origen chino; para contar cosas tienen otros.
  KRW: { dice: "il/i/sam/sa/o/yuk/chil/pal/gu/sip/baek/cheon/man", nota: "corea" },
  THB: { dice: "nueng/song/sam/si/ha/hok/chet/paet/kao/sip/roi/phan", escribe: "๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙ ๑๐" },
  VND: { dice: "một/hai/ba/bốn/năm/sáu/bảy/tám/chín/mười/một trăm/một nghìn", nota: "miles" },
  KHR: { dice: "muoy/pi/bei/buon/pram/pram-muoy/pram-pi/pram-bei/pram-buon/dap/muoy roy/muoy poan" },
  IDR: { dice: "satu/dua/tiga/empat/lima/enam/tujuh/delapan/sembilan/sepuluh/seratus/seribu", nota: "ribu" },
  MYR: { dice: "satu/dua/tiga/empat/lima/enam/tujuh/lapan/sembilan/sepuluh/seratus/seribu" },
  PHP: { dice: "isa/dalawa/tatlo/apat/lima/anim/pito/walo/siyam/sampu/isang daan/isang libo" },
  INR: { dice: "ek/do/teen/chaar/paanch/chhah/saat/aath/nau/das/sau/hazaar" },
  NPR: { dice: "ek/dui/tin/char/panch/chha/saat/aath/nau/das/saya/hajar" },
  LKR: { dice: "eka/deka/thuna/hathara/paha/haya/hatha/ata/navaya/dahaya/siyaya/dahasa" },
  TRY: { dice: "bir/iki/üç/dört/beş/altı/yedi/sekiz/dokuz/on/yüz/bin" },
  ILS: { dice: "ejad/shtáyim/shalosh/arbá/jamesh/shesh/sheva/shmoné/tesha/eser/meá/élef" },
  AED: { dice: "wahid/ithnain/thalatha/arbaa/khamsa/sitta/saba/thamania/tisa/ashara/mia/alf", escribe: "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠" },
  QAR: { dice: "wahid/ithnain/thalatha/arbaa/khamsa/sitta/saba/thamania/tisa/ashara/mia/alf", escribe: "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠" },
  SAR: { dice: "wahid/ithnain/thalatha/arbaa/khamsa/sitta/saba/thamania/tisa/ashara/mia/alf", escribe: "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠" },
  JOD: { dice: "wahad/tnein/tlateh/arbaa/khamseh/sitteh/sabaa/tmanyeh/tisaa/ashrah/mieh/alf", escribe: "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠" },
  EGP: { dice: "wahid/itnein/talata/arbaa/khamsa/sitta/sabaa/tamanya/tisaa/ashara/miyya/alf", escribe: "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠" },
  // En el zoco el precio muchas veces va en rial, que no es una moneda que tengas.
  MAD: { dice: "wahed/jouj/tlata/rebaa/khamsa/setta/sebaa/tmenya/tesaoud/achra/mya/alf", nota: "rial" },
  TND: { dice: "wahed/zouz/thletha/arbaa/khamsa/setta/sabaa/thmenya/tesaa/achra/mia/alf" },
  KES: { dice: "moja/mbili/tatu/nne/tano/sita/saba/nane/tisa/kumi/mia moja/elfu moja" },
  BRL: { dice: "um/dois/três/quatro/cinco/seis/sete/oito/nove/dez/cem/mil" },
  CHF: { dice: "eins/zwei/drei/vier/fünf/sechs/sieben/acht/neun/zehn/hundert/tausend" },
  PLN: { dice: "jeden/dwa/trzy/cztery/pięć/sześć/siedem/osiem/dziewięć/dziesięć/sto/tysiąc" },
  CZK: { dice: "jedna/dva/tři/čtyři/pět/šest/sedm/osm/devět/deset/sto/tisíc" },
  HUF: { dice: "egy/kettő/három/négy/öt/hat/hét/nyolc/kilenc/tíz/száz/ezer" },
  RON: { dice: "unu/doi/trei/patru/cinci/șase/șapte/opt/nouă/zece/o sută/o mie" },
  SEK: { dice: "ett/två/tre/fyra/fem/sex/sju/åtta/nio/tio/hundra/tusen" },
  NOK: { dice: "en/to/tre/fire/fem/seks/sju/åtte/ni/ti/hundre/tusen" },
  DKK: { dice: "en/to/tre/fire/fem/seks/syv/otte/ni/ti/hundrede/tusind" },
  ISK: { dice: "einn/tveir/þrír/fjórir/fimm/sex/sjö/átta/níu/tíu/hundrað/þúsund" },
  RSD: { dice: "jedan/dva/tri/četiri/pet/šest/sedam/osam/devet/deset/sto/hiljadu" },
  GEL: { dice: "erti/ori/sami/otkhi/khuti/ekvsi/shvidi/rva/tskhra/ati/asi/atasi" },
};
const CIFRAS_ALLI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 1000, 10000];

const HAY_NUMEROS = /^\s*(?:n[uú]meros|contar|numbers|counting)(?:\s+([a-z]{3}))?\s*$/i;

function leerNumerosAlli(texto) {
  const m = String(texto ?? "").match(HAY_NUMEROS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoNumerosAlli(code) {
  const inicio = `${banderaDivisa(code)} 🔢`;
  const datos = NUMEROS_ALLI[code];
  if (!datos) {
    // Donde se habla español o inglés, como en "cd gracias".
    const lengua = FRASES[code];
    if (typeof lengua === "string" || code === "USD" || code === "CAD") {
      const cual = typeof lengua === "string" ? lengua : "en";
      return `${inicio} ${tr(`numeros.${cual}`)}`;
    }
    return "";
  }
  const enteros = numeros({ maximumFractionDigits: 0 });
  const lista = datos.dice.split("/").map((palabra, i) => `${enteros.format(CIFRAS_ALLI[i])} ${palabra}`);
  const partes = [lista.join(" · ")];
  if (datos.escribe) partes.push(tr("numeros.escribe", { cifras: datos.escribe }));
  if (datos.nota) partes.push(tr(`numeros.nota.${datos.nota}`));
  return `${inicio} ${partes.join(" · ")}`;
}

// "cd peaje": la viñeta que hay que llevar o el peaje que no ves, que con coche
// de alquiler acaba en multa y recargo. Sin precios, que cambian cada enero.
// Mirado en diciembre de 2026.
const PEAJES = ["EUR", "CHF", "CZK", "HUF", "RON", "PLN", "GBP", "NOK", "SEK", "DKK", "ISK", "TRY", "USD", "AUD", "NZD", "JPY", "CLP"];

const HAY_PEAJE = /^\s*(?:peajes?|vi[ñn]etas?|autopistas?|tolls?|vignettes?)(?:\s+([a-z]{3}))?\s*$/i;

function leerPeaje(texto) {
  const m = String(texto ?? "").match(HAY_PEAJE);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  return { code };
}

function textoPeaje(code) {
  return PEAJES.includes(code) ? `${banderaDivisa(code)} 🛣️ ${tr(`peaje.${code}`)}` : "";
}

// "cd gasóleo": lo que pone en el surtidor de allí, [gasolina, diésel]. La trampa
// es "nafta": en Argentina es la gasolina y en Chequia, el diésel.
const SURTIDORES = {
  USD: ["Gas, Regular 87", "Diesel"], CAD: ["Gas, Regular 87", "Diesel"], GBP: ["Petrol, Unleaded E10", "Diesel"],
  AUD: ["Petrol, Unleaded 91", "Diesel"], NZD: ["Petrol 91", "Diesel"], ZAR: ["Petrol 93 / 95", "Diesel"], INR: ["Petrol", "Diesel"],
  JPY: ["レギュラー «regyurā»", "軽油 «keiyu»"], KRW: ["휘발유 «hwibaryu»", "경유 «gyeongyu»"], CNY: ["汽油 «qìyóu» 92 / 95", "柴油 «cháiyóu»"],
  THB: ["แก๊สโซฮอล์ «gasohol» 91 / 95", "ดีเซล «disen»"], VND: ["Xăng", "Dầu diesel, DO"], IDR: ["Pertalite, Pertamax", "Solar, Dexlite"],
  CZK: ["Natural 95", "Nafta"], PLN: ["Pb95", "ON"], HUF: ["95 benzin", "Gázolaj"], RON: ["Benzină", "Motorină"],
  CHF: ["Bleifrei 95, Sans plomb 95", "Diesel"], SEK: ["Bensin 95", "Diesel"], NOK: ["Bensin 95", "Diesel"], DKK: ["Benzin 95", "Diesel"],
  ISK: ["Bensín 95", "Dísel"], TRY: ["Benzin, Kurşunsuz 95", "Motorin"], ILS: ["בנזין «benzin» 95", "סולר «soler»"],
  EGP: ["بنزين «banzin»", "سولار «solar»"], MAD: ["Essence, Sans plomb", "Gasoil"], TND: ["Essence, Sans plomb", "Gasoil"],
  MXN: ["Magna, Premium", "Diésel"], ARS: ["Nafta", "Gasoil"], UYU: ["Nafta", "Gasoil"], CLP: ["Bencina 93 / 95", "Diésel"],
  COP: ["Corriente, Extra", "ACPM"], BRL: ["Gasolina", "Diesel"],
};
// Lo que despista de verdad, país a país.
const SURTIDOR_OJO = ["USD", "JPY", "CZK", "IDR", "ARS", "UYU", "COP", "EGP", "BRL", "ZAR"];
const HAY_SURTIDOR = /^\s*(?:gas[oó]leo|gasoil|di[eé]sel|gasolina|combustible|repostar|surtidor(?:es)?|gasolineras?|petrol|fuel|(?:gas|petrol)\s+station)(?:\s+([a-z]{3}))?(?:\s+\d)?\s*$/i;

function leerSurtidor(texto) {
  const m = String(texto ?? "").normalize("NFC").match(HAY_SURTIDOR);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosSurtidor(code) {
  const nombres = SURTIDORES[code];
  const alli = code === "EUR" ? tr("surtidor.EUR")
    : nombres ? tr("surtidor.linea", { gasolina: nombres[0], diesel: nombres[1] }) : tr("surtidor.sinDatos");
  const pasos = [`${banderaDivisa(code)} ⛽ ${alli}`];
  if (SURTIDOR_OJO.includes(code)) pasos.push(`👀 ${tr(`surtidor.ojo.${code}`)}`);
  if (CON_REGLA_UE.has(code)) pasos.push(`🏷️ ${tr("surtidor.etiqueta")}`);
  return [...pasos, `🔑 ${tr("surtidor.tapa")}`, `🚫 ${tr("surtidor.fallo")}`];
}

// "cd envase": lo que te cobran por la botella y te devuelven al llevarla, del
// pequeño al grande. Mirado en enero de 2027; Islandia lo sube cada poco. Los que
// no están es que no lo tengo claro.
const ENVASES = {
  EUR: { min: 0.1, max: 0.25, donde: "EUR" }, SEK: { min: 2, max: 3 }, NOK: { min: 2, max: 3 }, DKK: { min: 1, max: 3 },
  ISK: { min: 20, max: 23, donde: "ISK" }, PLN: { min: 0.5, max: 0.5 }, HUF: { min: 50, max: 50 }, RON: { min: 0.5, max: 0.5 },
  ILS: { min: 0.3, max: 0.3 }, AUD: { min: 0.1, max: 0.1, donde: "AUD" }, CAD: { min: 0.1, max: 0.25, donde: "CAD" },
  USD: { min: 0.05, max: 0.1, donde: "USD" },
};
const ENVASES_NO = ["GBP", "CZK"];
const HAY_ENVASE = /^\s*(?:envases?|cascos?|botellas?|latas?|retornables?|pfand|pant|statiegeld|bottle\s+deposit|deposit\s+return|bottles?|cans?)(?:\s+(\d{1,3}))?(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerEnvase(texto) {
  const m = String(texto ?? "").match(HAY_ENVASE);
  if (!m || Number(m[1]) === 0) return null;
  const code = m[2]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { n: m[1] ? Number(m[1]) : 1, code };
}

// rate: lo que vale 1 de allí en la tuya. Sin ella sale solo lo de allí.
function pasosEnvase({ n }, code, to, rate = null) {
  const e = ENVASES[code];
  const bandera = banderaDivisa(code);
  if (!e) return [`${bandera} ♻️ ${tr(ENVASES_NO.includes(code) ? `envase.${code}` : "envase.sinDatos")}`];
  const cifra = (v) => numeros({ minimumFractionDigits: Number.isInteger(e.min * n) && Number.isInteger(e.max * n) ? 0 : 2, maximumFractionDigits: 2 }).format(v);
  const tuya = (v) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  const rango = (f, por) => {
    const [a, b] = [f(e.min * n * por), f(e.max * n * por)];
    return a === b ? a : `${a}–${b}`;
  };
  const cuanto = `${rango(cifra, 1)} ${code}${rate > 0 && to !== code ? ` (≈ ${rango(tuya, rate)} ${to})` : ""}`;
  return [
    `${bandera} ♻️ ${tr(n === 1 ? "envase.uno" : "envase.varios", { n, cuanto })}`,
    `🏪 ${tr(`envase.donde.${e.donde ?? "super"}`)}`,
    `🧾 ${tr("envase.tique")}`,
    `🥫 ${tr("envase.entera")}`,
  ];
}

// "cd patinete": edad, casco y por dónde se va. Mirado en enero de 2027 y cambia a
// menudo. Los que no están (Polonia, Suiza, Singapur…) es que no lo tengo claro.
const PATINETES = ["EUR", "GBP", "SEK", "NOK", "DKK", "CZK", "RON", "JPY", "KRW", "HKD", "THB", "AED", "TRY", "AUD", "USD"];
const HAY_PATINETE = /^\s*(?:patinetes?(?:\s+el[eé]ctricos?)?|e-?scooters?|(?:electric\s+)?scooters?)(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerPatinete(texto) {
  const m = String(texto ?? "").match(HAY_PATINETE);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosPatinete(code) {
  const [primero, ...pasos] = tr(PATINETES.includes(code) ? `patinete.${code}` : "patinete.sinDatos").split(" | ");
  return [`${banderaDivisa(code)} 🛴 ${primero}`, ...pasos, tr("patinete.siempre")];
}

// "cd dron": si puedes meterlo en la maleta y qué piden para volarlo. Mirado en enero
// de 2027. Donde no lo sé lo digo, que en algunos sitios es cárcel.
const DRONES = ["EUR", "SEK", "DKK", "PLN", "CZK", "HUF", "RON", "GBP", "USD", "CAD", "JPY", "THB", "MAD", "EGP", "TND", "KES", "JOD"];
const HAY_DRON = /^\s*(?:dron|drones?)(?:\s+([a-z]{3}))?(?:\s+(?:consejo|tip)\s+\d)?\s*$/i;

function leerDron(texto) {
  const m = String(texto ?? "").match(HAY_DRON);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosDron(code) {
  const [primero, ...pasos] = tr(DRONES.includes(code) ? `dron.${code}` : "dron.sinDatos").split(" | ");
  return [`${banderaDivisa(code)} 🛸 ${primero}`, ...pasos, tr("dron.siempre")];
}

// "cd alergia cacahuete": la frase para enseñarla en el restaurante. Escrita como
// allí y no como suena, que es para que la lean. Solo los idiomas que sé poner
// bien: en el resto va en inglés y lo digo, que aquí un fallo no hace gracia.
const ALERGENOS = {
  cacahuete: /^(cacahuetes?|cacahuates?|mani|peanuts?)$/,
  frutosecos: /^(frutos? secos?|nuez|nueces|almendras?|nuts?|tree nuts?)$/,
  marisco: /^(mariscos?|gambas?|crustaceos?|moluscos?|shellfish|seafood|prawns?|shrimps?)$/,
  gluten: /^(gluten|trigo|wheat)$/,
  leche: /^(leche|lacteos?|milk|dairy)$/,
  huevo: /^(huevos?|eggs?)$/,
  pescado: /^(pescados?|fish)$/,
};

const FRASE_ALERGIA = {
  es: ["Tengo alergia {x}", "al cacahuate (maní)", "a los frutos secos (nueces, almendras)", "a los mariscos", "al gluten (trigo)", "a la leche", "al huevo", "al pescado"],
  en: ["I'm allergic to {x}", "peanuts", "tree nuts", "shellfish", "gluten (wheat)", "milk", "eggs", "fish"],
  fr: ["Je suis allergique {x}", "aux cacahuètes", "aux fruits à coque", "aux crustacés et coquillages", "au gluten", "au lait", "aux œufs", "au poisson"],
  de: ["Ich bin allergisch gegen {x}", "Erdnüsse", "Nüsse", "Krebstiere und Muscheln", "Gluten", "Milch", "Eier", "Fisch"],
  it: ["Ho un'allergia {x}", "alle arachidi", "alla frutta a guscio", "a crostacei e molluschi", "al glutine", "al latte", "alle uova", "al pesce"],
  pt: ["Tenho alergia {x}", "a amendoins", "a frutos de casca rija", "a marisco", "ao glúten", "ao leite", "a ovos", "a peixe"],
  "pt-BR": ["Tenho alergia {x}", "a amendoim", "a castanhas e nozes", "a frutos do mar", "ao glúten", "ao leite", "a ovo", "a peixe"],
  ja: ["{x}アレルギーがあります", "ピーナッツ", "ナッツ類", "エビ・カニ・貝類", "小麦・グルテン", "牛乳・乳製品", "卵", "魚"],
  zh: ["我对{x}过敏", "花生", "坚果", "虾、蟹和贝类", "麸质（小麦）", "牛奶和乳制品", "鸡蛋", "鱼"],
  "zh-HK": ["我對{x}過敏", "花生", "堅果", "蝦、蟹和貝類", "麩質（小麥）", "牛奶和乳製品", "雞蛋", "魚"],
  ko: ["저는 {x} 알레르기가 있어요", "땅콩", "견과류", "새우, 게, 조개류", "글루텐(밀)", "우유", "계란", "생선"],
  th: ["แพ้{x}", "ถั่วลิสง", "ถั่วเปลือกแข็ง", "กุ้ง ปู และหอย", "กลูเตน (แป้งสาลี)", "นมวัว", "ไข่", "ปลา"],
  vi: ["Tôi bị dị ứng với {x}", "đậu phộng", "các loại hạt", "tôm, cua, sò, ốc", "gluten (lúa mì)", "sữa", "trứng", "cá"],
  id: ["Saya alergi {x}", "kacang tanah", "kacang almond, mete dan kenari", "udang, kepiting dan kerang", "gluten (gandum)", "susu", "telur", "ikan"],
  tr: ["{x} alerjim var", "Yer fıstığına", "Sert kabuklu yemişlere", "Kabuklu deniz ürünlerine", "Glutene", "Süte", "Yumurtaya", "Balığa"],
  ar: ["عندي حساسية من {x}", "الفول السوداني", "المكسرات", "القشريات والمحار", "الغلوتين (القمح)", "الحليب", "البيض", "السمك"],
  sv: ["Jag är allergisk mot {x}", "jordnötter", "nötter", "skaldjur och musslor", "gluten", "mjölk", "ägg", "fisk"],
  nb: ["Jeg er allergisk mot {x}", "peanøtter", "nøtter", "skalldyr og skjell", "gluten", "melk", "egg", "fisk"],
  da: ["Jeg er allergisk over for {x}", "jordnødder", "nødder", "skaldyr og muslinger", "gluten", "mælk", "æg", "fisk"],
  pl: ["Mam alergię na {x}", "orzeszki ziemne", "orzechy", "skorupiaki i małże", "gluten", "mleko", "jajka", "ryby"],
  cs: ["Mám alergii na {x}", "arašídy", "ořechy", "korýše a měkkýše", "lepek", "mléko", "vejce", "ryby"],
};
FRASE_ALERGIA["zh-TW"] = FRASE_ALERGIA["zh-HK"];

// "cd deletrear Cayetano": el alfabeto de los aviones, para dar el apellido o el
// localizador por teléfono sin que te confundan la B con la V.
const ALFABETO_OTAN = {
  a: "Alfa", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot", g: "Golf", h: "Hotel", i: "India",
  j: "Juliett", k: "Kilo", l: "Lima", m: "Mike", n: "November", o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo",
  s: "Sierra", t: "Tango", u: "Uniform", v: "Victor", w: "Whiskey", x: "X-ray", y: "Yankee", z: "Zulu",
};
// Los del correo, que es lo otro que siempre toca deletrear.
const SIGNOS_DICHOS = { "@": "at", ".": "dot", "-": "dash", _: "underscore", "+": "plus" };
const LETRAS_DOBLES = { "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d" };
const DELETREAR_MAX = 40;
const HAY_DELETREAR = /^\s*(?:deletrea(?:r|me)?|spell(?:ing)?)(?:\s+(.+?))?\s*$/i;

function leerDeletrear(texto) {
  const m = String(texto ?? "").match(HAY_DELETREAR);
  return m ? { que: (m[1] ?? "").slice(0, DELETREAR_MAX) } : null;
}

function textoDeletrear({ que }) {
  const limpio = normalizar(que).replace(/[ßæœøłđ]/g, (l) => LETRAS_DOBLES[l]);
  const palabras = limpio.split(/\s+/)
    .map((p) => [...p].map((l) => ALFABETO_OTAN[l] ?? SIGNOS_DICHOS[l] ?? (/\d/.test(l) ? l : null)).filter(Boolean).join(" · "))
    .filter(Boolean);
  if (palabras.length === 0) return `🔤 ${tr("deletrear.pista")}`;
  return `🔤 ${palabras.join(" / ")}${/ñ/i.test(que.normalize("NFC")) ? ` (${tr("deletrear.enie")})` : ""}`;
}

// "cd vegetariano" y "cd vegano" van por el mismo sitio. Digo lo que no como y no
// la palabra, que en muchos sitios vegetariano incluye el pollo o el caldo.
// "cd picante" también, que es otra cosa que se le pide al camarero.
const DIETAS = { vegetariano: /^(?:vegetarian[oa]s?|vegetarian|veggie)$/, vegano: /^(?:vegan[oa]s?|vegan)$/, picante: /^(?:picantes?|spicy)$/ };

const FRASE_DIETA = {
  es: ["No como carne, pollo ni pescado", "No como carne, pollo, pescado, huevos ni lácteos", "Sin picante, por favor"],
  en: ["I don't eat meat, chicken or fish", "I don't eat meat, chicken, fish, eggs or dairy", "Not spicy, please"],
  fr: ["Je ne mange ni viande ni poisson", "Je ne mange ni viande, ni poisson, ni œufs, ni produits laitiers", "Pas épicé, s'il vous plaît"],
  de: ["Ich esse kein Fleisch und keinen Fisch", "Ich esse kein Fleisch, keinen Fisch, keine Eier und keine Milchprodukte", "Nicht scharf, bitte"],
  it: ["Non mangio né carne né pesce", "Non mangio carne, pesce, uova né latticini", "Non piccante, per favore"],
  pt: ["Não como carne, frango nem peixe", "Não como carne, frango, peixe, ovos nem laticínios", "Sem picante, por favor"],
  ja: ["肉と魚が食べられません（魚のだしも）", "肉、魚、卵、乳製品が食べられません（魚のだしも）", "辛くしないでください"],
  zh: ["我吃素，不吃肉和鱼", "我吃全素，不吃肉、鱼、蛋和奶制品", "请不要放辣"],
  "zh-HK": ["我吃素，不吃肉和魚", "我吃全素，不吃肉、魚、蛋和奶製品", "請不要放辣"],
  ko: ["저는 고기와 생선을 먹지 않아요", "저는 고기, 생선, 계란, 유제품을 먹지 않아요", "안 맵게 해 주세요"],
  th: ["ไม่กินเนื้อสัตว์และปลา", "ไม่กินเนื้อสัตว์ ปลา ไข่ และนม", "ขอแบบไม่เผ็ด"],
  vi: ["Tôi ăn chay, không ăn thịt và cá", "Tôi ăn thuần chay, không ăn thịt, cá, trứng và sữa", "Làm ơn đừng cho cay"],
  id: ["Saya tidak makan daging, ayam, dan ikan", "Saya tidak makan daging, ayam, ikan, telur, dan susu", "Tolong jangan pedas"],
  tr: ["Et, tavuk ve balık yemiyorum", "Et, tavuk, balık, yumurta ve süt ürünleri yemiyorum", "Acısız olsun, lütfen"],
  ar: ["لا آكل اللحم ولا الدجاج ولا السمك", "لا آكل اللحم ولا الدجاج ولا السمك ولا البيض ولا منتجات الحليب", "بدون فلفل حار من فضلك"],
  sv: ["Jag äter inte kött eller fisk", "Jag äter inte kött, fisk, ägg eller mjölkprodukter", "Inte starkt, tack"],
  nb: ["Jeg spiser ikke kjøtt eller fisk", "Jeg spiser ikke kjøtt, fisk, egg eller melkeprodukter", "Ikke sterkt, takk"],
  da: ["Jeg spiser ikke kød eller fisk", "Jeg spiser ikke kød, fisk, æg eller mælkeprodukter", "Ikke stærkt, tak"],
  pl: ["Nie jem mięsa ani ryb", "Nie jem mięsa, ryb, jajek ani nabiału", "Proszę, żeby nie było ostre"],
  cs: ["Nejím maso ani ryby", "Nejím maso, ryby, vejce ani mléčné výrobky", "Nepálivé, prosím"],
};
FRASE_DIETA["pt-BR"] = [...FRASE_DIETA.pt.slice(0, 2), "Sem pimenta, por favor"];
FRASE_DIETA["zh-TW"] = FRASE_DIETA["zh-HK"];

// "cd carne poco hecha": el punto, por el mismo sitio. De menos a más hecha.
const PUNTOS_CARNE = {
  carnePoco: /^(?:poco hech[ao]s?|roj[ao]|sangrante|cruda|jugosa|rare|medium rare|bloody)$/,
  carnePunto: /^(?:(?:al |en su )?punto|(?:termino )?medi[ao]|medium)$/,
  carneMuy: /^(?:(?:muy|bien) (?:hech[ao]|pasad[ao]|cocid[ao])s?|hech[ao]|pasad[ao]|well[ -]done)$/,
};
const FRASE_CARNE = {
  es: ["La carne poco cocida, por favor", "La carne a término medio, por favor", "La carne bien cocida, por favor"],
  en: ["I'd like my meat rare, please", "I'd like my meat medium, please", "I'd like my meat well done, please"],
  fr: ["La viande saignante, s'il vous plaît", "La viande à point, s'il vous plaît", "La viande bien cuite, s'il vous plaît"],
  de: ["Das Fleisch bitte blutig", "Das Fleisch bitte medium", "Das Fleisch bitte durchgebraten"],
  it: ["La carne al sangue, per favore", "La carne a media cottura, per favore", "La carne ben cotta, per favore"],
  pt: ["A carne mal passada, por favor", "A carne no ponto, por favor", "A carne bem passada, por favor"],
  "pt-BR": ["A carne mal passada, por favor", "A carne ao ponto, por favor", "A carne bem passada, por favor"],
  ja: ["お肉はレアでお願いします", "お肉はミディアムでお願いします", "お肉はウェルダンでお願いします"],
  zh: ["肉请做三分熟", "肉请做五分熟", "肉请做全熟"],
  "zh-HK": ["肉請做三成熟", "肉請做五成熟", "肉請做全熟"],
  "zh-TW": ["肉請做三分熟", "肉請做五分熟", "肉請做全熟"],
  ko: ["고기는 레어로 해 주세요", "고기는 미디엄으로 해 주세요", "고기는 웰던으로 해 주세요"],
  th: ["ขอเนื้อสุกน้อย (rare)", "ขอเนื้อสุกปานกลาง (medium)", "ขอเนื้อสุกเต็มที่ (well done)"],
  vi: ["Cho tôi thịt tái (rare)", "Cho tôi thịt chín vừa (medium)", "Cho tôi thịt chín kỹ (well done)"],
  id: ["Tolong dagingnya kurang matang (rare)", "Tolong dagingnya setengah matang (medium)", "Tolong dagingnya matang sempurna (well done)"],
  tr: ["Et az pişmiş olsun, lütfen", "Et orta pişmiş olsun, lütfen", "Et iyi pişmiş olsun, lütfen"],
  ar: ["اللحم قليل الاستواء من فضلك", "اللحم متوسط الاستواء من فضلك", "اللحم كامل الاستواء من فضلك"],
  sv: ["Köttet blodigt, tack", "Köttet medium, tack", "Köttet genomstekt, tack"],
  nb: ["Kjøttet lite stekt (rare), takk", "Kjøttet medium stekt, takk", "Kjøttet godt stekt, takk"],
  da: ["Kødet rødt, tak", "Kødet medium, tak", "Kødet gennemstegt, tak"],
  pl: ["Mięso krwiste, proszę", "Mięso średnio wysmażone, proszę", "Mięso dobrze wysmażone, proszę"],
  cs: ["Maso krvavé, prosím", "Maso středně propečené, prosím", "Maso dobře propečené, prosím"],
};
const HAY_CARNE = /^(?:la )?(carne|filete|chuleton|entrecot|bistec|solomillo|hamburguesa|steak|meat|beef|burger)(?: (.+))?$/;

const esCarne = (que) => Object.hasOwn(PUNTOS_CARNE, que ?? "");

function leerCarne(texto) {
  const palabras = normalizar(String(texto ?? "")).trim().split(/\s+/);
  const ultima = palabras.at(-1).toUpperCase();
  const code = palabras.length > 1 && ultima.length === 3 && isValidCode(ultima) ? ultima : null;
  if (code) palabras.pop();
  const m = palabras.join(" ").match(HAY_CARNE);
  if (!m) return null;
  if (!m[2]) return { code, que: null, carne: true };
  const que = Object.keys(PUNTOS_CARNE).find((k) => PUNTOS_CARNE[k].test(m[2]));
  return que ? { code, que } : null;
}

const esDieta = (que) => Object.hasOwn(DIETAS, que ?? "");

const HAY_ALERGIA = /^\s*(?:alergias?|alergic[oa]s?|allerg(?:y|ies|ic))(?:\s+(.+?))?\s*$/;

// Sin saber a qué, devuelve que: null y la barra te dice cuáles tengo.
function leerAlergia(texto) {
  const limpio = normalizar(String(texto ?? ""));
  const [dieta, divisa, ...mas] = limpio.trim().replace(/^(?:sin|not?|nada)\s+(?=picante|spicy)/, "").split(/\s+/);
  const que = Object.keys(DIETAS).find((k) => DIETAS[k].test(dieta));
  if (que && !mas.length && (!divisa || isValidCode(divisa.toUpperCase()))) return { code: divisa?.toUpperCase() ?? null, que };
  const carne = leerCarne(texto);
  if (carne) return carne;
  const m = limpio.match(HAY_ALERGIA);
  if (!m) return null;
  const palabras = (m[1] ?? "").replace(/^(?:a los|a las|a la|al|a|to)\s+/, "").split(/\s+/).filter(Boolean);
  const ultima = palabras.at(-1)?.toUpperCase();
  const code = ultima?.length === 3 && isValidCode(ultima) ? ultima : null;
  if (code) palabras.pop();
  const dicho = palabras.join(" ");
  return { code, que: Object.keys(ALERGENOS).find((k) => ALERGENOS[k].test(dicho)) ?? null };
}

// En la zona euro y en Suiza, una por idioma, que no sé en cuál estás.
function frasesAlergia(que, code) {
  const i = Object.keys(ALERGENOS).indexOf(que) + 1;
  if ((i === 0 && !esDieta(que) && !esCarne(que)) || !isValidCode(code)) return [];
  const decir = (clave) => {
    if (i) return FRASE_ALERGIA[clave][0].replace("{x}", FRASE_ALERGIA[clave][i]);
    return esCarne(que) ? FRASE_CARNE[clave][Object.keys(PUNTOS_CARNE).indexOf(que)] : FRASE_DIETA[clave][Object.keys(DIETAS).indexOf(que)];
  };
  const una = (clave, bandera, lang = clave) => ({ bandera, lang, rtl: clave === "ar", frase: decir(clave) });
  if (code === "EUR") {
    return [...(idiomaActual() === "es" ? [] : [una("es", "🇪🇸")]), una("fr", "🇫🇷"), una("de", "🇩🇪"), una("it", "🇮🇹"), una("pt", "🇵🇹")];
  }
  const bandera = banderaDivisa(code);
  if (code === "CHF") return [una("de", bandera), una("fr", bandera)];
  const lang = IDIOMA_DE_DIVISA[code] ?? "en";
  const clave = [lang, lang.split("-")[0]].find((l) => FRASE_ALERGIA[l]);
  return [clave ? una(clave, bandera, lang) : { ...una("en", bandera), prestado: true }];
}

function textoAlergia({ que, carne = false }, code) {
  if (carne) return `🥩 ${tr("carne.cuales")}`;
  if (!que) return `⚠️ ${tr("alergia.cuales")}`;
  const frases = frasesAlergia(que, code);
  if (frases.length === 0) return "";
  const juntas = frases.map((f, i) => (f.bandera === frases[i - 1]?.bandera ? f.frase : `${f.bandera} ${f.frase}`)).join(" · ");
  return `${juntas} · ${tr(frases[0].prestado ? "alergia.prestado" : "alergia.intro")}`;
}

// La dirección de la libreta, para enseñársela al taxista con la frase en su
// idioma. Los mismos idiomas que la alergia: en los que no, en inglés.
const FRASE_TAXISTA = {
  es: "Lléveme a esta dirección, por favor",
  en: "Please take me to this address",
  fr: "Emmenez-moi à cette adresse, s'il vous plaît",
  de: "Bitte bringen Sie mich zu dieser Adresse",
  it: "Mi porti a questo indirizzo, per favore",
  pt: "Leve-me a esta morada, por favor",
  "pt-BR": "Por favor, me leve até este endereço",
  ja: "この住所までお願いします",
  zh: "请带我去这个地址",
  "zh-HK": "請帶我去這個地址",
  ko: "이 주소로 가 주세요",
  th: "กรุณาไปส่งตามที่อยู่นี้",
  vi: "Làm ơn chở tôi đến địa chỉ này",
  id: "Tolong antar saya ke alamat ini",
  tr: "Lütfen beni bu adrese götürün",
  ar: "من فضلك، خذني إلى هذا العنوان",
  sv: "Kan du köra mig till den här adressen, tack",
  nb: "Kan du kjøre meg til denne adressen, takk",
  da: "Vil du køre mig til denne adresse, tak",
  pl: "Proszę mnie zawieźć pod ten adres",
  cs: "Odvezte mě prosím na tuto adresu",
};
FRASE_TAXISTA["zh-TW"] = FRASE_TAXISTA["zh-HK"];

// En la zona euro no sé el país, pero la calle lo suele decir.
const CALLE_IDIOMA = [
  [/(?:^|[\s,])(?:rue|boulevard|bd|allée|impasse|place)(?=[\s,]|$)/iu, "fr"],
  [/\p{L}(?:strasse|straße|gasse|platz|weg)(?=[\s,.]|$)|(?:^|[\s,])(?:straße|strasse|platz)(?=[\s,]|$)/iu, "de"],
  [/(?:^|[\s,])(?:via|viale|piazza|corso|vicolo)(?=[\s,]|$)/iu, "it"],
  [/(?:^|[\s,])(?:rua|travessa|largo|praça)(?=[\s,]|$)/iu, "pt"],
  [/(?:^|[\s,])(?:calle|c\/|avda?\.?|avenida|plaza|paseo|carrer|passeig|plaça)(?=[\s,]|$)/iu, "es"],
];

function frasesTaxista(code, direccion = "") {
  if (!isValidCode(code)) return [];
  const una = (clave, bandera, lang = clave) => ({ bandera, lang, rtl: clave === "ar", frase: FRASE_TAXISTA[clave] });
  if (code === "EUR") {
    const delaCalle = CALLE_IDIOMA.find(([re]) => re.test(direccion))?.[1];
    if (delaCalle) return [una(delaCalle, "🇪🇺")];
    return [...(idiomaActual() === "es" ? [] : [una("es", "🇪🇸")]), una("fr", "🇫🇷"), una("de", "🇩🇪"), una("it", "🇮🇹"), una("pt", "🇵🇹")];
  }
  const bandera = banderaDivisa(code);
  if (code === "CHF") return [una(CALLE_IDIOMA.find(([re]) => re.test(direccion))?.[1] === "fr" ? "fr" : "de", bandera)];
  const lang = IDIOMA_DE_DIVISA[code] ?? "en";
  const clave = [lang, lang.split("-")[0]].find((l) => FRASE_TAXISTA[l]);
  return [clave ? una(clave, bandera, lang) : { ...una("en", bandera), prestado: true }];
}

// "cd cajero": si allí te apañas con la tarjeta o hay que llevar billetes, y lo
// que conviene saber de algunos sitios. "efectivo" no vale de palabra: ya la uso
// al apuntar un gasto desde la barra.
const PAGO_ALLI = {
  tarjeta: ["USD", "GBP", "CHF", "CAD", "AUD", "NZD", "SEK", "NOK", "DKK", "ISK", "PLN", "CZK", "HUF", "RON",
    "KRW", "SGD", "HKD", "ILS", "AED", "QAR", "SAR", "BRL", "CLP", "UYU", "CRC", "TRY", "ZAR", "GEL"],
  mixto: ["EUR", "JPY", "CNY", "MXN", "MYR", "THB", "IDR", "PHP", "INR", "VND", "TWD", "ARS", "PEN", "COP",
    "DOP", "RSD", "JOD", "KES", "LKR", "KHR", "GTQ", "PYG"],
  efectivo: ["MAD", "TND", "EGP", "NPR", "BOB"],
};
const CAJERO_NOTA = new Set(["EUR", "JPY", "CNY", "THB", "VND", "KHR", "KES", "MXN", "SEK", "NOK", "DKK"]);

const HAY_CAJERO = /^\s*(?:cajeros?|atm|pagar)(?:\s+([a-z]{3}))?\s*$/i;

function pagoAlli(code) {
  return Object.keys(PAGO_ALLI).find((k) => PAGO_ALLI[k].includes(code)) ?? null;
}

function leerCajero(texto) {
  const m = String(texto ?? "").match(HAY_CAJERO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !pagoAlli(code) ? null : { code };
}

function textoCajero(code) {
  const pago = pagoAlli(code);
  if (!pago) return "";
  const icono = { tarjeta: "💳", mixto: "💳💵", efectivo: "💵" }[pago];
  const partes = [tr(`cajero.${pago}`)];
  if (CAJERO_NOTA.has(code)) partes.push(tr(`cajero.nota.${code}`));
  return `${banderaDivisa(code)} ${icono} ${partes.join(" · ")}`;
}

// "cd visado": con pasaporte español, si hace falta y cuántos días te dejan.
// Es de noviembre de 2026 y esto cambia, por eso siempre manda a Exteriores.
// [tipo, días, nombre del permiso que se pide antes por internet]
const VISADOS = {
  EUR: ["dni"], CHF: ["dni"], NOK: ["dni"], ISK: ["dni"], SEK: ["dni"], DKK: ["dni"], PLN: ["dni"],
  CZK: ["dni"], HUF: ["dni"], RON: ["dni"],
  USD: ["permiso", 90, "ESTA"], CAD: ["permiso", 180, "eTA"], GBP: ["permiso", 180, "ETA"],
  AUD: ["permiso", 90, "eVisitor"], NZD: ["permiso", 90, "NZeTA"], ILS: ["permiso", 90, "ETA-IL"],
  KES: ["permiso", 90, "eTA"], LKR: ["permiso", 30, "ETA"],
  JPY: ["libre", 90], CNY: ["libre", 30], MXN: ["libre", 180], BRL: ["libre", 90], TRY: ["libre", 90],
  HKD: ["libre", 90], KRW: ["libre", 90], MYR: ["libre", 90], PHP: ["libre", 30], SGD: ["libre", 90],
  THB: ["libre", 60], ZAR: ["libre", 90], VND: ["libre", 45], ARS: ["libre", 90], MAD: ["libre", 90],
  PEN: ["libre", 90], COP: ["libre", 90], CLP: ["libre", 90], AED: ["libre", 90], TWD: ["libre", 90],
  UYU: ["libre", 90], CRC: ["libre", 180], DOP: ["libre", 30], TND: ["libre", 90], QAR: ["libre", 90],
  GEL: ["libre", 365], RSD: ["libre", 90], BOB: ["libre", 90], GTQ: ["libre", 90], PYG: ["libre", 90],
  IDR: ["llegada", 30], EGP: ["llegada", 30], KHR: ["llegada", 30], JOD: ["llegada", 30], SAR: ["llegada", 90],
  NPR: ["llegada", 90], INR: ["evisa", 30],
};

const HAY_VISADO = /^\s*(?:visados?|visas?)(?:\s+([a-z]{3}))?\s*$/i;

function leerVisado(texto) {
  const m = String(texto ?? "").match(HAY_VISADO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !VISADOS[code] ? null : { code };
}

function textoVisado(code) {
  const visado = VISADOS[code];
  if (!visado) return "";
  const [tipo, dias, permiso] = visado;
  const partes = [tr(`visado.${tipo}`, { dias, permiso })];
  // Dentro de Schengen y la UE no hay nada que comprobar.
  if (tipo !== "dni") partes.push(tr("visado.comprueba"));
  return `${banderaDivisa(code)} 🛂 ${partes.join(" · ")}`;
}

// "cd roaming": si allí vale el roaming de la UE. Reino Unido y Suiza los pongo
// aparte porque muchas compañías los meten en la tarifa, pero no todas.
const ROAMING = {
  ue: ["EUR", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ISK", "RON"],
  cerca: ["GBP", "CHF"],
};

const HAY_ROAMING = /^\s*(?:roaming|esim|e-sim)(?:\s+([a-z]{3}))?\s*$/i;

function leerRoaming(texto) {
  const m = String(texto ?? "").match(HAY_ROAMING);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoRoaming(code) {
  if (!isValidCode(code)) return "";
  const tipo = Object.keys(ROAMING).find((k) => ROAMING[k].includes(code)) ?? "fuera";
  const partes = [tr(`roaming.${tipo}`)];
  // Con el euro se cuela Andorra, que no está en la UE y te cobran.
  if (code === "EUR") partes.push(tr("roaming.andorra"));
  return `${banderaDivisa(code)} ${tipo === "ue" ? "📶" : "📵"} ${partes.join(" · ")}`;
}

// "cd aduana": lo que puedes traer al volver a casa sin pagar nada. Son las
// franquicias de la UE para quien viene de fuera; por tierra las compras bajan
// a 300 €. Dentro de la UE lo tuyo pasa sin límite.
const ADUANA = { compras: 430, tierra: 300, cigarrillos: 200, licor: 1, suave: 2, vino: 4, cerveza: 16, efectivo: 10000 };
const DE_LA_UE = new Set(["EUR", "DKK", "SEK", "CZK", "HUF", "PLN", "RON", "BGN"]);

const HAY_ADUANA = /^\s*(?:aduanas?|customs|duty[\s-]?free)(?:\s+(\d+(?:[.,]\d+)*))?(?:\s+([a-z]{3}))?\s*$/i;

function leerAduana(texto) {
  const m = String(texto ?? "").match(HAY_ADUANA);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const compras = m[1] ? leerNumero(m[1]) : null;
  if (m[1] && !(compras > 0)) return null;
  return { code, compras };
}

// tasa: lo que vale 1 de allí en euros. Sin ella no sé si te pasas: lo de siempre.
function textoAduana(code, compras = null, tasa = null) {
  if (!isValidCode(code)) return "";
  const bandera = banderaDivisa(code);
  if (DE_LA_UE.has(code)) {
    const partes = [tr("aduana.ue")];
    // Con el euro se cuela Andorra, que no es UE y tiene sus límites.
    if (code === "EUR") partes.push(tr("aduana.andorra"));
    return `${bandera} 🛃 ${partes.join(" · ")}`;
  }
  const enteros = numeros({ maximumFractionDigits: 0 });
  const conTasa = Number.isFinite(tasa) && tasa > 0;
  if (compras > 0 && conTasa) {
    const euros = compras * tasa;
    const cuanto = `${enteros.format(compras)} ${code} ≈ ${enteros.format(euros)} EUR`;
    if (euros <= ADUANA.compras) return `${bandera} 🛃 ✅ ${tr("aduana.entra", { cuanto, libre: enteros.format(ADUANA.compras) })}`;
    return `${bandera} 🛃 ⚠️ ${tr("aduana.pasa", { cuanto, pasa: enteros.format(Math.ceil(euros - ADUANA.compras)), libre: enteros.format(ADUANA.compras) })}`;
  }
  const alli = conTasa ? ` (≈ ${enteros.format(Math.round(ADUANA.compras / tasa))} ${code})` : "";
  return `${bandera} 🛃 ${tr("aduana.fuera", {
    ...ADUANA, compras: enteros.format(ADUANA.compras), alli, efectivo: enteros.format(ADUANA.efectivo),
  })}`;
}

// "cd sanitaria": si vale la Tarjeta Sanitaria Europea. Sirve en la UE, el EEE,
// Suiza y Reino Unido; en el resto no queda otra que el seguro de viaje.
const CON_TSE = new Set(["EUR", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ISK", "RON", "CHF", "GBP"]);

const HAY_SANITARIA = /^\s*(?:sanitaria|sanidad|tse|ehic|seguro|m[eé]dico|health)(?:\s+([a-z]{3}))?\s*$/i;

function leerSanitaria(texto) {
  const m = String(texto ?? "").match(HAY_SANITARIA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoSanitaria(code) {
  if (!isValidCode(code)) return "";
  const partes = [tr(CON_TSE.has(code) ? "sanitaria.tse" : "sanitaria.seguro")];
  if (code === "EUR") partes.push(tr("sanitaria.andorra"));
  // Allí una urgencia sin seguro te puede costar miles.
  if (code === "USD") partes.push(tr("sanitaria.caro"));
  return `${banderaDivisa(code)} 🏥 ${partes.join(" · ")}`;
}

// "cd vacunas": lo que se suele recomendar para ir, por encima. No sustituye
// a la consulta: por eso acaba siempre mandándote a Vacunación Internacional.
// "amarilla": la fiebre amarilla, recomendada en algunas zonas. "malaria":
// riesgo en algunas zonas. "tifoidea" va con la hepatitis A, y "hepatitis" sola.
// La divisa que no esté: con las de siempre al día basta.
const VACUNAS = {
  BRL: ["amarilla", "malaria", "tifoidea"], COP: ["amarilla", "malaria", "tifoidea"], PEN: ["amarilla", "malaria", "tifoidea"],
  BOB: ["amarilla", "malaria", "tifoidea"], KES: ["amarilla", "malaria", "tifoidea"], ARS: ["amarilla", "hepatitis"],
  PYG: ["amarilla", "hepatitis"], INR: ["malaria", "tifoidea"], IDR: ["malaria", "tifoidea"], PHP: ["malaria", "tifoidea"],
  THB: ["malaria", "tifoidea"], VND: ["malaria", "tifoidea"], KHR: ["malaria", "tifoidea"], MYR: ["malaria", "hepatitis"],
  NPR: ["malaria", "tifoidea"], GTQ: ["malaria", "tifoidea"], DOP: ["malaria", "hepatitis"], ZAR: ["malaria", "hepatitis"],
  LKR: ["tifoidea"], EGP: ["tifoidea"], MAD: ["tifoidea"], TND: ["hepatitis"], MXN: ["tifoidea"], CNY: ["hepatitis"],
  CRC: ["hepatitis"], TRY: ["hepatitis"], JOD: ["hepatitis"], GEL: ["hepatitis"], CLP: ["hepatitis"], UYU: ["hepatitis"],
  SAR: ["hepatitis", "meningitis"],
};

const HAY_VACUNAS = /^\s*(?:vacunas?|vacunarse|vaccines?|vaccinations?|jabs?|shots?)(?:\s+([a-z]{3}))?\s*$/i;

function leerVacunas(texto) {
  const m = String(texto ?? "").match(HAY_VACUNAS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoVacunas(code) {
  if (!isValidCode(code)) return "";
  const lista = VACUNAS[code];
  const partes = lista ? lista.map((v) => tr(`vacunas.${v}`)) : [tr("vacunas.nada")];
  if (lista) partes.push(tr("vacunas.cita"));
  return `${banderaDivisa(code)} 💉 ${partes.join(" · ")}`;
}

// "cd mordedura": por la rabia, que con síntomas ya no tiene cura. Los países son los
// que los CDC tenían en abril de 2026 como de riesgo por los perros.
const RABIA_PERROS = [
  "TRY", "MAD", "EGP", "TND", "ZAR", "KES", "JOD", "ILS", "INR", "NPR", "LKR", "THB", "VND", "KHR", "IDR", "MYR", "PHP",
  "CNY", "GEL", "BRL", "COP", "PEN", "BOB", "DOP", "GTQ", "AED", "QAR",
];
const HAY_MORDEDURA = /^\s*(?:mordedura|mordisco|ara[ñn]azo|rabia|me\s+ha\s+(?:mordido|ara[ñn]ado)(?:\s+un\s+(?:perro|gato|mono|murci[eé]lago))?|(?:(?:dog|cat|monkey|bat|animal)\s+)?(?:bite|scratch)|rabies)(?:\s+(?:de\s+)?(?:perro|gato|mono|murci[eé]lago))?(?:\s+([a-z]{3}))?(?:\s+\d)?\s*$/i;

function leerMordedura(texto) {
  const m = String(texto ?? "").normalize("NFC").match(HAY_MORDEDURA);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosMordedura(code) {
  return [
    `🧼 ${tr("mordedura.lavar")}`,
    `🏥 ${tr("mordedura.medico")}`,
    `${banderaDivisa(code)} 🐕 ${tr(RABIA_PERROS.includes(code) ? "mordedura.riesgo" : "mordedura.sinRiesgo")}`,
    `💉 ${tr("mordedura.vacuna")}`,
    `🦇 ${tr("mordedura.tambien")}`,
  ];
}

// "cd fiebre 101": el termómetro de allí y si es para ir al médico. Los cortes son
// los del sistema de salud británico; el de 40, el del irlandés.
const FIEBRE_C = 38;
const FIEBRE_ALTA_C = 40;
const HAY_FIEBRE = /^\s*(?:(?:tengo\s+)?fiebre|fever|calentura|temperature|temperatura)(?:\s+(?:de\s+|of\s+)?(\d{2,3}(?:[.,]\d{1,2})?)\s*[°º]?\s*(c|f)?)?(?:\s+\d)?\s*$/i;

function leerFiebre(texto) {
  const m = String(texto ?? "").match(HAY_FIEBRE);
  if (!m) return null;
  if (!m[1]) return { c: null, de: null, valor: null };
  const valor = Number(m[1].replace(",", "."));
  // Nadie tiene 60 °C: sin letra, de ahí para arriba son Fahrenheit.
  const de = m[2]?.toLowerCase() ?? (valor > 60 ? "f" : "c");
  // Con un decimal, que es lo que da el termómetro: 100,4 °F son 38 justos.
  const c = Math.round((de === "f" ? ((valor - 32) * 5) / 9 : valor) * 10) / 10;
  return c < 34 || c > 43 ? null : { c, de, valor };
}

function pasosFiebre({ c, de, valor }, code) {
  const ambulancia = EMERGENCIAS[code]?.find(([, para]) => /^(?:todo|ambulancia)/.test(para))?.[0];
  const n = (v, u) => `${numeros({ maximumFractionDigits: 1 }).format(v)} °${u}`;
  const medida = c === null ? null : de === "f" ? `${n(valor, "F")} = ${n(c, "C")}` : `${n(valor, "C")} = ${n((valor * 9) / 5 + 32, "F")}`;
  const como = c === null ? "regla" : c < FIEBRE_C ? "no" : c < FIEBRE_ALTA_C ? "si" : "alta";
  const primero = `${{ regla: "🌡️", no: "🟢", si: "🟠", alta: "🔴" }[como]} ${medida ? `${medida}: ` : ""}${tr(`fiebre.${como}`)}`;
  return [
    primero,
    `👶 ${tr("fiebre.bebe")}`,
    `📅 ${tr("fiebre.medico")}`,
    `🚑 ${tr("fiebre.urgencias")}${ambulancia ? ` · ${banderaDivisa(code)} ${ambulancia}` : ""}`,
    `🦟 ${tr("fiebre.malaria")}`,
  ];
}

// "cd mosquitos": si hay dengue y dónde hay malaria. Es lo que ponían los CDC y la
// OMS en diciembre de 2026; donde no lo he podido contrastar, lo digo y ya está.
const DENGUE = {
  habitual: ["THB", "VND", "IDR", "MYR", "PHP", "SGD", "INR", "LKR", "NPR", "BRL", "MXN", "COP", "PEN", "CRC", "DOP", "EGP", "KES", "TWD"],
  zonas: ["ARS", "CNY", "AUD", "USD", "CLP"],
  suelto: ["EUR", "JPY", "HKD"],
  no: ["MAD", "ZAR", "KRW", "ILS"],
};
const MALARIA_DONDE = ["THB", "VND", "IDR", "MYR", "PHP", "INR", "NPR", "BRL", "MXN", "COP", "PEN", "CRC", "DOP", "KES", "ZAR", "KRW"];
const HAY_MOSQUITOS = /^\s*(?:mosquitos?|mosquitoes|repelentes?|repellents?|dengue|malaria|paludismo)(?:\s+([a-z]{3})|\s+[2-5])?\s*$/i;

function leerMosquitos(texto) {
  const m = String(texto ?? "").match(HAY_MOSQUITOS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function pasosMosquitos(code) {
  if (!isValidCode(code)) return [];
  const dengue = Object.keys(DENGUE).find((k) => DENGUE[k].includes(code));
  const partes = [tr(dengue ? `mosquitos.dengue.${dengue}` : "mosquitos.sinDatos")];
  if (MALARIA_DONDE.includes(code)) partes.push(tr(`mosquitos.malaria.${code}`));
  else if (VACUNAS[code]?.includes("malaria")) partes.push(tr("vacunas.malaria"));
  return [
    `${banderaDivisa(code)} 🦟 ${partes.join(" · ")}`,
    `🧴 ${tr("mosquitos.repelente")}`,
    `🕐 ${tr("mosquitos.cuando")}`,
    `🤰 ${tr("mosquitos.embarazo")}`,
    `🌡️ ${tr("mosquitos.fiebre")}`,
  ];
}

// "cd taxi": las apps que funcionan allí. Es de noviembre de 2026; estas cambian
// mucho de un año a otro (Uber se fue de Hungría y Dinamarca, por ejemplo).
const APPS_TAXI = {
  EUR: ["Uber", "Bolt", "FreeNow"], USD: ["Uber", "Lyft"], GBP: ["Uber", "Bolt", "FreeNow"],
  JPY: ["GO", "Uber"], CHF: ["Uber"], CAD: ["Uber", "Lyft"], AUD: ["Uber", "DiDi"],
  CNY: ["DiDi"], MXN: ["Uber", "DiDi"], BRL: ["Uber", "99"], SEK: ["Uber", "Bolt"], NOK: ["Uber", "Bolt"],
  DKK: ["Dantaxi", "Viggo"], PLN: ["Uber", "Bolt", "FreeNow"], TRY: ["BiTaksi", "Uber"],
  CZK: ["Uber", "Bolt", "Liftago"], HKD: ["Uber", "HKTaxi"], HUF: ["Bolt", "Főtaxi"],
  IDR: ["Grab", "Gojek"], ILS: ["Gett"], INR: ["Uber", "Ola"], ISK: ["Hreyfill"], KRW: ["Kakao T", "Uber"],
  MYR: ["Grab"], NZD: ["Uber"], PHP: ["Grab"], RON: ["Uber", "Bolt"], SGD: ["Grab", "Gojek"],
  THB: ["Grab", "Bolt"], ZAR: ["Uber", "Bolt"], VND: ["Grab", "Xanh SM"], ARS: ["Uber", "Cabify", "DiDi"],
  MAD: ["inDrive", "Heetch"], PEN: ["Uber", "Cabify", "DiDi"], COP: ["Uber", "DiDi", "Cabify"],
  CLP: ["Uber", "Cabify", "DiDi"], EGP: ["Uber", "Careem"], AED: ["Careem", "Uber"], TWD: ["Uber", "55688"],
  UYU: ["Uber", "Cabify"], CRC: ["Uber", "DiDi"], DOP: ["Uber"], TND: ["Bolt"], KES: ["Uber", "Bolt"],
  LKR: ["PickMe", "Uber"], NPR: ["Pathao", "inDrive"], KHR: ["Grab", "PassApp"], JOD: ["Careem", "Uber"],
  QAR: ["Uber", "Karwa"], SAR: ["Uber", "Careem"], GEL: ["Bolt"], RSD: ["CarGo"], BOB: ["inDrive", "Yango"],
  GTQ: ["Uber", "inDrive"], PYG: ["Bolt", "Uber"],
};

const HAY_TAXI = /^\s*(?:taxis?|cab|rides?)(?:\s+([a-z]{3}))?\s*$/i;

function leerTaxi(texto) {
  const m = String(texto ?? "").match(HAY_TAXI);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !APPS_TAXI[code] ? null : { code };
}

function textoTaxi(code) {
  const apps = APPS_TAXI[code];
  if (!apps) return "";
  return `${banderaDivisa(code)} 🚕 ${tr("taxi.apps", { apps: apps.join(", ") })}`;
}

// "cd regatear": si allí se regatea y, con un precio, por cuánto empezar y dónde
// suele quedar. Donde se regatea mucho piden el doble o más; en los mercados de
// Tailandia o México, algo menos.
const REGATEO = {
  mucho: { codes: ["MAD", "EGP", "TND", "INR", "NPR", "KHR", "VND", "JOD", "LKR"], empieza: [0.4, 0.5], queda: [0.6, 0.7] },
  mercados: { codes: ["THB", "IDR", "PHP", "MYR", "CNY", "TRY", "MXN", "PEN", "BOB", "GTQ", "KES", "DOP", "COP", "AED", "QAR", "HKD"], empieza: [0.6, 0.7], queda: [0.75, 0.85] },
};

const HAY_REGATEAR = /^\s*(?:regatear|regateo|regatea|haggle|bargain)(?:\s+(\d+(?:[.,]\d+)*))?(?:\s+([a-z]{3}))?\s*$/i;

function leerRegatear(texto) {
  const m = String(texto ?? "").match(HAY_REGATEAR);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const precio = m[1] ? leerNumero(m[1]) : null;
  if (m[1] && !(precio > 0)) return null;
  return { code, precio };
}

function textoRegatear(code, precio = null) {
  if (!isValidCode(code)) return "";
  const tipo = Object.keys(REGATEO).find((k) => REGATEO[k].codes.includes(code)) ?? "no";
  const partes = [tr(`regatear.${tipo}`)];
  if (precio && tipo !== "no") {
    // En un puesto nadie regatea céntimos: por encima de 20 lo dejo en redondo.
    const cifra = numeros({ maximumFractionDigits: precio >= 20 ? 0 : 2 });
    const tramo = ([a, b]) => `${cifra.format(precio * a)}-${cifra.format(precio * b)}`;
    const { empieza, queda } = REGATEO[tipo];
    partes.push(tr("regatear.precio", { precio: `${cifra.format(precio)} ${code}`, empieza: tramo(empieza), queda: tramo(queda) }));
  }
  return `${banderaDivisa(code)} 🤝 ${partes.join(" · ")}`;
}

// "cd festivos": los de allí en los próximos 30 días, que es cuando te encuentras
// los bancos y las tiendas cerrados. Solo los nacionales y los que cierra casi todo.
// Las fechas: "12-25" fija, "P-2" días desde Pascua, "O+1" desde la ortodoxa,
// "11/4/4" el cuarto jueves de noviembre (-1, el último) y "L:fitr" las de la tabla.
const FESTIVOS = {
  EUR: [["01-01", "anio"], ["05-01", "trabajo"], ["08-15", "asuncion"], ["11-01", "todos"], ["12-25", "navidad"]],
  USD: [["01-01", "anio"], ["01/1/3", "festivo"], ["05/1/-1", "festivo"], ["07-04", "independencia"], ["09/1/1", "trabajo"], ["11/4/4", "accionGracias"], ["12-25", "navidad"]],
  GBP: [["01-01", "anio"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05/1/1", "festivo"], ["05/1/-1", "festivo"], ["08/1/-1", "festivo"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  JPY: [["01-01", "anio"], ["01-02", "anio"], ["01-03", "anio"], ["01/1/2", "festivo"], ["02-11", "nacional"], ["02-23", "festivo"], ["03-20", "festivo"], ["04-29", "golden"], ["05-03", "golden"], ["05-04", "golden"], ["05-05", "golden"], ["07/1/3", "festivo"], ["08-11", "festivo"], ["09/1/3", "festivo"], ["09-23", "festivo"], ["10/1/2", "festivo"], ["11-03", "festivo"], ["11-23", "festivo"]],
  CHF: [["01-01", "anio"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["P+39", "ascension"], ["P+50", "pentecostes"], ["08-01", "nacional"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  CAD: [["01-01", "anio"], ["P-2", "viernes"], ["07-01", "nacional"], ["09/1/1", "trabajo"], ["10/1/2", "accionGracias"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  AUD: [["01-01", "anio"], ["01-26", "nacional"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["04-25", "festivo"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  CNY: [["01-01", "anio"], ["L:lunar", "lunar"], ["05-01", "trabajo"], ["10-01", "nacional"], ["10-02", "nacional"], ["10-03", "nacional"]],
  MXN: [["01-01", "anio"], ["02/1/1", "festivo"], ["03/1/3", "festivo"], ["P-3", "jueves"], ["P-2", "viernes"], ["05-01", "trabajo"], ["09-16", "independencia"], ["11-02", "muertos"], ["11/1/3", "festivo"], ["12-12", "festivo"], ["12-25", "navidad"]],
  BRL: [["01-01", "anio"], ["P-48", "carnaval"], ["P-47", "carnaval"], ["P-2", "viernes"], ["04-21", "festivo"], ["05-01", "trabajo"], ["P+60", "corpus"], ["09-07", "independencia"], ["10-12", "festivo"], ["11-02", "muertos"], ["11-15", "festivo"], ["11-20", "festivo"], ["12-25", "navidad"]],
  SEK: [["01-01", "anio"], ["01-06", "reyes"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["P+39", "ascension"], ["06-06", "nacional"], ["12-24", "nochebuena"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  NOK: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["05-17", "nacional"], ["P+39", "ascension"], ["P+50", "pentecostes"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  DKK: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["P+39", "ascension"], ["P+50", "pentecostes"], ["06-05", "nacional"], ["12-24", "nochebuena"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  PLN: [["01-01", "anio"], ["01-06", "reyes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["05-03", "nacional"], ["P+60", "corpus"], ["08-15", "asuncion"], ["11-01", "todos"], ["11-11", "independencia"], ["12-24", "nochebuena"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  TRY: [["01-01", "anio"], ["04-23", "festivo"], ["05-01", "trabajo"], ["05-19", "festivo"], ["L:fitr", "fitr"], ["L:adha", "adha"], ["07-15", "festivo"], ["08-30", "festivo"], ["10-29", "nacional"]],
  CZK: [["01-01", "anio"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["05-08", "festivo"], ["07-05", "festivo"], ["07-06", "festivo"], ["09-28", "festivo"], ["10-28", "independencia"], ["11-17", "festivo"], ["12-24", "nochebuena"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  HKD: [["01-01", "anio"], ["L:lunar", "lunar"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["07-01", "festivo"], ["10-01", "nacional"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  HUF: [["01-01", "anio"], ["03-15", "nacional"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["05-01", "trabajo"], ["P+50", "pentecostes"], ["08-20", "nacional"], ["10-23", "nacional"], ["11-01", "todos"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  IDR: [["01-01", "anio"], ["L:lunar", "lunar"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["L:adha", "adha"], ["06-01", "festivo"], ["08-17", "independencia"], ["12-25", "navidad"]],
  ILS: [["L:pesaj", "pesaj"], ["L:roshHashana", "roshHashana"], ["L:yomKipur", "yomKipur"]],
  INR: [["01-26", "nacional"], ["L:holi", "holi"], ["08-15", "independencia"], ["10-02", "festivo"], ["L:diwali", "diwali"]],
  ISK: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["P+39", "ascension"], ["P+50", "pentecostes"], ["06-17", "nacional"], ["08/1/1", "festivo"], ["12-24", "nochebuena"], ["12-25", "navidad"], ["12-26", "sanEsteban"], ["12-31", "finDeAnio"]],
  KRW: [["01-01", "anio"], ["L:lunar", "lunar"], ["03-01", "festivo"], ["05-05", "festivo"], ["06-06", "festivo"], ["08-15", "independencia"], ["L:chuseok", "chuseok"], ["10-03", "nacional"], ["10-09", "festivo"], ["12-25", "navidad"]],
  MYR: [["L:lunar", "lunar"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["L:adha", "adha"], ["08-31", "nacional"], ["09-16", "festivo"], ["L:diwali", "diwali"], ["12-25", "navidad"]],
  NZD: [["01-01", "anio"], ["01-02", "anio"], ["02-06", "nacional"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["04-25", "festivo"], ["06/1/1", "festivo"], ["10/1/4", "trabajo"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  PHP: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["L:fitr", "fitr"], ["04-09", "festivo"], ["05-01", "trabajo"], ["06-12", "independencia"], ["08/1/-1", "festivo"], ["11-01", "todos"], ["11-30", "festivo"], ["12-25", "navidad"], ["12-30", "festivo"]],
  RON: [["01-01", "anio"], ["01-02", "anio"], ["01-24", "festivo"], ["O-2", "viernes"], ["O+0", "pascua"], ["O+1", "lunesPascua"], ["05-01", "trabajo"], ["06-01", "festivo"], ["O+50", "pentecostes"], ["08-15", "asuncion"], ["11-30", "festivo"], ["12-01", "nacional"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  SGD: [["01-01", "anio"], ["L:lunar", "lunar"], ["P-2", "viernes"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["L:adha", "adha"], ["08-09", "nacional"], ["L:diwali", "diwali"], ["12-25", "navidad"]],
  THB: [["01-01", "anio"], ["04-06", "festivo"], ["04-13", "songkran"], ["04-14", "songkran"], ["04-15", "songkran"], ["05-01", "trabajo"], ["07-28", "festivo"], ["08-12", "festivo"], ["10-13", "festivo"], ["10-23", "festivo"], ["12-05", "nacional"], ["12-10", "festivo"], ["12-31", "finDeAnio"]],
  ZAR: [["01-01", "anio"], ["03-21", "festivo"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["04-27", "nacional"], ["05-01", "trabajo"], ["06-16", "festivo"], ["08-09", "festivo"], ["09-24", "festivo"], ["12-16", "festivo"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  VND: [["01-01", "anio"], ["L:lunar", "lunar"], ["04-30", "festivo"], ["05-01", "trabajo"], ["09-02", "nacional"]],
  ARS: [["01-01", "anio"], ["P-48", "carnaval"], ["P-47", "carnaval"], ["03-24", "festivo"], ["04-02", "festivo"], ["P-2", "viernes"], ["05-01", "trabajo"], ["05-25", "nacional"], ["06-20", "festivo"], ["07-09", "independencia"], ["12-08", "inmaculada"], ["12-25", "navidad"]],
  MAD: [["01-01", "anio"], ["01-11", "festivo"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["L:adha", "adha"], ["07-30", "nacional"], ["08-14", "festivo"], ["08-20", "festivo"], ["08-21", "festivo"], ["11-06", "festivo"], ["11-18", "independencia"]],
  PEN: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["05-01", "trabajo"], ["06-29", "festivo"], ["07-28", "independencia"], ["07-29", "independencia"], ["08-30", "festivo"], ["10-08", "festivo"], ["11-01", "todos"], ["12-08", "inmaculada"], ["12-25", "navidad"]],
  COP: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["05-01", "trabajo"], ["07-20", "independencia"], ["08-07", "festivo"], ["12-08", "inmaculada"], ["12-25", "navidad"]],
  CLP: [["01-01", "anio"], ["P-2", "viernes"], ["P-1", "sabadoSanto"], ["05-01", "trabajo"], ["05-21", "festivo"], ["08-15", "asuncion"], ["09-18", "independencia"], ["09-19", "festivo"], ["11-01", "todos"], ["12-08", "inmaculada"], ["12-25", "navidad"]],
  EGP: [["01-07", "navidadOrtodoxa"], ["01-25", "festivo"], ["L:fitr", "fitr"], ["04-25", "festivo"], ["05-01", "trabajo"], ["L:adha", "adha"], ["06-30", "festivo"], ["07-23", "nacional"], ["10-06", "festivo"]],
  AED: [["01-01", "anio"], ["L:fitr", "fitr"], ["L:adha", "adha"], ["12-02", "nacional"], ["12-03", "nacional"]],
  TWD: [["01-01", "anio"], ["L:lunar", "lunar"], ["02-28", "festivo"], ["04-04", "festivo"], ["10-10", "nacional"]],
  UYU: [["01-01", "anio"], ["01-06", "reyes"], ["P-48", "carnaval"], ["P-47", "carnaval"], ["P-3", "jueves"], ["P-2", "viernes"], ["05-01", "trabajo"], ["07-18", "festivo"], ["08-25", "independencia"], ["12-25", "navidad"]],
  CRC: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["04-11", "festivo"], ["05-01", "trabajo"], ["07-25", "festivo"], ["08-15", "festivo"], ["09-15", "independencia"], ["12-25", "navidad"]],
  DOP: [["01-01", "anio"], ["01-06", "reyes"], ["01-21", "festivo"], ["02-27", "independencia"], ["P-2", "viernes"], ["05-01", "trabajo"], ["P+60", "corpus"], ["08-16", "festivo"], ["09-24", "festivo"], ["11-06", "festivo"], ["12-25", "navidad"]],
  TND: [["01-01", "anio"], ["03-20", "independencia"], ["L:fitr", "fitr"], ["04-09", "festivo"], ["05-01", "trabajo"], ["L:adha", "adha"], ["07-25", "festivo"], ["08-13", "festivo"], ["10-15", "festivo"], ["12-17", "festivo"]],
  KES: [["01-01", "anio"], ["P-2", "viernes"], ["P+1", "lunesPascua"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["06-01", "festivo"], ["10-10", "festivo"], ["10-20", "festivo"], ["12-12", "independencia"], ["12-25", "navidad"], ["12-26", "sanEsteban"]],
  LKR: [["02-04", "independencia"], ["04-13", "anioCingales"], ["04-14", "anioCingales"], ["05-01", "trabajo"], ["12-25", "navidad"]],
  NPR: [["L:diwali", "diwali"], ["09-19", "nacional"]],
  KHR: [["01-01", "anio"], ["01-07", "festivo"], ["04-14", "anioJemer"], ["04-15", "anioJemer"], ["04-16", "anioJemer"], ["05-01", "trabajo"], ["05-14", "festivo"], ["06-18", "festivo"], ["09-24", "festivo"], ["10-15", "festivo"], ["10-29", "festivo"], ["11-09", "independencia"]],
  JOD: [["01-01", "anio"], ["L:fitr", "fitr"], ["05-01", "trabajo"], ["05-25", "independencia"], ["L:adha", "adha"], ["12-25", "navidad"]],
  QAR: [["02/2/2", "festivo"], ["L:fitr", "fitr"], ["L:adha", "adha"], ["12-18", "nacional"]],
  SAR: [["02-22", "festivo"], ["L:fitr", "fitr"], ["L:adha", "adha"], ["09-23", "nacional"]],
  GEL: [["01-01", "anio"], ["01-02", "anio"], ["01-07", "navidadOrtodoxa"], ["01-19", "festivo"], ["03-03", "festivo"], ["03-08", "festivo"], ["04-09", "festivo"], ["O-2", "viernes"], ["O+0", "pascua"], ["O+1", "lunesPascua"], ["05-09", "festivo"], ["05-12", "festivo"], ["05-26", "independencia"], ["08-28", "festivo"], ["10-14", "festivo"], ["11-23", "festivo"]],
  RSD: [["01-01", "anio"], ["01-02", "anio"], ["01-07", "navidadOrtodoxa"], ["02-15", "nacional"], ["02-16", "nacional"], ["O-2", "viernes"], ["O+0", "pascua"], ["O+1", "lunesPascua"], ["05-01", "trabajo"], ["05-02", "trabajo"], ["11-11", "festivo"]],
  BOB: [["01-01", "anio"], ["01-22", "nacional"], ["P-48", "carnaval"], ["P-47", "carnaval"], ["P-2", "viernes"], ["05-01", "trabajo"], ["P+60", "corpus"], ["06-21", "festivo"], ["08-06", "independencia"], ["11-02", "muertos"], ["12-25", "navidad"]],
  GTQ: [["01-01", "anio"], ["P-3", "jueves"], ["P-2", "viernes"], ["P-1", "sabadoSanto"], ["05-01", "trabajo"], ["06-30", "festivo"], ["09-15", "independencia"], ["10-20", "festivo"], ["11-01", "todos"], ["12-25", "navidad"]],
  PYG: [["01-01", "anio"], ["03-01", "festivo"], ["P-3", "jueves"], ["P-2", "viernes"], ["05-01", "trabajo"], ["05-14", "independencia"], ["05-15", "independencia"], ["06-12", "festivo"], ["08-15", "festivo"], ["09-29", "festivo"], ["12-08", "inmaculada"], ["12-25", "navidad"]],
};

// Las que van con la luna no hay forma sencilla de calcularlas. Las del Ramadán y
// el Cordero dependen de cuándo se vea la luna y pueden moverse un día.
// Cuando se acabe la tabla, esas dejan de salir y el resto sigue igual.
const FESTIVOS_LUNA = {
  lunar: ["2026-02-17", "2027-02-06", "2028-01-26"],
  fitr: ["2026-03-20", "2027-03-09", "2028-02-26"],
  adha: ["2026-05-27", "2027-05-16", "2028-05-05"],
  diwali: ["2026-11-08", "2027-10-29", "2028-10-17"],
  holi: ["2026-03-04", "2027-03-22", "2028-03-11"],
  chuseok: ["2026-09-25", "2027-09-15", "2028-10-03"],
  pesaj: ["2026-04-02", "2027-04-22", "2028-04-11"],
  roshHashana: ["2026-09-12", "2027-10-02", "2028-09-21"],
  yomKipur: ["2026-09-21", "2027-10-11", "2028-09-30"],
};

// Lo que no cabe en una fecha: el sabbat en Israel, la luna llena en Sri Lanka.
const FESTIVOS_NOTA = new Set(["EUR", "ILS", "LKR"]);
const FESTIVOS_DIAS = 30;
const FESTIVOS_MAX = 4;

// La ortodoxa, con el calendario juliano y pasada al nuestro (13 días hasta 2099).
function pascuaOrtodoxa(ano) {
  const a = ano % 4, b = ano % 7, c = ano % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const mes = Math.floor((d + e + 114) / 31);
  const dia = ((d + e + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia + 13);
}

function fechaFestivo(regla, ano) {
  if (regla.startsWith("L:")) {
    const fecha = FESTIVOS_LUNA[regla.slice(2)]?.find((f) => f.startsWith(`${ano}-`));
    return fecha ? new Date(ano, Number(fecha.slice(5, 7)) - 1, Number(fecha.slice(8))) : null;
  }
  if (/^[PO][+-]\d+$/.test(regla)) {
    const base = regla[0] === "P" ? domingoDePascua(ano) : pascuaOrtodoxa(ano);
    return new Date(base.getFullYear(), base.getMonth(), base.getDate() + Number(regla.slice(1)));
  }
  const semana = regla.match(/^(\d\d)\/(\d)\/(-?\d)$/);
  if (semana) {
    const [, mes, dia, n] = semana.map(Number);
    if (n < 0) {
      const ultimo = new Date(ano, mes, 0);
      return new Date(ano, mes - 1, ultimo.getDate() - ((ultimo.getDay() - dia + 7) % 7));
    }
    const primero = new Date(ano, mes - 1, 1);
    return new Date(ano, mes - 1, 1 + ((dia - primero.getDay() + 7) % 7) + (n - 1) * 7);
  }
  const [mes, dia] = regla.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

// Los que caen entre hoy y dentro de 30 días, ordenados. Miro también el año
// que viene, que en diciembre la ventana se pasa de enero.
function festivosProximos(code, hoy = new Date(), dias = FESTIVOS_DIAS) {
  const reglas = FESTIVOS[code];
  if (!reglas) return null;
  const desde = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const hasta = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + dias);
  const lista = [];
  for (const ano of [desde.getFullYear(), desde.getFullYear() + 1]) {
    for (const [regla, clave] of reglas) {
      const fecha = fechaFestivo(regla, ano);
      if (fecha && fecha >= desde && fecha <= hasta) lista.push({ fecha: isoLocal(fecha), clave });
    }
  }
  return lista.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

const HAY_FESTIVOS = /^\s*(?:festivos?|fiestas?|holidays?)(?:\s+([a-z]{3}))?\s*$/i;

function leerFestivos(texto) {
  const m = String(texto ?? "").match(HAY_FESTIVOS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !FESTIVOS[code] ? null : { code };
}

function textoFestivos(code, hoy = new Date()) {
  const lista = festivosProximos(code, hoy);
  if (!lista) return "";
  const formato = fechas({ weekday: "short", day: "numeric", month: "short" });
  const dia = ({ fecha, clave }) => {
    const [a, m, d] = fecha.split("-").map(Number);
    return `${formato.format(new Date(a, m - 1, d)).replace(/\./g, "").replace(",", "")} ${tr(`festivos.${clave}`)}`;
  };
  const partes = [lista.length
    ? tr("festivos.lista", { dias: FESTIVOS_DIAS, lista: lista.slice(0, FESTIVOS_MAX).map(dia).join(", ") })
    : tr("festivos.ninguno", { dias: FESTIVOS_DIAS })];
  if (lista.length > FESTIVOS_MAX) partes[0] += ` ${tr("festivos.mas", { n: lista.length - FESTIVOS_MAX })}`;
  if (FESTIVOS_NOTA.has(code)) partes.push(tr(`festivos.nota.${code}`));
  return `${banderaDivisa(code)} 📅 ${partes.join(" · ")}`;
}

// "cd horario": a qué hora se come y se cena allí y hasta cuándo abren las
// tiendas. [comida, cena, cierre de las tiendas, qué hacen el domingo]
const HORARIOS = {
  EUR: ["12-14", "19-21", "19", "cierra"], USD: ["11:30-13:30", "17:30-20", "21", "abre"], GBP: ["12-14", "18-21", "20", "corto"], JPY: ["11:30-13:30", "18-21", "20", "abre"],
  CHF: ["12-13:30", "18:30-20:30", "18:30", "cierra"], CAD: ["12-13", "17:30-20", "21", "abre"], AUD: ["12-14", "18-20:30", "17", "corto"], CNY: ["11:30-13", "17:30-20", "22", "abre"],
  MXN: ["14-16", "20-22", "21", "abre"], BRL: ["12-14", "20-22", "22", "abre"], SEK: ["11-13", "17-19", "19", "corto"], NOK: ["11-13", "17-19", "18", "cierra"],
  DKK: ["12-13", "18-20", "19", "corto"], PLN: ["13-15", "18-20", "21", "cierra"], TRY: ["12-14", "19-21", "22", "abre"], CZK: ["11:30-13:30", "18-20", "20", "abre"],
  HKD: ["12-14", "19-21", "22", "abre"], HUF: ["12-14", "18-20", "19", "corto"], IDR: ["12-13", "18-20", "22", "abre"], ILS: ["12-14", "19-22", "20", "abre"],
  INR: ["13-15", "20-22:30", "21", "abre"], ISK: ["12-13", "18-20", "18", "corto"], KRW: ["12-13", "18-20", "22", "abre"], MYR: ["12-14", "19-21", "22", "abre"],
  NZD: ["12-14", "18-20:30", "17:30", "corto"], PHP: ["12-13", "19-21", "21", "abre"], RON: ["13-15", "19-21", "20", "corto"], SGD: ["12-14", "18:30-20:30", "22", "abre"],
  THB: ["11:30-13:30", "18-20", "22", "abre"], ZAR: ["12-14", "18:30-20:30", "17", "corto"], VND: ["11-13", "18-20", "22", "abre"], ARS: ["13-15", "21-23", "20", "corto"],
  MAD: ["13-15", "20-22", "21", "abre"], PEN: ["13-15", "19-21", "21", "abre"], COP: ["12-14", "19-21", "20", "abre"], CLP: ["13-15", "20-22", "21", "abre"],
  EGP: ["14-17", "21-23", "23", "abre"], AED: ["13-15", "20-22", "22", "abre"], TWD: ["11:30-13:30", "17:30-19:30", "22", "abre"], UYU: ["13-15", "21-23", "20", "corto"],
  CRC: ["12-13", "18-20", "20", "abre"], DOP: ["12-14", "19-21", "21", "corto"], TND: ["12:30-14:30", "20-22", "20", "corto"], KES: ["13-14", "19-21", "19", "corto"],
  LKR: ["12-14", "19:30-21:30", "20", "abre"], NPR: ["10-11", "19-21", "20", "abre"], KHR: ["11-13", "18-20", "21", "abre"], JOD: ["14-16", "20-22", "22", "abre"],
  QAR: ["13-15", "20-22", "22", "abre"], SAR: ["13-15", "21-23", "23", "abre"], GEL: ["13-15", "20-22", "21", "abre"], RSD: ["13-15", "19-21", "21", "corto"],
  BOB: ["12-14", "19-21", "20", "corto"], GTQ: ["12-14", "19-21", "19", "corto"], PYG: ["12-14", "20-22", "20", "corto"],
};

// Lo que cambia el resto: el sabbat, el sábado de Nepal, los rezos en Arabia.
const HORARIO_NOTA = new Set(["EUR", "ILS", "NPR", "SAR"]);

const HAY_HORARIO = /^\s*(?:horarios?|cenar|comer|hours)(?:\s+([a-z]{3}))?\s*$/i;

function leerHorario(texto) {
  const m = String(texto ?? "").match(HAY_HORARIO);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !HORARIOS[code] ? null : { code };
}

function textoHorario(code) {
  const horario = HORARIOS[code];
  if (!horario) return "";
  const [comida, cena, tiendas, domingo] = horario;
  const partes = [
    tr("horario.comida", { horas: comida }),
    tr("horario.cena", { horas: cena }),
    tr("horario.tiendas", { hora: tiendas }) + tr(`horario.domingo.${domingo}`),
  ];
  if (HORARIO_NOTA.has(code)) partes.push(tr(`horario.nota.${code}`));
  return `${banderaDivisa(code)} 🕐 ${partes.join(" · ")}`;
}

// "cd llegar": lo de enchufe, agua, emergencias, coche y prefijo en una línea,
// para mirarlo nada más aterrizar. Cada cosa sale solo si la tengo de ese país.
const HAY_LLEGAR = /^\s*(?:llegar|llegada|aterrizar|arrival|arrive)(?:\s+([a-z]{3}))?\s*$/i;

function leerLlegar(texto) {
  const m = String(texto ?? "").match(HAY_LLEGAR);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoLlegar(alli, aqui) {
  if (!isValidCode(alli)) return "";
  const partes = [];
  const enchufe = enchufeDe(alli, aqui);
  if (enchufe) {
    const adaptador = enchufe.entra === false ? ` (${tr("llegar.adaptador")})` : "";
    partes.push(`🔌 ${enchufe.tipos.join("/")} ${enchufe.voltios.join("/")} V${adaptador}`);
  }
  const agua = aguaDe(alli);
  if (agua) partes.push(`${agua === "si" ? "🚰" : "🚱"} ${tr(`llegar.agua.${agua}`)}`);
  if (EMERGENCIAS[alli]) partes.push(`🚨 ${EMERGENCIAS[alli].map(([n]) => n).join("/")}`);
  partes.push(`🚗 ${tr(POR_LA_IZQUIERDA.has(alli) ? "llegar.izquierda" : "llegar.derecha")}`);
  // El euro tiene ocho prefijos: para eso está cd prefijo.
  if (typeof PREFIJOS[alli] === "string") partes.push(`📞 ${PREFIJOS[alli]}`);
  return `${banderaDivisa(alli)} ${partes.join(" · ")}`;
}

// "cd conducir": por qué lado se va y si hace falta el permiso internacional.
// Fuera del Espacio Económico Europeo, Suiza y Reino Unido digo que lo lleves
// siempre: hay sitios que no lo piden, pero en un control te ahorra el lío.
const POR_LA_IZQUIERDA = new Set(["GBP", "JPY", "AUD", "NZD", "HKD", "SGD", "MYR", "IDR", "INR", "THB", "ZAR", "KES", "LKR", "NPR"]);
const CARNE_EUROPEO = new Set(["EUR", "GBP", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ISK", "RON"]);

const HAY_CONDUCIR = /^\s*(?:conducir|conduce|coche|drive|driving)(?:\s+([a-z]{3}))?\s*$/i;

function leerConducir(texto) {
  const m = String(texto ?? "").match(HAY_CONDUCIR);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoConducir(code) {
  if (!isValidCode(code)) return "";
  const partes = [tr(POR_LA_IZQUIERDA.has(code) ? "conducir.izquierda" : "conducir.derecha")];
  // Irlanda, Malta y Chipre van por la izquierda aunque tengan el euro.
  if (code === "EUR") partes.push(tr("conducir.euro"));
  partes.push(tr(CARNE_EUROPEO.has(code) ? "conducir.carne" : "conducir.permiso"));
  return `${banderaDivisa(code)} 🚗 ${partes.join(" · ")}`;
}

function textoEnchufe(e) {
  if (!e) return "";
  const partes = [
    `${banderaDivisa(e.code)} ${tr("enchufe.tipo", { tipos: e.tipos.join("/") })} · ${e.voltios.join("/")} V`,
  ];
  if (e.code === "EUR") partes.push(tr("enchufe.euro"));
  if (e.entra !== null) partes.push(tr(e.entra ? "enchufe.entra" : "enchufe.adaptador"));
  if (e.otroVoltaje) partes.push(tr("enchufe.voltaje"));
  return partes.join(" · ");
}

// Los billetes que de verdad se ven por la calle. Los de 500 € o 2.000 yenes
// existen, pero nadie paga con ellos.
const BILLETES = {
  EUR: [5, 10, 20, 50, 100, 200], USD: [1, 5, 10, 20, 50, 100], GBP: [5, 10, 20, 50],
  JPY: [1000, 5000, 10000], CHF: [10, 20, 50, 100, 200], CAD: [5, 10, 20, 50, 100],
  AUD: [5, 10, 20, 50, 100], CNY: [1, 5, 10, 20, 50, 100], MXN: [20, 50, 100, 200, 500, 1000],
  BRL: [2, 5, 10, 20, 50, 100, 200], SEK: [20, 50, 100, 200, 500], NOK: [50, 100, 200, 500, 1000],
  DKK: [50, 100, 200, 500, 1000], PLN: [10, 20, 50, 100, 200, 500], TRY: [5, 10, 20, 50, 100, 200],
  CZK: [100, 200, 500, 1000, 2000, 5000], HKD: [10, 20, 50, 100, 500, 1000],
  HUF: [500, 1000, 2000, 5000, 10000, 20000], IDR: [1000, 2000, 5000, 10000, 20000, 50000, 100000],
  ILS: [20, 50, 100, 200], INR: [10, 20, 50, 100, 200, 500], ISK: [500, 1000, 5000, 10000],
  KRW: [1000, 5000, 10000, 50000], MYR: [1, 5, 10, 20, 50, 100], NZD: [5, 10, 20, 50, 100],
  PHP: [20, 50, 100, 200, 500, 1000], RON: [1, 5, 10, 50, 100, 200], SGD: [2, 5, 10, 50, 100],
  THB: [20, 50, 100, 500, 1000], ZAR: [10, 20, 50, 100, 200],
};

// "cd billetes jpy": los de allí y lo que vale cada uno en la tuya, para no
// tener que pensarlo con el billete en la mano.
const HAY_BILLETES = /^\s*(?:billetes?|banknotes?|bills?)(?:\s+([a-z]{3}))?\s*$/i;

function leerBilletes(texto) {
  const m = String(texto ?? "").match(HAY_BILLETES);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoBilletes(code, tuya = null, tasa = null) {
  const billetes = BILLETES[code];
  if (!billetes) return "";
  const enteros = numeros({ maximumFractionDigits: 0 });
  const conTasa = tuya && tuya !== code && Number.isFinite(tasa) && tasa > 0;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const lista = billetes.map((b) => (conTasa ? `${enteros.format(b)} ≈ ${dinero.format(b * tasa)}` : enteros.format(b)));
  return `${banderaDivisa(code)} ${tr("billetes.titulo")}: ${lista.join(" · ")} ${conTasa ? tuya : code}`;
}

// Las monedas que te dan de vuelta, igual que los billetes: las que se ven,
// no las de coleccionista. Sin la lira turca, que con la inflación no sé cuáles
// siguen corriendo.
const MONEDAS = {
  EUR: [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2], USD: [0.01, 0.05, 0.1, 0.25], GBP: [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2],
  JPY: [1, 5, 10, 50, 100, 500], CHF: [0.05, 0.1, 0.2, 0.5, 1, 2, 5], CAD: [0.05, 0.1, 0.25, 1, 2],
  AUD: [0.05, 0.1, 0.2, 0.5, 1, 2], CNY: [0.1, 0.5, 1], MXN: [0.5, 1, 2, 5, 10, 20],
  BRL: [0.05, 0.1, 0.25, 0.5, 1], SEK: [1, 2, 5, 10], NOK: [1, 5, 10, 20],
  DKK: [0.5, 1, 2, 5, 10, 20], PLN: [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5], CZK: [1, 2, 5, 10, 20, 50],
  HKD: [0.1, 0.2, 0.5, 1, 2, 5, 10], HUF: [5, 10, 20, 50, 100, 200], IDR: [100, 200, 500, 1000],
  ILS: [0.1, 0.5, 1, 2, 5, 10], INR: [1, 2, 5, 10, 20], ISK: [1, 5, 10, 50, 100],
  KRW: [10, 50, 100, 500], MYR: [0.05, 0.1, 0.2, 0.5], NZD: [0.1, 0.2, 0.5, 1, 2],
  PHP: [0.01, 0.05, 0.25, 1, 5, 10, 20], RON: [0.01, 0.05, 0.1, 0.5], SGD: [0.05, 0.1, 0.2, 0.5, 1],
  THB: [0.25, 0.5, 1, 2, 5, 10], ZAR: [0.1, 0.2, 0.5, 1, 2, 5],
};

// Donde quitaron las pequeñas, en efectivo se redondea el total: pagas 3,95 €
// con tarjeta y 3,95 en Suiza también, pero 3,97 CHF en mano son 3,95.
const REDONDEO_EFECTIVO = { CHF: 0.05, CAD: 0.05, AUD: 0.05, NZD: 0.1, SGD: 0.05, MYR: 0.05, DKK: 0.5, SEK: 1, NOK: 1, CZK: 1, HUF: 5 };

// "cd monedas jpy": las de allí, y lo que vale la más grande en la tuya, que
// las de 1 yen pasadas a euros son ceros.
const HAY_MONEDAS = /^\s*(?:monedas?|coins?)(?:\s+([a-z]{3}))?\s*$/i;

function leerMonedas(texto) {
  const m = String(texto ?? "").match(HAY_MONEDAS);
  if (!m) return null;
  const code = m[1]?.toUpperCase() ?? null;
  return code && !isValidCode(code) ? null : { code };
}

function textoMonedas(code, tuya = null, tasa = null) {
  const monedas = MONEDAS[code];
  if (!monedas) return "";
  const valor = (n) => numeros(Number.isInteger(n) ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const partes = [`${banderaDivisa(code)} ${tr("monedas.titulo")}: ${monedas.map(valor).join(" · ")} ${code}`];
  const mayor = monedas.at(-1);
  if (tuya && tuya !== code && Number.isFinite(tasa) && tasa > 0) {
    const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    partes.push(tr("monedas.mayor", { moneda: valor(mayor), valor: `${dinero.format(mayor * tasa)} ${tuya}` }));
  }
  if (REDONDEO_EFECTIVO[code]) partes.push(tr("monedas.redondeo", { a: valor(REDONDEO_EFECTIVO[code]) }));
  return partes.join(" · ");
}

const PAGOS_MAX = 3;

// Con qué puedes pagar: lo justo hacia arriba con cada billete (37,20 € son
// 40 con billetes de 5, 10 o 20; 50 con uno de 50…). Lo exacto no sale, que
// ahí no hay vuelta.
function pagosPosibles(cantidad, code) {
  const billetes = BILLETES[code];
  if (!billetes || !Number.isFinite(cantidad) || cantidad <= 0) return [];
  const pagos = billetes.map((b) => Math.ceil(cantidad / b - 1e-9) * b).filter((p) => p > cantidad + 1e-9);
  return [...new Set(pagos)].sort((a, b) => a - b).slice(0, PAGOS_MAX);
}

// Para pagarlo justo: de mayor a menor, cada billete las veces que quepa, y lo
// que no llega al más pequeño va en monedas. Con estos billetes tomar siempre
// el más grande que cabe ya da los menos posibles.
function pagoJusto(cantidad, code) {
  const billetes = BILLETES[code];
  if (!billetes || !Number.isFinite(cantidad) || cantidad <= 0) return null;
  let resto = Math.round(cantidad * 100);
  const montones = [];
  for (const b of [...billetes].reverse()) {
    const n = Math.floor(resto / (b * 100));
    if (n > 0) montones.push({ valor: b, n });
    resto -= n * b * 100;
  }
  return { billetes: montones, monedas: resto / 100 };
}

const vuelta = (cantidad, pago) => Math.round((pago - cantidad) * 100) / 100;

// Cómo debería llegarte la vuelta: "10 + 2,80 en monedas". Si te dan otra cosa
// que suma lo mismo, bien; pero si te faltan billetes, se ve al momento.
function vueltaEnBilletes(cantidad, pago, code) {
  const resto = vuelta(cantidad, pago);
  if (!(resto > 0)) return "";
  const justo = pagoJusto(resto, code);
  if (!justo) return "";
  const enteros = numeros({ maximumFractionDigits: 0 });
  const piezas = justo.billetes.flatMap((b) => Array(b.n).fill(enteros.format(b.valor)));
  if (justo.monedas > 0) {
    const monedas = numeros(Number.isInteger(justo.monedas)
      ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(justo.monedas);
    piezas.push(tr("cuenta.monedas", { importe: monedas }));
  }
  return piezas.join(" + ");
}

function leerCuenta(guardado) {
  const { propina, personas } = guardado ?? {};
  return {
    propina: Number.isFinite(propina) && propina >= 0 && propina <= PROPINA_MAX
      ? redondearComision(propina) : CUENTA_POR_DEFECTO.propina,
    personas: Number.isInteger(personas) && personas >= 1 && personas <= PERSONAS_MAX
      ? personas : CUENTA_POR_DEFECTO.personas,
    // Los guardados de antes no lo traen: sin redondear, como estaban.
    redondear: guardado?.redondear === true,
    porPlatos: guardado?.porPlatos === true,
  };
}

// Hacia arriba: mejor que en la mesa sobre un céntimo a que falte. El margen
// es para que 10,00 no se vaya a 10,01 por los decimales del ordenador.
const alCentimo = (n) => Math.ceil(n * 100 - 1e-6) / 100;

// A la unidad hasta 999; con divisas pequeñas, a la decena o la centena, que
// redondear 2.347 yenes a 2.348 no le ahorra nada a nadie.
function redondoHaciaArriba(n) {
  const paso = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 2);
  return Math.ceil(n / paso - 1e-9) * paso;
}

// La propina va sobre la cuenta tal cual, y la comisión sobre lo que te cobran
// después en tu divisa, igual que en el resto del popup.
function repartirCuenta(cantidad, rate, { propina, personas, redondear = false }, comision = 0) {
  if (!Number.isFinite(cantidad) || cantidad <= 0) return null;
  const total = cantidad * (1 + propina / 100);
  const conTasa = Number.isFinite(rate) && rate > 0;
  const tuyo = conTasa ? conComision(total * rate, comision) : null;
  if (redondear) {
    const cadaUno = redondoHaciaArriba(total / personas);
    return {
      propina: total - cantidad,
      total,
      cadaUno,
      // Lo que se deja de más al redondear, que acaba siendo propina.
      sobra: cadaUno * personas - total,
      totalTuyo: tuyo,
      cadaUnoTuyo: conTasa ? alCentimo(conComision(cadaUno * rate, comision)) : null,
    };
  }
  return {
    propina: total - cantidad,
    total,
    cadaUno: alCentimo(total / personas),
    sobra: 0,
    totalTuyo: tuyo,
    cadaUnoTuyo: tuyo === null ? null : alCentimo(tuyo / personas),
  };
}

// Cada uno lo suyo: lo que pidió cada uno lo paga él y lo que queda (el pan, el
// vino de todos) va a partes iguales. La propina, en proporción a lo de cada uno,
// que el que pidió el chuletón deja más. El primero eres tú.
function repartirPorPlatos(cantidad, rate, { propina, personas, redondear = false }, platos, comision = 0) {
  if (!Number.isFinite(cantidad) || cantidad <= 0) return null;
  const pedido = Array.from({ length: personas }, (_, i) => (Number.isFinite(platos?.[i]) && platos[i] > 0 ? platos[i] : 0));
  const suyo = pedido.reduce((suma, n) => suma + n, 0);
  // La holgura es para 12,10 + 3,20, que en el ordenador no suma justo 15,30.
  if (suyo > cantidad + 1e-6) return { pasa: suyo - cantidad };
  const comun = Math.max(0, cantidad - suyo);
  const factor = 1 + propina / 100;
  const total = cantidad * factor;
  const conTasa = Number.isFinite(rate) && rate > 0;
  const partes = pedido.map((p) => {
    const exacto = (p + comun / personas) * factor;
    const paga = exacto <= 0 ? 0 : redondear ? redondoHaciaArriba(exacto) : alCentimo(exacto);
    return { pedido: p, paga, tuyo: conTasa ? alCentimo(conComision(paga * rate, comision)) : null };
  });
  return {
    propina: total - cantidad,
    total,
    comun,
    partes,
    cadaUno: partes[0].paga,
    cadaUnoTuyo: partes[0].tuyo,
    totalTuyo: conTasa ? conComision(total * rate, comision) : null,
    // Lo que se paga de más por redondear cada parte hacia arriba.
    sobra: Math.max(0, partes.reduce((suma, p) => suma + p.paga, 0) - total),
  };
}

// Por platos ya no hay un "cada uno": va una línea por persona, con su nombre si
// el viaje lo tiene.
function platosParaCompartir(r, from, { propina }, gente = []) {
  if (!r?.partes) return "";
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const texto = [`*🧾 ${tr("cuenta.compartir.total", { total: `${dinero.format(r.total)} ${from}` })}*`];
  if (propina > 0) {
    texto.push(tr("cuenta.compartir.propina", {
      cuenta: dinero.format(r.total - r.propina),
      propina: dinero.format(r.propina),
      pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(propina) }),
    }));
  }
  if (r.comun >= 0.005) texto.push(tr("cuenta.compartir.comun", { comun: dinero.format(r.comun) }));
  r.partes.forEach((p, i) => texto.push(`• ${nombrePersona(gente, i)}: *${dinero.format(p.paga)} ${from}*`));
  return texto.join("\n");
}

// Para pegarlo en el grupo de la cena: lo que paga cada uno, en negrita, que es
// lo único que se lee. Lo de tu divisa solo si es otra.
function cuentaParaCompartir(r, from, to, { propina, personas }) {
  if (!r) return "";
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const texto = [`*🧾 ${tr("cuenta.compartir.total", { total: `${dinero.format(r.total)} ${from}` })}*`];
  if (propina > 0) {
    texto.push(tr("cuenta.compartir.propina", {
      cuenta: dinero.format(r.total - r.propina),
      propina: dinero.format(r.propina),
      pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(propina) }),
    }));
  }
  if (personas > 1) texto.push(`*👥 ${tr("cuenta.compartir.cadaUno", { cada: `${dinero.format(r.cadaUno)} ${from}`, n: personas })}*`);
  const tuyo = personas > 1 ? r.cadaUnoTuyo : r.totalTuyo;
  if (tuyo != null && to !== from) texto.push(`_≈ ${dinero.format(tuyo)} ${to}_`);
  return texto.join("\n");
}

// Lo que pagas tú, para el viaje: tu parte con la propina dentro. Va a comida,
// que una cuenta a medias casi siempre es de cenar; si no, se cambia con un clic.
function gastoDeLaCuenta(r, { id, from, to, rate, pago, comision, cuando, concepto }) {
  if (!r || !Number.isFinite(rate) || rate <= 0) return null;
  const suya = comisionDelPago(pago, comision);
  return crearGasto({
    id, from, to, cuando, concepto, pago,
    cantidad: r.cadaUno,
    valor: alCentimo(conComision(r.cadaUno * rate, suya)),
    categoria: "comida",
    comision: suya,
    // Tu parte de la propina, en proporción a lo tuyo: con "lo suyo" no es igual para todos.
    propina: r.total > 0 ? (r.propina * r.cadaUno) / r.total : 0,
  });
}

// Hasta un 1 % es lo que cobra una buena tarjeta; del 7 % para arriba ya es
// tarifa de aeropuerto.
const MARGENES = [
  { hasta: 0.01, veredicto: "bien" },
  { hasta: 0.03, veredicto: "normal" },
  { hasta: 0.07, veredicto: "caro" },
  { hasta: Infinity, veredicto: "timo" },
];

// En la ventanilla igual pone "1 EUR = 1,12 USD" que "1 USD = 0,89 EUR", así
// que me quedo con la lectura que más se parezca a la real. Si empatan, la del par.
function tasaOfrecida(numero, real) {
  if (!Number.isFinite(numero) || numero <= 0 || !Number.isFinite(real) || real <= 0) return null;
  const directa = Math.abs(Math.log(numero / real));
  const alReves = Math.abs(Math.log(numero * real));
  return alReves < directa ? { tasa: 1 / numero, invertida: true } : { tasa: numero, invertida: false };
}

// La casa siempre gana, así que hacia dónde se aparta de la real dice qué haces:
// por debajo te dan menos de lo tuyo (vendes), por encima pagas más (compras).
// fija es lo que cobran aparte por operación ("3 € por cambio"), en la divisa
// de abajo. Con ella el veredicto va por lo que pierdes de verdad, y desde dice
// a partir de qué cantidad compensa: contra tu tarjeta si tienes comisión, y si
// no, desde dónde la parte fija ya pesa menos de un 1 %.
const FIJA_PESO = 0.01;

function analizarCambio(numero, real, cantidad, comision = 0, fija = 0) {
  const ofrecida = tasaOfrecida(numero, real);
  if (!ofrecida || !Number.isFinite(cantidad) || cantidad < 0) return null;
  const { tasa, invertida } = ofrecida;
  const fijo = Number.isFinite(fija) && fija > 0 ? fija : 0;
  const vendes = tasa <= real;
  const margen = vendes ? 1 - tasa / real : 1 - real / tasa;
  const justo = cantidad * real;
  const ofrecido = cantidad * tasa;
  // Vendiendo te quitan lo fijo de lo que te dan; comprando, lo pagas encima.
  const neto = vendes ? ofrecido - fijo : ofrecido + fijo;
  const efectivo = !fijo ? margen
    : justo > 0 ? (vendes ? 1 - neto / justo : 1 - justo / neto) : 1;
  // La comisión de la tarjeta se cuenta sobre lo justo, no sobre lo que pagas:
  // para comparar paso el margen a esa misma cuenta.
  const sobrecoste = efectivo >= 1 ? Infinity : efectivo / (1 - efectivo);
  // 1 - 0,99 no da 0,01 justo, da 0,010000000000000009: sin la holgura un 1 %
  // exacto salía "normal".
  const HOLGURA = 1e-9;
  let desde = null;
  if (fijo) {
    const delaTasa = margen / (1 - margen);
    const tope = comision > 0 ? comision / 100 - delaTasa : FIJA_PESO;
    desde = tope > HOLGURA ? fijo / (real * tope) : Infinity;
  }
  return {
    tasa,
    invertida,
    margen,
    efectivo,
    veredicto: MARGENES.find((m) => Math.min(efectivo, 1) <= m.hasta + HOLGURA).veredicto,
    sentido: vendes ? "vendes" : "compras",
    justo,
    ofrecido,
    perdida: cantidad * Math.abs(tasa - real) + fijo,
    fija: fijo,
    desde,
    tarjeta: comision > 0 ? (sobrecoste > comision / 100 + HOLGURA ? "tarjeta" : "aqui") : null,
  };
}

// Las ofertas que vas apuntando de ventanilla en ventanilla, para ver cuál gana.
// A la semana se borran, que esa pizarra ya habrá cambiado.
const VENTANILLAS_MAX = 4;
const VENTANILLA_DIAS = 7;
const VENTANILLA_NOMBRE_MAX = 20;
const limpiarVentanilla = (nombre) => String(nombre ?? "").replace(/\s+/g, " ").trim().slice(0, VENTANILLA_NOMBRE_MAX);

function leerVentanillas(guardado, ahora = Date.now()) {
  if (!Array.isArray(guardado)) return [];
  return guardado.filter((v) => v && typeof v.id === "string" && limpiarVentanilla(v.nombre)
    && isValidCode(v.from) && isValidCode(v.to) && v.from !== v.to && Number.isFinite(v.tasa) && v.tasa > 0
    && Number.isFinite(v.cuando) && ahora - v.cuando < VENTANILLA_DIAS * 86400000)
    .map((v) => ({
      id: v.id, nombre: limpiarVentanilla(v.nombre), from: v.from, to: v.to, tasa: v.tasa,
      fija: Number.isFinite(v.fija) && v.fija > 0 ? v.fija : 0, sentido: v.sentido === "compras" ? "compras" : "vendes", cuando: v.cuando,
    }));
}

// Comprar y vender no tienen la misma tasa en la pizarra, así que cada oferta
// vale solo para el par en el sentido en que la apuntaste.
const ventanillasDe = (lista, from, to) => lista.filter((v) => v.from === from && v.to === to);

// El mismo sitio otra vez es que ha cambiado la tasa, no otro sitio.
function ponerVentanilla(lista, nueva) {
  const iguales = ventanillasDe(lista, nueva.from, nueva.to);
  let nombre = limpiarVentanilla(nueva.nombre);
  for (let n = 1; !nombre; n += 1) {
    const libre = tr("ventanilla.casa", { n });
    if (!iguales.some((v) => v.nombre === libre)) nombre = libre;
  }
  const antes = iguales.find((v) => normalizar(v.nombre) === normalizar(nombre));
  if (!antes && iguales.length >= VENTANILLAS_MAX) return lista;
  const limpia = leerVentanillas([{ ...nueva, nombre, id: antes?.id ?? nueva.id }], nueva.cuando);
  return limpia.length ? [...lista.filter((v) => v !== antes), ...limpia] : lista;
}

// De la que menos te quita a la que más, con tu cantidad: lo fijo pesa mucho en
// 50 euros y nada en 1.000. Si tienes comisión, tu tarjeta también compite.
function compararVentanillas(lista, { from, to, real, cantidad, comision = 0 }) {
  if (!(real > 0) || !(cantidad > 0)) return [];
  const justo = cantidad * real;
  const filas = ventanillasDe(lista, from, to).map((v) => ({
    ...v, perdida: (v.sentido === "vendes" ? justo - cantidad * v.tasa : cantidad * v.tasa - justo) + v.fija,
  }));
  if (!filas.length) return [];
  if (comision > 0) filas.push({ id: "tarjeta", tarjeta: true, perdida: (justo * comision) / 100 });
  filas.sort((a, b) => a.perdida - b.perdida);
  const max = Math.max(...filas.map((f) => f.perdida));
  return filas.map((f, i) => ({ ...f, mejor: i === 0 && filas.length > 1, peso: max > 0 ? Math.max(f.perdida, 0) / max : 0 }));
}

// Dónde cae cada divisa en el globo del buscador, en [latitud, longitud]. Más o
// menos el centro del país, que a 30 px no se distingue una capital de otra.
// El euro, en el centro de la zona.
const LUGAR_DIVISA = {
  EUR: [50, 10], USD: [39, -98], GBP: [54, -2], JPY: [36, 138], CHF: [47, 8],
  CAD: [56, -106], AUD: [-25, 134], CNY: [35, 104], MXN: [23, -102], BRL: [-10, -52],
  SEK: [62, 15], NOK: [61, 9], DKK: [56, 10], PLN: [52, 19], TRY: [39, 35],
  CZK: [50, 15], HKD: [22.3, 114.2], HUF: [47, 19.5], IDR: [-2, 118], ILS: [31.5, 35],
  INR: [22, 79], ISK: [65, -18], KRW: [36, 128], MYR: [4, 102], NZD: [-41, 174],
  PHP: [12, 122], RON: [46, 25], SGD: [1.35, 103.8], THB: [15, 101], ZAR: [-29, 24],
  VND: [16, 107], ARS: [-34, -64], MAD: [32, -6], PEN: [-10, -76], COP: [4, -73],
  CLP: [-33, -71], EGP: [27, 30], AED: [24, 54], TWD: [23.7, 121], UYU: [-33, -56],
  CRC: [10, -84], DOP: [19, -70.5], TND: [34, 9], KES: [0, 38], LKR: [7.8, 80.7],
  NPR: [28, 84], KHR: [12.5, 105], JOD: [31, 36], QAR: [25.3, 51.2], SAR: [24, 45],
  GEL: [42, 43.5], RSD: [44, 21], BOB: [-17, -65], GTQ: [15.5, -90.3], PYG: [-23, -58],
};

const RAD = Math.PI / 180;

// Proyección ortográfica, la de una foto del planeta desde lejos. Lo que queda
// detrás no se ve: visible es false y no se pinta.
function proyectar([lat, lon], [centroLat, centroLon], radio) {
  const f = lat * RAD;
  const l = (lon - centroLon) * RAD;
  const f0 = centroLat * RAD;
  const cosC = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l);
  return {
    x: radio * Math.cos(f) * Math.sin(l),
    y: -radio * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l)),
    visible: cosC >= 0,
  };
}

// Para girar de una a otra por el camino corto: de Japón a EE. UU. cruza el
// Pacífico en vez de dar la vuelta por Europa.
function giroGlobo([latA, lonA], [latB, lonB]) {
  const dLon = ((lonB - lonA + 540) % 360) - 180;
  return (t) => [latA + (latB - latA) * t, lonA + dLon * t];
}

// Los meridianos cada 30° y los paralelos cada 30°, cortados donde se esconden
// por detrás. Un trozo por cada tramo que se ve.
const GLOBO_RETICULA = 30;

function reticulaGlobo(centro, radio) {
  const r = (n) => Math.round(n * 10) / 10;
  const linea = (puntos) => {
    const trozos = [];
    let trozo = [];
    for (const p of puntos) {
      const q = proyectar(p, centro, radio);
      if (q.visible) trozo.push(`${r(q.x)} ${r(q.y)}`);
      else if (trozo.length) (trozos.push(trozo), (trozo = []));
    }
    if (trozo.length) trozos.push(trozo);
    return trozos.filter((t) => t.length > 1).map((t) => `M${t.join("L")}`).join("");
  };
  const pasos = (desde, hasta, paso) => Array.from({ length: Math.floor((hasta - desde) / paso) + 1 }, (_, i) => desde + i * paso);
  const meridianos = pasos(-180, 150, GLOBO_RETICULA).map((lon) => linea(pasos(-90, 90, 6).map((lat) => [lat, lon])));
  const paralelos = pasos(-60, 60, GLOBO_RETICULA).map((lat) => linea(pasos(-180, 180, 6).map((lon) => [lat, lon])));
  return [...meridianos, ...paralelos].filter(Boolean).join("");
}
