// Los viajes: la gente, las cuentas entre todos, los resúmenes y el cajero.

// Cada viaje con sus gastos y su presupuesto. Con más de ocho el desplegable ya
// no cabe en el popup, y quien quiera guardar viajes viejos tiene el CSV.
const VIAJES_MAX = 8;
const NOMBRE_VIAJE_MAX = 24;

const limpiarNombreViaje = (nombre) => String(nombre ?? "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_VIAJE_MAX);

const viajeVacio = (id, nombre = "", color = COLOR_POR_DEFECTO) => ({ id, nombre: limpiarNombreViaje(nombre), gastos: [], presupuesto: null, cajero: [], personas: 1, color });

// El color de cada viaje, para saber de un vistazo en cuál estás apuntando. Los
// de antes, en el dorado de siempre.
const COLORES_VIAJE = ["oro", "azul", "coral", "jade", "lila", "rosa"];
const COLOR_POR_DEFECTO = "oro";
const leerColorViaje = (c) => (COLORES_VIAJE.includes(c) ? c : COLOR_POR_DEFECTO);

// Al nuevo, el primero que no tenga nadie. Con los seis cogidos, vuelta a empezar.
function colorLibre(lista) {
  const usados = new Set(lista.map((v) => v.color));
  return COLORES_VIAJE.find((c) => !usados.has(c)) ?? COLORES_VIAJE[lista.length % COLORES_VIAJE.length];
}

function siguienteColor(viajes, id) {
  return {
    ...viajes,
    lista: viajes.lista.map((v) => (v.id === id
      ? { ...v, color: COLORES_VIAJE[(COLORES_VIAJE.indexOf(leerColorViaje(v.color)) + 1) % COLORES_VIAJE.length] }
      : v)),
  };
}

// Los viajes de antes no dicen cuántos ibais: uno, que es como se veían.
const leerPersonas = (n) => (Number.isInteger(n) && n >= 1 && n <= PERSONAS_MAX ? n : 1);

// Cuándo estuvo cada uno: el día que llegó y el que se fue, los dos incluidos.
// Sin fechas, todo el viaje; con una sola, desde o hasta ahí. Un hueco en la
// lista es alguien sin fechas, y unas al revés no valen.
function leerEstancias(guardado) {
  if (!Array.isArray(guardado)) return [];
  const estancias = guardado.slice(0, PERSONAS_MAX).map((e) => {
    const desde = esIso(e?.desde) ? e.desde : null;
    const hasta = esIso(e?.hasta) ? e.hasta : null;
    if (!desde && !hasta) return null;
    if (desde && hasta && hasta < desde) return null;
    return { ...(desde ? { desde } : {}), ...(hasta ? { hasta } : {}) };
  });
  while (estancias.length && !estancias.at(-1)) estancias.pop();
  return estancias;
}

function ponerEstancia(estancias, i, { desde = null, hasta = null } = {}) {
  if (!Number.isInteger(i) || i < 0 || i >= PERSONAS_MAX) return leerEstancias(estancias);
  const nuevas = [...leerEstancias(estancias)];
  while (nuevas.length <= i) nuevas.push(null);
  nuevas[i] = { desde, hasta };
  return leerEstancias(nuevas);
}

const estabaEse = (estancias, i, dia) => {
  const e = estancias?.[i];
  return !e || ((!e.desde || dia >= e.desde) && (!e.hasta || dia <= e.hasta));
};

// En un gasto de todos entran solo los que estaban ese día: la cena del
// martes no la paga quien llegó el jueves. Si elegiste a mano quién entra,
// eso manda. Y si con las fechas no queda nadie, todos, que algo está mal puesto.
function entranEnGasto(gasto, n, estancias) {
  if (!estancias?.length || entreDe(gasto, n)) return quienesEntran(gasto, n);
  const dia = isoLocal(new Date(gasto.cuando));
  const estaban = [...Array(n).keys()].filter((i) => estabaEse(estancias, i, dia));
  return estaban.length ? estaban : [...Array(n).keys()];
}

// Lo que sale por cabeza en la divisa principal, que es la del total de arriba.
// Si alguno no entra en todo, "por cabeza" ya no es de nadie: va lo tuyo.
function porPersona(gastos, personas, estancias = []) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal || leerPersonas(personas) < 2) return null;
  const consumo = consumoGente(gastos, personas, estancias);
  if (consumo && !consumo.igual) {
    const [tuyo] = consumo.gente;
    return { total: tuyo.parte, to: principal.to, personas, alDia: tuyo.alDia, tuyo: true };
  }
  const media = mediaPorDia(gastos);
  return { total: principal.total / personas, to: principal.to, personas, alDia: media ? media.media / personas : null };
}

// Lo que le toca a cada uno, no lo que ha pagado: lo de todos a partes iguales
// y lo de unos pocos solo entre ellos. Lo de al día, sin lo pagado aparte y con
// los mismos días que la media de arriba, como el por cabeza.
function consumoGente(gastos, personas, estancias = []) {
  const n = leerPersonas(personas);
  const cuentas = cuentasViaje(gastos, n, [], [], estancias);
  if (!cuentas) return null;
  const media = mediaPorDia(gastos);
  const diario = media ? cuentasViaje(delDiaADia(gastos), n, [], [], estancias) : null;
  const total = cuentas.gente.reduce((suma, p) => suma + p.parte, 0);
  // Al día, contra los días que estuvo cada uno, no contra los del viaje.
  const suyos = (i) => {
    const e = estancias?.[i];
    return e?.desde && e?.hasta ? Math.max(1, Math.min(media.dias, diasHasta(e.hasta, e.desde))) : media.dias;
  };
  return {
    to: cuentas.to,
    igual: !gastos.some((g) => g.to === cuentas.to && (esRepartoDesigual(g, n) || entranEnGasto(g, n, estancias).length < n)),
    gente: cuentas.gente.map((p, i) => ({
      parte: p.parte,
      fraccion: total > 0 ? p.parte / total : 0,
      alDia: diario ? diario.gente[i].parte / suyos(i) : null,
    })),
  };
}

const NOMBRE_PERSONA_MAX = 14;

