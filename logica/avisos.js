// Los resúmenes de la barra, las suscripciones, los avisos y los atajos.

// "cd hoy" en la barra: cómo vas sin abrir nada. Arriba lo de hoy, y detrás el
// total del viaje y lo que queda del presupuesto.
const esHoyBarra = (texto) => /^\s*(hoy|today)\s*$/i.test(String(texto ?? ""));

function resumenHoyBarra(viaje, hoyIso = hoy()) {
  if (!viaje) return null;
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const { gastos, presupuesto } = viaje;
  const nombre = viaje.nombre || tr("viajes.sinNombre");
  const deHoy = loDeHoy(presupuesto, gastos, hoyIso);
  const gastado = gastadoHoy(gastos, hoyIso);
  const principal = deHoy
    ? tr("barra.hoyDe", { gastado: dinero(deHoy.gastado), toca: dinero(deHoy.toca), to: presupuesto.to })
    : gastado ? tr("barra.hoy", { gastado: `${dinero(gastado.total)} ${gastado.to}` }) : tr("barra.hoyNada");
  const detalle = [];
  const total = sumarPorDivisa(gastos)[0];
  if (total) detalle.push(tr("barra.hoyViaje", { viaje: nombre, total: `${dinero(total.total)} ${total.to}` }));
  const estado = estadoPresupuesto(presupuesto, gastos, hoyIso);
  if (estado) {
    detalle.push(estado.queda < 0
      ? tr("presupuesto.pasado", { pasado: `${dinero(-estado.queda)} ${presupuesto.to}` })
      : tr("presupuesto.queda", { queda: `${dinero(estado.queda)} ${presupuesto.to}` }));
  }
  return { principal, detalle };
}

// "cd ayer", para repasar por la mañana lo que se gastó el día anterior.
const esAyerBarra = (texto) => /^\s*(ayer|yesterday)\s*$/i.test(String(texto ?? ""));

function resumenAyerBarra(viaje, hoyIso = hoy(), atras = 1) {
  if (!viaje) return null;
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const clave = atras === 2 ? "barra.anteayer" : "barra.ayer";
  const [y, m, d] = hoyIso.split("-").map(Number);
  const ayerIso = isoLocal(new Date(y, m - 1, d - atras));
  const gastado = gastadoHoy(viaje.gastos, ayerIso);
  if (!gastado) return { principal: tr(`${clave}Nada`), detalle: [] };
  const deAyer = delDiaADia(viaje.gastos).filter((g) => g.to === gastado.to && isoLocal(new Date(g.cuando)) === ayerIso);
  const caro = deAyer.reduce((a, b) => (b.valor > a.valor ? b : a));
  const principal = tr(deAyer.length === 1 ? `${clave}Uno` : clave, { gastado: `${dinero(gastado.total)} ${gastado.to}`, n: deAyer.length });
  const detalle = deAyer.length > 1
    ? [tr("barra.ayerCaro", { gasto: `${caro.concepto || tr("barra.ayerSinConcepto")} ${dinero(caro.valor)}` })]
    : [];
  return { principal, detalle };
}

// "cd anteayer", lo mismo un día más atrás, para cuando ayer no lo miraste.
const esAnteayerBarra = (texto) => /^\s*(anteayer|antier|day before yesterday)\s*$/i.test(String(texto ?? ""));
const resumenAnteayerBarra = (viaje, hoyIso = hoy()) => resumenAyerBarra(viaje, hoyIso, 2);

// "cd viaje": el viaje entero, lo mismo que copia la J, con la media al día y
// cómo va el presupuesto.
const esViajeBarra = (texto) => /^\s*(viaje|trip|total)\s*$/i.test(String(texto ?? ""));

function resumenViajeBarra(viaje, hoyIso = hoy()) {
  if (!viaje) return null;
  const principal = totalParaCopiar(viaje);
  if (!principal) return { principal: tr("barra.viajeNada", { viaje: viaje.nombre || tr("viajes.sinNombre") }), detalle: [] };
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const detalle = [tr(viaje.gastos.length === 1 ? "barra.viajeUno" : "barra.viajeGastos", { n: viaje.gastos.length })];
  const media = mediaPorDia(viaje.gastos);
  if (media) detalle.push(tr("barra.semanaDia", { media: dinero(media.media) }));
  const estado = estadoPresupuesto(viaje.presupuesto, viaje.gastos, hoyIso);
  if (estado) {
    detalle.push(estado.queda < 0
      ? tr("presupuesto.pasado", { pasado: `${dinero(-estado.queda)} ${viaje.presupuesto.to}` })
      : tr("presupuesto.queda", { queda: `${dinero(estado.queda)} ${viaje.presupuesto.to}` }));
  }
  return { principal, detalle };
}

// "cd caro": lo más caro del viaje, lo mismo que copia Shift+Q, con el día y lo
// que pesa en el total, que es lo que hace pensar si mereció la pena.
const esCaroBarra = (texto) => /^\s*(caro|lo m[aá]s caro|priciest|most expensive)\s*$/i.test(String(texto ?? ""));

function resumenCaroBarra(viaje, hoyIso = hoy()) {
  if (!viaje) return null;
  const caro = gastoMasCaro(viaje.gastos);
  if (!caro) return { principal: tr("barra.viajeNada", { viaje: viaje.nombre || tr("viajes.sinNombre") }), detalle: [] };
  const detalle = [nombreDia(isoLocal(new Date(caro.cuando)), hoyIso)];
  const total = sumarPorDivisa(viaje.gastos)[0];
  // Si es el único, "100 % del viaje" no dice nada.
  if (viaje.gastos.length > 1 && total?.to === caro.to && total.total > 0) {
    detalle.push(tr("barra.caroPeso", { pct: tr("pct", { n: Math.round((caro.valor / total.total) * 100) }) }));
  }
  return { principal: `👑 ${gastoParaCopiar(caro)}`, detalle };
}

// "cd buscar taxis ayer": lo mismo que se le pregunta a Ctrl+K, sin abrir nada.
const HAY_BUSCAR = /^\s*(?:buscar?|search|find)(?:\s+(.*?))?\s*$/i;
const BUSCAR_FILAS = 4;

function leerBuscarBarra(texto) {
  const m = String(texto ?? "").match(HAY_BUSCAR);
  return m ? { consulta: m[1] ?? "" } : null;
}

function resumenBuscarBarra(viaje, consulta, hoyIso = hoy()) {
  if (!viaje) return null;
  const nombre = viaje.nombre || tr("viajes.sinNombre");
  if (!viaje.gastos.length) return { principal: tr("barra.viajeNada", { viaje: nombre }), detalle: [], filas: [], palabras: [] };
  const r = preguntarGastos(consulta, viaje, hoyIso);
  if (!r) return { principal: tr("barra.buscarPista"), detalle: [], filas: [], palabras: [] };
  if (!r.n) return { principal: tr("pregunta.nada"), detalle: [nombre], filas: [], palabras: [] };
  const detalle = [nombre];
  const total = r.totales[0];
  const delViaje = sumarPorDivisa(viaje.gastos).find((t) => t.to === total.to);
  if (r.n < viaje.gastos.length && total.total > 0 && delViaje?.total > 0) {
    detalle.push(tr("barra.caroPeso", { pct: tr("pct", { n: Math.round((total.total / delViaje.total) * 100) }) }));
  }
  // Debajo, cada concepto. Cuento lo que saldrá al elegirlo, que "Taxi" trae
  // también el "Taxi al hotel"; y si sale lo mismo que arriba, sobra.
  const conceptos = new Map(r.lista.filter((g) => g.concepto).map((g) => [normalizar(g.concepto), g.concepto]));
  const filas = [...conceptos.values()]
    .map((concepto) => ({ concepto, consulta: `${consulta.trim()} ${concepto}` }))
    .map((f) => ({ ...f, r: preguntarGastos(f.consulta, viaje, hoyIso) }))
    .filter((f) => f.r?.n && f.r.n < r.n)
    .sort((a, b) => b.r.totales[0].total - a.r.totales[0].total)
    .slice(0, BUSCAR_FILAS)
    .map((f) => ({ concepto: f.concepto, consulta: f.consulta, texto: textoPregunta(f.r) }));
  return { principal: `🔎 ${textoPregunta(r)}`, detalle, filas, palabras: r.palabras, busqueda: r.busqueda, n: r.n };
}

// "cd semana": los últimos siete días contando hoy, no la semana del calendario,
// que el lunes por la mañana saldría casi vacía. "cd mes", lo mismo con treinta.
const esSemanaBarra = (texto) => /^\s*(semana|week)\s*$/i.test(String(texto ?? ""));
const esMesBarra = (texto) => /^\s*(mes|month)\s*$/i.test(String(texto ?? ""));

function resumenUltimosDias(viaje, cuantos, clave, formatoDia, hoyIso) {
  if (!viaje) return null;
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const [y, m, d] = hoyIso.split("-").map(Number);
  const dias = Array.from({ length: cuantos }, (_, i) => isoLocal(new Date(y, m - 1, d - i)));
  const principal = sumarPorDivisa(viaje.gastos)[0];
  const deLosDias = principal ? viaje.gastos.filter((g) => g.to === principal.to && dias.includes(isoLocal(new Date(g.cuando)))) : [];
  const total = deLosDias.reduce((suma, g) => suma + g.valor, 0);
  if (total < 0.005) return { principal: tr(`barra.${clave}Nada`), detalle: [] };
  const porDia = new Map();
  for (const g of deLosDias) {
    const dia = isoLocal(new Date(g.cuando));
    porDia.set(dia, (porDia.get(dia) ?? 0) + g.valor);
  }
  // La media, desde el primer día con gastos: si el viaje empezó anteayer, entre tres.
  const desde = dias.indexOf([...porDia.keys()].sort()[0]) + 1;
  const detalle = [tr(`barra.${clave}Dia`, { media: dinero(total / desde) })];
  if (porDia.size > 1) {
    const [diaMas, cuanto] = [...porDia].reduce((a, b) => (b[1] > a[1] ? b : a));
    const [yy, mm, dd] = diaMas.split("-").map(Number);
    detalle.push(tr(`barra.${clave}Mas`, { dia: fechas(formatoDia).format(new Date(yy, mm - 1, dd)), gastado: dinero(cuanto) }));
  }
  const n = deLosDias.length;
  return { principal: tr(n === 1 ? `barra.${clave}Uno` : `barra.${clave}`, { gastado: `${dinero(total)} ${principal.to}`, n }), detalle };
}

const resumenSemanaBarra = (viaje, hoyIso = hoy()) => resumenUltimosDias(viaje, 7, "semana", { weekday: "long" }, hoyIso);
// En un mes el "martes" no dice cuál, así que va con su fecha.
const resumenMesBarra = (viaje, hoyIso = hoy()) => resumenUltimosDias(viaje, 30, "mes", { day: "numeric", month: "long" }, hoyIso);

// "cd tasa": la de tu par sin abrir nada. Detrás va de qué día es, que un lunes
// por la mañana todavía es la del viernes.
const esTasaBarra = (texto) => /^\s*(tasa|rate)\s*$/i.test(String(texto ?? ""));

function resumenTasaBarra(par, puntos) {
  const ultimo = Array.isArray(puntos) ? puntos[puntos.length - 1] : null;
  if (!par || par.from === par.to || !(ultimo?.valor > 0)) return null;
  const tasa = lineaTasa(ultimo.valor, par.from, par.to);
  const cambio = cambioDelDia(puntos);
  return {
    principal: cambio ? `${tasa} · ${textoCambioDia(cambio)}` : tasa,
    detalle: [lineaTasa(ultimo.valor, par.from, par.to, true), textoDeLaFecha(par, ultimo.fecha)],
  };
}

// "cd 100 usd 1 ene 2025" o "cd 50 eur hace 6 meses": lo que valía ese día. La
// fecha va al final y con el año, que "20 mar" a secas se confunde con una cuenta.
const FECHA_BARRA = /\s+(?:el\s+|del\s+|on\s+)?(\d{4}-\d{2}-\d{2}|\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{1,2}(?:\s+de)?\s+[a-z]{3,}\.?(?:\s+de)?\s+\d{4}|[a-z]{3,}\.?\s+\d{1,2},?\s+\d{4})\s*$/i;
const HACE_BARRA = /\s+(?:hace\s+(un|una|\d+)\s+(dias?|semanas?|mes(?:es)?|anos?)|(an?|one|\d+)\s+(days?|weeks?|months?|years?)\s+ago)\s*$/i;

function leerFechaBarra(texto, par, casa = null, hoyIso = hoy()) {
  const t = normalizar(String(texto ?? ""));
  let fecha = null;
  let resto = null;
  const hace = t.match(HACE_BARRA);
  if (hace) {
    const cuanto = hace[1] ?? hace[3];
    const n = /^\d+$/.test(cuanto) ? Number(cuanto) : 1;
    const unidad = (hace[2] ?? hace[4]).slice(0, 3);
    if (n >= 1) {
      if (unidad === "dia" || unidad === "day") fecha = otroDia(hoyIso, -n);
      else if (unidad === "sem" || unidad === "wee") fecha = otroDia(hoyIso, -7 * n);
      else fecha = mesesAtras(hoyIso, unidad === "ano" || unidad === "yea" ? 12 * n : n);
    }
    resto = t.slice(0, hace.index);
  } else {
    const x = t.match(FECHA_BARRA);
    if (!x) return null;
    // Que el mes sea un mes: "3 mil 2025" no es ninguna fecha.
    const palabra = x[1].match(/[a-z]{3,}/)?.[0];
    if (palabra && !MESES[palabra.slice(0, 3)]) return null;
    fecha = leerFechaReserva(x[1], hoyIso);
    resto = t.slice(0, x.index);
  }
  if (!fechaValida(fecha, hoyIso) || fecha === hoyIso) return null;
  const leido = leerOmnibox(resto, par, casa);
  return leido && !leido.unidad ? { ...leido, fecha } : null;
}

// "cd días 3 ene 20 ene": las noches y los días que hay. Con una fecha sola, los
// que faltan. Aquí el año sobra, que casi siempre es el viaje que viene.
const HAY_DIAS = /^\s*(?:(?:cuantos\s+)?(?:dias|noches)|(?:how\s+many\s+)?(?:days|nights))\s+(?:(?:entre|between|faltan\s+para|para|hasta|until|till?|to|desde|from|del?|el)\s+)*(.+?)\s*\??\s*$/;
const UNA_FECHA = /(\d{4})-(\d{1,2})-(\d{1,2})|(\d{1,2})[/.](\d{1,2})(?:[/.](\d{4}|\d{2}))?|(\d{1,2})(?:\s+de)?\s+([a-z]{3,})\.?(?:\s+(?:de\s+)?(\d{4}))?|([a-z]{3,})\.?\s+(\d{1,2})(?:,?\s+(\d{4}))?/g;

