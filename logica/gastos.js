// El historial de conversiones y los gastos, uno a uno.

// Cincuenta, con buscador: "¿a cuánto me salió aquel hotel en yenes?" ya no
// cabía en las diez últimas.
const HISTORIAL_MAX = 50;
// Con pocas se ven todas de un vistazo y el buscador sobra.
const HISTORIAL_BUSCAR_DESDE = 6;

const esEntradaBuena = (e) => Boolean(e) && isValidCode(e.from) && isValidCode(e.to)
  && Number.isFinite(e.cantidad) && Number.isFinite(e.resultado) && Number.isFinite(e.cuando);

// Las fijadas (el alquiler, el sueldo) van arriba y no cuentan para echar a
// las viejas: de las cincuenta, las que no caben son siempre de las sueltas.
const FIJADAS_MAX = 10;
const esMisma = (a, b) => a.from === b.from && a.to === b.to && a.cantidad === b.cantidad;

function ordenarHistorial(lista) {
  const fijas = lista.filter((e) => e.fija).slice(0, FIJADAS_MAX);
  const sueltas = lista.filter((e) => !fijas.includes(e));
  return [...fijas, ...sueltas.map(({ fija: _, ...e }) => e)].slice(0, HISTORIAL_MAX);
}

function leerHistorial(guardado) {
  if (!Array.isArray(guardado)) return [];
  return ordenarHistorial(guardado.filter(esEntradaBuena)
    .map(({ from, to, cantidad, resultado, cuando, fija }) => ({ from, to, cantidad, resultado, cuando, ...(fija === true ? { fija } : {}) })));
}

// Si vuelves a convertir lo mismo no sale dos veces: sube arriba con la hora
// nueva. El resultado se guarda tal cual salió, con la tasa de aquel día.
function apuntarConversion(lista, entrada) {
  if (!esEntradaBuena(entrada) || entrada.cantidad <= 0) return lista;
  const { from, to, cantidad, resultado, cuando } = entrada;
  const fija = lista.some((e) => e.fija && esMisma(e, entrada));
  const nueva = { from, to, cantidad, resultado, cuando, ...(fija ? { fija } : {}) };
  return ordenarHistorial([nueva, ...lista.filter((e) => !esMisma(e, entrada))]);
}

// Con las diez fijadas ya no entra otra: devuelvo la misma lista y lo digo arriba.
function fijarConversion(lista, entrada) {
  const actual = lista.find((e) => esMisma(e, entrada));
  if (!actual) return lista;
  if (!actual.fija && lista.filter((e) => e.fija).length >= FIJADAS_MAX) return lista;
  const cambiada = actual.fija ? (({ fija: _, ...e }) => e)(actual) : { ...actual, fija: true };
  // La que se suelta vuelve a su sitio por la fecha, no se queda la primera de las sueltas.
  const resto = lista.filter((e) => e !== actual);
  if (cambiada.fija) return ordenarHistorial([...resto.filter((e) => e.fija), cambiada, ...resto.filter((e) => !e.fija)]);
  const sueltas = [...resto.filter((e) => !e.fija), cambiada].sort((a, b) => b.cuando - a.cuando);
  return ordenarHistorial([...resto.filter((e) => e.fija), ...sueltas]);
}

const vaciarHistorial = (lista) => lista.filter((e) => e.fija);

// El historial por días, con las fijadas aparte arriba. Si todo es del mismo
// día y no hay fijadas, una cabecera sola no dice nada: sin grupos.
function gruposHistorial(lista, ahora = Date.now()) {
  const hoyIso = isoLocal(new Date(ahora));
  const grupos = [];
  for (const e of lista) {
    const clave = e.fija ? "fijas" : isoLocal(new Date(e.cuando));
    let grupo = grupos.at(-1);
    if (grupo?.clave !== clave) {
      grupo = { clave, titulo: e.fija ? tr("historial.fijadas") : nombreDia(clave, hoyIso), entradas: [] };
      grupos.push(grupo);
    }
    grupo.entradas.push(e);
  }
  return grupos.length === 1 && grupos[0].clave !== "fijas" ? [{ ...grupos[0], titulo: "" }] : grupos;
}

// La más reciente, que con las fijadas arriba ya no es la primera.
const ultimaConversion = (lista) => lista.reduce((u, e) => (!u || e.cuando > u.cuando ? e : u), null);