// Solo los que has escrito; los huecos se quedan vacíos y salen como "Persona 3".
function leerGente(guardado) {
  if (!Array.isArray(guardado)) return [];
  const gente = guardado.slice(0, PERSONAS_MAX)
    .map((n) => String(typeof n === "string" ? n : "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_PERSONA_MAX));
  while (gente.length && !gente.at(-1)) gente.pop();
  return gente;
}

function ponerNombre(gente, i, nombre) {
  if (!Number.isInteger(i) || i < 0 || i >= PERSONAS_MAX) return leerGente(gente);
  const nueva = [...leerGente(gente)];
  while (nueva.length <= i) nueva.push("");
  nueva[i] = nombre;
  return leerGente(nueva);
}

const nombrePersona = (gente, i) => gente?.[i] || (i === 0 ? tr("gente.tu") : tr("gente.persona", { n: i + 1 }));

// La letra del botón. Sin nombre, el número, que "P" serían todos.
function inicialPersona(gente, i) {
  const nombre = gente?.[i];
  if (nombre) return [...nombre][0].toLocaleUpperCase(localeActual());
  return i === 0 ? tr("gente.tuInicial") : String(i + 1);
}

// En qué divisa le cobras a cada uno: Ana vive en Londres y te paga en libras.
// Como la gente, por posición; un hueco es que paga en la del viaje.
function leerDivisasGente(guardado) {
  if (!Array.isArray(guardado)) return [];
  const divisas = guardado.slice(0, PERSONAS_MAX).map((c) => (typeof c === "string" && isValidCode(c) ? c : ""));
  while (divisas.length && !divisas.at(-1)) divisas.pop();
  return divisas;
}

function ponerDivisaPersona(divisas, i, code) {
  if (!Number.isInteger(i) || i < 0 || i >= PERSONAS_MAX) return leerDivisasGente(divisas);
  const nuevas = [...leerDivisasGente(divisas)];
  while (nuevas.length <= i) nuevas.push("");
  nuevas[i] = code;
  return leerDivisasGente(nuevas);
}

// De quién es la divisa de un pago: del otro, que tú ya sabes lo que son en la
// tuya. Entre dos que no eres tú, la de quien paga. A una pareja, la del primero que la tenga.
function divisaDelPago({ de, a, deJuntos, aJuntos }, divisas) {
  if (de === BOTE || a === BOTE) return null;
  const lista = leerDivisasGente(divisas);
  const quienes = de === 0 ? aJuntos ?? [a] : deJuntos ?? [de];
  return quienes.map((i) => lista[i]).find(Boolean) ?? null;
}

// Lo que es en la suya, con las tasas de hoy hacia la del viaje (lo que vale 1
// de cada divisa en la del viaje). Con la misma divisa o sin tasa, nada.
function enSuDivisa(importe, to, code, tasas) {
  if (!code || code === to || !(importe > 0) || !(tasas?.[code] > 0)) return null;
  return { cantidad: importe / tasas[code], code };
}

const textoEnSuDivisa = (s) => (s ? ` (≈ ${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(s.cantidad)} ${s.code})` : "");

// Los que van a medias en todo: al saldar cuentan como uno y salen menos pagos.
// De dos en dos, y nadie en dos parejas a la vez.
function leerParejas(guardado) {
  if (!Array.isArray(guardado)) return [];
  const cogidos = new Set();
  const buenas = [];
  for (const par of guardado) {
    if (!Array.isArray(par) || par.length !== 2) continue;
    const [a, b] = [...par].sort((x, y) => x - y);
    if (![a, b].every((i) => Number.isInteger(i) && i >= 0 && i < PERSONAS_MAX && !cogidos.has(i)) || a === b) continue;
    cogidos.add(a).add(b);
    buenas.push([a, b]);
  }
  return buenas;
}

// "cd sorteo ana luis marta": quién paga esta, a suertes. Con comas o una "y" en
// medio los nombres pueden llevar espacios.
const HAY_SORTEO = /^\s*(?:sorteo|sortear|a\s+suertes|qui[eé]n\s+paga|raffle|draw\s+lots|pick\s+one|who\s+pays)(?:\s+(?:entre\s+|between\s+)?(.+?))?\s*\??\s*$/i;
const SORTEO_MAX = 20;

function leerSorteo(texto) {
  const m = String(texto ?? "").match(HAY_SORTEO);
  if (!m) return null;
  const lista = m[1] ?? "";
  const trozos = /,/.test(lista) ? lista.split(/\s*,\s*(?:(?:y|e|and|&)\s+)?|\s+(?:y|e|and|&)\s+/i) : lista.split(/\s+(?:(?:y|e|and|&)\s+)?/i);
  const nombres = trozos.map((n) => n.trim()).filter(Boolean).slice(0, SORTEO_MAX);
  // Escritos deprisa van en minúsculas.
  return { nombres: nombres.map((n) => n[0].toLocaleUpperCase(localeActual()) + n.slice(1)) };
}

const sortear = (n, azar = Math.random) => Math.min(n - 1, Math.floor(azar() * n));

// Sin nombres, la gente del viaje, y ahí el primero eres tú.
function textoSorteo(nombres, i, conmigo = false) {
  if (nombres.length < 2) return `🎲 ${tr("sorteo.faltan")}`;
  const lista = new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(nombres);
  return `🎲 ${conmigo && i === 0 ? tr("sorteo.tu") : tr("sorteo.paga", { nombre: nombres[i] })} · ${tr("sorteo.entre", { lista })}`;
}

// La ruleta: un gajo por persona, desde arriba y como las agujas del reloj.
function gajosRuleta(n, r) {
  const punto = (g) => [Math.sin(g) * r, -Math.cos(g) * r].map((v) => Math.round(v * 100) / 100).join(" ");
  const ancho = (Math.PI * 2) / n;
  return Array.from({ length: n }, (_, i) => {
    const medio = (i + 0.5) * ancho;
    return {
      d: `M0 0L${punto(i * ancho)}A${r} ${r} 0 0 1 ${punto((i + 1) * ancho)}Z`,
      x: Math.sin(medio) * r * 0.66,
      y: -Math.cos(medio) * r * 0.66,
    };
  });
}

// Hasta dónde girar para que el de arriba sea i. Siempre hacia delante desde donde
// se quedó, y sin parar pegado a una raya, que parecería trampa.
function giroRuleta(n, i, { desde = 0, vueltas = 5, azar = Math.random } = {}) {
  const gajo = 360 / n;
  const parada = 360 - (i + 0.15 + azar() * 0.7) * gajo;
  return (Math.floor(desde / 360) + vueltas) * 360 + parada;
}

// Siendo dos no hay parejas que valgan: no quedaría nadie a quien pagar.
const parejasDe = (parejas, personas) => (leerPersonas(personas) < 3 ? [] : leerParejas(parejas).filter(([, b]) => b < leerPersonas(personas)));

const juntarPareja = (parejas, a, b) => leerParejas([...leerParejas(parejas).filter((p) => !p.includes(a) && !p.includes(b)), [a, b]]);
const separarPareja = (parejas, i) => leerParejas(parejas).filter((p) => !p.includes(i));

// "Ana y Luis", y contigo, "Ana y tú".
function nombresJuntos(gente, quienes) {
  const nombres = quienes.filter((i) => i !== 0).map((i) => nombrePersona(gente, i));
  if (quienes.includes(0)) nombres.push(tr("entre.tu"));
  return new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(nombres);
}

// Quién ha puesto cuánto y quién le debe a quién, en la divisa del total. Si
// bajas la gente, lo que pagó alguien que ya no está cuenta como tuyo.
// Todo en céntimos: la parte de cada uno sale de repartirCentimos y así lo que
// se debe cuadra siempre con lo pagado, sin un céntimo de más ni de menos.
function cuentasViaje(gastos, personas, saldados = [], bote = [], estancias = [], parejas = []) {
  const n = leerPersonas(personas);
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal || n < 2) return null;
  const pagado = Array(n).fill(0);
  let delBote = 0;
  // Los de todos se reparten juntos, como siempre; los de unos pocos, cada
  // grupo por su lado. Así los viajes de antes salen al céntimo igual.
  const grupos = new Map();
  for (const g of gastos) {
    if (g.to !== principal.to) continue;
    const centimos = Math.round(g.valor * 100);
    if (esDelBote(g)) delBote += centimos;
    else for (const p of pagadoPor(g, n)) pagado[p.i] += p.centimos;
    const entre = entranEnGasto(g, n, estancias);
    const reparto = partesDe(g, n);
    const clave = `${entre.join(",")}|${JSON.stringify(reparto)}`;
    grupos.set(clave, { entre, pesos: entre.map((i) => reparto?.[i] ?? 1), centimos: (grupos.get(clave)?.centimos ?? 0) + centimos });
  }
  // Lo que cada uno echa al bote cuenta como pagado por él. El bote va como
  // uno más al final (el n), y lo que le sobra es lo que tiene que devolver.
  let puesto = 0;
  for (const a of leerBote(bote)) {
    if (a.to !== principal.to) continue;
    const centimos = Math.round(a.importe * 100);
    pagado[a.quien < n ? a.quien : 0] += centimos;
    puesto += centimos;
  }
  const partes = Array(n).fill(0);
  for (const { entre, pesos, centimos } of grupos.values()) {
    repartirPorPartes(centimos, pesos).forEach((c, k) => { partes[entre[k]] += c; });
  }
  const saldo = [...pagado.map((p, i) => p - partes[i]), delBote - puesto];
  const hayBote = puesto > 0 || delBote > 0;
  const sitio = (i) => (i === BOTE ? n : i < n ? i : 0);
  const quien = (i) => (i === n ? BOTE : i);

  // Lo ya devuelto mueve el saldo de los dos y nada más, así que si luego
  // cambia un gasto lo que queda se recalcula solo. Si alguien pagó de más,
  // le toca cobrar a él.
  let devuelto = 0;
  const hechos = [];
  for (const s of leerSaldados(saldados)) {
    const de = sitio(s.de);
    const a = sitio(s.a);
    if (s.to !== principal.to || de === a) continue;
    const centimos = Math.round(s.importe * 100);
    saldo[de] += centimos;
    saldo[a] -= centimos;
    devuelto += centimos;
    hechos.push({ ...s, de: quien(de), a: quien(a) });
  }

  // El que más debe paga al que más tiene que cobrar, hasta que no quede nada:
  // salen como mucho n-1 pagos (n, con el bote).
  // Las parejas, en un solo saldo: el de los dos va al primero.
  const juntas = parejasDe(parejas, n);
  const junto = [...saldo];
  for (const [x, y] of juntas) {
    junto[x] += junto[y];
    junto[y] = 0;
  }
  const par = (i) => juntas.find((p) => p[0] === i);
  const deben = junto.map((s, i) => ({ i, s: -s })).filter((d) => d.s > 0).sort((a, b) => b.s - a.s);
  const cobran = junto.map((s, i) => ({ i, s })).filter((c) => c.s > 0).sort((a, b) => b.s - a.s);
  const pagos = [];
  let d = 0;
  let c = 0;
  while (d < deben.length && c < cobran.length) {
    const importe = Math.min(deben[d].s, cobran[c].s);
    const [deJuntos, aJuntos] = [par(deben[d].i), par(cobran[c].i)];
    pagos.push({ de: quien(deben[d].i), a: quien(cobran[c].i), importe: importe / 100, ...(deJuntos ? { deJuntos } : {}), ...(aJuntos ? { aJuntos } : {}) });
    deben[d].s -= importe;
    cobran[c].s -= importe;
    if (deben[d].s === 0) d += 1;
    if (cobran[c].s === 0) c += 1;
  }
  return {
    to: principal.to,
    gente: pagado.map((p, i) => ({ pagado: p / 100, parte: partes[i] / 100, saldo: saldo[i] / 100 })),
    pagos,
    saldados: hechos,
    ...(juntas.length ? { parejas: juntas } : {}),
    devuelto: devuelto / 100,
    queda: pagos.reduce((suma, p) => suma + Math.round(p.importe * 100), 0) / 100,
    bote: hayBote ? { puesto: puesto / 100, gastado: delBote / 100, queda: (puesto - delBote) / 100 } : null,
  };
}

// Las deudas dibujadas: a la izquierda los que deben, a la derecha los que
// cobran, y una curva de cada uno a quien le paga. Más de diez caras ya no se
// leen en el ancho del panel, y para eso está la lista de debajo.
const DEUDAS_ANCHO = 260;
const DEUDAS_FILA = 36;
const DEUDAS_MARGEN = 16;
const DEUDAS_CARA = 10;
const DEUDAS_MAX = 10;

// Un punto de la curva: con t < 0,5 la cifra queda más cerca del que paga, y así
// dos flechas que se cruzan en medio no se pisan las cifras.
const enCurva = (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;

function dibujoDeudas(pagos) {
  if (!Array.isArray(pagos) || !pagos.length) return null;
  const unicos = (lista) => [...new Set(lista)];
  const deben = unicos(pagos.map((p) => p.de));
  const cobran = unicos(pagos.map((p) => p.a));
  if (deben.length + cobran.length > DEUDAS_MAX) return null;
  const filas = Math.max(deben.length, cobran.length);
  const alto = filas * DEUDAS_FILA + DEUDAS_MARGEN;
  const columna = (lista, x, lado) => lista.map((quien, i) => ({
    quien, lado, x, y: Math.round(alto / 2 + (i - (lista.length - 1) / 2) * DEUDAS_FILA),
  }));
  const nodos = [...columna(deben, DEUDAS_MARGEN + DEUDAS_CARA, "debe"), ...columna(cobran, DEUDAS_ANCHO - DEUDAS_MARGEN - DEUDAS_CARA, "cobra")];
  const donde = (quien, lado) => nodos.find((n) => n.quien === quien && n.lado === lado);
  const mayor = Math.max(...pagos.map((p) => p.importe));
  const flechas = pagos.map((p, i) => {
    const a = donde(p.de, "debe");
    const b = donde(p.a, "cobra");
    const x1 = a.x + DEUDAS_CARA + 3;
    const x2 = b.x - DEUDAS_CARA - 5;
    const medio = (x1 + x2) / 2;
    const t = pagos.length === 1 ? 0.5 : 0.4;
    return {
      i, de: p.de, a: p.a, importe: p.importe,
      d: `M${x1} ${a.y}C${medio} ${a.y} ${medio} ${b.y} ${x2} ${b.y}`,
      etiqueta: { x: Math.round(enCurva(x1, medio, medio, x2, t)), y: Math.round(enCurva(a.y, a.y, b.y, b.y, t)) },
      // De 1 a 3 de grueso: la deuda grande se ve grande, la pequeña no desaparece.
      grosor: Math.round((1 + 2 * Math.sqrt(p.importe / mayor)) * 10) / 10,
    };
  });
  return { ancho: DEUDAS_ANCHO, alto, nodos, flechas };
}

// La próxima ronda, a quien más por debajo va de lo suyo: así las cuentas se
// van cuadrando solas sin tener que pasaros dinero. Por debajo de un euro (o
// de lo que sea) ya estáis en paz y no le toca a nadie.
const PROXIMA_MINIMO = 1;

function quienPagaLaProxima(cuentas) {
  if (!cuentas) return null;
  // En pareja cuenta lo de los dos: si uno va corto y el otro largo, no les toca.
  const saldoDe = (k) => {
    const par = cuentas.parejas?.find((p) => p.includes(k)) ?? [k];
    return par.reduce((suma, j) => suma + Math.round(cuentas.gente[j].saldo * 100), 0) / 100;
  };
  let i = 0;
  cuentas.gente.forEach((p, k) => {
    if (saldoDe(k) < saldoDe(i) || (saldoDe(k) === saldoDe(i) && p.saldo < cuentas.gente[i].saldo)) i = k;
  });
  const falta = -saldoDe(i);
  return falta < PROXIMA_MINIMO ? null : { i, falta };
}

// Lo que ya se ha pagado entre vosotros. Lo de antes no lo trae: nada.
function leerSaldados(guardado) {
  if (!Array.isArray(guardado)) return [];
  const vale = (i) => i === BOTE || (Number.isInteger(i) && i >= 0 && i < PERSONAS_MAX);
  return guardado
    .filter((s) => s && vale(s.de) && vale(s.a) && s.de !== s.a && isValidCode(s.to)
      && Number.isFinite(s.importe) && s.importe > 0 && typeof s.id === "string" && s.id)
    .map(({ id, de, a, importe, to, cuando }) => ({ id, de, a, importe: Math.round(importe * 100) / 100, to, cuando: Number.isFinite(cuando) ? cuando : 0 }));
}

function saldarPago(saldados, { de, a, importe }, to, { id, cuando = Date.now() }) {
  return leerSaldados([...leerSaldados(saldados), { id, de, a, importe, to, cuando }]);
}

// Lo que te ha dado de lo que te debe. De más no vale: entonces le deberías tú.
function pagoAMedias(pago, importe) {
  const centimos = Math.round(importe * 100);
  return centimos > 0 && centimos <= Math.round(pago.importe * 100) ? { ...pago, importe: centimos / 100 } : null;
}

// Cuánto lleva ya pagado de esa deuda, de 0 a 1.
function avancePago({ de, a, importe }, saldados) {
  const dado = saldados.filter((s) => s.de === de && s.a === a).reduce((suma, s) => suma + s.importe, 0);
  return dado > 0 ? dado / (dado + importe) : 0;
}

const quitarSaldado = (saldados, id) => leerSaldados(saldados).filter((s) => s.id !== id);

// Lo que cada uno echa al bote. Va en la divisa del total, como las cuentas.
const BOTE_MAX = 60;

function leerBote(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado
    .filter((a) => a && Number.isInteger(a.quien) && a.quien >= 0 && a.quien < PERSONAS_MAX && isValidCode(a.to)
      && Number.isFinite(a.importe) && a.importe > 0 && typeof a.id === "string" && a.id)
    .slice(-BOTE_MAX)
    .map(({ id, quien, importe, to, cuando }) => ({ id, quien, importe: Math.round(importe * 100) / 100, to, cuando: Number.isFinite(cuando) ? cuando : 0 }));
}

// "Poned 50 cada uno": con quien a null lo pone todo el mundo de una vez.
function ponerEnBote(bote, { quien = null, importe, to, personas }, { id, cuando = Date.now() }) {
  if (!(importe > 0) || !isValidCode(to)) return leerBote(bote);
  const quienes = quien === null ? [...Array(leerPersonas(personas)).keys()] : [quien];
  return leerBote([...leerBote(bote), ...quienes.map((q, k) => ({ id: `${id}${k}`, quien: q, importe, to, cuando }))]);
}

const quitarDelBote = (bote, id) => leerBote(bote).filter((a) => a.id !== id);

// Lo de cada uno, juntando lo que echó en varias veces, en el orden de la gente.
function aportesPorPersona(bote, personas, to) {
  const n = leerPersonas(personas);
  const suma = Array(n).fill(0);
  for (const a of leerBote(bote)) if (a.to === to) suma[a.quien < n ? a.quien : 0] += Math.round(a.importe * 100);
  return suma.map((c) => c / 100);
}

// Lo lleno que está el bote, de 0 a 1, para el tarro. Sin nada puesto, vacío.
const llenadoBote = (b) => (b && b.puesto > 0 ? Math.min(Math.max(b.queda / b.puesto, 0), 1) : 0);

function fraseSaldado({ de, a, importe }, gente, to) {
  const valor = `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(importe)} ${to}`;
  if (de === BOTE) return a === 0 ? tr("bote.teDevolvio", { valor }) : tr("bote.leDevolvio", { a: nombrePersona(gente, a), valor });
  if (a === BOTE) return de === 0 ? tr("bote.pusiste", { valor }) : tr("bote.puso", { de: nombrePersona(gente, de), valor });
  if (a === 0) return tr("gente.tePago", { de: nombrePersona(gente, de), valor });
  if (de === 0) return tr("gente.lesPagaste", { a: nombrePersona(gente, a), valor });
  return tr("gente.lePago", { de: nombrePersona(gente, de), a: nombrePersona(gente, a), valor });
}

// Contado desde ti, que eres quien lo lee: "Ana te debe", "le debes a Luis".
function frasePago({ de, a, importe, deJuntos, aJuntos }, gente, to) {
  const valor = `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(importe)} ${to}`;
  if (de === BOTE) return a === 0 ? tr("bote.teToca", { valor }) : tr("bote.leToca", { a: nombrePersona(gente, a), valor });
  if (a === BOTE) return de === 0 ? tr("bote.pones", { valor }) : tr("bote.pone", { de: nombrePersona(gente, de), valor });
  const datos = {
    de: deJuntos ? nombresJuntos(gente, deJuntos) : nombrePersona(gente, de),
    a: aJuntos ? nombresJuntos(gente, aJuntos) : nombrePersona(gente, a),
    valor,
  };
  if (a === 0) return tr(`gente.${aJuntos ? "os" : "te"}${deJuntos ? "Deben" : "Debe"}`, datos);
  if (de === 0 && deJuntos) return tr(aJuntos ? "gente.lesDebeis" : "gente.leDebeis", datos);
  if (de === 0) return tr(aJuntos ? "gente.lesDebesA" : "gente.lesDebes", datos);
  if (aJuntos) return tr(deJuntos ? "gente.lesDeben" : "gente.lesDebe", datos);
  return tr(deJuntos ? "gente.deben" : "gente.debe", datos);
}

// El mensaje para cobrarle a uno por privado, con lo justo para que lo pueda
// repasar: lo que le toca, lo que puso y lo que ya te dio. Sale de las mismas
// cuentas que la pantalla, así que lo que pone que te debe es lo mismo al céntimo.
const COBRO_GASTOS_MAX = 6;

// Cómo te pagan: un enlace de PayPal o Revolut, tu Bizum, lo que uses. Va al
// mensaje tal cual lo escribes, en una sola línea.
const COMO_PAGAR_MAX = 80;
const leerComoPagar = (valor) => (typeof valor === "string" ? valor.replace(/\s+/g, " ").trim().slice(0, COMO_PAGAR_MAX) : "");

// Las que deja cobrar PayPal. Con otra el enlace va sin importe, que si no da error.
const DIVISAS_PAYPAL = ["AUD", "BRL", "CAD", "CHF", "CNY", "CZK", "DKK", "EUR", "GBP", "HKD", "HUF", "ILS", "JPY", "MXN", "MYR", "NOK", "NZD", "PHP", "PLN", "SEK", "SGD", "THB", "USD"];
const PAYPAL_SIN_DECIMALES = ["JPY", "HUF"];

// A un paypal.me se le puede poner el importe detrás, y al abrirlo ya sale
// escrito. Si ya le pusiste tú uno, o es otra cosa, no lo toco.
function lineaDePago(como, importe, divisa) {
  const texto = leerComoPagar(como);
  const paypal = texto.match(/^(?:https?:\/\/)?(?:www\.)?paypal\.me\/([\w.-]+)\/?$/i);
  if (!paypal) return texto;
  const enlace = `https://paypal.me/${paypal[1]}`;
  if (!(importe > 0) || !DIVISAS_PAYPAL.includes(divisa)) return enlace;
  const cifra = PAYPAL_SIN_DECIMALES.includes(divisa) ? Math.round(importe) : Number(importe.toFixed(2));
  return `${enlace}/${cifra}${divisa}`;
}

// Para el QR solo sirve lo que el móvil abre al escanearlo: un enlace. Un Bizum
// o un IBAN escritos se quedarían en un texto en la pantalla del otro.
function enlaceDePago(como, importe, divisa) {
  const linea = lineaDePago(como, importe, divisa);
  if (/^https?:\/\/\S+$/i.test(linea)) return linea;
  return /^[\w-]+(\.[\w-]+)+\/\S+$/.test(linea) ? `https://${linea}` : null;
}

function mensajeCobro({ nombre, gastos, personas, gente, saldados, bote, estancias, parejas, comoPagar, divisasGente, tasas }, quien) {
  const n = leerPersonas(personas);
  const cuentas = cuentasViaje(gastos, n, saldados, bote, estancias, parejas);
  const pago = cuentas?.pagos.find((p) => p.de === quien && p.a === 0);
  if (!pago) return "";
  const { to } = cuentas;
  const nf = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dinero = (v) => `${nf.format(v)} ${to}`;
  // A una pareja se le cobra junta: lo de los dos, sumado.
  const ellos = pago.deJuntos ?? [quien];
  const sumar = (que) => ellos.reduce((suma, i) => suma + Math.round(cuentas.gente[i][que] * 100), 0) / 100;
  const suyo = { parte: sumar("parte"), pagado: sumar("pagado") };
  const esSuyo = (i) => ellos.includes(i);
  const total = sumarPorDivisa(gastos)[0].total;
  const delPrincipal = gastos.filter((g) => g.to === to).sort((a, b) => a.cuando - b.cuando);
  const que = (g) => g.concepto || nombreCategoria(g.categoria);
  // Más de seis gastos en un mensaje ya no se leen: el resto va contado.
  const lista = (unos, texto) => {
    const lineas = unos.slice(0, COBRO_GASTOS_MAX).map(texto);
    if (unos.length > COBRO_GASTOS_MAX) lineas.push(tr("cobro.mas", { n: unos.length - COBRO_GASTOS_MAX }));
    return lineas.join(" · ");
  };

  const igual = ellos.length === 1 && !delPrincipal.some((g) => esRepartoDesigual(g, n));
  const lineas = [
    `*🧳 ${nombre}*`,
    tr(igual ? "cobro.toca" : "cobro.tocaDe", { nombre: ellos.length > 1 ? nombresJuntos(gente, ellos) : nombrePersona(gente, quien), parte: `*${dinero(suyo.parte)}*`, total: dinero(total), n }),
  ];
  const conEl = delPrincipal.filter((g) => !partesDe(g, n) && entreDe(g, n)?.some(esSuyo));
  if (conEl.length) {
    lineas.push(`👥 ${tr("cobro.algunos", { gastos: lista(conEl, (g) => tr("cobro.entre", { que: que(g), valor: nf.format(g.valor), n: entreDe(g, n).length })) })}`);
  }
  const aPartes = delPrincipal.filter((g) => partesDe(g, n) && quienesEntran(g, n).some(esSuyo));
  if (aPartes.length) {
    const cuantas = numeros({ maximumFractionDigits: 1 });
    lineas.push(`⚖️ ${tr("cobro.aPartes", { gastos: lista(aPartes, (g) => {
      const reparto = partesDe(g, n);
      const total = quienesEntran(g, n).reduce((suma, i) => suma + (reparto[i] ?? 1), 0);
      return tr("cobro.parte", { que: que(g), valor: nf.format(g.valor), suyas: cuantas.format(quienesEntran(g, n).filter(esSuyo).reduce((suma, i) => suma + (reparto[i] ?? 1), 0)), total: cuantas.format(total) });
    }) })}`);
  }
  const puso = delPrincipal.map((g) => ({ g, suyos: pagadoPor(g, n).filter((p) => esSuyo(p.i)) })).filter((p) => p.suyos.length);
  if (puso.length) lineas.push(`💳 ${tr("cobro.puso", { valor: dinero(suyo.pagado), gastos: lista(puso, (p) => `${que(p.g)} ${nf.format(p.suyos.reduce((suma, s) => suma + s.centimos, 0) / 100)}`) })}`);
  for (const s of cuentas.saldados) {
    if (esSuyo(s.de)) lineas.push(`✓ ${s.a === 0 ? tr("cobro.meDiste", { valor: dinero(s.importe) }) : tr("cobro.leDiste", { valor: dinero(s.importe), a: nombrePersona(gente, s.a) })}`);
    else if (esSuyo(s.a)) lineas.push(`✓ ${tr("cobro.teDio", { valor: dinero(s.importe), de: nombrePersona(gente, s.de) })}`);
  }
  const suya = enSuDivisa(pago.importe, to, divisaDelPago(pago, divisasGente), tasas);
  lineas.push(`💸 *${tr("cobro.meDebes", { valor: dinero(pago.importe) })}*${textoEnSuDivisa(suya)}`);
  const como = lineaDePago(comoPagar, pago.importe, to);
  if (como) lineas.push(`👉 ${como}`);
  for (const otro of cuentas.pagos) {
    if (otro.de === quien && otro.a !== 0) lineas.push(tr("cobro.yA", { a: otro.aJuntos ? nombresJuntos(gente, otro.aJuntos) : nombrePersona(gente, otro.a), valor: dinero(otro.importe) }));
  }
  return lineas.join("\n");
}

// Si nadie ha marcado otro pagador es que no lo usas: no hay cuentas que contar.
// Con el bote también hay cuentas: lo que sobra hay que repartirlo.
const hayOtrosPagadores = (gastos, personas, bote = []) => leerPersonas(personas) > 1
  && (leerBote(bote).length > 0 || gastos.some((g) => esDelBote(g) || (g.pagador > 0 && g.pagador < leerPersonas(personas)) || pusieronDe(g, personas)));

// Los viajes acabados, aparte: no cuentan para los ocho ni salen en el
// desplegable, pero siguen ahí para mirarlos. Cuarenta son años de viajes.
const ARCHIVADOS_MAX = 40;

// La libreta del viaje: la dirección del hotel, el localizador, la clave del
// wifi. Lo que no es un gasto pero se busca diez veces al día.
const LIBRETA_MAX = 800;
const LIBRETA_LINEAS = 24;

function leerLibreta(texto) {
  if (typeof texto !== "string") return "";
  return texto.replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean).slice(0, LIBRETA_LINEAS).join("\n").slice(0, LIBRETA_MAX);
}

// "Wifi: abc123" se copia como abc123, que es lo que vas a pegar. Con el espacio
// detrás de los dos puntos, para no partir un enlace ni una hora (10:30).
function lineasLibreta(texto) {
  return leerLibreta(texto).split("\n").filter(Boolean).map((linea) => {
    const partes = linea.match(/^([^:]{1,24}):\s+(.+)$/);
    return partes ? { linea, etiqueta: partes[1].trim(), valor: partes[2].trim() } : { linea, etiqueta: "", valor: linea };
  });
}

// "Wifi: Sakura_Guest / sakura2026": con la red y la clave da para el QR que
// conecta el móvil. Una WPA tiene entre 8 y 63 letras; con otra cosa el QR
// saldría igual, pero el móvil no se conectaría. Sin nada tras la barra, abierta.
function wifiDeLibreta({ etiqueta, valor }) {
  if (!/^wi-?fi\b/i.test(etiqueta)) return null;
  const m = valor.match(/^(.+?)\s+\/(?:\s+(.+))?$/);
  if (!m) return null;
  const [, red, clave = ""] = m;
  if (clave && (clave.length < 8 || clave.length > 63)) return null;
  return { red, clave };
}

// Lo que se puede abrir de una línea: un enlace, o un sitio en el mapa. Con la
// dirección a secas hace falta que se note que lo es; con "Hotel:" delante
// basta el nombre.
const ENLACE_LIBRETA = /(?:https?:\/\/|www\.)[^\s<>"]+|(?:^|\s)(?:[a-z0-9-]+\.)+[a-z]{2,}\/[^\s<>"]+/i;
const SITIO_ETIQUETA = /^(?:hotel|hostal|hostel|ryokan|riad|posada|apartamento|apartment|piso|casa|airbnb|alojamiento|direccion|address|restaurante?|bar|cafe|museo|museum|estacion|station|parking)\b/;
const PARECE_CALLE = /(?:^|[\s,])(?:calle|c\/|avda?\.?|avenida|plaza|paseo|carrer|rua|rue|via|piazza|street|st\.?|road|rd\.?|avenue|ave\.?|lane|boulevard|blvd\.?)(?=[\s,]|$)|\p{L}(?:strasse|straße|platz)(?=[\s,]|$)|〒/iu;

function abrirDeLibreta(l) {
  if (wifiDeLibreta(l)) return null;
  const enlace = l.valor.match(ENLACE_LIBRETA)?.[0].trim().replace(/[.,;:!?)\]]+$/, "");
  if (enlace) {
    try {
      return { tipo: "web", url: new URL(/^https?:/i.test(enlace) ? enlace : `https://${enlace}`).href };
    } catch {
      return null;
    }
  }
  const calle = PARECE_CALLE.test(l.valor) && /\d/.test(l.valor);
  // "Hotel: XK2J9" es la reserva y "Hotel: entrada 15:00", la hora: no son sitios.
  const nombre = SITIO_ETIQUETA.test(normalizar(l.etiqueta)) && /\p{L}{3}/u.test(l.valor) && !/\d{1,2}:\d{2}|@/.test(l.valor);
  if (!calle && !nombre) return null;
  return { tipo: "mapa", url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.valor)}` };
}

// "cd nota hotel": la línea de tus notas que buscas, sin abrir nada. A secas, todas.
const NOTA_BARRA = /^\s*(?:notas?|notes?)(?:\s+(.*))?$/i;

function leerNotaBarra(texto) {
  const m = String(texto ?? "").match(NOTA_BARRA);
  return m ? { consulta: (m[1] ?? "").trim() } : null;
}

function resumenNotaBarra(viaje, consulta = "") {
  if (!viaje) return null;
  const nombre = viaje.nombre || tr("viajes.sinNombre");
  const lineas = lineasLibreta(viaje.libreta);
  if (!lineas.length) return { principal: tr("barra.notaVacia", { viaje: nombre }), filas: [], abrir: null };
  const buscada = normalizar(consulta);
  const filas = buscada ? lineas.filter((l) => normalizar(l.linea).includes(buscada)) : lineas;
  if (!filas.length) return { principal: tr("barra.notaNada", { que: consulta, viaje: nombre }), filas: [], abrir: null };
  return { principal: `📝 ${filas[0].linea}`, filas, abrir: abrirDeLibreta(filas[0]) };
}

function textoQRWifi({ red, clave }) {
  const limpio = (t) => t.replace(/[\\;,:"]/g, "\\$&");
  return clave ? `WIFI:T:WPA;S:${limpio(red)};P:${limpio(clave)};;` : `WIFI:T:nopass;S:${limpio(red)};;`;
}

// Una línea por día, para acordarte de qué fue ("Playa en Kamakura"). Por la
// fecha, que los gastos se mueven de día y la nota es del día, no de ellos.
const NOTA_DIA_MAX = 60;
const NOTAS_DIA_MAX = 120;

function leerNotasDia(guardado) {
  if (!guardado || typeof guardado !== "object" || Array.isArray(guardado)) return {};
  const buenas = Object.entries(guardado)
    .filter(([dia, nota]) => esIso(dia) && typeof nota === "string" && limpiarNota(nota))
    .map(([dia, nota]) => [dia, limpiarNota(nota).slice(0, NOTA_DIA_MAX)])
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, NOTAS_DIA_MAX);
  return Object.fromEntries(buenas);
}

function ponerNotaDia(notas, dia, texto) {
  const actuales = leerNotasDia(notas);
  if (!esIso(dia)) return actuales;
  const { [dia]: _, ...resto } = actuales;
  const limpia = limpiarNota(texto).slice(0, NOTA_DIA_MAX);
  return limpia ? leerNotasDia({ ...resto, [dia]: limpia }) : resto;
}

// Cómo fue el día, con una carita. Como la nota, va por la fecha y no por los
// gastos. Se cambia pulsando: bien, regular, mal y otra vez sin nada.
const ANIMOS = ["bien", "regular", "mal"];
const EMOJI_ANIMO = { bien: "😄", regular: "😐", mal: "😩" };

function leerAnimosDia(guardado) {
  if (!guardado || typeof guardado !== "object" || Array.isArray(guardado)) return {};
  const buenos = Object.entries(guardado)
    .filter(([dia, animo]) => esIso(dia) && ANIMOS.includes(animo))
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, NOTAS_DIA_MAX);
  return Object.fromEntries(buenos);
}

function siguienteAnimo(animos, dia) {
  const actuales = leerAnimosDia(animos);
  if (!esIso(dia)) return actuales;
  const { [dia]: antes, ...resto } = actuales;
  const despues = ANIMOS[ANIMOS.indexOf(antes) + 1];
  return despues ? leerAnimosDia({ ...resto, [dia]: despues }) : resto;
}

// Lo que gastaste al día según cómo lo pasaste. Solo con dos caritas distintas,
// que si no no hay nada que comparar. En la divisa que más suma, como la media.
function gastoSegunAnimo(gastos, animos) {
  const caritas = leerAnimosDia(animos);
  const diaADia = delDiaADia(gastos);
  const to = sumarPorDivisa(diaADia)[0]?.to;
  if (!to) return null;
  const porDia = new Map(gastosPorDia(diaADia.filter((g) => g.to === to)).map((d) => [d.dia, d.totales[0]?.total ?? 0]));
  const grupos = ANIMOS.map((animo) => {
    const dias = Object.keys(caritas).filter((dia) => caritas[dia] === animo);
    const total = dias.reduce((suma, dia) => suma + (porDia.get(dia) ?? 0), 0);
    return { animo, dias: dias.length, media: dias.length ? Math.round((total / dias.length) * 100) / 100 : 0 };
  }).filter((g) => g.dias > 0);
  return grupos.length >= 2 ? { grupos, to } : null;
}

// Los días que dijiste que no gastaste nada, desde el aviso de la noche o
// pulsando el hueco de la lista. Un día así no es un olvido.
const TRANQUILOS_MAX = 120;

function leerTranquilos(guardado) {
  if (!Array.isArray(guardado)) return [];
  return [...new Set(guardado.filter(esIso))].sort((a, b) => b.localeCompare(a)).slice(0, TRANQUILOS_MAX);
}

// Si el día ya estaba, se quita: así el mismo botón sirve para deshacer.
function cambiarTranquilos(tranquilos, dias, poner = true) {
  const actuales = new Set(leerTranquilos(tranquilos));
  for (const dia of dias.filter(esIso)) {
    if (poner) actuales.add(dia);
    else actuales.delete(dia);
  }
  return leerTranquilos([...actuales]);
}

function marcarTranquilo(viajes, viajeId, dia, poner = true) {
  const viaje = viajes?.lista?.find((v) => v.id === viajeId);
  if (!viaje || !esIso(dia)) return null;
  const tranquilos = cambiarTranquilos(viaje.tranquilos, [dia], poner);
  const { tranquilos: _, ...resto } = viaje;
  const nuevo = tranquilos.length ? { ...resto, tranquilos } : resto;
  return { ...viajes, lista: viajes.lista.map((v) => (v.id === viajeId ? nuevo : v)) };
}

// Los días de un hueco, del primero al último.
function diasDelHueco({ desde, dias }) {
  const [a, m, d] = desde.split("-").map(Number);
  return Array.from({ length: dias }, (_, i) => isoLocal(new Date(a, m - 1, d + i)));
}

// Cuántos días del hueco dijiste tú que fueron sin gastos.
function tranquilosDelHueco(hueco, tranquilos) {
  const marcados = new Set(leerTranquilos(tranquilos));
  return diasDelHueco(hueco).filter((dia) => marcados.has(dia)).length;
}

// Lo que quitas se queda un mes en la papelera del viaje, por si te das cuenta
// tarde. Va dentro del viaje, así entra en la copia y se va si borras el viaje.
const PAPELERA_DIAS = 30;
const PAPELERA_MAX = 100;

function leerPapelera(guardado, ahora = Date.now()) {
  return leerGastos(guardado)
    .filter((g) => Number.isFinite(g.quitadoEl) && ahora - g.quitadoEl < PAPELERA_DIAS * 86400000)
    .sort((a, b) => b.quitadoEl - a.quitadoEl)
    .slice(0, PAPELERA_MAX);
}

const conPapelera = ({ papelera: _, ...viaje }, papelera) => (papelera.length ? { ...viaje, papelera } : viaje);

function tirarAPapelera(viaje, quitados, ahora = Date.now()) {
  const ids = new Set(quitados.map((g) => g.id));
  const antes = (viaje.papelera ?? []).filter((g) => !ids.has(g.id));
  return conPapelera(viaje, leerPapelera([...quitados.map((g) => ({ ...g, quitadoEl: ahora })), ...antes], ahora));
}

// Lo que ha vuelto a los gastos, por Deshacer o desde la papelera, ya no está tirado.
function limpiarPapelera(viaje) {
  if (!viaje.papelera) return viaje;
  const vivos = new Set([...viaje.gastos, ...(viaje.empresa ?? [])].map((g) => g.id));
  return conPapelera(viaje, viaje.papelera.filter((g) => !vivos.has(g.id)));
}

// Vuelve al sitio que le toca por fecha. Con el viaje lleno se queda en la papelera.
function recuperarGasto(viaje, id) {
  const tirado = viaje.papelera?.find((g) => g.id === id);
  if (!tirado || viaje.gastos.length >= GASTOS_MAX) return viaje;
  const { quitadoEl: _, ...gasto } = tirado;
  const i = viaje.gastos.findIndex((g) => g.cuando <= gasto.cuando);
  return limpiarPapelera({ ...viaje, gastos: devolverGasto(viaje.gastos, gasto, i === -1 ? viaje.gastos.length : i) });
}

const diasEnPapelera = (g, ahora = Date.now()) => Math.max(1, PAPELERA_DIAS - Math.floor((ahora - g.quitadoEl) / 86400000));

const leerViaje = (v) => ({
  id: v.id, nombre: limpiarNombreViaje(v.nombre), gastos: leerGastos(v.gastos), presupuesto: leerPresupuesto(v.presupuesto),
  cajero: leerRetiradas(v.cajero), personas: leerPersonas(v.personas), color: leerColorViaje(v.color),
  ...(leerGente(v.gente).length ? { gente: leerGente(v.gente) } : {}),
  ...(leerSaldados(v.saldados).length ? { saldados: leerSaldados(v.saldados) } : {}),
  ...(leerBote(v.bote).length ? { bote: leerBote(v.bote) } : {}),
  ...(leerEstancias(v.estancias).length ? { estancias: leerEstancias(v.estancias) } : {}),
  ...(leerDivisasGente(v.divisasGente).length ? { divisasGente: leerDivisasGente(v.divisasGente) } : {}),
  ...(leerParejas(v.parejas).length ? { parejas: leerParejas(v.parejas) } : {}),
  ...(leerLibreta(v.libreta) ? { libreta: leerLibreta(v.libreta) } : {}),
  ...(leerTramos(v.tramos).length ? { tramos: leerTramos(v.tramos) } : {}),
  ...(leerPendientes(v.pendientes).length ? { pendientes: leerPendientes(v.pendientes) } : {}),
  ...(leerRetenciones(v.retenciones).length ? { retenciones: leerRetenciones(v.retenciones) } : {}),
  ...(leerPorCobrar(v.porCobrar).length ? { porCobrar: leerPorCobrar(v.porCobrar) } : {}),
  ...(leerPlaneadas(v.planeadas).length ? { planeadas: leerPlaneadas(v.planeadas) } : {}),
  ...(leerRegalos(v.regalos).length ? { regalos: leerRegalos(v.regalos) } : {}),
  ...(leerEquipaje(v.equipaje) ? { equipaje: leerEquipaje(v.equipaje) } : {}),
  ...(leerGastos(v.empresa).length ? { empresa: leerGastos(v.empresa) } : {}),
  ...(leerPapelera(v.papelera).length ? { papelera: leerPapelera(v.papelera) } : {}),
  ...(leerListo(v.listo).length ? { listo: leerListo(v.listo) } : {}),
  ...(leerCosasMias(v.cosasMias).length ? { cosasMias: leerCosasMias(v.cosasMias) } : {}),
  ...(Object.keys(leerNotasDia(v.notasDia)).length ? { notasDia: leerNotasDia(v.notasDia) } : {}),
  ...(Object.keys(leerAnimosDia(v.animosDia)).length ? { animosDia: leerAnimosDia(v.animosDia) } : {}),
  ...(leerTranquilos(v.tranquilos).length ? { tranquilos: leerTranquilos(v.tranquilos) } : {}),
  ...(leerPlanCambio(v.planCambio) ? { planCambio: leerPlanCambio(v.planCambio) } : {}),
  ...(leerDieta(v.dieta) ? { dieta: leerDieta(v.dieta) } : {}),
  ...(leerSaldo(v.saldo) ? { saldo: leerSaldo(v.saldo) } : {}),
});

// Sin archivados no lo guardo: así lo de antes sale igual que siempre.
const conArchivados = ({ archivados: _, ...viajes }, archivados) => (archivados.length ? { ...viajes, archivados } : viajes);

// Antes de los viajes había una sola lista y un presupuesto sueltos: pasan a
// ser el primer viaje, sin nombre, para que nadie pierda lo que tenía.
function leerViajes(guardado, gastosSueltos, presupuestoSuelto) {
  const vistos = new Set();
  const buenos = (lista) => (Array.isArray(lista) ? lista : [])
    .filter((v) => v && typeof v.id === "string" && v.id && !vistos.has(v.id) && vistos.add(v.id));
  const lista = buenos(guardado?.lista).slice(0, VIAJES_MAX).map(leerViaje);
  const archivados = buenos(guardado?.archivados).slice(0, ARCHIVADOS_MAX).map(leerViaje);
  if (lista.length === 0) {
    const id = vistos.has("primero") ? `primero-${vistos.size}` : "primero";
    lista.push({ ...viajeVacio(id), gastos: leerGastos(gastosSueltos), presupuesto: leerPresupuesto(presupuestoSuelto) });
  }
  const activo = lista.some((v) => v.id === guardado?.activo) ? guardado.activo : lista[0].id;
  return conArchivados({ activo, lista }, archivados);
}

const idUsado = (viajes, id) => [...viajes.lista, ...(viajes.archivados ?? [])].some((v) => v.id === id);

const viajeActivo = (viajes) => viajes.lista.find((v) => v.id === viajes.activo);

// El nuevo es al que vas: lo creas para empezar a apuntar en él.
function crearViaje(viajes, id, nombre) {
  const limpio = limpiarNombreViaje(nombre);
  if (!limpio || viajes.lista.length >= VIAJES_MAX || idUsado(viajes, id)) return viajes;
  return { ...viajes, activo: id, lista: [...viajes.lista, viajeVacio(id, limpio, colorLibre(viajes.lista))] };
}

// "Lisboa" → "Lisboa (2)", y si ya está, "Lisboa (3)". Entre paréntesis, que
// "Japón 2026" ya lleva un número. Recorto el nombre para que quepa siempre.
function nombreCopia(nombre, lista) {
  const base = limpiarNombreViaje(nombre).replace(/ \(\d+\)$/, "");
  if (!base) return "";
  const usados = new Set(lista.map((v) => v.nombre));
  for (let n = 2; ; n += 1) {
    const cola = ` (${n})`;
    const nuevo = `${base.slice(0, NOMBRE_VIAJE_MAX - cola.length).trim()}${cola}`;
    if (!usados.has(nuevo)) return nuevo;
  }
}

// El nombre del viaje nuevo, si no escribes otro: el país de la divisa de allí,
// con su bandera. Con el euro no: no dice a qué país vas.
function nombreDeDestino(code, lista = []) {
  if (!isValidCode(code) || code === "EUR") return "";
  const region = code.slice(0, 2);
  const nombres = (style) => new Intl.DisplayNames([localeActual()], { type: "region", style }).of(region);
  // "RAE de Hong Kong (China)" no cabe; el corto se queda en "Hong Kong".
  const largo = nombres("long");
  const pais = /\(|SAR/.test(largo) ? nombres("short") : largo;
  const nombre = limpiarNombreViaje(`${banderaDivisa(code)} ${pais}`);
  return lista.some((v) => v.nombre === nombre) ? nombreCopia(nombre, lista) : nombre;
}

// Para la escapada que repites: el presupuesto y la gente, sin un solo gasto.
// Las fechas del otro ya pasaron, así que empieza hoy y dura lo mismo. Con otro
// color, que si no no sabrías en cuál apuntas.
function duplicarViaje(viajes, id, nuevoId, { nombre = "", hoyIso = hoy() } = {}) {
  const origen = viajes.lista.find((v) => v.id === id);
  if (!origen || viajes.lista.length >= VIAJES_MAX || idUsado(viajes, nuevoId)) return viajes;
  let presupuesto = null;
  if (origen.presupuesto) {
    const dias = Math.max(diasHasta(origen.presupuesto.hasta, inicioDelViaje(origen.presupuesto, origen.gastos, hoyIso)), 1);
    const [a, m, d] = hoyIso.split("-").map(Number);
    presupuesto = { importe: origen.presupuesto.importe, to: origen.presupuesto.to, desde: hoyIso, hasta: isoLocal(new Date(a, m - 1, d + dias - 1)) };
    if (origen.presupuesto.categorias) presupuesto.categorias = { ...origen.presupuesto.categorias };
  }
  const copia = {
    ...viajeVacio(nuevoId, limpiarNombreViaje(nombre) || nombreCopia(origen.nombre, viajes.lista), colorLibre(viajes.lista)),
    presupuesto,
    personas: origen.personas,
    ...(origen.gente?.length ? { gente: origen.gente } : {}),
    ...(origen.parejas?.length ? { parejas: origen.parejas } : {}),
    // La misma maleta, pero por hacer.
    ...(leerCosasMias(origen.cosasMias).length ? { cosasMias: leerCosasMias(origen.cosasMias).map((c) => ({ ...c, hecha: false })) } : {}),
  };
  return { ...viajes, activo: nuevoId, lista: [...viajes.lista, copia] };
}

function renombrarViaje(viajes, id, nombre) {
  const limpio = limpiarNombreViaje(nombre);
  if (!limpio) return viajes;
  return { ...viajes, lista: viajes.lista.map((v) => (v.id === id ? { ...v, nombre: limpio } : v)) };
}

function elegirViaje(viajes, id) {
  return viajes.lista.some((v) => v.id === id) ? { ...viajes, activo: id } : viajes;
}

// El de al lado en la lista, para pasar de uno a otro sin abrirla. En las puntas
// no da la vuelta: del último al primero de un tirón te pierdes.
function viajeDeAlLado(viajes, paso) {
  const i = viajes.lista.findIndex((v) => v.id === viajes.activo);
  return i < 0 ? null : viajes.lista[i + paso]?.id ?? null;
}

// Hacia dónde pasa al soltar el nombre: el siguiente viene de la derecha, así
// que se tira a la izquierda. 0 si se queda. La velocidad, en px por ms.
const PASAR_VIAJE = 45;

function pasoAlSoltar(dx, velocidad = 0) {
  const lanzado = Math.abs(velocidad) > 0.5 && Math.abs(dx) > 12 && Math.sign(velocidad) === Math.sign(dx);
  return Math.abs(dx) >= PASAR_VIAJE || lanzado ? -Math.sign(dx) : 0;
}

// El último no se borra: para dejarlo limpio ya está "Vaciar". Si borras el que
// tenías abierto, pasas al que tenía al lado.
function borrarViaje(viajes, id) {
  const i = viajes.lista.findIndex((v) => v.id === id);
  if (i === -1 || viajes.lista.length <= 1) return viajes;
  const lista = viajes.lista.filter((v) => v.id !== id);
  const activo = viajes.activo === id ? lista[Math.min(i, lista.length - 1)].id : viajes.activo;
  return { ...viajes, activo, lista };
}

// Al archivo, el primero de la lista: el último que acabas es el que buscarás.
// Como al borrar, el último que queda no se va, y si era el abierto pasas al de al lado.
function archivarViaje(viajes, id) {
  const archivados = viajes.archivados ?? [];
  const viaje = viajes.lista.find((v) => v.id === id);
  if (!viaje || viajes.lista.length <= 1 || archivados.length >= ARCHIVADOS_MAX) return viajes;
  return conArchivados(borrarViaje(viajes, id), [viaje, ...archivados]);
}

// Lo sacas para mirarlo o apuntar algo que faltaba: vuelve a la lista y se abre.
function desarchivarViaje(viajes, id) {
  const archivados = viajes.archivados ?? [];
  const viaje = archivados.find((v) => v.id === id);
  if (!viaje || viajes.lista.length >= VIAJES_MAX) return viajes;
  return conArchivados({ ...viajes, activo: id, lista: [...viajes.lista, viaje] }, archivados.filter((v) => v.id !== id));
}

function borrarArchivado(viajes, id) {
  const archivados = viajes.archivados ?? [];
  if (!archivados.some((v) => v.id === id)) return viajes;
  return conArchivados(viajes, archivados.filter((v) => v.id !== id));
}

// El orden de la lista, el que dejas al arrastrar. Solo si trae los mismos,
// que un viaje creado a la vez desde la barra no se pierda por el camino.
function ordenarViajes(viajes, ids) {
  const actuales = viajes.lista.map((v) => v.id);
  if (!Array.isArray(ids) || ids.length !== actuales.length || ids.join() === actuales.join()) return viajes;
  const porId = new Map(viajes.lista.map((v) => [v.id, v]));
  if (new Set(ids).size !== ids.length || !ids.every((id) => porId.has(id))) return viajes;
  return { ...viajes, lista: ids.map((id) => porId.get(id)) };
}

// Con Alt y las flechas, de uno en uno. En los bordes no da la vuelta.
function moverViajePaso(viajes, id, paso) {
  const ids = viajes.lista.map((v) => v.id);
  const i = ids.indexOf(id);
  const j = i + paso;
  if (i === -1 || j < 0 || j >= ids.length) return viajes;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  return ordenarViajes(viajes, ids);
}

// Deshacer el borrado: a su sitio, y abierto otra vez si lo era. Si en esos
// segundos has llenado la lista con otro, no cabe y se queda como está.
function devolverViaje(viajes, viaje, indice, eraActivo) {
  if (!viaje || viajes.lista.length >= VIAJES_MAX || idUsado(viajes, viaje.id)) return viajes;
  const lista = [...viajes.lista];
  lista.splice(Math.max(0, Math.min(indice, lista.length)), 0, viaje);
  return { ...viajes, activo: eraActivo ? viaje.id : viajes.activo, lista };
}

function devolverArchivado(viajes, viaje, indice) {
  const archivados = [...(viajes.archivados ?? [])];
  if (!viaje || archivados.length >= ARCHIVADOS_MAX || idUsado(viajes, viaje.id)) return viajes;
  archivados.splice(Math.max(0, Math.min(indice, archivados.length)), 0, viaje);
  return conArchivados(viajes, archivados);
}

// Lo que dice el aviso: el nombre y lo que se ha llevado, que es lo que da miedo perder.
function fraseViajeBorrado(viaje, nombre) {
  const n = viaje.gastos?.length ?? 0;
  if (!n) return tr("viajes.borrado", { nombre });
  return tr("viajes.borradoCon", { nombre, gastos: n === 1 ? tr("gastos.uno") : tr("gastos.n", { n }) });
}

const todosLosViajes = (viajes) => [...viajes.lista, ...(viajes.archivados ?? [])];

// Lo que buscas, en los viajes que no tienes abiertos: cada uno con lo suyo, lo
// último delante. Con una letra sola saldría medio historial, así que desde dos.
function buscarEnOtros(viajes, consulta, hoyIso = hoy()) {
  if (String(consulta ?? "").trim().length < 2) return [];
  return viajes.lista.map((viaje) => ({ viaje, archivado: false }))
    .concat((viajes.archivados ?? []).map((viaje) => ({ viaje, archivado: true })))
    .filter(({ viaje }) => viaje.id !== viajes.activo)
    .map((v) => ({ ...v, gastos: buscarGastos(v.viaje.gastos, consulta, hoyIso), todos: v.viaje.gastos }))
    // La misma lista es que no había nada que buscar ("de", "#").
    .filter(({ gastos, todos }) => gastos.length > 0 && gastos !== todos)
    .map(({ viaje, archivado, gastos }) => ({ viaje, archivado, gastos: [...gastos].sort((a, b) => b.cuando - a.cuando) }))
    .sort((a, b) => b.gastos[0].cuando - a.gastos[0].cuando);
}

// Para el gasto que apuntaste con el viaje equivocado abierto. Va con su tasa
// y su fecha, como estaba. Si el otro ya tiene 200, no cabe y no se mueve.
// Con el sitio de antes, para que deshacerlo lo deje donde estaba.
function moverGasto(viajes, gastoId, desdeId, aId, indice) {
  const desde = viajes.lista.find((v) => v.id === desdeId);
  const destino = viajes.lista.find((v) => v.id === aId);
  if (!desde || !destino || desde === destino) return viajes;
  const gasto = desde.gastos.find((g) => g.id === gastoId);
  if (!gasto || destino.gastos.length >= GASTOS_MAX || destino.gastos.some((g) => g.id === gastoId)) return viajes;
  return {
    ...viajes,
    lista: viajes.lista.map((v) => {
      if (v === desde) return { ...v, gastos: quitarGasto(v.gastos, gastoId) };
      if (v === destino) return { ...v, gastos: Number.isInteger(indice) ? devolverGasto(v.gastos, gasto, indice) : apuntarGasto(v.gastos, gasto) };
      return v;
    }),
  };
}

// Los que caben, uno detrás de otro. Si el otro viaje se llena a medias, los
// que no caben se quedan donde estaban, y lo dice cuántos se han ido.
function moverVarios(viajes, ids, desdeId, aId) {
  const desde = viajes.lista.find((v) => v.id === desdeId);
  if (!desde) return { viajes, movidos: [] };
  const movidos = [];
  let nuevos = viajes;
  for (const id of ids) {
    const indice = viajeConId(nuevos, desdeId).gastos.findIndex((g) => g.id === id);
    const gasto = viajeConId(nuevos, desdeId).gastos[indice];
    const tras = moverGasto(nuevos, id, desdeId, aId);
    if (tras === nuevos) continue;
    movidos.push({ gasto, indice });
    nuevos = tras;
  }
  return { viajes: nuevos, movidos };
}

const viajeConId = (viajes, id) => viajes.lista.find((v) => v.id === id);

// El "Deshacer" de la notificación de "cd +". Puede pulsarse una hora después,
// así que si ya lo quitaste desde el popup devuelvo null y no toco nada.
function deshacerDeBarra(viajes, viajeId, gastoId) {
  const viaje = viajes?.lista?.find((v) => v.id === viajeId);
  const gasto = viaje?.gastos.find((g) => g.id === gastoId);
  if (!gasto) return null;
  return { viajes: cambiarViaje(viajes, viajeId, { gastos: quitarGasto(viaje.gastos, gastoId) }), gasto, viaje };
}

function cambiarViaje(viajes, id, cambios) {
  return { ...viajes, lista: viajes.lista.map((v) => (v.id === id ? { ...v, ...cambios } : v)) };
}

// El viaje al calendario (.ics): las fechas del viaje, cada tramo y lo
// pendiente con el día en que toca pagarlo, con un aviso a las nueve. Todo de
// día entero, que la hora de un vuelo no la sé y un calendario con horas
// inventadas es peor que uno sin ellas.
const AVISO_PENDIENTE_ICS = "PT9H";

const otroDia = (iso, paso) => {
  const [a, m, d] = iso.split("-").map(Number);
  return isoLocal(new Date(a, m - 1, d + paso));
};
const diaSiguiente = (iso) => otroDia(iso, 1);
const fechaIcs = (iso) => iso.replaceAll("-", "");
// Las comas, los puntos y comas y las barras van escapados; los saltos, como \n.
const textoIcs = (texto) => String(texto).replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

// Las líneas de más de 75 bytes se parten, y por bytes, no por letras: una
// tilde son dos y una bandera, ocho. Nunca por la mitad de una letra.
function plegarIcs(linea) {
  const trozos = [];
  let actual = "";
  let bytes = 0;
  for (const letra of linea) {
    const largo = new TextEncoder().encode(letra).length;
    const max = trozos.length ? 74 : 75;
    if (bytes + largo > max) {
      trozos.push(actual);
      actual = "";
      bytes = 0;
    }
    actual += letra;
    bytes += largo;
  }
  trozos.push(actual);
  return trozos.join("\r\n ");
}

function eventosDelViaje(viaje, hoyIso = hoy()) {
  const { presupuesto = null, gastos = [] } = viaje ?? {};
  const nombre = viaje?.nombre || tr("viajes.sinNombre");
  const eventos = [];
  const hasta = presupuesto?.hasta ?? null;
  const desde = hasta ? inicioDelViaje(presupuesto, gastos, hoyIso) : null;
  if (desde && hasta && desde <= hasta) {
    const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    eventos.push({
      uid: "viaje", desde, hasta,
      titulo: `✈️ ${nombre}`,
      nota: tr("calendario.presupuesto", { importe: `${dinero.format(presupuesto.importe)} ${presupuesto.to}` }),
    });
  }
  // Cada tramo hasta el día antes del siguiente; el último, hasta la vuelta.
  const tramos = leerTramos(viaje?.tramos);
  tramos.forEach((t, i) => {
    const siguiente = tramos[i + 1];
    const fin = siguiente ? otroDia(siguiente.desde, -1) : hasta && hasta >= t.desde ? hasta : t.desde;
    eventos.push({ uid: `tramo-${t.id}`, desde: t.desde, hasta: fin, titulo: `📍 ${t.nombre}`, nota: nombre });
  });
  for (const p of leerPendientes(viaje?.pendientes)) {
    if (!p.vence) continue;
    const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const que = p.concepto || nombreCategoria(p.categoria);
    eventos.push({
      uid: `pendiente-${p.id}`, desde: p.vence, hasta: p.vence,
      titulo: tr("calendario.pagar", { que, importe: `${dinero.format(p.cantidad)} ${p.from}` }),
      nota: tr("calendario.pagarNota", { viaje: nombre, valor: `${dinero.format(p.valor)} ${p.to}` }),
      aviso: true,
    });
  }
  return eventos;
}

function calendarioViaje(viaje, { ahora = Date.now(), hoyIso = hoy() } = {}) {
  const eventos = eventosDelViaje(viaje, hoyIso);
  if (!eventos.length) return null;
  const sello = new Date(ahora).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lineas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ConversorDivisas//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const e of eventos) {
    lineas.push(
      "BEGIN:VEVENT",
      // El mismo uid cada vez: si lo importas otra vez, se actualiza en vez de duplicarse.
      `UID:${viaje.id}-${e.uid}@conversordivisas`,
      `DTSTAMP:${sello}`,
      `DTSTART;VALUE=DATE:${fechaIcs(e.desde)}`,
      // El final de un evento de día entero es el día siguiente, no el último.
      `DTEND;VALUE=DATE:${fechaIcs(diaSiguiente(e.hasta))}`,
      `SUMMARY:${textoIcs(e.titulo)}`,
      `DESCRIPTION:${textoIcs(e.nota)}`,
      "TRANSP:TRANSPARENT",
    );
    if (e.aviso) lineas.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${textoIcs(e.titulo)}`, `TRIGGER;RELATED=START:${AVISO_PENDIENTE_ICS}`, "END:VALARM");
    lineas.push("END:VEVENT");
  }
  lineas.push("END:VCALENDAR");
  return `${lineas.map(plegarIcs).join("\r\n")}\r\n`;
}