function leerDias(texto, hoyIso = hoy()) {
  // "del 3 al 20 de enero": el mes del primero es el del segundo.
  const t = normalizar(String(texto ?? "")).replace(/\b(\d{1,2})\s+(?:al?|-)\s+(\d{1,2})\s+(?:de\s+)?([a-z]{3,})/, "$1 $3 $2 $3");
  const m = t.match(HAY_DIAS);
  if (!m) return null;
  const sueltas = [...m[1].matchAll(UNA_FECHA)];
  const resto = m[1].replace(UNA_FECHA, " ").replace(/\b(?:y|and|al?|hasta|el|to|until|del?|the)\b|[-,→]/g, " ").trim();
  if (resto || sueltas.length < 1 || sueltas.length > 2) return null;
  const partes = sueltas.map((f) => {
    const mes = f[2] ?? f[5] ?? MESES[(f[8] ?? f[10] ?? "").slice(0, 3)];
    const anio = f[1] ?? f[6] ?? f[9] ?? f[12];
    return { anio: anio ? Number(anio) + (anio.length === 2 ? 2000 : 0) : null, mes: Number(mes), dia: Number(f[3] ?? f[4] ?? f[7] ?? f[11]) };
  });
  const iso = ({ mes, dia }, anio) => {
    const f = `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
    return esIso(f) && !Number.isNaN(Date.parse(f)) && new Date(`${f}T00:00:00Z`).getUTCDate() === dia ? f : null;
  };
  const este = Number(hoyIso.slice(0, 4));
  // Hasta el 2032 por el 29 de febrero, que solo sale en los bisiestos.
  const desdeEl = (p, minimo) => (p.anio ? iso(p, p.anio) : Array.from({ length: 6 }, (_, i) => iso(p, Number(minimo.slice(0, 4)) + i)).find((f) => f && f >= minimo) ?? null);
  if (partes.length === 1) {
    const hasta = desdeEl(partes[0], hoyIso);
    return hasta && { desde: hoyIso, hasta, sola: true };
  }
  const [a, b] = partes;
  // El primero sin año es el más cercano a hoy: el viaje puede haber empezado ya.
  const cerca = [este - 1, este, este + 1].map((x) => iso(a, x)).filter(Boolean)
    .sort((x, y) => Math.abs(diasEntre(hoyIso, x)) - Math.abs(diasEntre(hoyIso, y)))[0] ?? null;
  const conElDos = !a.anio && b.anio ? [iso(a, b.anio), iso(a, b.anio - 1)].find((f) => f && f <= (iso(b, b.anio) ?? "")) : null;
  const desde = a.anio ? iso(a, a.anio) : conElDos ?? cerca;
  const hasta = desde && desdeEl(b, desde);
  if (!hasta) return null;
  return desde <= hasta ? { desde, hasta, sola: false } : { desde: hasta, hasta: desde, sola: false };
}

function textoDias({ desde, hasta, sola }, anoActual = new Date().getFullYear()) {
  const dia = (iso) => {
    const [a, m, d] = iso.split("-").map(Number);
    return fechas({ weekday: "short", day: "numeric", month: "short", ...(a === anoActual ? {} : { year: "numeric" }) }).format(new Date(a, m - 1, d)).replace(/\./g, "").replace(",", "");
  };
  const n = diasEntre(desde, hasta);
  const cuantos = (clave, v) => tr(`dias.${clave}${Math.abs(v) === 1 ? "Uno" : ""}`, { n: numeros({ maximumFractionDigits: 0 }).format(Math.abs(v)) });
  const abs = Math.abs(n);
  const [semanas, sueltos] = [Math.floor(abs / 7), abs % 7];
  const enSemanas = semanas ? [sueltos ? tr("dias.y", { a: cuantos("semanas", semanas), b: cuantos("dias", sueltos) }) : cuantos("semanas", semanas)] : [];
  if (sola) {
    if (n === 0) return `📅 ${tr("dias.hoy", { fecha: dia(hasta) })}`;
    return `📅 ${[tr(n > 0 ? "dias.faltan" : "dias.pasaron", { dias: cuantos("dias", n), fecha: dia(hasta) }), ...enSemanas].join(" · ")}`;
  }
  return `📅 ${dia(desde)} → ${dia(hasta)}: ${[cuantos("noches", n), tr("dias.contando", { dias: cuantos("dias", n + 1) }), ...enSemanas].join(" · ")}`;
}

// entonces es { fecha, valor } del día con tasa (el BCE no publica en fin de
// semana); hoy, la tasa de ahora.
function resumenFechaBarra({ cantidad, from, to, fecha }, entonces, tasaHoy) {
  if (!(entonces?.valor > 0) || !(tasaHoy > 0)) return null;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const valia = cantidad * entonces.valor;
  const ahora = cantidad * tasaHoy;
  const pct = numeros({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" }).format((ahora - valia) / valia);
  const detalle = [
    tr("barra.fechaHoy", { valor: `${dinero.format(ahora)} ${to}`, pct }),
    lineaTasa(entonces.valor, from, to),
  ];
  if (entonces.fecha !== fecha) detalle.push(notaDiaHabil(fecha, entonces.fecha));
  return {
    principal: tr("barra.fecha", { cantidad: `${dinero.format(cantidad)} ${from}`, fecha: fechaCorta(fecha, 0), valor: `${dinero.format(valia)} ${to}` }),
    detalle,
  };
}

// "cd 100 eur 2015": lo que serían hoy, con la inflación de allí. Es la media
// de cada año, en %, desde el 2000: el IPCA de la zona euro y el IPC de los
// demás. Al cerrar cada año hay que añadir el suyo al final.
const INFLACION_DESDE = 2000;
const INFLACION = {
  EUR: [2.1, 2.4, 2.3, 2.1, 2.2, 2.2, 2.2, 2.1, 3.3, 0.3, 1.6, 2.7, 2.5, 1.4, 0.4, 0.2, 0.2, 1.5, 1.8, 1.2, 0.3, 2.6, 8.4, 5.4, 2.4, 2.1],
  USD: [3.4, 2.8, 1.6, 2.3, 2.7, 3.4, 3.2, 2.8, 3.8, -0.4, 1.6, 3.2, 2.1, 1.5, 1.6, 0.1, 1.3, 2.1, 2.4, 1.8, 1.2, 4.7, 8.0, 4.1, 2.9, 2.7],
  GBP: [0.8, 1.2, 1.3, 1.4, 1.3, 2.1, 2.3, 2.3, 3.6, 2.2, 3.3, 4.5, 2.8, 2.6, 1.5, 0.0, 0.7, 2.7, 2.5, 1.8, 0.9, 2.6, 9.1, 7.3, 2.5, 3.4],
  JPY: [-0.7, -0.7, -0.9, -0.3, 0.0, -0.3, 0.3, 0.0, 1.4, -1.4, -0.7, -0.3, 0.0, 0.4, 2.7, 0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.2, 2.7, 3.2],
  CHF: [1.6, 1.0, 0.6, 0.6, 0.8, 1.2, 1.1, 0.7, 2.4, -0.5, 0.7, 0.2, -0.7, -0.2, 0.0, -1.1, -0.4, 0.5, 0.9, 0.4, -0.7, 0.6, 2.8, 2.1, 1.1, 0.2],
};

// El año a secas, de cuatro cifras y detrás de la divisa (o de la cantidad, y
// entonces es la de casa o, sin ella, la de abajo): "100 eur 2015", "100 2015".
const HAY_INFLACION = /^\s*(\d+(?:[.,]\d+)*)\s*([a-z]{3}|[€$£¥])?\s+(?:de\s+|del\s+|en\s+|in\s+|from\s+)?((?:19|20)\d{2})\s*$/i;

function leerInflacion(texto, par, casa = null) {
  const m = String(texto ?? "").match(HAY_INFLACION);
  if (!m) return null;
  const cantidad = leerImporte(m[1]);
  const code = m[2] ? (isValidCode(m[2].toUpperCase()) ? m[2].toUpperCase() : divisaDe(m[2])) : casa ?? par?.to;
  if (!(cantidad > 0) || !isValidCode(code)) return null;
  return { cantidad, code, anio: Number(m[3]) };
}

// Lo que se multiplica el dinero de ese año hasta el último que tengo. null si
// no tengo esa divisa o el año se sale.
function inflacionDesde(code, anio) {
  const tasas = INFLACION[code];
  if (!tasas) return null;
  const ultimo = INFLACION_DESDE + tasas.length - 1;
  if (!Number.isInteger(anio) || anio < INFLACION_DESDE || anio >= ultimo) return null;
  const factor = tasas.slice(anio - INFLACION_DESDE + 1).reduce((f, r) => f * (1 + r / 100), 1);
  return { factor, hasta: ultimo };
}

function textoInflacion({ cantidad, code, anio }) {
  const r = inflacionDesde(code, anio);
  const bandera = banderaDivisa(code);
  if (!r) {
    if (!INFLACION[code]) return `${bandera} 📈 ${tr("inflacion.sinDivisa", { code, divisas: Object.keys(INFLACION).join(", ") })}`;
    return `${bandera} 📈 ${tr("inflacion.sinAnio", { desde: INFLACION_DESDE, hasta: INFLACION_DESDE + INFLACION[code].length - 2 })}`;
  }
  const dinero = numeros({ minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const pct = numeros({ style: "percent", maximumFractionDigits: 0, signDisplay: "exceptZero" }).format(r.factor - 1);
  return `${bandera} 📈 ${tr("inflacion.son", {
    antes: `${dinero.format(cantidad)} ${code}`, anio, hoy: `${dinero.format(Math.round(cantidad * r.factor))} ${code}`, pct, hasta: r.hasta,
  })}`;
}

// "cd todos": todos los viajes juntos. Recibe la lista entera, no el activo.
// Los de otra divisa no se pueden sumar; los dejo fuera y lo digo.
const esTodosBarra = (texto) => /^\s*(todos|all)\s*$/i.test(String(texto ?? ""));

function resumenTodosBarra(viajes) {
  const filas = compararViajes(viajes?.lista ?? []).filter((f) => f.media !== null);
  if (!filas.length) return { principal: tr("barra.todosNada"), detalle: [] };
  const veces = new Map();
  for (const f of filas) veces.set(f.to, (veces.get(f.to) ?? 0) + 1);
  const comun = [...veces].sort((a, b) => b[1] - a[1])[0][0];
  const suyas = filas.filter((f) => f.to === comun);
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const nombre = (id) => viajes.lista.find((v) => v.id === id)?.nombre || tr("viajes.sinNombre");
  const total = suyas.reduce((suma, f) => suma + f.media * f.dias, 0);
  const dias = suyas.reduce((suma, f) => suma + f.dias, 0);
  const principal = tr(suyas.length === 1 ? "barra.todosUno" : "barra.todos", {
    n: suyas.length,
    total: `${dinero(total)} ${comun}`,
    dias: tr(dias === 1 ? "barra.todosDia" : "barra.todosDias", { n: dias }),
  });
  const detalle = [tr("barra.semanaDia", { media: dinero(total / dias) })];
  const caro = suyas.find((f) => f.extremo === "caro");
  const barato = suyas.find((f) => f.extremo === "barato");
  if (caro) detalle.push(tr("barra.todosCaro", { viaje: nombre(caro.id), media: dinero(caro.media) }));
  if (barato) detalle.push(tr("barra.todosBarato", { viaje: nombre(barato.id), media: dinero(barato.media) }));
  const otras = filas.length - suyas.length;
  if (otras) detalle.push(tr(otras === 1 ? "barra.todosOtraUno" : "barra.todosOtra", { n: otras }));
  return { principal, detalle };
}

// Las suscripciones que pagas en otra divisa: Netflix en dólares, iCloud en
// libras. Guardo la tasa del día que te diste de alta para decirte cuánto te
// ha subido (o bajado) solo por el cambio, sin que ellos toquen el precio.
const SUSCRIPCIONES_MAX = 12;
const NOMBRE_SUSCRIPCION_MAX = 24;
const PERIODOS_SUSCRIPCION = ["mes", "anio"];
// Por debajo de medio punto es ruido del cambio de cada día: ni sube ni baja.
const SUSCRIPCION_IGUAL = 0.005;
// Las familiares: Spotify, YouTube o Microsoft 365 llegan a seis, y alguna a más.
const SUSCRIPCION_ENTRE_MAX = 8;
// Lo que te toca a ti de cada cobro. Las de antes no lo llevan: son solo tuyas.
const tuParte = (s) => 1 / (s.entre ?? 1);

const limpiarNombreSuscripcion = (nombre) => String(nombre ?? "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_SUSCRIPCION_MAX);

function crearSuscripcion({ id, nombre, importe, divisa, to, periodo, alta, tasa, prueba, pausada, entre, hasta }) {
  const limpio = limpiarNombreSuscripcion(nombre);
  if (typeof id !== "string" || !id || !limpio) return null;
  if (!(importe > 0) || !Number.isFinite(importe) || !isValidCode(divisa) || !isValidCode(to) || divisa === to) return null;
  if (!PERIODOS_SUSCRIPCION.includes(periodo) || !esIso(alta) || !(tasa > 0) || !Number.isFinite(tasa)) return null;
  const compartida = Number.isInteger(entre) && entre >= 2 && entre <= SUSCRIPCION_ENTRE_MAX;
  const buena = {
    id, nombre: limpio, importe: Math.round(importe * 100) / 100, divisa, to, periodo, alta, tasa,
    ...(pausada === true ? { pausada } : {}), ...(compartida ? { entre } : {}),
    // La eSIM o el seguro del viaje: solo hasta la vuelta.
    ...(esIso(hasta) && hasta >= alta ? { hasta } : {}),
  };
  // El día que acaba la prueba gratis es el del primer cobro. Una fecha rota o
  // de antes del alta no vale, y la suscripción se queda como una normal.
  return esIso(prueba) && prueba > alta ? { ...buena, prueba } : buena;
}

// Mientras dura la prueba no te han cobrado nada; el último día ya sí.
const enPrueba = (s, hoyIso = hoy()) => Boolean(s?.prueba && s.prueba >= hoyIso);

function leerSuscripciones(guardado) {
  if (!Array.isArray(guardado)) return [];
  const vistos = new Set();
  return guardado.map((s) => (s && typeof s === "object" ? crearSuscripcion(s) : null))
    .filter((s) => s && !vistos.has(s.id) && vistos.add(s.id))
    .slice(0, SUSCRIPCIONES_MAX);
}

// Si ya hay una con ese nombre, es que le has cambiado el precio: la sustituyo.
function ponerSuscripcion(lista, nueva) {
  const actuales = leerSuscripciones(lista);
  const buena = crearSuscripcion(nueva ?? {});
  if (!buena) return actuales;
  const clave = normalizar(buena.nombre);
  const igual = actuales.findIndex((s) => normalizar(s.nombre) === clave);
  if (igual >= 0) return actuales.map((s, i) => (i === igual ? { ...buena, id: s.id } : s));
  if (actuales.length >= SUSCRIPCIONES_MAX) return actuales;
  return [...actuales, buena];
}

// Cambiarla por su id, que así también se le puede cambiar el nombre. Si ya hay
// otra que se llama igual, o algo no vale, la lista se queda como estaba.
function cambiarSuscripcion(lista, id, cambios) {
  const era = lista.find((s) => s.id === id);
  const buena = era && crearSuscripcion({ ...era, ...cambios, id });
  if (!buena || lista.some((s) => s.id !== id && normalizar(s.nombre) === normalizar(buena.nombre))) return lista;
  return lista.map((s) => (s.id === id ? buena : s));
}

// La ficha de cada una: su letra y un color que sale del nombre, para que sea el
// mismo siempre. Si ya lo lleva otra de antes, el siguiente libre.
const COLORES_FICHA = ["azul", "coral", "jade", "rosa", "oro", "lila"];

function fichasSuscripciones(lista) {
  const usados = [];
  return new Map(lista.map(({ id, nombre }) => {
    const letras = [...normalizar(nombre)];
    const suyo = letras.reduce((n, c) => (n * 31 + c.codePointAt(0)) % 9973, 7);
    const orden = COLORES_FICHA.map((_, i) => COLORES_FICHA[(suyo + i) % COLORES_FICHA.length]);
    const veces = (color) => usados.filter((c) => c === color).length;
    const color = orden.reduce((a, b) => (veces(b) < veces(a) ? b : a));
    usados.push(color);
    const letra = [...nombre].find((c) => /[\p{L}\p{N}]/u.test(c)) ?? [...nombre][0] ?? "?";
    return [id, { letra: letra.toLocaleUpperCase(localeActual()), color }];
  }));
}

const quitarSuscripcion = (lista, id) => leerSuscripciones(lista).filter((s) => s.id !== id);

// En pausa se queda en la lista, pero ni cuenta en los totales ni avisa.
const pausarSuscripcion = (lista, id) => leerSuscripciones(lista)
  .map((s) => (s.id === id ? crearSuscripcion({ ...s, pausada: !s.pausada }) : s));
const enMarcha = (lista) => leerSuscripciones(lista).filter((s) => !s.pausada);

// Las del viaje, pasada la vuelta, se pausan solas. En pausa no hace falta el
// día: si la vuelves a poner en marcha es que ya no es solo del viaje.
function pausarAcabadas(lista, hoyIso = hoy()) {
  const actuales = leerSuscripciones(lista);
  const acabadas = actuales.filter((s) => s.hasta && s.hasta < hoyIso);
  if (!acabadas.length) return { lista: actuales, pausadas: [] };
  return {
    lista: actuales.map((s) => (s.hasta && s.hasta < hoyIso ? crearSuscripcion({ ...s, pausada: true, hasta: undefined }) : s)),
    pausadas: acabadas.filter((s) => !s.pausada).map((s) => s.nombre),
  };
}

// Tu divisa, la de casa: la de tus gastos de viaje, que es en la que cuentas. Sin
// viajes, la de tu idioma ("es-ES" → EUR), y si no, la de abajo del par.
function tuDivisa({ viajes = [], idiomas = [], par = null, elegida = null } = {}) {
  // La que dijiste en la bienvenida manda: lo demás es adivinar.
  if (isValidCode(elegida)) return elegida;
  const veces = new Map();
  for (const g of viajes.flatMap((v) => v.gastos ?? [])) veces.set(g.to, (veces.get(g.to) ?? 0) + 1);
  const deGastos = [...veces].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (isValidCode(deGastos)) return deGastos;
  const deIdioma = idiomas.map(divisaDeIdioma).find(Boolean);
  return deIdioma ?? (isValidCode(par?.to) ? par.to : "EUR");
}

const leerDivisaCasa = (valor) => (isValidCode(valor) ? valor : null);

// La bienvenida solo al instalar. Al actualizar no, que sería salirte una
// pestaña cada vez que saco una versión.
const tocaBienvenida = (motivo) => motivo === "install";

// Si tu divisa ya está en el par de siempre no lo toco. Si no, la pongo abajo,
// que es a lo que conviertes, y arriba la que más se cruza con ella.
function parDeBienvenida(casa, par) {
  if (!isValidCode(casa) || par?.from === casa || par?.to === casa) return null;
  return { from: casa === "USD" || CERCA_DEL_EURO.includes(casa) ? "EUR" : "USD", to: casa };
}

// El ejemplo de la bienvenida: veinte de la divisa que más te vas a cruzar.
const DEMO_CANTIDAD = 20;
const divisaDeEjemplo = (casa) => (casa === "USD" ? "EUR" : "USD");

// Lo que enseña la demo del atajo. Sin tasa no hay demo: antes nada que una
// cifra inventada en un conversor.
function demoDeBienvenida(casa, rate) {
  if (!isValidCode(casa) || !(rate > 0) || !Number.isFinite(rate)) return null;
  const from = divisaDeEjemplo(casa);
  return { from, precio: textoConSimbolo(DEMO_CANTIDAD, from), convertido: textoConSimbolo(DEMO_CANTIDAD * rate, casa) };
}

// Lo nuevo de cada versión, la última arriba. Al sacar una, se añade aquí y se
// sube el número del manifest; los textos van en textos.js.
const NOVEDADES = [
  { version: "1.1.0", claves: ["novedades.bienvenida", "novedades.tema", "novedades.cobro", "novedades.qrCobro", "novedades.jetlag", "novedades.precioProducto", "novedades.tarjeta", "novedades.medidas"] },
];

const esVersion = (v) => typeof v === "string" && /^\d+(\.\d+){0,3}$/.test(v);

// Número a número: como texto, la "1.10.0" quedaría por detrás de la "1.9.0".
function compararVersiones(a, b) {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const resta = (x[i] ?? 0) - (y[i] ?? 0);
    if (resta) return Math.sign(resta);
  }
  return 0;
}

function novedadesDesde(vista, actual) {
  if (!esVersion(vista) || !esVersion(actual)) return [];
  return NOVEDADES
    .filter((n) => compararVersiones(n.version, vista) > 0 && compararVersiones(n.version, actual) <= 0)
    .sort((a, b) => compararVersiones(b.version, a.version));
}

// Qué versión doy por vista al instalar o actualizar. Recién instalada, la de
// ahora: todo es nuevo y para eso está la bienvenida. Devuelve null si ya lo sé.
function versionVistaAlInstalar({ reason, previousVersion } = {}, guardada, actual) {
  if (esVersion(guardada)) return null;
  if (reason === "install") return actual;
  if (reason === "update") return esVersion(previousVersion) ? previousVersion : actual;
  return null;
}

// Chrome deja la tecla vacía si otra extensión ya la tenía cogida.
function atajosDeBienvenida(comandos) {
  const tecla = (nombre) => (Array.isArray(comandos) ? comandos : []).find((c) => c?.name === nombre)?.shortcut || "";
  return { abrir: tecla("_execute_action"), seleccion: tecla("convertir-seleccion"), gastos: tecla("abrir-gastos") };
}

// Las zonas horarias que pone el sistema al aterrizar, con su país. Las de
// siempre de cada sitio; si la tuya no está, no aviso y ya.
const PAIS_DE_ZONA = Object.fromEntries(Object.entries({
  ES: "Europe/Madrid Atlantic/Canary Africa/Ceuta", PT: "Europe/Lisbon Atlantic/Madeira Atlantic/Azores",
  FR: "Europe/Paris", DE: "Europe/Berlin Europe/Busingen", IT: "Europe/Rome", NL: "Europe/Amsterdam", BE: "Europe/Brussels",
  AT: "Europe/Vienna", IE: "Europe/Dublin", FI: "Europe/Helsinki", GR: "Europe/Athens", LU: "Europe/Luxembourg",
  MT: "Europe/Malta", CY: "Asia/Nicosia Asia/Famagusta Europe/Nicosia", SI: "Europe/Ljubljana", SK: "Europe/Bratislava",
  EE: "Europe/Tallinn", LV: "Europe/Riga", LT: "Europe/Vilnius", HR: "Europe/Zagreb", BG: "Europe/Sofia",
  MC: "Europe/Monaco", AD: "Europe/Andorra", ME: "Europe/Podgorica", VA: "Europe/Vatican", SM: "Europe/San_Marino",
  GB: "Europe/London Europe/Belfast", CH: "Europe/Zurich", LI: "Europe/Vaduz", SE: "Europe/Stockholm", NO: "Europe/Oslo",
  DK: "Europe/Copenhagen", PL: "Europe/Warsaw", CZ: "Europe/Prague", HU: "Europe/Budapest", RO: "Europe/Bucharest",
  TR: "Europe/Istanbul Asia/Istanbul", IS: "Atlantic/Reykjavik", RS: "Europe/Belgrade", GE: "Asia/Tbilisi",
  US: "America/New_York America/Chicago America/Denver America/Los_Angeles America/Phoenix America/Anchorage "
    + "Pacific/Honolulu America/Detroit America/Indiana/Indianapolis America/Boise America/Kentucky/Louisville",
  PR: "America/Puerto_Rico", EC: "America/Guayaquil", PA: "America/Panama", SV: "America/El_Salvador",
  CA: "America/Toronto America/Vancouver America/Edmonton America/Winnipeg America/Halifax America/St_Johns "
    + "America/Regina America/Montreal",
  MX: "America/Mexico_City America/Cancun America/Tijuana America/Monterrey America/Merida America/Mazatlan "
    + "America/Chihuahua America/Hermosillo America/Bahia_Banderas",
  BR: "America/Sao_Paulo America/Manaus America/Fortaleza America/Recife America/Bahia America/Belem America/Cuiaba America/Noronha",
  AR: "America/Argentina/Buenos_Aires America/Buenos_Aires America/Argentina/Cordoba America/Argentina/Mendoza "
    + "America/Argentina/Ushuaia America/Argentina/Salta",
  CL: "America/Santiago Pacific/Easter", PE: "America/Lima", CO: "America/Bogota", UY: "America/Montevideo",
  CR: "America/Costa_Rica", DO: "America/Santo_Domingo", BO: "America/La_Paz", GT: "America/Guatemala", PY: "America/Asuncion",
  JP: "Asia/Tokyo", CN: "Asia/Shanghai Asia/Urumqi Asia/Chongqing", HK: "Asia/Hong_Kong", TW: "Asia/Taipei", KR: "Asia/Seoul",
  SG: "Asia/Singapore", MY: "Asia/Kuala_Lumpur Asia/Kuching", TH: "Asia/Bangkok", VN: "Asia/Ho_Chi_Minh Asia/Saigon",
  KH: "Asia/Phnom_Penh", ID: "Asia/Jakarta Asia/Makassar Asia/Jayapura Asia/Pontianak", PH: "Asia/Manila",
  IN: "Asia/Kolkata Asia/Calcutta", LK: "Asia/Colombo", NP: "Asia/Kathmandu Asia/Katmandu",
  IL: "Asia/Jerusalem Asia/Tel_Aviv", JO: "Asia/Amman", AE: "Asia/Dubai", QA: "Asia/Qatar", SA: "Asia/Riyadh",
  AU: "Australia/Sydney Australia/Melbourne Australia/Brisbane Australia/Perth Australia/Adelaide Australia/Hobart Australia/Darwin",
  NZ: "Pacific/Auckland Pacific/Chatham", ZA: "Africa/Johannesburg", MA: "Africa/Casablanca", EG: "Africa/Cairo",
  TN: "Africa/Tunis", KE: "Africa/Nairobi",
}).flatMap(([pais, zonas]) => zonas.split(" ").map((zona) => [zona, pais])));

// Las de fuera del BCE, que no están en DIVISA_DE_REGION.
const DIVISA_DE_MERCADO = {
  VN: "VND", AR: "ARS", MA: "MAD", PE: "PEN", CO: "COP", CL: "CLP", EG: "EGP", AE: "AED", TW: "TWD", UY: "UYU",
  CR: "CRC", DO: "DOP", TN: "TND", KE: "KES", LK: "LKR", NP: "NPR", KH: "KHR", JO: "JOD", QA: "QAR", SA: "SAR",
  GE: "GEL", RS: "RSD", BO: "BOB", GT: "GTQ", PY: "PYG",
};

function paisDeZona(zona) {
  const region = PAIS_DE_ZONA[zona];
  const divisa = region && (DIVISA_DE_REGION[region] ?? DIVISA_DE_MERCADO[region]);
  return divisa && isValidCode(divisa) ? { region, divisa } : null;
}

// Si el sistema ha cambiado de zona y la de ahora es de otra divisa, propongo
// el par de allí a la tuya. Una vez por cambio: si no le haces caso, no insiste.
// Volviendo a casa, o con el par ya puesto, no hay nada que decir.
function cambioDePais({ zona, antes, par, casa }) {
  if (!zona || zona === antes) return null;
  const ahora = paisDeZona(zona);
  const previo = paisDeZona(antes);
  if (!antes || !ahora || previo?.divisa === ahora.divisa || ahora.divisa === casa) return { guardar: zona, aviso: null };
  if (par?.from === ahora.divisa && par?.to === casa) return { guardar: zona, aviso: null };
  return { guardar: zona, aviso: { region: ahora.region, from: ahora.divisa, to: casa } };
}

function mensajeCambioDePais({ region, from, to }) {
  return {
    titulo: tr("pais.titulo", { pais: nombrePais(region), bandera: banderaDe(`x-${region}`) }),
    cuerpo: tr("pais.cuerpo", { from, to }),
  };
}

// tasas[tu divisa][la suya]: lo que vale hoy 1 de la suya en la tuya. Sin
// tasa, sale sin cifras.
function cuentaSuscripciones(lista, tasas = {}) {
  const filas = leerSuscripciones(lista).map((s) => {
    const tasa = tasas[s.to]?.[s.divisa];
    const meses = s.periodo === "mes" ? 1 : 12;
    if (!(tasa > 0)) return { ...s, alMes: null, alAnio: null, cambio: null, diferenciaAnio: null };
    const hoy = s.importe * tasa * tuParte(s);
    const antes = s.importe * s.tasa * tuParte(s);
    const cambio = hoy / antes - 1;
    return {
      ...s,
      alMes: hoy / meses,
      alAnio: (hoy * 12) / meses,
      cambio: Math.abs(cambio) < SUSCRIPCION_IGUAL ? 0 : cambio,
      // Lo que pagas de más (o de menos) al año contra lo que pagabas al darte de alta.
      diferenciaAnio: ((hoy - antes) * 12) / meses,
    };
  }).sort((a, b) => Boolean(a.pausada) - Boolean(b.pausada) || (b.alMes ?? -1) - (a.alMes ?? -1));
  // Los totales por tu divisa: si cambiaste de casa, no se mezclan.
  const totales = new Map();
  for (const f of filas) {
    if (f.alMes === null || f.pausada) continue;
    const t = totales.get(f.to) ?? { to: f.to, alMes: 0, alAnio: 0, diferenciaAnio: 0, n: 0 };
    totales.set(f.to, { ...t, alMes: t.alMes + f.alMes, alAnio: t.alAnio + f.alAnio, diferenciaAnio: t.diferenciaAnio + f.diferenciaAnio, n: t.n + 1 });
  }
  return { filas, totales: [...totales.values()].sort((a, b) => b.n - a.n) };
}

// El tope al mes. Con una a medio escribir en el formulario (o la que cambias,
// que entonces la de antes no cuenta) dice también cómo quedaría con ella.
// Las anuales entran repartidas entre doce, como en el total de arriba.
function cuentaTopeSubs(lista, tasas, tope, nueva = null) {
  const t = leerTopeAnio(tope);
  if (!t) return null;
  const centimos = (n) => Math.round(n * 100) / 100;
  const suyas = leerSuscripciones(lista).filter((s) => s.id !== nueva?.id);
  const gastado = centimos(cuentaSuscripciones(suyas, tasas).totales.find((x) => x.to === t.to)?.alMes ?? 0);
  const tasa = tasas?.[t.to]?.[nueva?.divisa];
  const suma = nueva?.importe > 0 && tasa > 0
    ? centimos((nueva.importe * tasa * tuParte(nueva)) / (nueva.periodo === "anio" ? 12 : 1)) : 0;
  const queda = centimos(t.importe - gastado - suma);
  return { to: t.to, tope: t.importe, gastado, suma, queda, tono: queda < 0 ? "pasas" : queda < t.importe * 0.1 ? "justo" : "" };
}

// ¿Compensa pagarla al año? Lo que ahorras, y el mes en que lo pagado mes a mes
// ya pasa del año entero: si la vas a tener menos, mejor al mes.
function compensaAnual(alMes, alAnio) {
  if (!(alMes > 0) || !(alAnio > 0) || !Number.isFinite(alMes) || !Number.isFinite(alAnio)) return null;
  const doce = Math.round(alMes * 1200);
  const ahorro = (doce - Math.round(alAnio * 100)) / 100;
  const meses = Math.floor(Math.round(alAnio * 100) / Math.round(alMes * 100)) + 1;
  return { ahorro, pct: ahorro / (doce / 100), meses: ahorro > 0 ? meses : null };
}

// Si solo por el cambio una suscripción te sale un 5 % más cara que al darte de
// alta, aviso. Una vez cada vez que lo pasa: si vuelve a bajar, se rearma.
const SUBIDA_SUSCRIPCION = 0.05;

function subidasSuscripciones(lista, tasas = {}, avisadas = []) {
  const { filas } = cuentaSuscripciones(lista, tasas);
  const ya = new Set(Array.isArray(avisadas) ? avisadas : []);
  const suben = filas.filter((f) => !f.pausada && f.cambio !== null && f.cambio >= SUBIDA_SUSCRIPCION);
  // Sin tasa hoy (o en pausa) no sé si bajó: me la guardo como estaba.
  const sinSaber = filas.filter((f) => (f.cambio === null || f.pausada) && ya.has(f.id));
  return {
    nuevas: suben.filter((f) => !ya.has(f.id)),
    avisadas: [...suben, ...sinSaber].map((f) => f.id),
  };
}

function mensajeSubidas(nuevas) {
  const dinero = (n, to) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${to}`;
  const pct = (n) => numeros({ style: "percent", maximumFractionDigits: 1 }).format(n);
  if (nuevas.length === 1) {
    const [f] = nuevas;
    const meses = f.periodo === "mes" ? 1 : 12;
    return {
      titulo: tr("subida.titulo", { nombre: f.nombre, pct: pct(f.cambio) }),
      cuerpo: tr("subida.cuerpo", {
        importe: dinero(f.importe * tuParte(f), f.divisa),
        hoy: dinero(f.alMes * meses, f.to),
        antes: dinero(f.importe * f.tasa * tuParte(f), f.to),
        anio: dinero(f.diferenciaAnio, f.to),
      }),
    };
  }
  const divisas = new Set(nuevas.map((f) => f.to));
  const lista = nuevas.map((f) => `${f.nombre} +${pct(f.cambio)}`).join(" · ");
  const anio = divisas.size === 1 ? nuevas.reduce((suma, f) => suma + f.diferenciaAnio, 0) : null;
  return {
    titulo: tr("subida.tituloVarias", { n: nuevas.length }),
    cuerpo: anio === null ? lista : `${lista}. ${tr("subida.alAnio", { anio: dinero(anio, [...divisas][0]) })}`,
  };
}

// El día de alta es el primer cobro: luego cada mes, o cada año, ese mismo día.
// En los meses cortos, el último: la que empezó un 31 cobra el 30 de noviembre.
function proximoCobro(s, hoyIso = hoy()) {
  const [a, m, d] = (s.prueba ?? s.alta).split("-").map(Number);
  const paso = s.periodo === "anio" ? 12 : 1;
  for (let n = 0; ; n += paso) {
    const ultimo = new Date(a, m + n, 0).getDate();
    const iso = isoLocal(new Date(a, m - 1 + n, Math.min(d, ultimo)));
    if (iso >= hoyIso) return iso;
  }
}

// Lo que llevas pagado desde el alta, en su divisa y solo tu parte. Todos al
// precio de ahora: si te lo subieron por el camino, eso no lo sé. El de hoy aún no, como en el mes.
function pagadoSuscripcion(s, hoyIso = hoy()) {
  if (!s || s.pausada) return null;
  let n = 0;
  for (let cobro = proximoCobro(s, "0000-01-01"); cobro < hoyIso; cobro = proximoCobro(s, sumarDiasIso(cobro, 1))) n += 1;
  return n ? { n, importe: Math.round(n * s.importe * tuParte(s) * 100) / 100, divisa: s.divisa, desde: s.prueba ?? s.alta } : null;
}

// Los cobros al calendario: uno que se repite por suscripción, con aviso la
// víspera a las nueve, como la notificación. Del 29 en adelante, el último día
// que tenga el mes, igual que proximoCobro: un BYMONTHDAY=31 se saltaría febrero.
const AVISO_COBRO_ICS = "-PT15H";

function reglaCobro(s) {
  const [, m, d] = (s.prueba ?? s.alta).split("-").map(Number);
  const dias = d >= 29 ? `BYMONTHDAY=${Array.from({ length: d - 27 }, (_, i) => 28 + i).join(",")};BYSETPOS=-1` : `BYMONTHDAY=${d}`;
  return s.periodo === "anio" ? `RRULE:FREQ=YEARLY;BYMONTH=${m};${dias}` : `RRULE:FREQ=MONTHLY;${dias}`;
}

function calendarioSuscripciones(lista, tasas = {}, { ahora = Date.now() } = {}) {
  const filas = cuentaSuscripciones(enMarcha(lista), tasas).filas;
  if (!filas.length) return null;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sello = new Date(ahora).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lineas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ConversorDivisas//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const s of filas) {
    const primero = s.prueba ?? s.alta;
    const titulo = tr("calendario.cobro", { nombre: s.nombre, importe: `${dinero.format(s.importe)} ${s.divisa}` });
    const tuyo = s.alMes === null ? null : s.alMes * (s.periodo === "mes" ? 1 : 12);
    lineas.push(
      "BEGIN:VEVENT",
      `UID:suscripcion-${s.id}@conversordivisas`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${fechaIcs(primero)}`,
      `DTEND;VALUE=DATE:${fechaIcs(diaSiguiente(primero))}`,
      reglaCobro(s),
      `SUMMARY:${textoIcs(titulo)}`,
      `DESCRIPTION:${textoIcs(tuyo === null ? tr("calendario.cobroNota") : tr(s.entre ? "calendario.cobroNotaParte" : "calendario.cobroNotaTuya", { valor: `${dinero.format(tuyo)} ${s.to}`, n: s.entre }))}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${textoIcs(titulo)}`, `TRIGGER;RELATED=START:${AVISO_COBRO_ICS}`, "END:VALARM",
      "END:VEVENT",
    );
  }
  lineas.push("END:VCALENDAR");
  return `${lineas.map(plegarIcs).join("\r\n")}\r\n`;
}

// Los cobros de este mes, día a día, y lo que queda por pagar. El de hoy aún
// cuenta como pendiente, que no sé a qué hora pasan el cargo.
function cobrosDelMes(lista, tasas = {}, hoyIso = hoy()) {
  const mes = hoyIso.slice(0, 7);
  const [a, m] = mes.split("-").map(Number);
  const cobros = cuentaSuscripciones(enMarcha(lista), tasas).filas
    .map((s) => ({ id: s.id, nombre: s.nombre, to: s.to, cobro: proximoCobro(s, `${mes}-01`), prueba: s.prueba, tuyo: s.alMes === null ? null : s.alMes * (s.periodo === "mes" ? 1 : 12) }))
    .filter((s) => s.cobro.startsWith(mes))
    .sort((x, y) => x.cobro.localeCompare(y.cobro));
  if (!cobros.length) return null;
  const dias = new Map();
  for (const c of cobros) dias.set(c.cobro, [...(dias.get(c.cobro) ?? []), c]);
  // En la divisa de la mayoría: si cambiaste de casa, no mezclo las dos.
  const suma = (los) => sumarPorDivisa(los.filter((c) => c.tuyo !== null).map((c) => ({ to: c.to, valor: c.tuyo })));
  const [principal] = suma(cobros);
  const total = (los) => suma(los).find((t) => t.to === principal?.to)?.total ?? 0;
  return {
    dias: new Date(a, m, 0).getDate(),
    hoy: Number(hoyIso.slice(8)),
    puntos: [...dias].map(([iso, los]) => ({
      iso, dia: Number(iso.slice(8)), cobros: los,
      estado: iso < hoyIso ? "pagado" : iso === hoyIso ? "hoy" : "falta",
      prueba: los.some((c) => c.prueba === iso),
    })),
    to: principal?.to ?? null,
    queda: principal ? total(cobros.filter((c) => c.cobro >= hoyIso)) : null,
    total: principal ? principal.total : null,
    pendientes: cobros.filter((c) => c.cobro >= hoyIso).length,
  };
}

// Los doce meses que vienen, con el de ahora entero: el mes de las anuales se ve
// venir. Al cambio de hoy, solo tu parte y solo en la divisa de la mayoría.
function cobrosDelAnio(lista, tasas = {}, hoyIso = hoy()) {
  const { filas, totales } = cuentaSuscripciones(enMarcha(lista), tasas);
  const to = totales[0]?.to;
  if (!to) return null;
  const suyas = filas.filter((s) => s.to === to && s.alMes !== null);
  const [a, m] = hoyIso.split("-").map(Number);
  const meses = Array.from({ length: 12 }, (_, i) => {
    const mes = isoLocal(new Date(a, m - 1 + i, 1)).slice(0, 7);
    const cobros = suyas.filter((s) => proximoCobro(s, `${mes}-01`).startsWith(mes))
      .map((s) => ({ id: s.id, nombre: s.nombre, anual: s.periodo === "anio", valor: s.periodo === "anio" ? s.alAnio : s.alMes }))
      .sort((x, y) => y.valor - x.valor);
    const suma = (los) => los.reduce((t, c) => t + c.valor, 0);
    return { mes, total: suma(cobros), anual: suma(cobros.filter((c) => c.anual)), cobros };
  });
  const max = Math.max(...meses.map((x) => x.total));
  return max > 0 ? { meses, to, max, caro: meses.findIndex((x) => x.total === max), total: meses.reduce((t, x) => t + x.total, 0) } : null;
}

// Sin tocar nada, el mes más caro; con todos iguales no hay ninguno que señalar.
function textoCobrosAnio(r, i = null) {
  if (!r) return "";
  const dinero = (n) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${r.to}`;
  const nombre = (x) => fechas({ month: "long" }).format(new Date(...x.mes.split("-").map((n, k) => n - k), 1));
  if (i === null && r.meses.every((x) => Math.abs(x.total - r.max) < 0.01)) return tr("cobrosAnio.iguales", { total: dinero(r.max) });
  const mes = r.meses[i ?? r.caro];
  if (!mes.cobros.length) return tr("cobrosAnio.nada", { mes: nombre(mes) });
  const que = mes.cobros.slice(0, 2).map((c) => c.nombre).join(", ") + (mes.cobros.length > 2 ? ` +${mes.cobros.length - 2}` : "");
  return tr(i === null ? "cobrosAnio.caro" : "cobrosAnio.mes", { mes: nombre(mes), total: dinero(mes.total), que });
}

// "cd suscripciones": lo que pagas al mes en tu divisa y lo próximo que te cobran.
const esSuscripcionesBarra = (texto) => /^\s*(suscripci[oó]n(es)?|subs?|subscriptions?)\s*$/i.test(String(texto ?? ""));

function resumenSuscripcionesBarra(lista, tasas = {}, hoyIso = hoy()) {
  const activas = enMarcha(lista);
  if (!activas.length) return { principal: tr(leerSuscripciones(lista).length ? "barra.subsPausadas" : "barra.subsNada"), detalle: [] };
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const [total] = cuentaSuscripciones(activas, tasas).totales;
  const principal = total
    ? tr(total.n === 1 ? "barra.subsUna" : "barra.subs", { mes: `${dinero(total.alMes)} ${total.to}`, n: total.n })
    : tr(activas.length === 1 ? "barra.subsSinTasaUna" : "barra.subsSinTasa", { n: activas.length });
  // Las que cobran el mismo día, juntas; el importe solo si es una.
  const cuando = activas.map((s) => ({ s, dia: proximoCobro(s, hoyIso) })).sort((a, b) => a.dia.localeCompare(b.dia));
  const mismoDia = cuando.filter((c) => c.dia === cuando[0].dia);
  const { s, dia } = cuando[0];
  const cuandoEs = dia === hoyIso ? tr("dia.hoy") : dia === sumarDiasIso(hoyIso, 1) ? tr("dia.manana") : fechaCorta(dia, Number(hoyIso.slice(0, 4)));
  const nombres = new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(mismoDia.map((c) => c.s.nombre));
  const proximo = mismoDia.length === 1 && s.prueba === dia
    ? tr("barra.subsPrueba", { nombre: s.nombre, dia: cuandoEs.toLocaleLowerCase(localeActual()) })
    : tr("barra.subsProximo", { nombres, dia: cuandoEs.toLocaleLowerCase(localeActual()), importe: mismoDia.length === 1 ? ` (${dinero(s.importe)} ${s.divisa})` : "" });
  return { principal, detalle: [proximo, ...(total ? [tr("barra.subsAnio", { anio: `${dinero(total.alAnio)} ${total.to}` })] : [])] };
}

// Como lo pendiente, a las nueve. El día antes, para que no te pille; y si ese
// día no abriste Chrome, el mismo día del cobro.
const SUSCRIPCION_HORA = 9;
const claveCobro = (s, fecha) => `${s.id}:${fecha}`;

// Para cancelar una prueba a veces hay que entrar, buscar el botón, que te
// manden un correo… La víspera puede ser tarde: aviso también tres días antes.
const PRUEBA_AVISO_DIAS = 3;
const claveAntesDePrueba = (s) => `${s.id}:${s.prueba}:antes`;
// Las de al año se renuevan solas y la víspera ya no da tiempo a pensarlo: un
// mes antes, que es lo que suelen pedir para cancelar sin pagar el siguiente.
const RENUEVA_AVISO_DIAS = 30;
const claveRenueva = (s) => `${s.id}:${s.cobro}:renueva`;
// La víspera de volver, para cancelar la eSIM antes de que se renueve.
const claveFin = (s) => `${s.id}:${s.hasta}:fin`;

function tocaCobrar(lista, avisados, ahora = new Date()) {
  if (ahora.getHours() < SUSCRIPCION_HORA) return null;
  const hoyIso = isoLocal(ahora);
  const dia = (n) => isoLocal(new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + n));
  const manana = dia(1);
  const ya = new Set(Array.isArray(avisados) ? avisados : []);
  const todas = enMarcha(lista).map((s) => ({ ...s, cobro: proximoCobro(s, hoyIso) }));
  const cobros = todas.filter((s) => (s.cobro === hoyIso || s.cobro === manana) && !ya.has(claveCobro(s, s.cobro)));
  const antes = todas.filter((s) => s.prueba === s.cobro && s.cobro > manana && s.cobro <= dia(PRUEBA_AVISO_DIAS)
    && !ya.has(claveAntesDePrueba(s)));
  const juntos = [...cobros, ...antes.map((s) => ({ ...s, clave: claveAntesDePrueba(s) }))];
  if (juntos.length) return juntos;
  const acaban = todas.filter((s) => (s.hasta === manana || s.hasta === hoyIso) && !ya.has(claveFin(s)))
    .map((s) => ({ ...s, fin: true, clave: claveFin(s) }));
  if (acaban.length) return acaban;
  // Las renovaciones van aparte, en su propio aviso: mezcladas con "mañana te
  // cobran" no se entenderían. Si coinciden, salen a la siguiente vuelta.
  const renuevan = todas.filter((s) => s.periodo === "anio" && s.prueba !== s.cobro && s.cobro > manana && s.cobro <= dia(RENUEVA_AVISO_DIAS)
    && !ya.has(claveRenueva(s))).map((s) => ({ ...s, renueva: true, clave: claveRenueva(s) }));
  return renuevan.length ? renuevan : null;
}

// Solo las claves de las que siguen ahí y no han pasado, que la lista no crezca.
function avisadosCobros(avisados, lista, cobros, hoyIso = hoy()) {
  const vivas = new Set(leerSuscripciones(lista).map((s) => s.id));
  const siguen = (Array.isArray(avisados) ? avisados : []).filter((c) => vivas.has(c.split(":")[0]) && c.split(":")[1] >= hoyIso);
  return [...new Set([...siguen, ...cobros.map((s) => s.clave ?? claveCobro(s, s.cobro))])];
}

function mensajeRenuevan(renuevan, enTuya, hoyIso) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fecha = (iso) => fechas({ day: "numeric", month: "long" }).format(new Date(`${iso}T12:00`));
  if (renuevan.length === 1) {
    const [s] = renuevan;
    const tuyo = enTuya(s);
    const importe = `${dinero.format(s.importe)} ${s.divisa}`;
    return {
      titulo: tr("suscripciones.renueva.titulo", { nombre: s.nombre, n: diasHasta(s.cobro, hoyIso) - 1 }),
      cuerpo: tr("suscripciones.renueva.cuerpo", {
        fecha: fecha(s.cobro), importe: tuyo === null ? importe : tr("suscripciones.cobro.cuanto", { importe, tuyo: `${dinero.format(tuyo)} ${s.to}` }),
      }),
    };
  }
  return {
    titulo: tr("suscripciones.renueva.varias", { n: renuevan.length }),
    cuerpo: `${renuevan.map((s) => `${s.nombre} (${fecha(s.cobro)})`).join(", ")}. ${tr("suscripciones.renueva.cancelar")}`,
  };
}