// Buscar en el historial: por código, por el nombre de la divisa en cualquiera
// de los dos idiomas ("yen", "dolar") o por la cantidad sin separadores
// ("1000" encuentra 1.000,00). Varias palabras tienen que estar todas.
function coincideConversion(e, palabra) {
  const cifras = palabra.replace(/[.,'\s]/g, "");
  if (/^\d+$/.test(cifras)) {
    return [e.cantidad, e.resultado].some((n) => String(Math.trunc(Math.abs(n))).includes(cifras));
  }
  return [e.from, e.to].some((code) => {
    const divisa = CURRENCIES.find((d) => d.code === code);
    return [code, divisa?.name, divisa?.en].some((t) => t && normalizar(t).includes(palabra));
  });
}

function filtrarHistorial(lista, consulta) {
  const palabras = normalizar(String(consulta ?? "").trim()).split(/\s+/).filter(Boolean);
  if (!palabras.length) return lista;
  return lista.filter((e) => palabras.every((p) => coincideConversion(e, p)));
}

// Lo que daría hoy una conversión de otro día, con la tasa de hoy. Las de hoy no,
// que la tasa es la misma. Por debajo de una décima es "igual", sin flecha.
const HOY_SERIAN_MINIMO = 0.001;

function conversionHoy(entrada, tasaHoy, ahora = Date.now()) {
  if (!esEntradaBuena(entrada) || !(tasaHoy > 0) || !(entrada.cantidad > 0) || !(entrada.resultado > 0)) return null;
  if (isoLocal(new Date(entrada.cuando)) >= isoLocal(new Date(ahora))) return null;
  const resultado = entrada.cantidad * tasaHoy;
  const cambio = resultado / entrada.resultado - 1;
  return { resultado, cambio, sentido: Math.abs(cambio) < HOY_SERIAN_MINIMO ? "igual" : cambio > 0 ? "sube" : "baja" };
}

// Sumar unas cuantas. Las que ya dieron tu divisa van con lo que dieron aquel
// día, que es lo que viste; las demás, a la tasa de hoy.
function sumarConversiones(entradas, to, tasas = {}) {
  let total = 0;
  let deHoy = 0;
  const sinTasa = [];
  for (const e of entradas) {
    if (e.to === to) total += e.resultado;
    else if (e.from === to) total += e.cantidad;
    else if (tasas[e.from] > 0) {
      total += e.cantidad * tasas[e.from];
      deHoy += 1;
    } else sinTasa.push(e);
  }
  return { n: entradas.length, total: Math.round(total * 100) / 100, to, deHoy, sinTasa: sinTasa.length };
}

// No llevan id: el par y la cantidad ya no se repiten, apuntarConversion se encarga.
function quitarConversion(lista, { from, to, cantidad }) {
  return lista.filter((e) => !(e.from === from && e.to === to && e.cantidad === cantidad));
}

// Los días van por calendario y no de 24 en 24 horas: lo de anoche a las once
// es "ayer" aunque sean las nueve de la mañana.
function haceCuanto(cuando, ahora = Date.now()) {
  const min = Math.floor((ahora - cuando) / 60000);
  if (min < 1) return tr("hace.ahora");
  if (min < 60) return tr("hace.min", { n: min });
  const dia = (t) => new Date(t).setHours(0, 0, 0, 0);
  const dias = Math.round((dia(ahora) - dia(cuando)) / 86400000);
  if (dias === 0) return tr("hace.horas", { n: Math.floor(min / 60) });
  if (dias === 1) return tr("hace.ayer");
  if (dias < 7) return tr("hace.dias", { n: dias });
  return fechaCorta(isoLocal(new Date(cuando)), new Date(ahora).getFullYear());
}

// Para darte cuenta de que se te ha pasado apuntar algo. Antes de una hora no
// lo digo: acabas de apuntar y no hay nada que recordar.
function ultimoDeHoy(gastos, ahora = Date.now()) {
  const hoyIso = isoLocal(new Date(ahora));
  // Las noches de hotel van a días que aún no han llegado: esas no cuentan.
  const deHoy = gastos.filter((g) => g.cuando <= ahora && isoLocal(new Date(g.cuando)) === hoyIso);
  if (deHoy.length === 0) return null;
  const ultimo = Math.max(...deHoy.map((g) => g.cuando));
  return ahora - ultimo >= 3600000 ? ultimo : null;
}

// Doscientos dan para un viaje largo comiendo fuera todos los días; más y el
// almacenamiento se llena de cafés de hace un año.
const GASTOS_MAX = 200;
const CONCEPTO_MAX = 40;

// Pocas y gordas: con más, elegir cuesta más que apuntar el gasto.
const CATEGORIAS = ["comida", "transporte", "alojamiento", "ocio", "compras", "otros"];
const CATEGORIA_POR_DEFECTO = "otros";

// Las tuyas, además de las seis: "Buceo", "Regalos". Tres como mucho, que con
// más el abanico no cabe en el popup. El gasto guarda el id y no el nombre,
// así cambiarle el nombre no toca ningún gasto.
const CATEGORIAS_PROPIAS_MAX = 3;
const NOMBRE_CATEGORIA_MAX = 14;
const ID_PROPIA = /^p-[a-z0-9]{1,16}$/;

// Vale por la forma y no por la lista: si el gasto llega antes que la lista
// (otra pestaña, una copia a medias), no lo mando a "otros" para siempre.
const esCategoria = (c) => CATEGORIAS.includes(c) || (typeof c === "string" && ID_PROPIA.test(c));

function leerCategoriasPropias(guardado) {
  if (!Array.isArray(guardado)) return [];
  const vistos = new Set();
  return guardado
    .filter((c) => c && ID_PROPIA.test(c.id) && !vistos.has(c.id) && vistos.add(c.id))
    .map((c) => ({ id: c.id, nombre: String(c.nombre ?? "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_CATEGORIA_MAX) }))
    .filter((c) => c.nombre)
    .slice(0, CATEGORIAS_PROPIAS_MAX);
}

// Como el idioma: cada página la pone al cargar, y los nombres salen de aquí.
let categoriasPropias = [];
function ponerCategoriasPropias(guardado) {
  categoriasPropias = leerCategoriasPropias(guardado);
  return categoriasPropias;
}

const todasCategorias = () => [...CATEGORIAS, ...categoriasPropias.map((c) => c.id)];
const propia = (c) => categoriasPropias.find((p) => p.id === c);

// La que ya no está sale como "Otros", que es donde acabaría.
function nombreCategoria(c) {
  if (CATEGORIAS.includes(c)) return tr(`cat.${c}`);
  return propia(c)?.nombre ?? tr(`cat.${CATEGORIA_POR_DEFECTO}`);
}

const emojiCategoria = (c) => EMOJI_CATEGORIA[c] ?? (propia(c) ? "🏷️" : EMOJI_CATEGORIA[CATEGORIA_POR_DEFECTO]);

// Si ya hay una que se llama igual, sea tuya o de las seis, no hace falta otra.
function crearCategoriaPropia(lista, { id, nombre }) {
  const actuales = leerCategoriasPropias(lista);
  const [nueva] = leerCategoriasPropias([{ id, nombre }]);
  if (!nueva || actuales.length >= CATEGORIAS_PROPIAS_MAX || actuales.some((c) => c.id === id)) return actuales;
  const clave = normalizar(nueva.nombre);
  const repetida = actuales.some((c) => normalizar(c.nombre) === clave) || CATEGORIAS.some((c) => normalizar(tr(`cat.${c}`)) === clave);
  return repetida ? actuales : [...actuales, nueva];
}

const quitarCategoriaPropia = (lista, id) => leerCategoriasPropias(lista).filter((c) => c.id !== id);

// Al quitar una, sus gastos, sus pendientes y su tope pasan a "otros", en
// todos los viajes, también los archivados. Si "otros" ya tenía tope, se suman.
function sinCategoria(viajes, id) {
  const cambiar = (v) => {
    const gastos = v.gastos.map((g) => (g.categoria === id ? { ...g, categoria: CATEGORIA_POR_DEFECTO } : g));
    const pendientes = v.pendientes?.map((p) => (p.categoria === id ? { ...p, categoria: CATEGORIA_POR_DEFECTO } : p));
    const empresa = v.empresa?.map((g) => (g.categoria === id ? { ...g, categoria: CATEGORIA_POR_DEFECTO } : g));
    let presupuesto = v.presupuesto;
    const tope = presupuesto?.categorias?.[id];
    if (tope) {
      const { [id]: _, ...resto } = presupuesto.categorias;
      const categorias = { ...resto, [CATEGORIA_POR_DEFECTO]: (resto[CATEGORIA_POR_DEFECTO] ?? 0) + tope };
      presupuesto = { ...presupuesto, categorias };
    }
    return { ...v, gastos, presupuesto, ...(pendientes ? { pendientes } : {}), ...(empresa ? { empresa } : {}) };
  };
  const nuevos = { ...viajes, lista: viajes.lista.map(cambiar) };
  return viajes.archivados ? { ...nuevos, archivados: viajes.archivados.map(cambiar) } : nuevos;
}

// El transporte va antes que la comida para que "barco" no se quede en "bar".
// Las raíces cortas van con \b detrás, que si no "bar" se comía "barato".
const PISTAS_CATEGORIA = [
  ["transporte", /\b(taxi|uber|cabify|bolt|lyft|metro\b|bus\b|autobus|tren|train|vuelo|avion|flight|barco|ferry|gasolina|fuel|parking|aparcamiento|peaje|toll|bici|bike|alquiler de coche|car rental)/],
  ["alojamiento", /\b(hotel|hostal|hostel|airbnb|apartamento|alojamiento|booking|motel|camping|habitacion|room\b)/],
  ["comida", /\b(cena|comida|almuerzo|desayuno|cafe|restaurante|bar\b|tapas|cerveza|vino|pizza|super\b|supermercado|helado|menu|dinner|lunch|breakfast|coffee|food|restaurant|beer|wine|groceries|snack|brunch)/],
  ["ocio", /\b(museo|museum|entrada|ticket|concierto|concert|cine|cinema|tour|excursion|parque|park|teatro|theat|discoteca|club|espectaculo|show\b|visita)/],
  ["compras", /\b(tienda|compra|ropa|regalo|souvenir|recuerdo|shop|gift|clothes|zapat|shoes|farmacia|pharmacy|mercado|market)/],
];

function adivinarCategoria(concepto) {
  const texto = normalizar(String(concepto ?? ""));
  return PISTAS_CATEGORIA.find(([, patron]) => patron.test(texto))?.[0] ?? null;
}

// Los ejemplos de la lista vacía, de un texto "Café|Metro|Museo". Cada uno con
// la categoría que le pondría yo, que es la que sale al pulsarlo.
function ejemplosDeGasto(texto) {
  return String(texto ?? "")
    .split("|")
    .map((c) => c.trim())
    .filter(Boolean)
    .slice(0, 3)
    .map((concepto) => ({ concepto, categoria: adivinarCategoria(concepto) ?? CATEGORIA_POR_DEFECTO }));
}

// Los conceptos que ya has usado: el más repetido primero y, si empatan, el
// último. Me quedo con la categoría del último, que si la cambiaste a mano es esa.
function conceptosUsados(gastos) {
  return contarConceptos(gastos).map(({ concepto, categoria }) => ({ concepto, categoria }));
}

function contarConceptos(gastos) {
  const vistos = new Map();
  for (const g of gastos) {
    const concepto = limpiarConcepto(g.concepto);
    if (!concepto) continue;
    const clave = normalizar(concepto);
    const visto = vistos.get(clave);
    if (!visto) vistos.set(clave, { concepto, categoria: g.categoria, veces: 1, cuando: g.cuando });
    else {
      visto.veces += 1;
      if (g.cuando > visto.cuando) Object.assign(visto, { concepto, categoria: g.categoria, cuando: g.cuando });
    }
  }
  return [...vistos.values()]
    .sort((a, b) => b.veces - a.veces || b.cuando - a.cuando)
    .map(({ concepto, categoria, veces }) => ({ concepto, categoria: categoriaBuena(categoria), veces }));
}

// Los de siempre, para ponerlos con un clic con el campo aún vacío. Desde dos
// veces, que uno suelto no es costumbre; las noches repartidas no cuentan.
const FRECUENTES_MAX = 4;
function conceptosFrecuentes(gastos, max = FRECUENTES_MAX) {
  return contarConceptos(gastos.filter((g) => !/^\d+\/\d+(?: ·|$)/.test(g.concepto ?? "")))
    .filter((c) => c.veces >= 2)
    .slice(0, max)
    .map(({ concepto, categoria }) => ({ concepto, categoria }));
}

// Con una letra sola saldría siempre lo mismo, así que espero a la segunda.
function completarConcepto(texto, usados) {
  const escrito = String(texto ?? "");
  if (escrito.trim().length < 2) return null;
  const clave = normalizar(escrito);
  const hallado = usados.find((u) => u.concepto.length > escrito.length && normalizar(u.concepto).startsWith(clave));
  if (!hallado) return null;
  return { ...hallado, resto: hallado.concepto.slice(escrito.length) };
}

// En efectivo ya cambiaste antes en la casa de cambio: el banco no cobra nada.
// Los de antes no lo dicen, y llevan la comisión dentro, así que son con tarjeta.
const PAGOS = ["tarjeta", "efectivo"];
const PAGO_POR_DEFECTO = "tarjeta";
const leerPago = (pago) => (PAGOS.includes(pago) ? pago : PAGO_POR_DEFECTO);
const comisionDelPago = (pago, comision) => (pago === "efectivo" ? 0 : comision);

// Una tarjeta es un nombre y su comisión, y la elegida es la que tiene la comisión
// puesta: así la web, la barra y los gastos siguen leyendo un solo número.
const TARJETAS_MAX = 4;
const NOMBRE_TARJETA_MAX = 14;

// Lo que te devuelve la tarjeta de lo que pagas. Más de un 10 % no lo da nadie:
// es que te has equivocado de campo.
const CASHBACK_MAX = 10;

// Dos al mismo porcentaje no: serían la misma cuenta y no sabría cuál llevas.
function anadirTarjeta(lista, nombre, comision, devuelve = 0) {
  const limpio = String(nombre ?? "").replace(/\s+/g, " ").trim().slice(0, NOMBRE_TARJETA_MAX);
  if (!limpio || typeof comision !== "number" || !(comision >= 0 && comision <= COMISION_MAX) || lista.length >= TARJETAS_MAX) return null;
  const vuelta = devuelve ?? 0;
  if (typeof vuelta !== "number" || !(vuelta >= 0 && vuelta <= CASHBACK_MAX)) return null;
  const pct = redondearComision(comision);
  if (lista.some((t) => t.comision === pct || normalizar(t.nombre) === normalizar(limpio))) return null;
  return [...lista, { nombre: limpio, comision: pct, ...(vuelta > 0 ? { devuelve: redondearComision(vuelta) } : {}) }];
}

function leerTarjetas(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado.reduce((lista, t) => anadirTarjeta(lista, t?.nombre, t?.comision, t?.devuelve) ?? lista, []);
}

// Lo que te cuesta de verdad cada euro de allí: la comisión encima y lo que te
// devuelven, quitado de todo lo que pagas, comisión incluida.
const costeTarjeta = (comision, devuelve = 0) => (1 + comision / 100) * (1 - devuelve / 100);

const quitarTarjeta = (lista, nombre) => lista.filter((t) => t.nombre !== nombre);

const tarjetaActual = (lista, comision) => lista.find((t) => t.comision === comision) ?? null;

// Con menos de dos, tarjeta y efectivo como siempre. Con la comisión puesta a
// mano no hay ninguna elegida, y empieza por la primera.
function siguientePago({ pago, comision }, tarjetas) {
  if (tarjetas.length < 2) return { pago: pago === "efectivo" ? "tarjeta" : "efectivo", comision };
  if (pago === "efectivo") return { pago: "tarjeta", comision: tarjetas[0].comision };
  const i = tarjetas.findIndex((t) => t.comision === comision);
  return i === tarjetas.length - 1 ? { pago: "efectivo", comision } : { pago: "tarjeta", comision: tarjetas[i + 1].comision };
}

// Por menos de un céntimo no merece la pena decir nada. Con cashback, la que
// más cobra puede salir la mejor.
function mejorTarjeta(tarjetas, comision, base) {
  if (tarjetas.length < 2 || !(base > 0)) return null;
  const coste = (t) => costeTarjeta(t.comision, t.devuelve);
  const tarjeta = tarjetas.reduce((mejor, t) => (coste(t) < coste(mejor) ? t : mejor));
  const ahora = tarjetaActual(tarjetas, comision);
  const ahorro = Math.round(base * (costeTarjeta(comision, ahora?.devuelve) - coste(tarjeta)) * 100) / 100;
  return ahorro >= 0.01 ? { tarjeta, ahorro } : null;
}

const categoriaBuena = (c) => (esCategoria(c) ? c : CATEGORIA_POR_DEFECTO);

const esGastoBueno = (g) => Boolean(g) && typeof g.id === "string" && isValidCode(g.from) && isValidCode(g.to)
  // Las devoluciones van en negativo, las dos cifras a la vez.
  && Number.isFinite(g.cantidad) && Number.isFinite(g.valor) && (g.cantidad > 0 ? g.valor >= 0 : g.cantidad < 0 && g.valor <= 0)
  && Number.isFinite(g.cuando) && typeof g.concepto === "string";

// El valor se guarda ya convertido, con la tasa y la comisión de ese día. Si lo
// calculara al enseñarlo, el cambio de hoy me movería lo que gasté hace una semana.
const limpiarConcepto = (concepto) => String(concepto ?? "").replace(/\s+/g, " ").trim().slice(0, CONCEPTO_MAX);

// Quién lo pagó, por su sitio en la lista de gente del viaje. El 0 eres tú y
// no lo guardo: así los gastos de antes y los tuyos quedan como estaban.
const leerPagador = (p) => (Number.isInteger(p) && p > 0 && p < PERSONAS_MAX ? p : 0);

// Lo pagado con el bote no es de nadie: lo pusisteis entre todos antes.
const BOTE = "bote";
const esDelBote = (g) => g?.pagador === BOTE;
const pagadorGuardado = (p) => (p === BOTE ? BOTE : leerPagador(p));

// La cena que pagáis entre dos: lo que puso cada uno, en la divisa de allí. En
// pagador va el que más puso, y así lo que solo mira eso sigue valiendo.
function leerPusieron(pusieron) {
  if (!pusieron || typeof pusieron !== "object" || Array.isArray(pusieron)) return null;
  const buenos = Object.entries(pusieron)
    .map(([i, v]) => [Number(i), Math.round(v * 100) / 100])
    .filter(([i, v]) => Number.isInteger(i) && i >= 0 && i < PERSONAS_MAX && Number.isFinite(v) && v > 0);
  return buenos.length > 1 ? Object.fromEntries(buenos) : null;
}

// Con la gente de ahora: lo del que ya no está pasa a ser tuyo, como siempre.
function pusieronDe(gasto, personas) {
  const n = leerPersonas(personas);
  const guardado = leerPusieron(gasto.pusieron);
  if (!guardado || esDelBote(gasto)) return null;
  const ahora = {};
  for (const [i, v] of Object.entries(guardado)) {
    const quien = Number(i) < n ? Number(i) : 0;
    ahora[quien] = (ahora[quien] ?? 0) + v;
  }
  return Object.keys(ahora).length > 1 ? ahora : null;
}

// Va por proporción y no por la cifra: si luego corriges el importe, sigue cuadrando.
function pagadoPor(gasto, personas) {
  if (esDelBote(gasto)) return [];
  const n = leerPersonas(personas);
  const centimos = Math.round(gasto.valor * 100);
  const pusieron = pusieronDe(gasto, n);
  if (!pusieron) {
    const quien = leerPagador(gasto.pagador);
    return [{ i: quien < n ? quien : 0, centimos }];
  }
  const quienes = Object.keys(pusieron).map(Number);
  return repartirPorPartes(centimos, quienes.map((i) => Math.round(pusieron[i] * 100))).map((c, k) => ({ i: quienes[k], centimos: c }));
}

// Lo que salió de tu bolsillo, de 0 a 1.
function miParteDelPago(gasto) {
  const pusieron = leerPusieron(gasto.pusieron);
  if (!pusieron) return gasto.pagador ? 0 : 1;
  return (pusieron[0] ?? 0) / Object.values(pusieron).reduce((a, b) => a + b, 0);
}

function cambiarPago(gastos, id, pagan) {
  const gasto = gastos.find((g) => g.id === id);
  const quienes = Object.entries(pagan ?? {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  if (!gasto || !quienes.length) return gastos;
  const pusieron = leerPusieron(pagan);
  const pagador = leerPagador(Number(quienes[0][0]));
  if (pagador === leerPagador(gasto.pagador) && JSON.stringify(pusieron) === JSON.stringify(leerPusieron(gasto.pusieron))) return gastos;
  return gastos.map((g) => {
    if (g.id !== id) return g;
    const { pagador: _, pusieron: __, ...resto } = g;
    return { ...resto, ...(pagador ? { pagador } : {}), ...(pusieron ? { pusieron } : {}) };
  });
}

// "Pagaron Ana 5.000 y tú 3.000 JPY", con lo que suman ahora.
function frasePusieron(gasto, personas, gente) {
  const pusieron = pusieronDe(gasto, personas);
  if (!pusieron) return "";
  const suma = Object.values(pusieron).reduce((a, b) => a + b, 0);
  const cifra = (v) => {
    const n = Math.round((v / suma) * Math.abs(gasto.cantidad) * 100) / 100;
    return numeros({ minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
  };
  const quienes = Object.keys(pusieron).map(Number);
  const orden = [...quienes.filter((i) => i !== 0), ...quienes.filter((i) => i === 0)];
  const lista = orden.map((i) => `${i === 0 ? tr("entre.tu") : nombrePersona(gente, i)} ${cifra(pusieron[i])}`);
  return tr("pusieron.fila", { lista: new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(lista), divisa: gasto.from });
}

// Quiénes entran en un gasto, cuando no sois todos: el museo de dos de los
// cuatro. Sin esto, entran todos, que es lo que traen los de antes.
function leerEntre(entre) {
  if (!Array.isArray(entre)) return null;
  const buenos = [...new Set(entre.filter((i) => Number.isInteger(i) && i >= 0 && i < PERSONAS_MAX))].sort((a, b) => a - b);
  return buenos.length ? buenos : null;
}

// Con la gente de ahora. Igual que con el pagador, el que ya no está cuenta
// como tú, y si al final entran todos es como no decir nada.
function entreDe(gasto, personas) {
  const n = leerPersonas(personas);
  const entre = leerEntre(gasto.entre);
  if (!entre) return null;
  const ahora = [...new Set(entre.map((i) => (i < n ? i : 0)))];
  return ahora.length < n ? ahora : null;
}

// Lo que cuenta cada uno en un gasto: la pareja, 2; el niño, ½. Solo guardo a
// quien no cuenta 1, así los gastos de antes no cambian.
const PARTES_VALIDAS = [1, 2, 3, 0.5];

function leerPartes(partes) {
  if (!partes || typeof partes !== "object" || Array.isArray(partes)) return null;
  const buenas = Object.entries(partes).filter(([i, p]) => {
    const quien = Number(i);
    return Number.isInteger(quien) && quien >= 0 && quien < PERSONAS_MAX && p !== 1 && PARTES_VALIDAS.includes(p);
  });
  return buenas.length ? Object.fromEntries(buenas) : null;
}

const quienesEntran = (gasto, n) => entreDe(gasto, n) ?? [...Array(n).keys()];

// Si todos cuentan lo mismo, aunque sea 2, es a partes iguales.
function partesDe(gasto, personas) {
  const n = leerPersonas(personas);
  const guardadas = leerPartes(gasto.partes);
  if (!guardadas) return null;
  const entran = quienesEntran(gasto, n);
  if (new Set(entran.map((i) => guardadas[i] ?? 1)).size < 2) return null;
  return Object.fromEntries(entran.filter((i) => guardadas[i]).map((i) => [i, guardadas[i]]));
}

const esRepartoDesigual = (gasto, n) => Boolean(entreDe(gasto, n) || partesDe(gasto, n));

const textoParte = (p) => (p === 0.5 ? "½" : String(p));

// "Solo Ana y tú": tú al final, que es como se dice.
function fraseEntre(entre, gente, partes = null, todos = false) {
  const conParte = (i, nombre) => (partes?.[i] ? `${nombre} ×${textoParte(partes[i])}` : nombre);
  const nombres = entre.filter((i) => i !== 0).map((i) => conParte(i, nombrePersona(gente, i)));
  if (entre.includes(0)) nombres.push(conParte(0, tr("entre.tu")));
  const lista = new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(nombres);
  return todos ? lista : tr("entre.solo", { nombres: lista });
}

function cambiarEntre(gastos, id, entre, personas, partes = null) {
  const gasto = gastos.find((g) => g.id === id);
  if (!gasto) return gastos;
  const nuevo = entreDe({ entre }, personas);
  const nuevas = partesDe({ entre, partes }, personas);
  if (String(nuevo) === String(entreDe(gasto, personas))
    && JSON.stringify(nuevas) === JSON.stringify(partesDe(gasto, personas))) return gastos;
  return gastos.map((g) => {
    if (g.id !== id) return g;
    const { entre: _, partes: __, ...resto } = g;
    return { ...resto, ...(nuevo ? { entre: nuevo } : {}), ...(nuevas ? { partes: nuevas } : {}) };
  });
}

// Lo que no cabe en el concepto: "pagó Ana", "pedir factura". Una línea.
const NOTA_MAX = 80;
const limpiarNota = (nota) => String(nota ?? "").replace(/\s+/g, " ").trim().slice(0, NOTA_MAX);

// La parte de propina que lleva el gasto, en la divisa de allí: la cuenta que
// apuntas desde el tique va con la suya dentro.
const leerPropinaGasto = (p, cantidad) => (Number.isFinite(p) && p > 0 && cantidad > 0 && p <= cantidad ? Math.round(p * 100) / 100 : 0);

function crearGasto({ id, from, to, cantidad, valor, concepto = "", cuando, categoria, pago, comision, pagador, pusieron, fijo, nota, entre, partes, propina }) {
  // Al céntimo: con la comisión salía 90,5148 y en el CSV se veía la cola.
  const gasto = {
    id, from, to, cantidad, cuando,
    valor: Number.isFinite(valor) ? Math.round(valor * 100) / 100 : valor,
    concepto: limpiarConcepto(concepto),
    categoria: categoriaBuena(categoria),
    pago: leerPago(pago),
    comision: leerComision(comision),
  };
  if (pagadorGuardado(pagador)) gasto.pagador = pagadorGuardado(pagador);
  if (leerPusieron(pusieron)) gasto.pusieron = leerPusieron(pusieron);
  if (fijo === true) gasto.fijo = true;
  if (limpiarNota(nota)) gasto.nota = limpiarNota(nota);
  if (leerEntre(entre)) gasto.entre = leerEntre(entre);
  if (leerPartes(partes)) gasto.partes = leerPartes(partes);
  if (leerPropinaGasto(propina, cantidad)) gasto.propina = leerPropinaGasto(propina, cantidad);
  return esGastoBueno(gasto) && from !== to ? gasto : null;
}

const esDevolucion = (g) => g.cantidad < 0;

// Las propinas del viaje: la parte de propina de lo que apuntaste desde el
// tique, y entero lo que se llama "propina" o "tip" (la del guía, la del hotel).
const ES_PROPINA = /(^|[\s#])(propinas?|tips?|gratuity|trinkgeld|pourboire)($|[\s.,!])/i;

function propinasDelViaje(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  let total = 0;
  let n = 0;
  for (const g of gastos) {
    if (g.to !== principal.to || g.cantidad <= 0) continue;
    const parte = g.propina > 0 ? g.valor * Math.min(g.propina / g.cantidad, 1)
      : ES_PROPINA.test(g.concepto ?? "") ? g.valor : 0;
    if (parte <= 0) continue;
    total += parte;
    n += 1;
  }
  if (!n) return null;
  return { total: Math.round(total * 100) / 100, to: principal.to, n, peso: principal.total > 0 ? total / principal.total : 0 };
}

// El viaje en lo que tienes que trabajar para pagarlo. Solo si el sueldo va en
// la divisa del total: pasarlo con la tasa de hoy mezclaría el cambio de dos días.
function trabajoDelViaje(gastos, hora) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal || !(principal.total > 0)) return null;
  const min = enHoras(hora, [{ valor: principal.total, divisa: principal.to }]);
  return min === null ? null : { min, total: principal.total, to: principal.to };
}

// Lo que te devuelven: la compra que llevas a la tienda, la fianza del piso. Va
// en negativo, así resta del total, del día y de su categoría sin tocar nada
// más. Al cambio de aquel día pero sin la comisión, que el banco no la devuelve.
function devolucionDe(gasto, { id, cuando }) {
  if (!esGastoBueno(gasto) || !(gasto.cantidad > 0)) return null;
  const sinComision = gasto.valor / (1 + leerComision(gasto.comision) / 100);
  const devuelto = crearGasto({
    id, cuando, from: gasto.from, to: gasto.to, cantidad: -gasto.cantidad, valor: -sinComision,
    concepto: gasto.concepto, categoria: gasto.categoria, pago: gasto.pago, comision: 0, pagador: gasto.pagador, pusieron: gasto.pusieron, entre: gasto.entre, partes: gasto.partes,
  });
  return devuelto && Number.isFinite(gasto.alBce) ? { ...devuelto, alBce: -gasto.alBce } : devuelto;
}

function leerGastos(guardado) {
  if (!Array.isArray(guardado)) return [];
  // Los de antes de las categorías no traen ninguna: la saco del concepto, como
  // al apuntarlos, y si no dice nada van a "otros".
  return guardado.filter(esGastoBueno).slice(0, GASTOS_MAX).map(({ pagador, pusieron, fijo, nota, entre, partes, alBce, mixto, trozo, vale, cobrado, propina, reembolsado, ...g }) => ({
    ...g,
    categoria: esCategoria(g.categoria) ? g.categoria : adivinarCategoria(g.concepto) ?? CATEGORIA_POR_DEFECTO,
    pago: leerPago(g.pago),
    // Los de antes no la guardaban: ya va dentro del valor y no sé cuánta era.
    comision: leerComision(g.comision),
    ...(pagadorGuardado(pagador) ? { pagador: pagadorGuardado(pagador) } : {}),
    ...(leerPusieron(pusieron) ? { pusieron: leerPusieron(pusieron) } : {}),
    ...(fijo === true ? { fijo: true } : {}),
    ...(typeof nota === "string" && limpiarNota(nota) ? { nota: limpiarNota(nota) } : {}),
    ...(leerEntre(entre) ? { entre: leerEntre(entre) } : {}),
    ...(leerPartes(partes) ? { partes: leerPartes(partes) } : {}),
    ...(leerPropinaGasto(propina, g.cantidad) ? { propina: leerPropinaGasto(propina, g.cantidad) } : {}),
    ...(Number.isFinite(alBce) && Math.sign(alBce) === Math.sign(g.valor) ? { alBce } : {}),
    ...(typeof mixto === "string" && mixto ? { mixto } : {}),
    ...(typeof trozo === "string" && trozo ? { trozo } : {}),
    ...(VALES.includes(vale) ? { vale } : {}),
    ...(cobrado === true && g.pago === "tarjeta" ? { cobrado: true } : {}),
    ...(Number.isFinite(reembolsado) && reembolsado > 0 ? { reembolsado } : {}),
  }));
}

// En qué se va el dinero, solo en la divisa que más suma: mezclar euros con
// dólares en los mismos porcentajes no tiene sentido.
function desglose(gastos) {
  const [principal] = sumarPorDivisa(gastos);
  if (!principal || principal.total <= 0) return [];
  const totales = new Map();
  for (const g of gastos) {
    if (g.to === principal.to) totales.set(g.categoria, (totales.get(g.categoria) ?? 0) + g.valor);
  }
  return [...totales]
    .map(([categoria, total]) => ({ categoria, total, fraccion: total / principal.total, to: principal.to }))
    .filter((d) => d.total > 0)
    .sort((a, b) => b.total - a.total);
}

// Los arcos del rosco, en fracciones de vuelta. Una rayita entre trozo y trozo
// para que se distingan, pero a los muy finos no se la quito: se comería el arco.
const ROSCO_HUECO = 0.012;
function arcosRosco(trozos) {
  const buenos = (Array.isArray(trozos) ? trozos : []).filter((t) => t.fraccion > 0);
  const total = buenos.reduce((s, t) => s + t.fraccion, 0);
  if (!total) return [];
  const hueco = buenos.length > 1 ? ROSCO_HUECO : 0;
  let desde = 0;
  return buenos.map((t) => {
    const parte = t.fraccion / total;
    const arco = { categoria: t.categoria, desde, hasta: desde + Math.max(parte - hueco, parte / 2) };
    desde += parte;
    return arco;
  });
}

function apuntarGasto(lista, gasto) {
  if (!esGastoBueno(gasto)) return lista;
  return [gasto, ...lista].slice(0, GASTOS_MAX);
}

// El hotel de cinco noches, uno por noche desde el día que lo pagas. Si no,
// ese día parecería carísimo y la media y la corona se volverían locas.
const NOCHES_MAX = 30;

// Los céntimos que no se reparten justos van a la primera noche: así la suma
// es exacta y no aparece ni se pierde un céntimo.
function repartirCentimos(total, n) {
  const centimos = Math.round(total * 100);
  const base = Math.floor(centimos / n);
  return Array.from({ length: n }, (_, i) => (base + (i < centimos - base * n ? 1 : 0)) / 100);
}

// En céntimos enteros. Los que sobran van a quien más decimales perdió, y si
// empatan, al primero: con todos a 1 sale lo mismo que repartirCentimos.
function repartirPorPartes(centimos, pesos) {
  // Por dos para que el ½ también sea un entero y no se cuelen decimales.
  const enteros = pesos.map((p) => p * 2);
  const suma = enteros.reduce((a, b) => a + b, 0);
  const base = enteros.map((p) => Math.floor((centimos * p) / suma));
  const sobran = centimos - base.reduce((a, b) => a + b, 0);
  const orden = enteros.map((p, i) => ({ i, resto: centimos * p - base[i] * suma }))
    .sort((a, b) => b.resto - a.resto || a.i - b.i);
  orden.slice(0, sobran).forEach(({ i }) => { base[i] += 1; });
  return base;
}

function repartirNoches(gasto, noches) {
  if (!esGastoBueno(gasto) || esDevolucion(gasto) || !Number.isInteger(noches) || noches < 2 || noches > NOCHES_MAX) return [gasto];
  const cantidades = repartirCentimos(gasto.cantidad, noches);
  const valores = repartirCentimos(gasto.valor, noches);
  const alBce = Number.isFinite(gasto.alBce) ? repartirCentimos(gasto.alBce, noches) : null;
  const antes = new Date(gasto.cuando);
  return cantidades.map((cantidad, i) => {
    // La noche delante: el concepto se corta por la derecha en la lista.
    const marca = `${i + 1}/${noches}`;
    return {
      ...gasto,
      id: `${gasto.id}-${i + 1}`,
      cantidad,
      valor: valores[i],
      ...(alBce ? { alBce: alBce[i] } : {}),
      concepto: gasto.concepto ? `${marca} · ${gasto.concepto}`.slice(0, CONCEPTO_MAX) : marca,
      // Con la fecha local y no sumando milisegundos: el día del cambio de hora tiene 23 horas.
      cuando: new Date(antes.getFullYear(), antes.getMonth(), antes.getDate() + i,
        antes.getHours(), antes.getMinutes(), antes.getSeconds(), antes.getMilliseconds()).getTime(),
    };
  });
}

// Lo que se paga una vez y se usa varios días: el coche, el abono del metro, el
// forfait o la eSIM. Por el concepto, que la categoría no basta: un taxi
// también es transporte y no tiene sentido repartirlo.
const PISTAS_POR_DIAS = /\b(alquiler|rent|rental|coche|car\b|moto\b|scooter|bici|bike|abono|pase\b|pass\b|forfait|bono\b|semanal|mensual|weekly|monthly|sim\b|esim|e-sim|wifi|roaming)/;

// "noches" para el alojamiento, como siempre; "dias" para lo demás que dura.
function repartoPorDias(categoria, concepto) {
  if (categoria === "alojamiento") return "noches";
  return PISTAS_POR_DIAS.test(normalizar(String(concepto ?? ""))) ? "dias" : null;
}

function apuntarNoches(lista, noches) {
  const buenas = noches.filter(esGastoBueno);
  if (buenas.length === 0) return lista;
  return [...buenas, ...lista].sort((x, y) => y.cuando - x.cuando).slice(0, GASTOS_MAX);
}

// Lo que sabes que vas a pagar y aún no: el hotel que se paga al salir, la
// cena ya reservada. Va con lo que valía al apuntarlo, y al pagarlo pasa a
// gasto con la tasa y la comisión de ese día.
const PENDIENTES_MAX = 30;

// El día que toca pagarlo. Es opcional: los de antes no lo traen.
const leerVence = (vence) => (esIso(vence) && isoLocal(new Date(`${vence}T12:00:00`)) === vence ? vence : null);

function leerPendientes(guardado) {
  return leerGastos(guardado).filter((p) => p.cantidad > 0).slice(0, PENDIENTES_MAX)
    .map(({ vence, ...p }) => (leerVence(vence) ? { ...p, vence } : p));
}

function apuntarPendiente(lista, pendiente) {
  const buenos = leerPendientes(lista);
  if (!pendiente || !(pendiente.cantidad > 0) || buenos.length >= PENDIENTES_MAX || buenos.some((p) => p.id === pendiente.id)) return buenos;
  return [...buenos, pendiente];
}

const quitarPendiente = (lista, id) => leerPendientes(lista).filter((p) => p.id !== id);

const totalPendiente = (lista, to) => leerPendientes(lista).filter((p) => p.to === to).reduce((suma, p) => suma + p.valor, 0);

// Lo pendiente se guarda con la tasa del día en que lo apuntas, pero lo pagarás
// con la del día que toque. Cuánto vale hoy y, con lo que suele moverse el par
// en un mes (el ± del gráfico), cuánto te puede bailar. Solo lo del par que
// tienes puesto, que es la tasa que tengo.
function exposicionPendientes(lista, { from, to, rate, pct = null }) {
  if (from === to || !(rate > 0)) return null;
  const suyos = leerPendientes(lista).filter((p) => p.from === from && p.to === to);
  if (suyos.length === 0) return null;
  const cantidad = suyos.reduce((suma, p) => suma + p.cantidad, 0);
  const apuntado = suyos.reduce((suma, p) => suma + p.valor, 0);
  const hoy = cantidad * rate;
  return { from, to, cantidad, apuntado, hoy, diferencia: hoy - apuntado, baila: pct > 0 ? hoy * pct : null };
}

// La cifra y su divisa juntas, que en el panel "EUR" se quedaba solo en otra línea.
function textoExposicion(r) {
  if (!r) return null;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const diferencia = Math.round(r.diferencia * 100) / 100;
  const hoy = tr(diferencia === 0 ? "pendientes.hoyIgual" : diferencia > 0 ? "pendientes.hoyMas" : "pendientes.hoyMenos", {
    hoy: `${dinero.format(r.hoy)}\u00a0${r.to}`,
    diferencia: dinero.format(Math.abs(diferencia)),
  });
  const baila = r.baila === null ? "" : tr("pendientes.baila", { from: r.from, baila: `${dinero.format(r.baila)}\u00a0${r.to}` });
  return { hoy, baila };
}

// Como un gasto, con la categoría sacada del concepto. Sin comisión: esa se
// pone al pagarlo, que es cuando el banco la cobra.
function crearPendiente({ id, from, to, cantidad, valor, concepto = "", cuando, vence }) {
  if (!(cantidad > 0)) return null;
  const pendiente = crearGasto({ id, from, to, cantidad, valor, concepto, cuando, categoria: adivinarCategoria(limpiarConcepto(concepto)) ?? CATEGORIA_POR_DEFECTO });
  return pendiente && leerVence(vence) ? { ...pendiente, vence } : pendiente;
}

const pagarPendiente = (pendiente, opciones) => repetirGasto(pendiente, opciones);

// Con la fecha vacía se la quita: es lo que manda el "Borrar" del calendario.
function cambiarVence(lista, id, vence) {
  return leerPendientes(lista).map(({ vence: antes, ...p }) => {
    const dia = p.id === id ? leerVence(vence) : antes;
    return dia ? { ...p, vence: dia } : p;
  });
}

// La fianza del coche o del hotel: te la bloquean en la tarjeta pero no la has
// gastado, así que no cuenta en nada. Si se la quedan, pasa a gasto.
const RETENCIONES_MAX = 10;
// Los bancos suelen soltarlas en una semana o poco más. A los diez días hay que reclamar.
const RETENCION_DIAS = 10;

const leerRetenciones = (guardado) => leerGastos(guardado).filter((r) => r.cantidad > 0).slice(0, RETENCIONES_MAX);

function crearRetencion({ id, from, to, cantidad, valor, concepto = "", cuando }) {
  if (!(cantidad > 0)) return null;
  return crearGasto({ id, from, to, cantidad, valor, concepto, cuando, categoria: adivinarCategoria(limpiarConcepto(concepto)) ?? CATEGORIA_POR_DEFECTO });
}

function apuntarRetencion(lista, retencion) {
  const buenas = leerRetenciones(lista);
  if (!retencion || !(retencion.cantidad > 0) || buenas.length >= RETENCIONES_MAX || buenas.some((r) => r.id === retencion.id)) return buenas;
  return [...buenas, retencion];
}

const quitarRetencion = (lista, id) => leerRetenciones(lista).filter((r) => r.id !== id);

const totalRetenido = (lista, to) => leerRetenciones(lista).filter((r) => r.to === to).reduce((suma, r) => suma + r.valor, 0);

const diasRetenida = (r, ahora = new Date()) => diasHasta(isoLocal(ahora), isoLocal(new Date(r.cuando))) - 1;

const retencionAtascada = (r, ahora = new Date()) => diasRetenida(r, ahora) >= RETENCION_DIAS;

// Se la han quedado: va como gasto de hoy, con la tasa y la comisión de ahora.
const cobrarRetencion = (retencion, opciones) => repetirGasto(retencion, opciones);

// Un aviso por fianza, no uno al día: con uno basta para acordarse de reclamar.
function tocaRetenciones(viajes, avisados, ahora = new Date()) {
  if (ahora.getHours() < PENDIENTE_HORA) return null;
  const ya = new Set(Array.isArray(avisados) ? avisados : []);
  for (const viaje of viajes?.lista ?? []) {
    const atascadas = leerRetenciones(viaje.retenciones).filter((r) => retencionAtascada(r, ahora) && !ya.has(r.id));
    if (atascadas.length) return { viaje, atascadas };
  }
  return null;
}

function avisadasRetenciones(avisados, viajes, atascadas) {
  const vivas = new Set((viajes?.lista ?? []).flatMap((v) => leerRetenciones(v.retenciones).map((r) => r.id)));
  return [...new Set([...(Array.isArray(avisados) ? avisados : []).filter((id) => vivas.has(id)), ...atascadas.map((r) => r.id)])];
}

function mensajeRetenciones({ viaje, atascadas }, ahora = new Date()) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const [r] = atascadas;
  const importe = (x) => `${dinero.format(x.cantidad)} ${x.from}`;
  const cuerpo = atascadas.length === 1
    ? tr("retenciones.aviso.cuerpo", { importe: importe(r), dias: diasRetenida(r, ahora) })
    : atascadas.map((x) => `${x.concepto || tr("gastos.sinConcepto")} · ${importe(x)}`).join(", ");
  return {
    titulo: atascadas.length === 1 ? tr("retenciones.aviso.uno", { concepto: r.concepto || tr("gastos.sinConcepto") }) : tr("retenciones.aviso.varias", { n: atascadas.length }),
    cuerpo: viaje.nombre ? tr("pendientes.aviso.en", { que: cuerpo, viaje: viaje.nombre }) : cuerpo,
  };
}

// Lo que te tienen que devolver y aún no ha llegado: el tax free que pediste en
// el aeropuerto, la compra devuelta que tarda semanas. No resta hasta que
// llega, y entonces entra como una devolución, al cambio de ese día.
const POR_COBRAR_MAX = 20;

function leerPorCobrar(guardado) {
  return leerGastos(guardado).filter((c) => c.cantidad > 0).slice(0, POR_COBRAR_MAX)
    .map(({ vence, ...c }) => (leerVence(vence) ? { ...c, vence } : c));
}

function crearPorCobrar({ id, from, to, cantidad, valor, concepto = "", cuando, vence }) {
  if (!(cantidad > 0)) return null;
  const cobro = crearGasto({ id, from, to, cantidad, valor, concepto, cuando, categoria: adivinarCategoria(limpiarConcepto(concepto)) ?? "compras" });
  return cobro && leerVence(vence) ? { ...cobro, vence } : cobro;
}

function apuntarPorCobrar(lista, cobro) {
  const buenos = leerPorCobrar(lista);
  if (!cobro || !(cobro.cantidad > 0) || buenos.length >= POR_COBRAR_MAX || buenos.some((c) => c.id === cobro.id)) return buenos;
  return [...buenos, cobro];
}

const quitarPorCobrar = (lista, id) => leerPorCobrar(lista).filter((c) => c.id !== id);

const totalPorCobrar = (lista, to) => leerPorCobrar(lista).filter((c) => c.to === to).reduce((suma, c) => suma + c.valor, 0);

// Lo que antes llega, arriba; sin fecha, al final, como lo pendiente.
const porCobrarPorFecha = (lista) => [...leerPorCobrar(lista)].sort((a, b) => (a.vence ?? "9999").localeCompare(b.vence ?? "9999"));

// Ha llegado: en negativo y sin comisión, que al devolverte el banco no cobra.
// Si no hay tasa, con la que tenía al apuntarlo.
function cobrarPorCobrar(cobro, { id, cuando, tasa = null }) {
  if (!cobro) return null;
  const valor = Number.isFinite(tasa) && tasa > 0 ? cobro.cantidad * tasa : cobro.valor;
  const { vence: _, ...resto } = cobro;
  return crearGasto({ ...resto, id, cuando, cantidad: -cobro.cantidad, valor: -valor, comision: 0 });
}

// Lo que quieres comprar allí: el kimono, la cámara. Se guarda solo el precio
// en su divisa; lo que te cuesta a ti sale con la tasa de cada momento, que
// hasta que lo compras no hay nada fijo. Al comprarlo pasa a gasto de compras.
const PLANEADAS_MAX = 30;

const esPlaneadaBuena = (c) => Boolean(c) && typeof c.id === "string" && isValidCode(c.from) && isValidCode(c.to)
  && Number.isFinite(c.cantidad) && c.cantidad > 0 && typeof c.concepto === "string" && Number.isFinite(c.cuando);

function leerPlaneadas(guardado) {
  if (!Array.isArray(guardado)) return [];
  return guardado.filter(esPlaneadaBuena).slice(0, PLANEADAS_MAX)
    .map(({ id, from, to, cantidad, concepto, cuando }) => ({ id, from, to, cantidad, concepto: limpiarConcepto(concepto), cuando }));
}

function crearPlaneada({ id, from, to, cantidad, concepto = "", cuando }) {
  const planeada = { id, from, to, cantidad, concepto: limpiarConcepto(concepto), cuando };
  return esPlaneadaBuena(planeada) ? planeada : null;
}

function apuntarPlaneada(lista, planeada) {
  const buenas = leerPlaneadas(lista);
  if (!esPlaneadaBuena(planeada) || buenas.length >= PLANEADAS_MAX || buenas.some((c) => c.id === planeada.id)) return buenas;
  return [...buenas, planeada];
}

// Desde una web, a Compras. Si el precio ya estaba en tu divisa lo paso a la de
// allí, que es en lo que va la lista; la tasa es la que enseñaba la tarjeta.
function planeadaDeTarjeta({ cantidad, from, to, concepto }, par, { id, cuando, tasa, tuya = null }) {
  if (!(cantidad > 0) || !(tasa > 0) || !isValidCode(from) || !isValidCode(to)) return null;
  const alReves = from === par.to && to === par.from;
  const alli = alReves ? to : from;
  const aqui = isValidCode(tuya) && tuya !== alli ? tuya : alReves ? from : to;
  const precio = alReves ? Math.round(cantidad * tasa * 100) / 100 : cantidad;
  return crearPlaneada({ id, cuando, from: alli, to: aqui, cantidad: precio, concepto });
}

const quitarPlaneada = (lista, id) => leerPlaneadas(lista).filter((c) => c.id !== id);

// Sin tasa no la paso: un gasto a cero descuadraría el presupuesto.
function comprarPlaneada(planeada, { id, cuando, tasa, comision = 0 }) {
  if (!planeada || !(tasa > 0)) return null;
  return repetirGasto({ ...planeada, valor: 0, categoria: "compras" }, { id, cuando, tasa, comision });
}

// Los regalos: a quién le llevas algo y, si quieres, hasta cuánto. Lo que
// costó cada uno no se guarda aquí: es un gasto más, y el regalo apunta a él.
// Si quitas el gasto, el regalo vuelve a faltar.
const REGALOS_MAX = 20;
const PARA_MAX = 20;
const limpiarPara = (para) => String(para ?? "").replace(/\s+/g, " ").trim().slice(0, PARA_MAX);

function crearRegalo({ id, para, tope, to, gastos }) {
  const limpio = limpiarPara(para);
  if (typeof id !== "string" || !id || !limpio) return null;
  const conTope = tope > 0 && Number.isFinite(tope) && isValidCode(to);
  const suyos = Array.isArray(gastos) ? [...new Set(gastos.filter((g) => typeof g === "string" && g))] : [];
  return {
    id, para: limpio,
    ...(conTope ? { tope: Math.round(tope * 100) / 100, to } : {}),
    ...(suyos.length ? { gastos: suyos } : {}),
  };
}

function leerRegalos(guardado) {
  if (!Array.isArray(guardado)) return [];
  const vistos = new Set();
  return guardado.map((r) => (r && typeof r === "object" ? crearRegalo(r) : null))
    .filter((r) => r && !vistos.has(normalizar(r.para)) && vistos.add(normalizar(r.para)))
    .slice(0, REGALOS_MAX);
}

// Dos veces la misma persona no: sería el mismo regalo.
function apuntarRegalo(lista, nuevo) {
  const buenos = leerRegalos(lista);
  const regalo = crearRegalo(nuevo ?? {});
  if (!regalo || buenos.length >= REGALOS_MAX || buenos.some((r) => normalizar(r.para) === normalizar(regalo.para))) return null;
  return [...buenos, regalo];
}

const quitarRegalo = (lista, id) => leerRegalos(lista).filter((r) => r.id !== id);

const regaloComprado = (lista, id, gastoId) => leerRegalos(lista)
  .map((r) => (r.id === id ? crearRegalo({ ...r, gastos: [...(r.gastos ?? []), gastoId] }) : r));

// Lo que llevas de cada uno y lo que te queda: de los que tienen tope, lo que
// no has gastado todavía. Lo que pasas de un tope no te lo quito de los demás.
function cuentaRegalos(lista, gastos) {
  const regalos = leerRegalos(lista);
  if (!regalos.length) return null;
  const porId = new Map((gastos ?? []).map((g) => [g.id, g]));
  const redondo = (n) => Math.round(n * 100) / 100;
  const filas = regalos.map((r) => {
    const suyos = (r.gastos ?? []).map((id) => porId.get(id)).filter(Boolean);
    const to = r.to ?? suyos[0]?.to ?? null;
    const gastado = redondo(suyos.filter((g) => g.to === to).reduce((suma, g) => suma + g.valor, 0));
    return { ...r, comprado: suyos.length > 0, gastado, to, pasa: Boolean(r.tope && gastado > r.tope) };
  });
  const conTope = filas.filter((f) => f.tope);
  const to = conTope[0]?.to ?? null;
  const mismos = conTope.filter((f) => f.to === to);
  return {
    filas,
    faltan: filas.filter((f) => !f.comprado).map((f) => f.para),
    queda: mismos.length ? redondo(mismos.reduce((suma, f) => suma + Math.max(0, f.tope - f.gastado), 0)) : null,
    to,
  };
}

// Lo que te costaría todo hoy, en la divisa de cada una. Las que no tienen
// tasa no suman, y se dice cuántas son para no dar un total que engañe.
function valorPlaneadas(lista, tasaDe) {
  let total = 0;
  let sinTasa = 0;
  for (const c of leerPlaneadas(lista)) {
    const tasa = c.from === c.to ? 1 : tasaDe(c.from, c.to);
    if (tasa > 0) total += c.cantidad * tasa;
    else sinTasa += 1;
  }
  return { total: Math.round(total * 100) / 100, sinTasa };
}

// Lo que corre más prisa arriba, y los que no tienen día al final.
const pendientesPorFecha = (lista) => [...leerPendientes(lista)].sort((a, b) => (a.vence ?? "9999").localeCompare(b.vence ?? "9999"));

const tocaPagar = (lista, hoyIso = hoy()) => leerPendientes(lista).filter((p) => p.vence && p.vence <= hoyIso);

function tonoVence(vence, hoyIso = hoy()) {
  const dias = diasHasta(vence, hoyIso) - 1;
  if (dias < 0) return "pasado";
  if (dias === 0) return "hoy";
  return dias <= 3 ? "pronto" : "luego";
}

function textoVence(vence, hoyIso = hoy()) {
  const dias = diasHasta(vence, hoyIso) - 1;
  if (dias === -1) return tr("vence.ayer");
  if (dias < 0) return tr("vence.era", { fecha: fechaCorta(vence) });
  if (dias === 0) return tr("vence.hoy");
  if (dias === 1) return tr("vence.manana");
  return dias < 7 ? tr("vence.dias", { n: dias }) : tr("vence.dia", { fecha: fechaCorta(vence) });
}

// A las nueve, que antes de desayunar no hace falta. Si ese día no abriste Chrome,
// salta el siguiente que lo abras. Con el día en la clave: si lo cambias, vuelve a avisar.
const PENDIENTE_HORA = 9;
const claveAvisoPendiente = (p) => `${p.id}:${p.vence}`;

function tocaPendientes(viajes, avisados, ahora = new Date()) {
  if (ahora.getHours() < PENDIENTE_HORA) return null;
  const ya = new Set(Array.isArray(avisados) ? avisados : []);
  for (const viaje of viajes?.lista ?? []) {
    const pagos = tocaPagar(viaje.pendientes, isoLocal(ahora)).filter((p) => !ya.has(claveAvisoPendiente(p)));
    if (pagos.length) return { viaje, pagos };
  }
  return null;
}

// Solo los que siguen ahí, que si no la lista crecería para siempre.
function avisadosPendientes(avisados, viajes, pagos) {
  const vivos = new Set((viajes?.lista ?? []).flatMap((v) => leerPendientes(v.pendientes).filter((p) => p.vence).map(claveAvisoPendiente)));
  return [...new Set([...(Array.isArray(avisados) ? avisados : []).filter((c) => vivos.has(c)), ...pagos.map(claveAvisoPendiente)])];
}

// "Mañana", desde la notificación: solo los que salían en ella. Devuelve también
// el día que tenían, para poder deshacerlo.
function posponerPendientes(viajes, viajeId, ids, hoyIso = hoy()) {
  const viaje = viajes?.lista?.find((v) => v.id === viajeId);
  const movidos = tocaPagar(viaje?.pendientes, hoyIso).filter((p) => ids.includes(p.id)).map(({ id, vence }) => ({ id, vence }));
  if (!movidos.length) return { viajes, movidos };
  const manana = sumarDiasIso(hoyIso, 1);
  return { viajes: ponerVences(viajes, viajeId, movidos.map((m) => ({ ...m, vence: manana }))), movidos };
}

const ponerVences = (viajes, viajeId, dias) => ({
  ...viajes,
  lista: viajes.lista.map((v) => (v.id === viajeId
    ? { ...v, pendientes: dias.reduce((lista, { id, vence }) => cambiarVence(lista, id, vence), v.pendientes) }
    : v)),
});

function mensajePendientes({ viaje, pagos }, hoyIso = hoy()) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nombre = (p) => p.concepto || tr("gastos.sinConcepto");
  const [pago] = pagos;
  const enViaje = (que) => (viaje.nombre ? tr("pendientes.aviso.en", { que, viaje: viaje.nombre }) : que);
  if (pagos.length === 1) {
    const importe = pago.from === pago.to ? `${dinero.format(pago.valor)} ${pago.to}` : `${dinero.format(pago.cantidad)} ${pago.from} ≈ ${dinero.format(pago.valor)} ${pago.to}`;
    return {
      titulo: tr(pago.vence < hoyIso ? "pendientes.aviso.pasado" : "pendientes.aviso.hoy", { concepto: nombre(pago) }),
      cuerpo: enViaje(importe),
    };
  }
  // Si fueran de dos divisas, sumarlas no diría nada.
  const [suma, otra] = sumarPorDivisa(pagos);
  const que = pagos.map(nombre).join(", ");
  return {
    titulo: tr("pendientes.aviso.varios", { n: pagos.length }),
    cuerpo: enViaje(otra ? que : `${que} · ${dinero.format(suma.total)} ${suma.to}`),
  };
}

function quitarGasto(lista, id) {
  return lista.filter((g) => g.id !== id);
}

// El metro de cada mañana: la misma cantidad, pero con la tasa y la comisión de
// hoy. Si no tengo la de hoy para ese par, uso la que tuvo, que es lo más cerca.
// La nota no viaja: "pedir factura" era de aquel, no del de hoy.
function repetirGasto({ nota, ...gasto }, { id, cuando, tasa = null, comision = 0 }) {
  if (!(Number.isFinite(tasa) && tasa > 0)) return crearGasto({ ...gasto, id, cuando });
  const pct = comisionDelPago(gasto.pago, comision);
  const valor = Math.round(conComision(gasto.cantidad * tasa, pct) * 100) / 100;
  return crearGasto({ ...gasto, id, cuando, valor, comision: pct });
}

// La categoría solo la cambio si estaba en "otros": si ya era otra, puede que
// la eligieras tú, y corregir una falta no debería deshacértela.
// El vuelo, el hotel pagado antes de salir, el seguro: cuentan en el total y
// en el presupuesto, pero no son lo que gastas al día y no deben subir la media.
const esFijo = (g) => g.fijo === true;
const delDiaADia = (gastos) => gastos.filter((g) => !esFijo(g));

// El metro, el desayuno del hotel: si lo apuntaste ayer y anteayer y hoy aún
// no, te lo propongo. Por el concepto y la divisa, que el importe puede variar
// un poco; va el de la última vez. Las noches repartidas no, que ya están todas.
const CADA_DIA_MAX = 3;
const claveCadaDia = (g) => `${normalizar(g.concepto).trim()}|${g.from}`;

function deCadaDia(gastos, hoyIso = hoy(), descartados = []) {
  const [y, m, d] = hoyIso.split("-").map(Number);
  const ayer = isoLocal(new Date(y, m - 1, d - 1));
  const anteayer = isoLocal(new Date(y, m - 1, d - 2));
  const porClave = new Map();
  for (const g of gastos) {
    if (esFijo(g) || esDevolucion(g) || g.pagador || !g.concepto || /^\d+\/\d+(?: ·|$)/.test(g.concepto)) continue;
    const clave = claveCadaDia(g);
    const c = porClave.get(clave) ?? { dias: new Set(), ultimo: g };
    c.dias.add(isoLocal(new Date(g.cuando)));
    if (g.cuando > c.ultimo.cuando) c.ultimo = g;
    porClave.set(clave, c);
  }
  return [...porClave.entries()]
    .filter(([clave, c]) => c.dias.has(ayer) && c.dias.has(anteayer) && !c.dias.has(hoyIso) && !descartados.includes(clave))
    .map(([clave, c]) => ({ clave, gasto: c.ultimo, dias: c.dias.size }))
    .sort((a, b) => b.dias - a.dias || b.gasto.cuando - a.gasto.cuando)
    .slice(0, CADA_DIA_MAX);
}

function marcarFijo(lista, id, fijo) {
  return lista.map((g) => {
    if (g.id !== id || esFijo(g) === fijo) return g;
    const { fijo: _, ...resto } = g;
    return fijo ? { ...resto, fijo: true } : resto;
  });
}

function cambiarNota(lista, id, nota) {
  const limpia = limpiarNota(nota);
  const gasto = lista.find((g) => g.id === id);
  if (!gasto || (gasto.nota ?? "") === limpia) return lista;
  return lista.map((g) => {
    if (g.id !== id) return g;
    const { nota: _, ...resto } = g;
    return limpia ? { ...resto, nota: limpia } : resto;
  });
}

function cambiarConcepto(lista, id, concepto) {
  const limpio = limpiarConcepto(concepto);
  const gasto = lista.find((g) => g.id === id);
  if (!gasto || gasto.concepto === limpio) return lista;
  const categoria = gasto.categoria === CATEGORIA_POR_DEFECTO ? adivinarCategoria(limpio) ?? gasto.categoria : gasto.categoria;
  return lista.map((g) => (g.id === id ? { ...g, concepto: limpio, categoria } : g));
}

// ¿Mereció la pena? Lo dices tú, gasto a gasto. Pulsando otra vez el mismo se
// quita, que a veces no lo tienes claro.
const VALES = ["si", "no"];

function valorarGasto(lista, id, vale) {
  if (!VALES.includes(vale)) return lista;
  const gasto = lista.find((g) => g.id === id);
  if (!gasto) return lista;
  return lista.map((g) => {
    if (g.id !== id) return g;
    const { vale: antes, ...resto } = g;
    return antes === vale ? resto : { ...resto, vale };
  });
}

// Para el resumen: lo que más te gustó, de lo más caro a lo menos, y lo que
// sobró. En la divisa que más suma, como todo lo demás.
const VALIO_MAX = 3;

function loQueValio(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return null;
  const suyos = gastos.filter((g) => g.to === principal.to && g.cantidad > 0);
  const buenos = suyos.filter((g) => g.vale === "si").sort((a, b) => b.valor - a.valor);
  const malos = suyos.filter((g) => g.vale === "no");
  if (!buenos.length && !malos.length) return null;
  return {
    buenos: buenos.slice(0, VALIO_MAX),
    malos: malos.length,
    sobro: Math.round(malos.reduce((s, g) => s + g.valor, 0) * 100) / 100,
    to: principal.to,
  };
}

// Un cero de más o de menos al teclear. Escalo el valor con la misma tasa y la
// misma comisión que tuvo: corregir no es volver a apuntarlo con la de hoy.
function cambiarImporte(lista, id, cantidad) {
  const nueva = Math.round(Math.abs(cantidad) * 100) / 100;
  const gasto = lista.find((g) => g.id === id);
  if (!gasto || !Number.isFinite(nueva) || nueva <= 0) return lista;
  const signo = Math.sign(gasto.cantidad);
  if (nueva === Math.abs(gasto.cantidad)) return lista;
  const factor = nueva / Math.abs(gasto.cantidad);
  const alCentimo = (n) => Math.round(n * 100) / 100;
  return lista.map((g) => {
    if (g.id !== id) return g;
    // Lo que te cargó el banco era por el importe de antes: ya no vale.
    const { cobrado: _, ...resto } = g;
    const cambiado = { ...resto, cantidad: signo * nueva, valor: alCentimo(g.valor * factor) };
    if (Number.isFinite(g.alBce)) cambiado.alBce = alCentimo(g.alBce * factor);
    return cambiado;
  });
}

// Lo que de verdad te cargó el banco, mirado en su app. Ese pasa a ser el valor y
// lo que se aparta del BCE, la comisión de ese gasto. Solo con tarjeta: en
// efectivo lo que manda es el cajero.
const puedeCobrado = (g) => g?.pago === "tarjeta" && g.cantidad > 0;
const alCambioBce = (g) => (Number.isFinite(g.alBce) ? g.alBce : g.valor / (1 + leerComision(g.comision) / 100));

// Fuera de un −3 % a un +15 % sobre el BCE será una errata (un cero de más o la
// cifra de otro cargo), así que no lo doy por bueno. Los mismos topes que el CSV del banco.
function margenCobrado(gasto, cobrado) {
  const bce = puedeCobrado(gasto) ? alCambioBce(gasto) : NaN;
  if (!(bce > 0) || !(cobrado > 0)) return null;
  const margen = cobrado / bce - 1;
  return margen >= COMISION_RARA.min && margen <= COMISION_RARA.max ? margen : null;
}

// Guardo el BCE aparte: si luego lo vuelves a corregir, comparo con él y no con
// lo que pusiste la primera vez.
function cobradoDeVerdad(lista, id, cobrado) {
  const gasto = lista.find((g) => g.id === id);
  const real = Math.round(cobrado * 100) / 100;
  const margen = margenCobrado(gasto, real);
  if (margen === null) return lista;
  const bce = Math.round(alCambioBce(gasto) * 100) / 100;
  if (gasto.cobrado && gasto.valor === real) return lista;
  return lista.map((g) => (g.id === id
    ? { ...g, valor: real, comision: Math.max(0, redondearComision(margen * 100)), alBce: bce, cobrado: true }
    : g));
}

// La cena que pagas con lo que te queda en la cartera y el resto con tarjeta.
// Lo parto en dos gastos de verdad: así la cartera, las comisiones y el CSV
// los cuentan bien sin saber nada de esto. El de tarjeta se queda con el id,
// que es el que tiene la foto del tique.
function partirPago(gasto, efectivo, { id, comision = 0 }) {
  const cash = Math.round(efectivo * 100) / 100;
  if (!esGastoBueno(gasto) || esDevolucion(gasto) || gasto.mixto || !(cash > 0) || cash >= gasto.cantidad || !id) return null;
  const tarjeta = Math.round((gasto.cantidad - cash) * 100) / 100;
  const alCentimo = (n) => Math.round(n * 100) / 100;
  // Lo que valía al BCE, sin la comisión ni el cajero: de ahí sale la parte que cambia de pago.
  const bce = Number.isFinite(gasto.alBce) ? gasto.alBce : gasto.valor / (1 + leerComision(gasto.comision) / 100);
  const parte = (cantidad, pago) => {
    const fraccion = cantidad / gasto.cantidad;
    if (gasto.pago === pago) {
      const igual = { ...gasto, cantidad, valor: alCentimo(gasto.valor * fraccion) };
      if (Number.isFinite(gasto.alBce)) igual.alBce = alCentimo(gasto.alBce * fraccion);
      return igual;
    }
    const { alBce: _, nota: __, ...resto } = gasto;
    const pct = pago === "efectivo" ? 0 : leerComision(comision);
    return { ...resto, cantidad, pago, comision: pct, valor: alCentimo(conComision(bce * fraccion, pct)) };
  };
  const { nota, ...sinNota } = parte(cash, "efectivo");
  return [
    { ...parte(tarjeta, "tarjeta"), id: gasto.id, mixto: gasto.id, ...(gasto.nota ? { nota: gasto.nota } : {}) },
    { ...sinNota, id, mixto: gasto.id },
  ];
}

// El tique del súper con la cena y un imán dentro. Son dos gastos de verdad, como
// arriba, y con esto los topes y el rosco cuadran solos. El nuevo es lo que se aparta.
function partirPorCategoria(gasto, aparte, { id, categoria }) {
  const suya = Math.round(aparte * 100) / 100;
  if (!esGastoBueno(gasto) || esDevolucion(gasto) || gasto.mixto || !id) return null;
  if (!(suya > 0) || suya >= gasto.cantidad || !esCategoria(categoria) || categoria === gasto.categoria) return null;
  const alCentimo = (n) => Math.round(n * 100) / 100;
  const fraccion = suya / gasto.cantidad;
  // Una parte sale redondeada y la otra es lo que falta, que si no se pierde un céntimo.
  const enDos = (total) => {
    const b = alCentimo(total * fraccion);
    return [alCentimo(total - b), b];
  };
  const partes = [{ ...gasto, cantidad: alCentimo(gasto.cantidad - suya) }, { ...gasto, cantidad: suya, categoria, id }];
  for (const clave of ["valor", "alBce", "propina"]) {
    if (Number.isFinite(gasto[clave])) enDos(gasto[clave]).forEach((n, i) => { partes[i][clave] = n; });
  }
  if (gasto.pusieron) {
    partes.forEach((p) => { p.pusieron = {}; });
    for (const [i, puso] of Object.entries(gasto.pusieron)) enDos(puso).forEach((n, k) => { partes[k].pusieron[i] = n; });
  }
  const trozo = gasto.trozo ?? gasto.id;
  delete partes[1].nota;
  delete partes[1].vale;
  // Tan poco que una de las dos se queda en cero: no es un gasto.
  if (partes.some((p) => !(p.valor > 0))) return null;
  return partes.map((p) => ({ ...p, trozo }));
}

// Volver a juntarlo: se va el trozo y el de antes recupera lo suyo.
const juntarTrozo = (lista, antes, id) => lista.filter((g) => g.id !== id).map((g) => (g.id === antes.id ? antes : g));

function apuntarPartido(lista, partes) {
  if (!partes) return lista;
  const i = lista.findIndex((g) => g.id === partes[0].id);
  if (i === -1) return lista;
  return [...lista.slice(0, i), ...partes, ...lista.slice(i + 1)].slice(0, GASTOS_MAX);
}

// Para el gasto que se te olvidó apuntar. Dejo la hora, así dentro del día
// sigue en su sitio, y el valor: de un día a otro la tasa apenas se mueve y no
// merece otra petición por unos céntimos.
function cambiarDia(lista, id, dia, hoyIso = hoy()) {
  if (!esIso(dia) || dia > hoyIso) return lista;
  const gasto = lista.find((g) => g.id === id);
  if (!gasto || isoLocal(new Date(gasto.cuando)) === dia) return lista;
  const antes = new Date(gasto.cuando);
  const [a, m, d] = dia.split("-").map(Number);
  const cuando = new Date(a, m - 1, d, antes.getHours(), antes.getMinutes(), antes.getSeconds(), antes.getMilliseconds()).getTime();
  // Reordeno porque los días salen en el orden de la lista: si no, el de ayer
  // quedaría arriba de hoy.
  return lista.map((g) => (g.id === id ? { ...g, cuando } : g)).sort((x, y) => y.cuando - x.cuando);
}

// "taxis" tiene que encontrar el "Taxi" que apuntaste, y "hoteles", el "Hotel".
const raicesDe = (p) => [p, p.length > 4 && p.endsWith("es") && p.slice(0, -2), p.length > 3 && p.endsWith("s") && p.slice(0, -1)].filter(Boolean);
const casaPalabra = (texto, p) => raicesDe(p).some((r) => texto.includes(r));

// Un importe dentro de la búsqueda: ">50", "<20", "más de 30", "menos de 10",
// "20-50" o, en inglés, "over 50" y "under 20". Va contra lo de tu divisa, que
// es lo que suma la lupa; con la divisa detrás (">5000 jpy"), contra lo que
// pagaste allí.
const IMPORTE_BUSQUEDA = /(?:^|\s)(?:(>=?|<=?|mas de|menos de|over|under|more than|less than)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?))(?:\s+([a-z]{3}))?(?=\s|$)/;

function leerImporteBusqueda(consulta) {
  const plano = normalizar(String(consulta ?? ""));
  const m = plano.match(IMPORTE_BUSQUEDA);
  if (!m) return { resto: plano, importe: null };
  const [entero, signo, cifra, desde, hasta, divisa] = m;
  // Una palabra de tres letras que no es una divisa ("bar") sigue siendo de la búsqueda.
  const code = divisa && isValidCode(divisa.toUpperCase()) ? divisa.toUpperCase() : null;
  const quitar = divisa && !code ? entero.replace(/\s+[a-z]{3}$/, "") : entero;
  const resto = plano.replace(quitar, " ").replace(/\s+/g, " ").trim();
  let importe;
  if (signo) {
    const n = leerNumero(cifra);
    const arriba = [">", ">=", "mas de", "over", "more than"].includes(signo);
    importe = arriba ? { min: n, max: null, justo: signo === ">=" } : { min: null, max: n, justo: signo === "<=" };
  } else {
    const [a, b] = [leerNumero(desde), leerNumero(hasta)].sort((x, y) => x - y);
    importe = { min: a, max: b, justo: true };
  }
  return { resto, importe: { ...importe, code } };
}

function pasaImporte(g, { min, max, justo, code }) {
  const v = code ? (g.from === code ? g.cantidad : null) : g.valor;
  if (v === null) return false;
  if (min !== null && (justo ? v < min : v <= min)) return false;
  if (max !== null && (justo ? v > max : v >= max)) return false;
  return true;
}

// Lo que sale en la pastilla de la lupa: "> 50", "18–30", "≤ 20 USD".
function textoFiltroImporte({ min, max, justo, code }) {
  const n = (v) => numeros({ maximumFractionDigits: 2 }).format(v);
  const texto = min !== null && max !== null ? `${n(min)}–${n(max)}`
    : min !== null ? `${justo ? "≥" : ">"} ${n(min)}` : `${justo ? "≤" : "<"} ${n(max)}`;
  return code ? `${texto} ${code}` : texto;
}

// Tienen que estar todas las palabras, en el concepto o en el nombre de la
// categoría: así "comida" encuentra la cena aunque no lo pusieras.
function buscarGastos(gastos, consulta, hoyIso = hoy()) {
  const { dia, resto: sinDia } = leerDiaBusqueda(consulta, hoyIso);
  const { resto, importe } = leerImporteBusqueda(sinDia);
  const palabras = resto.split(/\s+/).filter(Boolean);
  if (palabras.length === 0 && !importe && !dia) return gastos;
  return gastos.filter((g) => {
    if (importe && !pasaImporte(g, importe)) return false;
    const texto = normalizar(`${g.concepto} ${nombreCategoria(g.categoria)} ${g.nota ?? ""}`);
    // "domingo" también trae la excursión a Santo Domingo, caiga el día que caiga.
    if (dia && !esDeEseDia(g, dia) && !texto.includes(dia.dicho)) return false;
    // Una etiqueta entera: "#cumple" no debe traer los de "#cumpleAna".
    const suyas = etiquetasDe(`${g.concepto} ${g.nota ?? ""}`).map((e) => e.clave);
    return palabras.every((p) => (p.startsWith("#") && p.length > 1 ? suyas.includes(p.slice(1)) : casaPalabra(texto, p)));
  });
}

// Lo que no es de una categoría sino de un plan: "Cena #cumpleAna", "Entradas
// #boda". Se escriben en el concepto o en la nota, y sin tildes ni mayúsculas
// son la misma: #Málaga y #malaga van juntas.
const ETIQUETA = /#([\p{L}\p{N}_-]{1,24})/gu;

function etiquetasDe(texto) {
  const vistas = new Map();
  for (const [, nombre] of String(texto ?? "").matchAll(ETIQUETA)) {
    const clave = normalizar(nombre);
    if (!vistas.has(clave)) vistas.set(clave, { clave, nombre });
  }
  return [...vistas.values()];
}

// Cada etiqueta con cuántos gastos y cuánto suman, en la divisa que más suma.
// El nombre, como lo escribiste la primera vez.
function etiquetasDelViaje(gastos) {
  const principal = sumarPorDivisa(gastos)[0];
  if (!principal) return [];
  const porClave = new Map();
  for (const g of [...gastos].sort((a, b) => a.cuando - b.cuando)) {
    for (const { clave, nombre } of etiquetasDe(`${g.concepto} ${g.nota ?? ""}`)) {
      const e = porClave.get(clave) ?? { clave, nombre, n: 0, total: 0, to: principal.to };
      e.n += 1;
      if (g.to === principal.to) e.total += g.valor;
      porClave.set(clave, e);
    }
  }
  return [...porClave.values()].map((e) => ({ ...e, total: Math.round(e.total * 100) / 100 })).sort((a, b) => b.total - a.total || b.n - a.n);
}

// El concepto en trozos para pintar las etiquetas aparte: "Cena " y "#cumpleAna".
function trozosEtiquetas(texto) {
  const trozos = [];
  let desde = 0;
  for (const m of String(texto).matchAll(ETIQUETA)) {
    if (m.index > desde) trozos.push({ texto: texto.slice(desde, m.index), etiqueta: false });
    trozos.push({ texto: m[0], etiqueta: true });
    desde = m.index + m[0].length;
  }
  if (desde < texto.length) trozos.push({ texto: texto.slice(desde), etiqueta: false });
  return trozos;
}

// Preguntar a los gastos desde Ctrl+K: "cuánto llevo en taxis en Kioto", "comida
// ayer", "efectivo hoy". Lo que sobra de la frase se tira; lo que queda se busca
// como en la lupa.
const RELLENO_PREGUNTA = new Set(("cuanto cuanta cuantos cuantas llevo llevamos he hemos gastado gaste gastamos "
  + "gasto gastos en de del el la los las mi mis total y con pagado pague al a por que "
  + "how much many did i we spend spent on in the my have for paid with what").split(" "));
const SEMANA_DICHA = { domingo: 0, sunday: 0, lunes: 1, monday: 1, martes: 2, tuesday: 2, miercoles: 3, wednesday: 3, jueves: 4, thursday: 4, viernes: 5, friday: 5, sabado: 6, saturday: 6 };
const MES_DICHO = ("enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre "
  + "january february march april may june july august sept september october november december")
  .split(" ").map((m) => (m.length > 3 ? `${m.slice(0, 3)}(?:${m.slice(3)})?` : m)).join("|");
const DIA_DICHO = `hoy|today|ayer|yesterday|anteayer|antier|(?:last\\s+)?(?:${Object.keys(SEMANA_DICHA).join("|")})(?:\\s+pasado)?`
  + `|hace\\s+\\d{1,3}\\s+dias?|\\d{1,3}\\s+days?\\s+ago|\\d{1,2}\\s+(?:de\\s+)?(?:${MES_DICHO})|(?:${MES_DICHO})\\s+\\d{1,2}(?:st|nd|rd|th)?`;
const DIA_AL_FINAL = new RegExp(`(?:^|\\s+)(?:(?:el|del|de|on)\\s+)?(${DIA_DICHO})\\s*$`);

// El día del que hablas, siempre hacia atrás: "lunes" es el último que hubo, y
// "20 dic" a primeros de mes, el del año pasado.
function diaDicho(trozo, hoyIso = hoy()) {
  const t = trozo.replace(/\s+/g, " ").trim();
  if (t === "hoy" || t === "today") return hoyIso;
  if (t === "ayer" || t === "yesterday") return otroDia(hoyIso, -1);
  if (t === "anteayer" || t === "antier") return otroDia(hoyIso, -2);
  const hace = t.match(/^(?:hace )?(\d+) (?:dias?|days? ago)$/);
  if (hace) return otroDia(hoyIso, -Number(hace[1]));
  const [a, m, d] = hoyIso.split("-").map(Number);
  const semana = SEMANA_DICHA[t.replace(/^last | pasado$/g, "")];
  if (semana !== undefined) {
    const atras = (new Date(a, m - 1, d).getDay() - semana + 7) % 7;
    return otroDia(hoyIso, -(atras || (/^last | pasado$/.test(t) ? 7 : 0)));
  }
  const dia = Number(t.match(/\d+/)?.[0]);
  const mes = MESES[t.match(/(?:^|[\s\d])(?!de )([a-z]{3})[a-z]*/)?.[1]];
  if (!dia || !mes) return null;
  const iso = (y) => `${y}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  const fecha = iso(a) <= hoyIso ? iso(a) : iso(a - 1);
  // El 31 de febrero se iría al 3 de marzo.
  return isoLocal(new Date(Number(fecha.slice(0, 4)), mes - 1, dia)) === fecha ? fecha : null;
}

const TRAMO_DICHO = `(\\d{1,2})\\s*(?:al?|to|-)\\s*(\\d{1,2})\\s+(?:de\\s+)?(${MES_DICHO})`;
const DIA_BUSQUEDA = new RegExp(`(?:^|\\s)(?:(?:el|del|de|los|on|from)\\s+)?(?:${TRAMO_DICHO}|(esta semana|this week)|(semana pasada|last week)|(finde|fin de semana|weekend)s?|(${DIA_DICHO})s?)(?=\\s|$)`);

// Los días dentro de la búsqueda: "ayer", "12 dic", "del 8 al 12 dic", "esta
// semana", "finde". Un "lunes" a secas son todos los lunes del viaje.
function leerDiaBusqueda(consulta, hoyIso = hoy()) {
  const plano = normalizar(String(consulta ?? ""));
  const x = plano.match(DIA_BUSQUEDA);
  if (!x) return { resto: plano, dia: null };
  const [entero, de, a, mes, esta, pasada, finde, suelto] = x;
  let dia = null;
  if (mes) {
    const hasta = diaDicho(`${a} ${mes}`, hoyIso);
    const desde = diaDicho(`${de} ${mes}`, hasta ?? hoyIso);
    if (desde && hasta) dia = { desde, hasta };
  } else if (esta || pasada) {
    const [y, m, d] = hoyIso.split("-").map(Number);
    const lunes = otroDia(hoyIso, -((new Date(y, m - 1, d).getDay() + 6) % 7) - (pasada ? 7 : 0));
    dia = { desde: lunes, hasta: otroDia(lunes, 6) };
  } else if (finde) {
    dia = { semana: [6, 0] };
  } else if (suelto in SEMANA_DICHA) {
    dia = { semana: [SEMANA_DICHA[suelto]] };
  } else {
    const uno = diaDicho(suelto, hoyIso);
    if (uno) dia = { desde: uno, hasta: uno };
  }
  if (!dia) return { resto: plano, dia: null };
  const dicho = entero.trim().replace(/^(?:el|del|de|los|on|from)\s+/, "");
  return { resto: plano.replace(entero, " ").replace(/\s+/g, " ").trim(), dia: { ...dia, dicho } };
}

function esDeEseDia(gasto, { desde, hasta, semana }) {
  const cuando = new Date(gasto.cuando);
  if (semana) return semana.includes(cuando.getDay());
  const d = isoLocal(cuando);
  return d >= desde && d <= hasta;
}

// Lo que pone la pastilla de la lupa.
function textoFiltroDia({ desde, hasta, semana }, hoyIso = hoy()) {
  if (semana?.length > 1) return `📅 ${tr("buscar.finde")}`;
  // El 4 de enero de 1970 fue domingo.
  if (semana) return `📅 ${fechas({ weekday: "long" }).format(new Date(1970, 0, 4 + semana[0]))}`;
  if (desde === hasta) return `📅 ${nombreDia(desde, hoyIso).toLocaleLowerCase(localeActual())}`;
  const [de, a] = [desde, hasta].map((d) => new Date(...d.split("-").map((n, i) => Number(n) - (i === 1 ? 1 : 0))));
  return `📅 ${fechas({ day: "numeric", month: "short" }).formatRange(de, a)}`;
}

// "cena ayer" o "taxi el 12 dic": el día va al final, que en medio puede ser el
// nombre de algo ("Domingo's Pizza").
function diaAlFinal(texto, hoyIso = hoy()) {
  const limpio = String(texto ?? "").normalize("NFC");
  const x = normalizar(limpio).match(DIA_AL_FINAL);
  const dia = x && diaDicho(x[1], hoyIso);
  return dia ? { dia, resto: limpio.slice(0, x.index) } : { dia: null, resto: limpio };
}

const PAGO_PREGUNTA = { efectivo: "efectivo", cash: "efectivo", metalico: "efectivo", tarjeta: "tarjeta", tarjetas: "tarjeta", card: "tarjeta" };

function preguntarGastos(consulta, viaje, hoyIso = hoy()) {
  let resto = ` ${normalizar(String(consulta ?? "")).replace(/(\d)\s*-\s*(\d)/g, "$1 al $2").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()} `;
  if (!resto.trim() || !viaje?.gastos?.length) return null;
  // El tramo primero, que su nombre puede tener varias palabras ("San Francisco").
  const tramos = leerTramos(viaje.tramos);
  let tramo = null;
  for (const [i, t] of tramos.entries()) {
    const nombre = ` ${normalizar(t.nombre).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()} `;
    if (nombre.trim() && resto.includes(nombre)) {
      tramo = { desde: t.desde, hasta: tramos[i + 1]?.desde ?? null };
      resto = resto.replace(nombre, " ");
      break;
    }
  }
  const { dia, resto: sinDia } = leerDiaBusqueda(resto, hoyIso);
  resto = sinDia;
  let pago = null;
  const palabras = [];
  for (const p of resto.split(" ").filter(Boolean)) {
    if (p in PAGO_PREGUNTA) pago = PAGO_PREGUNTA[p];
    else if (!RELLENO_PREGUNTA.has(p)) palabras.push(p);
  }
  // Sin nada por lo que filtrar no es una pregunta: "cuánto" a secas es el total.
  if (!tramo && !dia && !pago && !palabras.length) return null;
  const lista = viaje.gastos.filter((g) => {
    const d = isoLocal(new Date(g.cuando));
    if (dia && !esDeEseDia(g, dia)) return false;
    if (tramo && (d < tramo.desde || (tramo.hasta && d >= tramo.hasta))) return false;
    if (pago && g.pago !== pago) return false;
    const texto = normalizar(`${g.concepto} ${nombreCategoria(g.categoria)} ${g.nota ?? ""}`);
    return palabras.every((p) => casaPalabra(texto, p));
  });
  // Para la lupa, que de tramos no sabe pero de días sí.
  const busqueda = [...palabras, ...(dia ? [dia.dicho] : [])].join(" ");
  return { n: lista.length, totales: sumarPorDivisa(lista), palabras, busqueda, lista };
}

function textoPregunta({ n, totales }) {
  if (n === 0) return tr("pregunta.nada");
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const total = totales.map((t) => `${dinero.format(t.total)} ${t.to}`).join(" + ");
  return tr(n === 1 ? "pregunta.uno" : "pregunta.varios", { n, total });
}

// El concepto en trozos, marcando lo que coincide con la búsqueda. Normalizo
// letra a letra para que las posiciones casen: "é" sigue ocupando una.
function trozosResaltados(texto, consulta) {
  // El importe no está en el texto: ">50" no tiene nada que marcar.
  const palabras = leerImporteBusqueda(leerDiaBusqueda(consulta).resto).resto.split(/\s+/).filter(Boolean);
  const plano = [...texto].map((c) => normalizar(c).charAt(0) || c).join("");
  const marcadas = new Array(plano.length).fill(false);
  for (const palabra of palabras) {
    // Con "taxis", lo que se marca es el "Taxi" que hay.
    const p = raicesDe(palabra).find((r) => plano.includes(r)) ?? palabra;
    for (let i = plano.indexOf(p); i !== -1; i = plano.indexOf(p, i + p.length)) marcadas.fill(true, i, i + p.length);
  }
  const trozos = [];
  [...texto].forEach((c, i) => {
    const ultimo = trozos[trozos.length - 1];
    if (ultimo && ultimo.resaltado === marcadas[i]) ultimo.texto += c;
    else trozos.push({ texto: c, resaltado: marcadas[i] });
  });
  return trozos;
}

// Deshacer un "Vaciar": vuelven todos detrás de lo que hayas apuntado entretanto,
// que es más nuevo y va arriba.
function devolverTodos(lista, vaciados) {
  const ids = new Set(lista.map((g) => g.id));
  return [...lista, ...vaciados.filter((g) => esGastoBueno(g) && !ids.has(g.id))].slice(0, GASTOS_MAX);
}

// Al deshacer vuelve a donde estaba, no arriba del todo como uno nuevo.
function devolverGasto(lista, gasto, indice) {
  if (!esGastoBueno(gasto) || lista.some((g) => g.id === gasto.id)) return lista;
  const copia = [...lista];
  copia.splice(Math.min(Math.max(indice, 0), copia.length) || 0, 0, gasto);
  return copia.slice(0, GASTOS_MAX);
}

// Lo mismo para lo que no es un gasto: avisos, tramos, compras… Si en esos
// segundos le han quitado el sitio, devuelve la misma lista y no entra.
function devolverSuelto(lista, cosa, indice, { max = Infinity, choca = () => false } = {}) {
  if (!cosa || lista.length >= max || lista.some((c) => c.id === cosa.id || choca(c))) return lista;
  const copia = [...lista];
  copia.splice(Math.min(Math.max(indice, 0), copia.length) || 0, 0, cosa);
  return copia;
}

// Deshacer lo que cambiaste al pulsar el concepto: vuelve el gasto como era al
// abrirlo. Si entretanto lo quitaste, no lo resucito.
function deshacerEdicion(lista, antes) {
  const ahora = lista.find((g) => g.id === antes?.id);
  if (!ahora || ahora === antes) return lista;
  const vuelto = lista.map((g) => (g.id === antes.id ? antes : g));
  // Si le cambiaste el día, cambiarDia lo movió de sitio; lo devuelvo al suyo.
  return ahora.cuando === antes.cuando ? vuelto : vuelto.sort((x, y) => y.cuando - x.cuando);
}

// Lo que dice el aviso de deshacer: lo que más se nota de lo que cambió.
function fraseEdicion(antes, despues) {
  const concepto = despues.concepto || antes.concepto || tr("gastos.sinConcepto");
  const dinero = (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(n));
  if (antes.cantidad !== despues.cantidad) {
    return tr("editado.importe", { concepto, antes: dinero(antes.cantidad), despues: `${dinero(despues.cantidad)} ${despues.from}` });
  }
  if (antes.concepto !== despues.concepto) {
    return tr("editado.concepto", { antes: antes.concepto || tr("gastos.sinConcepto"), despues: concepto });
  }
  if (despues.cobrado && antes.valor !== despues.valor) {
    return tr("editado.cobrado", { concepto, valor: `${dinero(despues.valor)} ${despues.to}`, pct: numeros({ maximumFractionDigits: 2 }).format(despues.comision) });
  }
  if (antes.cuando !== despues.cuando) return tr("editado.dia", { concepto, dia: fechaCorta(isoLocal(new Date(despues.cuando))) });
  return tr("editado.otro", { concepto });
}

// Varios a la vez: los eliges en la lista y les cambias la categoría, los
// mueves o los quitas de golpe. Lo elegido es una lista de ids, en el orden en
// que los marcaste.
const alternarVarios = (elegidos, id) => (elegidos.includes(id) ? elegidos.filter((e) => e !== id) : [...elegidos, id]);

// Con Shift, del último que marcaste a este, en el orden en que salen en la
// lista. Los de en medio se marcan todos, sin desmarcar ninguno.
function rangoVarios(elegidos, orden, desde, hasta) {
  const a = orden.indexOf(desde);
  const b = orden.indexOf(hasta);
  if (a === -1 || b === -1) return alternarVarios(elegidos, hasta);
  const tramo = orden.slice(Math.min(a, b), Math.max(a, b) + 1);
  return [...elegidos, ...tramo.filter((id) => !elegidos.includes(id))];
}

// Cuántos y cuánto suman. Si van en divisas distintas (gastos de antes de un
// cambio de tu divisa) el total no diría nada, así que no lo doy.
function resumenVarios(lista, elegidos) {
  const cuales = lista.filter((g) => elegidos.includes(g.id));
  const divisas = new Set(cuales.map((g) => g.to));
  return {
    n: cuales.length,
    total: divisas.size === 1 ? cuales.reduce((suma, g) => suma + g.valor, 0) : null,
    to: divisas.size === 1 ? [...divisas][0] : null,
  };
}

// Con lo que tenía cada uno antes, para poder deshacerlo.
function recategorizarVarios(lista, elegidos, categoria) {
  if (!esCategoria(categoria)) return { lista, antes: [] };
  const antes = [];
  const nueva = lista.map((g) => {
    if (!elegidos.includes(g.id) || g.categoria === categoria) return g;
    antes.push({ id: g.id, categoria: g.categoria });
    return { ...g, categoria };
  });
  return { lista: antes.length ? nueva : lista, antes };
}

// Conceptos que son lo mismo escrito de otra forma: "Taxi" y "taxis",
// "7-Eleven" y "7eleven", "starbuks" y "starbucks". Las mayúsculas y las tildes
// ya se juntan solas; esto pilla plurales, espacios, guiones y una errata.
// La errata solo en palabras largas y sin tocar el principio: "hotel" y
// "hostel" no son lo mismo.
const sinSignos = (texto) => normalizar(texto).replace(/[^a-z0-9]+/g, " ").trim();

function unaLetraDistinta(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  // Cambiada, sobra o falta, y el resto igual.
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
}

const mismaPalabra = (a, b) => a === b || `${a}s` === b || `${b}s` === a || `${a}es` === b || `${b}es` === a;

function sonGemelos(a, b) {
  const x = sinSignos(a);
  const y = sinSignos(b);
  if (!x || !y) return false;
  if (x.replace(/ /g, "") === y.replace(/ /g, "")) return true;
  const px = x.split(" ");
  const py = y.split(" ");
  if (px.length === py.length && px.every((p, i) => mismaPalabra(p, py[i]))) return true;
  const jx = x.replace(/ /g, "");
  const jy = y.replace(/ /g, "");
  return Math.min(jx.length, jy.length) >= 7 && jx.slice(0, 2) === jy.slice(0, 2) && unaLetraDistinta(jx, jy);
}

const claveGemelos = (conceptos) => conceptos.map((c) => normalizar(c)).sort().join("|");

// Los grupos de gemelos, cada uno con el que más has usado delante, que es el
// que se queda. Los que dijiste que no son lo mismo no vuelven a salir.
function conceptosGemelos(gastos, separados = []) {
  const usados = contarConceptos(gastos.filter((g) => !/^\d+\/\d+(?: ·|$)/.test(g.concepto ?? "")));
  const grupos = [];
  for (const u of usados) {
    const suyo = grupos.find((gr) => gr.some((o) => sonGemelos(o.concepto, u.concepto)));
    if (suyo) suyo.push(u);
    else grupos.push([u]);
  }
  return grupos
    .filter((gr) => gr.length > 1)
    .map((gr) => ({
      principal: gr[0].concepto,
      otros: gr.slice(1).map((o) => o.concepto),
      veces: gr.reduce((s, o) => s + o.veces, 0),
      clave: claveGemelos(gr.map((o) => o.concepto)),
    }))
    .filter((g) => !separados.includes(g.clave));
}

// Todos pasan a llamarse como el principal. Guarda cómo se llamaban para deshacer.
function juntarConceptos(lista, principal, otros) {
  const fuera = new Set(otros.map((c) => normalizar(limpiarConcepto(c))));
  const antes = [];
  const nueva = lista.map((g) => {
    if (!fuera.has(normalizar(limpiarConcepto(g.concepto)))) return g;
    antes.push({ id: g.id, concepto: g.concepto });
    return { ...g, concepto: principal };
  });
  return { lista: antes.length ? nueva : lista, antes };
}

const deshacerConceptos = (lista, antes) => lista.map((g) => {
  const era = antes.find((a) => a.id === g.id);
  return era ? { ...g, concepto: era.concepto } : g;
});

const deshacerCategorias = (lista, antes) => lista.map((g) => {
  const era = antes.find((a) => a.id === g.id);
  return era ? { ...g, categoria: era.categoria } : g;
});

// Cada uno con su sitio, para que deshacer los deje donde estaban.
function quitarVarios(lista, elegidos) {
  const quitados = [];
  lista.forEach((gasto, indice) => {
    if (elegidos.includes(gasto.id)) quitados.push({ gasto, indice });
  });
  return { lista: lista.filter((g) => !elegidos.includes(g.id)), quitados };
}

// De menor a mayor sitio: así cada uno cae donde estaba aunque los de antes
// aún no hayan vuelto.
const devolverVarios = (lista, quitados) => [...quitados]
  .sort((a, b) => a.indice - b.indice)
  .reduce((nueva, { gasto, indice }) => devolverGasto(nueva, gasto, indice), lista);

// La galería de tiques: los gastos del viaje que tienen foto, del más nuevo al
// más viejo, con los de empresa marcados. Y cuántos de empresa se han quedado
// sin la suya, que esos son los que te pedirán al volver.
function galeriaTiques(gastos, empresa, conTique) {
  const con = (lista, deEmpresa) => (lista ?? []).filter((g) => conTique.has(g.id)).map((g) => ({ gasto: g, empresa: deEmpresa }));
  const fotos = [...con(gastos, false), ...con(empresa, true)].sort((a, b) => b.gasto.cuando - a.gasto.cuando);
  if (!fotos.length) return null;
  return {
    fotos,
    totales: sumarPorDivisa(fotos.map((f) => f.gasto)),
    faltanEmpresa: (empresa ?? []).filter((g) => !conTique.has(g.id)).length,
  };
}