const archivoCalendario = (nombre) => archivoGastos(nombre).replace(/^[^-]+/, tr("calendario.archivo"));

// "Japón 2026" → "gastos-japon-2026": sin tildes ni espacios, que algunos
// sistemas los llevan mal en los nombres de archivo. Sin nombre, el de siempre.
function archivoGastos(nombre) {
  const limpio = normalizar(String(nombre ?? "")).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return limpio ? tr("csv.archivoViaje", { nombre: limpio }) : tr("csv.archivoGastos");
}

function resumenViaje(viaje) {
  return { n: viaje.gastos.length, total: sumarPorDivisa(viaje.gastos)[0] ?? null };
}

// Para comparar viajes, lo justo es lo de cada día: una semana en Japón siempre
// suma más que un finde en Lisboa. Cuento del primer día con gastos al último.
// Solo se comparan los de la divisa más repetida; con otra no tengo con qué.
function compararViajes(lista) {
  const filas = lista.map((viaje) => {
    const diarios = delDiaADia(viaje.gastos);
    const total = sumarPorDivisa(diarios)[0];
    if (!total) return { id: viaje.id, media: null };
    const dias = gastosPorDia(diarios).map((d) => d.dia).sort();
    const n = diasHasta(dias[dias.length - 1], dias[0]);
    const [top] = desglose(viaje.gastos);
    return { id: viaje.id, media: total.total / n, to: total.to, dias: n, categoria: top ?? null };
  });
  const veces = new Map();
  for (const f of filas) if (f.media !== null) veces.set(f.to, (veces.get(f.to) ?? 0) + 1);
  const comun = [...veces].sort((a, b) => b[1] - a[1])[0]?.[0];
  const comparables = filas.filter((f) => f.media !== null && f.to === comun);
  const max = Math.max(...comparables.map((f) => f.media));
  const min = Math.min(...comparables.map((f) => f.media));
  return filas.map((f) => {
    if (f.media === null) return f;
    const cuenta = f.to === comun && comparables.length > 1;
    return {
      ...f,
      peso: cuenta ? f.media / max : null,
      // Si todos gastan lo mismo, ninguno es el caro ni el barato.
      extremo: !cuenta || max === min ? null : f.media === max ? "caro" : f.media === min ? "barato" : null,
    };
  });
}

// Dos viajes frente a frente: lo de cada categoría, al día, que una semana
// siempre suma más que un finde. Sin lo pagado aparte, como en la lista.
const FRENTE_IGUAL = 0.05;

function frenteAFrente(a, b) {
  const lado = (viaje, to) => {
    const gastos = delDiaADia(viaje?.gastos ?? []).filter((g) => !to || g.to === to);
    const [total] = sumarPorDivisa(gastos);
    if (!total || total.total <= 0) return null;
    const dias = gastosPorDia(gastos).map((d) => d.dia).sort();
    const n = diasHasta(dias.at(-1), dias[0]);
    const porCategoria = new Map(desglose(gastos.filter((g) => g.to === total.to)).map((d) => [d.categoria, d.total / n]));
    return { id: viaje.id, to: total.to, dias: n, media: total.total / n, porCategoria };
  };
  const uno = lado(a);
  const otro = uno && lado(b, uno.to);
  if (!otro || uno.id === otro.id) return null;
  const todas = [...new Set([...uno.porCategoria.keys(), ...otro.porCategoria.keys()])];
  const filas = todas
    .map((categoria) => ({ categoria, a: uno.porCategoria.get(categoria) ?? 0, b: otro.porCategoria.get(categoria) ?? 0 }))
    .sort((x, y) => Math.max(y.a, y.b) - Math.max(x.a, x.b));
  const max = Math.max(...filas.flatMap((f) => [f.a, f.b]));
  const diferencia = otro.media - uno.media;
  const pct = Math.abs(diferencia) / Math.max(uno.media, otro.media);
  const barato = pct < FRENTE_IGUAL ? null : diferencia > 0 ? "a" : "b";
  // Dónde está la diferencia: la categoría que más tira hacia ese lado.
  const porQue = barato
    ? [...filas].sort((x, y) => (barato === "a" ? (y.b - y.a) - (x.b - x.a) : (y.a - y.b) - (x.a - x.b)))[0]
    : null;
  const resumir = ({ porCategoria: _, ...resto }) => resto;
  return {
    to: uno.to, a: resumir(uno), b: resumir(otro), barato, pct,
    porQue: porQue ? { categoria: porQue.categoria, cuanto: Math.abs(porQue.a - porQue.b) } : null,
    filas: filas.map((f) => ({ ...f, pesoA: f.a / max, pesoB: f.b / max })),
  };
}

function textoFrente(r, nombreA, nombreB) {
  if (!r.barato) return tr("frente.igual");
  return tr("frente.menos", {
    nombre: r.barato === "a" ? nombreA : nombreB,
    pct: tr("pct", { n: Math.round(r.pct * 100) }),
    categoria: `${emojiCategoria(r.porQue.categoria)} ${nombreCategoria(r.porQue.categoria)}`,
    cuanto: numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(r.porQue.cuanto),
  });
}

// Cómo vas contra el último viaje cuando llevaba los mismos días que este: la
// media del viaje entero no vale, que los primeros días siempre se gasta más.
// Solo mientras estás de viaje (algo apuntado hace dos días o menos), y desde el
// segundo día, que el primero lleva el hotel y no dice nada.
const MISMO_DIA_RECIENTE = 2;
const MISMO_DIA_IGUAL = 0.05;

function alMismoDia(viaje, otros, hoyIso = hoy()) {
  const aIso = (g) => isoLocal(new Date(g.cuando));
  const propios = delDiaADia(viaje?.gastos ?? []).filter((g) => aIso(g) <= hoyIso);
  const principal = sumarPorDivisa(propios)[0];
  if (!principal) return null;
  const suyos = propios.filter((g) => g.to === principal.to);
  const fechas = suyos.map(aIso).sort();
  const inicio = viaje.presupuesto?.desde && viaje.presupuesto.desde < fechas[0] ? viaje.presupuesto.desde : fechas[0];
  if (diasHasta(hoyIso, fechas[fechas.length - 1]) - 1 > MISMO_DIA_RECIENTE) return null;
  const dia = diasHasta(hoyIso, inicio);
  if (dia < 2) return null;
  // El anterior: el que acabó más tarde antes de empezar este, en la misma divisa
  // y que durara al menos lo que llevas.
  let anterior = null;
  for (const otro of otros) {
    if (otro.id === viaje.id) continue;
    const g = delDiaADia(otro.gastos).filter((x) => x.to === principal.to);
    if (!g.length) continue;
    const dias = g.map(aIso).sort();
    const fin = dias[dias.length - 1];
    if (fin >= inicio || diasHasta(fin, dias[0]) < dia) continue;
    if (!anterior || fin > anterior.fin) anterior = { viaje: otro, gastos: g, desde: dias[0], fin };
  }
  if (!anterior) return null;
  const hasta = otroDia(anterior.desde, dia - 1);
  const antes = anterior.gastos.filter((g) => aIso(g) <= hasta).reduce((s, g) => s + g.valor, 0) / dia;
  const ahora = principal.total / dia;
  if (!(antes > 0)) return null;
  const pct = (ahora - antes) / antes;
  return {
    nombre: anterior.viaje.nombre || tr("viajes.sinNombre"), dia, antes, ahora, pct, to: principal.to,
    tono: Math.abs(pct) < MISMO_DIA_IGUAL ? "igual" : pct > 0 ? "mas" : "menos",
  };
}

function textoMismoDia(r, { largo = false } = {}) {
  if (!r) return "";
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (largo) {
    return tr("mismoDia.titulo", { dia: r.dia, viaje: r.nombre, antes: `${dinero.format(r.antes)} ${r.to}`, ahora: dinero.format(r.ahora) });
  }
  if (r.tono === "igual") return tr("mismoDia.igual", { viaje: r.nombre });
  const pct = numeros({ style: "percent", maximumFractionDigits: 0, signDisplay: "always" }).format(r.pct);
  return tr("mismoDia.corto", { viaje: r.nombre, pct });
}

// Lo mismo que gastaste, con el cambio de hoy y la comisión que llevaba cada
// gasto: si el yen ha caído, Japón te sale más barato que cuando fuiste. Solo
// es la divisa, los precios de allí también habrán cambiado. tasas[code] es lo
// que vale hoy 1 de esa divisa en la del viaje; sin tasa, el gasto cuenta igual.
function viajeConTasasDeHoy(viaje, tasas) {
  const total = sumarPorDivisa(viaje?.gastos ?? [])[0];
  if (!total || !tasas) return null;
  const suyos = viaje.gastos.filter((g) => g.to === total.to);
  let antes = 0;
  let hoy = 0;
  let sinTasa = 0;
  for (const g of suyos) {
    antes += g.valor;
    const t = tasas[g.from];
    if (t > 0) {
      hoy += conComision(g.cantidad * t, g.comision ?? 0);
    } else {
      hoy += g.valor;
      sinTasa += 1;
    }
  }
  if (sinTasa === suyos.length || !(antes > 0)) return null;
  const diferencia = hoy - antes;
  return { to: total.to, antes, hoy, diferencia, pct: diferencia / antes, parcial: sinTasa > 0 };
}

// Por debajo de un 1 % no lo cuento como cambio: son los decimales de la tasa.
const VIAJE_HOY_IGUAL = 0.01;

function textoViajeHoy(r) {
  if (!r) return null;
  const dinero = numeros({ maximumFractionDigits: 0 });
  const titulo = tr("viajeHoy.titulo", { antes: `${dinero.format(r.antes)} ${r.to}`, hoy: `${dinero.format(r.hoy)} ${r.to}` });
  if (Math.abs(r.pct) < VIAJE_HOY_IGUAL) return { tono: "igual", texto: tr("viajeHoy.igual"), titulo };
  const pct = porCiento(Math.round(Math.abs(r.pct) * 100));
  const diferencia = `${r.diferencia > 0 ? "+" : "−"}${dinero.format(Math.abs(r.diferencia))}\u00a0${r.to}`;
  return {
    tono: r.diferencia > 0 ? "caro" : "barato",
    texto: tr(r.diferencia > 0 ? "viajeHoy.caro" : "viajeHoy.barato", { pct, diferencia }),
    titulo,
  };
}

// ¿Y si hubieras cambiado antes? En un viaje acabado, lo que te habrías
// ahorrado comprando la divisa de allí el mejor día del mes de antes de salir.
// Solo la tasa: la comisión la habrías pagado igual.
const DIAS_ANTES_DE_CAMBIAR = 30;

function cambioAntes(viaje) {
  const gastos = (viaje?.gastos ?? []).filter((g) => g.cantidad > 0 && g.from !== g.to);
  if (!gastos.length) return null;
  const to = sumarPorDivisa(gastos)[0].to;
  const porDivisa = new Map();
  for (const g of gastos) if (g.to === to) porDivisa.set(g.from, (porDivisa.get(g.from) ?? 0) + g.valor);
  const from = [...porDivisa].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!from) return null;
  const primero = isoLocal(new Date(Math.min(...gastos.map((g) => g.cuando))));
  const inicio = viaje.presupuesto?.desde && viaje.presupuesto.desde < primero ? viaje.presupuesto.desde : primero;
  return { from, to, desde: otroDia(inicio, -DIAS_ANTES_DE_CAMBIAR), hasta: otroDia(inicio, -1) };
}

// Por debajo de un 1 % no merece la pena: cambiaste bien.
const AHORRO_MINIMO = 0.01;

function ahorroCambiandoAntes(viaje, serie) {
  const par = cambioAntes(viaje);
  const puntos = (Array.isArray(serie) ? serie : []).filter((p) => p.valor > 0 && esIso(p.fecha));
  if (!par || !puntos.length) return null;
  const mejor = puntos.reduce((a, b) => (b.valor < a.valor ? b : a));
  let pagado = 0;
  let conMejor = 0;
  for (const g of viaje.gastos) {
    if (g.from !== par.from || g.to !== par.to || !(g.cantidad > 0)) continue;
    pagado += g.valor / (1 + leerComision(g.comision) / 100);
    conMejor += g.cantidad * mejor.valor;
  }
  if (!(pagado > 0)) return null;
  const ahorro = pagado - conMejor;
  return { ...par, dia: mejor.fecha, tasa: mejor.valor, pagado, ahorro, pct: ahorro / pagado, bien: ahorro / pagado < AHORRO_MINIMO };
}

function textoCambioAntes(r) {
  if (!r) return null;
  const titulo = tr("cambioAntes.titulo", { from: r.from, dia: fechaCorta(r.dia), tasa: `1 ${r.from} = ${tasaLegible(r.tasa)} ${r.to}` });
  if (r.bien) return { texto: tr("cambioAntes.bien"), titulo };
  const dinero = numeros({ maximumFractionDigits: 0 });
  const texto = tr("cambioAntes.ahorro", {
    ahorro: `${dinero.format(r.ahorro)}\u00a0${r.to}`,
    pct: porCiento(Math.round(r.pct * 100)),
    dia: fechaCorta(r.dia),
  });
  return { texto, titulo };
}

const EMOJI_CATEGORIA = {
  comida: "🍽️", transporte: "🚕", alojamiento: "🏨", ocio: "🎟️", compras: "🛍️", otros: "📌",
};

// Lo que se comenta en el grupo. Con un gasto, el más caro es el total; y con
// dos días, el que más se ve a simple vista en la lista de días.
function destacados(todos, hoyIso = hoy()) {
  const gastos = delDiaADia(todos);
  const [principal] = sumarPorDivisa(gastos);
  if (!principal || gastos.length < 2) return { caro: null, dia: null, barato: null };
  const suyos = gastos.filter((g) => g.to === principal.to);
  const caro = suyos.reduce((max, g) => (g.valor > max.valor ? g : max));
  const dias = gastosPorDia(suyos).map(({ dia, totales }) => ({ dia, total: totales[0].total, to: principal.to }));
  const dia = dias.length >= 3 ? dias.reduce((max, d) => (d.total > max.total ? d : max)) : null;
  // Hoy no cuenta para el barato: a mediodía siempre ganaría, y aún no ha acabado.
  const cerrados = dias.filter((d) => d.dia !== hoyIso);
  const menor = cerrados.length >= 3 ? cerrados.reduce((min, d) => (d.total < min.total ? d : min)) : null;
  const barato = dia && menor && menor.total < dia.total ? menor : null;
  return { caro, dia, barato };
}

// ¿El finde se gasta más? Media por día de cada lado, con los días sin nada
// como cero, que en el viaje estabas igual. Hoy fuera, que aún no ha acabado.
// Por debajo de un 10 % de diferencia no lo cuento: es lo mismo.
const FINDE_MINIMO = 0.1;

function findeContraSemana(todos, hoyIso = hoy()) {
  const gastos = delDiaADia(todos);
  const [principal] = sumarPorDivisa(gastos);
  if (!principal) return null;
  const porDia = new Map();
  for (const g of gastos) {
    const dia = isoLocal(new Date(g.cuando));
    if (g.to === principal.to && dia < hoyIso) porDia.set(dia, (porDia.get(dia) ?? 0) + g.valor);
  }
  const dias = [...porDia.keys()].sort();
  if (dias.length === 0) return null;
  const lados = { finde: { total: 0, dias: 0 }, semana: { total: 0, dias: 0 } };
  const [a, m, d] = dias[0].split("-").map(Number);
  for (let i = 0; i < diasHasta(dias[dias.length - 1], dias[0]); i += 1) {
    const fecha = new Date(a, m - 1, d + i);
    const lado = lados[fecha.getDay() % 6 === 0 ? "finde" : "semana"];
    lado.total += porDia.get(isoLocal(fecha)) ?? 0;
    lado.dias += 1;
  }
  if (lados.finde.dias === 0 || lados.semana.dias === 0) return null;
  const finde = lados.finde.total / lados.finde.dias;
  const semana = lados.semana.total / lados.semana.dias;
  const [mayor, menor] = finde > semana ? [finde, semana] : [semana, finde];
  if (!(menor > 0) || mayor / menor - 1 < FINDE_MINIMO) return null;
  // "Un 590 % más" no se entiende; a partir del doble lo digo en veces.
  const veces = mayor / menor >= 2 ? Math.round(mayor / menor) : null;
  return { gana: finde > semana ? "finde" : "semana", mas: mayor / menor - 1, veces, finde, semana, to: principal.to };
}

// Lo que más se repite: "☕ Café: 12 veces". Con menos de tres no es costumbre.
// "café" y "Cafe" son el mismo, y se escribe como la última vez.
const ESTRELLA_MINIMO = 3;

function conceptoEstrella(gastos) {
  const [principal] = sumarPorDivisa(gastos);
  if (!principal) return null;
  const grupos = new Map();
  for (const g of [...gastos].sort((a, b) => a.cuando - b.cuando)) {
    const clave = normalizar(g.concepto);
    if (!clave || g.to !== principal.to || esDevolucion(g)) continue;
    const grupo = grupos.get(clave) ?? { veces: 0, total: 0 };
    grupos.set(clave, { veces: grupo.veces + 1, total: grupo.total + g.valor, concepto: g.concepto, categoria: g.categoria });
  }
  // A igual número de veces, el que más suma: es del que se habla.
  const [mejor] = [...grupos.values()].sort((a, b) => b.veces - a.veces || b.total - a.total);
  return mejor && mejor.veces >= ESTRELLA_MINIMO ? { ...mejor, to: principal.to } : null;
}

// El índice del café: lo mismo comprado en cada viaje, lado a lado. Con la
// mediana y no la media, que un "café" de cuatro no me suba el de Lisboa.
// Fuera las noches repartidas, lo pagado aparte y las devoluciones.
const INDICE_MAX = 5;

function indiceCafe(lista) {
  const principales = lista.map((v) => sumarPorDivisa(v.gastos)[0]?.to).filter(Boolean);
  const veces = new Map();
  for (const to of principales) veces.set(to, (veces.get(to) ?? 0) + 1);
  const comun = [...veces].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!comun) return [];
  const conceptos = new Map();
  for (const viaje of lista) {
    const suyos = [...viaje.gastos]
      .filter((g) => g.to === comun && g.valor > 0 && !esFijo(g) && !esDevolucion(g) && !/-\d+$/.test(g.id))
      .sort((a, b) => a.cuando - b.cuando);
    for (const g of suyos) {
      const clave = normalizar(g.concepto.trim());
      if (!clave) continue;
      const concepto = conceptos.get(clave) ?? { porViaje: new Map() };
      const precios = concepto.porViaje.get(viaje.id) ?? [];
      concepto.porViaje.set(viaje.id, [...precios, g.valor]);
      // Se escribe como la última vez, igual que en la estrella.
      conceptos.set(clave, { ...concepto, concepto: g.concepto.trim(), categoria: g.categoria, ultimo: g.cuando });
    }
  }
  return [...conceptos.values()]
    .filter((c) => c.porViaje.size >= 2)
    .map((c) => {
      const viajes = [...c.porViaje].map(([id, precios]) => ({ id, precio: mediana(precios), veces: precios.length }))
        .sort((a, b) => a.precio - b.precio);
      const min = viajes[0].precio;
      const max = viajes[viajes.length - 1].precio;
      const n = viajes.reduce((suma, v) => suma + v.veces, 0);
      return {
        concepto: c.concepto, categoria: c.categoria, to: comun, n, ultimo: c.ultimo,
        // Por debajo de un céntimo es lo mismo: ni caro ni barato.
        veces: max - min >= 0.01 && min > 0 ? max / min : null,
        viajes: viajes.map((v) => ({
          ...v, peso: v.precio / max,
          extremo: max - min < 0.01 ? null : v.precio === min ? "barato" : v.precio === max ? "caro" : null,
        })),
      };
    })
    // Lo que sale en más viajes primero; luego lo que más compras.
    .sort((a, b) => b.viajes.length - a.viajes.length || b.n - a.n || b.ultimo - a.ultimo)
    .slice(0, INDICE_MAX)
    .map(({ ultimo, ...c }) => c);
}