// "Vuelves mañana: cancela Airalo". Si sé cuándo cobra la siguiente, lo digo, que
// es lo que te vas a ahorrar.
function mensajeFin(acaban, enTuya, hoyIso) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const cuando = acaban.every((s) => s.hasta === hoyIso) ? "hoy" : "manana";
  if (acaban.length > 1) {
    return { titulo: tr(`suscripciones.fin.${cuando}Varias`, { nombres: acaban.map((s) => s.nombre).join(", ") }), cuerpo: tr("suscripciones.fin.cuerpoVarias") };
  }
  const [s] = acaban;
  const tuyo = enTuya(s);
  const importe = `${dinero.format(s.importe)} ${s.divisa}`;
  const siguiente = proximoCobro(s, sumarDiasIso(s.hasta, 1));
  return {
    titulo: tr(`suscripciones.fin.${cuando}`, { nombre: s.nombre }),
    cuerpo: tr("suscripciones.fin.cuerpo", {
      fecha: fechas({ day: "numeric", month: "long" }).format(new Date(`${siguiente}T12:00`)),
      importe: tuyo === null ? importe : tr("suscripciones.cobro.cuanto", { importe, tuyo: `${dinero.format(tuyo)} ${s.to}` }),
    }),
  };
}

// "Mañana te cobra Netflix: 15,49 USD ≈ 14,20 EUR". Con lo de hoy si lo tengo; sin
// tasa, solo lo de allí, que es lo que te van a cobrar seguro.
function mensajeCobros(cobros, tasas = {}, hoyIso = hoy()) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const cuando = cobros.every((s) => s.cobro === hoyIso) ? "hoy" : "manana";
  const enTuya = (s) => {
    const tasa = tasas[s.to]?.[s.divisa];
    return tasa > 0 ? s.importe * tasa : null;
  };
  if (cobros.every((s) => s.renueva)) return mensajeRenuevan(cobros, enTuya, hoyIso);
  if (cobros.every((s) => s.fin)) return mensajeFin(cobros, enTuya, hoyIso);
  if (cobros.length === 1) {
    const [s] = cobros;
    const tuyo = enTuya(s);
    const importe = `${dinero.format(s.importe)} ${s.divisa}`;
    if (s.prueba === s.cobro) {
      const faltan = diasHasta(s.cobro, hoyIso) - 1;
      return {
        titulo: faltan === 0 ? tr("suscripciones.prueba.hoy", { nombre: s.nombre })
          : faltan === 1 ? tr("suscripciones.prueba.manana", { nombre: s.nombre })
            : tr("suscripciones.prueba.dias", { nombre: s.nombre, n: faltan }),
        cuerpo: tr("suscripciones.prueba.cuerpo", { importe: tuyo === null ? importe : tr("suscripciones.cobro.cuanto", { importe, tuyo: `${dinero.format(tuyo)} ${s.to}` }) }),
      };
    }
    return {
      titulo: tr(`suscripciones.cobro.${cuando}`, { nombre: s.nombre }),
      cuerpo: tuyo === null ? importe : tr("suscripciones.cobro.cuanto", { importe, tuyo: `${dinero.format(tuyo)} ${s.to}` }),
    };
  }
  const nombres = cobros.map((s) => s.nombre).join(", ");
  const tuyos = cobros.map(enTuya);
  const divisas = new Set(cobros.map((s) => s.to));
  const suma = tuyos.every((t) => t !== null) && divisas.size === 1 ? tuyos.reduce((a, b) => a + b, 0) : null;
  return {
    titulo: tr(`suscripciones.cobro.${cuando}Varias`, { n: cobros.length }),
    cuerpo: suma === null ? nombres : `${nombres} · ${tr("suscripciones.cobro.suma", { tuyo: `${dinero.format(suma)} ${[...divisas][0]}` })}`,
  };
}

