// Lo que entra y sale: el CSV del banco, los grupos de otras apps, la copia de
// seguridad y la sincronización.

// El CSV del banco. Los españoles lo dan en euros, con punto y coma, la coma
// para los decimales y unas líneas de cabecera con la cuenta antes de la tabla.
function partirCsv(texto, sep) {
  const filas = [];
  let fila = [];
  let campo = "";
  let comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') {
        campo += '"';
        i += 1;
      } else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === sep) {
      fila.push(campo);
      campo = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i += 1;
      fila.push(campo);
      filas.push(fila);
      fila = [];
      campo = "";
    } else campo += c;
  }
  if (campo || fila.length) filas.push([...fila, campo]);
  return filas.map((f) => f.map((x) => x.trim())).filter((f) => f.some(Boolean));
}

// "1.234,56", "-12,50 €", "-12.50" y "1,234.56": el último signo es el decimal.
// Un punto solo con tres cifras detrás son miles, que así lo pone el banco.
function numeroBanco(texto) {
  let t = String(texto ?? "").replace(/[€\s ]|EUR/gi, "").replace(/^\+/, "").replace(/^−/, "-");
  if (!/^-?[\d.,]+$/.test(t)) return null;
  const coma = t.lastIndexOf(",");
  const punto = t.lastIndexOf(".");
  if (coma > -1 && punto > -1) t = coma > punto ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
  else if (coma > -1) t = t.replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

// 03/11/2026, 3-11-26 o 2026-11-03. Siempre día antes que mes: es un banco español.
function fechaBanco(texto) {
  const t = String(texto ?? "").trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  let a, mes, d;
  if (m) [, a, mes, d] = m.map(Number);
  else {
    m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})\b/);
    if (!m) return null;
    [, d, mes, a] = m.map(Number);
    if (a < 100) a += 2000;
  }
  const fecha = new Date(a, mes - 1, d);
  if (fecha.getFullYear() !== a || fecha.getMonth() !== mes - 1 || fecha.getDate() !== d) return null;
  return isoLocal(fecha);
}

const COLUMNAS_BANCO = {
  fecha: [/^f(echa)?\.? ?(de )?operacion/, /^fecha$/, /^fecha/],
  concepto: [/^concepto/, /^descripcion/, /^movimiento/, /^detalle/],
  importe: [/^importe/, /^cantidad/],
  cargo: [/^cargo/, /^debe$/],
};

// La primera columna que case, por orden de preferencia: "fecha operación"
// antes que "fecha valor", que es cuando lo cobra el banco y no cuando pagaste.
function columnaBanco(cabecera, patrones) {
  for (const patron of patrones) {
    const i = cabecera.findIndex((c) => patron.test(normalizar(c)) && !/valor/.test(normalizar(c)));
    if (i > -1) return i;
  }
  return -1;
}