// Lo que sueles pagar allí, en su divisa, de todos tus viajes: para saber si lo
// que te piden es normal. Lo que has comprado al menos dos veces, con la
// mediana como en el café. El hotel no, que una noche no dice qué es caro.
const PRECIOS_ALLI_MAX = 4;

function preciosDeAlli(lista, code) {
  if (!isValidCode(code)) return [];
  const conceptos = new Map();
  for (const viaje of lista ?? []) {
    for (const g of viaje.gastos ?? []) {
      if (g.from !== code || !(g.cantidad > 0) || g.categoria === "alojamiento" || esFijo(g) || /-\d+$/.test(g.id)) continue;
      const clave = normalizar(g.concepto.trim());
      if (!clave) continue;
      const c = conceptos.get(clave) ?? { precios: [], ultimo: -Infinity };
      c.precios.push(g.cantidad);
      if (g.cuando >= c.ultimo) Object.assign(c, { concepto: g.concepto.trim(), categoria: g.categoria, ultimo: g.cuando });
      conceptos.set(clave, c);
    }
  }
  return [...conceptos.values()]
    .filter((c) => c.precios.length >= 2)
    .sort((a, b) => b.precios.length - a.precios.length || b.ultimo - a.ultimo)
    .slice(0, PRECIOS_ALLI_MAX)
    .map((c) => ({ concepto: c.concepto, categoria: c.categoria, precio: mediana(c.precios), veces: c.precios.length, code }));
}

// Para pegarlo en WhatsApp: lo de entre asteriscos sale en negrita, y en
// cualquier otro sitio se lee igual de bien. Los días van del primero al último,
// que es como se cuenta un viaje.
function resumenParaCompartir({ nombre, gastos, presupuesto, personas, gente, saldados, bote, estancias, parejas, notasDia, animosDia }, hoyIso = hoy(), { sinDias = false } = {}) {
  if (gastos.length === 0) return "";
  const dinero = (n, to) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${to}`;
  const sumas = (totales) => totales.map(({ total, to }) => dinero(total, to)).join(" + ");
  const n = gastos.length;

  const lineas = [
    `*🧳 ${nombre}*`,
    tr("compartir.total", { total: `*${sumas(sumarPorDivisa(gastos))}*`, n: n === 1 ? tr("gastos.uno") : tr("gastos.n", { n }) }),
  ];
  const porGasto = mediaPorGasto(gastos);
  if (porGasto) lineas[1] += ` ${tr("compartir.porGasto", { valor: dinero(porGasto.media, porGasto.to) })}`;
  const cabeza = porPersona(gastos, personas, estancias);
  if (cabeza?.tuyo) {
    const { gente: partes, to } = consumoGente(gastos, personas, estancias);
    const cada = partes.map((p, i) => `${nombrePersona(gente, i)} *${dinero(p.parte, to)}*`).join(" · ");
    lineas.push(tr("compartir.cadaUno", { cada }));
  } else if (cabeza) {
    const datos = { personas: cabeza.personas, valor: dinero(cabeza.total, cabeza.to) };
    lineas.push(cabeza.alDia
      ? tr("compartir.porPersonaDia", { ...datos, dia: dinero(cabeza.alDia, cabeza.to) })
      : tr("compartir.porPersona", datos));
  }
  if (hayOtrosPagadores(gastos, personas, bote)) {
    const cuentas = cuentasViaje(gastos, personas, saldados, bote, estancias, parejas);
    for (const pago of cuentas.pagos) lineas.push(`💸 ${frasePago(pago, gente, cuentas.to)}`);
    if (cuentas.pagos.length === 0) lineas.push(tr("gente.enPaz"));
  }

  const { caro, dia, barato } = destacados(gastos, hoyIso);
  if (caro) {
    const que = caro.concepto || nombreCategoria(caro.categoria);
    lineas.push(tr("compartir.caro", { que, valor: dinero(caro.valor, caro.to), dia: nombreDia(isoLocal(new Date(caro.cuando)), hoyIso) }));
  }
  if (dia) lineas.push(tr("compartir.diaMas", { dia: nombreDia(dia.dia, hoyIso), valor: dinero(dia.total, dia.to) }));
  if (barato) lineas.push(tr("compartir.diaMenos", { dia: nombreDia(barato.dia, hoyIso), valor: dinero(barato.total, barato.to) }));
  const estrella = conceptoEstrella(gastos);
  if (estrella) {
    lineas.push(tr("compartir.estrella", {
      emoji: emojiCategoria(estrella.categoria),
      que: estrella.concepto, veces: estrella.veces, valor: dinero(estrella.total, estrella.to),
    }));
  }
  for (const e of etiquetasDelViaje(gastos).slice(0, 3)) {
    lineas.push(tr(e.n === 1 ? "compartir.etiquetaUno" : "compartir.etiqueta", { nombre: e.nombre, valor: dinero(e.total, e.to), n: e.n }));
  }
  const valio = loQueValio(gastos);
  if (valio?.buenos.length) lineas.push(tr("compartir.valio", { que: valio.buenos.map((g) => g.concepto || nombreCategoria(g.categoria)).join(", ") }));
  if (valio?.malos) lineas.push(tr(valio.malos === 1 ? "compartir.noValioUno" : "compartir.noValio", { n: valio.malos, valor: dinero(valio.sobro, valio.to) }));
  const segun = gastoSegunAnimo(gastos, animosDia);
  if (segun) lineas.push(tr("compartir.animo", { lista: segun.grupos.map((g) => `${EMOJI_ANIMO[g.animo]} ${dinero(g.media, segun.to)}`).join(" · ") }));
  const finde = findeContraSemana(gastos, hoyIso);
  if (finde) {
    lineas.push(finde.veces
      ? tr(`compartir.${finde.gana}Veces`, { veces: finde.veces })
      : tr(`compartir.${finde.gana}`, { pct: tr("pct", { n: Math.round(finde.mas * 100) }) }));
  }
  const pagadas = comisionesPagadas(gastos);
  if (pagadas) lineas.push(tr("compartir.comisiones", { valor: dinero(pagadas.total, pagadas.to) }));
  // Solo si hay de las dos: "100 % con tarjeta" no le dice nada a nadie.
  const efectivo = pagadoEnEfectivo(gastos);
  const pctEfectivo = efectivo ? Math.round((efectivo.total / sumarPorDivisa(gastos)[0].total) * 100) : 0;
  if (pctEfectivo > 0 && pctEfectivo < 100) {
    lineas.push(tr("compartir.pago", { tarjeta: tr("pct", { n: 100 - pctEfectivo }), efectivo: tr("pct", { n: pctEfectivo }) }));
  }
  const cambio = cambioDelViaje(gastos);
  if (cambio) lineas.push(tr("compartir.cambio", { tasa: textoCambio(cambio.tasa, cambio.from, cambio.to) }));

  const trozos = desglose(gastos);
  if (trozos.length > 1) {
    lineas.push("", `*${tr("compartir.categorias")}*`);
    for (const { categoria, total, fraccion, to } of trozos) {
      const pct = tr("pct", { n: Math.round(fraccion * 100) });
      lineas.push(`${emojiCategoria(categoria)} ${nombreCategoria(categoria)}: ${dinero(total, to)} (${pct})`);
    }
  }

  const fijos = gastos.filter(esFijo);
  if (fijos.length) lineas.push("", tr("compartir.fijos", { total: sumas(sumarPorDivisa(fijos)) }));
  const dias = gastosPorDia(delDiaADia(gastos));
  if (dias.length > 1 && !sinDias) {
    lineas.push("", `*${tr("compartir.dias")}*`);
    const notas = leerNotasDia(notasDia);
    const caritas = leerAnimosDia(animosDia);
    for (const { dia, totales } of [...dias].reverse()) {
      lineas.push(`${caritas[dia] ? `${EMOJI_ANIMO[caritas[dia]]} ` : ""}${nombreDia(dia, hoyIso)}: ${sumas(totales)}${notas[dia] ? ` · _${notas[dia]}_` : ""}`);
    }
  }

  const estado = estadoPresupuesto(presupuesto, gastos, hoyIso);
  if (estado) {
    const datos = { gastado: dinero(estado.gastado, presupuesto.to), importe: dinero(presupuesto.importe, presupuesto.to) };
    lineas.push("", estado.queda < 0
      ? tr("compartir.pasado", { ...datos, pasado: dinero(-estado.queda, presupuesto.to) })
      : tr("compartir.queda", { ...datos, queda: dinero(estado.queda, presupuesto.to) }));
  }
  return lineas.join("\n");
}

// En qué se fue cada día. Con un gasto ya lo dice su icono, y si empatan dos
// no elijo ninguna.
function categoriaDelDia(delDia) {
  if (delDia.length < 2) return null;
  const [primera, segunda] = desglose(delDia);
  if (!primera || (segunda && segunda.total === primera.total)) return null;
  return primera;
}

// Los trozos de la barrita del día, uno por categoría y el que más primero.
// Las devoluciones no restan aquí: la barra ya mide el total, esto solo lo reparte.
function trozosBarraDia(delDia) {
  const trozos = desglose(delDia.filter((g) => g.valor > 0));
  const suma = trozos.reduce((s, t) => s + t.total, 0);
  return suma > 0 ? trozos.map(({ categoria, total }) => ({ categoria, parte: total / suma })) : [];
}

// Si a mitad de viaje cambias de divisa no las mezclo: un total por cada una,
// la que más suma primero.
// El pasaporte: un sello por cada sitio en el que has estado, sacado de la
// divisa de lo que pagaste allí. Volver no es otro sello: el mismo, con las
// veces. Lo pagado aparte no cuenta, que el vuelo se paga desde casa.
const FORMAS_SELLO = ["redondo", "rectangulo", "ovalo", "octogono"];

// Siempre la misma forma y el mismo giro para el mismo sitio, que el pasaporte
// no cambie cada vez que lo abres.
function huellaSello(texto) {
  let h = 7;
  for (const c of texto) h = (h * 31 + c.codePointAt(0)) % 100003;
  return h;
}

function sellosPasaporte(lista) {
  const sellos = new Map();
  for (const viaje of lista ?? []) {
    const grupos = new Map();
    for (const g of delDiaADia(viaje.gastos ?? [])) {
      if (!(g.valor > 0) || g.from === g.to || !isValidCode(g.from)) continue;
      if (!grupos.has(g.from)) grupos.set(g.from, []);
      grupos.get(g.from).push(g);
    }
    for (const [clave, suyos] of grupos) {
      const sello = sellos.get(clave) ?? { clave, dias: new Set(), viajes: [], n: 0 };
      for (const g of suyos) sello.dias.add(isoLocal(new Date(g.cuando)));
      sello.n += suyos.length;
      sello.viajes.push({ id: viaje.id, nombre: viaje.nombre || tr("viajes.sinNombre"), color: viaje.color ?? null, desde: [...suyos].sort((x, y) => x.cuando - y.cuando)[0].cuando });
      sellos.set(clave, sello);
    }
  }
  return [...sellos.values()].map((s) => {
    const viajes = s.viajes.sort((x, y) => x.desde - y.desde);
    const dias = [...s.dias].sort();
    const divisa = s.clave;
    // El euro no dice el país: sale como la zona euro.
    const region = divisa !== "EUR" ? divisa.slice(0, 2) : null;
    const h = huellaSello(s.clave);
    return {
      clave: s.clave,
      divisa,
      region,
      // Sin el artículo, que en un sello "EL REINO UNIDO" queda raro.
      nombre: nombrePais(region).replace(/^(el|la|the) /i, ""),
      bandera: banderaDivisa(divisa),
      desde: dias[0],
      hasta: dias.at(-1),
      dias: dias.length,
      veces: viajes.length,
      viaje: viajes[0].id,
      color: viajes[0].color,
      forma: FORMAS_SELLO[h % FORMAS_SELLO.length],
      giro: (h % 25) - 12,
    };
  }).sort((a, b) => a.desde.localeCompare(b.desde));
}

// Lo de arriba de la página: cuántos sellos, cuántos sitios y cuántos días fuera,
// sin contar dos veces un día con dos divisas (Viena y Budapest el mismo día).
// Cómo repartir los sellos en la hoja de la imagen para que salgan lo más
// grandes posible. Más de veinte ya no se leen: van los últimos.
const SELLOS_IMAGEN = 20;

function rejillaSellos(n, ancho, alto) {
  const caben = Math.min(Math.max(n, 1), SELLOS_IMAGEN);
  let mejor = null;
  for (let columnas = 1; columnas <= caben; columnas += 1) {
    const filas = Math.ceil(caben / columnas);
    const lado = Math.floor(Math.min(ancho / columnas, alto / filas));
    if (!mejor || lado > mejor.lado) mejor = { columnas, filas, lado };
  }
  // El centro de cada uno. La última fila, si no se llena, va centrada.
  const { columnas, filas, lado } = mejor;
  const sitios = Array.from({ length: caben }, (_, i) => {
    const fila = Math.floor(i / columnas);
    const enFila = fila === filas - 1 ? caben - columnas * fila : columnas;
    return {
      x: ancho / 2 + ((i % columnas) - (enFila - 1) / 2) * (ancho / columnas),
      y: alto / 2 + (fila - (filas - 1) / 2) * (alto / filas),
    };
  });
  return { ...mejor, sitios };
}

function resumenPasaporte(lista) {
  const sellos = sellosPasaporte(lista);
  const dias = new Set();
  for (const viaje of lista ?? []) {
    for (const g of delDiaADia(viaje.gastos ?? [])) if (g.valor > 0) dias.add(isoLocal(new Date(g.cuando)));
  }
  return { sellos, sitios: sellos.length, dias: dias.size };
}

// Los logros del pasaporte. Todos salen de lo que ya tienes apuntado, sin
// preguntar nada: por eso no hay de continentes, que no sé dónde cae cada sitio.
const LOGROS = [
  { id: "primerSello", emoji: "🛂", de: 1, medida: "paises" },
  { id: "cincoPaises", emoji: "🌍", de: 5, medida: "paises" },
  { id: "diezPaises", emoji: "🧭", de: 10, medida: "paises" },
  { id: "treintaDias", emoji: "🗓️", de: 30, medida: "dias" },
  { id: "cienGastos", emoji: "🧾", de: 100, medida: "gastos" },
  { id: "sinPasarte", emoji: "🎯", de: 1, medida: "sinPasarte" },
  { id: "enGrupo", emoji: "👥", de: 1, medida: "enGrupo" },
  { id: "tresEnUnAnio", emoji: "✈️", de: 3, medida: "viajesAnio" },
];
// En grupo es de cuatro para arriba: con dos o tres es la pareja o la familia.
const GRUPO_MINIMO = 4;

function medidasViajero(lista, hoyIso = hoy()) {
  const viajes = (lista ?? []).filter((v) => v?.gastos?.length);
  const { sitios, dias } = resumenPasaporte(viajes);
  // El año de cada viaje, el de su primer gasto.
  const porAnio = new Map();
  for (const v of viajes) {
    const anio = new Date(Math.min(...v.gastos.map((g) => g.cuando))).getFullYear();
    porAnio.set(anio, (porAnio.get(anio) ?? 0) + 1);
  }
  return {
    paises: sitios,
    dias,
    gastos: viajes.reduce((n, v) => n + v.gastos.length, 0),
    sinPasarte: viajes.filter((v) => viajeParaCelebrar(v, [], hoyIso)).length,
    enGrupo: viajes.filter((v) => leerPersonas(v.personas) >= GRUPO_MINIMO).length,
    viajesAnio: Math.max(0, ...porAnio.values()),
  };
}

function logrosViajero(lista, hoyIso = hoy()) {
  const medidas = medidasViajero(lista, hoyIso);
  return LOGROS.map(({ id, emoji, de, medida }) => {
    const n = medidas[medida];
    return { id, emoji, de, n: Math.min(n, de), conseguido: n >= de };
  });
}

// Los que has ganado desde la última vez que abriste el pasaporte, para que
// caigan con su animación. La primera vez no hay ninguno nuevo: serían todos.
function logrosNuevos(logros, vistos) {
  if (!Array.isArray(vistos)) return [];
  return logros.filter((l) => l.conseguido && !vistos.includes(l.id)).map((l) => l.id);
}

// El sello que acabas de ganar: el de una divisa que antes no tenía ninguno.
// Volver a Japón no cuenta, que ese ya lo tienes.
function selloNuevo(antes, despues) {
  const habia = new Set(sellosPasaporte(antes).map((s) => s.clave));
  return sellosPasaporte(despues).find((s) => !habia.has(s.clave)) ?? null;
}

// Tal día como hoy: lo que gastaste este mismo día de otro año, del viaje que
// sea, archivados también. Si hay varios años, el más cercano. El 29 de
// febrero, los años que no lo tienen, sale el 28. Lo pagado aparte no cuenta,
// que el vuelo comprado meses antes no es un recuerdo de ese día.
function recuerdoDeHoy(lista, hoyIso = hoy()) {
  const [a, m, d] = hoyIso.split("-").map(Number);
  const sinBisiesto = new Date(a, 1, 29).getMonth() !== 1;
  const cuadra = (iso) => {
    const [y, mm, dd] = iso.split("-").map(Number);
    if (y >= a) return false;
    return (mm === m && dd === d) || (sinBisiesto && m === 2 && d === 28 && mm === 2 && dd === 29);
  };
  let mejor = null;
  for (const viaje of lista ?? []) {
    for (const { dia, gastos } of gastosPorDia(delDiaADia(viaje.gastos ?? []))) {
      if (!cuadra(dia)) continue;
      const total = gastos.reduce((s, g) => s + g.valor, 0);
      if (!mejor || dia > mejor.dia || (dia === mejor.dia && total > mejor.peso)) mejor = { viaje, dia, gastos, peso: total };
    }
  }
  if (!mejor) return null;
  const { viaje, dia, gastos } = mejor;
  const sumas = sumarPorDivisa(gastos);
  const caro = gastos.reduce((x, g) => (g.valor > x.valor ? g : x));
  const veces = new Map();
  for (const g of gastos) veces.set(g.from, (veces.get(g.from) ?? 0) + 1);
  const [from] = [...veces].sort((x, y) => y[1] - x[1])[0];
  return {
    viaje: viaje.id,
    nombre: viaje.nombre || tr("viajes.sinNombre"),
    dia,
    anios: a - Number(dia.slice(0, 4)),
    n: gastos.length,
    total: sumas.length === 1 ? sumas[0].total : null,
    to: sumas.length === 1 ? sumas[0].to : null,
    from,
    caro: caro.concepto || null,
    nota: leerNotasDia(viaje.notasDia)[dia] ?? null,
  };
}

// "Hace un año, en 🇯🇵 Japón" y debajo lo de ese día: la nota si la pusiste,
// que dice más que cualquier cifra; si no, lo más caro.
function textoRecuerdo(r) {
  if (!r) return null;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Los viajes sin nombre ya llevan la bandera delante; los demás, se la pongo.
  const conBandera = /^\p{Regional_Indicator}/u.test(r.nombre) ? r.nombre : `${banderaDivisa(r.from)} ${r.nombre}`.trim();
  const cuanto = r.total === null ? tr(r.n === 1 ? "recuerdo.unGasto" : "recuerdo.gastos", { n: r.n })
    : tr(r.n === 1 ? "recuerdo.totalUno" : "recuerdo.total", { total: `${dinero.format(r.total)} ${r.to}`, n: r.n });
  return {
    titulo: tr(r.anios === 1 ? "recuerdo.unAnio" : "recuerdo.anios", { n: r.anios, viaje: conBandera }),
    detalle: r.nota ? `«${r.nota}» · ${cuanto}` : r.caro ? `${cuanto} · ${r.caro}` : cuanto,
  };
}

function sumarPorDivisa(gastos) {
  const totales = new Map();
  for (const g of gastos) totales.set(g.to, (totales.get(g.to) ?? 0) + g.valor);
  return [...totales].map(([to, total]) => ({ to, total })).sort((a, b) => b.total - a.total);
}

// La lista ya va de lo último a lo primero, así que los días salen en ese orden
// sin tener que ordenar nada.
function gastosPorDia(gastos) {
  const dias = new Map();
  for (const g of gastos) {
    const dia = isoLocal(new Date(g.cuando));
    if (!dias.has(dia)) dias.set(dia, []);
    dias.get(dia).push(g);
  }
  return [...dias].map(([dia, lista]) => ({ dia, gastos: lista, totales: sumarPorDivisa(lista) }));
}

// El tique de un día: lo que apuntaste, de lo primero a lo último, como si te lo
// diera una caja. Lo pagado aparte (el hotel, el vuelo) no es de ese día y no va.
function reciboDelDia(viaje, dia) {
  const gastos = delDiaADia(viaje?.gastos ?? []).filter((g) => isoLocal(new Date(g.cuando)) === dia)
    .sort((a, b) => a.cuando - b.cuando);
  if (!gastos.length) return null;
  const nf = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const totales = sumarPorDivisa(gastos);
  // Con todo en la misma, la divisa solo hace falta en el total.
  const dinero = (valor, to) => (totales.length > 1 ? `${nf.format(valor)} ${to}` : nf.format(valor));
  const efectivo = gastos.filter((g) => g.pago === "efectivo");
  const tarjeta = gastos.filter((g) => g.pago !== "efectivo");
  const suma = (lista) => sumarPorDivisa(lista).map(({ to, total }) => `${nf.format(total)} ${to}`).join(" · ");
  return {
    viaje: viaje.nombre || tr("gastos"),
    dia,
    fecha: fechas({ weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${dia}T12:00`)),
    filas: gastos.map((g) => ({
      concepto: g.concepto || nombreCategoria(g.categoria),
      alli: `${nf.format(g.cantidad)} ${g.from}`,
      valor: dinero(g.valor, g.to),
    })),
    totales: totales.map(({ to, total }) => `${nf.format(total)} ${to}`),
    // Cómo pagaste, solo si hubo de los dos.
    pagos: efectivo.length && tarjeta.length
      ? [[tr("recibo.tarjeta"), suma(tarjeta)], [tr("recibo.efectivo"), suma(efectivo)]] : [],
    nota: leerNotasDia(viaje.notasDia)[dia] ?? "",
    animo: EMOJI_ANIMO[leerAnimosDia(viaje.animosDia)[dia]] ?? "",
    codigo: `${dia.replaceAll("-", "")}${String(gastos.length).padStart(3, "0")}`,
  };
}

// Las barras de abajo, de adorno: salen del número, así el mismo día lleva
// siempre las mismas. Alterna barra y hueco, de uno a tres de ancho.
function barrasRecibo(codigo) {
  return [1, 1, 1, ...[...codigo].flatMap((c) => {
    const n = Number(c);
    return [1 + (n % 3), 1 + (Math.floor(n / 3) % 2), 1 + ((n + 1) % 2), 1 + (n % 2)];
  }), 1, 1];
}

// El más caro de cada día, en la divisa que más suma en el viaje. Con uno solo
// no hay con qué compararlo, y si empatan los dos primeros no marco ninguno:
// dos cafés iguales no tienen rey.
function masCarosDelDia(todos) {
  const gastos = delDiaADia(todos);
  const principal = sumarPorDivisa(gastos)[0]?.to;
  const ids = new Set();
  for (const { gastos: delDia } of gastosPorDia(gastos)) {
    const suyos = delDia.filter((g) => g.to === principal).sort((a, b) => b.valor - a.valor);
    if (suyos.length >= 2 && suyos[0].valor > suyos[1].valor) ids.add(suyos[0].id);
  }
  return ids;
}

// El día que menos gastaste. Hoy no compite, que aún no ha acabado, y con menos
// de tres días no dice nada. Los días con algo en otra divisa tampoco: parecerían
// baratos solo porque esa parte no la sé sumar.
const DIAS_PARA_BARATO = 3;

function diaMasBarato(todos, hoyIso = hoy()) {
  const gastos = delDiaADia(todos);
  const to = sumarPorDivisa(gastos)[0]?.to;
  const dias = gastosPorDia(gastos)
    .filter((d) => d.dia < hoyIso && d.totales.length === 1 && d.totales[0].to === to && d.totales[0].total > 0)
    .map((d) => ({ dia: d.dia, total: d.totales[0].total, to }))
    .sort((a, b) => a.total - b.total);
  if (dias.length < DIAS_PARA_BARATO || Math.abs(dias[0].total - dias[1].total) < 0.005) return null;
  return dias[0];
}

// Los más caros primero. Los de otra divisa van detrás: 50 USD y 50 EUR no son
// lo mismo y no tengo con qué compararlos. A igual importe, el más reciente.
// Lo que enseña el total a mitad de cuenta. Frena al final, como el resto de
// animaciones, y va al céntimo para que no bailen los decimales.
// Los porcentajes van como fracción (0,0179), así que esos piden 4 decimales.
function cifraEnMarcha(desde, hasta, t, decimales = 2) {
  const avance = 1 - (1 - Math.min(Math.max(t, 0), 1)) ** 3;
  const escala = 10 ** decimales;
  return Math.round((desde + (hasta - desde) * avance) * escala) / escala;
}

// Los días que no apuntaste nada entre dos que sí. La lista va de lo último a lo
// primero, así que "despues" es el de arriba. Si no hay hueco, nada.
function huecoEntre(despues, antes) {
  const dias = diasHasta(despues, antes) - 2;
  if (!(dias > 0)) return null;
  const [a, m, d] = antes.split("-").map(Number);
  const [a2, m2, d2] = despues.split("-").map(Number);
  return { dias, desde: isoLocal(new Date(a, m - 1, d + 1)), hasta: isoLocal(new Date(a2, m2 - 1, d2 - 1)) };
}

// Al revés, los de otra divisa siguen detrás: lo que se da la vuelta es el orden.
function ordenarPorImporte(gastos, alReves = false) {
  const principal = sumarPorDivisa(gastos)[0]?.to;
  const signo = alReves ? -1 : 1;
  return [...gastos].sort((a, b) => {
    const suyaA = a.to === principal;
    if (suyaA !== (b.to === principal)) return suyaA ? -1 : 1;
    return signo * (b.valor - a.valor) || b.cuando - a.cuando;
  });
}

// Un cero de más se cuela fácil, y luego descuadra el viaje entero. Comparo con
// lo normal de su categoría, que un hotel al lado de los cafés siempre parece caro.
const RARO_VECES = 5;

function mediana(valores) {
  const orden = [...valores].sort((a, b) => a - b);
  const mitad = Math.floor(orden.length / 2);
  return orden.length % 2 ? orden[mitad] : (orden[mitad - 1] + orden[mitad]) / 2;
}

// Un fijo siempre parecería raro al lado de los cafés: el vuelo es caro y ya está.
function gastoRaro(gastos, gasto) {
  if (!gasto || esFijo(gasto) || esDevolucion(gasto)) return null;
  const suyos = delDiaADia(gastos).filter((g) => g.to === gasto.to && !esDevolucion(g));
  const deSuCategoria = suyos.filter((g) => g.categoria === gasto.categoria);
  // Con pocos de su categoría tiro de todo el viaje, menos el alojamiento: el
  // primer hotel siempre sería "raro" al lado de los cafés.
  const base = deSuCategoria.length >= 3 ? deSuCategoria
    : suyos.length >= 5 && gasto.categoria !== "alojamiento" ? suyos
    : null;
  if (!base) return null;
  const normal = mediana(base.map((g) => g.valor));
  if (!(normal > 0)) return null;
  const veces = gasto.valor / normal;
  if (veces < RARO_VECES) return null;
  return { veces: Math.round(veces), normal, to: gasto.to, categoria: base === deSuCategoria ? gasto.categoria : null };
}

// Un doble clic sin querer y el café cuenta dos veces. Solo miro los de hace
// nada: el metro de ida y el de vuelta son el mismo gasto y los dos van.
const REPETIDO_MS = 2 * 60 * 1000;

function gastoRepetido(gastos, gasto, ahora = Date.now()) {
  if (!gasto) return null;
  const mismo = gastos.find((g) => g.from === gasto.from
    && Math.abs(g.cantidad - gasto.cantidad) < 0.005
    && g.concepto.toLowerCase() === gasto.concepto.toLowerCase()
    // Las noches de hotel van a días que no han llegado: esas no.
    && ahora - g.cuando >= 0 && ahora - g.cuando < REPETIDO_MS);
  return mismo ? { segundos: Math.max(1, Math.round((ahora - mismo.cuando) / 1000)) } : null;
}

const haceSegundos = (s) => (s < 60 ? `${s} s` : `${Math.floor(s / 60)} min`);

// Desde la barra no hay botón que tiemble: el segundo Enter no apunta y te lo
// dice una notificación, con su botón por si de verdad eran dos.
function avisoRepetidoBarra(gasto, segundos) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return {
    titulo: tr("barra.repetidoTitulo", { concepto: gasto.concepto || nombreCategoria(gasto.categoria) }),
    cuerpo: tr("barra.repetidoCuerpo", { importe: `${dinero.format(gasto.cantidad)} ${gasto.from}`, hace: haceSegundos(segundos) }),
  };
}

// Lo que pesa cada gasto al lado del más caro de su divisa, para la barra de
// fondo. Cada divisa con su máximo, por lo mismo de arriba.
function pesoDeLosGastos(gastos) {
  const maximos = new Map();
  for (const g of gastos) maximos.set(g.to, Math.max(maximos.get(g.to) ?? 0, g.valor));
  return gastos.map((g) => (maximos.get(g.to) > 0 ? Math.max(g.valor, 0) / maximos.get(g.to) : 0));
}

// Lo que pesa cada día al lado del que más, en la divisa que más suma. Un día
// con solo de la otra divisa se queda sin barra: no se pueden comparar.
function pesoDeLosDias(dias) {
  const principal = sumarPorDivisa(dias.flatMap((d) => d.gastos))[0];
  const suyos = dias.map((d) => d.totales.find((t) => t.to === principal?.to)?.total ?? 0);
  const maximo = Math.max(0, ...suyos);
  return suyos.map((total) => (maximo > 0 ? total / maximo : 0));
}