// Cuatro caben en dos filas de la pestaña sin que el popup crezca.
const AVISOS_MAX = 4;

// El sentido sale solo: si pides un valor por encima de lo que vale ahora es
// que esperas que suba, y al revés. Así no hay que elegirlo en ningún sitio.
// Comparo con la tasa como se ve, a cuatro decimales: si no, con la tasa real
// en 0,70049 y el campo en 0,7005, decía "sube de" lo que ya estaba ahí.
function sentidoAviso(umbral, rate) {
  if (typeof umbral !== "number" || typeof rate !== "number") return null;
  const vista = Math.round(rate * 1e4) / 1e4;
  if (umbral === vista) return null;
  return umbral > vista ? "sube" : "baja";
}

function crearAviso(from, to, umbral, rate, id) {
  const sentido = sentidoAviso(umbral, rate);
  if (!isValidCode(from) || !isValidCode(to) || from === to || !sentido || !(umbral > 0)) return null;
  return { id, from, to, sentido, umbral };
}

// Desde el historial: que te avise si vuelve a la tasa de aquella conversión.
// Con cinco cifras, que a cuatro decimales el yen al euro (0,005779) se quedaría
// en 0,0058. Si hoy ya está ahí, no hay aviso.
function avisoDeConversion(entrada, tasaHoy, id) {
  if (!(entrada?.cantidad > 0) || !(entrada?.resultado > 0)) return null;
  const umbral = Number((entrada.resultado / entrada.cantidad).toPrecision(5));
  return crearAviso(entrada.from, entrada.to, umbral, tasaHoy, id);
}