function leerCsvBanco(texto) {
  const limpio = String(texto ?? "").replace(/^﻿/, "");
  const primeras = limpio.split(/\r?\n/).slice(0, 20).join("\n");
  const sep = [";", "\t", ","].map((c) => [c, primeras.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const filas = partirCsv(limpio, sep);
  const donde = filas.slice(0, 20).findIndex((f) => columnaBanco(f, COLUMNAS_BANCO.fecha) > -1
    && (columnaBanco(f, COLUMNAS_BANCO.importe) > -1 || columnaBanco(f, COLUMNAS_BANCO.cargo) > -1));
  if (donde === -1) return { error: "columnas" };
  const cabecera = filas[donde];
  const col = Object.fromEntries(Object.entries(COLUMNAS_BANCO).map(([k, p]) => [k, columnaBanco(cabecera, p)]));
  const movimientos = [];
  for (const f of filas.slice(donde + 1)) {
    const fecha = fechaBanco(f[col.fecha]);
    if (!fecha) continue;
    // Con "Importe", lo que sale va en negativo; con "Cargo", en positivo.
    const bruto = col.importe > -1 ? numeroBanco(f[col.importe]) : numeroBanco(f[col.cargo]);
    const importe = col.importe > -1 ? -bruto : bruto;
    if (!(importe > 0)) continue;
    movimientos.push({ fecha, concepto: col.concepto > -1 ? f[col.concepto] : "", importe: Math.round(importe * 100) / 100 });
  }
  if (movimientos.length === 0) return { error: "vacio" };
  return { movimientos: movimientos.sort((a, b) => a.fecha.localeCompare(b.fecha)) };
}

// "COMPRA TARJ. 5402XXXXXXXX1234 LAWSON SHIBUYA" → "Lawson Shibuya". Sin quitar
// el "COMPRA" de delante, todo acababa en la categoría de compras.
const PREFIJOS_BANCO = /^(compra|pago|cargo|adeudo|operacion)( con)?( en)?( tarj(eta|\.)?( de credito| de debito| credito| debito)?)?( en)?[\s.:-]*/i;

function conceptoBanco(texto) {
  // El importe de allí y la tasa, si el banco los pone, ya van en el gasto: en el
  // concepto solo estorban ("Lawson Shibuya 3.400,00 Jpy").
  let sinImporte = String(texto ?? "").replace(TASA_EN_CONCEPTO, " ").replace(/\bimporte (de )?origen\b:?/gi, " ");
  for (const p of buscarPrecios(sinImporte).reverse()) sinImporte = sinImporte.slice(0, p.inicio) + sinImporte.slice(p.fin);
  const t = sinImporte
    .replace(/\s+/g, " ")
    .trim()
    .replace(PREFIJOS_BANCO, "")
    .replace(/[:*]*\b\d{4,}[\dX*]*\b/gi, "")
    // ", Tarjeta 1234." detrás del comercio; delante ya lo quita el prefijo.
    .replace(/[,;]\s*tarj(eta|\.)?\b.*$/i, "")
    .replace(/[\s.,;:-]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
  const bonito = t.toLocaleLowerCase(localeActual()).replace(/(^|\s)(\p{L})/gu, (_, sp, l) => sp + l.toLocaleUpperCase(localeActual()));
  return limpiarConcepto(bonito);
}

// Fines de semana y festivos el BCE no publica: vale la del último día que sí.
function tasaDeEseDia(tasas, fecha) {
  const dias = Object.keys(tasas ?? {}).sort();
  if (!dias.length) return null;
  const antes = dias.filter((d) => d <= fecha).at(-1) ?? dias[0];
  return tasas[antes];
}

// El CSV de Splitwise o Tricount: lo que llevabais en otra app, con quién pagó
// y entre quiénes. Por los nombres de las columnas y no por su sitio, que cada
// app (y cada idioma) las pone a su manera.
const COLUMNAS_GRUPO = {
  fecha: [/^(date|fecha|datum)/],
  concepto: [/^(description|title|titulo|descripcion|concepto|what|wat)$/],
  categoria: [/^(category|categoria)$/],
  importe: [/^(cost|amount|importe|cantidad|coste|bedrag)$/],
  divisa: [/^(currency|moneda|divisa|valuta)$/],
  pagador: [/^(paid by|pagado por|payer|betaald door)$/],
  tipo: [/^(type|tipo|transaction type)$/],
};
// En Tricount, una columna por persona con lo que le toca: "Paid for Ana".
const PARA_PERSONA = /^(?:paid for|impact for|pagado para|para|betaald voor)\s+(.+)$/i;
// Lo que es saldar deudas, no gastar: Splitwise lo marca como "Payment".
const ES_PAGO_GRUPO = /^(payment|pago|transfer|transferencia|money transfer|reembolso|reimbursement)$/i;

const CATEGORIAS_GRUPO = [
  ["comida", /dining|groceries|food|liquor|restaurant|comida|supermercado|bar|cafe/],
  ["transporte", /taxi|transport|bus|train|plane|flight|car|gas|fuel|parking|bicycle|transporte|vuelo|tren/],
  ["alojamiento", /hotel|lodging|rent|accommodation|alojamiento|alquiler/],
  ["ocio", /entertainment|games|movies|music|sports|ocio|entradas/],
  ["compras", /clothing|gifts|household|electronics|shopping|compras|ropa|regalos/],
];

function categoriaDeGrupo(concepto, categoria) {
  const t = normalizar(String(categoria ?? ""));
  return adivinarCategoria(concepto) ?? CATEGORIAS_GRUPO.find(([, patron]) => patron.test(t))?.[0] ?? CATEGORIA_POR_DEFECTO;
}

function leerCsvGrupo(texto) {
  const limpio = String(texto ?? "").replace(/^﻿/, "");
  const primeras = limpio.split(/\r?\n/).slice(0, 5).join("\n");
  const sep = [",", ";", "\t"].map((c) => [c, primeras.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const filas = partirCsv(limpio, sep);
  const donde = filas.slice(0, 10).findIndex((f) => columnaBanco(f, COLUMNAS_GRUPO.fecha) > -1
    && columnaBanco(f, COLUMNAS_GRUPO.importe) > -1 && columnaBanco(f, COLUMNAS_GRUPO.divisa) > -1);
  if (donde === -1) return { error: "columnas" };
  const cabecera = filas[donde];
  const col = Object.fromEntries(Object.entries(COLUMNAS_GRUPO).map(([k, p]) => [k, columnaBanco(cabecera, p)]));

  // Splitwise: una columna por persona detrás de la divisa, con lo que puso
  // menos lo que le tocaba. Tricount: "Pagado por" y una "Paid for X" por persona.
  const tricount = col.pagador > -1;
  const columnasPersona = tricount
    ? cabecera.map((c, i) => [i, c.match(PARA_PERSONA)?.[1]?.trim()]).filter(([, n]) => n)
    : cabecera.map((c, i) => [i, c.trim()]).filter(([i, n]) => i > col.divisa && n);
  const personas = columnasPersona.map(([, n]) => n);
  if (personas.length > PERSONAS_MAX) return { error: "personas" };

  const gastos = [];
  for (const f of filas.slice(donde + 1)) {
    const fecha = fechaBanco(f[col.fecha]);
    const importe = numeroBanco(f[col.importe]);
    const divisa = String(f[col.divisa] ?? "").trim().toUpperCase();
    // La línea del total de Splitwise no tiene fecha; los pagos entre vosotros no son gastos.
    if (!fecha || !(importe > 0) || !isValidCode(divisa)) continue;
    if (ES_PAGO_GRUPO.test(f[col.categoria] ?? "") || ES_PAGO_GRUPO.test(f[col.tipo] ?? "")) continue;
    let pagador = null;
    let entre = [];
    if (tricount) {
      const nombre = normalizar(String(f[col.pagador] ?? "").trim());
      pagador = personas.findIndex((n) => normalizar(n) === nombre);
      entre = columnasPersona.map(([i], k) => [k, numeroBanco(f[i])]).filter(([, v]) => Math.abs(v ?? 0) >= 0.005).map(([k]) => k);
    } else {
      const netos = columnasPersona.map(([i]) => numeroBanco(f[i]) ?? 0);
      // El que puso el dinero es el que sale en positivo; si son varios, el que más.
      const max = Math.max(...netos);
      pagador = max > 0.005 ? netos.indexOf(max) : -1;
      // A cada uno le tocaba lo que puso menos su neto; los que no ponen nada ni deben, no entran.
      entre = netos.map((v, k) => [k, (k === pagador ? importe : 0) - v]).filter(([, parte]) => parte >= 0.005).map(([k]) => k);
    }
    const concepto = col.concepto > -1 ? String(f[col.concepto] ?? "").trim() : "";
    gastos.push({
      fecha, concepto, importe: Math.round(importe * 100) / 100, divisa,
      categoria: categoriaDeGrupo(concepto, col.categoria > -1 ? f[col.categoria] : ""),
      pagador: pagador >= 0 ? pagador : null,
      entre: entre.length && entre.length < personas.length ? entre : null,
    });
  }
  if (!gastos.length) return { error: "vacio" };
  return { app: tricount ? "tricount" : "splitwise", personas, gastos: gastos.sort((a, b) => a.fecha.localeCompare(b.fecha)) };
}

// De lo leído a gastos del viaje. "tu" es tu columna: pasas a ser la persona 0,
// como en el resto de la extensión, y los demás van detrás en su orden.
// tasas[divisa][día] es lo que vale 1 de esa divisa en la tuya ese día. Lo que
// ya viene en tu divisa se guarda en la de allí, como lo del banco, porque un
// gasto no puede ir de una divisa a sí misma.
function gastosDelGrupo(leido, { tu = 0, to, alli, tasas, existentes = [], idBase = "s", cuando = 12 }) {
  const n = leido.personas.length;
  const orden = [tu, ...leido.personas.map((_, i) => i).filter((i) => i !== tu)];
  const nuevoIndice = (i) => orden.indexOf(i);
  const nuevos = [];
  let repetidos = 0;
  let sinTasa = 0;
  leido.gastos.forEach((g, k) => {
    const enLaTuya = g.divisa === to;
    const from = enLaTuya ? alli : g.divisa;
    const tasa = tasaDeEseDia(tasas?.[from], g.fecha);
    if (!(tasa > 0) || from === to) {
      sinTasa += 1;
      return;
    }
    const valor = enLaTuya ? g.importe : Math.round(g.importe * tasa * 100) / 100;
    if (yaApuntado([...existentes, ...nuevos], g.fecha, valor, to)) {
      repetidos += 1;
      return;
    }
    const [a, m, d] = g.fecha.split("-").map(Number);
    const gasto = crearGasto({
      id: `${idBase}${k.toString(36)}`, from, to, valor,
      cantidad: enLaTuya ? Math.round((g.importe / tasa) * 100) / 100 : g.importe,
      cuando: new Date(a, m - 1, d, cuando).getTime(),
      concepto: g.concepto, categoria: g.categoria, pago: "tarjeta", comision: 0,
      pagador: g.pagador === null ? 0 : nuevoIndice(g.pagador),
      entre: g.entre?.map(nuevoIndice),
    });
    if (gasto) nuevos.push(gasto);
  });
  // Tu nombre no: en la extensión tú eres "tú".
  const gente = orden.map((i, k) => (k === 0 ? "" : leido.personas[i]));
  return { nuevos, repetidos, sinTasa, personas: n, gente };
}

// Lo de un mismo día con el mismo importe ya está: lo apuntaste a mano o lo
// importaste antes. El concepto no lo miro, que el del banco nunca es el tuyo.
const yaApuntado = (gastos, fecha, importe, to) => gastos.some((g) => g.to === to
  && isoLocal(new Date(g.cuando)) === fecha && Math.abs(g.valor - importe) < 0.005);

function gastosDelBanco(movimientos, { from, to = "EUR", tasas, existentes = [], idBase = "b" }) {
  const nuevos = [];
  let repetidos = 0;
  movimientos.forEach((m, i) => {
    if (yaApuntado([...existentes, ...nuevos], m.fecha, m.importe, to)) {
      repetidos += 1;
      return;
    }
    const tasa = tasaDeEseDia(tasas, m.fecha);
    // Si el concepto trae lo que pagaste allí, esa es la cantidad, y lo que se
    // aparta del BCE es la comisión. Si no, la cantidad sale del BCE y la
    // comisión no la sé.
    const fuera = cargoEnDivisa(m.concepto);
    const real = fuera?.divisa === from ? fuera.cantidad : null;
    if (!real && !(tasa > 0)) return;
    const margen = real && tasa > 0 ? m.importe / (real * tasa) - 1 : null;
    const comision = margen !== null && margen >= COMISION_RARA.min && margen <= COMISION_RARA.max
      ? Math.max(0, redondearComision(margen * 100)) : 0;
    const [a, mes, d] = m.fecha.split("-").map(Number);
    const concepto = conceptoBanco(m.concepto);
    const gasto = crearGasto({
      id: `${idBase}${i.toString(36)}`, from, to, cuando: new Date(a, mes - 1, d, 12).getTime(),
      cantidad: real ?? Math.round((m.importe / tasa) * 100) / 100,
      valor: m.importe,
      concepto,
      categoria: adivinarCategoria(concepto) ?? CATEGORIA_POR_DEFECTO,
      pago: "tarjeta",
      comision,
    });
    if (gasto) nuevos.push(gasto);
  });
  return { nuevos, repetidos };
}

// Muchos bancos ponen en el concepto lo que pagaste allí: "LAWSON TOKYO
// 3.400,00 JPY" o "Importe origen 45,00 USD". Con eso y la tasa del BCE de ese
// día sale lo que te cobra de verdad la tarjeta. Lo de "1 EUR = 162,12 JPY" lo
// quito antes, que si no los 162 yenes parecían la compra.
const TASA_EN_CONCEPTO = /\b1\s*(?:EUR|€)\s*=\s*[\d.,]+\s*[A-Z]{3}\b|\b(?:tipo|cambio|tasa|rate)\b[^\d]{0,12}[\d.,]+/gi;

function cargoEnDivisa(concepto) {
  const limpio = String(concepto ?? "").replace(TASA_EN_CONCEPTO, " ");
  const precio = buscarPrecios(limpio).find((p) => p.divisa !== "EUR");
  return precio ? { cantidad: precio.cantidad, divisa: precio.divisa } : null;
}

// La comisión por compra en el extranjero, cuando el banco la cobra en otra línea.
const LINEA_COMISION = /\bcomisi[oó]n\b|\bfee\b/i;

// Lo que se aparta mucho no es comisión, es que he leído mal el concepto o la
// compra se devolvió a medias: fuera del 15 % por arriba o del 3 % por abajo.
const COMISION_RARA = { max: 0.15, min: -0.03 };

// tasas[divisa][fecha]: lo que vale 1 de esa divisa en euros ese día, del BCE.
function comisionReal(movimientos, tasas) {
  if (!Array.isArray(movimientos)) return null;
  const cargos = [];
  let comisiones = 0;
  for (const m of movimientos) {
    const fuera = cargoEnDivisa(m.concepto);
    if (!fuera) {
      if (LINEA_COMISION.test(m.concepto ?? "")) comisiones += m.importe;
      continue;
    }
    const tasa = tasaDeEseDia(tasas?.[fuera.divisa], m.fecha);
    if (!(tasa > 0)) continue;
    const justo = fuera.cantidad * tasa;
    const margen = m.importe / justo - 1;
    if (margen > COMISION_RARA.max || margen < COMISION_RARA.min) continue;
    cargos.push({ ...m, ...fuera, justo, margen });
  }
  if (cargos.length === 0) return null;
  // Las comisiones sueltas solo cuentan si hay compras fuera: si no, serán del
  // mantenimiento de la cuenta.
  const pagado = cargos.reduce((t, c) => t + c.importe, 0) + comisiones;
  const justo = cargos.reduce((t, c) => t + c.justo, 0);
  const pct = Math.max(0, Math.min(Math.round((pagado / justo - 1) * 1000) / 10, COMISION_MAX));
  return { n: cargos.length, pagado, justo, deMas: pagado - justo, comisiones, pct, divisas: [...new Set(cargos.map((c) => c.divisa))] };
}

function textoComisionReal(r, actual = 0) {
  if (!r) return null;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Sin partir el "2,9 %" en dos líneas.
  const pct = porCiento(numeros({ maximumFractionDigits: 1 }).format(r.pct)).replace(" ", "\u00a0");
  return {
    titulo: tr("comisionReal.titulo", { pct }),
    detalle: tr(r.n === 1 ? "comisionReal.detalleUna" : "comisionReal.detalle", { n: r.n, deMas: `${dinero.format(r.deMas)} EUR` }),
    igual: Math.abs(r.pct - actual) < 0.05,
  };
}

// La tarjeta del viaje, para enseñarla al volver: lo que cuenta de un vistazo.
// Los días son los del presupuesto si los tiene; si no, del primer gasto del día
// a día al último, como la media.
// El viaje como tique: una línea por categoría y, si hay más de siete, las
// pequeñas juntas. Van en céntimos y suman lo mismo que el total: el céntimo
// que baila al redondear va a la más gorda. Lo que te devolvieron, aparte.
const TIQUE_LINEAS = 7;

function lineasTique(gastos) {
  const [total] = sumarPorDivisa(gastos);
  if (!total) return [];
  const todas = desglose(gastos);
  if (!todas.length) return [];
  const cuantos = (categoria) => gastos.filter((g) => g.to === total.to && g.categoria === categoria && g.valor > 0).length;
  const lineas = todas.map((d) => ({ que: d.categoria, n: cuantos(d.categoria), total: Math.round(d.total * 100) }));
  if (lineas.length > TIQUE_LINEAS) {
    const resto = lineas.splice(TIQUE_LINEAS - 1);
    lineas.push({ que: "resto", n: resto.reduce((s, l) => s + l.n, 0), total: resto.reduce((s, l) => s + l.total, 0) });
  }
  const sinCuadrar = Math.round(total.total * 100) - lineas.reduce((s, l) => s + l.total, 0);
  if (sinCuadrar < -todas.length) lineas.push({ que: "devuelto", n: 0, total: sinCuadrar });
  else lineas[0].total += sinCuadrar;
  return lineas.map((l) => ({ ...l, total: l.total / 100 }));
}

function datosTarjeta(viaje, hoyIso = hoy()) {
  const { gastos = [], presupuesto = null } = viaje ?? {};
  const [total] = sumarPorDivisa(gastos);
  if (!total) return null;
  const diarios = delDiaADia(gastos);
  const fechas = gastosPorDia(diarios.length ? diarios : gastos).map((d) => d.dia).sort();
  const desde = presupuesto?.desde ?? fechas[0];
  const hasta = presupuesto?.hasta ?? fechas.at(-1);
  const { caro, dia } = destacados(gastos, hoyIso);
  const estado = estadoPresupuesto(presupuesto, gastos, hoyIso);
  const media = mediaPorDia(gastos);
  return {
    nombre: viaje.nombre || tr("viajes.sinNombre"),
    color: viaje.color ?? COLOR_POR_DEFECTO,
    desde,
    hasta,
    dias: Math.max(diasHasta(hasta, desde), 1),
    n: gastos.length,
    total,
    otras: sumarPorDivisa(gastos).slice(1),
    media: media ? { valor: media.media, to: media.to } : null,
    caro: caro ? { concepto: caro.concepto || nombreCategoria(caro.categoria), valor: caro.valor, to: caro.to, categoria: caro.categoria } : null,
    diaMas: dia ? { dia: dia.dia, total: dia.total, to: dia.to, nota: leerNotasDia(viaje.notasDia)[dia.dia] ?? null } : null,
    categorias: desglose(gastos).slice(0, 3),
    presupuesto: estado ? { importe: presupuesto.importe, to: presupuesto.to, queda: estado.queda } : null,
    comisiones: comisionesPagadas(gastos),
    cambio: cambioDelViaje(gastos),
    cabeza: porPersona(gastos, viaje.personas, viaje.estancias),
    ruta: paradasTarjeta(viaje, hoyIso),
    destino: divisaDelDestino(gastos, total.to),
    tique: lineasTique(gastos),
  };
}

// Revivir el viaje: día a día, lo de ese día y lo que llevabas, en la divisa
// del total. Lo de antes de salir (el vuelo, el hotel) cae el primer día, y lo
// de después, el último: si no, la película empezaría meses antes.
function diasRevivir(viaje) {
  const t = datosTarjeta(viaje);
  if (!t) return null;
  const { to } = t.total;
  const notas = leerNotasDia(viaje.notasDia);
  const porDia = new Map();
  for (const g of viaje.gastos) {
    if (g.to !== to) continue;
    const iso = isoLocal(new Date(g.cuando));
    const dia = iso < t.desde ? t.desde : iso > t.hasta ? t.hasta : iso;
    const d = porDia.get(dia) ?? { centimos: 0, caro: null };
    d.centimos += Math.round(g.valor * 100);
    if (!d.caro || g.valor > d.caro.valor) d.caro = g;
    porDia.set(dia, d);
  }
  const [a, m, d] = t.desde.split("-").map(Number);
  let llevas = 0;
  const dias = Array.from({ length: t.dias }, (_, i) => {
    const dia = isoLocal(new Date(a, m - 1, d + i));
    const suyo = porDia.get(dia);
    llevas += suyo?.centimos ?? 0;
    const caro = suyo?.caro;
    return {
      dia, n: i + 1, gastado: (suyo?.centimos ?? 0) / 100, llevas: llevas / 100,
      caro: caro ? { concepto: caro.concepto || nombreCategoria(caro.categoria), categoria: caro.categoria } : null,
      nota: notas[dia] ?? null,
    };
  });
  return { to, dias };
}

// Adónde fuiste, para la tarjeta de embarque: la divisa de allí que más pesa
// en lo gastado. Si todo fue en la tuya (una escapada sin cambiar), ninguna.
function divisaDelDestino(gastos, tuya) {
  const pesos = new Map();
  for (const g of gastos) {
    if (!g.from || g.from === tuya || !(g.valor > 0)) continue;
    pesos.set(g.from, (pesos.get(g.from) ?? 0) + g.valor);
  }
  return [...pesos].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

// Por dónde fuiste, si el viaje tiene tramos: cada sitio con lo que gastaste
// al día allí. Con uno solo no es una ruta, y lo de antes del primero no va.
function paradasTarjeta(viaje, hoyIso = hoy()) {
  const paradas = resumenTramos(viaje?.gastos ?? [], viaje?.tramos, { hoyIso, hasta: viaje?.presupuesto?.hasta ?? null })
    .filter((t) => t.id !== null)
    .map(({ nombre, dias, alDia, to, caro }) => ({ nombre, dias, alDia, to, caro: Boolean(caro) }));
  return paradas.length >= 2 ? paradas : null;
}

// "Kioto 85/día", sin céntimos ni divisa, que en la tarjeta van cuatro seguidas.
function textoParada({ nombre, alDia }) {
  if (alDia === null) return nombre;
  return `${nombre} ${tr("resumen.alDiaCorto", { valor: numeros({ maximumFractionDigits: alDia < 10 ? 1 : 0 }).format(alDia) })}`;
}

// Tu año viajando: todos los viajes, archivados también, contados solo con lo
// que gastaste ese año. Un viaje de Nochevieja cuenta en los dos.
const anioDe = (g) => new Date(g.cuando).getFullYear();

function aniosConGastos(lista) {
  const anios = new Set(lista.flatMap((v) => v.gastos.map(anioDe)));
  return [...anios].sort((a, b) => b - a);
}

const delAnioSolo = (lista, anio) => lista
  .map((v) => ({ ...v, gastos: v.gastos.filter((g) => anioDe(g) === anio) }))
  .filter((v) => v.gastos.length > 0);

// Los días fuera, sin contar dos veces los que se solapan: la escapada
// dentro de un viaje largo no te da más días.
function diasFuera(viajes) {
  const dias = new Set();
  for (const v of viajes) {
    const diarios = delDiaADia(v.gastos);
    const fechas = gastosPorDia(diarios.length ? diarios : v.gastos).map((d) => d.dia).sort();
    const [a, m, d] = fechas[0].split("-").map(Number);
    for (let i = 0; i < diasHasta(fechas.at(-1), fechas[0]); i += 1) dias.add(isoLocal(new Date(a, m - 1, d + i)));
  }
  return dias;
}

// El año entero en cuadritos, como el calendario de un viaje pero de enero a
// diciembre: una columna por semana, de lunes a domingo, con sus mismos tonos.
// Los días de viaje sin gastos, marcados aparte, que también estabas fuera.
function calorAnio(lista, anio) {
  const delAnio = delAnioSolo(lista, anio);
  const diarios = delDiaADia(delAnio.flatMap((v) => v.gastos));
  const to = sumarPorDivisa(diarios)[0]?.to;
  if (!to) return null;
  const porDia = new Map();
  for (const g of diarios) {
    if (g.to !== to) continue;
    const dia = isoLocal(new Date(g.cuando));
    porDia.set(dia, (porDia.get(dia) ?? 0) + g.valor);
  }
  const max = Math.max(0, ...porDia.values());
  const fuera = diasFuera(delAnio);
  // La primera columna empieza el lunes de la semana del 1 de enero.
  const inicio = new Date(anio, 0, 1 - ((new Date(anio, 0, 1).getDay() + 6) % 7));
  const semanas = [];
  for (let i = 0; ; i += 1) {
    const fecha = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + i);
    if (fecha.getFullYear() > anio && i % 7 === 0) break;
    if (i % 7 === 0) semanas.push([]);
    if (fecha.getFullYear() !== anio) {
      semanas.at(-1).push(null);
      continue;
    }
    const dia = isoLocal(fecha);
    const valor = porDia.get(dia) ?? 0;
    const nivel = valor > 0 && max > 0 ? Math.max(1, Math.ceil((valor / max) * CALOR_NIVELES)) : 0;
    semanas.at(-1).push({ dia, valor, nivel, fuera: fuera.has(dia) });
  }
  return { anio, to, max, semanas, dias: porDia.size };
}

function datosAnio(lista, anio) {
  const delAnio = delAnioSolo(lista, anio);
  const todos = delAnio.flatMap((v) => v.gastos);
  const totales = sumarPorDivisa(todos);
  const [total] = totales;
  if (!total) return null;
  const suyos = (gastos) => gastos.filter((g) => g.to === total.to);

  const dias = diasFuera(delAnio);

  const filas = compararViajes(delAnio).filter((f) => f.media !== null && f.to === total.to);
  const nombre = (id) => delAnio.find((v) => v.id === id)?.nombre || tr("viajes.sinNombre");
  const porMedia = [...filas].sort((a, b) => b.media - a.media);
  const fila = (f) => (f ? { nombre: nombre(f.id), media: f.media, to: f.to } : null);
  const diarios = suyos(delDiaADia(todos));
  const caro = diarios.length ? diarios.reduce((max, g) => (g.valor > max.valor ? g : max)) : null;
  const diasDiarios = new Set(diarios.map((g) => isoLocal(new Date(g.cuando))));
  const sumaDiarios = diarios.reduce((suma, g) => suma + g.valor, 0);
  // Las divisas por orden de llegada: es el orden del año.
  const divisas = [...new Set([...todos].sort((a, b) => a.cuando - b.cuando).map((g) => g.from))]
    .filter((code) => code !== total.to);

  return {
    anio,
    viajes: delAnio.length,
    dias: dias.size,
    total,
    otras: totales.slice(1),
    n: todos.length,
    // Contra los días fuera y no contra los días con gastos: el día del museo
    // gratis también estabas de viaje.
    media: dias.size >= 2 && diasDiarios.size ? { valor: sumaDiarios / dias.size, to: total.to } : null,
    // Con un viaje solo no hay más caro ni más barato.
    caroDia: porMedia.length >= 2 ? fila(porMedia[0]) : null,
    baratoDia: porMedia.length >= 2 ? fila(porMedia.at(-1)) : null,
    caro: caro ? { concepto: caro.concepto || nombreCategoria(caro.categoria), valor: caro.valor, to: caro.to, categoria: caro.categoria } : null,
    estrella: conceptoEstrella(todos),
    divisas,
    categorias: desglose(todos).slice(0, 3),
  };
}

// Tu año contra el anterior: días fuera, lo gastado y lo de cada día. El dinero
// solo si los dos años van en la misma divisa, que si no no se pueden comparar.
function anioContraAnterior(lista, anio) {
  const este = datosAnio(lista, anio);
  const antes = datosAnio(lista, anio - 1);
  if (!este || !antes) return null;
  const filas = [{ que: "dias", este: este.dias, antes: antes.dias }];
  if (este.total.to === antes.total.to) {
    filas.push({ que: "gasto", este: este.total.total, antes: antes.total.total });
    if (este.media && antes.media) filas.push({ que: "media", este: este.media.valor, antes: antes.media.valor });
  }
  return {
    anio, anterior: anio - 1, to: este.total.to,
    filas: filas.map((f) => ({ ...f, cambio: f.antes > 0 ? f.este / f.antes - 1 : null })),
  };
}

// Lo que te das al año para viajar. Cuenta lo gastado ese año en todos los
// viajes (archivados también) y, aparte, lo que aún te queda por gastar de los
// que tienes por delante con presupuesto: si no, en enero parece que sobra todo.
function leerTopeAnio(guardado) {
  const { importe, to } = guardado ?? {};
  return importe > 0 && Number.isFinite(importe) && isValidCode(to) ? { importe: Math.round(importe * 100) / 100, to } : null;
}

function cuentaDelAnio(lista, tope, anio, hoyIso = hoy()) {
  const t = leerTopeAnio(tope);
  if (!t) return null;
  const suma = (gastos) => gastos.filter((g) => g.to === t.to).reduce((total, g) => total + g.valor, 0);
  const gastado = suma(delAnioSolo(lista, anio).flatMap((v) => v.gastos));
  const planeados = lista
    .filter((v) => v.presupuesto?.to === t.to && v.presupuesto.hasta >= hoyIso && Number((v.presupuesto.desde ?? hoyIso).slice(0, 4)) === anio)
    .map((v) => ({ id: v.id, nombre: v.nombre, falta: Math.max(0, v.presupuesto.importe - suma(v.gastos)) }))
    .filter((v) => v.falta > 0);
  const planeado = planeados.reduce((total, v) => total + v.falta, 0);
  const redondo = (n) => Math.round(n * 100) / 100;
  return {
    anio, to: t.to, tope: t.importe, gastado: redondo(gastado), planeado: redondo(planeado), planeados,
    queda: redondo(t.importe - gastado - planeado),
  };
}

// La copia de seguridad guarda lo tuyo: viajes, avisos, historial y
// preferencias. Las tasas guardadas no, que caducan en un día.
const COPIA_APP = "ConversorDivisas";
const COPIA_VERSION = 1;

// Todo pasa por los mismos lectores que al abrir el popup: una copia tocada a
// mano o a medias no puede meter nada que el popup no se trague.
function limpiarCopia(crudo) {
  const d = crudo && typeof crudo === "object" ? crudo : {};
  const datos = { viajes: leerViajes(d.viajes, d.gastosViaje, d.presupuestoViaje) };
  const { from, to } = d.lastPair ?? {};
  if (isValidCode(from) && isValidCode(to)) datos.lastPair = { from, to };
  if (Array.isArray(d.paresRecientes)) datos.paresRecientes = leerRecientes(d.paresRecientes);
  if (Array.isArray(d.divisasExtra)) datos.divisasExtra = leerExtras(d.divisasExtra);
  if (Array.isArray(d.avisos)) datos.avisos = leerAvisos(d.avisos);
  if (leerSuscripciones(d.suscripciones).length) datos.suscripciones = leerSuscripciones(d.suscripciones);
  if (Array.isArray(d.historialConversiones)) datos.historialConversiones = leerHistorial(d.historialConversiones);
  if (d.rangoGrafico !== undefined) datos.rangoGrafico = leerRango(d.rangoGrafico);
  if (d.comisionBanco !== undefined) datos.comisionBanco = leerComision(d.comisionBanco);
  if (Array.isArray(d.tarjetasBanco)) datos.tarjetasBanco = leerTarjetas(d.tarjetasBanco);
  if (Object.keys(leerCajeroGratis(d.cajeroGratis)).length) datos.cajeroGratis = leerCajeroGratis(d.cajeroGratis);
  if (Object.keys(leerCajeroDiario(d.cajeroDiario)).length) datos.cajeroDiario = leerCajeroDiario(d.cajeroDiario);
  if (d.impuestoVenta !== undefined) datos.impuestoVenta = leerImpuesto(d.impuestoVenta);
  if (leerCafe(d.precioCafe)) datos.precioCafe = leerCafe(d.precioCafe);
  if (leerCafe(d.sueldoHora)) datos.sueldoHora = leerCafe(d.sueldoHora);
  if (d.pagoGasto !== undefined) datos.pagoGasto = leerPago(d.pagoGasto);
  if (d.cuentaReparto !== undefined) datos.cuentaReparto = leerCuenta(d.cuentaReparto);
  if (typeof d.insigniaActiva === "boolean") datos.insigniaActiva = d.insigniaActiva;
  if (typeof d.recordatorioActivo === "boolean") datos.recordatorioActivo = d.recordatorioActivo;
  if (RECORDATORIO_HORAS.includes(d.recordatorioHora)) datos.recordatorioHora = d.recordatorioHora;
  if (typeof d.tasaAlReves === "boolean") datos.tasaAlReves = d.tasaAlReves;
  if (d.idioma === "auto" || TEXTOS[d.idioma]) datos.idioma = d.idioma;
  if (leerDivisaCasa(d.divisaCasa)) datos.divisaCasa = d.divisaCasa;
  if (leerTopeAnio(d.topeAnio)) datos.topeAnio = leerTopeAnio(d.topeAnio);
  if (leerTopeAnio(d.topeSuscripciones)) datos.topeSuscripciones = leerTopeAnio(d.topeSuscripciones);
  if (leerVacacionesAnio(d.vacacionesAnio)) datos.vacacionesAnio = d.vacacionesAnio;
  if (TEMAS.includes(d.tema)) datos.tema = d.tema;
  if (ACENTOS.includes(d.acento)) datos.acento = d.acento;
  if (typeof d.compacto === "boolean") datos.compacto = d.compacto;
  if (TAMANOS_TEXTO.includes(d.tamano)) datos.tamano = d.tamano;
  if (typeof d.daltonico === "boolean") datos.daltonico = d.daltonico;
  if (esIso(d.pasaporteCaduca)) datos.pasaporteCaduca = d.pasaporteCaduca;
  if (leerComoPagar(d.comoMePagan)) datos.comoMePagan = leerComoPagar(d.comoMePagan);
  if (leerCategoriasPropias(d.categoriasPropias).length) datos.categoriasPropias = leerCategoriasPropias(d.categoriasPropias);
  if (Object.keys(leerNotasGrafico(d.notasGrafico)).length) datos.notasGrafico = leerNotasGrafico(d.notasGrafico);
  if (leerTasasPropias(d.tasasPropias).length) datos.tasasPropias = leerTasasPropias(d.tasasPropias);
  return datos;
}

// Las claves que borro antes de restaurar: las de la copia y las de antes de
// los viajes, para que no vuelvan a aparecer mezcladas.
const CLAVES_COPIA = [
  "viajes", "gastosViaje", "presupuestoViaje", "lastPair", "paresRecientes", "divisasExtra", "avisos",
  "historialConversiones", "rangoGrafico", "comisionBanco", "tarjetasBanco", "impuestoVenta", "pagoGasto", "cuentaReparto", "insigniaActiva", "tasaAlReves", "idioma",
  "recordatorioActivo", "recordatorioHora", "precioCafe", "sueldoHora", "categoriasPropias", "suscripciones", "cajeroGratis", "cajeroDiario", "divisaCasa", "tema", "comoMePagan", "tasasPropias", "acento", "compacto", "tamano", "daltonico", "topeAnio", "topeSuscripciones", "notasGrafico", "pasaporteCaduca", "vacacionesAnio",
];

// Lo que se lleva tu cuenta de Chrome a tus otros ordenadores: cómo lo tienes
// puesto, no lo que haces. Los viajes no, que no caben (la nube da 100 KB) y
// pisarse los gastos entre dos ordenadores sería peor. Los avisos de tasa
// tampoco: saltarían en cada ordenador que tengas abierto.
const CLAVES_SYNC = [
  "comisionBanco", "tarjetasBanco", "impuestoVenta", "precioCafe", "sueldoHora", "pagoGasto", "cuentaReparto", "divisasExtra",
  "paresRecientes", "rangoGrafico", "insigniaActiva", "tasaAlReves", "idioma", "recordatorioActivo", "recordatorioHora", "cajeroGratis", "cajeroDiario", "divisaCasa", "tema", "comoMePagan", "acento", "compacto", "tamano", "daltonico", "pasaporteCaduca", "vacacionesAnio",
];

// Lo que llega de otro ordenador pasa por los mismos lectores que la copia: si
// en el otro hay una versión vieja de la extensión, aquí no entra nada raro.
function limpiarSync(crudo) {
  const d = crudo && typeof crudo === "object" ? crudo : {};
  const limpio = limpiarCopia(Object.fromEntries(CLAVES_SYNC.filter((c) => c in d).map((c) => [c, d[c]])));
  return Object.fromEntries(CLAVES_SYNC.filter((c) => c in limpio).map((c) => [c, limpio[c]]));
}

// Solo lo que es distinto: si no, cada cambio volvería rebotado del otro lado.
function cambiosSync(origen, destino) {
  const limpio = limpiarSync(origen);
  const otro = destino ?? {};
  return Object.fromEntries(Object.entries(limpio).filter(([c, v]) => JSON.stringify(v) !== JSON.stringify(otro[c])));
}

// Al arrancar: lo que hay en la nube manda, que es lo último que tocaste en
// algún sitio; lo que solo tienes aquí sube. Así el ordenador nuevo coge lo
// tuyo y el de siempre no pierde nada la primera vez.
function mezclaInicial(local, nube) {
  const deNube = limpiarSync(nube);
  const deLocal = limpiarSync(local);
  const sube = Object.fromEntries(Object.entries(deLocal).filter(([c]) => !(c in deNube)));
  return { aLocal: cambiosSync(deNube, deLocal), aNube: sube };
}

// Las fotos de los tiques van al lado de los datos y no dentro: no están en el
// almacenamiento, sino en IndexedDB. Sin subir la versión, que una copia con
// fotos se puede restaurar igual con la extensión de antes; solo no las verá.
const TIQUE_EN_COPIA = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;

// Solo las de gastos que van en la copia, y solo si son imágenes de verdad.
function tiquesDeCopia(tiques, viajes) {
  if (!tiques || typeof tiques !== "object" || Array.isArray(tiques)) return {};
  const ids = new Set(todosLosViajes(viajes).flatMap((v) => [...v.gastos, ...(v.empresa ?? []), ...(v.papelera ?? [])].map((g) => g.id)));
  return Object.fromEntries(Object.entries(tiques).filter(([id, url]) => ids.has(id) && typeof url === "string" && TIQUE_EN_COPIA.test(url)));
}

function crearCopia(crudo, ahora = new Date(), tiques = {}) {
  const datos = limpiarCopia(crudo);
  const fotos = tiquesDeCopia(tiques, datos.viajes);
  return { app: COPIA_APP, version: COPIA_VERSION, creada: ahora.toISOString(), datos, ...(Object.keys(fotos).length ? { tiques: fotos } : {}) };
}

// La copia con contraseña, con lo que ya trae el navegador. Las vueltas son para
// que probar claves a lo bruto salga carísimo; abrirla tarda menos de un segundo.
const CLAVE_MIN = 8;
const CIFRADO_VUELTAS = 600000;
const CIFRADO_VUELTAS_MAX = 5000000;

// A trozos, que con las fotos de los tiques son megas y de una vez revienta la pila.
function bytesABase64(bytes) {
  let texto = "";
  for (let i = 0; i < bytes.length; i += 32768) texto += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(texto);
}

const base64ABytes = (texto) => Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));

// La misma clave con la ñ o la tilde escritas en otro ordenador tiene que valer.
async function llaveDeCopia(clave, sal, vueltas) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(clave.normalize("NFKC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: sal, iterations: vueltas }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

async function cifrarCopia(copia, clave) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const llave = await llaveDeCopia(clave, sal, CIFRADO_VUELTAS);
  const datos = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, llave, new TextEncoder().encode(JSON.stringify(copia)));
  return {
    app: COPIA_APP, version: COPIA_VERSION,
    cifrada: { vueltas: CIFRADO_VUELTAS, sal: bytesABase64(sal), iv: bytesABase64(iv), datos: bytesABase64(new Uint8Array(datos)) },
  };
}

const esCifradaBuena = (c) => Boolean(c) && ["sal", "iv", "datos"].every((k) => typeof c[k] === "string" && c[k])
  && Number.isInteger(c.vueltas) && c.vueltas > 0 && c.vueltas <= CIFRADO_VUELTAS_MAX;

// Con la clave mal o el archivo tocado falla igual: AES-GCM no distingue, y mejor así.
async function descifrarCopia(cifrada, clave) {
  let texto;
  try {
    const llave = await llaveDeCopia(clave, base64ABytes(cifrada.sal), cifrada.vueltas);
    const datos = await crypto.subtle.decrypt({ name: "AES-GCM", iv: base64ABytes(cifrada.iv) }, llave, base64ABytes(cifrada.datos));
    texto = new TextDecoder().decode(datos);
  } catch {
    return { error: "clave" };
  }
  return leerCopia(texto);
}

function leerCopia(texto) {
  let copia;
  try {
    copia = JSON.parse(texto);
  } catch {
    return { error: "json" };
  }
  if (copia?.app === COPIA_APP && copia.cifrada) {
    if (!Number.isInteger(copia.version) || copia.version > COPIA_VERSION) return { error: "version" };
    return esCifradaBuena(copia.cifrada) ? { cifrada: copia.cifrada } : { error: "json" };
  }
  if (!copia || copia.app !== COPIA_APP || !copia.datos || typeof copia.datos !== "object") return { error: "otra" };
  if (!Number.isInteger(copia.version) || copia.version > COPIA_VERSION) return { error: "version" };
  const creada = typeof copia.creada === "string" && !Number.isNaN(Date.parse(copia.creada)) ? copia.creada : null;
  const datos = limpiarCopia(copia.datos);
  const tiques = tiquesDeCopia(copia.tiques, datos.viajes);
  return { datos, creada, ...(Object.keys(tiques).length ? { tiques } : {}) };
}

// Un viaje para pasárselo al grupo. Con su propio tipo, para que no se pueda
// restaurar como copia y te borre todo. Las notas no viajan, que son tuyas.
const PAQUETE_TIPO = "viaje";
const PAQUETE_VERSION = 1;

function crearPaquete(viaje) {
  return {
    app: COPIA_APP, tipo: PAQUETE_TIPO, version: PAQUETE_VERSION,
    nombre: viaje.nombre, personas: viaje.personas, gente: viaje.gente ?? [],
    gastos: viaje.gastos.map(({ nota: _, ...g }) => g),
  };
}

function leerPaquete(texto) {
  let crudo;
  try {
    crudo = JSON.parse(texto);
  } catch {
    return { error: "json" };
  }
  if (!crudo || crudo.app !== COPIA_APP || crudo.tipo !== PAQUETE_TIPO) return { error: "otra" };
  if (!Number.isInteger(crudo.version) || crudo.version > PAQUETE_VERSION) return { error: "version" };
  const gastos = leerGastos(crudo.gastos);
  if (!gastos.length) return { error: "vacio" };
  return { nombre: limpiarNombreViaje(crudo.nombre), personas: leerPersonas(crudo.personas), gente: leerGente(crudo.gente), gastos };
}

// Cada uno tiene a la gente numerada a su manera: en su lista él es el 0.
// Primero por el nombre; el resto, a los huecos libres, tú el último, porque
// quien te manda el archivo no eres tú.
function quienEsQuien(paquete, viaje) {
  const n = paquete.personas;
  const mios = Math.max(leerPersonas(viaje.personas), n);
  const mapa = Array(n).fill(null);
  const libres = new Set([...Array(mios).keys()].slice(1).concat(0));
  for (let i = 1; i < n; i += 1) {
    const nombre = normalizar(paquete.gente[i] ?? "");
    if (!nombre) continue;
    const j = [...libres].find((k) => normalizar(viaje.gente?.[k] ?? "") === nombre);
    if (j !== undefined) {
      mapa[i] = j;
      libres.delete(j);
    }
  }
  return mapa.map((j) => {
    if (j !== null) return j;
    const [primero] = libres;
    libres.delete(primero);
    return primero;
  });
}

const mapaValido = (mapa) => new Set(mapa).size === mapa.length;

// Si lo del otro va entre dos y tú sois cuatro, su "todos" no son tus cuatro:
// por eso pongo quiénes entran. Con una sola persona en su viaje no dice nada.
function aMiViaje({ pagador, pusieron: _q, entre: _e, partes: _p, ...gasto }, original, n, mapa, personas) {
  const mio = (i) => mapa[i < n ? i : 0];
  const quien = mio(leerPagador(pagador));
  const entran = n > 1 ? quienesEntran(original, n).map(mio) : [];
  const suyas = partesDe(original, n);
  const pusieron = pusieronDe(original, n);
  return {
    ...gasto,
    ...(pagador === BOTE ? { pagador: BOTE } : quien ? { pagador: quien } : {}),
    ...(pusieron ? { pusieron: Object.fromEntries(Object.entries(pusieron).map(([i, v]) => [mio(Number(i)), v])) } : {}),
    ...(entran.length && entran.length < personas ? { entre: leerEntre(entran) } : {}),
    ...(suyas ? { partes: Object.fromEntries(Object.entries(suyas).map(([i, p]) => [mio(Number(i)), p])) } : {}),
  };
}

// Lo mismo el mismo día y por lo mismo puede ser la cena que apuntasteis los
// dos, o dos cafés iguales: lo marco y decide quien lo importa.
function gastosParaJuntar(paquete, viaje, mapa) {
  const ids = new Set(viaje.gastos.map((g) => g.id));
  const to = sumarPorDivisa(viaje.gastos)[0]?.to ?? viaje.presupuesto?.to ?? sumarPorDivisa(paquete.gastos)[0].to;
  const personas = Math.max(leerPersonas(viaje.personas), paquete.personas);
  const parecido = (g) => viaje.gastos.some((m) => m.from === g.from && Math.abs(m.cantidad - g.cantidad) < 0.005
    && isoLocal(new Date(m.cuando)) === isoLocal(new Date(g.cuando)));
  const nuevos = paquete.gastos.filter((g) => !ids.has(g.id));
  const validos = nuevos.filter((g) => g.to === to);
  return {
    to,
    personas,
    yaEstan: paquete.gastos.length - nuevos.length,
    otraDivisa: nuevos.length - validos.length,
    filas: validos.map((g) => ({ gasto: aMiViaje(g, g, paquete.personas, mapa, personas), repetido: parecido(g) })),
  };
}

// Ordenados por fecha: la lista va siempre de lo último a lo primero.
function juntarGastos(viaje, nuevos, personas) {
  return { gastos: [...nuevos, ...viaje.gastos].sort((a, b) => b.cuando - a.cuando), personas: Math.max(leerPersonas(viaje.personas), personas) };
}

// Cada cuánto conviene bajarse otra copia. Menos de un mes sería dar la lata.
const COPIA_CADA_DIAS = 30;

// Cuándo se apuntó, no de qué día es: la cena de la semana pasada que metes hoy
// tampoco está en la copia de ayer. El id empieza por la hora a la que se creó,
// con una "b" o una "s" delante si vino del banco o de Splitwise.
function apuntadoEn(gasto, ahora = Date.now()) {
  for (const desde of [0, 1]) {
    const trozo = String(gasto.id).slice(desde, desde + 8);
    const cuando = /^[0-9a-z]{8}$/.test(trozo) ? parseInt(trozo, 36) : NaN;
    if (cuando > Date.UTC(2020, 0, 1) && cuando <= ahora + 86400000) return cuando;
  }
  return gasto.cuando;
}

// Cuántos días hace de la última copia y qué se perdería hoy. Si nunca has
// hecho ninguna, cuenta desde lo primero que apuntaste.
function estadoCopia(viajes, ultima, ahora = Date.now()) {
  const hecha = Number.isFinite(ultima) && ultima > 0 ? ultima : null;
  const cuandos = todosLosViajes(viajes).flatMap((v) => [...v.gastos, ...(v.empresa ?? [])]).map((g) => apuntadoEn(g, ahora));
  const nuevos = hecha === null ? cuandos.length : cuandos.filter((c) => c > hecha).length;
  const desde = hecha ?? cuandos.reduce((a, b) => Math.min(a, b), ahora);
  const dias = Math.max(0, Math.floor((ahora - desde) / 86400000));
  return { hecha, dias, nuevos, toca: nuevos > 0 && dias >= COPIA_CADA_DIAS };
}

function textoEstadoCopia({ hecha, dias, nuevos }) {
  const sin = nuevos === 1 ? tr("copia.sinGuardar1") : tr("copia.sinGuardar", { n: numeros({ maximumFractionDigits: 0 }).format(nuevos) });
  if (hecha === null) return nuevos ? `${tr("copia.nunca")} · ${sin}` : "";
  const cuando = dias === 0 ? tr("copia.ultimaHoy") : dias === 1 ? tr("copia.ultimaAyer") : tr("copia.ultima", { n: dias });
  return `${cuando} · ${nuevos ? sin : tr("copia.alDia")}`;
}

// Las que se hacen solas, una al día y dentro de Chrome: para cuando borras algo
// sin querer. Si lo que se pierde es el ordenador, hace falta la del archivo.
const COPIAS_AUTO_MAX = 7;
// En total. El almacenamiento da 10 MB y lo primero es que quepan tus viajes.
const COPIAS_AUTO_PESO = 3_000_000;

function leerCopiasAuto(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado
    .filter((c) => c && Number.isFinite(c.creada) && c.creada > 0 && c.datos && typeof c.datos === "object")
    .sort((a, b) => b.creada - a.creada)
    .slice(0, COPIAS_AUTO_MAX);
}

// La primera vez que Chrome se despierta cada día, así la de hoy es de antes de
// lo que hagas hoy. Vacía o igual que la última no, que echaría a una buena.
function tocaCopiaAuto(lista, datos, ahora = Date.now()) {
  const { viajes, gastos, avisos, conversiones } = resumenCopia(datos);
  if (viajes <= 1 && !gastos && !avisos && !conversiones && !datos.suscripciones?.length) return false;
  const deDias = leerCopiasAuto(lista).filter((c) => !c.antes);
  if (deDias.some((c) => isoLocal(new Date(c.creada)) === isoLocal(new Date(ahora)))) return false;
  return !deDias.length || JSON.stringify(deDias[0].datos) !== JSON.stringify(datos);
}

// Con `antes`, la de justo antes de volver a otra, por si te arrepientes. De
// esas solo guardo la última.
function apuntarCopiaAuto(lista, datos, ahora = Date.now(), { antes = false, peso = COPIAS_AUTO_PESO } = {}) {
  const otras = leerCopiasAuto(lista).filter((c) => !(antes && c.antes));
  const nuevas = leerCopiasAuto([{ creada: ahora, ...(antes ? { antes } : {}), datos }, ...otras]);
  while (nuevas.length && JSON.stringify(nuevas).length > peso) nuevas.pop();
  return nuevas;
}

// Lo que cambiaría si vuelves a ella, que es lo que quieres saber antes de pulsar.
function textoCopiaAuto(datos, ahoraDatos) {
  const dif = resumenCopia(datos).gastos - resumenCopia(ahoraDatos).gastos;
  if (dif === 0) return tr("auto.igual");
  return tr(`auto.${dif > 0 ? "mas" : "menos"}${Math.abs(dif) === 1 ? "1" : ""}`, { n: numeros({ maximumFractionDigits: 0 }).format(Math.abs(dif)) });
}

function resumenCopia(datos) {
  return {
    viajes: todosLosViajes(datos.viajes).length,
    gastos: todosLosViajes(datos.viajes).reduce((suma, v) => suma + v.gastos.length + (v.empresa?.length ?? 0), 0),
    avisos: datos.avisos?.length ?? 0,
    conversiones: datos.historialConversiones?.length ?? 0,
  };
}