// Las semanas del viaje, para plegar la lista cuando es largo. Cuentan desde el
// primer día del viaje y no de lunes a domingo: "semana 2" es la segunda que
// llevas fuera. Con una sola no hay nada que plegar. La de ahora, la primera.
function semanasDelViaje(dias, desde = null) {
  if (dias.length < 2) return null;
  const fechas = dias.map((d) => d.dia).sort();
  const primero = desde && desde < fechas[0] ? desde : fechas[0];
  const numero = (dia) => Math.floor(diasEntre(primero, dia) / 7) + 1;
  if (numero(fechas.at(-1)) < 2) return null;
  const principal = sumarPorDivisa(dias.flatMap((d) => d.gastos))[0]?.to;
  const semanas = new Map();
  for (const d of dias) {
    const n = numero(d.dia);
    if (!semanas.has(n)) {
      const [a, m, dd] = primero.split("-").map(Number);
      const inicio = isoLocal(new Date(a, m - 1, dd + (n - 1) * 7));
      const [ai, mi, di] = inicio.split("-").map(Number);
      semanas.set(n, { numero: n, desde: inicio, hasta: isoLocal(new Date(ai, mi - 1, di + 6)), dias: [], gastos: [] });
    }
    const semana = semanas.get(n);
    semana.dias.push(d.dia);
    semana.gastos.push(...d.gastos);
  }
  return [...semanas.values()].map(({ gastos, ...semana }) => {
    // Siete barritas, una por día de esa semana, contra el día que más.
    const porDia = Array.from({ length: 7 }, () => 0);
    for (const g of gastos) {
      if (g.to === principal) porDia[diasEntre(semana.desde, isoLocal(new Date(g.cuando)))] += g.valor;
    }
    const maximo = Math.max(0, ...porDia);
    return { ...semana, n: gastos.length, totales: sumarPorDivisa(gastos), barras: porDia.map((v) => (maximo > 0 ? Math.max(v, 0) / maximo : 0)) };
  }).sort((x, y) => y.numero - x.numero);
}

// El viaje en un calendario, cada día teñido por lo que gastaste. Por semanas
// de lunes a domingo, en la divisa que más suma y sin lo pagado aparte, que el
// vuelo no es de ningún día. Ocho semanas como mucho: más no caben y no se leen.
const CALOR_SEMANAS = 8;
const CALOR_NIVELES = 4;

function calendarioCalor(gastos, { desde = null, hasta = null, porDia = null } = {}, hoyIso = hoy()) {
  const diarios = delDiaADia(gastos).filter((g) => g.cantidad > 0);
  const principal = sumarPorDivisa(diarios)[0];
  if (!principal) return null;
  const totales = new Map();
  for (const g of diarios) {
    if (g.to !== principal.to) continue;
    const dia = isoLocal(new Date(g.cuando));
    totales.set(dia, (totales.get(dia) ?? 0) + g.valor);
  }
  const conGasto = [...totales.keys()].sort();
  const ultimo = conGasto.at(-1);
  // Hasta la vuelta si la sé; si no, hasta hoy si el viaje sigue (algo esta semana).
  let fin = esIso(hasta) && hasta > ultimo ? hasta : ultimo;
  if (!esIso(hasta) && hoyIso > fin && diasHasta(hoyIso, fin) <= 7) fin = hoyIso;
  let inicio = esIso(desde) && desde < conGasto[0] ? desde : conGasto[0];
  const [fa, fm, fd] = fin.split("-").map(Number);
  const tope = isoLocal(new Date(fa, fm - 1, fd - (CALOR_SEMANAS * 7 - 1)));
  if (inicio < tope) inicio = tope;
  const [ia, im, id] = inicio.split("-").map(Number);
  const lunes = new Date(ia, im - 1, id - ((new Date(ia, im - 1, id).getDay() + 6) % 7));
  const maximo = Math.max(...[...totales].filter(([d]) => d >= inicio && d <= fin).map(([, t]) => t), 0);
  const semanas = [];
  for (let s = 0; ; s += 1) {
    const semana = Array.from({ length: 7 }, (_, i) => {
      const dia = isoLocal(new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + s * 7 + i));
      const total = totales.get(dia) ?? 0;
      return {
        dia,
        total,
        nivel: total > 0 && maximo > 0 ? Math.max(1, Math.ceil((total / maximo) * CALOR_NIVELES)) : 0,
        fuera: dia < inicio || dia > fin,
        hoy: dia === hoyIso,
        futuro: dia > hoyIso,
        pasa: porDia > 0 && total > porDia,
      };
    });
    semanas.push(semana);
    if (semana[6].dia >= fin) break;
  }
  return { semanas, maximo, to: principal.to, inicio, fin, dias: conGasto.filter((d) => d >= inicio && d <= fin).length };
}

// Del primer día al último con gastos, contando los de en medio sin nada: en el
// viaje estabas igual. Con un solo día la media sería el total, no la enseño.
// Lo que se ha quedado el banco, en la divisa que más suma, como el total. El
// valor ya la lleva dentro, así que sale de quitársela.
// En efectivo no hay comisión de tarjeta, pero lo que el cajero cobró sobre el
// BCE también se lo ha llevado el banco.
const comisionDe = (g) => (g.comision > 0 ? g.valor - g.valor / (1 + g.comision / 100)
  : Number.isFinite(g.alBce) ? g.valor - g.alBce : 0);

function comisionesPagadas(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const total = gastos
    .filter((g) => g.to === principal.to)
    .reduce((suma, g) => suma + comisionDe(g), 0);
  return total >= 0.005 ? { total, to: principal.to } : null;
}

// Lo de cada tarjeta. El gasto no guarda con cuál pagaste sino su comisión, así
// que la reconozco por ella; si ya no está entre las tuyas, sale como "al 2 %".
// Solo la divisa que más pesa, como las comisiones de arriba. El efectivo va
// aparte, con lo que se quedó el cajero.
function deCadaTarjeta(gastos, tarjetas = []) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const grupos = new Map();
  for (const g of gastos) {
    if (g.to !== principal.to) continue;
    const clave = g.pago === "efectivo" ? "efectivo" : Number.isFinite(g.comision) ? g.comision : 0;
    const grupo = grupos.get(clave) ?? { clave, total: 0, comision: 0, base: 0, n: 0 };
    grupo.total += g.valor;
    grupo.comision += comisionDe(g);
    grupo.base += g.valor - comisionDe(g);
    grupo.n++;
    grupos.set(clave, grupo);
  }
  const filas = [...grupos.values()].map(({ clave, ...resto }) => {
    const tarjeta = clave === "efectivo" ? null : tarjetaActual(tarjetas, clave);
    // El cashback lo pongo como es hoy en tu tarjeta: el gasto no lo guarda.
    const devuelto = tarjeta?.devuelve ? resto.total * tarjeta.devuelve / 100 : 0;
    return {
      ...resto,
      efectivo: clave === "efectivo",
      pct: clave === "efectivo" ? null : clave,
      nombre: tarjeta?.nombre ?? null,
      ...(devuelto >= 0.005 ? { devuelto } : {}),
    };
  }).sort((a, b) => b.total - a.total);
  const conTarjeta = filas.filter((f) => !f.efectivo);
  // Con la más barata de las tuyas en todo lo de tarjeta, lo que te habría costado
  // de más sobre el cambio: la comisión menos lo que te devuelve.
  const coste = (t) => costeTarjeta(t.comision, t.devuelve);
  const barata = tarjetas.length ? tarjetas.reduce((x, t) => (coste(t) < coste(x) ? t : x)) : null;
  const conLaBarata = barata ? conTarjeta.reduce((s, f) => s + f.base * (coste(barata) - 1), 0) : null;
  const pagado = conTarjeta.reduce((s, f) => s + f.comision - (f.devuelto ?? 0), 0);
  const ahorro = conLaBarata === null ? 0 : pagado - conLaBarata;
  return {
    to: principal.to,
    filas,
    // Por debajo de un céntimo no hay nada que contar.
    barata: ahorro >= 0.005 ? { nombre: barata.nombre, ahorro } : null,
  };
}

// A cuánto te ha salido el cambio, comisión incluida: lo que pagaste allí entre
// lo que te costó aquí. Solo el par que más pesa, que yenes y wones juntos no
// dan ninguna tasa. Con un gasto solo es la tasa de ese día, y eso ya lo sabes.
function cambioDelViaje(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const pares = new Map();
  for (const g of gastos) {
    if (g.to !== principal.to || g.from === g.to || !(g.valor > 0)) continue;
    const par = pares.get(g.from) ?? { from: g.from, cantidad: 0, valor: 0, n: 0 };
    par.cantidad += g.cantidad;
    par.valor += g.valor;
    par.n += 1;
    pares.set(g.from, par);
  }
  const [par] = [...pares.values()].sort((a, b) => b.valor - a.valor);
  if (!par || par.n < 2) return null;
  return { from: par.from, to: principal.to, tasa: par.valor / par.cantidad, n: par.n };
}