// "2 %" es que se mueva para cualquier lado; con signo, "+2 %" o "-1 %", solo
// hacia ese. Más de un 50 % en una divisa de las del BCE no pasa.
const AVISO_PCT_MAX = 50;

function leerPorcentajeAviso(texto) {
  const m = String(texto ?? "").trim().match(/^([+\-−]?)\s*(\d+(?:[.,]\d+)?)\s*%$/);
  if (!m) return null;
  const pct = Number(m[2].replace(",", "."));
  if (!(pct > 0) || pct > AVISO_PCT_MAX) return null;
  return { pct, signo: m[1] === "+" ? 1 : m[1] ? -1 : 0 };
}

// Con signo es un aviso de los de siempre, con la tasa ya calculada. Sin él
// guardo la de ahora y el porcentaje, y salta en cuanto se aleje eso.
function crearAvisoPorcentaje(from, to, { pct, signo }, rate, id) {
  if (!(rate > 0)) return null;
  if (signo !== 0) return crearAviso(from, to, rate * (1 + (signo * pct) / 100), rate, id);
  if (!isValidCode(from) || !isValidCode(to) || from === to || !(pct > 0) || pct > AVISO_PCT_MAX) return null;
  return { id, from, to, sentido: "mueve", umbral: rate, pct };
}

// Una compra es un aviso que baja: "180 USD por menos de 160 EUR" es que la
// tasa baje de 160/180. Guardo el precio y el máximo para el mensaje, que
// dividido y vuelto a multiplicar salía 159,99.
// "Avísame si marca su mejor tasa en tres meses". El umbral es el máximo de
// los días anteriores; el último es el de ahora, y con él nunca lo superaría.
const AVISO_MEJOR_DIAS = 90;
// Con menos de un mes de datos, "la mejor en tres meses" sería mentira.
const AVISO_MEJOR_MINIMO = 20;

function techoDeSerie(valores) {
  const buenos = (valores ?? []).filter((v) => Number.isFinite(v) && v > 0);
  return buenos.length < AVISO_MEJOR_MINIMO ? null : Math.max(...buenos.slice(0, -1));
}

function crearAvisoMejor(from, to, techo, rate, id) {
  if (!isValidCode(from) || !isValidCode(to) || from === to || !(techo > 0) || !(rate > 0) || rate >= techo) return null;
  return { id, from, to, sentido: "mejor", umbral: techo };
}

// El pico se va saliendo de los tres meses, así que el umbral se recalcula.
const ponerTechos = (avisos, techos) => avisos.map((a) => (a.sentido === "mejor" && techos[a.id] ? { ...a, umbral: techos[a.id] } : a));

function crearCompra(from, to, precio, maximo, rate, id) {
  if (!isValidCode(from) || !isValidCode(to) || from === to) return null;
  if (!(precio > 0) || !(maximo > 0) || !(rate > 0)) return null;
  if (maximo >= Math.round(precio * rate * 100) / 100) return null;
  return { id, from, to, sentido: "baja", umbral: maximo / precio, precio, maximo };
}

const esAvisoMueve = (a) => a.sentido === "mueve" && typeof a.pct === "number" && a.pct > 0 && a.pct <= AVISO_PCT_MAX;

// Los avisos de antes no traen precio; si lo traen, que esté entero.
const compraBien = (a) => !("precio" in a)
  || (a.sentido === "baja" && typeof a.precio === "number" && a.precio > 0 && typeof a.maximo === "number" && a.maximo > 0);

function leerAvisos(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado
    .filter((a) => a && typeof a.id === "string" && isValidCode(a.from) && isValidCode(a.to)
      && (a.sentido === "sube" || a.sentido === "baja" || a.sentido === "mejor" || esAvisoMueve(a)) && typeof a.umbral === "number" && a.umbral > 0
      && compraBien(a))
    // Una fecha rota no tira el aviso: se queda sin caducidad, como los de antes.
    .map(({ hasta, ...a }) => (esIso(hasta) ? { ...a, hasta } : a))
    .slice(0, AVISOS_MAX);
}

// Un aviso puede durar solo hasta un día ("hasta que vuelva del viaje"). Ese
// día aún vale; al siguiente se quita sin avisar, que ya no te sirve.
function conCaducidad(aviso, hasta, hoyIso = hoy()) {
  if (!aviso || !esIso(hasta) || hasta < hoyIso) return aviso;
  return { ...aviso, hasta };
}

function quitarCaducados(avisos, hoyIso = hoy()) {
  const siguen = [];
  const caducados = [];
  for (const a of avisos) (a.hasta && a.hasta < hoyIso ? caducados : siguen).push(a);
  return { siguen, caducados };
}

const textoHasta = (hasta) => tr("avisos.hasta", { dia: fechaCorta(hasta) });

// El margen es para que un 2 % justo no se quede en 1,99999 por los decimales.
const movimiento = (aviso, rate) => rate / aviso.umbral - 1;

function avisoCumplido(aviso, rate) {
  if (typeof rate !== "number") return false;
  if (aviso.sentido === "mueve") return Math.abs(movimiento(aviso, rate)) >= aviso.pct / 100 - 1e-9;
  // Igualar el máximo no es superarlo: si no, saltaría con la tasa de siempre.
  if (aviso.sentido === "mejor") return rate > aviso.umbral;
  return aviso.sentido === "sube" ? rate >= aviso.umbral : rate <= aviso.umbral;
}

// tasas va por base: { EUR: { USD: 1.13, … } }. Los que no tienen tasa (la
// petición de esa base falló) se quedan esperando a la próxima vuelta.
function repartirAvisos(avisos, tasas) {
  const cumplidos = [];
  const pendientes = [];
  for (const aviso of avisos) {
    const rate = tasas?.[aviso.from]?.[aviso.to];
    if (avisoCumplido(aviso, rate)) cumplidos.push({ aviso, rate });
    else pendientes.push(aviso);
  }
  return { cumplidos, pendientes };
}

// Solo sé la tasa del par que tienes puesto. Con el par dado la vuelta también
// vale: el aviso EUR→USD se mira con 1/rate.
function faltaParaAviso(aviso, { from, to }, rate) {
  if (!(rate > 0)) return null;
  const suya = aviso.from === from && aviso.to === to ? rate
    : aviso.from === to && aviso.to === from ? 1 / rate : null;
  if (suya === null) return null;
  if (aviso.sentido === "mueve") return Math.max(aviso.pct / 100 - Math.abs(movimiento(aviso, suya)), 0);
  const falta = aviso.sentido === "sube" || aviso.sentido === "mejor" ? aviso.umbral / suya - 1 : 1 - aviso.umbral / suya;
  return Math.max(falta, 0);
}

// Los que ya saltaron, para acordarte de cuándo llegó a donde querías. Los
// últimos cinco, el más nuevo arriba: más es historia y no cabe en la pestaña.
const SALTADOS_MAX = 5;

function apuntarSaltados(saltados, cumplidos, ahora = Date.now()) {
  const nuevos = (cumplidos ?? []).filter(({ rate }) => rate > 0).map(({ aviso, rate }) => ({
    id: aviso.id, from: aviso.from, to: aviso.to, sentido: aviso.sentido, umbral: aviso.umbral,
    ...(aviso.precio ? { precio: aviso.precio, maximo: aviso.maximo } : {}),
    tasa: rate, cuando: ahora,
  }));
  return [...nuevos, ...leerSaltados(saltados)].slice(0, SALTADOS_MAX);
}

function leerSaltados(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado
    .filter((s) => s && typeof s.id === "string" && isValidCode(s.from) && isValidCode(s.to)
      && typeof s.tasa === "number" && s.tasa > 0 && typeof s.umbral === "number" && Number.isFinite(s.cuando))
    .slice(0, SALTADOS_MAX);
}