// Del lado que da más de uno, que "1 EUR = 158,2 JPY" se lee y "1 JPY = 0,0063
// EUR" no. Cuatro cifras bastan para ver la diferencia con la de hoy.
function cifraCambio(tasa, from, to) {
  if (!(tasa > 0)) return null;
  const alReves = tasa < 1;
  const valor = alReves ? 1 / tasa : tasa;
  const decimales = Math.max(0, 3 - Math.floor(Math.log10(valor)));
  const cifra = numeros({ minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(valor);
  return alReves ? { uno: to, cifra, otra: from } : { uno: from, cifra, otra: to };
}

function textoCambio(tasa, from, to) {
  const c = cifraCambio(tasa, from, to);
  return c ? `1 ${c.uno} = ${c.cifra} ${c.otra}` : "";
}

// Lo que se habría quedado el banco si lo de efectivo hubiera ido con tarjeta.
// Esos no guardan comisión, así que tiro de la que tienes puesta ahora. Si el
// cajero cobró más que la tarjeta, sale en negativo: el efectivo te ha costado.
function ahorroEnEfectivo(gastos, comision) {
  const pagado = pagadoEnEfectivo(gastos);
  if (!pagado) return null;
  const pct = leerComision(comision);
  const efectivo = gastos.filter((g) => g.to === pagado.to && g.pago === "efectivo");
  const alBce = efectivo.reduce((suma, g) => suma + (Number.isFinite(g.alBce) ? g.alBce : g.valor), 0);
  // Por separado: sin cajero, lo de antes sale igual al céntimo.
  const cajero = efectivo.reduce((suma, g) => suma + (Number.isFinite(g.alBce) ? g.valor - g.alBce : 0), 0);
  const total = alBce * pct / 100 - cajero;
  return Math.abs(total) >= 0.005 ? { total, to: pagado.to } : null;
}

function gastadoHoy(todos, hoyIso = hoy()) {
  const gastos = delDiaADia(todos);
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const total = gastos
    .filter((g) => g.to === principal.to && isoLocal(new Date(g.cuando)) === hoyIso)
    .reduce((suma, g) => suma + g.valor, 0);
  return total >= 0.005 ? { total, to: principal.to } : null;
}

function pagadoEnEfectivo(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const total = gastos
    .filter((g) => g.to === principal.to && g.pago === "efectivo")
    .reduce((suma, g) => suma + g.valor, 0);
  return total >= 0.005 ? { total, to: principal.to } : null;
}

// Lo que sacas del cajero en cada viaje. Treinta dan para un viaje largo.
const RETIRADAS_MAX = 30;

const esRetiradaBuena = (r) => Boolean(r) && typeof r.id === "string" && r.id !== ""
  && Number.isFinite(r.cantidad) && r.cantidad > 0 && isValidCode(r.divisa) && Number.isFinite(r.cuando);

// Lo que te cobró el banco por ella, en tu divisa, y la del BCE de ese momento
// para saber cuánto se ha quedado. Las de antes no lo traen: van como siempre.
function costeDeRetirada({ divisa, coste, en, bce }) {
  if (!(Number.isFinite(coste) && coste > 0 && isValidCode(en) && en !== divisa)) return {};
  return { coste: Math.round(coste * 100) / 100, en, ...(Number.isFinite(bce) && bce > 0 ? { bce } : {}) };
}

// Los viajes de antes no traen cajero: sin retiradas, como si no hubieras sacado.
function leerRetiradas(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado.filter(esRetiradaBuena).slice(0, RETIRADAS_MAX)
    .map((r) => ({ id: r.id, cantidad: r.cantidad, divisa: r.divisa, cuando: r.cuando, ...costeDeRetirada(r), ...enlaceDeRetirada(r), ...tarjetaDeRetirada(r) }));
}

// Con qué tarjeta la sacaste ("" si no tienes ninguna puesta) y lo que valía al
// BCE en la tuya: es lo que cuenta para el límite sin comisión del mes.
function tarjetaDeRetirada({ tarjeta, vale, valeEn }) {
  if (typeof tarjeta !== "string") return {};
  const nombre = tarjeta.slice(0, NOMBRE_TARJETA_MAX);
  return Number.isFinite(vale) && vale > 0 && isValidCode(valeEn) ? { tarjeta: nombre, vale: Math.round(vale * 100) / 100, valeEn } : { tarjeta: nombre };
}

// Lo que te llevas de un viaje a otro va en los dos con el mismo id: en el
// nuevo con "de", como si lo sacaras; en el viejo con "a", como si lo gastaras.
function enlaceDeRetirada({ de, a }) {
  if (typeof a === "string" && a) return { a };
  return typeof de === "string" && de ? { de } : {};
}

function crearRetirada({ id, cantidad, divisa, cuando, coste, en, bce, tarjeta }) {
  const r = { id, cantidad: Math.round(cantidad * 100) / 100, divisa, cuando };
  if (!esRetiradaBuena(r)) return null;
  const vale = divisa === en ? r.cantidad : Number.isFinite(bce) && bce > 0 ? r.cantidad * bce : null;
  return { ...r, ...costeDeRetirada({ divisa, coste, en, bce }), ...tarjetaDeRetirada({ tarjeta, vale, valeEn: en }) };
}

// Lo que te deja sacar gratis cada tarjeta al mes ("" es la de sin nombre).
// Aparte de las tarjetas, que esas solo son nombre y comisión. El día es en el
// que tu banco vuelve a empezar a contar; el 1 no lo guardo, que es lo normal.
const diaDeReinicio = (dia) => (Number.isInteger(dia) && dia >= 2 && dia <= 31 ? dia : null);

function leerCajeroGratis(guardado) {
  const limpio = {};
  if (!guardado || typeof guardado !== "object") return limpio;
  for (const [tarjeta, limite] of Object.entries(guardado)) {
    if (tarjeta.length <= NOMBRE_TARJETA_MAX && Number.isFinite(limite?.importe) && limite.importe > 0 && isValidCode(limite.en)) {
      const dia = diaDeReinicio(limite.dia);
      limpio[tarjeta] = { importe: Math.round(limite.importe * 100) / 100, en: limite.en, ...(dia ? { dia } : {}) };
    }
  }
  return limpio;
}

function ponerCajeroGratis(gratis, tarjeta, importe, en, dia = 1) {
  const { [tarjeta]: _, ...resto } = gratis;
  const reinicio = diaDeReinicio(dia);
  return importe > 0 && isValidCode(en)
    ? { ...resto, [tarjeta]: { importe: Math.round(importe * 100) / 100, en, ...(reinicio ? { dia: reinicio } : {}) } }
    : resto;
}

// Desde cuándo cuenta el periodo de hoy. Con el 31, en los meses cortos cuenta
// el último día, que es lo que hacen los bancos.
function inicioDelPeriodo(hoyIso, dia = 1) {
  const [y, m, d] = hoyIso.split("-").map(Number);
  const diaEn = (anio, mes) => Math.min(dia, new Date(anio, mes, 0).getDate());
  if (d >= diaEn(y, m)) return isoLocal(new Date(y, m - 1, diaEn(y, m)));
  const [ya, ma] = m === 1 ? [y - 1, 12] : [y, m - 1];
  return isoLocal(new Date(ya, ma - 1, diaEn(ya, ma)));
}

// Lo sacado este mes con esa tarjeta, en todos los viajes. Lo que pasa de un
// viaje a otro no cuenta, que no ha salido de ningún cajero.
function gratisDelMes(viajes, tarjeta, limite, hoyIso = hoy()) {
  if (!limite) return null;
  const desde = inicioDelPeriodo(hoyIso, limite.dia ?? 1);
  let usado = 0;
  for (const v of [...(viajes?.lista ?? []), ...(viajes?.archivados ?? [])]) {
    for (const r of v.cajero ?? []) {
      const dia = isoLocal(new Date(r.cuando));
      if (r.tarjeta !== tarjeta || r.de || r.a || dia < desde || dia > hoyIso) continue;
      if (r.valeEn === limite.en) usado += r.vale;
    }
  }
  usado = Math.round(usado * 100) / 100;
  return {
    usado, queda: Math.max(limite.importe - usado, 0), pasado: Math.max(usado - limite.importe, 0),
    importe: limite.importe, en: limite.en, desde, dia: limite.dia ?? 1,
  };
}

// Lo máximo que te deja sacar la tarjeta en un día. Si pides más, el cajero te
// lo rechaza delante de la cola; mejor saberlo antes.
function leerCajeroDiario(guardado) {
  const limpio = {};
  if (!guardado || typeof guardado !== "object") return limpio;
  for (const [tarjeta, limite] of Object.entries(guardado)) {
    if (tarjeta.length <= NOMBRE_TARJETA_MAX && Number.isFinite(limite?.importe) && limite.importe > 0 && isValidCode(limite.en)) {
      limpio[tarjeta] = { importe: Math.round(limite.importe * 100) / 100, en: limite.en };
    }
  }
  return limpio;
}

function ponerCajeroDiario(diario, tarjeta, importe, en) {
  const { [tarjeta]: _, ...resto } = diario;
  return importe > 0 && isValidCode(en) ? { ...resto, [tarjeta]: { importe: Math.round(importe * 100) / 100, en } } : resto;
}

// Lo sacado hoy con esa tarjeta, en todos los viajes. Como el del mes: lo que
// pasa de un viaje a otro no ha salido de ningún cajero.
function sacadoHoy(viajes, tarjeta, limite, hoyIso = hoy()) {
  if (!limite) return null;
  let usado = 0;
  for (const v of [...(viajes?.lista ?? []), ...(viajes?.archivados ?? [])]) {
    for (const r of v.cajero ?? []) {
      if (r.tarjeta !== tarjeta || r.de || r.a || r.valeEn !== limite.en) continue;
      if (isoLocal(new Date(r.cuando)) === hoyIso) usado += r.vale;
    }
  }
  usado = Math.round(usado * 100) / 100;
  return { usado, queda: Math.max(limite.importe - usado, 0), importe: limite.importe, en: limite.en };
}

// Si lo que vas a sacar se come lo que queda: cuánto te van a cobrar con comisión.
// Con el del día sirve igual: lo que pasa es lo que el cajero no te va a dar.
function pasaDelGratis(gratis, vale) {
  if (!gratis || !(vale > 0)) return 0;
  return Math.round(Math.max(vale - gratis.queda, 0) * 100) / 100;
}

// A cuánto te ha salido cada yen de verdad, con todo lo que has sacado y sabes
// lo que te costó. La media y no la última: los billetes se mezclan en la cartera.
function cambioDelCajero(retiradas, from, to) {
  const con = leerRetiradas(retiradas).filter((r) => r.divisa === from && r.en === to);
  if (!con.length) return null;
  const cantidad = con.reduce((suma, r) => suma + r.cantidad, 0);
  const coste = con.reduce((suma, r) => suma + r.coste, 0);
  return { tasa: coste / cantidad, n: con.length };
}

// Lo que se ha quedado por encima del BCE: "+4,7 %". Sin la del BCE no lo sé.
const sobreElBce = (r) => (r.coste > 0 && r.bce > 0 ? r.coste / (r.cantidad * r.bce) - 1 : null);

// Lo pagado en efectivo a lo que te costaron esos billetes, no a la del BCE. Lo
// del BCE se queda en alBce para saber cuánto se llevó el cajero.
function alCambioDelCajero(gasto, retiradas) {
  if (!gasto || gasto.pago !== "efectivo" || !(gasto.cantidad > 0)) return gasto;
  const cambio = cambioDelCajero(retiradas, gasto.from, gasto.to);
  if (!cambio) return gasto;
  return { ...gasto, valor: Math.round(gasto.cantidad * cambio.tasa * 100) / 100, alBce: gasto.valor };
}

function apuntarRetirada(lista, retirada) {
  if (!esRetiradaBuena(retirada)) return lista;
  return [retirada, ...lista].slice(0, RETIRADAS_MAX);
}

const quitarRetirada = (lista, id) => lista.filter((r) => r.id !== id);

// Lo que te queda en la cartera, en cada divisa que hayas sacado. Cuenta la
// cantidad pagada y no lo convertido: los billetes son yenes, no euros.
function efectivoQueda(retiradas, gastos) {
  const cuentas = new Map();
  for (const r of retiradas) {
    const c = cuentas.get(r.divisa) ?? { divisa: r.divisa, sacado: 0, gastado: 0 };
    if (r.a) c.gastado += r.cantidad;
    else c.sacado += r.cantidad;
    cuentas.set(r.divisa, c);
  }
  for (const g of gastos) {
    // Lo que pagó otro salió de su cartera, no de la tuya.
    if (g.pago === "efectivo" && cuentas.has(g.from)) cuentas.get(g.from).gastado += g.cantidad * miParteDelPago(g);
  }
  return [...cuentas.values()]
    .map((c) => ({ ...c, queda: c.sacado - c.gastado, fraccion: Math.max(0, (c.sacado - c.gastado) / c.sacado) }))
    .sort((a, b) => b.sacado - a.sacado);
}

// Al entrar o salir de la UE con 10.000 € o más en efectivo hay que
// declararlo en la aduana, sumando todas las divisas. Cuenta lo que llevas, no
// lo que has sacado. "aEur" es lo que vale 1 de cada en euros; la que no tenga
// tasa no la sumo, y si falta alguna no aviso, que no sé si te pasas.
const EFECTIVO_DECLARAR = 10000;

function efectivoADeclarar(cuentas, aEur) {
  const llevas = cuentas.filter((c) => c.queda > 0);
  if (!llevas.length || llevas.some((c) => !(aEur?.[c.divisa] > 0))) return null;
  const euros = llevas.reduce((suma, c) => suma + c.queda * aEur[c.divisa], 0);
  return euros >= EFECTIVO_DECLARAR ? { euros, limite: EFECTIVO_DECLARAR } : null;
}

// Contar la cartera: cuántos billetes llevas de cada y, aparte, lo suelto.
function contarCartera(conteo, suelto = 0) {
  const billetes = Object.entries(conteo ?? {})
    .reduce((suma, [billete, n]) => suma + (Number.isInteger(n) && n > 0 ? Number(billete) * n : 0), 0);
  return Math.round((billetes + (Number.isFinite(suelto) && suelto > 0 ? suelto : 0)) * 100) / 100;
}

// Los billetes que asoman debajo del que pulsas. A partir de seis ya no se nota
// si hay uno más. Cada uno torcido a su manera, pero siempre igual: si fuera al
// azar, el montón entero bailaría con cada clic.
const FAJO_MAX = 5;

function fajoCartera(n) {
  const debajo = Math.min(Math.max((Number.isInteger(n) ? n : 0) - 1, 0), FAJO_MAX);
  return Array.from({ length: debajo }, (_, i) => ({
    x: [1.5, -1, 2, -0.5, 1][i],
    y: (i + 1) * 2,
    giro: [2.2, -1.6, 1.2, -2.4, 1.8][i],
  }));
}

// Contra lo que dice el efectivo. Por debajo de la moneda más pequeña de allí
// lo doy por cuadrado: nadie cuenta los yenes sueltos.
function cuadrarCartera(contado, queda, divisa) {
  const margen = MONEDAS[divisa]?.[0] ?? 0.01;
  const diferencia = Math.round((contado - queda) * 100) / 100;
  if (Math.abs(diferencia) < margen) return { tipo: "cuadra", diferencia: 0 };
  return { tipo: diferencia < 0 ? "falta" : "sobra", diferencia: Math.abs(diferencia) };
}

// Lo que falta en la cartera es algo que pagaste y no apuntaste: va como un
// gasto en efectivo, en "otros", sin comisión, que en mano no la hay.
function gastoSinApuntar({ id, cuando, divisa, to, cantidad, tasa }) {
  if (!(cantidad > 0) || !(tasa > 0)) return null;
  return crearGasto({
    id, cuando, from: divisa, to, cantidad, valor: cantidad * tasa,
    concepto: tr("cartera.concepto"), categoria: "otros", pago: "efectivo", comision: 0,
  });
}

// Tus retiradas en el gráfico de la tasa: el día que sacaste, a cuánto te salió
// y lo que te cobró el banco sobre el BCE de ese día. Solo las que llevan lo que
// te costó, y de todos los viajes, archivados también, que el gráfico es del par.
// Las que pasaron de un viaje a otro no: no las sacaste ese día.
function retiradasEnSerie(viajes, from, to, serie) {
  if (!Array.isArray(serie) || serie.length < 2) return [];
  const primero = serie[0].fecha;
  const ultimo = serie.at(-1).fecha;
  return todosLosViajes(viajes)
    .flatMap((v) => leerRetiradas(v.cajero))
    .filter((r) => !r.a && !r.de && r.coste > 0 && ((r.divisa === from && r.en === to) || (r.divisa === to && r.en === from)))
    .map((r) => {
      const dia = isoLocal(new Date(r.cuando));
      if (dia < primero || dia > ultimo) return null;
      // En fin de semana no hay tasa: la del último día que hubo.
      const i = serie.findLastIndex((p) => p.fecha <= dia);
      const bce = serie[i].valor;
      // El gráfico dice cuánto "to" es un "from"; lo tuyo, igual.
      const tuya = r.divisa === from ? r.coste / r.cantidad : r.cantidad / r.coste;
      const alBce = r.divisa === from ? r.cantidad * bce : r.cantidad / bce;
      return { id: r.id, i, dia, cantidad: r.cantidad, divisa: r.divisa, coste: r.coste, en: r.en, tuya, bce, sobre: r.coste / alBce - 1 };
    })
    .filter(Boolean)
    .sort((a, b) => a.i - b.i);
}

// Lo que apuntas tú en un día de la gráfica ("compré los vuelos"). Van por día y
// no por par: lo que pasó ese día pasó, mires la divisa que mires.
const NOTAS_GRAFICO_MAX = 100;

function leerNotasGrafico(guardado) {
  if (!guardado || typeof guardado !== "object" || Array.isArray(guardado)) return {};
  return Object.fromEntries(Object.entries(guardado)
    .filter(([dia, nota]) => esIso(dia) && typeof nota === "string" && limpiarNota(nota))
    .map(([dia, nota]) => [dia, limpiarNota(nota)])
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, NOTAS_GRAFICO_MAX));
}

// Vacía, se quita.
function ponerNotaGrafico(notas, dia, texto) {
  const { [dia]: _, ...resto } = leerNotasGrafico(notas);
  return leerNotasGrafico({ ...resto, [dia]: String(texto ?? "") });
}

// En fin de semana no hay punto: cae en el último que hubo, y si ahí ya había
// otra, van las dos juntas.
function notasEnSerie(notas, serie) {
  if (!Array.isArray(serie) || serie.length < 2) return [];
  const porPunto = new Map();
  for (const [dia, nota] of Object.entries(leerNotasGrafico(notas)).reverse()) {
    if (dia < serie[0].fecha || dia > hoy()) continue;
    const i = serie.findLastIndex((p) => p.fecha <= dia);
    porPunto.set(i, [...(porPunto.get(i) ?? []), nota]);
  }
  return [...porPunto].map(([i, suyas]) => ({ i, nota: suyas.join(" · ") })).sort((a, b) => a.i - b.i);
}

// Tus viajes encima del gráfico: una franja del primer al último día que
// pagaste algo con este par, en cualquiera de los dos sentidos. Lo pagado
// aparte no cuenta, que el vuelo se compra meses antes y estiraría la franja.
// Un viaje de fin de semana no tiene tasa propia: se queda en el viernes.
function viajesEnSerie(viajes, from, to, serie) {
  if (!viajes || !Array.isArray(serie) || serie.length < 2) return [];
  const primero = serie[0].fecha;
  const ultimo = serie.at(-1).fecha;
  return todosLosViajes(viajes).map((v) => {
    const suyos = delDiaADia(v.gastos ?? []).filter((g) => (g.from === from && g.to === to) || (g.from === to && g.to === from));
    if (!suyos.length) return null;
    const dias = suyos.map((g) => isoLocal(new Date(g.cuando))).sort();
    const desde = dias[0];
    const hasta = dias.at(-1);
    if (hasta < primero || desde > ultimo) return null;
    const i2 = serie.findLastIndex((p) => p.fecha <= hasta);
    const i1 = Math.min(Math.max(serie.findIndex((p) => p.fecha >= desde), 0), i2);
    return {
      id: v.id, nombre: v.nombre || tr("viajes.sinNombre"), color: v.color ?? null,
      bandera: banderaDivisa(suyos[0].from), desde, hasta, i1, i2,
    };
  }).filter(Boolean).sort((a, b) => a.i1 - b.i1);
}

// La media de lo que se quedó el banco, pesada por lo que sacaste cada vez.
function resumenRetiradas(lista) {
  if (!lista.length) return null;
  const pagado = lista.reduce((s, r) => s + r.coste, 0);
  const alBce = lista.reduce((s, r) => s + r.coste / (1 + r.sobre), 0);
  return { n: lista.length, sobre: pagado / alBce - 1, en: lista[0].en };
}

// A cuánto se te van los billetes, con lo pagado en efectivo de la última
// semana (o desde que sacaste, si fue después). Con un solo día no me fío: el
// primero siempre es el del taxi del aeropuerto.
const EFECTIVO_VENTANA = 7;

function hastaCuandoEfectivo(retiradas, gastos, divisa, hoyIso = hoy(), hasta = null) {
  const cuenta = efectivoQueda(retiradas, gastos).find((c) => c.divisa === divisa);
  const propias = retiradas.filter((r) => r.divisa === divisa && !r.a);
  if (!cuenta || !(cuenta.queda > 0) || !propias.length) return null;
  const [a, m, d] = hoyIso.split("-").map(Number);
  const semana = isoLocal(new Date(a, m - 1, d - (EFECTIVO_VENTANA - 1)));
  const primera = isoLocal(new Date(Math.min(...propias.map((r) => r.cuando))));
  const desde = primera > semana ? primera : semana;
  const dias = diasHasta(hoyIso, desde);
  if (dias < 2) return null;
  const gastado = gastos
    .filter((g) => g.pago === "efectivo" && miParteDelPago(g) > 0 && g.from === divisa && g.cantidad > 0 && !esFijo(g))
    .filter((g) => { const dia = isoLocal(new Date(g.cuando)); return dia >= desde && dia <= hoyIso; })
    .reduce((suma, g) => suma + g.cantidad * miParteDelPago(g), 0);
  if (!(gastado > 0)) return null;
  const alDia = gastado / dias;
  // Lo que queda dura los días enteros que da, contando hoy.
  const cuantos = Math.floor(cuenta.queda / alDia);
  const fecha = isoLocal(new Date(a, m - 1, d + cuantos));
  return { fecha, dias: cuantos, alDia, divisa, llega: Boolean(hasta && esIso(hasta) && fecha >= hasta) };
}

// Corto va al lado de "Quedan", donde no cabe más: "jue", "12 dic", "hoy".
function textoHastaCuando(r, hoyIso = hoy(), corto = false) {
  if (r.llega) return tr(corto ? "cajero.teLlegaCorto" : "cajero.teLlega");
  if (r.dias === 0) return tr(corto ? "dia.hoy" : "cajero.hastaHoy").toLocaleLowerCase();
  if (r.dias === 1) return corto ? tr("cajero.mananaCorto") : tr("cajero.hastaManana");
  const [a, m, d] = r.fecha.split("-").map(Number);
  const dia = new Date(a, m - 1, d);
  // Dentro de la semana basta el día; más allá, la fecha.
  const cual = r.dias < 7 ? fechas({ weekday: corto ? "short" : "long" }).format(dia).replace(".", "") : fechaCorta(r.fecha, Number(hoyIso.slice(0, 4)));
  return corto ? cual : tr("cajero.hasta", { dia: cual });
}

// Por debajo de una quinta parte toca ir pensando en el cajero.
const EFECTIVO_POCO = 0.2;

const tonoEfectivo = (cuenta) => (cuenta.queda < 0 ? "falta" : cuenta.fraccion < EFECTIVO_POCO ? "poco" : "bien");

// A la cifra redonda de arriba que saca un cajero: 11.234 yenes son 12.000.
// Menos de diez no da ninguno.
function redondoDeCajero(n) {
  const paso = Math.max(10, 10 ** (Math.floor(Math.log10(n)) - 1));
  return Math.ceil(n / paso - 1e-9) * paso;
}

// Cuánto sacar para lo que queda de viaje, a lo que te toca al día. Cuenta solo
// la parte que sueles pagar en efectivo; sin gastos aún, todo, que es lo seguro.
// La tasa es de la divisa del cajero a la del presupuesto.
function cuantoSacar(presupuesto, gastos, retiradas, divisa, tasa, hoyIso = hoy(), empresa = []) {
  const estado = estadoPresupuesto(presupuesto, gastos, hoyIso);
  if (!estado?.porDia || !(tasa > 0) || divisa === presupuesto.to) return null;
  const contados = gastos.filter((g) => g.to === presupuesto.to);
  const enEfectivo = contados.filter((g) => g.pago === "efectivo").reduce((suma, g) => suma + g.valor, 0);
  const parte = contados.length ? enEfectivo / estado.gastado : 1;
  if (!(parte > 0)) return null;
  const hace = (estado.porDia * estado.dias * parte) / tasa;
  const cuenta = efectivoQueda(retiradas, [...gastos, ...empresa]).find((c) => c.divisa === divisa);
  const tienes = Math.max(cuenta?.queda ?? 0, 0);
  const falta = hace - tienes;
  return { sacar: falta > 0 ? redondoDeCajero(falta) : 0, divisa, dias: estado.dias, parte, tienes };
}

// Cambiar en varias veces antes de salir: lo que quieres llevar, en la divisa
// de allí. Así no te lo juegas todo a la tasa de un solo día.
function leerPlanCambio(guardado) {
  if (!guardado || !(Number.isFinite(guardado.objetivo) && guardado.objetivo > 0) || !isValidCode(guardado.divisa)) return null;
  return { objetivo: Math.round(guardado.objetivo * 100) / 100, divisa: guardado.divisa };
}

// Una vez a la semana, y como mucho cuatro: más veces ya no reparte mejor, solo
// te hace ir más a la casa de cambio.
const CAMBIO_TANDAS_MAX = 4;
const CAMBIO_CADA = 7;

// Lo que llevas cambiado sale del efectivo, que es donde lo apuntas: lo que
// sacas antes de salir. La tasa es de la divisa de allí a la tuya (en).
function planDeCambio(guardado, retiradas, presupuesto, tasa, en, hoyIso = hoy()) {
  const c = leerPlanCambio(guardado);
  if (!c || !presupuesto?.desde || hoyIso >= presupuesto.desde || c.divisa === en) return null;
  const tuyas = leerRetiradas(retiradas).filter((r) => r.divisa === c.divisa && !r.a);
  const cambiado = Math.round(tuyas.reduce((suma, r) => suma + r.cantidad, 0) * 100) / 100;
  const conCoste = tuyas.filter((r) => r.en === en && r.coste > 0);
  const pagado = conCoste.reduce((suma, r) => suma + r.coste, 0);
  // Las dos como "1 EUR = 161,3 JPY", que es como lo pone la casa de cambio.
  const media = pagado > 0 ? conCoste.reduce((suma, r) => suma + r.cantidad, 0) / pagado : null;
  const deHoy = tasa > 0 ? 1 / tasa : null;
  const falta = Math.max(Math.round((c.objetivo - cambiado) * 100) / 100, 0);
  // Si ya cambiaste esta semana, la siguiente toca a los siete días de esa; si
  // eso cae ya en el viaje, hoy.
  const ultima = tuyas.length ? Math.max(...tuyas.map((r) => r.cuando)) : null;
  let cuando = hoyIso;
  if (ultima !== null) {
    const u = new Date(ultima);
    const siguiente = isoLocal(new Date(u.getFullYear(), u.getMonth(), u.getDate() + CAMBIO_CADA));
    if (siguiente > hoyIso && siguiente < presupuesto.desde) cuando = siguiente;
  }
  const quedan = diasHasta(presupuesto.desde, cuando) - 1;
  const tandas = Math.min(Math.max(Math.ceil(quedan / CAMBIO_CADA), 1), CAMBIO_TANDAS_MAX);
  const proximo = falta > 0 ? Math.min(redondoDeCajero(falta / tandas), redondoDeCajero(falta)) : 0;
  return {
    ...c,
    cambiado,
    falta,
    fraccion: Math.min(cambiado / c.objetivo, 1),
    media,
    deHoy,
    // En positivo, te dieron más por cada uno de los tuyos que hoy.
    mejor: media && deHoy ? media / deHoy - 1 : null,
    proximo,
    cuando,
    esHoy: cuando === hoyIso,
    tandas,
    faltaEn: tasa > 0 ? Math.round(falta * tasa * 100) / 100 : null,
  };
}

function textoPlanCambio(plan, en) {
  const cifra = (n) => numeros({ maximumFractionDigits: n >= 100 ? 0 : 2 }).format(n);
  const tasaTexto = (n) => numeros({ maximumFractionDigits: n >= 100 ? 1 : 4 }).format(n);
  const linea = tr("antes.linea", { cambiado: cifra(plan.cambiado), objetivo: cifra(plan.objetivo), divisa: plan.divisa });
  let media = "";
  if (plan.media) {
    media = tr("antes.media", { en, media: tasaTexto(plan.media), divisa: plan.divisa });
    if (plan.deHoy) {
      const pct = tr("pct", { n: numeros({ maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(plan.mejor * 100) });
      media += ` · ${tr("antes.hoy", { hoy: tasaTexto(plan.deHoy), pct })}`;
    }
  }
  let proximo;
  if (plan.falta === 0) proximo = tr("antes.todo");
  else {
    const datos = { importe: `${cifra(plan.proximo)} ${plan.divisa}`, fecha: fechaCorta(plan.cuando), n: plan.tandas };
    const vale = plan.faltaEn !== null && plan.falta > 0 ? ` (≈ ${cifra(plan.proximo * (plan.faltaEn / plan.falta))} ${en})` : "";
    proximo = `${tr(plan.esHoy ? "antes.hoyToca" : "antes.proximo", datos)}${vale}`;
    if (plan.tandas > 1) proximo += ` · ${tr("antes.tandas", datos)}`;
  }
  return { linea, media, proximo };
}

// El último día y a la vuelta, lo que queda en la cartera ya no es para el
// viaje: te digo cuánto vale en tu divisa, para gastarlo o cambiarlo. Sin fecha
// de vuelta no sé cuándo acaba, y no digo nada.
function loQueSobra(presupuesto, gastos, retiradas, tasa, hoyIso = hoy(), empresa = []) {
  if (!presupuesto?.hasta || hoyIso < presupuesto.hasta) return null;
  const [cuenta] = efectivoQueda(retiradas, [...gastos, ...empresa]);
  if (!cuenta || cuenta.queda <= 0) return null;
  const valor = cuenta.divisa === presupuesto.to ? cuenta.queda
    : Number.isFinite(tasa) && tasa > 0 ? cuenta.queda * tasa
    : null;
  return {
    queda: cuenta.queda, divisa: cuenta.divisa, valor, to: presupuesto.to,
    cuando: hoyIso === presupuesto.hasta ? "ultimo" : "acabado",
  };
}

// En qué gastar lo que sobra, con lo que sueles pagar allí: uno de cada cosa por
// vuelta, para que salga variado y no "Café ×12". Más de 20 vueltas ya no ayuda.
const GASTARLO_VUELTAS = 20;

function enQueGastarlo(queda, precios) {
  if (!(queda > 0)) return null;
  const cosas = (precios ?? []).filter((p) => p.precio > 0 && p.precio <= queda).map((p) => ({ ...p, n: 0 }));
  let resto = queda;
  for (let vuelta = 0, puso = true; puso && vuelta < GASTARLO_VUELTAS; vuelta++) {
    puso = false;
    for (const c of cosas) {
      if (c.precio > resto) continue;
      c.n++;
      resto -= c.precio;
      puso = true;
    }
  }
  const lista = cosas.filter((c) => c.n > 0).map(({ concepto, categoria, precio, n }) => ({ concepto, categoria, precio, n }));
  return lista.length ? { lista, resto: Math.round(resto * 100) / 100 } : null;
}

function textoGastarlo({ lista }) {
  const cosas = lista.map((c) => (c.n > 1 ? `${c.concepto} ×${c.n}` : c.concepto));
  return tr("cajero.gastarlo", { cosas: new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(cosas) });
}

// Los billetes que te sobraron en otro viaje, para el que tienes abierto. Del
// más reciente si hay varios, que son los que aún llevas en el cajón.
function efectivoParaTraer(viajes, divisa, to) {
  const activo = viajeActivo(viajes);
  if (!activo || !isValidCode(divisa)) return null;
  let mejor = null;
  for (const v of todosLosViajes(viajes)) {
    // Lo que te llevaste de aquí no se ofrece de vuelta: para eso se quita.
    if (v.id === activo.id || v.cajero.some((r) => r.de === activo.id && r.divisa === divisa)) continue;
    const cuenta = efectivoQueda(v.cajero ?? [], [...v.gastos, ...(v.empresa ?? [])]).find((c) => c.divisa === divisa);
    // Un céntimo de yen no es nada que llevarse.
    if (!(cuenta?.queda >= 0.5)) continue;
    const ultima = Math.max(...v.cajero.filter((r) => r.divisa === divisa).map((r) => r.cuando));
    if (mejor && mejor.ultima >= ultima) continue;
    const queda = Math.round(cuenta.queda * 100) / 100;
    const cambio = to && to !== divisa ? cambioDelCajero(v.cajero, divisa, to) : null;
    mejor = { ultima, desde: { id: v.id, nombre: v.nombre }, divisa, queda, ...(cambio ? { coste: queda * cambio.tasa, en: to } : {}) };
  }
  if (!mejor) return null;
  const { ultima: _, ...traer } = mejor;
  return traer;
}

// El cajón: los billetes que te han sobrado de todos los viajes, por divisa y
// con lo que valen hoy. El viaje que estás haciendo no, que eso aún es la cartera.
function cajonDeDivisas(viajes, tasas, to, hoyIso = hoy()) {
  const activo = viajes.activo;
  const porDivisa = new Map();
  for (const v of todosLosViajes(viajes)) {
    const hasta = v.presupuesto?.hasta;
    const archivado = (viajes.archivados ?? []).includes(v);
    if (!archivado && (hasta ? hoyIso <= hasta : v.id === activo)) continue;
    for (const c of efectivoQueda(v.cajero ?? [], [...v.gastos, ...(v.empresa ?? [])])) {
      if (c.divisa === to || !(c.queda >= 0.5)) continue;
      const fila = porDivisa.get(c.divisa) ?? { divisa: c.divisa, queda: 0, viajes: [] };
      fila.queda += c.queda;
      fila.viajes.push({ id: v.id, nombre: v.nombre, color: v.color });
      porDivisa.set(c.divisa, fila);
    }
  }
  const filas = [...porDivisa.values()].map((f) => {
    const tasa = tasas?.[f.divisa];
    const queda = Math.round(f.queda * 100) / 100;
    return { ...f, queda, valor: tasa > 0 ? Math.round(queda * tasa * 100) / 100 : null };
  });
  if (!filas.length) return null;
  // Las que no sé lo que valen, al final: sin tasa no puedo ordenarlas.
  filas.sort((a, b) => (b.valor ?? -1) - (a.valor ?? -1));
  const conValor = filas.filter((f) => f.valor !== null);
  const total = Math.round(conValor.reduce((suma, f) => suma + f.valor, 0) * 100) / 100;
  const mayor = Math.max(...conValor.map((f) => f.valor), 0);
  for (const f of filas) f.peso = mayor > 0 && f.valor !== null ? f.valor / mayor : 0;
  return { filas, total, to, sinValor: filas.length - conValor.length };
}

// Lo que os debéis entre todos los viajes, persona a persona. Se juntan por el
// nombre, que es lo único que una persona tiene igual en dos viajes: a "Persona 3"
// no sé reconocerla, así que esa se queda en su viaje. Si en uno te debe Ana y en
// otro le debes tú, se compensa, que es lo que haríais en la mesa.
function deudasDeTodos(viajes) {
  const porPersona = new Map();
  for (const v of todosLosViajes(viajes)) {
    const cuentas = cuentasViaje(v.gastos, v.personas, v.saldados, v.bote, v.estancias, v.parejas);
    for (const pago of cuentas?.pagos ?? []) {
      if (pago.de === BOTE || pago.a === BOTE || (pago.de !== 0 && pago.a !== 0)) continue;
      const teDebe = pago.a === 0;
      // Si tú vas en pareja con alguien, eso ya no es solo tuyo: lo dejo en su viaje.
      if ((teDebe ? pago.aJuntos : pago.deJuntos)) continue;
      const juntos = teDebe ? pago.deJuntos : pago.aJuntos;
      const quien = teDebe ? pago.de : pago.a;
      const nombre = juntos ? nombresJuntos(v.gente, juntos) : v.gente?.[quien];
      if (!nombre) continue;
      const clave = `${normalizar(nombre)}|${cuentas.to}`;
      const fila = porPersona.get(clave) ?? { nombre, to: cuentas.to, centimos: 0, viajes: [] };
      const centimos = Math.round(pago.importe * 100) * (teDebe ? 1 : -1);
      fila.centimos += centimos;
      fila.viajes.push({ id: v.id, nombre: v.nombre, color: v.color, importe: centimos / 100, pago });
      porPersona.set(clave, fila);
    }
  }
  const personas = [...porPersona.values()]
    .filter((f) => f.centimos !== 0)
    .map(({ centimos, ...f }) => ({ ...f, neto: centimos / 100 }))
    .sort((a, b) => Math.abs(b.neto) - Math.abs(a.neto));
  // Si todo es del viaje abierto, eso ya lo ves en sus cuentas.
  if (!personas.some((p) => p.viajes.some((d) => d.id !== viajes.activo))) return null;
  const divisas = new Set(personas.map((p) => p.to));
  const suma = (que) => personas.filter(que).reduce((s, p) => s + Math.round(Math.abs(p.neto) * 100), 0) / 100;
  return {
    personas,
    // Con varias divisas no hay un total que sumar.
    to: divisas.size === 1 ? personas[0].to : null,
    teDeben: suma((p) => p.neto > 0),
    debes: suma((p) => p.neto < 0),
  };
}

// El mensaje para cobrarle todo de una vez, viaje por viaje para que lo pueda repasar.
function mensajeDeudasTodas(persona, comoPagar = "") {
  if (!(persona?.neto > 0)) return "";
  const nf = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dinero = (v) => `${nf.format(Math.abs(v))} ${persona.to}`;
  const lineas = [`*💸 ${tr("deudas.mensaje", { nombre: persona.nombre })}*`];
  for (const d of persona.viajes) {
    const nombre = d.nombre || tr("gastos");
    lineas.push(`🧳 ${d.importe > 0 ? tr("deudas.linea", { viaje: nombre, valor: dinero(d.importe) }) : tr("deudas.lineaYo", { viaje: nombre, valor: dinero(d.importe) })}`);
  }
  lineas.push(`*${tr("cobro.meDebes", { valor: dinero(persona.neto) })}*`);
  const como = lineaDePago(comoPagar, persona.neto, persona.to);
  if (como) lineas.push(`👉 ${como}`);
  return lineas.join("\n");
}

// Pagado todo: cada viaje apunta lo suyo, así que en cada uno se puede quitar
// con su ✕ como cualquier otro pago.
function saldarDeudasTodas(viajes, persona, { id, cuando = Date.now() }) {
  const deViaje = new Map(persona.viajes.map((d) => [d.id, d]));
  const cambio = (v) => {
    const d = deViaje.get(v.id);
    if (!d) return v;
    return { ...v, saldados: saldarPago(v.saldados, d.pago, persona.to, { id: `${id}-${[...deViaje.keys()].indexOf(v.id)}`, cuando }) };
  };
  return { ...viajes, lista: viajes.lista.map(cambio), ...(viajes.archivados ? { archivados: viajes.archivados.map(cambio) } : {}) };
}

const cambiarCajeroDe = (viajes, id, cambiar) => {
  const cambio = (v) => (v.id === id ? { ...v, cajero: cambiar(v.cajero) } : v);
  return { ...viajes, lista: viajes.lista.map(cambio), ...(viajes.archivados ? { archivados: viajes.archivados.map(cambio) } : {}) };
};

// Los billetes cambian de viaje con lo que te costaron, así lo que pagues con
// ellos sigue yendo al cambio del cajero y no al de hoy.
function traerEfectivo(viajes, divisa, to, id, cuando = Date.now()) {
  const traer = efectivoParaTraer(viajes, divisa, to);
  const activo = viajeActivo(viajes);
  const origen = traer && todosLosViajes(viajes).find((v) => v.id === traer.desde.id);
  // Con el cajero lleno se caería la retirada más vieja y las cuentas ya no saldrían.
  if (!traer || origen.cajero.length >= RETIRADAS_MAX || activo.cajero.length >= RETIRADAS_MAX) return viajes;
  const entra = { ...crearRetirada({ id, cantidad: traer.queda, divisa, cuando, coste: traer.coste, en: traer.en }), de: origen.id };
  const sale = { id, cantidad: entra.cantidad, divisa, cuando, a: activo.id };
  const conSalida = cambiarCajeroDe(viajes, origen.id, (lista) => apuntarRetirada(lista, sale));
  return cambiarCajeroDe(conSalida, activo.id, (lista) => apuntarRetirada(lista, entra));
}

// Quitar uno de los dos lados quita el otro: si no, los billetes estarían en
// los dos viajes o en ninguno.
function quitarRetiradaDeViajes(viajes, id) {
  let enlazada = false;
  for (const v of todosLosViajes(viajes)) {
    if (v.cajero.some((r) => r.id === id && (r.de || r.a))) enlazada = true;
  }
  if (!enlazada) return cambiarCajeroDe(viajes, viajes.activo, (lista) => quitarRetirada(lista, id));
  return todosLosViajes(viajes).reduce((acc, v) => cambiarCajeroDe(acc, v.id, (lista) => quitarRetirada(lista, id)), viajes);
}

// El QR, hecho a mano para no meter una librería. Solo lo que hace falta aquí:
// modo byte (UTF-8, que el resumen lleva tildes y emojis) y corrección M, que
// aguanta un 15 % de manchas o reflejos en la pantalla. Sigue la norma ISO 18004.
const QR_EC_POR_BLOQUE = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
const QR_BLOQUES = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];

// Los módulos que quedan para datos después de los dibujos fijos.
function modulosDeDatosQR(version) {
  let n = (16 * version + 128) * version + 64;
  if (version >= 2) {
    const alineados = Math.floor(version / 7) + 2;
    n -= (25 * alineados - 10) * alineados - 55;
    if (version >= 7) n -= 36;
  }
  return n;
}

const bytesDeDatosQR = (version) => Math.floor(modulosDeDatosQR(version) / 8) - QR_EC_POR_BLOQUE[version] * QR_BLOQUES[version];

// Multiplicar en GF(256) con el polinomio del QR, 0x11D.
function porGF(a, b) {
  let r = 0;
  for (let i = 7; i >= 0; i -= 1) {
    r = (r << 1) ^ ((r >>> 7) * 0x11d);
    r ^= ((b >>> i) & 1) * a;
  }
  return r;
}

function divisorReedSolomon(grado) {
  const r = new Array(grado).fill(0);
  r[grado - 1] = 1;
  let raiz = 1;
  for (let i = 0; i < grado; i += 1) {
    for (let j = 0; j < grado; j += 1) {
      r[j] = porGF(r[j], raiz);
      if (j + 1 < grado) r[j] ^= r[j + 1];
    }
    raiz = porGF(raiz, 0x02);
  }
  return r;
}

// Los bytes de corrección de un bloque: el resto de dividir por el polinomio.
function restoReedSolomon(datos, grado) {
  const divisor = divisorReedSolomon(grado);
  const r = new Array(grado).fill(0);
  for (const b of datos) {
    const factor = b ^ r.shift();
    r.push(0);
    divisor.forEach((d, i) => { r[i] ^= porGF(d, factor); });
  }
  return r;
}

// 15 bits: el nivel (M es 00) y la máscara, con su propia corrección.
function formatoQR(mascara) {
  const datos = mascara;
  let resto = datos;
  for (let i = 0; i < 10; i += 1) resto = (resto << 1) ^ ((resto >>> 9) * 0x537);
  return ((datos << 10) | resto) ^ 0x5412;
}

function versionQR(version) {
  let resto = version;
  for (let i = 0; i < 12; i += 1) resto = (resto << 1) ^ ((resto >>> 11) * 0x1f25);
  return (version << 12) | resto;
}

function posicionesAlineadoQR(version, lado) {
  if (version === 1) return [];
  const n = Math.floor(version / 7) + 2;
  const paso = Math.floor((version * 8 + n * 3 + 5) / (n * 4 - 4)) * 2;
  const r = [6];
  for (let pos = lado - 7; r.length < n; pos -= paso) r.splice(1, 0, pos);
  return r;
}

const MASCARAS_QR = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

// Los bytes con su cabecera, partidos en bloques y entrelazados como manda la norma.
function codewordsQR(bytes, version) {
  const bits = [];
  const poner = (valor, n) => { for (let i = n - 1; i >= 0; i -= 1) bits.push((valor >>> i) & 1); };
  poner(0b0100, 4);
  poner(bytes.length, version <= 9 ? 8 : 16);
  for (const b of bytes) poner(b, 8);
  const capacidad = bytesDeDatosQR(version) * 8;
  poner(0, Math.min(4, capacidad - bits.length));
  poner(0, (8 - (bits.length % 8)) % 8);
  for (let relleno = 0xec; bits.length < capacidad; relleno ^= 0xec ^ 0x11) poner(relleno, 8);
  const datos = [];
  for (let i = 0; i < bits.length; i += 8) datos.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));

  const bloques = QR_BLOQUES[version];
  const ec = QR_EC_POR_BLOQUE[version];
  const total = Math.floor(modulosDeDatosQR(version) / 8);
  const cortos = bloques - (total % bloques);
  const largoCorto = Math.floor(total / bloques);
  const partes = [];
  for (let i = 0, k = 0; i < bloques; i += 1) {
    const n = largoCorto - ec + (i < cortos ? 0 : 1);
    const trozo = datos.slice(k, k + n);
    k += n;
    // Los cortos llevan un hueco para que todos midan igual al entrelazar.
    partes.push([...trozo, ...(i < cortos ? [null] : []), ...restoReedSolomon(trozo, ec)]);
  }
  const salida = [];
  for (let i = 0; i < partes[0].length; i += 1) {
    for (const parte of partes) if (parte[i] !== null) salida.push(parte[i]);
  }
  return salida;
}

// Cuánto se parece a lo que confunde a un lector: rachas, cuadrados, falsos
// localizadores y demasiado de un color. Gana la máscara con menos.
function penalizacionQR(m) {
  const lado = m.length;
  let p = 0;
  const lineas = [...m, ...m.map((_, x) => m.map((fila) => fila[x]))];
  for (const linea of lineas) {
    let racha = 1;
    for (let i = 1; i <= lado; i += 1) {
      if (i < lado && linea[i] === linea[i - 1]) racha += 1;
      else {
        if (racha >= 5) p += racha - 2;
        racha = 1;
      }
    }
    const t = linea.map(Number).join("");
    for (const patron of ["10111010000", "00001011101"]) {
      for (let i = t.indexOf(patron); i !== -1; i = t.indexOf(patron, i + 1)) p += 40;
    }
  }
  for (let y = 0; y < lado - 1; y += 1) {
    for (let x = 0; x < lado - 1; x += 1) {
      const c = m[y][x];
      if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
    }
  }
  const oscuros = m.flat().filter(Boolean).length;
  p += Math.floor(Math.abs(oscuros * 20 - lado * lado * 10) / (lado * lado)) * 10;
  return p;
}