// "EUR → USD llegó a 1,1503 · 3 nov". El de compra dice lo que costó, que es
// lo que pediste, y el de la mejor tasa lo dice tal cual.
function textoSaltado(s, anoActual = new Date().getFullYear()) {
  const dia = fechaCorta(isoLocal(new Date(s.cuando)), anoActual);
  if (s.precio) {
    const dinero = (n, code) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${code}`;
    return tr("saltados.compra", { precio: dinero(s.precio, s.from), cuesta: dinero(s.precio * s.tasa, s.to), dia });
  }
  const clave = s.sentido === "mejor" ? "saltados.mejor" : "saltados.llego";
  return tr(clave, { from: s.from, to: s.to, tasa: tasaLarga(s.tasa), dia });
}

// Las rayas de tus avisos en el gráfico del par, también si lo tienes dado la
// vuelta (entonces la tasa es 1/umbral). El de "2 %" son dos, una a cada lado.
// Si cae fuera de lo que enseña el gráfico, va pegada al borde con una flecha.
function avisosEnGrafico(avisos, { from, to }, rate, escala) {
  if (!Array.isArray(escala) || escala.length < 2) return [];
  const y = alturaEn(escala);
  const min = Math.min(...escala);
  const max = Math.max(...escala);
  const rayas = [];
  for (const aviso of avisos ?? []) {
    const recto = aviso.from === from && aviso.to === to;
    if (!recto && !(aviso.from === to && aviso.to === from)) continue;
    const umbrales = aviso.sentido === "mueve"
      ? [aviso.umbral * (1 + aviso.pct / 100), aviso.umbral * (1 - aviso.pct / 100)]
      : [aviso.umbral];
    for (const umbral of umbrales) {
      const valor = recto ? umbral : 1 / umbral;
      const fuera = valor > max ? "arriba" : valor < min ? "abajo" : null;
      rayas.push({
        id: aviso.id,
        valor,
        y: fuera === "arriba" ? 0 : fuera === "abajo" ? 28 : y(valor),
        fuera,
        falta: faltaParaAviso(aviso, { from, to }, rate),
      });
    }
  }
  return rayas;
}

// La curva del último mes para la imagen de la notificación: dónde va cada
// punto, la raya del aviso y el de ahora, que es el que lo ha hecho saltar.
// Las rayas cuentan para la escala, que si no la del aviso caería fuera.
function curvaDelAviso(puntos, aviso, rate, { ancho, alto, margen = 0 }) {
  const valores = (puntos ?? []).map((p) => p.valor).filter((v) => v > 0);
  if (rate > 0 && valores.at(-1) !== rate) valores.push(rate);
  if (valores.length < 2) return null;
  const umbrales = aviso.sentido === "mueve"
    ? [aviso.umbral * (1 + aviso.pct / 100), aviso.umbral * (1 - aviso.pct / 100)]
    : [aviso.umbral];
  const todos = [...valores, ...umbrales.filter((u) => u > 0)];
  const bajo = Math.min(...todos);
  const alto_ = Math.max(...todos);
  const holgura = (alto_ - bajo) * 0.12 || alto_ * 0.01;
  const min = bajo - holgura;
  const max = alto_ + holgura;
  const y = (v) => margen + (1 - (v - min) / (max - min)) * (alto - 2 * margen);
  const x = (i) => margen + (i / (valores.length - 1)) * (ancho - 2 * margen);
  const trazo = valores.map((v, i) => ({ x: x(i), y: y(v) }));
  return {
    trazo,
    rayas: umbrales.filter((u) => u > 0).map((u) => ({ valor: u, y: y(u) })),
    ultimo: trazo.at(-1),
    sube: valores.at(-1) >= valores[0],
  };
}

// Lo que lleva recorrido, para rellenar la pastilla: a un 5 % o más está
// vacía, que más lejos ya no es "a punto de saltar" sino esperar.
const cercaniaAviso = (falta) => Math.min(Math.max(1 - falta / 0.05, 0), 1);

// Por debajo de una décima "0,0 %" parece un fallo, mejor decir que está al caer.
function textoFalta(falta) {
  if (falta < 0.0005) return tr("avisos.casi");
  const pct = numeros({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(falta);
  return tr("avisos.falta", { pct });
}

function mensajeAviso(aviso, rate) {
  if (aviso.precio) {
    const dinero = (n, code) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${code}`;
    return {
      titulo: tr("avisos.notiCompraTitulo", { precio: dinero(aviso.precio, aviso.from), cuesta: dinero(aviso.precio * rate, aviso.to) }),
      cuerpo: tr("avisos.notiCompra", { maximo: dinero(aviso.maximo, aviso.to) }),
    };
  }
  if (aviso.sentido === "mueve") {
    const cambio = movimiento(aviso, rate);
    const pct = numeros({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(cambio));
    return {
      titulo: tr("avisos.notiTitulo", { from: aviso.from, tasa: tasaLarga(rate), to: aviso.to }),
      cuerpo: tr(cambio > 0 ? "avisos.notiMueveSube" : "avisos.notiMueveBaja", { pct, umbral: tasaLarga(aviso.umbral) }),
    };
  }
  if (aviso.sentido === "mejor") {
    return {
      titulo: tr("avisos.notiTitulo", { from: aviso.from, tasa: tasaLarga(rate), to: aviso.to }),
      cuerpo: tr("avisos.notiMejor", { umbral: tasaLarga(aviso.umbral) }),
    };
  }
  return {
    titulo: tr("avisos.notiTitulo", { from: aviso.from, tasa: tasaLarga(rate), to: aviso.to }),
    cuerpo: tr(aviso.sentido === "sube" ? "avisos.notiSube" : "avisos.notiBaja", { umbral: tasaLarga(aviso.umbral) }),
  };
}

// 0 vas bien, 1 pasado el 80 %, 2 pasado del todo.
const nivelPresupuesto = (fraccion) => (fraccion > 1 ? 2 : fraccion >= PRESUPUESTO_JUSTO ? 1 : 0);

// Lo avisado va atado al importe y la divisa: si subes el presupuesto puede
// volver a avisar, pero quitar un gasto y deshacerlo no.
const firmaPresupuesto = (p) => `${p.importe}|${p.to}`;

// Solo cuando entra un gasto nuevo, y uno solo: al poner un presupuesto que ya
// te pasas lo estás viendo, y restaurar una copia no es gastar.
function avisosPresupuesto(antes, despues, avisados = {}, hoyIso = hoy()) {
  const previos = new Map((antes?.lista ?? []).map((v) => [v.id, v]));
  const memoria = {};
  const avisos = [];
  for (const viaje of despues?.lista ?? []) {
    if (!viaje.presupuesto) continue;
    const firma = firmaPresupuesto(viaje.presupuesto);
    const estado = estadoPresupuesto(viaje.presupuesto, viaje.gastos, hoyIso);
    const nivel = nivelPresupuesto(estado.fraccion);
    const previo = previos.get(viaje.id);
    const comoAntes = previo?.presupuesto && firmaPresupuesto(previo.presupuesto) === firma;
    const base = avisados[viaje.id]?.firma === firma ? avisados[viaje.id].nivel
      : comoAntes ? nivelPresupuesto(estadoPresupuesto(previo.presupuesto, previo.gastos, hoyIso).fraccion)
        : nivel;
    const ids = new Set((previo?.gastos ?? []).map((g) => g.id));
    const nuevos = viaje.gastos.filter((g) => !ids.has(g.id)).length;
    if (comoAntes && nuevos === 1 && nivel > base) avisos.push({ viaje, nivel, estado });
    // Me quedo con el más alto: si borras el gasto y lo vuelves a poner, ya lo sabías.
    memoria[viaje.id] = { firma, nivel: Math.max(base, nivel) };
  }
  return { avisos, avisados: memoria };
}

function mensajePresupuesto({ viaje, nivel, estado }) {
  const { importe, to } = viaje.presupuesto;
  const dinero = (n) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${to}`;
  // Hacia abajo: con 79,6 % no quiero decir "80 %".
  const pct = numeros({ style: "percent", maximumFractionDigits: 0 }).format(Math.floor(estado.fraccion * 100) / 100);
  const titulo = nivel === 2 ? tr("presupuesto.notiPasado") : tr("presupuesto.notiJusto", { pct });
  const cuerpo = nivel === 2
    ? tr("presupuesto.notiPasadoCuerpo", { gastado: dinero(estado.gastado), importe: dinero(importe), pasado: dinero(-estado.queda) })
    : estado.porDia !== null
      ? tr("presupuesto.notiQueda", { queda: dinero(estado.queda), porDia: dinero(estado.porDia) })
      : tr("presupuesto.notiQuedaSolo", { queda: dinero(estado.queda) });
  return { titulo: viaje.nombre ? `${viaje.nombre} · ${titulo}` : titulo, cuerpo };
}

// Los topes por categoría, como el presupuesto, pero solo al pasarte: con el 80 %
// de cada una serían demasiados avisos para un viaje.
const firmaTope = (e) => `${e.tope}|${e.to}`;

function avisosTopes(antes, despues, avisados = {}) {
  const previos = new Map((antes?.lista ?? []).map((v) => [v.id, v]));
  const memoria = {};
  const avisos = [];
  for (const viaje of despues?.lista ?? []) {
    const topes = estadoTopes(viaje.presupuesto, viaje.gastos);
    if (!topes.size) continue;
    const previo = previos.get(viaje.id);
    const ids = new Set((previo?.gastos ?? []).map((g) => g.id));
    const nuevos = viaje.gastos.filter((g) => !ids.has(g.id));
    const deAntes = previo ? estadoTopes(previo.presupuesto, previo.gastos) : new Map();
    const suyos = {};
    for (const [categoria, estado] of topes) {
      const firma = firmaTope(estado);
      const ya = avisados[viaje.id]?.[categoria] === firma;
      const antesCat = deAntes.get(categoria);
      const yaPasado = antesCat && firmaTope(antesCat) === firma && antesCat.fraccion > 1;
      const pasado = estado.fraccion > 1;
      // Solo con un gasto nuevo y de esa categoría: bajar el tope no es gastar.
      const culpa = previo && nuevos.length === 1 && nuevos[0].categoria === categoria ? nuevos[0] : null;
      if (pasado && !ya && !yaPasado && culpa) avisos.push({ viaje, estado, gasto: culpa });
      if (pasado || ya || yaPasado) suyos[categoria] = firma;
    }
    if (Object.keys(suyos).length) memoria[viaje.id] = suyos;
  }
  return { avisos, avisados: memoria };
}

function mensajeTope({ viaje, estado }) {
  const dinero = (n) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${estado.to}`;
  const titulo = tr("tope.notiTitulo", { categoria: `${emojiCategoria(estado.categoria)} ${nombreCategoria(estado.categoria)}` });
  return {
    titulo: viaje.nombre ? `${viaje.nombre} · ${titulo}` : titulo,
    cuerpo: tr("tope.notiCuerpo", { gastado: dinero(estado.gastado), tope: dinero(estado.tope), pasado: dinero(-estado.queda) }),
  };
}

// A las nueve: antes puedes estar todavía cenando. Quien cene tarde la pasa a las diez.
const RECORDATORIO_HORA = 21;
const RECORDATORIO_HORAS = [20, 21, 22];

const leerHoraRecordatorio = (hora) => (RECORDATORIO_HORAS.includes(hora) ? hora : RECORDATORIO_HORA);

// Sin presupuesto no sé si estás de viaje. Y con solo la fecha de vuelta, hasta
// que no apuntas el primer gasto tampoco: igual aún no has salido.
function viajesSinApuntar(viajes, hoyIso = hoy()) {
  return (viajes?.lista ?? [])
    .filter((v) => (v.presupuesto?.desde || v.gastos.length > 0) && diaDelViaje(v.presupuesto, v.gastos, hoyIso))
    .filter((v) => !v.gastos.some((g) => isoLocal(new Date(g.cuando)) === hoyIso))
    .filter((v) => !(v.tranquilos ?? []).includes(hoyIso))
    .sort((a, b) => (b.id === viajes.activo) - (a.id === viajes.activo));
}

// Uno al día como mucho, aunque estés en dos viajes a la vez.
function tocaRecordar(viajes, avisadoEl, ahora = new Date(), hora = RECORDATORIO_HORA) {
  const hoyIso = isoLocal(ahora);
  if (ahora.getHours() < leerHoraRecordatorio(hora) || avisadoEl === hoyIso) return null;
  return viajesSinApuntar(viajes, hoyIso)[0] ?? null;
}

// La foto del tique, a lo justo para leerla: una del móvil pesa 4 MB y con
// 1600 px por el lado largo el total y el CIF se siguen leyendo.
const FOTO_LADO = 1600;

function medidasFoto(ancho, alto, lado = FOTO_LADO) {
  if (!(ancho > 0) || !(alto > 0)) return null;
  const escala = Math.min(1, lado / Math.max(ancho, alto));
  return { ancho: Math.round(ancho * escala), alto: Math.round(alto * escala) };
}

// Las fotos cuyo gasto ya no está en ningún viaje, ni archivado ni de empresa.
// Lo que está esperando a que se pueda deshacer aún cuenta como suyo.
function fotosSinGasto(claves, viajes, esperando = []) {
  const vivos = new Set(esperando);
  for (const v of [...(viajes?.lista ?? []), ...(viajes?.archivados ?? [])]) {
    for (const g of [...(v.gastos ?? []), ...(v.empresa ?? []), ...(v.papelera ?? [])]) vivos.add(g.id);
  }
  return claves.filter((id) => !vivos.has(id));
}

// Cada siete días de viaje, la semana en un aviso. El último día no, que para
// eso está el resumen del viaje entero. Sin fechas no sé qué día del viaje es.
const SEMANA = 7;

function semanaDelViaje(viaje, hoyIso = hoy()) {
  const d = diaDelViaje(viaje?.presupuesto, viaje?.gastos ?? [], hoyIso);
  if (!d || d.dia % SEMANA !== 0 || d.dia >= d.total) return null;
  const { to } = viaje.presupuesto;
  const [y, m, dd] = hoyIso.split("-").map(Number);
  const desde = (n) => isoLocal(new Date(y, m - 1, dd - n));
  const entre = (a, b) => delDiaADia(viaje.gastos).filter((g) => {
    const dia = isoLocal(new Date(g.cuando));
    return g.to === to && dia >= a && dia <= b;
  });
  const estas = entre(desde(SEMANA - 1), hoyIso);
  const total = estas.reduce((s, g) => s + g.valor, 0);
  if (!(total > 0)) return null;
  const [mas] = desglose(estas);
  const semana = d.dia / SEMANA;
  const antes = semana > 1 ? entre(desde(2 * SEMANA - 1), desde(SEMANA)).reduce((s, g) => s + g.valor, 0) : 0;
  return {
    semana, total, to, porDia: total / SEMANA,
    categoria: mas.categoria, fraccion: mas.fraccion,
    ...(antes > 0 ? { cambio: total / antes - 1 } : {}),
  };
}

// Una vez por viaje y semana, a la hora del recordatorio, que es cuando ya has cenado.
function tocaSemana(viajes, avisadas = [], ahora = new Date(), hora = RECORDATORIO_HORA) {
  if (ahora.getHours() < leerHoraRecordatorio(hora)) return null;
  const hoyIso = isoLocal(ahora);
  for (const viaje of viajes?.lista ?? []) {
    const resumen = semanaDelViaje(viaje, hoyIso);
    if (resumen && !avisadas.includes(`${viaje.id}:${resumen.semana}`)) return { viaje, resumen };
  }
  return null;
}

// Por debajo de un 5 % arriba o abajo es ir igual: un café más o menos.
const SEMANA_IGUAL = 0.05;

function mensajeSemana(viaje, r) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (f) => tr("pct", { n: Math.round(Math.abs(f) * 100) });
  const lineas = [
    tr("semanaViaje.total", { total: `${dinero.format(r.total)} ${r.to}`, dia: dinero.format(r.porDia) }),
    tr("semanaViaje.mas", { categoria: `${emojiCategoria(r.categoria)} ${nombreCategoria(r.categoria)}`, pct: pct(r.fraccion) }),
  ];
  if (r.cambio !== undefined) {
    lineas.push(Math.abs(r.cambio) < SEMANA_IGUAL ? tr("semanaViaje.igual")
      : tr(r.cambio > 0 ? "semanaViaje.subes" : "semanaViaje.bajas", { pct: pct(r.cambio) }));
  }
  return {
    titulo: tr("semanaViaje.titulo", { viaje: viaje.nombre || tr("semanaViaje.viaje"), n: r.semana }),
    cuerpo: lineas.join("\n"),
  };
}

function mensajeRecordatorio(viaje) {
  return {
    titulo: tr("recordatorio.titulo"),
    cuerpo: viaje.nombre ? tr("recordatorio.cuerpoEn", { viaje: viaje.nombre }) : tr("recordatorio.cuerpo"),
  };
}

// El tax free se pide en el aeropuerto al irte, y si no llevas los tiques ya no
// hay nada que hacer. Aviso el penúltimo día, o el último si ese no abriste
// Chrome, a partir de las diez, que de madrugada no sirve de nada.
const TAX_FREE_HORA = 10;

// Una vez por viaje y fecha de vuelta: si cambias la vuelta, vuelve a avisar.
function tocaTaxFree(viajes, avisados, ahora = new Date()) {
  if (ahora.getHours() < TAX_FREE_HORA) return null;
  const hoyIso = isoLocal(ahora);
  for (const viaje of viajes?.lista ?? []) {
    const hasta = viaje.presupuesto?.hasta;
    if (!hasta || avisados?.[viaje.id] === hasta) continue;
    const quedan = diasHasta(hasta, hoyIso);
    if (quedan < 1 || quedan > 2) continue;
    const [tax] = taxFree(viaje.gastos).filter((t) => t.pasan > 0 && t.tuya);
    if (tax) return { viaje, tax, hasta };
  }
  return null;
}

function mensajeTaxFree({ viaje, tax }) {
  const valor = `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(tax.tuya.valor)} ${tax.tuya.to}`;
  const compras = tax.pasan === 1 ? tr("taxFree.aviso.una") : tr("taxFree.aviso.n", { n: tax.pasan });
  return {
    titulo: tr("taxFree.aviso.titulo"),
    cuerpo: tr(viaje.nombre ? "taxFree.aviso.cuerpoEn" : "taxFree.aviso.cuerpo", { compras, valor, viaje: viaje.nombre }),
  };
}

// La víspera de un festivo allí, por la tarde: aún da tiempo a sacar efectivo o
// a comprar lo de mañana. Antes de las seis te pillaría a media mañana y se olvida.
const FESTIVO_HORA = 18;

// Con la divisa del tramo de mañana, que en Budapest los de Viena no pintan nada.
function tocaFestivo(viajes, avisados, ahora = new Date()) {
  if (ahora.getHours() < FESTIVO_HORA) return null;
  const manana = sumarDiasIso(isoLocal(ahora), 1);
  for (const viaje of viajes?.lista ?? []) {
    const { desde, hasta, to: aqui } = viaje.presupuesto ?? {};
    if (!desde || manana < desde || (hasta && manana > hasta)) continue;
    if (avisados?.[viaje.id] === manana) continue;
    const code = tramoDelDia(viaje.tramos, manana)?.divisa ?? destinoDelViaje(viaje, { aqui });
    if (!code || code === aqui) continue;
    const [a, m, d] = manana.split("-").map(Number);
    // Una semana basta para ver si van seguidos, como el Songkran.
    const lista = festivosProximos(code, new Date(a, m - 1, d), 6);
    if (!lista?.length || lista[0].fecha !== manana) continue;
    let dias = 1;
    while (lista.some((f) => f.fecha === sumarDiasIso(manana, dias))) dias++;
    return { viaje, code, fecha: manana, clave: lista[0].clave, dias };
  }
  return null;
}

function mensajeFestivo({ code, clave, dias }) {
  const pais = nombreDeDestino(code) || `${banderaDivisa(code)} ${tr("festivoAviso.zonaEuro")}`.trim();
  // "festivo" a secas no es un nombre: entonces no lo digo.
  const nombre = clave === "festivo" ? "" : tr(`festivos.${clave}`);
  const seguidos = dias > 1 ? tr("festivoAviso.seguidos", { n: dias }) : "";
  const cabeza = [nombre, seguidos].filter(Boolean).join(", ");
  return {
    titulo: tr("festivoAviso.titulo", { pais }),
    cuerpo: [cabeza && `${cabeza}.`, tr("festivoAviso.cuerpo")].filter(Boolean).join(" "),
  };
}

// Cambiar antes de salir: con el viaje a dos semanas o menos, si hoy te dan más
// que tres de cada cuatro días de los últimos tres meses, aviso. Una vez por
// viaje y fecha de salida; y lo miro una vez al día, que pide la serie entera.
const CAMBIAR_ANTES_DIAS = 14;
const CAMBIAR_SERIE_DIAS = 90;
const CAMBIAR_HORA = 10;

function porMirarCambio(viajes, avisados = {}, mirados = {}, ahora = new Date()) {
  if (ahora.getHours() < CAMBIAR_HORA) return [];
  const hoyIso = isoLocal(ahora);
  return (viajes?.lista ?? []).flatMap((viaje) => {
    const { desde, to: aqui } = viaje.presupuesto ?? {};
    if (!desde || avisados[viaje.id] === desde || mirados[viaje.id] === hoyIso) return [];
    const faltan = diasHasta(desde, hoyIso) - 1;
    if (faltan < 1 || faltan > CAMBIAR_ANTES_DIAS) return [];
    const alli = destinoDelViaje(viaje, { aqui });
    return alli && isValidCode(aqui) ? [{ viaje, from: aqui, to: alli, faltan, desde }] : [];
  });
}

// La serie va de lo tuyo a lo de allí: más alto es que te dan más.
function cambiarAntes(candidato, valores) {
  const m = momento(valores);
  if (!m || m.veredicto !== "bueno") return null;
  return { ...candidato, momento: m, tasa: valores[valores.length - 1] };
}

function mensajeCambiarAntes({ viaje, from, to, faltan, momento: m, tasa }) {
  const sitio = viaje.nombre || nombreDe(to);
  const pct = numeros({ style: "percent", maximumFractionDigits: 1 });
  return {
    titulo: tr("cambiarAntes.titulo", { bandera: banderaDivisa(to), to }),
    cuerpo: tr(faltan === 1 ? "cambiarAntes.cuerpoUno" : "cambiarAntes.cuerpo", {
      sitio, n: faltan, from, to,
      tasa: tasaLegible(tasa),
      mejor: pct.format(Math.floor(m.posicion * 100) / 100),
      sobre: pct.format(Math.max(m.diferencia, 0)),
    }),
  };
}

// Las cuentas del grupo, al día siguiente de volver: es cuando se olvida cobrar.
// Hasta tres días después, por si esos no abriste Chrome.
const DEUDAS_HORA = 10;
const DEUDAS_DIAS = 3;
const DEUDAS_LINEAS = 3;

function tocaDeudas(viajes, avisados, ahora = new Date()) {
  if (ahora.getHours() < DEUDAS_HORA) return null;
  const hoyIso = isoLocal(ahora);
  for (const viaje of viajes?.lista ?? []) {
    const hasta = viaje.presupuesto?.hasta;
    if (!hasta || avisados?.[viaje.id] === hasta) continue;
    // diasHasta cuenta el último día incluido: el de después de volver da 0.
    const pasados = 1 - diasHasta(hasta, hoyIso);
    if (pasados < 1 || pasados > DEUDAS_DIAS) continue;
    // Si nadie más ha pagado nada ni os habéis dado nada, la gente era solo
    // para el por cabeza: no hay cuentas de verdad que recordar.
    if (!hayOtrosPagadores(viaje.gastos, viaje.personas, viaje.bote) && !viaje.saldados?.length) continue;
    const cuentas = cuentasViaje(viaje.gastos, viaje.personas, viaje.saldados, viaje.bote, viaje.estancias, viaje.parejas);
    const tuyos = cuentas?.pagos.filter((p) => p.de === 0 || p.a === 0) ?? [];
    if (tuyos.length) return { viaje, pagos: tuyos, to: cuentas.to, hasta };
  }
  return null;
}

// El día de vuelta, por la tarde, que ya estás en casa o en el aeropuerto: si
// archivas el viaje. Y hasta dos días después, por si esos no abriste Chrome.
// Con un solo viaje no, que ese no se puede archivar.
const ARCHIVAR_HORA = 18;
const ARCHIVAR_DIAS = 2;

function tocaArchivar(viajes, avisados, ahora = new Date()) {
  const lista = viajes?.lista ?? [];
  if (lista.length <= 1) return null;
  const hoyIso = isoLocal(ahora);
  for (const viaje of lista) {
    const hasta = viaje.presupuesto?.hasta;
    if (!hasta || !viaje.gastos?.length || avisados?.[viaje.id] === hasta) continue;
    // diasHasta cuenta el último día incluido: el mismo de la vuelta da 1.
    const pasados = 1 - diasHasta(hasta, hoyIso);
    if (pasados < 0 || pasados > ARCHIVAR_DIAS) continue;
    if (pasados === 0 && ahora.getHours() < ARCHIVAR_HORA) continue;
    return { viaje, hasta };
  }
  return null;
}

function mensajeArchivar({ viaje }) {
  const [principal] = sumarPorDivisa(viaje.gastos);
  const total = `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(principal.total)} ${principal.to}`;
  const n = viaje.gastos.length;
  return {
    titulo: tr(viaje.nombre ? "archivar.aviso.tituloEn" : "archivar.aviso.titulo", { viaje: viaje.nombre }),
    cuerpo: tr(n === 1 ? "archivar.aviso.cuerpoUno" : "archivar.aviso.cuerpo", { n, total }),
  };
}

// Lo que te deben primero, que es lo que más se olvida.
function mensajeDeudas({ viaje, pagos, to }) {
  const orden = [...pagos].sort((x, y) => (y.a === 0) - (x.a === 0) || y.importe - x.importe);
  const lineas = orden.slice(0, DEUDAS_LINEAS).map((p) => frasePago(p, viaje.gente, to));
  if (orden.length > DEUDAS_LINEAS) lineas.push(tr("deudas.aviso.mas", { n: orden.length - DEUDAS_LINEAS }));
  return {
    titulo: tr(viaje.nombre ? "deudas.aviso.tituloEn" : "deudas.aviso.titulo", { viaje: viaje.nombre }),
    cuerpo: `${lineas.join(" · ")}. ${tr("deudas.aviso.cierre")}`,
  };
}

// "cd deudas": quién le debe a quién, sin abrir las cuentas. Lo tuyo va delante.
const esDeudasBarra = (texto) => /^\s*(deudas?|qui[eé]n debe|debts?|who owes)\s*$/i.test(String(texto ?? ""));

function resumenDeudasBarra(viaje) {
  if (!viaje) return null;
  const nombre = viaje.nombre || tr("viajes.sinNombre");
  if (!viaje.gastos.length) return { principal: tr("barra.viajeNada", { viaje: nombre }), detalle: [] };
  const cuentas = cuentasViaje(viaje.gastos, viaje.personas, viaje.saldados, viaje.bote, viaje.estancias, viaje.parejas);
  if (!cuentas) return { principal: tr("barra.deudasSolo", { viaje: nombre }), detalle: [] };
  if (!cuentas.pagos.length) return { principal: tr("gente.enPaz"), detalle: [nombre] };
  const mia = (p) => p.de === 0 || p.a === 0;
  const orden = [...cuentas.pagos].sort((x, y) => mia(y) - mia(x) || (y.a === 0) - (x.a === 0) || y.importe - x.importe);
  const frases = orden.slice(0, DEUDAS_LINEAS).map((p) => frasePago(p, viaje.gente, cuentas.to));
  if (orden.length > DEUDAS_LINEAS) frases.push(tr("deudas.aviso.mas", { n: orden.length - DEUDAS_LINEAS }));
  return { principal: `💸 ${frases.join(" · ")}`, detalle: [nombre] };
}

// Por event.code y no por event.key: en Mac, Opción+S escribe "ß", y en otros
// teclados la tecla de la S puede traer otra letra.
const ATAJOS = {
  KeyS: "intercambiar",
  // I de invertir: la tasa de arriba, como al pulsarla.
  KeyI: "girarTasa",
  KeyT: "copiarTasa",
  KeyC: "copiar",
  // Y, que parece un ¥: el resultado con su símbolo, como Alt+clic en Copiar.
  KeyY: "copiarSimbolo",
  KeyD: "origen",
  KeyA: "destino",
  Digit1: "vista:evolucion",
  Digit2: "vista:extras",
  Digit3: "vista:avisos",
  Digit4: "vista:chuleta",
  Digit5: "vista:fecha",
  Digit6: "vista:timo",
  Digit7: "vista:suscripciones",
  Digit8: "vista:rinde",
  // El 0 no tenía pestaña: la cantidad a 1, que es como se mira la tasa.
  Digit0: "cantidadUno",
  KeyG: "gastos",
  // La A ya es el destino: U de apUntar.
  KeyU: "apuntar",
  // E de efectivo: con el concepto a medio escribir, Alt+E y sigues.
  KeyE: "pago",
  KeyV: "viajes",
  KeyN: "nuevoViaje",
  KeyP: "cuenta",
  // La H ya es la ayuda: R de "recientes".
  KeyR: "historial",
  // B de balanza.
  KeyB: "comparar",
  // O de ojo, el botón que hace lo mismo.
  KeyO: "discreto",
  // M de meses: 7D, 1M, 3M, 1A y vuelta.
  KeyM: "rango",
  // X de Excel, que es donde acaba el CSV.
  KeyX: "csv",
  // W de WhatsApp, que es donde va el resumen.
  KeyW: "compartir",
  // J, que no estaba cogida: el total del viaje, como el doble clic en la cifra.
  KeyJ: "copiarTotal",
  // Q, la otra libre: el último gasto suelto, como el doble clic en su cifra.
  KeyQ: "copiarGasto",
  // La C ya copia el resultado: K, que suena igual, copia la chuleta.
  KeyK: "chuleta",
  // L de lista: las otras divisas, también para WhatsApp.
  KeyL: "extras",
  // F de fijar: la chincheta del par que tienes puesto, que no sale en las pastillas.
  KeyF: "fijar",
  KeyZ: "deshacer",
  KeyH: "ayuda",
};

// Con Shift, la otra versión: la frase entera, la chuleta en papel, la tasa al
// revés, el CSV de todos los viajes, el gasto en efectivo, lo de hoy, el más
// caro o la frase con símbolos.
const CON_SHIFT = { deshacer: "rehacer", copiar: "copiarFrase", copiarSimbolo: "copiarFraseSimbolo", chuleta: "imprimirChuleta", copiarTasa: "copiarTasaAlReves", csv: "csvViajes", apuntar: "apuntarEfectivo", copiarTotal: "copiarHoy", copiarGasto: "copiarMasCaro" };