// El texto en módulos: filas de true (negro) y false. Si no cabe ni en el más
// grande, null.
function codigoQR(texto) {
  const bytes = [...new TextEncoder().encode(String(texto ?? ""))];
  let version = 1;
  while (version <= 40 && 4 + (version <= 9 ? 8 : 16) + bytes.length * 8 > bytesDeDatosQR(version) * 8) version += 1;
  if (version > 40) return null;

  const lado = version * 4 + 17;
  const m = Array.from({ length: lado }, () => new Array(lado).fill(false));
  const fijo = Array.from({ length: lado }, () => new Array(lado).fill(false));
  const fija = (x, y, negro) => { m[y][x] = negro; fijo[y][x] = true; };

  for (let i = 0; i < lado; i += 1) {
    fija(6, i, i % 2 === 0);
    fija(i, 6, i % 2 === 0);
  }
  for (const [cx, cy] of [[3, 3], [lado - 4, 3], [3, lado - 4]]) {
    for (let dy = -4; dy <= 4; dy += 1) {
      for (let dx = -4; dx <= 4; dx += 1) {
        const x = cx + dx;
        const y = cy + dy;
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < lado && y >= 0 && y < lado) fija(x, y, d !== 2 && d !== 4);
      }
    }
  }
  const alineado = posicionesAlineadoQR(version, lado);
  const ultimo = alineado.length - 1;
  alineado.forEach((ax, i) => alineado.forEach((ay, j) => {
    // Los de las esquinas caerían encima de los localizadores.
    if ((i === 0 && j === 0) || (i === 0 && j === ultimo) || (i === ultimo && j === 0)) return;
    for (let dy = -2; dy <= 2; dy += 1) {
      for (let dx = -2; dx <= 2; dx += 1) fija(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }));
  const ponerFormato = (mascara) => {
    const bits = formatoQR(mascara);
    const bit = (i) => ((bits >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i += 1) fija(8, i, bit(i));
    fija(8, 7, bit(6));
    fija(8, 8, bit(7));
    fija(7, 8, bit(8));
    for (let i = 9; i < 15; i += 1) fija(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i += 1) fija(lado - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i += 1) fija(8, lado - 15 + i, bit(i));
    fija(8, lado - 8, true);
  };
  ponerFormato(0);
  if (version >= 7) {
    const bits = versionQR(version);
    for (let i = 0; i < 18; i += 1) {
      const negro = ((bits >>> i) & 1) === 1;
      const a = lado - 11 + (i % 3);
      const b = Math.floor(i / 3);
      fija(a, b, negro);
      fija(b, a, negro);
    }
  }

  // En zigzag de dos columnas, de abajo arriba y vuelta, saltándose la del tiempo.
  const datos = codewordsQR(bytes, version);
  let i = 0;
  for (let derecha = lado - 1; derecha >= 1; derecha -= 2) {
    if (derecha === 6) derecha = 5;
    for (let vert = 0; vert < lado; vert += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = derecha - j;
        const subiendo = ((derecha + 1) & 2) === 0;
        const y = subiendo ? lado - 1 - vert : vert;
        if (!fijo[y][x] && i < datos.length * 8) {
          m[y][x] = ((datos[i >>> 3] >>> (7 - (i & 7))) & 1) === 1;
          i += 1;
        }
      }
    }
  }

  let mejor = null;
  for (let mascara = 0; mascara < 8; mascara += 1) {
    const prueba = m.map((fila, y) => fila.map((v, x) => (fijo[y][x] ? v : v !== MASCARAS_QR[mascara](x, y))));
    const bits = formatoQR(mascara);
    const bit = (k) => ((bits >>> k) & 1) === 1;
    for (let k = 0; k <= 5; k += 1) prueba[k][8] = bit(k);
    prueba[7][8] = bit(6);
    prueba[8][8] = bit(7);
    prueba[8][7] = bit(8);
    for (let k = 9; k < 15; k += 1) prueba[8][14 - k] = bit(k);
    for (let k = 0; k < 8; k += 1) prueba[8][lado - 1 - k] = bit(k);
    for (let k = 8; k < 15; k += 1) prueba[lado - 15 + k][8] = bit(k);
    const puntos = penalizacionQR(prueba);
    if (!mejor || puntos < mejor.puntos) mejor = { puntos, modulos: prueba, mascara };
  }
  return { version, lado, mascara: mejor.mascara, modulos: mejor.modulos };
}

// Pasada la 25 los módulos salen de 2 px en el popup y la cámara ya duda. Antes
// de rendirme quito los días, que es lo que crece con el viaje.
const QR_VERSION_MAX = 25;

function resumenParaQR(viaje, hoyIso = hoy()) {
  for (const sinDias of [false, true]) {
    const texto = resumenParaCompartir(viaje, hoyIso, { sinDias });
    const qr = codigoQR(texto);
    if (qr && qr.version <= QR_VERSION_MAX) return { texto, qr, sinDias };
  }
  return null;
}

// En SVG, un trazo por racha de negros de cada fila: con un rect por módulo el
// de la versión 20 serían miles de nodos. Con su margen blanco de cuatro.
function svgQR(qr) {
  const margen = 4;
  const total = qr.lado + margen * 2;
  let d = "";
  qr.modulos.forEach((fila, y) => {
    for (let x = 0; x < qr.lado; x += 1) {
      if (!fila[x]) continue;
      let fin = x;
      while (fin + 1 < qr.lado && fila[fin + 1]) fin += 1;
      d += `M${x + margen} ${y + margen}h${fin - x + 1}v1h${-(fin - x + 1)}z`;
      x = fin;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

// Por gasto y no por día: dice si vas de muchos cafés o de pocas cenas.
function mediaPorGasto(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  const suyos = gastos.filter((g) => g.to === principal?.to);
  if (suyos.length < 2) return null;
  return { media: principal.total / suyos.length, to: principal.to };
}

function mediaPorDia(todos) {
  const gastos = delDiaADia(todos);
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const dias = gastosPorDia(gastos);
  const total = diasHasta(dias[0].dia, dias[dias.length - 1].dia);
  if (total < 2) return null;
  return { media: principal.total / total, to: principal.to, dias: total };
}

// ¿Más caro que quedarte en casa? Lo de casa es al mes y sin el alquiler ni las
// facturas, que esos los pagas igual estés donde estés. Se compara con la media
// del viaje, que ya va sin lo pagado aparte (el vuelo, el hotel de antes).
const DIAS_POR_MES = 365.25 / 12;
// Por debajo de un 5 % es como en casa: un café arriba o abajo.
const COMO_EN_CASA = 0.05;

function comparaConCasa(media, casa) {
  if (!media || !casa || casa.divisa !== media.to || !(casa.precio > 0)) return null;
  const diaCasa = casa.precio / DIAS_POR_MES;
  const diferencia = media.media - diaCasa;
  const pct = diferencia / diaCasa;
  const tono = Math.abs(pct) < COMO_EN_CASA ? "igual" : diferencia > 0 ? "mas" : "menos";
  return { diaCasa, diferencia, pct, tono, to: media.to };
}

function textoCasa(r) {
  if (!r) return "";
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (r.tono === "igual") return tr("casa.igual");
  return tr(r.tono === "mas" ? "casa.mas" : "casa.menos", { diferencia: dinero.format(Math.abs(r.diferencia)) });
}

// Un viaje con dos cafés apuntados no dice lo que gastas al día.
const GASTOS_PARA_SUGERIR = 5;

// A dos cifras: 553 son 550 y 12.340 son 12.000, que es un presupuesto, no un tique.
function redondoPresupuesto(n) {
  const paso = Math.max(10 ** (Math.floor(Math.log10(n)) - 1), 1);
  return Math.round(n / paso) * paso;
}

// A cuánto te salió de media la divisa de allí en ese viaje, con lo que apuntaste.
function tasaDelViaje(gastos, from, to) {
  let cantidad = 0;
  let valor = 0;
  for (const g of delDiaADia(gastos)) {
    if (g.from !== from || g.to !== to || !(g.cantidad > 0) || !(g.valor > 0)) continue;
    cantidad += g.cantidad;
    valor += g.valor;
  }
  return cantidad > 0 ? valor / cantidad : null;
}

// Con la mediana, para que un viaje de lujo no te infle todos los demás. Si sé
// adónde vas, cada viaje cuenta según lo caro que era su sitio: 60 al día en
// Tailandia no son 60 al día en Suiza. Sin eso, como antes, tal cual.
function presupuestoSugerido(viajes, to, dias, { destino = null, tasa = null, idiomas = [] } = {}) {
  if (!(dias > 0)) return null;
  const otros = todosLosViajes(viajes)
    .filter((v) => v.id !== viajes.activo && delDiaADia(v.gastos).length >= GASTOS_PARA_SUGERIR)
    .map((v) => ({ viaje: v, media: mediaPorDia(v.gastos) }))
    .filter(({ media }) => media?.to === to);
  if (!otros.length) return null;

  const alli = destino && destino !== to ? nivelFrente(destino, to, tasa, idiomas) : null;
  const ajustados = !alli ? [] : otros.map(({ viaje, media }) => {
    const suyo = destinoDelViaje(viaje, { aqui: to });
    // Sin divisa de fuera fue un viaje por casa: lo de cada día cuesta lo mismo.
    const nivel = suyo ? nivelFrente(suyo, to, tasaDelViaje(viaje.gastos, suyo, to), idiomas)?.nivel : 1;
    return nivel > 0 ? media.media / nivel : null;
  }).filter((n) => n !== null);

  if (ajustados.length) {
    const porDia = mediana(ajustados) * alli.nivel;
    const importe = redondoPresupuesto(porDia * dias);
    return importe > 0 ? { porDia, dias, importe, to, viajes: ajustados.length, alli: alli.region, destino } : null;
  }
  const porDia = mediana(otros.map(({ media }) => media.media));
  const importe = redondoPresupuesto(porDia * dias);
  return importe > 0 ? { porDia, dias, importe, to, viajes: otros.length } : null;
}

// Cómo sueles repartir el dinero entre las categorías, mirando tus otros
// viajes en esa divisa: la parte de cada una, con la mediana como el
// presupuesto. En partes y no en euros, que así sirve igual para un finde que
// para un mes, y lo caro del sitio ya va en el importe que pongas.
const PARTE_MINIMA = 0.03;

function repartoHabitual(viajes, to) {
  const otros = todosLosViajes(viajes)
    .filter((v) => v.id !== viajes.activo)
    .map((v) => delDiaADia(v.gastos ?? []).filter((g) => g.to === to && g.valor > 0))
    .filter((gastos) => gastos.length >= GASTOS_PARA_SUGERIR);
  if (!otros.length) return null;
  const partesDe = otros.map((gastos) => {
    const total = gastos.reduce((s, g) => s + g.valor, 0);
    const suyas = {};
    for (const g of gastos) suyas[g.categoria] = (suyas[g.categoria] ?? 0) + g.valor / total;
    return suyas;
  });
  const categorias = [...new Set(partesDe.flatMap((p) => Object.keys(p)))];
  const medianas = Object.fromEntries(categorias
    .map((c) => [c, mediana(partesDe.map((p) => p[c] ?? 0))])
    .filter(([, parte]) => parte >= PARTE_MINIMA));
  const suma = Object.values(medianas).reduce((s, n) => s + n, 0);
  if (!(suma > 0)) return null;
  // Que sumen uno: con la mediana de cada una por separado se quedan cortas.
  const partes = Object.fromEntries(Object.entries(medianas).map(([c, n]) => [c, n / suma]));
  return { partes, viajes: otros.length };
}

// Los topes de cada una para ese presupuesto, redondos como el presupuesto.
function topesSugeridos(reparto, importe) {
  if (!reparto || !(importe > 0)) return {};
  return Object.fromEntries(Object.entries(reparto.partes)
    .map(([c, parte]) => [c, redondoPresupuesto(importe * parte)])
    .filter(([, n]) => n > 0));
}

// Lo que te paga el trabajo. En su propia lista, como los pendientes: así no
// cuenta en nada de lo tuyo sin tener que filtrarlo en cada cuenta.
const puedeSerDeEmpresa = (g) => !g.pagador && !g.pusieron;
const delMasNuevo = (a, b) => b.cuando - a.cuando;

function pasarAEmpresa(gastos, empresa, id) {
  const gasto = gastos.find((g) => g.id === id);
  const lista = empresa ?? [];
  if (!gasto || !puedeSerDeEmpresa(gasto) || lista.length >= GASTOS_MAX) return null;
  return { gastos: gastos.filter((g) => g.id !== id), empresa: [...lista, gasto].sort(delMasNuevo) };
}

function sacarDeEmpresa(gastos, empresa, id) {
  const lista = empresa ?? [];
  const gasto = lista.find((g) => g.id === id);
  if (!gasto || gastos.length >= GASTOS_MAX) return null;
  // Si vuelve a ser tuyo, ya no es algo que te hayan devuelto.
  const { reembolsado: _, ...tuyo } = gasto;
  return { gastos: [...gastos, tuyo].sort(delMasNuevo), empresa: lista.filter((g) => g.id !== id) };
}

// Cuándo te lo pagó la empresa. Con cuando null, se desmarca.
function marcarReembolsado(empresa, ids, cuando) {
  const cuales = new Set(ids);
  return (empresa ?? []).map((g) => {
    if (!cuales.has(g.id)) return g;
    const { reembolsado: _, ...resto } = g;
    return Number.isFinite(cuando) && cuando > 0 ? { ...resto, reembolsado: cuando } : resto;
  });
}

// Lo que aún te debe la empresa y si ya te lo ha pagado todo, y cuándo: el
// día del último que te pagó, que es cuando quedó saldada la nota.
function estadoReembolso(empresa) {
  const lista = empresa ?? [];
  const pagados = lista.filter((g) => g.reembolsado);
  return {
    pendientes: lista.filter((g) => !g.reembolsado).map((g) => g.id),
    debe: sumarPorDivisa(lista.filter((g) => !g.reembolsado)),
    pagado: sumarPorDivisa(pagados),
    todo: lista.length > 0 && pagados.length === lista.length,
    cuando: pagados.length ? Math.max(...pagados.map((g) => g.reembolsado)) : null,
  };
}

// El saldo de la tarjeta multidivisa: lo que cargaste en la divisa de allí
// (Revolut, Wise) y lo que te queda. Lo pagado con esa tarjeta en esa divisa
// lo descuenta; una devolución vuelve al saldo. La tarjeta se reconoce por su
// comisión, como en "Lo de cada tarjeta": el gasto no guarda el nombre.
const RECARGAS_MAX = 30;

function leerSaldo(guardado) {
  if (!guardado || typeof guardado !== "object" || typeof guardado.tarjeta !== "string" || !guardado.tarjeta || !isValidCode(guardado.divisa)) return null;
  const recargas = (Array.isArray(guardado.recargas) ? guardado.recargas : [])
    .filter((n) => typeof n === "number" && n > 0 && Number.isFinite(n)).slice(-RECARGAS_MAX);
  return recargas.length ? { tarjeta: guardado.tarjeta, divisa: guardado.divisa, recargas } : null;
}

// Otra tarjeta u otra divisa empieza de cero: el saldo es uno por viaje.
function recargarSaldo(saldo, { tarjeta, divisa, cantidad }) {
  if (!(cantidad > 0) || !Number.isFinite(cantidad)) return null;
  const antes = leerSaldo(saldo);
  const sigue = antes && antes.tarjeta === tarjeta && antes.divisa === divisa;
  return leerSaldo({ tarjeta, divisa, recargas: [...(sigue ? antes.recargas : []), cantidad] });
}

function cuentaSaldo(saldo, gastos, tarjetas, hoyIso = hoy()) {
  const s = leerSaldo(saldo);
  const tarjeta = s && tarjetas.find((t) => t.nombre === s.tarjeta);
  if (!tarjeta) return null;
  const suyos = (gastos ?? []).filter((g) => g.pago !== "efectivo" && g.from === s.divisa && (g.comision ?? 0) === tarjeta.comision);
  const redondo = (n) => Math.round(n * 100) / 100;
  const cargado = redondo(s.recargas.reduce((a, n) => a + n, 0));
  const gastado = redondo(suyos.reduce((a, g) => a + g.cantidad, 0));
  const queda = redondo(cargado - gastado);
  // Para cuántos días, al ritmo de los días que la has usado (hoy, si ya, cuenta).
  const dias = new Set(suyos.filter((g) => g.cantidad > 0).map((g) => isoLocal(new Date(g.cuando))).filter((d) => d <= hoyIso));
  const alDia = dias.size ? gastado / dias.size : null;
  return {
    tarjeta: s.tarjeta, divisa: s.divisa, cargado, gastado, queda,
    recargas: s.recargas.length,
    dias: alDia > 0 && queda > 0 ? Math.floor(queda / alDia) : null,
  };
}

// La dieta de la empresa: lo que te paga al día por comer. Solo la comida, que
// el hotel y el taxi van aparte con su factura. Lo que pasa de ella cada día no
// lo cobras, y lo que sobra un día no tapa lo de otro: así lo cuentan casi todas.
function leerDieta(guardado) {
  const { importe, to } = guardado ?? {};
  return importe > 0 && Number.isFinite(importe) && isValidCode(to) ? { importe: Math.round(importe * 100) / 100, to } : null;
}

function cuentaDieta(empresa, dieta) {
  const d = leerDieta(dieta);
  if (!d) return null;
  const redondo = (n) => Math.round(n * 100) / 100;
  const porDia = new Map();
  for (const g of empresa ?? []) {
    if (g.categoria !== "comida" || g.to !== d.to) continue;
    const dia = isoLocal(new Date(g.cuando));
    porDia.set(dia, (porDia.get(dia) ?? 0) + g.valor);
  }
  const dias = [...porDia].sort(([a], [b]) => a.localeCompare(b)).map(([dia, gastado]) => ({
    dia, gastado: redondo(gastado), exceso: redondo(Math.max(0, gastado - d.importe)),
  }));
  return {
    ...d, dias,
    exceso: redondo(dias.reduce((suma, x) => suma + x.exceso, 0)),
    sobra: redondo(dias.reduce((suma, x) => suma + Math.max(0, d.importe - x.gastado), 0)),
    pasados: dias.filter((x) => x.exceso > 0).map((x) => x.dia),
  };
}

// Para la nota: saldada (con su día) o, si va a medias, lo que falta.
function reembolsoDeLaNota(lista) {
  const r = estadoReembolso(lista);
  if (r.todo) return { reembolsada: isoLocal(new Date(r.cuando)) };
  return r.pagado.length ? { debe: r.debe } : {};
}

// Del primero al último, que es como se entrega una nota de gastos. Los que
// tienen foto llevan su número de tique, el mismo que sale debajo de la foto.
function notaDeGastos(viaje, conTique = new Set()) {
  const lista = [...(viaje?.empresa ?? [])].sort((a, b) => a.cuando - b.cuando);
  if (!lista.length) return null;
  const dia = (g) => isoLocal(new Date(g.cuando));
  let n = 0;
  const numeros = new Map(lista.filter((g) => conTique.has(g.id)).map((g) => [g.id, (n += 1)]));
  const dieta = cuentaDieta(lista, viaje.dieta);
  const pasaDieta = (g) => dieta && g.categoria === "comida" && g.to === dieta.to && dieta.pasados.includes(dia(g));
  return {
    tiques: numeros.size,
    nombre: viaje.nombre || tr("viajes.sinNombre"),
    desde: dia(lista[0]),
    hasta: dia(lista.at(-1)),
    filas: lista.map((g) => ({
      id: g.id,
      ...(numeros.has(g.id) ? { tique: numeros.get(g.id) } : {}),
      dia: dia(g),
      concepto: g.concepto || nombreCategoria(g.categoria),
      categoria: nombreCategoria(g.categoria),
      cantidad: g.cantidad, from: g.from, valor: g.valor, to: g.to,
      pago: tr(`pago.${leerPago(g.pago)}`),
      ...(g.reembolsado ? { reembolsado: dia({ cuando: g.reembolsado }) } : {}),
      ...(pasaDieta(g) ? { pasaDieta: true } : {}),
    })),
    totales: sumarPorDivisa(lista),
    ...(dieta?.dias.length ? { dieta: { importe: dieta.importe, to: dieta.to, exceso: dieta.exceso, dias: dieta.pasados.length } } : {}),
    ...reembolsoDeLaNota(lista),
  };
}

// El diario del viaje para imprimir: cada día con su nota, lo que gastaste a
// la hora que fue y su total. Lo pagado aparte va al final, que no es de ningún
// día, y los días con nota pero sin gastos también salen: la nota es lo bonito.
function diarioDelViaje(viaje, conFoto = new Set()) {
  if (!viaje) return null;
  const notas = leerNotasDia(viaje.notasDia);
  const caritas = leerAnimosDia(viaje.animosDia);
  const diaADia = delDiaADia(viaje.gastos);
  if (!diaADia.length && !Object.keys(notas).length) return null;
  const caros = masCarosDelDia(viaje.gastos);
  const porDia = new Map(gastosPorDia(diaADia).map((d) => [d.dia, d]));
  for (const dia of Object.keys(notas)) if (!porDia.has(dia)) porDia.set(dia, { dia, gastos: [], totales: [] });
  const fechas = [...porDia.keys()].sort();
  const primero = viaje.presupuesto?.desde && viaje.presupuesto.desde < fechas[0] ? viaje.presupuesto.desde : fechas[0];
  const fila = (g) => ({
    id: g.id,
    hora: g.cuando,
    concepto: g.concepto || nombreCategoria(g.categoria),
    categoria: g.categoria,
    cantidad: g.cantidad, from: g.from, valor: g.valor, to: g.to,
    ...(g.vale ? { vale: g.vale } : {}),
    ...(g.nota ? { nota: g.nota } : {}),
    ...(conFoto.has(g.id) ? { foto: true } : {}),
    ...(caros.has(g.id) ? { corona: true } : {}),
  });
  let tramoAntes = null;
  const dias = fechas.map((dia) => {
    const d = porDia.get(dia);
    const tramo = tramoDelDia(viaje.tramos, dia);
    // El tramo solo el día que empieza, como una marca en el margen.
    const llega = tramo && tramo.id !== tramoAntes ? tramo.nombre : null;
    tramoAntes = tramo?.id ?? null;
    return {
      dia,
      numero: diasEntre(primero, dia) + 1,
      ...(notas[dia] ? { nota: notas[dia] } : {}),
      ...(caritas[dia] ? { animo: caritas[dia] } : {}),
      ...(llega ? { tramo: llega } : {}),
      gastos: [...d.gastos].sort((a, b) => a.cuando - b.cuando).map(fila),
      totales: d.totales,
    };
  });
  const aparte = viaje.gastos.filter(esFijo).sort((a, b) => a.cuando - b.cuando).map(fila);
  return {
    nombre: viaje.nombre || tr("viajes.sinNombre"),
    desde: fechas[0],
    hasta: fechas.at(-1),
    n: viaje.gastos.length,
    totales: sumarPorDivisa(viaje.gastos),
    dias,
    aparte,
    fotos: [...dias.flatMap((d) => d.gastos), ...aparte].filter((g) => g.foto).length,
    segunAnimo: gastoSegunAnimo(viaje.gastos, viaje.animosDia),
  };
}

// Los tramos del viaje: "desde el 4 estoy en Kioto". Cada uno dura hasta que
// empieza el siguiente, así los gastos caen solos en el suyo por la fecha y no
// hay que marcar nada al apuntar.
const TRAMOS_MAX = 12;
const NOMBRE_TRAMO_MAX = 20;
const limpiarNombreTramo = (nombre) => String(nombre ?? "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_TRAMO_MAX);

// Lo que quieres gastar al día en ese tramo, en tu divisa: en Kioto no se gasta
// lo mismo que en el pueblo de al lado. Vacío o a cero es sin tope.
const leerTopeTramo = (tope) => (Number.isFinite(tope) && tope > 0 ? Math.round(tope * 100) / 100 : null);

// Dos el mismo día no tienen sentido: se queda el último que pusiste.
function leerTramos(guardado) {
  if (!Array.isArray(guardado)) return [];
  const porDia = new Map();
  for (const t of guardado) {
    if (!t || typeof t.id !== "string" || !t.id || !esIso(t.desde) || !limpiarNombreTramo(t.nombre)) continue;
    // Los de antes no traen divisa: esos no te cambian nada al llegar.
    const divisa = isValidCode(t.divisa) ? { divisa: t.divisa } : {};
    const tope = leerTopeTramo(t.tope) ? { tope: leerTopeTramo(t.tope) } : {};
    porDia.set(t.desde, { id: t.id, nombre: limpiarNombreTramo(t.nombre), desde: t.desde, ...divisa, ...tope });
  }
  return [...porDia.values()].sort((a, b) => a.desde.localeCompare(b.desde)).slice(0, TRAMOS_MAX);
}

// Si ya hay uno ese día, le cambia el nombre: es que te equivocaste al ponerlo.
function ponerTramo(tramos, { id, nombre, desde, divisa }) {
  const lista = leerTramos(tramos);
  const limpio = limpiarNombreTramo(nombre);
  if (!limpio || !esIso(desde) || typeof id !== "string" || !id) return lista;
  if (lista.some((t) => t.desde === desde)) return leerTramos(lista.map((t) => (t.desde === desde ? { ...t, nombre: limpio, divisa: divisa === undefined ? t.divisa : divisa } : t)));
  if (lista.length >= TRAMOS_MAX) return lista;
  return leerTramos([...lista, { id, nombre: limpio, desde, divisa }]);
}

const quitarTramo = (tramos, id) => leerTramos(tramos).filter((t) => t.id !== id);

function topeTramo(tramos, id, tope) {
  return leerTramos(leerTramos(tramos).map((t) => {
    if (t.id !== id) return t;
    const { tope: _, ...resto } = t;
    return leerTopeTramo(tope) ? { ...resto, tope: leerTopeTramo(tope) } : resto;
  }));
}

function tramoDelDia(tramos, dia) {
  return leerTramos(tramos).filter((t) => t.desde <= dia).at(-1) ?? null;
}

// "cd schengen": los 90 días de cada 180 para quien viene de fuera. Por la
// divisa del sitio, que el viaje no guarda el país: con el euro cuento también
// Irlanda y Chipre, que no están, pero son los menos.
const SCHENGEN = new Set(["EUR", "CHF", "NOK", "ISK", "DKK", "SEK", "CZK", "PLN", "HUF", "RON"]);
const SCHENGEN_DIAS = 90;
const SCHENGEN_VENTANA = 180;

// Los días dentro: los del viaje (las fechas del presupuesto o, sin ellas, del
// primer gasto al último) cuya divisa, la del tramo o la del destino, es de Schengen.
function diasEnSchengen(viajes, casa, hoyIso = hoy()) {
  const dias = new Set();
  for (const v of viajes ?? []) {
    const p = v.presupuesto ?? {};
    let desde = esIso(p.desde) ? p.desde : null;
    let hasta = esIso(p.hasta) ? p.hasta : null;
    if (!desde || !hasta) {
      const fechas = gastosPorDia(delDiaADia(v.gastos ?? [])).map((d) => d.dia).sort();
      if (!fechas.length) continue;
      [desde, hasta] = [fechas[0], fechas.at(-1)];
    }
    if (hasta > hoyIso) hasta = hoyIso;
    if (desde > hasta) continue;
    const destino = destinoDelViaje(v, { aqui: casa });
    for (let dia = desde; dia <= hasta; dia = sumarDiasIso(dia, 1)) {
      if (SCHENGEN.has(tramoDelDia(v.tramos, dia)?.divisa ?? destino)) dias.add(dia);
    }
  }
  return dias;
}

const enVentana = (dias, fin) => {
  const inicio = sumarDiasIso(fin, 1 - SCHENGEN_VENTANA);
  let n = 0;
  for (const d of dias) if (d >= inicio && d <= fin) n += 1;
  return n;
};

function cuentaSchengen(viajes, casa, hoyIso = hoy()) {
  if (SCHENGEN.has(casa)) return { vivesDentro: true };
  const dias = diasEnSchengen(viajes, casa, hoyIso);
  const usados = enVentana(dias, hoyIso);
  const r = { usados, quedan: Math.max(0, SCHENGEN_DIAS - usados), dentro: dias.has(hoyIso), hasta: null, libre: null };
  // Si sigues dentro, el último día que puedes quedarte sin salir.
  if (r.dentro) {
    const conLosQueVienen = new Set(dias);
    for (let k = 1; k <= SCHENGEN_DIAS; k += 1) {
      const dia = sumarDiasIso(hoyIso, k);
      conLosQueVienen.add(dia);
      if (enVentana(conLosQueVienen, dia) > SCHENGEN_DIAS) break;
      r.hasta = dia;
    }
  }
  // Sin días, el primero en que vuelves a poder entrar.
  if (!r.quedan) {
    for (let k = 1; k <= SCHENGEN_VENTANA; k += 1) {
      const dia = sumarDiasIso(hoyIso, k);
      if (enVentana(new Set([...dias, dia]), dia) <= SCHENGEN_DIAS) {
        r.libre = dia;
        break;
      }
    }
  }
  return r;
}

const HAY_SCHENGEN = /^\s*(?:schengen|90\s*\/\s*180)\s*$/i;
const esSchengenBarra = (texto) => HAY_SCHENGEN.test(String(texto ?? ""));

function textoSchengen(r, casa) {
  if (!r) return "";
  if (r.vivesDentro) return `🛂 ${tr("schengen.dentro", { casa })}`;
  const fecha = (iso) => fechas({ day: "numeric", month: "short" }).format(new Date(`${iso}T12:00`));
  const partes = [tr("schengen.usados", { n: r.usados, max: SCHENGEN_DIAS, ventana: SCHENGEN_VENTANA })];
  if (r.quedan) partes.push(tr("schengen.quedan", { n: r.quedan }));
  if (r.hasta) partes.push(tr("schengen.hasta", { fecha: fecha(r.hasta) }));
  else if (r.dentro) partes.push(tr("schengen.salHoy"));
  if (r.libre) partes.push(tr("schengen.libre", { fecha: fecha(r.libre) }));
  return `🇪🇺 🛂 ${partes.join(" · ")}`;
}

// Al llegar a Budapest, los precios ya son en forintos. Solo una vez por tramo:
// si luego cambias tú la divisa, es que querías esa, y no te la piso cada vez
// que abres. Con la tuya abajo no la pongo, que no se puede convertir a sí misma.
function divisaDelTramo(viaje, { from, to, aplicado = null, hoyIso = hoy() }) {
  const tramo = tramoDelDia(viaje?.tramos, hoyIso);
  if (!tramo?.divisa) return null;
  const clave = `${viaje.id}:${tramo.id}`;
  if (clave === aplicado) return null;
  const cambia = tramo.divisa !== from && tramo.divisa !== to;
  return { clave, divisa: cambia ? tramo.divisa : null, nombre: tramo.nombre };
}

// Lo de cada tramo, sin lo pagado aparte: el vuelo que reservaste hace meses
// no es de Tokio ni de Kioto. El último llega hasta hoy (o hasta la vuelta, si
// ya pasó), que en Kioto llevas los días que llevas aunque hoy no gastes.
// Lo de antes del primero va aparte, sin nombre.
function resumenTramos(gastos, tramos, { hoyIso = hoy(), hasta = null } = {}) {
  const lista = leerTramos(tramos);
  if (lista.length === 0) return [];
  const delDia = delDiaADia(gastos);
  const to = sumarPorDivisa(delDia)[0]?.to ?? null;
  const grupos = [{ id: null, nombre: null, desde: null }, ...lista].map((t) => ({ ...t, total: 0, n: 0, ultimo: null }));
  for (const g of delDia) {
    if (g.to !== to) continue;
    const dia = isoLocal(new Date(g.cuando));
    const grupo = grupos[lista.filter((t) => t.desde <= dia).length];
    grupo.total += g.valor;
    grupo.n += 1;
    if (!grupo.ultimo || dia > grupo.ultimo) grupo.ultimo = dia;
  }
  const antesDe = (iso) => {
    const [a, m, d] = iso.split("-").map(Number);
    return isoLocal(new Date(a, m - 1, d - 1));
  };
  const tope = hasta && hasta < hoyIso ? hasta : hoyIso;
  const salen = grupos.map((g, i) => {
    let fin = null;
    if (i > 0) {
      const siguiente = grupos[i + 1];
      fin = siguiente ? antesDe(siguiente.desde) : [tope, g.ultimo].filter((d) => d && d >= g.desde).sort().at(-1) ?? null;
    }
    const dias = fin && fin >= g.desde ? diasHasta(fin, g.desde) : 0;
    const alDia = dias > 0 && g.n > 0 ? g.total / dias : null;
    // Con los mismos tonos que la barra del presupuesto. Sin gastar aún, va bien.
    const fraccion = g.tope ? (alDia ?? 0) / g.tope : null;
    return {
      id: g.id, nombre: g.nombre, desde: g.desde, fin, dias, n: g.n, to,
      total: Math.round(g.total * 100) / 100,
      alDia,
      actual: i > 0 && g.desde <= hoyIso && (!fin || hoyIso <= fin),
      ...(g.tope ? { tope: g.tope, fraccion, tono: fraccion > 1 ? "pasado" : fraccion >= PRESUPUESTO_JUSTO ? "justo" : "bien" } : {}),
    };
  }).filter((g) => g.id !== null || g.n > 0);
  // El más caro al día lleva su marca, como en los viajes; con uno solo no.
  const conMedia = salen.filter((g) => g.id && g.alDia !== null);
  if (conMedia.length >= 2) {
    const caro = conMedia.reduce((a, b) => (b.alDia > a.alDia ? b : a));
    caro.caro = true;
  }
  return salen;
}

// A qué hora se te va el dinero. Cada gasto ya guarda cuándo lo apuntaste, así
// que no hay nada que preguntar. Fuera lo que no dice la hora de verdad: lo
// pagado aparte, las devoluciones, las noches del hotel repartidas (llevan la
// hora del día que lo pagaste) y lo traído del banco, que entra a las 12 en punto.
const FRANJAS = [
  { id: "madrugada", desde: 0, emoji: "🌃" },
  { id: "manana", desde: 6, emoji: "🌅" },
  { id: "mediodia", desde: 12, emoji: "☀️" },
  { id: "tarde", desde: 16, emoji: "🌇" },
  { id: "noche", desde: 20, emoji: "🌙" },
];
// Con menos, una cena suelta ya es "la noche se lleva el 60 %".
const HORAS_MINIMO = 8;

function horaFiable(g) {
  if (esFijo(g) || esDevolucion(g) || /-\d+$/.test(g.id)) return false;
  const d = new Date(g.cuando);
  return !(d.getHours() === 12 && d.getMinutes() === 0 && d.getSeconds() === 0 && d.getMilliseconds() === 0);
}

const franjaDe = (cuando) => {
  const hora = new Date(cuando).getHours();
  return FRANJAS.filter((f) => f.desde <= hora).at(-1);
};

function porFranja(gastos) {
  const buenos = gastos.filter(horaFiable);
  const to = sumarPorDivisa(buenos)[0]?.to;
  const suyos = buenos.filter((g) => g.to === to);
  if (suyos.length < HORAS_MINIMO) return null;
  const total = suyos.reduce((suma, g) => suma + g.valor, 0);
  if (!(total > 0)) return null;
  const franjas = FRANJAS.map((f) => {
    const dentro = suyos.filter((g) => franjaDe(g.cuando) === f);
    const suma = dentro.reduce((acc, g) => acc + g.valor, 0);
    const porCategoria = new Map();
    for (const g of dentro) porCategoria.set(g.categoria, (porCategoria.get(g.categoria) ?? 0) + g.valor);
    const [categoria] = [...porCategoria].sort((a, b) => b[1] - a[1])[0] ?? [null];
    return { id: f.id, emoji: f.emoji, desde: f.desde, total: Math.round(suma * 100) / 100, n: dentro.length, fraccion: suma / total, categoria };
  });
  const mas = franjas.reduce((a, b) => (b.total > a.total ? b : a));
  return { to, n: suyos.length, franjas, mas: mas.id };
}

// Lo de cada categoría al día, con los mismos días que la media de arriba: así
// sumadas dan esa media y no salen cuentas distintas en el mismo panel.
function categoriasAlDia(gastos) {
  const media = mediaPorDia(gastos);
  if (!media) return new Map();
  return new Map(desglose(delDiaADia(gastos)).map((t) => [t.categoria, t.total / media.dias]));
}

// Dónde vives, si la zona horaria del ordenador lo dice mejor que la divisa: con
// el euro la ciudad de "cd sol" es París, y desde Madrid a Tokio hay mil km más.
const CASA_POR_ZONA = {
  "Europe/Madrid": ["EUR", "Madrid", "Madrid", 40.42, -3.7], "Atlantic/Canary": ["EUR", "Las Palmas", "Las Palmas", 28.12, -15.43],
  "Europe/Lisbon": ["EUR", "Lisboa", "Lisbon", 38.72, -9.14], "Europe/Rome": ["EUR", "Roma", "Rome", 41.9, 12.5],
  "Europe/Berlin": ["EUR", "Berlín", "Berlin", 52.52, 13.4], "Europe/Amsterdam": ["EUR", "Ámsterdam", "Amsterdam", 52.37, 4.9],
  "Europe/Brussels": ["EUR", "Bruselas", "Brussels", 50.85, 4.35], "Europe/Vienna": ["EUR", "Viena", "Vienna", 48.21, 16.37],
  "Europe/Dublin": ["EUR", "Dublín", "Dublin", 53.35, -6.26], "Europe/Athens": ["EUR", "Atenas", "Athens", 37.98, 23.73],
  "America/Los_Angeles": ["USD", "Los Ángeles", "Los Angeles", 34.05, -118.24], "America/Chicago": ["USD", "Chicago", "Chicago", 41.88, -87.63],
};

function ciudadDe(code, zonaHoraria) {
  const porZona = CASA_POR_ZONA[zonaHoraria];
  const en = idiomaActual() === "en";
  if (porZona && porZona[0] === code) return { nombre: en ? porZona[2] : porZona[1], lat: porZona[3], lon: porZona[4], code };
  if (!ZONAS[code] || !COORDENADAS[code]) return null;
  return { nombre: en ? ZONAS[code][2] : ZONAS[code][1], lat: COORDENADAS[code][0], lon: COORDENADAS[code][1], code };
}

// En línea recta sobre la Tierra; el avión hace algo más, pero para una idea vale.
function kmEntre(a, b) {
  const rad = (g) => (g * Math.PI) / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Unos 0,1 kg de CO2 por km y pasajero en turista, sin contar las estelas. Las
// calculadoras dan de 0,07 a 0,2 según lo que cuenten: esto es una idea, no la cuenta.
const CO2_POR_KM = 0.1;
// Por debajo, vas en tren o en coche.
const VUELO_MINIMO_KM = 400;

// Lo que es volar a un viaje y volver: de tu ciudad a la de allí, ida y vuelta.
function huellaVuelo(casa, alli, zonaHoraria) {
  if (!casa || !alli || casa === alli) return null;
  const desde = ciudadDe(casa, zonaHoraria);
  const hasta = ciudadDe(alli, zonaHoraria);
  if (!desde || !hasta) return null;
  const km = Math.round(kmEntre(desde, hasta) / 10) * 10;
  if (km < VUELO_MINIMO_KM) return null;
  return { desde: desde.nombre, hasta: hasta.nombre, km, co2: Math.round(km * 2 * CO2_POR_KM) };
}

// "cd vuelo tokio" o "cd vuelo de lisboa a tokio": los km, lo que se tarda y
// la huella, con las mismas ciudades que la huella de los viajes. Sin origen,
// desde tu casa.
const HAY_VUELO = /^\s*(?:vuelo|volar|flight|fly)\s+(?:(?:de|desde|from)\s+)?(.+?)(?:\s+(?:a|hasta|to)\s+(.+?))?\s*$/i;
// Unos 800 km/h de crucero y media hora entre despegar, subir y aterrizar.
const VUELO_KMH = 800;
const VUELO_EXTRA_H = 0.5;

// "Nueva York", "nueva-york" y "NuevaYork" son la misma.
const sinAcentos = (t) => normalizar(t).replace(/[^a-z]/g, "");

// Una ciudad por su nombre (en los dos idiomas) o por su divisa.
function buscarCiudad(texto) {
  const buscada = sinAcentos(String(texto ?? ""));
  if (!buscada) return null;
  const en = idiomaActual() === "en";
  for (const [code, es, ing, lat, lon] of Object.values(CASA_POR_ZONA)) {
    if (sinAcentos(es) === buscada || sinAcentos(ing) === buscada) return { nombre: en ? ing : es, lat, lon, code };
  }
  for (const [code, [, es, ing]] of Object.entries(ZONAS)) {
    if (!COORDENADAS[code]) continue;
    if (sinAcentos(es) === buscada || sinAcentos(ing) === buscada || code.toLowerCase() === buscada) {
      return { nombre: en ? ing : es, lat: COORDENADAS[code][0], lon: COORDENADAS[code][1], code };
    }
  }
  return null;
}

// Tu ciudad: la de tu zona horaria si cuadra con tu divisa, o la de la divisa.
// Sin divisa, la de la zona si es de las que tengo (Asia/Tokyo es Tokio).
function ciudadDeCasa(casa, zonaHoraria) {
  const porZona = CASA_POR_ZONA[zonaHoraria];
  if (porZona && (!casa || porZona[0] === casa)) return buscarCiudad(porZona[1]);
  if (casa) return ciudadDe(casa, zonaHoraria);
  const code = Object.keys(ZONAS).find((c) => ZONAS[c][0] === zonaHoraria);
  return code ? ciudadDe(code, zonaHoraria) : null;
}

function leerVuelo(texto) {
  const m = String(texto ?? "").match(HAY_VUELO);
  if (!m) return null;
  const [, uno, dos] = m;
  const a = dos ? buscarCiudad(uno) : null;
  const b = buscarCiudad(dos ?? uno);
  if (!b || (dos && !a)) return null;
  return { desde: a, hasta: b };
}

function datosVuelo(desde, hasta) {
  if (!desde || !hasta) return null;
  const km = Math.round(kmEntre(desde, hasta) / 10) * 10;
  if (km === 0) return null;
  // A cuartos de hora: más precisión sería inventar.
  const horas = Math.round((km / VUELO_KMH + VUELO_EXTRA_H) * 4) / 4;
  return { desde: desde.nombre, hasta: hasta.nombre, km, horas, co2: Math.round(km * 2 * CO2_POR_KM), corto: km < VUELO_MINIMO_KM };
}

function textoVuelo(leido, casa, zonaHoraria) {
  if (!leido) return "";
  const desde = leido.desde ?? ciudadDeCasa(casa, zonaHoraria);
  if (!desde) return `✈️ ${tr("vuelo.sinCasa")}`;
  const v = datosVuelo(desde, leido.hasta);
  if (!v) return `✈️ ${tr("vuelo.mismo")}`;
  const h = Math.floor(v.horas);
  const min = Math.round((v.horas - h) * 60);
  const tiempo = min ? `${h} h ${min} min` : `${h} h`;
  const partes = [
    `${numeros({ maximumFractionDigits: 0 }).format(v.km)} km`,
    tr("vuelo.horas", { tiempo }),
    tr("vuelo.co2", { co2: textoCO2(v.co2) }),
  ];
  if (v.corto) partes.push(tr("vuelo.corto"));
  return `✈️ ${v.desde} → ${v.hasta}: ${partes.join(" · ")}`;
}

// "cd retraso 4h madrid nueva york": lo que te toca si el avión llega tarde. Es
// el reglamento 261/2004; en octubre de 2027 entra el nuevo y habrá que repasarlo.
const RETRASO_DESDE_H = 3;
const HAY_RETRASO = /^\s*(?:(?:vuelo|avi[oó]n)\s+(?:retrasado|con\s+retraso)|retraso(?:\s+(?:del?\s+)?(?:vuelo|avi[oó]n))?|(?:flight\s+)?delay|delayed\s+flight)(?:\s+(.+?))?\s*$/i;
const TIEMPO_RETRASO = /(?:^|\s)(?:de\s+|of\s+)?(?:(\d{1,2}):(\d{2})(?:\s*h)?|(\d{1,2}(?:[.,]\d+)?)\s*(?:horas?|hours?|hrs?|h)(?:\s*(?:y\s+|and\s+)?(\d{1,2})\s*(?:minutos?|minutes?|mins?|m)?(?=\s|$))?|(\d{1,4})\s*(?:minutos?|minutes?|mins?))(?=\s|$)/i;
// Vale lo mismo que en la UE en Islandia, Noruega y Suiza.
const CON_REGLA_UE = new Set([...DE_LA_UE, "ISK", "NOK", "CHF"]);

// "madrid nueva york" va sin nada en medio: pruebo a partirlo por cada hueco.
function dosCiudades(texto) {
  const limpio = texto.trim().replace(/^(?:de|desde|from)\s+/i, "");
  const una = buscarCiudad(limpio);
  if (una) return { desde: null, hasta: una };
  const palabras = limpio.split(/\s*(?:→|->)\s*|\s+/);
  for (let i = 1; i < palabras.length; i++) {
    const desde = buscarCiudad(palabras.slice(0, i).join(" "));
    const resto = palabras.slice(i).join(" ");
    const hasta = desde && (buscarCiudad(resto) ?? buscarCiudad(resto.replace(/^(?:a|hasta|to)\s+/i, "")));
    if (hasta) return { desde, hasta };
  }
  return { desde: null, hasta: null };
}

const horasDeRetraso = (t) => (t[5] ? Number(t[5]) / 60 : Number((t[1] ?? t[3]).replace(",", ".")) + Number(t[2] ?? t[4] ?? 0) / 60);

function leerRetraso(texto) {
  const m = String(texto ?? "").match(HAY_RETRASO);
  if (!m || DE_TREN.test(texto)) return null;
  const resto = m[1] ?? "";
  const t = resto.match(TIEMPO_RETRASO);
  const horas = t ? horasDeRetraso(t) : null;
  return { horas, ...dosCiudades(t ? resto.replace(t[0], " ") : resto) };
}

// "cd retraso tren 90 min 45": el tren va por otra norma, la 2021/782, y lo que
// devuelven sale del precio del billete, no de los km.
const DE_TREN = /(?:^|\s)(?:(?:del?|en|the|of)\s+)?(?:el\s+)?(?:tren|train)(?=\s|$)/i;
const HAY_RETRASO_TREN = /^\s*(?:con\s+)?(?:retraso|retrasado|delay(?:ed)?|late)(?:\s+(.+?))?\s*$/i;
// En "2h 60 chf" el 60 es el billete, no minutos: con divisa, decimales o de 60 para arriba.
const BILLETE_TRAS_HORAS = /(\d\s*(?:horas?|hours?|hrs?|h))\s+(?=(?:[6-9]\d|\d{3,})(?!\d)|\d+[.,]\d|\d+\s*(?!m(?:in\w*)?(?:\s|$))[\p{L}€$£¥])/iu;
const TREN_DEVUELVE = [[2, 50], [1, 25]];

function leerRetrasoTren(texto, par) {
  const escrito = String(texto ?? "");
  const m = DE_TREN.test(escrito) && escrito.replace(DE_TREN, " ").match(HAY_RETRASO_TREN);
  if (!m) return null;
  const resto = (m[1] ?? "").replace(BILLETE_TRAS_HORAS, "$1 | ");
  const t = resto.match(TIEMPO_RETRASO);
  const nada = { horas: t ? horasDeRetraso(t) : null, precio: null, code: null };
  // Sin horas, el número suelto es el de la sugerencia elegida.
  const billete = t ? resto.replace(t[0], " ").replace("|", " ").trim() : "";
  if (!billete) return nada;
  const conDivisa = leerConDivisa(billete);
  const precio = conDivisa ? conDivisa.cantidad : leerImporte(billete);
  const code = conDivisa ? conDivisa.divisa : par?.from;
  return precio > 0 && isValidCode(code) ? { ...nada, precio, code } : nada;
}

function pasosRetrasoTren(leido) {
  if (!leido) return [];
  const { horas, precio, code } = leido;
  const pct = TREN_DEVUELVE.find(([desde]) => horas >= desde)?.[1] ?? 0;
  const pasos = [`🔁 ${tr("tren.elige")}`, `🍽️ ${tr("tren.espera")}`, `🌩️ ${tr("tren.salvo")}`, `🧾 ${tr("tren.letra")}`];
  if (horas === null) return [`🚆 ${tr("tren.tabla")}`, ...pasos];
  if (!pct) return [`🚆 ${tr("tren.poco")}`];
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const toca = precio === null
    ? tr("tren.toca", { pct: porCiento(pct) })
    : tr("tren.tocaDinero", { pct: porCiento(pct), dinero: `${dinero.format((precio * pct) / 100)} ${code}` });
  return [`🚆 ${toca}`, ...pasos];
}

// Lo que toca por persona. Sin horas, lo más que puede ser.
function indemnizacion(desde, hasta, horas = null) {
  const sale = CON_REGLA_UE.has(desde.code);
  const llega = CON_REGLA_UE.has(hasta.code);
  const km = kmEntre(desde, hasta);
  if (!sale && !llega) return { km, regla: desde.code === "GBP" || hasta.code === "GBP" ? "reinoUnido" : "ninguna", euros: 0 };
  // Viniendo de fuera solo obliga a las aerolíneas europeas.
  const regla = sale ? "siempre" : "europea";
  if (horas !== null && horas < RETRASO_DESDE_H) return { km, regla, euros: 0 };
  if (km <= 1500) return { km, regla, euros: 250 };
  if (km <= 3500 || (sale && llega)) return { km, regla, euros: 400 };
  return { km, regla, euros: horas !== null && horas < 4 ? 300 : 600 };
}

function textoRetraso(leido, casa, zonaHoraria) {
  if (!leido) return "";
  if (!leido.hasta) return `⏰ ${tr(leido.horas !== null && leido.horas < RETRASO_DESDE_H ? "retraso.poco" : "retraso.tabla")}`;
  const desde = leido.desde ?? ciudadDeCasa(casa, zonaHoraria);
  if (!desde) return `⏰ ${tr("retraso.sinCasa")}`;
  if (desde.nombre === leido.hasta.nombre) return `⏰ ${tr("vuelo.mismo")}`;
  const { km, regla, euros } = indemnizacion(desde, leido.hasta, leido.horas);
  const ruta = `⏰ ${desde.nombre} → ${leido.hasta.nombre}`;
  if (regla === "ninguna" || regla === "reinoUnido") return `${ruta}: ${tr(`retraso.${regla}`)}`;
  if (!euros) return `${ruta}: ${tr("retraso.poco")}`;
  const partes = [
    tr(leido.horas === null ? "retraso.hasta" : "retraso.toca", { euros }),
    `${numeros({ maximumFractionDigits: 0 }).format(Math.round(km / 10) * 10)} km`,
  ];
  if (regla === "europea") partes.push(tr("retraso.europea"));
  partes.push(tr("retraso.salvo"));
  return `${ruta}: ${partes.join(" · ")}`;
}

// "cd cancelado madrid tokio": el mismo reglamento, pero aquí cuenta con cuánto
// te avisan. Entre 7 y 14 días, y con menos, solo se libran si el otro vuelo
// llega casi a la hora.
const CANCELADO_AVISO_DIAS = 14;
const HAY_CANCELADO = /^\s*(?:(?:vuelo|avi[oó]n)\s+cancelado|cancelad[oa](?:\s+(?:el\s+)?(?:vuelo|avi[oó]n))?|(?:flight\s+)?cancell?ed(?:\s+flight)?|flight\s+cancell?ation)(?:\s+(.+?))?\s*$/i;
const AVISO_CANCELADO = /(?:^|\s)(?:con\s+|with\s+)?(\d{1,3})\s*(?:d[ií]as?|days?|d)(?:\s+(?:antes|de\s+aviso|before|notice))?(?=\s|$)/i;

function leerCancelado(texto) {
  const m = String(texto ?? "").match(HAY_CANCELADO);
  if (!m) return null;
  // El número suelto del final es el de la sugerencia elegida.
  const resto = (m[1] ?? "").replace(/(?:^|\s)\d$/, "");
  const aviso = resto.match(AVISO_CANCELADO);
  return { aviso: aviso ? Number(aviso[1]) : null, ...dosCiudades(aviso ? resto.replace(aviso[0], " ") : resto) };
}

function pasosCancelado(leido, casa, zonaHoraria) {
  if (!leido) return [];
  const derechos = [`🔁 ${tr("cancelado.elige")}`, `🍽️ ${tr("cancelado.espera")}`, `🧾 ${tr("cancelado.guarda")}`];
  const tarde = leido.aviso !== null && leido.aviso >= CANCELADO_AVISO_DIAS;
  const desde = leido.hasta && (leido.desde ?? ciudadDeCasa(casa, zonaHoraria));
  if (!desde) return [...derechos.slice(0, 2), `💶 ${tr(tarde ? "cancelado.avisado" : "cancelado.tabla")}`, derechos[2]];
  if (desde.nombre === leido.hasta.nombre) return [`❌ ${tr("vuelo.mismo")}`];
  const { regla, euros } = indemnizacion(desde, leido.hasta);
  const ruta = `💶 ${desde.nombre} → ${leido.hasta.nombre}`;
  if (regla === "ninguna" || regla === "reinoUnido") return [`${ruta}: ${tr(`retraso.${regla}`)}`];
  if (tarde) return [`${ruta}: ${tr("cancelado.avisado")}`, ...derechos];
  const partes = [tr("cancelado.hasta", { euros })];
  if (leido.aviso === null) partes.push(tr("cancelado.siAvisan"));
  if (regla === "europea") partes.push(tr("retraso.europea"));
  partes.push(tr("retraso.salvo"));
  return [`${ruta}: ${partes.join(" · ")}`, ...derechos];
}

// "cd overbooking madrid tokio": te dejan en tierra teniendo billete. Aquí no hay
// excusa del temporal, y pagan en el momento. En Estados Unidos va por el precio
// del billete; los topes son los de enero de 2025 y los suben cada dos años.
const OVERBOOKING_EEUU = { doble: 1075, cuatro: 2150 };
const HAY_OVERBOOKING = /^\s*(?:(?:vuelo|avi[oó]n)\s+(?:lleno|con\s+overbooking)|overbooking|sobreventa|(?:me\s+)?(?:han\s+)?deja(?:n|do)\s+en\s+tierra|denied\s+boarding|(?:bumped|overbooked|oversold)(?:\s+flight)?)(?:\s+(.+?))?\s*$/i;

function leerOverbooking(texto) {
  const m = String(texto ?? "").match(HAY_OVERBOOKING);
  if (!m) return null;
  return dosCiudades((m[1] ?? "").replace(/(?:^|\s)\d$/, ""));
}

function pasosOverbooking(leido, casa, zonaHoraria) {
  if (!leido) return [];
  const papel = `🧾 ${tr("overbooking.papel")}`;
  const voluntarios = `🙋 ${tr("overbooking.voluntarios")}`;
  const derechos = [voluntarios, `🔁 ${tr("cancelado.elige")}`, `🍽️ ${tr("cancelado.espera")}`, papel];
  const desde = leido.hasta && (leido.desde ?? ciudadDeCasa(casa, zonaHoraria));
  if (!desde) return [`💶 ${tr("overbooking.tabla")}`, ...derechos];
  if (desde.nombre === leido.hasta.nombre) return [`❌ ${tr("vuelo.mismo")}`];
  const { regla, euros } = indemnizacion(desde, leido.hasta);
  const ruta = `${desde.nombre} → ${leido.hasta.nombre}`;
  const europea = [tr("overbooking.toca", { euros }), ...(regla === "europea" ? [tr("retraso.europea")] : []), tr("overbooking.mitad")].join(" · ");
  if (desde.code === "USD") {
    const n = (v) => numeros({ maximumFractionDigits: 0, useGrouping: "always" }).format(v);
    const dentro = leido.hasta.code === "USD";
    const eeuu = `💵 ${ruta}: ${tr("overbooking.eeuu", { doble: n(OVERBOOKING_EEUU.doble), cuatro: n(OVERBOOKING_EEUU.cuatro), horas: dentro ? 2 : 4 })}`;
    return euros ? [eeuu, `💶 ${europea}`, voluntarios, papel] : [eeuu, voluntarios, papel];
  }
  if (!euros) return [`💶 ${ruta}: ${tr(`retraso.${regla}`)}`, voluntarios, papel];
  return [`💶 ${ruta}: ${europea}`, ...derechos];
}

// "cd escala 1:30 londres": si da tiempo al siguiente vuelo. Son márgenes a ojo;
// el mínimo de verdad lo pone cada aeropuerto. En Estados Unidos hay que contar
// más, que se pasa inmigración aunque sigas de viaje.
const ESCALA_MIN = { normal: { muyJusta: 60, bien: 90 }, eeuu: { muyJusta: 90, bien: 150 } };
const ESCALA_LARGA = 360;
const HAY_ESCALA = /^\s*(?:escala|transbordo|conexi[oó]n|layover|stopover|connection|connecting\s+flight)(?:\s+(.+?))?\s*$/i;
const AEROPUERTOS_EEUU = /^(?:miami|atlanta|chicago|dallas|houston|los angeles|san francisco|boston|washington|newark|filadelfia|philadelphia|charlotte|denver|seattle|orlando|jfk|mia|atl|ord|dfw|lax|eeuu|usa)$/;

function leerEscala(texto) {
  const m = String(texto ?? "").match(HAY_ESCALA);
  if (!m) return null;
  // El número suelto es el de la sugerencia elegida, "escala 2".
  let resto = (m[1] ?? "").replace(/^\d$/, "");
  const t = resto.match(TIEMPO_RETRASO);
  const minutos = t ? Math.round(t[5] ? Number(t[5]) : Number((t[1] ?? t[3]).replace(",", ".")) * 60 + Number(t[2] ?? t[4] ?? 0)) : null;
  resto = (t ? resto.replace(t[0], " ") : resto).trim().replace(/^(?:en|in|at|v[ií]a)\s+/i, "");
  if (!resto) return { minutos, sitio: null, eeuu: false };
  const ciudad = buscarCiudad(resto);
  const eeuu = ciudad?.code === "USD" || AEROPUERTOS_EEUU.test(normalizar(resto));
  if (!ciudad && !eeuu && (!t || !/^[\p{L}\s.'-]+$/u.test(resto))) return null;
  // Las siglas, "jfk", enteras en mayúsculas.
  const escrito = resto.length <= 3 ? resto.toUpperCase() : resto.replace(/(^|[\s-])\p{L}/gu, (l) => l.toUpperCase());
  return { minutos, sitio: ciudad?.nombre ?? escrito, eeuu };
}

function comoVaLaEscala(minutos, eeuu) {
  const { muyJusta, bien } = ESCALA_MIN[eeuu ? "eeuu" : "normal"];
  if (minutos < muyJusta) return "muyJusta";
  if (minutos < bien) return "justa";
  return minutos < ESCALA_LARGA ? "bien" : "larga";
}

function pasosEscala(leido) {
  if (!leido) return [];
  const { minutos, sitio, eeuu } = leido;
  const pasos = [
    `🛂 ${tr(eeuu ? "escala.eeuu" : "escala.control")}`,
    `🎫 ${tr("escala.junto")}`,
    `🧳 ${tr("escala.suelto")}`,
  ];
  if (minutos === null) return [`🔀 ${sitio ? `${sitio}: ` : ""}${tr(eeuu ? "escala.cuantoEeuu" : "escala.cuanto")}`, ...pasos];
  const como = comoVaLaEscala(minutos, eeuu);
  const tiempo = minutos ? duracion(minutos * 60) : "0 min";
  const primero = `${{ muyJusta: "🔴", justa: "🟠", bien: "🟢", larga: "🟢" }[como]} ${sitio ? tr("escala.en", { tiempo, sitio }) : tiempo}: ${tr(`escala.${como}`)}`;
  if (como === "muyJusta" || como === "justa") pasos.push(`🏃 ${tr("escala.corre")}`);
  return [primero, ...pasos];
}

// "2,2 t" o "480 kg": las toneladas con un decimal, que más no se sabe.
function textoCO2(kg) {
  if (kg < 1000) return tr("huella.kg", { n: numeros({ maximumFractionDigits: 0 }).format(Math.round(kg / 10) * 10) });
  return tr("huella.t", { n: numeros({ maximumFractionDigits: 1 }).format(Math.round(kg / 100) / 10) });
}

// En la columna del total solo cabe esto; los km y las ciudades van en el title.
function textoHuella(h) {
  return tr("huella.linea", { co2: textoCO2(h.co2) });
}

function tituloHuella(h) {
  return tr("huella.titulo", { desde: h.desde, hasta: h.hasta, km: numeros({ maximumFractionDigits: 0 }).format(h.km), co2: textoCO2(h.co2) });
}

// La ruta que se dibuja al crear un viaje: de la bandera de casa a la de allí,
// en arco como en los mapas de vuelos. Si las dos son la misma no hay viaje.
function rutaViaje(casa, alli, ancho, alto) {
  const desde = banderaDivisa(casa);
  const hasta = banderaDivisa(alli);
  if (!desde || !hasta || casa === alli || ancho <= 0 || alto <= 0) return null;
  const suelo = alto - 4;
  // Una curva Q sube hasta la mitad de lo que tira su control: así la cima
  // queda a 4 px del techo.
  const control = 2 * 4 - suelo;
  const r = (n) => Math.round(n * 10) / 10;
  return { desde, hasta, d: `M 0 ${r(suelo)} Q ${r(ancho / 2)} ${r(control)} ${r(ancho)} ${r(suelo)}` };
}