// El buscador de funciones (Ctrl+K): con todo lo que hay en el popup, escribir
// "tax free" es más rápido que acordarse de dónde estaba. Las de los atajos
// tienen ya su texto en la ayuda; las claves son lo que alguien escribiría
// buscándolas y no sale en el nombre, en los dos idiomas.
const FUNCIONES = [
  { accion: "gastos", claves: "viaje apuntar cartera tax free devolucion iva expenses trip wallet refund" },
  { accion: "apuntar", claves: "gasto añadir nuevo add expense log" },
  { accion: "buscar", claves: "lupa encontrar find search filter" },
  { accion: "viajes", claves: "viaje lista elegir cambiar trips switch" },
  { accion: "nuevoViaje", claves: "crear empezar viaje new trip start" },
  { accion: "presupuesto", claves: "presupuesto limite tope dinero budget limit" },
  { accion: "tramos", claves: "ciudades etapas paradas ciudad cities legs stops" },
  { accion: "cajero", claves: "efectivo cajero billetes sacar atm cash withdraw" },
  { accion: "pendientes", claves: "pendiente por pagar hotel reserva pending unpaid" },
  { accion: "porCobrar", claves: "por cobrar devolucion devuelto reembolso tax free iva aeropuerto refund owed back claim" },
  { accion: "retenciones", claves: "fianza retencion retenido bloqueado deposito coche alquiler deposit hold blocked car hire" },
  { accion: "empresa", claves: "trabajo empresa nota de gastos business work reimburse" },
  { accion: "gente", claves: "quien pago deudas cuentas amigos grupo who paid debts split group" },
  { accion: "curva", claves: "grafico ritmo dia a dia evolucion pace chart" },
  { accion: "ensayo", claves: "alargar quedarme mas dias vuelta extend stay longer days return" },
  { accion: "horas", claves: "hora franja noche mañana time of day night" },
  { accion: "indiceCafe", claves: "cafe precios comparar mismo coffee prices compare" },
  { accion: "frente", claves: "comparar dos viajes cara a cara versus vs compare two trips head to head" },
  { accion: "cajon", claves: "cajon sobras billetes efectivo sobrante divisas drawer leftover cash notes" },
  { accion: "archivados", claves: "archivo viejos acabados archive old" },
  { accion: "tarjetaViaje", claves: "imagen foto compartir postal image share card" },
  { accion: "tiques", claves: "tiques fotos recibos galeria facturas receipts photos gallery invoices" },
  { accion: "papelera", claves: "papelera recuperar borrados quitados restaurar bin trash deleted removed recover" },
  { accion: "recibo", claves: "tique ticket recibo hoy dia papel impresora receipt day today paper printer" },
  { accion: "diario", claves: "diario cuaderno recuerdo imprimir pdf notas dias journal diary print notebook" },
  { accion: "anio", claves: "año resumen anual wrapped year annual" },
  { accion: "saldo", claves: "saldo tarjeta multidivisa revolut wise cargar recargar balance top up card" },
  { accion: "vacaciones", claves: "vacaciones dias libres festivos trabajo holidays days off leave pto" },
  { accion: "calendario", claves: "calendario ics google agenda fechas recordatorio calendar dates reminder" },
  { accion: "compartir", claves: "whatsapp resumen mandar enviar share summary send" },
  { accion: "csv", claves: "excel hoja exportar descargar export download spreadsheet" },
  { accion: "tabla", claves: "copiar tabla excel sheets pegar hoja copy table paste spreadsheet" },
  { accion: "csvViajes", claves: "excel todos exportar export all" },
  { accion: "copiarTotal", claves: "total copiar copy" },
  { accion: "copiarGasto", claves: "ultimo copiar last copy" },
  { accion: "pago", claves: "tarjeta efectivo metalico card cash" },
  { accion: "discreto", claves: "ocultar privado esconder ojo hide private eye" },
  { accion: "deshacer", claves: "recuperar volver undo restore" },
  { accion: "intercambiar", claves: "invertir girar par swap reverse" },
  { accion: "copiar", claves: "resultado copy result" },
  { accion: "copiarSimbolo", claves: "simbolo $ € copy symbol" },
  { accion: "copiarLetra", claves: "letra palabras escrito cheque transferencia contrato factura words written check cheque transfer contract invoice" },
  { accion: "copiarTasa", claves: "tasa cambio copy rate" },
  { accion: "girarTasa", claves: "tasa al reves inversa rate inverse" },
  { accion: "cantidadUno", claves: "uno 1 tasa rate one" },
  { accion: "origen", claves: "divisa moneda de from currency" },
  { accion: "destino", claves: "divisa moneda a to currency" },
  { accion: "fijar", claves: "chincheta guardar par favorito pin favourite favorite" },
  { accion: "historial", claves: "recientes conversiones anteriores history recent" },
  { accion: "cuenta", claves: "dividir restaurante propina cuenta split bill tip" },
  { accion: "ensenar", claves: "enseñar mostrar vendedor regatear grande pantalla show seller haggle big screen" },
  { accion: "comparar", claves: "barato caro precio balanza cheaper price compare" },
  { accion: "comision", claves: "comision banco tarjeta impuesto iva cafes horas fee bank tax" },
  { accion: "vista:evolucion", claves: "grafico historico tendencia chart trend" },
  { accion: "rango", claves: "periodo semana mes año period week month" },
  { accion: "csvGrafico", claves: "excel hoja exportar descargar tasas historico grafico export download spreadsheet rates chart" },
  { accion: "vista:extras", claves: "otras divisas varias monedas other currencies" },
  { accion: "extras", claves: "otras divisas whatsapp other currencies" },
  { accion: "vista:avisos", claves: "alerta notificacion avisame alert notify" },
  { accion: "vista:chuleta", claves: "chuleta tabla viaje precios cheat sheet table" },
  { accion: "chuleta", claves: "chuleta whatsapp cheat sheet" },
  { accion: "imprimirChuleta", claves: "imprimir cartera print wallet" },
  { accion: "fondoChuleta", claves: "fondo pantalla movil bloqueo wallpaper phone lock screen" },
  { accion: "vista:fecha", claves: "historico dia fecha pasado date past" },
  { accion: "vista:timo", claves: "casa de cambio timo comision exchange office fair" },
  { accion: "vista:suscripciones", claves: "netflix spotify icloud suscripcion mensual subscription monthly" },
  { accion: "vista:rinde", claves: "barato destino viajar pais rinde dinero cheap destination country travel" },
  { accion: "copiaSeguridad", claves: "copia backup restaurar exportar restore" },
  { accion: "bienvenida", claves: "mi divisa casa moneda idioma atajos bienvenida home currency language welcome" },
  { accion: "portapapeles", claves: "copiado portapapeles pegar copiar abrir precio permiso clipboard copied paste open price" },
  { accion: "alt", claves: "alt raton pasar encima precio web tienda permiso hover mouse price page" },
  { accion: "daltonico", claves: "daltonico daltonismo colores verde rojo azul naranja color blind colorblind green red blue orange" },
  { accion: "tamano", claves: "letra texto tamaño grande pequeño zoom leer vista font text size bigger larger small read" },
  { accion: "compacto", claves: "compacto denso apretado juntas espacio filas compact dense tight rows spacing" },
  { accion: "acento", claves: "color colour tema laton cobre plata dorado theme accent brass copper silver gold" },
  { accion: "panel", claves: "lateral fijo abierto al lado side panel dock pin" },
  { accion: "ayuda", claves: "teclado atajos ayuda keyboard shortcuts help" },
];
const FUNCIONES_MAX = 8;

// Cada palabra de lo que escribes tiene que empezar alguna palabra del nombre o
// de las claves: "tax" encuentra "tax free" pero "ax" no, que sería ruido. Lo
// que sale en el nombre pesa más que lo de las claves, y al principio, más aún.
function buscarFunciones(consulta, funciones, max = FUNCIONES_MAX) {
  const palabras = normalizar(String(consulta ?? "")).split(/[^a-z0-9$€]+/).filter(Boolean);
  if (!palabras.length) return funciones.slice(0, max);
  const trocear = (texto) => normalizar(String(texto ?? "")).split(/[^a-z0-9$€]+/).filter(Boolean);
  return funciones
    .map((f, orden) => {
      const nombre = trocear(f.nombre);
      const claves = trocear(f.claves);
      let puntos = 0;
      for (const p of palabras) {
        const enNombre = nombre.findIndex((w) => w.startsWith(p));
        if (enNombre === 0) puntos += 4;
        else if (enNombre > 0) puntos += 3;
        else if (claves.some((w) => w.startsWith(p))) puntos += 2;
        else return null;
      }
      return { ...f, puntos, orden };
    })
    .filter(Boolean)
    .sort((a, b) => b.puntos - a.puntos || a.orden - b.orden)
    .slice(0, max)
    .map(({ puntos, orden, ...f }) => f);
}

// Escribiendo en un campo las letras son letras (la x es "por" en las
// cuentas), así que ahí hace falta Alt. Cmd y Ctrl no los toco nunca: son
// copiar, pegar y compañía.
function atajoPara({ code, key, altKey, ctrlKey, metaKey, shiftKey, enCampo }) {
  // La única excepción: Cmd+Z fuera de un campo no hace nada en el navegador, y
  // es lo primero que pulsas cuando borras algo sin querer.
  if ((ctrlKey || metaKey) && code === "KeyZ" && !enCampo && !altKey) return shiftKey ? "rehacer" : "deshacer";
  // Ctrl+K, como en tantas apps: el buscador de funciones, también desde un campo.
  if ((ctrlKey || metaKey) && code === "KeyK" && !altKey && !shiftKey) return "funciones";
  if (ctrlKey || metaKey) return null;
  if (!enCampo && key === "?") return "ayuda";
  // Por la tecla y no por el código: en un teclado español la / es Shift+7. Y
  // solo fuera de los campos, que en la cantidad es dividir.
  if (!enCampo && key === "/") return "buscar";
  if (enCampo && !altKey) return null;
  const accion = ATAJOS[code] ?? null;
  return (shiftKey && CON_SHIFT[accion]) || accion;
}

// El teclado de la ayuda, por event.code como ATAJOS: así la tecla que se hunde
// es la que pulsas aunque tu teclado sea AZERTY. Cada fila un pelín corrida a
// la derecha, como las de verdad. La / va al final de la de abajo, donde está
// en un teclado inglés; en el español también está ahí el - , pero se lee igual.
const FILAS_TECLADO = [
  ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0"],
  ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP"],
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL"],
  ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Slash"],
];

function filasTeclado(atajos = ATAJOS, conShift = CON_SHIFT) {
  return FILAS_TECLADO.map((fila) => fila.map((code) => {
    const accion = code === "Slash" ? "buscar" : atajos[code] ?? null;
    return {
      code,
      // La H abre la ayuda con la ?, que es lo que sale en la lista.
      tecla: accion === "ayuda" ? "?" : code === "Slash" ? "/" : code.replace(/^Key|^Digit/, ""),
      accion,
      conShift: (accion && conShift[accion]) || null,
    };
  }));
}

function textoAtajo(code, esMac) {
  const tecla = code.replace(/^Key|^Digit/, "");
  return esMac ? `⌥${tecla}` : `Alt+${tecla}`;
}

// Sin red pinto un enchufe en vez de la franja roja, así que el tipo lo
// necesito aparte del texto.
function tipoDeFallo(error, enLinea = navigator.onLine) {
  if (error.name === "AbortError") return "tiempo";
  if (!enLinea) return "sinRed";
  if (String(error.message).startsWith("HTTP")) return "servicio";
  return "otro";
}

// Con la tasa guardada en pantalla no es un error: sigues pudiendo convertir.
function errorMessageFor(error, conGuardada = false, enLinea = navigator.onLine) {
  const tipo = tipoDeFallo(error, enLinea);
  return tr(tipo === "sinRed" && conGuardada ? "error.sinRedGuardada" : `error.${tipo}`);
}

// Lo mínimo por tique para pedir la devolución del IVA y el IVA de allí, de las
// guías de agosto de 2026. Solo las divisas de un país: con el euro no sé si
// estás en España (sin mínimo) o en Bélgica (125 €). Sin Reino Unido, que lo
// quitó en 2021, ni Estados Unidos, que no tiene.
const TAX_FREE = {
  JPY: { minimo: 5000, iva: 10 },
  CHF: { minimo: 300, iva: 8.1 },
  NOK: { minimo: 315, iva: 25 },
  ISK: { minimo: 12000, iva: 24 },
  TRY: { minimo: 1000, iva: 20 },
  KRW: { minimo: 15000, iva: 10 },
  SGD: { minimo: 100, iva: 9 },
  THB: { minimo: 2000, iva: 7 },
  AUD: { minimo: 300, iva: 10 },
  DKK: { minimo: 300.01, iva: 25 },
  CZK: { minimo: 2001, iva: 21 },
  HUF: { minimo: 70000, iva: 27 },
  PLN: { minimo: 200, iva: 23 },
  SEK: { minimo: 200, iva: 25 },
};

// Si lo pasas a una divisa de la UE es que vives en la UE, y dentro de la UE
// no te lo devuelven.
const DIVISAS_UE = new Set(["EUR", "DKK", "SEK", "CZK", "HUF", "PLN", "RON", "BGN"]);
const sinTaxFree = (from, to) => !TAX_FREE[from] || (DIVISAS_UE.has(from) && DIVISAS_UE.has(to));

// El IVA va dentro del precio: de 110 con un 10 %, 10 son impuesto. Es lo más
// que te pueden devolver; las agencias se quedan una parte.
const ivaDentro = (importe, iva) => (importe * iva) / (100 + iva);

// "cd iva 120 jpy": el IVA de allí y lo que es impuesto en ese precio. Los del
// tax free salen de su tabla para no tener dos cifras distintas del mismo país.
// En EE. UU. y Canadá no va dentro: lo suman en caja.
const IVA = {
  ...Object.fromEntries(Object.entries(TAX_FREE).map(([code, t]) => [code, t.iva])),
  EUR: [["🇪🇸", 21], ["🇫🇷", 20], ["🇩🇪", 19], ["🇮🇹", 22], ["🇵🇹", 23], ["🇳🇱", 21], ["🇬🇷", 24], ["🇮🇪", 23]],
  USD: "aparte", CAD: "aparte", BRL: "depende", INR: "depende", MYR: "depende",
  GBP: 20, CNY: 13, MXN: 16, HKD: 0, IDR: 12, ILS: 18, NZD: 15, PHP: 12, RON: 21, ZAR: 15, VND: 10, ARS: 21,
  MAD: 20, PEN: 18, COP: 19, CLP: 19, EGP: 14, AED: 5, TWD: 5, UYU: 22, CRC: 13, DOP: 18, TND: 19,
  KES: 16, LKR: 18, NPR: 13, KHR: 10, JOD: 16, QAR: 0, SAR: 15, GEL: 18, RSD: 20, BOB: 13, GTQ: 12, PYG: 10,
};

const HAY_IVA = /^\s*(?:iva|vat|gst)(?:\s+(\d+(?:[.,]\d+)*))?(?:\s+([a-z]{3}))?\s*$/i;

function leerIva(texto) {
  const m = String(texto ?? "").match(HAY_IVA);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && IVA[code] === undefined) return null;
  const precio = m[1] ? leerNumero(m[1]) : null;
  if (m[1] && !(precio > 0)) return null;
  return { code, precio };
}

function textoIva(code, precio = null) {
  const iva = IVA[code];
  if (iva === undefined) return "";
  const inicio = `${banderaDivisa(code)} 🧾`;
  const tanto = (n) => tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(n) });
  if (Array.isArray(iva)) return `${inicio} ${iva.map(([bandera, n]) => `${bandera} ${tanto(n)}`).join(" · ")}`;
  if (typeof iva === "string") return `${inicio} ${tr(`iva.${code === "CAD" ? "cad" : iva === "aparte" ? "usd" : "depende"}`)}`;
  if (iva === 0) return `${inicio} ${tr("iva.nada")}`;
  if (!precio) return `${inicio} ${tr("iva.tipo", { pct: tanto(iva) })}`;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Redondeo el impuesto y el resto sale de restar, para que la suma cuadre.
  const impuesto = Math.round(ivaDentro(precio, iva) * 100) / 100;
  return `${inicio} ${tr("iva.conPrecio", { pct: tanto(iva), precio: `${dinero.format(precio)} ${code}`, sin: dinero.format(precio - impuesto), iva: dinero.format(impuesto) })}`;
}

// Para una compra que aún no has hecho: si pasa del mínimo, lo que te pueden
// devolver; si se queda cerca (a menos de un cuarto), cuánto le falta, que a
// veces compensa coger algo más en la misma tienda.
const TAX_FREE_CERCA = 0.25;

function taxFreePlaneada({ from, to, cantidad }, valor) {
  if (sinTaxFree(from, to) || !(cantidad > 0)) return null;
  const { minimo, iva } = TAX_FREE[from];
  if (cantidad >= minimo) return { pasa: true, devolucion: Math.round(ivaDentro(valor, iva) * 100) / 100, to };
  const falta = minimo - cantidad;
  return falta <= minimo * TAX_FREE_CERCA ? { pasa: false, falta, from } : null;
}

// Las compras, una por tique: no sé en qué tienda fue cada una, así que no las
// junto aunque sean del mismo día. Mejor quedarme corto que prometer de más.
function taxFree(gastos) {
  const porDivisa = new Map();
  for (const g of gastos) {
    if (g.categoria !== "compras" || sinTaxFree(g.from, g.to)) continue;
    const { minimo, iva } = TAX_FREE[g.from];
    const d = porDivisa.get(g.from) ?? { divisa: g.from, minimo, iva, pasan: 0, cerca: 0, total: 0, devolucion: 0, tuya: new Map() };
    if (g.cantidad >= minimo) {
      d.pasan += 1;
      d.total += g.cantidad;
      d.devolucion += ivaDentro(g.cantidad, iva);
      d.tuya.set(g.to, (d.tuya.get(g.to) ?? 0) + ivaDentro(g.valor, iva));
    } else {
      d.cerca += 1;
    }
    porDivisa.set(g.from, d);
  }
  return [...porDivisa.values()]
    .map(({ tuya, ...d }) => {
      const [to, valor] = [...tuya].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];
      const redondo = (n) => Math.round(n * 100) / 100;
      return { ...d, devolucion: redondo(d.devolucion), tuya: to ? { to, valor: redondo(valor) } : null };
    })
    .sort((a, b) => b.pasan - a.pasan || (b.tuya?.valor ?? 0) - (a.tuya?.valor ?? 0));
}
