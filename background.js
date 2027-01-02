// El service worker no carga la lógica solo; importScripts sí vale porque no es
// un módulo, igual que en el popup. Los trozos, en el mismo orden que allí.
const LOGICA = ["divisas", "conversor", "alli", "leer", "gastos", "viajes", "presupuesto", "copiar", "medidas", "avisos", "datos", "web", "mapa"]
  .map((trozo) => `logica/${trozo}.js`);
importScripts("comun/textos.js", "comun/tema.js", ...LOGICA);

const IDIOMA_KEY = "idioma";

// El de Chrome ya, y en cuanto se lea lo guardado, el que hayas elegido. Lo
// que dependa del idioma espera a esta promesa: si el service worker se acaba
// de despertar por un clic, la lectura puede no haber llegado.
ponerIdioma(idiomaPara(chrome.i18n.getUILanguage()));
let idiomaListo = aplicarIdioma();
// Los nombres de tus categorías, para los gastos que apuntas desde la barra.
chrome.storage.local.get("categoriasPropias").then(({ categoriasPropias }) => ponerCategoriasPropias(categoriasPropias));

async function aplicarIdioma() {
  const { [IDIOMA_KEY]: guardado } = await chrome.storage.local.get(IDIOMA_KEY);
  ponerIdioma(idiomaElegido(guardado, chrome.i18n.getUILanguage()));
  return guardado ?? "auto";
}

const TIMEOUT_MS = 8000;

// Pedidos en el momento y no guardados al arrancar: numeros() ya los cachea, y
// así siguen el idioma aunque cambie con el service worker vivo.
const nf = { format: (n) => numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) };
const nfRate = { format: (n) => tasaLegible(n) };

// Los títulos van en el idioma de ahora, así que al cambiarlo los rehago todos.
// Y todos de golpe: al actualizar la extensión los de antes pueden seguir ahí, y
// crear uno con un id repetido falla. En cola, porque dos a la vez (instalar y
// cambiar el idioma, o dos clics seguidos) se mezclaban y salían repetidos.
let colaMenus = Promise.resolve();

function crearMenus() {
  colaMenus = colaMenus.then(hacerMenus, hacerMenus);
  return colaMenus;
}

async function hacerMenus() {
  const elegido = await idiomaListo;
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: "convertir",
    title: tr("menu.convertir"),
    contexts: ["selection"],
  });
  chrome.contextMenus.create({
    id: "precios",
    title: tr("menu.precios"),
    contexts: ["page"],
  });
  // Estos salen al hacer clic derecho en el icono de la barra, no en la página.
  chrome.contextMenus.create({ id: "gastos", title: tr("menu.gastos"), contexts: ["action"] });
  const { insigniaActiva = true } = await chrome.storage.local.get("insigniaActiva");
  chrome.contextMenus.create({
    id: "insignia",
    title: tr("menu.insignia"),
    type: "checkbox",
    checked: insigniaActiva,
    contexts: ["action"],
  });
  // Antes era una casilla; el "No" de ahora es la casilla quitada.
  const { recordatorioActivo = true, recordatorioHora } = await chrome.storage.local.get(["recordatorioActivo", "recordatorioHora"]);
  const horaElegida = recordatorioActivo ? leerHoraRecordatorio(recordatorioHora) : "no";
  chrome.contextMenus.create({ id: "recordatorio", title: tr("menu.recordatorio"), contexts: ["action"] });
  const horas = RECORDATORIO_HORAS.map((h) => [h, tr("menu.recordatorio.hora", { hora: fechas({ hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, h)) })]);
  for (const [valor, titulo] of [...horas, ["no", tr("menu.recordatorio.no")]]) {
    chrome.contextMenus.create({
      id: `recordatorio:${valor}`,
      parentId: "recordatorio",
      title: titulo,
      type: "radio",
      checked: valor === horaElegida,
      contexts: ["action"],
    });
  }
  const { tema, acento, compacto = false, tamano, daltonico = false } = await chrome.storage.local.get(["tema", "acento", "compacto", "tamano", "daltonico"]);
  chrome.contextMenus.create({ id: "tema", title: tr("menu.tema"), contexts: ["action"] });
  for (const valor of TEMAS) {
    chrome.contextMenus.create({
      id: `tema:${valor}`,
      parentId: "tema",
      title: tr(`menu.tema.${valor}`),
      type: "radio",
      checked: valor === leerTema(tema),
      contexts: ["action"],
    });
  }
  // La raya separa los dos grupos: sin ella Chrome los trataría como uno solo.
  chrome.contextMenus.create({ id: "tema-raya", parentId: "tema", type: "separator", contexts: ["action"] });
  for (const valor of ACENTOS) {
    chrome.contextMenus.create({
      id: `acento:${valor}`,
      parentId: "tema",
      title: tr(`acento.${valor}`),
      type: "radio",
      checked: valor === leerAcento(acento),
      contexts: ["action"],
    });
  }
  chrome.contextMenus.create({ id: "tema-raya2", parentId: "tema", type: "separator", contexts: ["action"] });
  chrome.contextMenus.create({ id: "compacto", parentId: "tema", title: tr("menu.compacto"), type: "checkbox", checked: compacto === true, contexts: ["action"] });
  chrome.contextMenus.create({ id: "daltonico", parentId: "tema", title: tr("menu.daltonico"), type: "checkbox", checked: daltonico === true, contexts: ["action"] });
  chrome.contextMenus.create({ id: "tema-raya3", parentId: "tema", type: "separator", contexts: ["action"] });
  for (const valor of TAMANOS_TEXTO) {
    chrome.contextMenus.create({
      id: `tamano:${valor}`,
      parentId: "tema",
      title: tr(`tamano.${valor}`),
      type: "radio",
      checked: valor === leerTamanoTexto(tamano),
      contexts: ["action"],
    });
  }
  chrome.contextMenus.create({ id: "idioma", title: tr("menu.idioma"), contexts: ["action"] });
  const opciones = [["auto", tr("menu.idioma.auto")], ...Object.entries(NOMBRES_IDIOMA)];
  for (const [valor, titulo] of opciones) {
    chrome.contextMenus.create({
      id: `idioma:${valor}`,
      parentId: "idioma",
      title: titulo,
      type: "radio",
      checked: valor === elegido,
      contexts: ["action"],
    });
  }
}

chrome.runtime.onInstalled.addListener(async (detalles) => {
  if (tocaBienvenida(detalles.reason)) chrome.tabs.create({ url: chrome.runtime.getURL("paginas/bienvenida.html") });
  // Me apunto de qué versión vienes, para que el popup sepa qué enseñarte de nuevo.
  const { versionVista } = await chrome.storage.local.get("versionVista");
  const vista = versionVistaAlInstalar(detalles, versionVista, chrome.runtime.getManifest().version);
  if (vista) await chrome.storage.local.set({ versionVista: vista });
  await crearMenus();
  // Antes se llamaba "insignia"; si vienes de esa versión, fuera la vieja para
  // no tener dos sonando a la vez.
  await chrome.alarms.clear("insignia");
  chrome.alarms.create("cada-hora", { periodInMinutes: 60 });
  actualizarInsignia();
  pintarAroIcono();
  revisarAvisos();
  guardarCopiaAuto();
  mezclarSync();
  avisarCambioDePais();
  avisarCambiarAntes();
  avisarSubidas();
});

chrome.runtime.onStartup.addListener(() => {
  guardarCopiaAuto();
  mezclarSync();
  actualizarInsignia();
  pintarAroIcono();
  revisarAvisos();
  recordarGastos();
  resumirSemana();
  avisarTaxFree();
  avisarFestivo();
  avisarDeudas();
  avisarArchivar();
  avisarPendientes();
  avisarRetenciones();
  avisarCobros();
  avisarCambioDePais();
});

// Si no cabe, mejor quedarse sin la copia que estorbar a lo demás.
async function guardarCopiaAuto() {
  try {
    const todo = await chrome.storage.local.get(null);
    const datos = limpiarCopia(todo);
    if (!tocaCopiaAuto(todo.copiasAuto, datos)) return;
    await chrome.storage.local.set({ copiasAuto: apuntarCopiaAuto(todo.copiasAuto, datos) });
  } catch (error) {
    console.warn("No se pudo hacer la copia del día", error);
  }
}

// Con la de cada hora basta: salta en la hora que hayas elegido, y si a esa
// hora tenías Chrome cerrado, al abrirlo.
chrome.alarms.onAlarm.addListener((alarma) => {
  if (alarma.name !== "cada-hora") return;
  guardarCopiaAuto();
  actualizarInsignia();
  pintarAroIcono();
  revisarAvisos();
  recordarGastos();
  resumirSemana();
  avisarTaxFree();
  avisarFestivo();
  avisarDeudas();
  avisarArchivar();
  avisarPendientes();
  avisarRetenciones();
  avisarCobros();
  avisarCambioDePais();
});

// Las preferencias van y vienen con tu cuenta de Chrome. Si no tienes la
// sincronización puesta, storage.sync se queda en este ordenador y no pasa nada.
// Lo que se borra aquí se borra allí, como quitar el sueldo por hora.
async function subirSync(cambios) {
  const claves = Object.keys(cambios).filter((c) => CLAVES_SYNC.includes(c));
  if (!claves.length) return;
  try {
    const quitar = claves.filter((c) => cambios[c].newValue === undefined);
    const nube = await chrome.storage.sync.get(claves);
    const nuevos = cambiosSync(Object.fromEntries(claves.map((c) => [c, cambios[c].newValue])), nube);
    if (Object.keys(nuevos).length) await chrome.storage.sync.set(nuevos);
    const sobran = quitar.filter((c) => c in nube);
    if (sobran.length) await chrome.storage.sync.remove(sobran);
  } catch (error) {
    console.warn("No se pudieron subir las preferencias", error);
  }
}

async function bajarSync(cambios) {
  const claves = Object.keys(cambios).filter((c) => CLAVES_SYNC.includes(c));
  if (!claves.length) return;
  try {
    const local = await chrome.storage.local.get(claves);
    const nuevos = cambiosSync(Object.fromEntries(claves.map((c) => [c, cambios[c].newValue])), local);
    if (Object.keys(nuevos).length) await chrome.storage.local.set(nuevos);
    const sobran = claves.filter((c) => cambios[c].newValue === undefined && c in local);
    if (sobran.length) await chrome.storage.local.remove(sobran);
  } catch (error) {
    console.warn("No se pudieron bajar las preferencias", error);
  }
}

async function mezclarSync() {
  try {
    const [local, nube] = await Promise.all([chrome.storage.local.get(CLAVES_SYNC), chrome.storage.sync.get(CLAVES_SYNC)]);
    const { aLocal, aNube } = mezclaInicial(local, nube);
    if (Object.keys(aLocal).length) await chrome.storage.local.set(aLocal);
    if (Object.keys(aNube).length) await chrome.storage.sync.set(aNube);
  } catch (error) {
    console.warn("No se pudieron mezclar las preferencias", error);
  }
}

// El popup guarda el par al cambiarlo; con esto el icono cambia a la vez.
chrome.storage.onChanged.addListener((cambios, zona) => {
  if (zona === "sync") {
    bajarSync(cambios);
    return;
  }
  if (zona !== "local") return;
  subirSync(cambios);
  if (cambios.categoriasPropias) ponerCategoriasPropias(cambios.categoriasPropias.newValue);
  // Si llegan del otro ordenador, el menú del icono tiene que enseñarlas.
  if (cambios.insigniaActiva || cambios.recordatorioActivo || cambios.recordatorioHora || cambios.tema || cambios.acento || cambios.compacto || cambios.tamano || cambios.daltonico) crearMenus();
  if (cambios.viajes) {
    revisarPresupuesto(cambios.viajes.oldValue, cambios.viajes.newValue);
    ponerTitulo();
    pintarAroIcono();
  }
  if (cambios[IDIOMA_KEY]) {
    idiomaListo = aplicarIdioma();
    crearMenus();
    actualizarInsignia();
    return;
  }
  if (cambios.lastPair || cambios.insigniaActiva) actualizarInsignia();
});

const TITULO = "ConversorDivisas (Ctrl+Shift+U)";
const COLORES = { sube: "#4EA96B", baja: "#E5534B", igual: "#E8B75C" };

// Pido una semana y me quedo con los dos últimos días publicados: así el lunes
// compara con el viernes y un festivo no deja la flecha sin nada con qué comparar.
async function serieCorta(from, to, dias = 10) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(urlSerie(from, to, startDateFor(dias)), { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = aFormatoV1(await response.json(), true);
    return Object.keys(data.rates ?? {})
      .sort()
      .map((fecha) => ({ fecha, valor: data.rates[fecha]?.[to] }))
      .filter((p) => typeof p.valor === "number");
  } finally {
    clearTimeout(timer);
  }
}

let insigniaId = 0;

async function actualizarInsignia() {
  const actual = ++insigniaId;
  await idiomaListo;
  const { insigniaActiva = true } = await chrome.storage.local.get("insigniaActiva");
  const par = await leerPar();

  if (!insigniaActiva || par.from === par.to) {
    await chrome.action.setBadgeText({ text: "" });
    await ponerTitulo("");
    return;
  }

  try {
    const puntos = await serieCorta(par.from, par.to);
    // Si mientras tanto has cambiado de par, esta respuesta ya no vale.
    if (actual !== insigniaId || puntos.length === 0) return;
    const valores = puntos.map((p) => p.valor);
    const rate = valores[valores.length - 1];
    const cambio = cambioDiario(valores);
    const texto = textoInsignia(rate);
    const color = COLORES[sentidoDe(cambio)];
    const antes = await chrome.action.getBadgeText({});

    await chrome.action.setBadgeTextColor({ color: "#0B0E13" });
    await ponerTitulo(tituloInsignia(par, rate, cambio, puntos[puntos.length - 1].fecha));
    await chrome.action.setBadgeText({ text: texto });
    // Si la cifra ha cambiado, un destello en blanco antes del color: es el
    // latido de la cifra del popup, pero en el icono.
    if (antes && antes !== texto) {
      await chrome.action.setBadgeBackgroundColor({ color: "#FFFFFF" });
      await new Promise((r) => setTimeout(r, 450));
      if (actual !== insigniaId) return;
    }
    await chrome.action.setBadgeBackgroundColor({ color });
  } catch (error) {
    // Sin conexión me quedo con lo que hubiera: la tasa de hace una hora sigue
    // siendo mejor que un icono vacío.
    console.warn("No se pudo actualizar la insignia", error);
  }
}

// La línea de la tasa se queda en la sesión: al apuntar un gasto rehago el
// título con lo de hoy sin volver a pedir la tasa a la red.
async function ponerTitulo(lineaTasa) {
  try {
    if (lineaTasa === undefined) ({ tituloTasa: lineaTasa = "" } = await chrome.storage.session.get("tituloTasa"));
    else await chrome.storage.session.set({ tituloTasa: lineaTasa });
    await idiomaListo;
    const { viajes } = await chrome.storage.local.get("viajes");
    const deHoy = viajes ? tituloHoy(viajeActivo(leerViajes(viajes))) : "";
    await chrome.action.setTitle({ title: [lineaTasa, deHoy, TITULO].filter(Boolean).join("\n") });
  } catch (error) {
    console.warn("No se pudo poner el título", error);
  }
}

async function leerPar() {
  const { lastPair } = await chrome.storage.local.get("lastPair");
  if (lastPair && isValidCode(lastPair.from) && isValidCode(lastPair.to)) return lastPair;
  // Lo mismo que el popup la primera vez, para que el icono no diga otra cosa.
  const { from, to } = parPorIdioma(navigator.languages);
  return { from, to };
}

// Tu divisa, si la has elegido en la bienvenida. Sin ella no adivino nada: lo
// seleccionado va al par, como ha ido siempre.
async function leerCasa() {
  const { divisaCasa } = await chrome.storage.local.get("divisaCasa");
  return leerDivisaCasa(divisaCasa);
}

// Si el popup ya pidió hoy esta tasa la aprovecho. No escribo en la caché: eso
// es cosa del popup, y dos sitios escribiendo acabarían pisándose.
async function tasa(from, to) {
  if (from === to) return { rate: 1, date: null };

  const { rateCache, tasasPropias } = await chrome.storage.local.get(["rateCache", "tasasPropias"]);
  // La tuya manda, como en el popup: si allí conviertes al blue, aquí también.
  const propia = tasaPropia(tasasPropias, from, to);
  if (propia !== null) return { rate: propia, date: hoy(), propia: true };
  const guardada = rateCache?.[`${from}${to}`];
  if (isFresh(guardada)) return { rate: guardada.rate, date: guardada.date };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(urlTasa(from, to), { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = aFormatoV1(await response.json());
    const value = data.rates?.[to];
    if (typeof value !== "number") throw new Error("Respuesta inesperada");
    return { rate: value, date: data.date };
  } finally {
    clearTimeout(timer);
  }
}

// La tarjeta vive en la página y no carga textos.js: le mando ya traducido lo
// que va a enseñar y el idioma para los números.
function paraLaTarjeta(datos) {
  return {
    ...datos,
    billete: datos.estado === "ok" ? billeteTarjeta(datos.from, datos.to) : null,
    locale: localeActual(),
    textos: {
      dialogo: tr("tarjeta"),
      cerrar: tr("cerrar"),
      mover: tr("tarjeta.mover"),
      copiar: tr("copiar"),
      copiado: tr("copiado"),
      fallo: tr("copiar.fallo"),
      cita: tr("tarjeta.cita"),
      guardar: tr("guardado.boton"),
      compras: tr("tarjeta.compras"),
      comprasQuitar: tr("tarjeta.compras.quitar"),
      avisar: tr("tarjeta.aviso.boton"),
      avisoEtiqueta: tr("tarjeta.aviso.etiqueta"),
      avisoOk: tr("tarjeta.aviso.ok"),
      gasto: tr("tarjeta.gasto"),
      escribir: tr("tarjeta.escribir"),
      escribirTitulo: tr("tarjeta.escribir.titulo"),
      concepto: tr("tarjeta.concepto"),
      apuntado: tr("tarjeta.apuntado"),
      noApuntado: tr("tarjeta.noApuntado"),
      girar: tr("dorso.girar"),
      volver: tr("dorso.volver"),
    },
  };
}

// La url es la de la pestaña: en amazon.co.jp un "1.299" sin nada son yenes.
async function calcular(texto, url = null) {
  const web = divisaDeLaWeb(url);
  const parGuardado = await leerPar();
  // Si los dos precios no parecen el mismo en dos divisas, la selección se lee como siempre.
  let cobro = leerCobro(texto, parGuardado);
  const dcc = cobro ? await analizarDcc(cobro) : null;
  if (!dcc) cobro = null;
  const suma = cobro ? null : sumarSeleccion(texto, web);
  // Con la divisa escrita es un precio. Sin ella, "65 mph" en amazon.co.jp no son yenes.
  const medida = cobro || suma || divisaDe(texto) ? null : medidaDeSeleccion(texto);
  // Una fecha que se lee de dos maneras: las dos, y que elijas tú.
  const ambigua = cobro || suma ? null : fechaAmbigua(texto);
  if (ambigua) {
    const linea = textoFechaAmbigua(ambigua);
    return { estado: "medida", fecha: true, original: ambigua.original, texto: linea, copia: linea, nota: tr("fechaAmbigua.nota") };
  }
  if (medida) return { estado: "medida", original: medida.de, texto: medida.a, copia: medida.a, frase: medida.frase, escribir: anadidoConvertido({ texto: medida.a }) };
  const leido = cobro ? { cantidad: cobro.cantidad, divisa: cobro.from } : suma ?? leerSeleccion(texto, web);
  if (!leido) return { estado: "nada", original: texto, mensaje: tr("tarjeta.nada") };

  const { from, to } = destinoPara(leido.divisa, parGuardado, await leerCasa());
  try {
    const { rate, date } = await tasa(from, to);
    const resultado = leido.cantidad * rate;
    return {
      ...(await enElPresupuesto({ cantidad: leido.cantidad, from, to }, rate)),
      ...(dcc ? { dcc } : {}),
      ...siTeLoEnvian({ cantidad: leido.cantidad, from, to }, rate),
      ...(await conLoGuardado({ cantidad: leido.cantidad, from, web: url }, resultado, to)),
      ...paraAvisar(resultado, from, to),
      ...(await otrasDivisas({ cantidad: leido.cantidad, from, to })),
      ...(await enTrabajo({ cantidad: leido.cantidad, from, to }, resultado)),
      ...(comoAlliEnTarjeta({ cantidad: leido.cantidad, from, to }) ? { alli: comoAlliEnTarjeta({ cantidad: leido.cantidad, from, to }) } : {}),
      estado: "ok",
      original: `${cifraConversion(leido.cantidad)} ${from}`,
      nota: notaDeLaTarjeta({ suma, leido, from, url }),
      resultado,
      copia: textoParaCopiar(resultado),
      frase: fraseParaCopiar({ cantidad: leido.cantidad, from, valor: resultado, to }),
      escribir: anadidoConvertido({ valor: resultado, to }),
      texto: cifraConversion(resultado),
      from,
      to,
      tasa: `1 ${from} = ${nfRate.format(rate)} ${to}`,
      fecha: date ? fechaCorta(date) : null,
      cantidad: leido.cantidad,
    };
  } catch (error) {
    return { estado: "error", original: texto, mensaje: errorMessageFor(error) };
  }
}

// Tus otras divisas, plegadas debajo. Si no llegan las tasas, la tarjeta sale igual.
async function otrasDivisas(precio) {
  try {
    const [rates, { divisasExtra }] = await Promise.all([tasasDe(precio.from), chrome.storage.local.get("divisasExtra")]);
    const filas = otrasEnTarjeta(precio, divisasExtra, rates);
    return filas.length ? { otras: { filas, boton: tr("tarjeta.otras", { n: filas.length }), copiar: tr("tarjeta.otraCopiar") } } : {};
  } catch (error) {
    console.warn("No se pudieron mirar tus otras divisas", error);
    return {};
  }
}

// Lo que es en trabajo, si tienes puesto lo que ganas a la hora.
async function enTrabajo(precio, resultado) {
  try {
    const { sueldoHora } = await chrome.storage.local.get("sueldoHora");
    const hora = leerCafe(sueldoHora);
    if (!hora) return {};
    const cantidades = [{ valor: precio.cantidad, divisa: precio.from }, { valor: resultado, divisa: precio.to }];
    const rate = cantidades.some((c) => c.divisa === hora.divisa) ? null : (await tasasDe(precio.from))[hora.divisa];
    const trabajo = trabajoEnTarjeta(hora, cantidades, rate);
    return trabajo ? { trabajo } : {};
  } catch (error) {
    console.warn("No se pudo mirar lo que es en trabajo", error);
    return {};
  }
}

function notaDeLaTarjeta({ suma, leido, from, url }) {
  if (suma) return notaDeSuma(suma.cantidades);
  if (leido.deLaWeb) return tr("tarjeta.deLaWeb", { from, web: new URL(url).hostname.replace(/^www\./, "") });
  return leido.divisa ? "" : tr("tarjeta.sinDivisa", { from });
}

// Con el mismo gasto que apuntaría el botón, comisión incluida, para que lo que
// dice la tarjeta cuadre con lo que luego sale en la cartera.
async function enElPresupuesto(precio, rate) {
  try {
    const { viajes, viaje, ...datos } = await paraApuntar();
    const r = presupuestoEnTarjeta(viaje, gastoDeTarjeta(precio, await leerPar(), { ...datos, tasa: rate }));
    return r ? { presupuesto: { ...r, texto: textoPresupuestoTarjeta(r) } } : {};
  } catch (error) {
    console.warn("No se pudo mirar el presupuesto", error);
    return {};
  }
}

// Si el precio ya está en tu divisa no hay cambio que esperar, y la campana no sale.
function paraAvisar(valor, from, to) {
  const sugerido = from === to ? null : maximoSugerido(valor);
  return sugerido ? { aviso: { sugerido: Number.isInteger(sugerido) ? String(sugerido) : textoParaCopiar(sugerido), campo: tr("tarjeta.aviso.campo", { to }) } } : {};
}

async function avisarDesdeTarjeta({ cantidad, from, to, maximo }) {
  await idiomaListo;
  const { rate } = await tasa(from, to);
  const { avisos: guardados } = await chrome.storage.local.get("avisos");
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const r = avisoDesdeTarjeta(guardados, { cantidad, from, to }, leerNumero(String(maximo ?? "")), rate, id);
  if (r.problema) {
    const porQue = {
      escribe: tr("tarjeta.aviso.escribe", { to }),
      yaCuesta: tr("avisos.yaCuesta", { cuesta: cifraGasto(cantidad * rate, to) }),
      repetido: tr("tarjeta.aviso.repetido"),
      lleno: tr("avisos.lleno", { max: AVISOS_MAX }),
    };
    return { ok: false, mensaje: porQue[r.problema] ?? tr("avisos.noSe") };
  }
  await chrome.storage.local.set({ avisos: r.avisos });
  return { ok: true, mensaje: tr("tarjeta.aviso.hecho", { maximo: cifraGasto(r.aviso.maximo, to) }) };
}

const GUARDADO_KEY = "precioGuardado";

async function conLoGuardado(precio, valor, to) {
  try {
    const { [GUARDADO_KEY]: crudo } = await chrome.storage.local.get(GUARDADO_KEY);
    const guardado = leerGuardado(crudo);
    if (!guardado) return {};
    if (esElGuardado(guardado, precio)) return { guardado: { esEste: true, tono: "normal", texto: tr("guardado.esEste") } };
    const { rate } = await tasa(guardado.from, to);
    const r = compararConGuardado(guardado, precio, valor, guardado.cantidad * rate);
    return r ? { guardado: { tono: r.donde === "aqui" ? "bien" : r.donde === "alli" ? "caro" : "normal", texto: textoGuardado(r, to) } } : {};
  } catch (error) {
    console.warn("No se pudo mirar el precio guardado", error);
    return {};
  }
}

// Solo si lo convertido es el precio del producto de la página: en un listado
// cada precio es de una cosa, y compararlos entre visitas no diría nada.
const VISTOS_KEY = "preciosVistos";

async function conLoVisto(sinNombre, url, producto) {
  if (sinNombre.estado !== "ok" || !producto || producto.cantidad !== sinNombre.cantidad || producto.divisa !== sinNombre.from) return sinNombre;
  // El nombre, para que en Compras no quede como un precio suelto.
  const datos = { ...sinNombre, producto: producto.nombre };
  try {
    const { [VISTOS_KEY]: vistos } = await chrome.storage.local.get(VISTOS_KEY);
    const precio = { cantidad: datos.cantidad, from: datos.from, to: datos.to, valor: datos.resultado };
    const hoy = isoLocal(new Date());
    const visto = textoVisto(cambioDesdeVisto(vistos, url, precio, hoy));
    await chrome.storage.local.set({ [VISTOS_KEY]: apuntarVisto(vistos, url, precio, hoy) });
    return visto ? { ...datos, visto } : datos;
  } catch (error) {
    console.warn("No se pudo mirar lo visto", error);
    return datos;
  }
}

async function productoDeLaPestana(tab) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: leerPrecioDePagina });
    return precioDeLaPagina(result, divisaDeLaWeb(result?.url));
  } catch (error) {
    return null;
  }
}

// La chincheta guarda, y pulsada otra vez sobre el mismo, lo suelta.
async function guardarDesdeTarjeta(precio) {
  await idiomaListo;
  const { [GUARDADO_KEY]: crudo } = await chrome.storage.local.get(GUARDADO_KEY);
  if (esElGuardado(leerGuardado(crudo), precio)) {
    await chrome.storage.local.remove(GUARDADO_KEY);
    return { ok: true, guardado: false, mensaje: tr("guardado.quitado") };
  }
  const nuevo = crearGuardado(precio);
  if (!nuevo) return { ok: false, mensaje: tr("guardado.noSePudo") };
  await chrome.storage.local.set({ [GUARDADO_KEY]: nuevo });
  return { ok: true, guardado: true, mensaje: tr("guardado.hecho") };
}

// La bolsa: el precio a Compras del viaje abierto. Pulsada otra vez, lo quita.
async function comprasDesdeTarjeta({ quitar, ...precio }) {
  await idiomaListo;
  const { viajes, viaje, id, cuando } = await paraApuntar();
  if (quitar) {
    // Lo busco en todos, que entre medias puedes haber cambiado de viaje.
    const suyo = viajes.lista.find((v) => leerPlaneadas(v.planeadas).some((c) => c.id === quitar));
    if (suyo) await chrome.storage.local.set({ viajes: cambiarViaje(viajes, suyo.id, { planeadas: quitarPlaneada(suyo.planeadas, quitar) }) });
    return { ok: true, id: null, mensaje: tr("tarjeta.compras.quitado") };
  }
  const lista = leerPlaneadas(viaje.planeadas);
  if (lista.length >= PLANEADAS_MAX) return { ok: false, mensaje: tr("tarjeta.compras.llena", { max: PLANEADAS_MAX }) };
  const { rate } = await tasa(precio.from, precio.to);
  const planeada = planeadaDeTarjeta(precio, await leerPar(), { id, cuando, tasa: rate, tuya: viaje.presupuesto?.to });
  if (!planeada) return { ok: false, mensaje: tr("tarjeta.noApuntado") };
  await chrome.storage.local.set({ viajes: cambiarViaje(viajes, viaje.id, { planeadas: apuntarPlaneada(lista, planeada) }) });
  return { ok: true, id, mensaje: viaje.nombre ? tr("tarjeta.compras.hechoEn", { viaje: viaje.nombre }) : tr("tarjeta.compras.hecho") };
}

// El país para el IVA sale del idioma del navegador, como el nivel de precios.
function siTeLoEnvian(precio, rate) {
  const textos = textoCompraDeFuera(compraDeFuera(precio, rate, navigator.languages));
  return textos ? { fuera: { ...textos, boton: tr("fuera.boton") } } : {};
}

async function analizarDcc(cobro) {
  try {
    const { rate } = await tasa(cobro.from, cobro.to);
    const { comisionBanco } = await chrome.storage.local.get("comisionBanco");
    const r = analizarCobro(cobro, rate, leerComision(comisionBanco));
    return r && { tono: r.aceptar ? "bien" : r.veredicto, texto: textoCobro(r) };
  } catch (error) {
    console.warn("No se pudo mirar el cobro", error);
    return null;
  }
}

function enPagina(tabId, datos) {
  return chrome.scripting.executeScript({
    target: { tabId },
    func: (d) => window.__conversorDivisas.mostrar(d),
    args: [datos],
  });
}

// Dentro de un iframe manda la tienda del iframe, no la de la pestaña.
const paginaDe = (info, tab) => info.frameUrl ?? info.pageUrl ?? tab?.url ?? null;

// Al convertir desde la web el icono de la barra da una vuelta, como una moneda
// que lanzas. Solo en esa pestaña, y al acabar vuelve el de siempre.
const ICONO_BARRA = { 16: "icons/icon16.png", 32: "icons/icon48.png" };
let iconoBitmaps = null;
const girandoEn = new Set();

async function bitmapsIcono() {
  iconoBitmaps ??= Object.fromEntries(await Promise.all(Object.entries(ICONO_BARRA).map(async ([tam, ruta]) => {
    const blob = await (await fetch(chrome.runtime.getURL(ruta))).blob();
    return [tam, await createImageBitmap(blob)];
  })));
  return iconoBitmaps;
}

async function girarIcono(tabId) {
  if (girandoEn.has(tabId)) return;
  girandoEn.add(tabId);
  try {
    await bitmapsIcono();
    for (const fotograma of vueltaMoneda()) {
      const imageData = {};
      for (const [tam, bitmap] of Object.entries(iconoBitmaps)) imageData[tam] = caraDeMoneda(bitmap, Number(tam), fotograma);
      await chrome.action.setIcon({ tabId, imageData });
      await new Promise((ok) => setTimeout(ok, 40));
    }
  } catch (error) {
    // Si la pestaña se cierra a media vuelta, setIcon falla: no pasa nada.
    console.warn("No se pudo girar el icono", error);
  } finally {
    // Vuelve al de ahora, que puede llevar el aro de hoy.
    await chrome.action.setIcon({ tabId, ...(aroPintado ? { imageData: aroPintado.imageData } : { path: ICONO_BARRA }) }).catch(() => {});
    girandoEn.delete(tabId);
  }
}

// Lo de hoy contra lo que toca hoy, como un aro alrededor de la moneda: verde,
// dorado pasado el 80 % y rojo si te pasas. Me guardo el último dibujo para
// saber desde dónde correr y para volver a él después de girar la moneda.
let aroPintado = null;

function caraConAro(bitmap, tam, { lleno, color }) {
  const lienzo = new OffscreenCanvas(tam, tam);
  const ctx = lienzo.getContext("2d");
  const grosor = Math.max(2, Math.round(tam * 0.13));
  const hueco = grosor + 1;
  ctx.drawImage(bitmap, hueco, hueco, tam - hueco * 2, tam - hueco * 2);
  const centro = tam / 2;
  const radio = (tam - grosor) / 2;
  ctx.lineWidth = grosor;
  ctx.strokeStyle = "rgba(139, 148, 158, 0.35)";
  ctx.beginPath();
  ctx.arc(centro, centro, radio, 0, Math.PI * 2);
  ctx.stroke();
  if (lleno > 0) {
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(centro, centro, radio, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lleno);
    ctx.stroke();
  }
  return ctx.getImageData(0, 0, tam, tam);
}

async function pintarAroIcono() {
  try {
    await idiomaListo;
    const { viajes } = await chrome.storage.local.get("viajes");
    const aro = viajes ? aroDelIcono(leerViajes(viajes)) : null;
    if (!aro) {
      if (aroPintado) await chrome.action.setIcon({ path: ICONO_BARRA });
      aroPintado = null;
      return;
    }
    if (aroPintado && aroPintado.lleno === aro.lleno && aroPintado.color === aro.color) return;
    const bitmaps = await bitmapsIcono();
    // Si cambia de color salta, que correr de verde a rojo se ve raro.
    const desde = aroPintado?.color === aro.color ? aroPintado.lleno : null;
    for (const lleno of pasosDelAro(desde, aro.lleno)) {
      const imageData = Object.fromEntries(Object.entries(bitmaps).map(([tam, b]) => [tam, caraConAro(b, Number(tam), { lleno, color: aro.color })]));
      await chrome.action.setIcon({ imageData });
      aroPintado = { lleno, color: aro.color, imageData };
      await new Promise((ok) => setTimeout(ok, 40));
    }
  } catch (error) {
    console.warn("No se pudo pintar el aro del icono", error);
  }
}

function caraDeMoneda(bitmap, tam, { ancho, dorso }) {
  const lienzo = new OffscreenCanvas(tam, tam);
  const ctx = lienzo.getContext("2d");
  ctx.translate(tam / 2, 0);
  ctx.scale(ancho, 1);
  ctx.drawImage(bitmap, -tam / 2, 0, tam, tam);
  if (dorso) {
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fillRect(-tam / 2, 0, tam, tam);
  }
  return ctx.getImageData(0, 0, tam, tam);
}

async function convertirSeleccion(info, tab) {
  await idiomaListo;
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["web/tarjeta.js"] });
  } catch (error) {
    // En chrome://, la Web Store o el visor de PDF no se puede inyectar nada.
    // Ahí abro el popup con la cantidad ya puesta.
    const web = divisaDeLaWeb(paginaDe(info, tab));
    const leido = sumarSeleccion(info.selectionText, web) ?? leerSeleccion(info.selectionText, web);
    if (leido) {
      const par = destinoPara(leido.divisa, await leerPar(), await leerCasa());
      await chrome.storage.session.set({ pendiente: { cantidad: leido.cantidad, ...par } });
    }
    try {
      await chrome.action.openPopup();
    } catch (otro) {
      console.warn("No se pudo abrir el popup", otro);
    }
    return;
  }

  girarIcono(tab.id);
  // La tarjeta sale ya, cargando; la cifra llega cuando responda la API.
  await enPagina(tab.id, paraLaTarjeta({ estado: "cargando", original: info.selectionText }));
  const url = paginaDe(info, tab);
  // Dentro de un iframe el producto de la pestaña no es el de lo seleccionado.
  const producto = url && url === tab.url ? await productoDeLaPestana(tab) : null;
  await enPagina(tab.id, paraLaTarjeta(await conLoVisto(await calcular(info.selectionText, url), url, producto)));
}

// Va en tres pasos porque las tasas las pido yo y no la página: primero busca
// los precios, luego pido una tasa por divisa y al final pinta. Si ya estaban
// puestos, el primer paso los quita y aquí se acaba.
async function convertirPagina(tab) {
  await idiomaListo;
  const enLaPestana = async (func, args = []) => {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func, args });
    return result;
  };
  let hallado;
  try {
    // La lógica lleva const de primer nivel: inyectarla dos veces da error.
    if (!(await enLaPestana(() => Boolean(window.__conversorPrecios)))) {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: [...LOGICA, "web/precios.js"] });
    }
    hallado = await enLaPestana(() => window.__conversorPrecios.alternar());
  } catch (error) {
    // En chrome:// o la Web Store no se puede, y ahí tampoco hay precios.
    console.warn("No se pudo mirar la página", error);
    return;
  }
  if (!hallado) return;

  const par = await leerPar();
  const casa = await leerCasa();
  const tasas = {};
  let fallo = null;
  for (const divisa of hallado.divisas) {
    const { to } = destinoPara(divisa, par, casa);
    try {
      const { rate } = await tasa(divisa, to);
      tasas[divisa] = { to, rate };
    } catch (error) {
      fallo = error;
    }
  }

  await enLaPestana((d) => window.__conversorPrecios.pintar(d), [{
    tasas,
    locale: localeActual(),
    error: fallo && Object.keys(tasas).length === 0 ? errorMessageFor(fallo) : null,
    textos: {
      uno: tr("precios.uno"),
      varios: tr("precios.varios"),
      nada: tr("precios.nada"),
      barato: tr("precios.barato"),
      siguiente: tr("precios.siguiente"),
      quitar: tr("precios.quitar"),
      otraVez: tr("precios.otraVez"),
      cerrar: tr("cerrar"),
    },
  }]);
}

// La barra de direcciones: "cd 20 usd". Pido todas las tasas del origen de una
// vez, que así salen también tus otras divisas, y las guardo en memoria mientras
// escribes: si no, cada tecla sería una petición.
let tasasBarra = null;
let barraId = 0;

async function tasasDe(base) {
  if (tasasBarra?.base === base && tasasBarra.dia === hoy()) return tasasBarra.rates;
  const rates = await todasLasTasas(base);
  tasasBarra = { base, dia: hoy(), rates };
  return rates;
}

function pistaBarra(texto) {
  chrome.omnibox.setDefaultSuggestion({ description: escaparXml(texto) });
}

async function paraApuntar() {
  const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje", "comisionBanco", "pagoGasto"]);
  const viajes = leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje);
  return {
    viajes,
    viaje: viajeActivo(viajes),
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    comision: leerComision(guardado.comisionBanco),
    pago: guardado.pagoGasto,
    usados: conceptosUsados(viajes.lista.flatMap((v) => v.gastos)),
  };
}

// Lo que hace falta para apuntar desde la barra, con la tasa de hoy.
async function prepararGasto(texto) {
  const leido = leerGastoBarra(texto, await leerPar());
  if (!leido) return null;
  const { viajes, viaje, ...datos } = await paraApuntar();
  const tasaHoy = async () => (await tasasDe(leido.from))[leido.to];
  const gasto = gastoDeBarra(leido, { ...datos, tasa: leido.dia ? await tasaDeAntes(leido) : await tasaHoy() });
  return gasto && { gasto: alCambioDelCajero(gasto, viaje.cajero), viajes, viaje, dia: leido.dia ?? null };
}

// La del día del gasto. La guardo, que si no al escribir la pediría en cada tecla.
let ultimaDeAntes = null;

async function tasaDeAntes({ from, to, dia }) {
  const { tasasPropias } = await chrome.storage.local.get("tasasPropias");
  const propia = tasaPropia(tasasPropias, from, to);
  if (propia !== null) return propia;
  const clave = `${from}${to}${dia}`;
  if (ultimaDeAntes?.clave !== clave) {
    const entonces = await tasaDelDiaBarra(from, to, dia);
    if (!entonces) throw new Error("Respuesta inesperada");
    ultimaDeAntes = { clave, valor: entonces.valor };
  }
  return ultimaDeAntes.valor;
}

const diaDelGastoBarra = (dia) => (dia ? [nombreDia(dia).toLocaleLowerCase(localeActual())] : []);

async function guardarGasto({ gasto, viajes, viaje, dia = null }) {
  const gastos = apuntarGasto(viaje.gastos, gasto);
  await chrome.storage.local.set({ viajes: cambiarViaje(viajes, viaje.id, { gastos: dia ? cambiarDia(gastos, gasto.id, dia) : gastos }) });
  await chrome.storage.local.remove(["gastosViaje", "presupuestoViaje"]);
}

const cifraGasto = (n, divisa) => `${nf.format(n)} ${divisa}`;

// La tasa primero: si leyera los viajes antes de la red, un gasto apuntado
// mientras tanto se perdería al guardar.
async function apuntarDesdeTarjeta(precio) {
  await idiomaListo;
  const { rate } = await tasa(precio.from, precio.to);
  const par = await leerPar();
  const { viajes, viaje, ...datos } = await paraApuntar();
  const gasto = gastoDeTarjeta(precio, par, { ...datos, tasa: rate });
  if (!gasto) return { ok: false, mensaje: tr("tarjeta.noApuntado") };
  await guardarGasto({ gasto, viajes, viaje });
  const importe = cifraGasto(gasto.valor, gasto.to);
  return { ok: true, mensaje: viaje.nombre ? tr("barra.apuntadoEn", { importe, viaje: viaje.nombre }) : tr("barra.apuntado", { importe }) };
}

async function sugerirGasto(texto, sugerir, actual) {
  sugerir([]);
  try {
    const listo = await prepararGasto(texto);
    if (actual !== barraId) return;
    if (!listo) {
      pistaBarra(tr("barra.gastoPista"));
      return;
    }
    const { gasto, viaje, dia } = listo;
    const que = [cifraGasto(gasto.cantidad, gasto.from), gasto.concepto || nombreCategoria(gasto.categoria), ...diaDelGastoBarra(dia)].join(" · ");
    const donde = viaje.nombre ? tr("barra.gastoEn", { viaje: viaje.nombre }) : tr("barra.gastoApunta");
    const repetido = gastoRepetido(viaje.gastos, gasto);
    const aviso = repetido ? `${tr("barra.repetido", { hace: haceSegundos(repetido.segundos) })} · ` : "";
    chrome.omnibox.setDefaultSuggestion({
      description: `${escaparXml(donde)} <match>${escaparXml(que)}</match>`
        + ` <dim>${escaparXml(`${aviso}= ${cifraGasto(gasto.valor, gasto.to)} · ${tr(`pago.${gasto.pago}`)} · ${tr("barra.gastoEnter")}`)}</dim>`,
    });
  } catch (error) {
    if (actual !== barraId) return;
    pistaBarra(errorMessageFor(error));
  }
}

async function apuntarDesdeBarra(texto, igual = false) {
  try {
    const listo = await prepararGasto(texto);
    if (!listo) return false;
    const { gasto, viaje, dia } = listo;
    const repetido = igual ? null : gastoRepetido(viaje.gastos, gasto);
    if (repetido) {
      await avisarRepetidoBarra(texto, listo, repetido);
      return true;
    }
    await guardarGasto(listo);
    const cuerpo = [gasto.concepto || nombreCategoria(gasto.categoria), cifraGasto(gasto.valor, gasto.to), ...diaDelGastoBarra(dia)].join(" · ");
    await chrome.notifications.create(`gasto:${viaje.id}:${gasto.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: viaje.nombre ? tr("barra.apuntadoEn", { importe: cifraGasto(gasto.cantidad, gasto.from), viaje: viaje.nombre })
        : tr("barra.apuntado", { importe: cifraGasto(gasto.cantidad, gasto.from) }),
      message: cuerpo,
      priority: 0,
      buttons: [{ title: tr("barra.deshacer") }],
    });
  } catch (error) {
    console.warn("No se pudo apuntar el gasto", error);
    pistaBarra(errorMessageFor(error));
  }
  return true;
}

// Guardo lo que escribiste, no el gasto: si dices "apuntarlo igual" un rato
// después, va con la hora y la tasa de ese momento.
async function avisarRepetidoBarra(texto, { gasto, viaje }, { segundos }) {
  await chrome.storage.session.set({ [`repetido:${viaje.id}`]: texto });
  const { titulo, cuerpo } = avisoRepetidoBarra(gasto, segundos);
  await chrome.notifications.create(`repetido:${viaje.id}`, {
    type: "basic",
    iconUrl: "icons/icon128.png",
    title: titulo,
    message: cuerpo,
    priority: 1,
    buttons: [{ title: tr("barra.repetidoIgual") }],
  });
}

async function apuntarRepetidoIgual(notificacion) {
  try {
    await idiomaListo;
    const { [notificacion]: texto } = await chrome.storage.session.get(notificacion);
    if (!texto) return;
    await chrome.storage.session.remove(notificacion);
    await apuntarDesdeBarra(texto, true);
  } catch (error) {
    console.warn("No se pudo apuntar el gasto repetido", error);
  }
}

async function sugerirHoy(sugerir, actual, resumir = resumenHoyBarra, elegir = viajeActivo) {
  sugerir([]);
  const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
  if (actual !== barraId) return;
  const r = resumir(elegir(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje)));
  if (!r) return;
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match> <dim>${escaparXml([...r.detalle, tr("barra.hoyEnter")].map((t) => `· ${t}`).join(" "))}</dim>`,
  });
}

async function viajeDeLaBarra() {
  const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
  return viajeActivo(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje));
}

async function sugerirDeudas(sugerir, actual) {
  sugerir([]);
  const r = resumenDeudasBarra(await viajeDeLaBarra());
  if (actual !== barraId || !r) return;
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match> <dim>${escaparXml([...r.detalle, tr("barra.deudasEnter")].map((t) => `· ${t}`).join(" "))}</dim>`,
  });
}

// Quién ha salido, mientras no cierres la barra: se vuelve a preguntar con cada
// tecla, y si no, un espacio de más cambiaría al que paga.
let sorteado = null;

async function sugerirSorteo({ nombres }, sugerir, actual) {
  sugerir([]);
  let entre = nombres;
  if (!nombres.length) {
    const viaje = await viajeDeLaBarra();
    if (actual !== barraId) return;
    entre = Array.from({ length: leerPersonas(viaje?.personas) }, (_, i) => nombrePersona(leerGente(viaje?.gente), i));
  }
  const clave = entre.join("|");
  if (sorteado?.clave !== clave) sorteado = { clave, i: sortear(entre.length) };
  chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSorteo(entre, sorteado.i, !nombres.length))}</match>` });
}

async function sugerirNota({ consulta }, sugerir, actual) {
  const viaje = await viajeDeLaBarra();
  const r = resumenNotaBarra(viaje, consulta);
  if (actual !== barraId || !r) return;
  const enter = !r.filas.length ? null : r.abrir?.tipo === "mapa" ? "barra.notaMapa" : r.abrir?.tipo === "web" ? "barra.notaWeb" : "barra.notaEnter";
  const detalle = enter ? [viaje.nombre || tr("viajes.sinNombre"), tr(enter)] : [];
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match>${detalle.length ? ` <dim>${escaparXml(detalle.map((t) => `· ${t}`).join(" "))}</dim>` : ""}`,
  });
  // Las demás, debajo: al elegir una, la busca entera y sale la primera.
  sugerir(r.filas.slice(1).map((l) => ({ content: `nota ${l.linea}`, description: `📝 ${escaparXml(l.linea)}` })));
}

async function sugerirMaleta(sugerir, actual) {
  sugerir([]);
  const { pasaporteCaduca } = await chrome.storage.local.get("pasaporteCaduca");
  const r = resumenMaletaBarra(await viajeDeLaBarra(), (await leerPar()).from, hoy(), new Date(), esIso(pasaporteCaduca) ? pasaporteCaduca : null);
  if (actual !== barraId || !r) return;
  const detalle = [...r.detalle, ...(r.abre ? [tr("barra.maletaEnter")] : [])];
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match>${detalle.length ? ` <dim>${escaparXml(detalle.map((t) => `· ${t}`).join(" "))}</dim>` : ""}`,
  });
}

async function sugerirSuscripciones(sugerir, actual) {
  sugerir([]);
  const { suscripciones } = await chrome.storage.local.get("suscripciones");
  // Lo que vale 1 de la suya en la tuya: las tasas de la barra van al revés.
  const tasas = {};
  for (const to of new Set(leerSuscripciones(suscripciones).map((s) => s.to))) {
    try {
      tasas[to] = Object.fromEntries(Object.entries(await tasasDe(to)).map(([code, r]) => [code, 1 / r]));
    } catch (error) {
      console.warn("No se pudieron pedir las tasas de las suscripciones", error);
    }
  }
  const r = resumenSuscripcionesBarra(suscripciones, tasas);
  if (actual !== barraId) return;
  const detalle = [...r.detalle, ...(leerSuscripciones(suscripciones).length ? [tr("barra.subsEnter")] : [])];
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match>${detalle.length ? ` <dim>${escaparXml(detalle.map((t) => `· ${t}`).join(" "))}</dim>` : ""}`,
  });
}

async function sugerirBuscar({ consulta }, sugerir, actual) {
  const r = resumenBuscarBarra(await viajeDeLaBarra(), consulta);
  if (actual !== barraId || !r) return;
  const detalle = r.n ? [...r.detalle, tr("barra.hoyEnter")] : r.detalle;
  chrome.omnibox.setDefaultSuggestion({
    description: `<match>${escaparXml(r.principal)}</match>${detalle.length ? ` <dim>${escaparXml(detalle.map((t) => `· ${t}`).join(" "))}</dim>` : ""}`,
  });
  sugerir(r.filas.map((f) => ({
    content: `buscar ${f.consulta}`,
    description: `${escaparXml(f.concepto)} <match>${escaparXml(f.texto)}</match>`,
  })));
}

async function sugerirTasa(sugerir, actual) {
  sugerir([]);
  try {
    const par = await leerPar();
    // Con el mismo par la API da error, y no hay tasa que enseñar.
    if (par.from === par.to) return;
    const r = resumenTasaBarra(par, await serieCorta(par.from, par.to));
    if (actual !== barraId || !r) return;
    chrome.omnibox.setDefaultSuggestion({
      description: `<match>${escaparXml(r.principal)}</match> <dim>${escaparXml([...r.detalle, tr("barra.tasaEnter")].map((t) => `· ${t}`).join(" "))}</dim>`,
    });
  } catch (error) {
    if (actual !== barraId) return;
    pistaBarra(errorMessageFor(error));
  }
}

// La tasa de ese día o, si no hubo (fin de semana, festivo), la del último antes.
// Pido la semana de antes para tener siempre alguna.
async function tasaDelDiaBarra(from, to, fecha) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(urlSerie(from, to, otroDia(fecha, -7), fecha), { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = aFormatoV1(await response.json(), true);
    const dia = Object.keys(data.rates ?? {}).filter((f) => f <= fecha && typeof data.rates[f]?.[to] === "number").sort().pop();
    return dia ? { fecha: dia, valor: data.rates[dia][to] } : null;
  } finally {
    clearTimeout(timer);
  }
}

async function sugerirFecha(leido, sugerir, actual) {
  sugerir([]);
  try {
    const [entonces, rates] = await Promise.all([tasaDelDiaBarra(leido.from, leido.to, leido.fecha), tasasDe(leido.from)]);
    const r = resumenFechaBarra(leido, entonces, rates[leido.to]);
    if (actual !== barraId) return;
    if (!r) throw new Error("Respuesta inesperada");
    chrome.omnibox.setDefaultSuggestion({
      description: `<match>${escaparXml(r.principal)}</match> <dim>${escaparXml([...r.detalle, tr("barra.fechaEnter")].map((t) => `· ${t}`).join(" "))}</dim>`,
    });
  } catch (error) {
    if (actual !== barraId) return;
    pistaBarra(errorMessageFor(error));
  }
}

async function sugerirEnBarra(texto, sugerir) {
  const actual = ++barraId;
  await idiomaListo;
  if (/^\s*\+/.test(texto)) return sugerirGasto(texto, sugerir, actual);
  if (esTasaBarra(texto)) return sugerirTasa(sugerir, actual);
  if (esHoyBarra(texto)) return sugerirHoy(sugerir, actual);
  if (esAyerBarra(texto)) return sugerirHoy(sugerir, actual, resumenAyerBarra);
  if (esAnteayerBarra(texto)) return sugerirHoy(sugerir, actual, resumenAnteayerBarra);
  if (esSemanaBarra(texto)) return sugerirHoy(sugerir, actual, resumenSemanaBarra);
  if (esMesBarra(texto)) return sugerirHoy(sugerir, actual, resumenMesBarra);
  if (esViajeBarra(texto)) return sugerirHoy(sugerir, actual, resumenViajeBarra);
  if (esCaroBarra(texto)) return sugerirHoy(sugerir, actual, resumenCaroBarra);
  if (esTodosBarra(texto)) return sugerirHoy(sugerir, actual, resumenTodosBarra, (viajes) => viajes);
  if (esSchengenBarra(texto)) {
    sugerir([]);
    const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
    // Sin la de casa elegida, la de abajo del par, que es la que usas para todo.
    const casa = (await leerCasa()) ?? (await leerPar()).to;
    if (actual !== barraId) return;
    // Con los archivados, que el viaje del mes pasado también cuenta.
    const r = cuentaSchengen(todosLosViajes(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje)), casa);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSchengen(r, casa))}</match>` });
    return;
  }
  const buscar = leerBuscarBarra(texto);
  if (buscar) return sugerirBuscar(buscar, sugerir, actual);
  if (esDeudasBarra(texto)) return sugerirDeudas(sugerir, actual);
  const sorteo = leerSorteo(texto);
  if (sorteo) return sugerirSorteo(sorteo, sugerir, actual);
  const dias = leerDias(texto);
  if (dias) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDias(dias))}</match>` });
    return;
  }
  const nota = leerNotaBarra(texto);
  if (nota) return sugerirNota(nota, sugerir, actual);
  if (esSuscripcionesBarra(texto)) return sugerirSuscripciones(sugerir, actual);
  if (esMaletaBarra(texto)) return sugerirMaleta(sugerir, actual);
  const inflacion = leerInflacion(texto, await leerPar(), await leerCasa());
  if (inflacion) {
    sugerir([]);
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoInflacion(inflacion))}</match>` });
    return;
  }
  const horas = leerHorasBarra(texto, await leerPar());
  if (horas) {
    sugerir([]);
    const { sueldoHora } = await chrome.storage.local.get("sueldoHora");
    const hora = leerCafe(sueldoHora);
    let tasa = null;
    if (hora && horas.code !== hora.divisa) {
      try {
        tasa = (await tasasDe(horas.code))[hora.divisa];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoHorasBarra(horas, hora, tasa))}</match>` });
    return;
  }
  const sueldo = leerSueldo(texto, await leerPar(), await leerCasa());
  if (sueldo) {
    sugerir([]);
    let linea = textoSueldo(sueldo, null, navigator.languages);
    // Sin conexión sale igual lo de la paridad, que no depende del día.
    try {
      linea = textoSueldo(sueldo, (await tasasDe(sueldo.code))[sueldo.casa], navigator.languages);
    } catch {}
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const conFecha = leerFechaBarra(texto, await leerPar(), await leerCasa());
  if (conFecha) return sugerirFecha(conFecha, sugerir, actual);
  const horaZona = leerHoraZona(texto);
  if (horaZona) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoHoraZona(horaZona))}</match>` });
    return;
  }
  const fuerza = leerFuerzaViento(texto);
  if (fuerza) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFuerzaViento(fuerza))}</match>` });
    return;
  }
  const viento = leerViento(texto);
  if (viento) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoViento(viento))}</match>` });
    return;
  }
  const bochorno = leerBochorno(texto);
  if (bochorno) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBochorno(bochorno))}</match>` });
    return;
  }
  const grados = leerGrados(texto);
  if (grados) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGrados(grados))}</match>` });
    return;
  }
  const gasolina = leerGasolina(texto);
  if (gasolina) {
    sugerir([]);
    const par = await leerPar();
    const code = gasolina.code ?? par.from;
    let tasa = null;
    // Sin conexión sale igual, solo que sin lo que es en la tuya.
    if (gasolina.precio && code !== par.to) {
      try {
        tasa = (await tasasDe(code))[par.to];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGasolina(gasolina, code, par.to, tasa))}</match>` });
    return;
  }
  const alquiler = leerAlquiler(texto);
  if (alquiler) {
    sugerir([]);
    const par = await leerPar();
    const code = alquiler.code ?? par.from;
    let tasa = null;
    if (code !== par.to) {
      try {
        tasa = (await tasasDe(code))[par.to];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAlquiler(alquiler, code, par.to, tasa))}</match>` });
    return;
  }
  const gas = leerGas(texto);
  if (gas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGas(gas))}</match>` });
    return;
  }
  const distancia = leerDistancia(texto);
  if (distancia) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDistancia(distancia))}</match>` });
    return;
  }
  const ritmo = leerRitmo(texto);
  if (ritmo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRitmo(ritmo))}</match>` });
    return;
  }
  const peso = leerPeso(texto);
  if (peso) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPeso(peso))}</match>` });
    return;
  }
  const onzas = leerOnzas(texto);
  if (onzas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoOnzas(onzas))}</match>` });
    return;
  }
  const troy = leerOnzasTroy(texto);
  if (troy) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoOnzasTroy(troy))}</match>` });
    return;
  }
  const altura = leerAltura(texto);
  if (altura) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAltura(altura))}</match>` });
    return;
  }
  const velocidad = leerVelocidad(texto);
  if (velocidad) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVelocidad(velocidad))}</match>` });
    return;
  }
  const volumen = leerVolumen(texto);
  if (volumen) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVolumen(volumen))}</match>` });
    return;
  }
  const bulto = leerBulto(texto);
  if (bulto) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBulto(bulto))}</match>` });
    return;
  }
  const longitud = leerLongitud(texto);
  if (longitud) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLongitud(longitud))}</match>` });
    return;
  }
  const superficie = leerSuperficie(texto);
  if (superficie) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSuperficie(superficie))}</match>` });
    return;
  }
  const millasCuadradas = leerMillasCuadradas(texto);
  if (millasCuadradas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMillasCuadradas(millasCuadradas))}</match>` });
    return;
  }
  const pulgadasCuadradas = leerPulgadasCuadradas(texto);
  if (pulgadasCuadradas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPulgadasCuadradas(pulgadasCuadradas))}</match>` });
    return;
  }
  const yardasCuadradas = leerYardasCuadradas(texto);
  if (yardasCuadradas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoYardasCuadradas(yardasCuadradas))}</match>` });
    return;
  }
  const consumo = leerConsumo(texto);
  if (consumo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoConsumo(consumo))}</match>` });
    return;
  }
  const electrico = leerElectrico(texto);
  if (electrico) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoElectrico(electrico))}</match>` });
    return;
  }
  const presion = leerPresion(texto);
  if (presion) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPresion(presion))}</match>` });
    return;
  }
  const tazaDe = leerTazaDe(texto);
  if (tazaDe) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTazaDe(tazaDe))}</match>` });
    return;
  }
  const tazas = leerTazas(texto);
  if (tazas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTazas(tazas))}</match>` });
    return;
  }
  const cucharadas = leerCucharadas(texto);
  if (cucharadas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCucharadas(cucharadas))}</match>` });
    return;
  }
  const sticks = leerSticks(texto);
  if (sticks) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSticks(sticks))}</match>` });
    return;
  }
  const yardas = leerYardas(texto);
  if (yardas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoYardas(yardas))}</match>` });
    return;
  }
  const stone = leerStone(texto);
  if (stone) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoStone(stone))}</match>` });
    return;
  }
  const librasYOnzas = leerLibrasYOnzas(texto);
  if (librasYOnzas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLibrasYOnzas(librasYOnzas))}</match>` });
    return;
  }
  const onzasLiquidas = leerOnzasLiquidas(texto);
  if (onzasLiquidas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoOnzasLiquidas(onzasLiquidas))}</match>` });
    return;
  }
  const pintas = leerPintas(texto);
  if (pintas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPintas(pintas))}</match>` });
    return;
  }
  const cuartos = leerCuartos(texto);
  if (cuartos) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCuartos(cuartos))}</match>` });
    return;
  }
  const nudos = leerNudos(texto);
  if (nudos) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoNudos(nudos))}</match>` });
    return;
  }
  const porSegundo = leerMetrosPorSegundo(texto);
  if (porSegundo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMetrosPorSegundo(porSegundo))}</match>` });
    return;
  }
  const nauticas = leerMillasNauticas(texto);
  if (nauticas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMillasNauticas(nauticas))}</match>` });
    return;
  }
  const leguas = leerLeguas(texto);
  if (leguas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLeguas(leguas))}</match>` });
    return;
  }
  const manos = leerManos(texto);
  if (manos) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoManos(manos))}</match>` });
    return;
  }
  const furlongs = leerFurlongs(texto);
  if (furlongs) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFurlongs(furlongs))}</match>` });
    return;
  }
  const chains = leerChains(texto);
  if (chains) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoChains(chains))}</match>` });
    return;
  }
  const gills = leerGills(texto);
  if (gills) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGills(gills))}</match>` });
    return;
  }
  const rods = leerRods(texto);
  if (rods) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRods(rods))}</match>` });
    return;
  }
  const jin = leerJin(texto);
  if (jin) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoJin(jin))}</match>` });
    return;
  }
  const tsubo = leerTsubo(texto);
  if (tsubo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTsubo(tsubo))}</match>` });
    return;
  }
  const jo = leerJo(texto);
  if (jo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoJo(jo))}</match>` });
    return;
  }
  const lakh = leerLakh(texto);
  if (lakh) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLakh(lakh))}</match>` });
    return;
  }
  const tola = leerTola(texto);
  if (tola) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTola(tola))}</match>` });
    return;
  }
  const tael = leerTael(texto);
  if (tael) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTael(tael))}</match>` });
    return;
  }
  const mach = leerMach(texto);
  if (mach) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMach(mach))}</match>` });
    return;
  }
  const thou = leerThou(texto);
  if (thou) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoThou(thou))}</match>` });
    return;
  }
  const gramaje = leerGramaje(texto);
  if (gramaje) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGramaje(gramaje))}</match>` });
    return;
  }
  const momme = leerMomme(texto);
  if (momme) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMomme(momme))}</match>` });
    return;
  }
  const pood = leerPood(texto);
  if (pood) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPood(pood))}</match>` });
    return;
  }
  const versta = leerVersta(texto);
  if (versta) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVersta(versta))}</match>` });
    return;
  }
  const anioLuz = leerAnioLuz(texto);
  if (anioLuz) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAnioLuz(anioLuz))}</match>` });
    return;
  }
  const manzana = leerManzana(texto);
  if (manzana) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoManzana(manzana))}</match>` });
    return;
  }
  const arpent = leerArpent(texto);
  if (arpent) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoArpent(arpent))}</match>` });
    return;
  }
  const acrePie = leerAcrePie(texto);
  if (acrePie) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAcrePie(acrePie))}</match>` });
    return;
  }
  const bigha = leerBigha(texto);
  if (bigha) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBigha(bigha))}</match>` });
    return;
  }
  const mu = leerMu(texto);
  if (mu) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMu(mu))}</match>` });
    return;
  }
  const maund = leerMaund(texto);
  if (maund) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMaund(maund))}</match>` });
    return;
  }
  const picul = leerPicul(texto);
  if (picul) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPicul(picul))}</match>` });
    return;
  }
  const shaku = leerShaku(texto);
  if (shaku) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoShaku(shaku))}</match>` });
    return;
  }
  const anioAlli = leerAnioAlli(texto);
  if (anioAlli) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAnioAlli(anioAlli))}</match>` });
    return;
  }
  const robada = leerTarjetaRobada(texto);
  if (robada) {
    const code = robada.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosTarjetaRobada(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("robada.orden")} ${code} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const movilRobado = leerMovilRobado(texto);
  if (movilRobado) {
    const code = movilRobado.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosMovilRobado(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("movilRobado.orden")} ${code} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  if (esMaletaPerdida(texto)) {
    const [primero, ...pasos] = pasosMaletaPerdida();
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("perdida.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const bebe = leerBebe(texto);
  if (bebe) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBebe(bebe))}</match>` });
    return;
  }
  const deletrear = leerDeletrear(texto);
  if (deletrear) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDeletrear(deletrear))}</match>` });
    return;
  }
  const aire = leerAire(texto);
  if (aire) {
    const [primero, ...pasos] = pasosAire(aire);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("aire.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  if (leerDiarrea(texto)) {
    const [primero, ...pasos] = pasosDiarrea();
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("diarrea.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const mareo = leerMareo(texto);
  if (mareo) {
    const [primero, ...pasos] = pasosMareo(mareo);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    const donde = mareo.en ? ` ${tr(`mareo.orden.${mareo.en}`)}` : "";
    sugerir(pasos.map((paso, i) => ({ content: `${tr("mareo.orden")}${donde} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const sillita = leerSillita(texto);
  if (sillita) {
    const code = sillita.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosSillita(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("sillita.orden")} ${code} ${tr("sillita.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const alcoholemia = leerAlcoholemia(texto);
  if (alcoholemia) {
    const code = alcoholemia.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosAlcoholemia(code, hoy());
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("alcoholemia.orden")} ${code} ${tr("alcoholemia.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const mascota = leerMascota(texto);
  if (mascota) {
    const code = mascota.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosMascota(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("mascota.orden")} ${code} ${tr("mascota.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const pista = leerPista(texto);
  if (pista) {
    const code = pista.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosPista(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("pista.orden")} ${code} ${tr("pista.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const uv = leerUv(texto);
  if (uv) {
    const [primero, ...pasos] = pasosUv(uv);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    // "uv 2" sería el índice 2, por eso lo de consejo.
    sugerir(pasos.map((paso, i) => ({ content: `${tr("uv.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const playa = leerPlaya(texto);
  if (playa) {
    const [primero, ...pasos] = pasosPlaya(playa);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("playa.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const terremoto = leerTerremoto(texto);
  if (terremoto) {
    const [primero, ...pasos] = pasosTerremoto(terremoto);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("terremoto.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const lavadora = leerLavadora(texto);
  if (lavadora) {
    const [primero, ...pasos] = pasosLavadora(lavadora);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("lavadora.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const altitud = leerAltitud(texto);
  if (altitud) {
    const [primero, ...pasos] = pasosAltitud(altitud);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("altitud.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const liquidos = leerLiquidos(texto);
  if (liquidos) {
    const [primero, ...pasos] = pasosLiquidos(liquidos);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("liquidos.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  if (esEmbajada(texto)) {
    const [primero, ...pasos] = pasosEmbajada();
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("embajada.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const emergencias = leerEmergencias(texto);
  if (emergencias) {
    sugerir([]);
    const code = emergencias.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoEmergencias(code) || tr("emergencias.sinDatos"))}</match>` });
    return;
  }
  const visado = leerVisado(texto);
  if (visado) {
    sugerir([]);
    const code = visado.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVisado(code) || tr("visado.sinDatos"))}</match>` });
    return;
  }
  const roaming = leerRoaming(texto);
  if (roaming) {
    sugerir([]);
    const code = roaming.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRoaming(code))}</match>` });
    return;
  }
  const ambigua = fechaAmbigua(texto);
  if (ambigua) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFechaAmbigua(ambigua))}</match> <dim>· ${escaparXml(tr("fechaAmbigua.nota"))}</dim>` });
    return;
  }
  const llamada = leerLlamada(texto);
  if (llamada) {
    sugerir([]);
    const code = llamada.code ?? (await leerPar()).from;
    const casa = await leerCasa();
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLlamada(code, casa) || tr("sol.sinDatos"))}</match>` });
    return;
  }
  const sol = leerSol(texto);
  if (sol) {
    sugerir([]);
    const code = sol.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSol(code) || tr("sol.sinDatos"))}</match>` });
    return;
  }
  const aduana = leerAduana(texto);
  if (aduana) {
    sugerir([]);
    const code = aduana.code ?? (await leerPar()).from;
    let linea = textoAduana(code, aduana.compras);
    // Sin conexión vale lo de siempre; solo falta cuánto es en su divisa.
    if (code !== "EUR") {
      try {
        linea = textoAduana(code, aduana.compras, (await tasasDe(code)).EUR);
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const sanitaria = leerSanitaria(texto);
  if (sanitaria) {
    sugerir([]);
    const code = sanitaria.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSanitaria(code))}</match>` });
    return;
  }
  const vacunas = leerVacunas(texto);
  if (vacunas) {
    sugerir([]);
    const code = vacunas.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVacunas(code))}</match>` });
    return;
  }
  const mosquitos = leerMosquitos(texto);
  if (mosquitos) {
    const code = mosquitos.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosMosquitos(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("mosquitos.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const taxi = leerTaxi(texto);
  if (taxi) {
    sugerir([]);
    const code = taxi.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTaxi(code) || tr("taxi.sinDatos"))}</match>` });
    return;
  }
  const regatear = leerRegatear(texto);
  if (regatear) {
    sugerir([]);
    const code = regatear.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRegatear(code, regatear.precio))}</match>` });
    return;
  }
  const festivos = leerFestivos(texto);
  if (festivos) {
    sugerir([]);
    const code = festivos.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFestivos(code) || tr("festivos.sinDatos"))}</match>` });
    return;
  }
  const cambioHora = leerCambioHora(texto);
  if (cambioHora) {
    sugerir([]);
    const code = cambioHora.code ?? (await leerPar()).from;
    // Con las fechas del viaje, si es a ese sitio: para decirte si te pilla.
    const viaje = await viajeDeLaBarra();
    const p = viaje?.presupuesto;
    const vas = p?.desde && (destinoDelViaje(viaje, { aqui: p.to }) === code || leerTramos(viaje.tramos).some((t) => t.divisa === code));
    if (actual !== barraId) return;
    const linea = textoCambioHora(code, { viaje: vas ? { desde: p.desde, hasta: p.hasta } : null }) || tr("cambioHora.sinDatos");
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const horario = leerHorario(texto);
  if (horario) {
    sugerir([]);
    const code = horario.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoHorario(code) || tr("horario.sinDatos"))}</match>` });
    return;
  }
  const llegar = leerLlegar(texto);
  if (llegar) {
    sugerir([]);
    // Sin divisa, la de arriba, que es la de allí; la tuya es la de abajo, como en cd enchufe.
    const par = await leerPar();
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoLlegar(llegar.code ?? par.from, par.to))}</match>` });
    return;
  }
  const cajero = leerCajero(texto);
  if (cajero) {
    sugerir([]);
    const code = cajero.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCajero(code) || tr("cajero.sinDatos"))}</match>` });
    return;
  }
  const iva = leerIva(texto);
  if (iva) {
    sugerir([]);
    const code = iva.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoIva(code, iva.precio) || tr("iva.sinDatos"))}</match>` });
    return;
  }
  const gracias = leerGracias(texto);
  if (gracias) {
    sugerir([]);
    const code = gracias.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGracias(code) || tr("gracias.sinDatos"))}</match>` });
    return;
  }
  const numerosAlli = leerNumerosAlli(texto);
  if (numerosAlli) {
    sugerir([]);
    const code = numerosAlli.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoNumerosAlli(code) || tr("numeros.sinDatos"))}</match>` });
    return;
  }
  const prefijo = leerPrefijo(texto);
  if (prefijo) {
    sugerir([]);
    const code = prefijo.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPrefijo(code) || tr("prefijo.sinDatos"))}</match>` });
    return;
  }
  const conducir = leerConducir(texto);
  if (conducir) {
    sugerir([]);
    const code = conducir.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoConducir(code))}</match>` });
    return;
  }
  const agua = leerAgua(texto);
  if (agua) {
    sugerir([]);
    const code = agua.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAgua(code) || tr("agua.sinDatos"))}</match>` });
    return;
  }
  const propina = leerPropina(texto);
  if (propina) {
    sugerir([]);
    const code = propina.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPropina(code, propina.cuenta) || tr("propina.sinDatos"))}</match>` });
    return;
  }
  // Lo que va en tu divisa es el cobro: la de casa si la tienes, como en cd noche.
  const dcc = leerDccBarra(texto, { ...(await leerPar()), to: (await leerCasa()) ?? (await leerPar()).to });
  if (dcc) {
    sugerir([]);
    let r = null;
    if (dcc.cobro) {
      try {
        const { rate } = await tasa(dcc.cobro.from, dcc.cobro.to);
        const { comisionBanco } = await chrome.storage.local.get("comisionBanco");
        r = analizarCobro(dcc.cobro, rate, leerComision(comisionBanco));
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDccBarra(dcc.cobro, r))}</match>` });
    return;
  }
  const noche = leerNoche(texto);
  if (noche) {
    sugerir([]);
    const par = await leerPar();
    const code = noche.code ?? par.from;
    // Lo de la tuya en la de casa, que el piso lo pagas tú, aunque abajo tengas otra.
    const tuya = (await leerCasa()) ?? par.to;
    let tasa = null;
    if (noche.noches && code !== tuya) {
      try {
        tasa = (await tasasDe(code))[tuya];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoNoche(noche, code, tuya, tasa))}</match>` });
    return;
  }
  const dividir = leerDividir(texto);
  if (dividir) {
    sugerir([]);
    const par = await leerPar();
    const code = dividir.code ?? par.from;
    let tasa = null;
    // Sin conexión sale igual, sin lo que es en la tuya.
    if (dividir.personas && code !== par.to) {
      try {
        tasa = (await tasasDe(code))[par.to];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDividir(dividir, code, par.to, tasa))}</match>` });
    return;
  }
  const planta = leerPlanta(texto);
  if (planta) {
    sugerir([]);
    const code = planta.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPlanta(planta, code) || tr("planta.sinDatos"))}</match>` });
    return;
  }
  const alcohol = leerAlcohol(texto);
  if (alcohol) {
    sugerir([]);
    const code = alcohol.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAlcohol(code) || tr("alcohol.sinDatos"))}</match>` });
    return;
  }
  const fumar = leerFumar(texto);
  if (fumar) {
    sugerir([]);
    const code = fumar.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFumar(code) || tr("fumar.sinDatos"))}</match>` });
    return;
  }
  const multas = leerMultas(texto);
  if (multas) {
    sugerir([]);
    const code = multas.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMultas(code) || tr("multas.sinDatos"))}</match>` });
    return;
  }
  const alergia = leerAlergia(texto);
  if (alergia) {
    sugerir([]);
    const code = alergia.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAlergia(alergia, code))}</match>` });
    return;
  }
  const mordedura = leerMordedura(texto);
  if (mordedura) {
    const code = mordedura.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosMordedura(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("mordedura.orden")} ${code} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const fiebre = leerFiebre(texto);
  if (fiebre) {
    const { from } = await leerPar();
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosFiebre(fiebre, from);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("fiebre.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const surtidor = leerSurtidor(texto);
  if (surtidor) {
    const code = surtidor.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosSurtidor(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("surtidor.orden")} ${code} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const patinete = leerPatinete(texto);
  if (patinete) {
    const code = patinete.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosPatinete(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("patinete.orden")} ${code} ${tr("patinete.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const dron = leerDron(texto);
  if (dron) {
    const code = dron.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosDron(code);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("dron.orden")} ${code} ${tr("dron.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const envase = leerEnvase(texto);
  if (envase) {
    const par = await leerPar();
    const code = envase.code ?? par.from;
    let tasa = null;
    if (ENVASES[code] && code !== par.to) {
      try {
        tasa = (await tasasDe(code))[par.to];
      } catch {}
    }
    if (actual !== barraId) return;
    const [primero, ...pasos] = pasosEnvase(envase, code, par.to, tasa);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("envase.orden")} ${envase.n} ${code} ${tr("envase.consejo")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const peaje = leerPeaje(texto);
  if (peaje) {
    sugerir([]);
    const code = peaje.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPeaje(code) || tr("peaje.sinDatos"))}</match>` });
    return;
  }
  const timos = leerTimos(texto);
  if (timos) {
    sugerir([]);
    const code = timos.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTimos(code) || tr("timos.sinDatos"))}</match>` });
    return;
  }
  const saludo = leerSaludo(texto);
  if (saludo) {
    sugerir([]);
    const code = saludo.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSaludo(code) || tr("saludo.sinDatos"))}</match>` });
    return;
  }
  const mesa = leerMesa(texto);
  if (mesa) {
    sugerir([]);
    const code = mesa.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMesa(code) || tr("mesa.sinDatos"))}</match>` });
    return;
  }
  const regalo = leerRegalo(texto);
  if (regalo) {
    sugerir([]);
    const code = regalo.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRegalo(code) || tr("regalo.sinDatos"))}</match>` });
    return;
  }
  const gestos = leerGestos(texto);
  if (gestos) {
    sugerir([]);
    const code = gestos.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGestos(code) || tr("gestos.sinDatos"))}</match>` });
    return;
  }
  const bano = leerBano(texto);
  if (bano) {
    sugerir([]);
    const code = bano.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBano(code) || tr("bano.sinDatos"))}</match>` });
    return;
  }
  const templo = leerTemplo(texto);
  if (templo) {
    sugerir([]);
    const code = templo.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTemplo(code) || tr("templo.sinDatos"))}</match>` });
    return;
  }
  const dedos = leerDedos(texto);
  if (dedos) {
    sugerir([]);
    const code = dedos.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDedos(code) || tr("dedos.sinDatos"))}</match>` });
    return;
  }
  const metro = leerMetro(texto);
  if (metro) {
    sugerir([]);
    const code = metro.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMetro(code) || tr("metro.sinDatos"))}</match>` });
    return;
  }
  const temporada = leerTemporada(texto);
  if (temporada) {
    sugerir([]);
    const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
    const viaje = viajeActivo(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje));
    const par = await leerPar();
    const aqui = (await leerCasa()) ?? par.to;
    const code = temporada.code ?? destinoDelViaje(viaje, { aqui, from: par.from }) ?? par.from;
    if (actual !== barraId) return;
    // Lo del viaje solo si va allí y tiene fechas: con otro destino no pinta nada.
    const fechasViaje = viaje?.presupuesto && destinoDelViaje(viaje, { aqui, from: par.from }) === code ? viaje.presupuesto : null;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTemporada(code, fechasViaje) || tr("temporada.sinDatos"))}</match>` });
    return;
  }
  const medicina = leerMedicina(texto);
  if (medicina) {
    sugerir([]);
    const code = medicina.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMedicina(medicina, code) || tr("medicina.sinDatos"))}</match>` });
    return;
  }
  const tasaTuristica = leerTasaTuristica(texto);
  if (tasaTuristica) {
    sugerir([]);
    const code = tasaTuristica.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTasaTuristica(tasaTuristica, code) || tr("tasaTuristica.sinDatos"))}</match>` });
    return;
  }
  const antigua = leerAntigua(texto);
  if (antigua) {
    sugerir([]);
    const tuya = (await leerCasa()) ?? (await leerPar()).to;
    let rate = null;
    if (tuya !== "EUR") {
      try {
        rate = (await tasa("EUR", tuya)).rate;
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAntigua(antigua, tuya, rate))}</match>` });
    return;
  }
  const plazos = leerPlazos(texto);
  if (plazos) {
    sugerir([]);
    const par = await leerPar();
    const code = plazos.code ?? par.from;
    const tuya = (await leerCasa()) ?? par.to;
    let rate = null;
    let abanico = null;
    if (plazos.n && code !== tuya) {
      try {
        rate = (await tasa(code, tuya)).rate;
        // Un año de tasas: con menos, un mes tranquilo haría creer que no se mueve.
        abanico = abanicoTasa(await serieCorta(code, tuya, 365));
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPlazos(plazos, code, tuya, rate, abanico))}</match>` });
    return;
  }
  const rebajas = leerRebajas(texto);
  if (rebajas) {
    sugerir([]);
    const par = await leerPar();
    const code = rebajas.code ?? par.from;
    const tuya = (await leerCasa()) ?? par.to;
    let tasa = null;
    if (rebajas.descuentos.length && code !== tuya) {
      try {
        tasa = (await tasasDe(code))[tuya];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRebajas(rebajas, code, tuya, tasa))}</match>` });
    return;
  }
  const abono = leerAbono(texto);
  if (abono) {
    sugerir([]);
    const code = abono.code ?? (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAbono(abono, code))}</match>` });
    return;
  }
  const oferta = leerOferta(texto);
  if (oferta) {
    sugerir([]);
    const par = await leerPar();
    const code = oferta.code ?? par.from;
    let tasa = null;
    // Sin conexión sale igual, sin lo que es en la tuya.
    if (oferta.precio && code !== par.to) {
      try {
        tasa = (await tasasDe(code))[par.to];
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoOferta(oferta, code, par.to, tasa))}</match>` });
    return;
  }
  const billetes = leerBilletes(texto);
  if (billetes) {
    sugerir([]);
    const par = await leerPar();
    const code = billetes.code ?? par.from;
    let linea = textoBilletes(code);
    if (!linea) linea = tr("billetes.sinDatos");
    else if (code !== par.to) {
      // Sin conexión vale igual: los billetes son los mismos, solo falta lo que valen.
      try {
        linea = textoBilletes(code, par.to, (await tasasDe(code))[par.to]);
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const monedas = leerMonedas(texto);
  if (monedas) {
    sugerir([]);
    const par = await leerPar();
    const code = monedas.code ?? par.from;
    let linea = textoMonedas(code);
    if (!linea) linea = tr("monedas.sinDatos");
    else if (code !== par.to) {
      try {
        linea = textoMonedas(code, par.to, (await tasasDe(code))[par.to]);
      } catch {}
    }
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const enchufe = leerEnchufe(texto);
  if (enchufe) {
    sugerir([]);
    // Sin divisa, la de arriba, que es la de allí; la tuya es la de abajo.
    const par = await leerPar();
    if (actual !== barraId) return;
    const linea = textoEnchufe(enchufeDe(enchufe.code ?? par.from, par.to)) || tr("enchufe.sinDatos");
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(linea)}</match>` });
    return;
  }
  const cama = leerCama(texto);
  if (cama) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCama(cama))}</match>` });
    return;
  }
  const papel = leerPapel(texto);
  if (papel) {
    sugerir([]);
    const code = papel.tam || papel.code ? null : (await leerPar()).from;
    if (actual !== barraId) return;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPapel(papel, code))}</match>` });
    return;
  }
  const sujetador = leerSujetador(texto);
  if (sujetador) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSujetador(sujetador))}</match>` });
    return;
  }
  const ropa = leerRopa(texto);
  if (ropa) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRopa(ropa))}</match>` });
    return;
  }
  const camisa = leerCamisa(texto);
  if (camisa) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCamisa(camisa))}</match>` });
    return;
  }
  const anillo = leerAnillo(texto);
  if (anillo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAnillo(anillo))}</match>` });
    return;
  }
  const cancelado = leerCancelado(texto);
  if (cancelado) {
    const casa = await leerCasa();
    if (actual !== barraId) return;
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const [primero, ...pasos] = pasosCancelado(cancelado, casa, zona);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("cancelado.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const overbooking = leerOverbooking(texto);
  if (overbooking) {
    const casa = await leerCasa();
    if (actual !== barraId) return;
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const [primero, ...pasos] = pasosOverbooking(overbooking, casa, zona);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("overbooking.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const escala = leerEscala(texto);
  if (escala) {
    const [primero, ...pasos] = pasosEscala(escala);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("escala.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const vuelo = leerVuelo(texto);
  if (vuelo) {
    sugerir([]);
    const casa = await leerCasa();
    if (actual !== barraId) return;
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVuelo(vuelo, casa, zona))}</match>` });
    return;
  }
  const retrasoTren = leerRetrasoTren(texto, await leerPar());
  if (actual !== barraId) return;
  if (retrasoTren) {
    const [primero, ...pasos] = pasosRetrasoTren(retrasoTren);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(primero)}</match>` });
    sugerir(pasos.map((paso, i) => ({ content: `${tr("tren.orden")} ${i + 2}`, description: escaparXml(paso) })));
    return;
  }
  const retraso = leerRetraso(texto);
  if (retraso) {
    sugerir([]);
    const casa = await leerCasa();
    if (actual !== barraId) return;
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRetraso(retraso, casa, zona))}</match>` });
    return;
  }
  const sombrero = leerSombrero(texto);
  if (sombrero) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoSombrero(sombrero))}</match>` });
    return;
  }
  const guantes = leerGuantes(texto);
  if (guantes) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGuantes(guantes))}</match>` });
    return;
  }
  const pantalon = leerPantalon(texto);
  if (pantalon) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPantalon(pantalon))}</match>` });
    return;
  }
  const cabina = leerCabina(texto);
  if (cabina) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCabina(cabina))}</match>` });
    return;
  }
  const facturada = leerFacturada(texto);
  if (facturada) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFacturada(facturada))}</match>` });
    return;
  }
  const tallaNino = leerTallaNino(texto);
  if (tallaNino) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTallaNino(tallaNino))}</match>` });
    return;
  }
  const talla = leerTalla(texto);
  if (talla) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTalla(talla))}</match>` });
    return;
  }
  const mah = leerMah(texto);
  if (mah) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMah(mah))}</match>` });
    return;
  }
  const mbps = leerMbps(texto);
  if (mbps) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoMbps(mbps))}</match>` });
    return;
  }
  const glucosa = leerGlucosa(texto);
  if (glucosa) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGlucosa(glucosa))}</match>` });
    return;
  }
  const go = leerGo(texto);
  if (go) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGo(go))}</match>` });
    return;
  }
  const vara = leerVara(texto);
  if (vara) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoVara(vara))}</match>` });
    return;
  }
  const ri = leerRi(texto);
  if (ri) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoRi(ri))}</match>` });
    return;
  }
  const dram = leerDram(texto);
  if (dram) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoDram(dram))}</match>` });
    return;
  }
  const fanega = leerFanega(texto);
  if (fanega) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoFanega(fanega))}</match>` });
    return;
  }
  const codo = leerCodo(texto);
  if (codo) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCodo(codo))}</match>` });
    return;
  }
  const brazas = leerBrazas(texto);
  if (brazas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBrazas(brazas))}</match>` });
    return;
  }
  const acres = leerAcres(texto);
  if (acres) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoAcres(acres))}</match>` });
    return;
  }
  const calorias = leerCalorias(texto);
  if (calorias) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCalorias(calorias))}</match>` });
    return;
  }
  const potencia = leerPotencia(texto);
  if (potencia) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPotencia(potencia))}</match>` });
    return;
  }
  const btu = leerBtu(texto);
  if (btu) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBtu(btu))}</match>` });
    return;
  }
  const therms = leerTherms(texto);
  if (therms) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoTherms(therms))}</match>` });
    return;
  }
  const inHg = leerInHg(texto);
  if (inHg) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoInHg(inHg))}</match>` });
    return;
  }
  const piesCubicos = leerPiesCubicos(texto);
  if (piesCubicos) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPiesCubicos(piesCubicos))}</match>` });
    return;
  }
  const pulgadasCubicas = leerPulgadasCubicas(texto);
  if (pulgadasCubicas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPulgadasCubicas(pulgadasCubicas))}</match>` });
    return;
  }
  const barriles = leerBarriles(texto);
  if (barriles) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBarriles(barriles))}</match>` });
    return;
  }
  const parMotor = leerParMotor(texto);
  if (parMotor) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoParMotor(parMotor))}</match>` });
    return;
  }
  const pennyweight = leerPennyweight(texto);
  if (pennyweight) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPennyweight(pennyweight))}</match>` });
    return;
  }
  const cwt = leerCwt(texto);
  if (cwt) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCwt(cwt))}</match>` });
    return;
  }
  const cuerdas = leerCuerdas(texto);
  if (cuerdas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoCuerdas(cuerdas))}</match>` });
    return;
  }
  const bushels = leerBushels(texto);
  if (bushels) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoBushels(bushels))}</match>` });
    return;
  }
  const pecks = leerPecks(texto);
  if (pecks) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoPecks(pecks))}</match>` });
    return;
  }
  const grains = leerGrains(texto);
  if (grains) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoGrains(grains))}</match>` });
    return;
  }
  const quilates = leerQuilates(texto);
  if (quilates) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoQuilates(quilates))}</match>` });
    return;
  }
  const yardasCubicas = leerYardasCubicas(texto);
  if (yardasCubicas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoYardasCubicas(yardasCubicas))}</match>` });
    return;
  }
  const toneladas = leerToneladasCortas(texto);
  if (toneladas) {
    sugerir([]);
    chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(textoToneladasCortas(toneladas))}</match>` });
    return;
  }
  const duelo = leerDuelo(texto, await leerPar(), await leerCasa());
  const mezcla = duelo ?? leerMezcla(texto, await leerPar());
  if (mezcla) {
    sugerir([]);
    try {
      const r = (duelo ? textoDuelo : textoMezcla)(mezcla, await tasasDe(mezcla.to));
      if (actual !== barraId) return;
      if (!r) throw new Error("Respuesta inesperada");
      chrome.omnibox.setDefaultSuggestion({ description: `<match>${escaparXml(r.principal)}</match> <dim>${escaparXml(r.detalle && `· ${r.detalle}`)}</dim>` });
    } catch (error) {
      if (actual !== barraId) return;
      pistaBarra(errorMessageFor(error));
    }
    return;
  }
  const leido = leerOmnibox(texto, await leerPar(), await leerCasa());
  if (actual !== barraId) return;
  if (!leido) {
    pistaBarra(tr(texto.trim() ? "barra.no" : "barra.pista"));
    sugerir([]);
    return;
  }

  const { cantidad, from, to } = leido;
  const de = `${cifraConversion(cantidad)} ${from}`;
  try {
    const rates = await tasasDe(from);
    const { divisasExtra } = await chrome.storage.local.get("divisasExtra");
    if (actual !== barraId) return;
    const rate = rates[to];
    if (typeof rate !== "number") throw new Error("Respuesta inesperada");
    const porUnidad = precioUnidadBarra(leido, rate);
    if (porUnidad) {
      chrome.omnibox.setDefaultSuggestion({
        description: `<match>${escaparXml(porUnidad.principal)}</match>`
          + ` <dim>${escaparXml(`· ${porUnidad.detalle} · 1 ${from} = ${nfRate.format(rate)} ${to} · ${tr("barra.enter")}`)}</dim>`,
      });
      sugerir([]);
      return;
    }
    chrome.omnibox.setDefaultSuggestion({
      description: `<match>${escaparXml(`${de} = ${cifraConversion(cantidad * rate)} ${to}`)}</match>`
        + ` <dim>${escaparXml(`· 1 ${from} = ${nfRate.format(rate)} ${to} · ${tr("barra.enter")}`)}</dim>`,
    });
    // Debajo, tus otras divisas. Lo que va en content es lo que se vuelve a
    // leer si eliges esa, así que va escrito como lo escribirías tú.
    sugerir(leerExtras(divisasExtra)
      .filter((code) => code !== from && code !== to && typeof rates[code] === "number")
      .map((code) => ({
        content: `${textoParaCopiar(cantidad)} ${from} ${code}`,
        description: `${escaparXml(`${de} =`)} <match>${escaparXml(`${cifraConversion(cantidad * rates[code])} ${code}`)}</match>`,
      })));
  } catch (error) {
    if (actual !== barraId) return;
    pistaBarra(errorMessageFor(error));
    sugerir([]);
  }
}

// Con Enter se abre el popup con la cantidad y el par ya puestos, igual que
// cuando la selección viene de una página donde no se puede poner la tarjeta.
async function abrirDesdeBarra(texto) {
  await idiomaListo;
  if (/^\s*\+/.test(texto)) {
    await apuntarDesdeBarra(texto);
    return;
  }
  if (esHoyBarra(texto) || esAyerBarra(texto) || esAnteayerBarra(texto) || esSemanaBarra(texto) || esMesBarra(texto) || esViajeBarra(texto) || esCaroBarra(texto) || esTodosBarra(texto)) {
    await abrirConGastos();
    return;
  }
  if (esDeudasBarra(texto)) {
    await abrirConGastos("gente");
    return;
  }
  // La dirección, al mapa; el enlace, a su web; lo demás, a las notas.
  const nota = leerNotaBarra(texto);
  if (nota) {
    const r = resumenNotaBarra(await viajeDeLaBarra(), nota.consulta);
    if (r?.abrir) await chrome.tabs.create({ url: r.abrir.url });
    else await abrirConGastos("libreta");
    return;
  }
  if (esMaletaBarra(texto)) {
    await abrirConGastos("maleta");
    return;
  }
  if (esSuscripcionesBarra(texto)) {
    await chrome.storage.local.set({ vistaPanel: "suscripciones" });
    try {
      await chrome.action.openPopup();
    } catch (error) {
      console.warn("No se pudo abrir el popup", error);
    }
    return;
  }
  const buscar = leerBuscarBarra(texto);
  if (buscar) {
    const busqueda = resumenBuscarBarra(await viajeDeLaBarra(), buscar.consulta)?.busqueda;
    await abrirConGastos(busqueda ? `buscar:${busqueda}` : true);
    return;
  }
  // Con fecha, a la pestaña del día con ese día puesto y la cantidad arriba.
  const conFecha = leerFechaBarra(texto, await leerPar(), await leerCasa());
  if (conFecha) {
    const { fecha, ...leido } = conFecha;
    await chrome.storage.local.set({ fechaConsulta: fecha, vistaPanel: "fecha" });
    await chrome.storage.session.set({ pendiente: leido });
    try {
      await chrome.action.openPopup();
    } catch (error) {
      console.warn("No se pudo abrir el popup", error);
    }
    return;
  }
  const alergia = leerAlergia(texto);
  if (alergia) {
    if (!alergia.que) return;
    await chrome.storage.session.set({ cartelAlergia: { que: alergia.que, code: alergia.code ?? (await leerPar()).from } });
    try {
      await chrome.action.openPopup();
    } catch (error) {
      console.warn("No se pudo abrir el popup", error);
    }
    return;
  }
  // Las medidas ya están en la sugerencia: no hay nada que abrir.
  if (leerInflacion(texto, await leerPar(), await leerCasa())) return;
  if (leerSueldo(texto, await leerPar(), await leerCasa())) return;
  if (leerHorasBarra(texto, await leerPar())) return;
  if (leerSorteo(texto) || leerDron(texto) || leerPatinete(texto) || leerDias(texto) || leerDeletrear(texto) || leerAire(texto) || leerDiarrea(texto) || leerMareo(texto) || leerSillita(texto) || leerAlcoholemia(texto) || leerMascota(texto) || leerPista(texto) || leerUv(texto) || leerPlaya(texto) || leerTerremoto(texto) || leerLavadora(texto) || leerAltitud(texto) || leerBebe(texto) || leerLiquidos(texto) || leerGasolina(texto) || leerAlquiler(texto) || leerBochorno(texto) || leerViento(texto) || leerFuerzaViento(texto) || leerMah(texto) || leerHoraZona(texto) || leerTazaDe(texto) || leerCamisa(texto) || leerRopa(texto) || leerSujetador(texto) || leerCama(texto) || leerPapel(texto) || leerAnillo(texto) || leerEmergencias(texto) || leerTarjetaRobada(texto) || leerMovilRobado(texto) || esMaletaPerdida(texto) || esEmbajada(texto) || leerAnioAlli(texto) || leerAgua(texto) || leerConducir(texto) || leerPrefijo(texto) || leerGracias(texto) || leerIva(texto) || leerCajero(texto) || leerLlegar(texto) || leerVisado(texto) || leerRoaming(texto) || leerAduana(texto) || leerSol(texto) || leerLlamada(texto) || fechaAmbigua(texto) || leerSanitaria(texto) || leerVacunas(texto) || leerMosquitos(texto) || leerTaxi(texto) || leerRegatear(texto) || leerFestivos(texto) || leerCambioHora(texto) || leerHorario(texto) || leerPropina(texto) || leerDividir(texto) || leerNoche(texto) || leerDccBarra(texto, await leerPar()) || leerAbono(texto) || leerOferta(texto) || leerRebajas(texto) || leerPlazos(texto) || leerAntigua(texto) || esSchengenBarra(texto) || leerTasaTuristica(texto) || leerMedicina(texto) || leerAlcohol(texto) || leerTemporada(texto) || leerMetro(texto) || leerDedos(texto) || leerNumerosAlli(texto) || leerTemplo(texto) || leerBano(texto) || leerGestos(texto) || leerRegalo(texto) || leerMesa(texto) || leerSaludo(texto) || leerFumar(texto) || leerMultas(texto) || leerTimos(texto) || leerPeaje(texto) || leerMordedura(texto) || leerFiebre(texto) || leerSurtidor(texto) || leerEnvase(texto) || leerPlanta(texto) || leerBilletes(texto) || leerMonedas(texto) || leerEnchufe(texto) || leerGrados(texto) || leerGas(texto) || leerDistancia(texto) || leerRitmo(texto) || leerPeso(texto) || leerOnzas(texto) || leerOnzasTroy(texto) || leerAltura(texto) || leerVelocidad(texto) || leerVolumen(texto) || leerLongitud(texto) || leerBulto(texto) || leerSuperficie(texto) || leerMillasCuadradas(texto) || leerYardasCuadradas(texto) || leerConsumo(texto) || leerElectrico(texto) || leerPresion(texto) || leerTazas(texto) || leerCucharadas(texto) || leerSticks(texto) || leerYardas(texto) || leerStone(texto) || leerLibrasYOnzas(texto) || leerOnzasLiquidas(texto) || leerPintas(texto) || leerGills(texto) || leerCuartos(texto) || leerNudos(texto) || leerMetrosPorSegundo(texto) || leerMillasNauticas(texto) || leerBrazas(texto) || leerLeguas(texto) || leerManos(texto) || leerFurlongs(texto) || leerChains(texto) || leerRods(texto) || leerJin(texto) || leerTsubo(texto) || leerJo(texto) || leerLakh(texto) || leerTola(texto) || leerTael(texto) || leerMach(texto) || leerThou(texto) || leerGramaje(texto) || leerMomme(texto) || leerPood(texto) || leerVersta(texto) || leerAnioLuz(texto) || leerManzana(texto) || leerArpent(texto) || leerAcrePie(texto) || leerBigha(texto) || leerMu(texto) || leerMaund(texto) || leerPicul(texto) || leerShaku(texto) || leerTalla(texto) || leerTallaNino(texto) || leerCabina(texto) || leerFacturada(texto) || leerPantalon(texto) || leerGuantes(texto) || leerSombrero(texto) || leerVuelo(texto) || leerRetraso(texto) || leerRetrasoTren(texto) || leerCancelado(texto) || leerOverbooking(texto) || leerEscala(texto) || leerMbps(texto) || leerGlucosa(texto) || leerGo(texto) || leerVara(texto) || leerRi(texto) || leerDram(texto) || leerFanega(texto) || leerCodo(texto) || leerAcres(texto) || leerCalorias(texto) || leerPotencia(texto) || leerBtu(texto) || leerTherms(texto) || leerInHg(texto) || leerPiesCubicos(texto) || leerPulgadasCubicas(texto) || leerBarriles(texto) || leerParMotor(texto) || leerToneladasCortas(texto) || leerYardasCubicas(texto) || leerQuilates(texto) || leerGrains(texto) || leerPennyweight(texto) || leerCwt(texto) || leerCuerdas(texto) || leerBushels(texto) || leerPecks(texto) || leerPulgadasCuadradas(texto)) return;
  const par = await leerPar();
  // Con varias divisas no hay un par que poner: el total ya está en la sugerencia.
  if (leerMezcla(texto, par) || leerDuelo(texto, par)) return;
  const leido = leerOmnibox(texto, par, await leerCasa());
  if (leido) await chrome.storage.session.set({ pendiente: leido });
  try {
    await chrome.action.openPopup();
  } catch (error) {
    console.warn("No se pudo abrir el popup", error);
  }
}

chrome.omnibox.onInputStarted.addListener(async () => {
  sorteado = null;
  await idiomaListo;
  pistaBarra(tr("barra.pista"));
});
chrome.omnibox.onInputChanged.addListener(sugerirEnBarra);
chrome.omnibox.onInputEntered.addListener(abrirDesdeBarra);

// Lo seleccionado, también dentro de un campo de texto: ahí getSelection() no
// ve nada. Va a la página tal cual, así que no puede usar nada de fuera.
function leerSeleccionDePagina() {
  const campo = document.activeElement;
  if (campo && typeof campo.selectionStart === "number" && typeof campo.value === "string") {
    return campo.value.slice(campo.selectionStart, campo.selectionEnd);
  }
  return String(getSelection());
}

// Lo que las tiendas dejan escrito para Google. Va a la página tal cual, así
// que solo recoge: leerlo es cosa de precioDeLaPagina.
function leerPrecioDePagina() {
  const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].slice(0, 20).map((s) => s.textContent.slice(0, 200000));
  const metas = {};
  for (const m of document.querySelectorAll('meta[property], meta[name], meta[itemprop], [itemprop="price"], [itemprop="priceCurrency"]')) {
    const clave = (m.getAttribute("property") ?? m.getAttribute("name") ?? m.getAttribute("itemprop") ?? "").toLowerCase();
    if (!clave.includes("price") || clave in metas) continue;
    metas[clave] = (m.getAttribute("content") ?? m.textContent ?? "").trim().slice(0, 40);
  }
  return { jsonld, metas, titulo: document.title, url: location.href };
}

// Sin nada seleccionado, el precio del producto de la página, si lo dice.
async function convertirProducto(tab) {
  let pagina;
  try {
    [{ result: pagina }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: leerPrecioDePagina });
  } catch (error) {
    console.warn("No se pudo mirar la página", error);
    return false;
  }
  const precio = precioDeLaPagina(pagina, divisaDeLaWeb(pagina?.url));
  if (!precio) return false;
  const texto = precioComoTexto(precio);
  await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["web/tarjeta.js"] });
  await enPagina(tab.id, paraLaTarjeta({ estado: "cargando", original: precio.nombre || texto }));
  const datos = await conLoVisto(await calcular(texto, pagina.url), pagina.url, precio);
  const nota = precio.nombre ? tr("tarjeta.delProducto", { nombre: precio.nombre }) : tr("tarjeta.delProductoSinNombre");
  await enPagina(tab.id, paraLaTarjeta(datos.estado === "ok" ? { ...datos, nota } : datos));
  return true;
}

// El atajo hace lo mismo que el clic derecho, pero primero tengo que ir a
// buscar qué hay seleccionado.
async function convertirConAtajo(tab) {
  await idiomaListo;
  let texto;
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: leerSeleccionDePagina });
    texto = String(result ?? "").trim();
  } catch (error) {
    // En chrome:// o la Web Store no hay forma de leerlo: abro el popup sin más.
    try {
      await chrome.action.openPopup();
    } catch (otro) {
      console.warn("No se pudo abrir el popup", otro);
    }
    return;
  }
  if (texto) {
    await convertirSeleccion({ selectionText: texto }, tab);
    return;
  }
  if (await convertirProducto(tab)) return;
  await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["web/tarjeta.js"] });
  await enPagina(tab.id, paraLaTarjeta({ estado: "nada", original: "", mensaje: tr("tarjeta.sinSeleccion") }));
}

chrome.commands.onCommand.addListener((comando, tab) => {
  if (comando === "convertir-seleccion" && tab) convertirConAtajo(tab);
  if (comando === "abrir-gastos") abrirConGastos();
});

// Alt + ratón sobre un precio. Necesita leer todas las webs, así que el permiso
// es opcional: lo pide el botón del pie y, sin él, aquí no se registra nada.
const TODAS_LAS_WEBS = { origins: ["<all_urls>"] };
const SCRIPT_ALT = { id: "alt", matches: ["<all_urls>"], js: ["web/alt.js"], runAt: "document_idle", allFrames: true };

async function ponerAlt({ inyectar = false } = {}) {
  try {
    const puesto = await chrome.permissions.contains(TODAS_LAS_WEBS);
    const [antes] = await chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ALT.id] });
    const registrado = Boolean(antes);
    if (puesto && !registrado) await chrome.scripting.registerContentScripts([SCRIPT_ALT]);
    // Quien dio el permiso antes de mover alt.js a web/ lo tiene con la ruta vieja.
    if (puesto && registrado && antes.js?.[0] !== SCRIPT_ALT.js[0]) await chrome.scripting.updateContentScripts([SCRIPT_ALT]);
    if (!puesto && registrado) await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_ALT.id] });
    if (!puesto || !inyectar) return;
    // Lo registrado solo entra en lo que se cargue a partir de ahora; en las
    // pestañas abiertas lo meto a mano para que funcione sin recargar.
    for (const tab of await chrome.tabs.query({})) {
      chrome.scripting.executeScript({ target: { tabId: tab.id, allFrames: true }, files: ["web/alt.js"] }).catch(() => {});
    }
  } catch (error) {
    console.warn("No se pudo poner lo de Alt", error);
  }
}

ponerAlt();
chrome.permissions.onAdded.addListener(() => ponerAlt({ inyectar: true }));
chrome.permissions.onRemoved.addListener(() => ponerAlt());

async function mirarAlt({ texto, offset, bloques, url }) {
  // Quitado el permiso, lo ya inyectado sigue vivo: así se entera y se calla.
  if (!(await chrome.permissions.contains(TODAS_LAS_WEBS))) return { apagado: true };
  await idiomaListo;
  const { rangos, precio } = precioBajoElRaton(String(texto ?? "").slice(0, 2000), offset, Array.isArray(bloques) ? bloques.slice(0, 3) : [], divisaDeLaWeb(url));
  if (!precio) return { rangos };
  const datos = await calcular(precio.texto, url);
  if (datos.estado !== "ok") return { rangos, inicio: precio.inicio, fin: precio.fin, nada: true };
  return { rangos, inicio: precio.inicio, fin: precio.fin, bloque: precio.bloque, texto: datos.texto, to: datos.to };
}

// Con el permiso, al abrir una página que ya conociste: si el producto ha
// cambiado de precio en tu divisa, la página saca una pastilla. Solo mira las
// que tienes en la memoria; el resto de webs se quedan en la primera línea.
async function mirarVisto({ url }, quien) {
  if (!(await chrome.permissions.contains(TODAS_LAS_WEBS))) return { apagado: true };
  const clave = paginaVista(url);
  const { [VISTOS_KEY]: vistos } = await chrome.storage.local.get(VISTOS_KEY);
  if (!clave || !vistos?.[clave] || !quien?.tab) return {};
  // Una vez por página mientras no cierres Chrome: recargar no la vuelve a sacar.
  const { vistosAvisados = [] } = await chrome.storage.session.get("vistosAvisados");
  if (vistosAvisados.includes(clave)) return {};
  await idiomaListo;
  const producto = await productoDeLaPestana(quien.tab);
  if (!producto) return {};
  const datos = await conLoVisto(await calcular(precioComoTexto(producto), url), url, producto);
  // Si está igual no digo nada: una pastilla en cada visita acabaría molestando.
  if (!datos.visto || datos.visto.tono === "normal") return {};
  await chrome.storage.session.set({ vistosAvisados: [...vistosAvisados, clave].slice(-VISTOS_MAX) });
  return { visto: datos.visto, cerrar: tr("cerrar") };
}

// La cara de atrás de la tarjeta: se pide al darle la vuelta, que la mayoría
// de las veces nadie la mira y no hace falta ir a por el mes.
async function dorsoDesdeTarjeta({ from, to }) {
  if (!isValidCode(from) || !isValidCode(to) || from === to) return { ok: false, mensaje: tr("dorso.sinDatos") };
  await idiomaListo;
  const dorso = dorsoTarjeta(await serieCorta(from, to, 31), from, to);
  return dorso ? { ok: true, dorso } : { ok: false, mensaje: tr("dorso.sinDatos") };
}

chrome.runtime.onMessage.addListener((mensaje, quien, responder) => {
  const hacer = { apuntarTarjeta: apuntarDesdeTarjeta, guardarTarjeta: guardarDesdeTarjeta, comprasTarjeta: comprasDesdeTarjeta, avisarTarjeta: avisarDesdeTarjeta, dorsoTarjeta: dorsoDesdeTarjeta, mirarAlt, mirarVisto }[mensaje?.tipo];
  if (!hacer) return false;
  hacer(mensaje, quien).then(responder, (error) => {
    console.warn("No se pudo hacer desde la tarjeta", error);
    responder({ ok: false, mensaje: errorMessageFor(error) });
  });
  // Sin el true, Chrome cierra el canal antes de que llegue la respuesta.
  return true;
});

// Aquí no uso la caché del popup: guarda la tasa de la mañana hasta el día
// siguiente, y el BCE publica por la tarde. Un aviso tiene que ver la nueva.
async function todasLasTasas(base) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await pedirTodas(base, null, controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

// La imagen de la notificación del aviso: el último mes del par, la raya del
// aviso y dónde está ahora. Si algo falla va sin imagen, como siempre. En Mac
// Chrome no enseña imágenes en las notificaciones, y ahí sale igual que antes.
const AVISO_IMAGEN = { ancho: 360, alto: 200, cabeza: 46, margen: 14 };

async function imagenDelAviso(aviso, rate) {
  try {
    const { ancho, alto, cabeza, margen } = AVISO_IMAGEN;
    const puntos = await serieCorta(aviso.from, aviso.to, 30);
    const curva = curvaDelAviso(puntos, aviso, rate, { ancho, alto: alto - cabeza, margen });
    if (!curva) return null;
    const lienzo = new OffscreenCanvas(ancho, alto);
    const ctx = lienzo.getContext("2d");
    const fondo = ctx.createLinearGradient(0, 0, 0, alto);
    fondo.addColorStop(0, "#151B24");
    fondo.addColorStop(1, "#0B0E13");
    ctx.fillStyle = fondo;
    ctx.fillRect(0, 0, ancho, alto);
    const brillo = ctx.createRadialGradient(ancho, 0, 0, ancho, 0, 220);
    brillo.addColorStop(0, "rgba(232, 183, 92, 0.22)");
    brillo.addColorStop(1, "rgba(232, 183, 92, 0)");
    ctx.fillStyle = brillo;
    ctx.fillRect(0, 0, ancho, alto);

    const letra = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#8B949E";
    ctx.font = `600 12px ${letra}`;
    ctx.fillText(`${banderaDivisa(aviso.from)} ${aviso.from} → ${aviso.to} ${banderaDivisa(aviso.to)}`.trim(), margen, 22);
    ctx.font = `500 11px ${letra}`;
    ctx.fillText(tr("avisos.imagenMes"), margen, 38);
    ctx.textAlign = "right";
    ctx.fillStyle = "#E6EDF3";
    ctx.font = `700 22px ${letra}`;
    ctx.fillText(tasaLarga(rate), ancho - margen, 32);
    ctx.textAlign = "left";

    ctx.save();
    ctx.translate(0, cabeza);
    const color = curva.sube ? "#4EA96B" : "#E5534B";
    // El área bajo la curva, que se apaga hacia abajo.
    const area = ctx.createLinearGradient(0, 0, 0, alto - cabeza);
    area.addColorStop(0, "rgba(232, 183, 92, 0.28)");
    area.addColorStop(1, "rgba(232, 183, 92, 0)");
    ctx.beginPath();
    curva.trazo.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.lineTo(curva.ultimo.x, alto - cabeza);
    ctx.lineTo(curva.trazo[0].x, alto - cabeza);
    ctx.closePath();
    ctx.fillStyle = area;
    ctx.fill();
    ctx.beginPath();
    curva.trazo.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.strokeStyle = "#E8B75C";
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    ctx.stroke();
    // La raya de tu aviso, a trazos y con su tasa, como en el gráfico del popup.
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "rgba(232, 183, 92, 0.75)";
    ctx.font = `600 10px ${letra}`;
    for (const raya of curva.rayas) {
      ctx.beginPath();
      ctx.moveTo(margen, raya.y);
      ctx.lineTo(ancho - margen, raya.y);
      ctx.stroke();
      ctx.fillStyle = "#E8B75C";
      ctx.fillText(tasaLarga(raya.valor), margen + 2, raya.y - 4);
    }
    ctx.setLineDash([]);
    // Ahora: un punto con su halo, verde si ha subido en el mes y rojo si ha bajado.
    ctx.beginPath();
    ctx.arc(curva.ultimo.x, curva.ultimo.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = curva.sube ? "rgba(78, 169, 107, 0.25)" : "rgba(229, 83, 75, 0.25)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(curva.ultimo.x, curva.ultimo.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#0B0E13";
    ctx.stroke();
    ctx.restore();

    const blob = await lienzo.convertToBlob({ type: "image/png" });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binario = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binario += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return `data:image/png;base64,${btoa(binario)}`;
  } catch (error) {
    console.warn("No se pudo dibujar la curva del aviso", error);
    return null;
  }
}

async function revisarAvisos() {
  await idiomaListo;
  const { avisos: guardados } = await chrome.storage.local.get("avisos");
  const { siguen: avisos, caducados } = quitarCaducados(leerAvisos(guardados));
  if (caducados.length) await chrome.storage.local.set({ avisos });
  if (avisos.length === 0) return;

  // Una petición por divisa de origen, aunque haya varios avisos con la misma.
  const tasas = {};
  for (const base of new Set(avisos.map((a) => a.from))) {
    try {
      tasas[base] = await todasLasTasas(base);
    } catch (error) {
      console.warn(`No se pudieron revisar los avisos de ${base}`, error);
    }
  }

  // Si falla la serie me quedo con el umbral de antes: como mucho tarda más en saltar.
  const techos = {};
  for (const aviso of avisos.filter((a) => a.sentido === "mejor")) {
    try {
      const puntos = await serieCorta(aviso.from, aviso.to, AVISO_MEJOR_DIAS);
      const techo = techoDeSerie(puntos.map((p) => p.valor));
      if (techo) techos[aviso.id] = techo;
    } catch (error) {
      console.warn(`No se pudo mirar el máximo de ${aviso.from}${aviso.to}`, error);
    }
  }

  const { cumplidos } = repartirAvisos(ponerTechos(avisos, techos), tasas);

  // Vuelvo a leer antes de guardar: si mientras pedía las tasas has creado uno
  // en el popup, con la lista de antes lo borraría.
  const hechos = new Set(cumplidos.map(({ aviso }) => aviso.id));
  const { avisos: ahora } = await chrome.storage.local.get("avisos");
  const antes = leerAvisos(ahora);
  const siguen = ponerTechos(quitarCaducados(antes).siguen.filter((a) => !hechos.has(a.id)), techos);
  if (JSON.stringify(siguen) !== JSON.stringify(antes)) await chrome.storage.local.set({ avisos: siguen });
  if (cumplidos.length === 0) return;
  const { avisosSaltados } = await chrome.storage.local.get("avisosSaltados");
  await chrome.storage.local.set({ avisosSaltados: apuntarSaltados(avisosSaltados, cumplidos) });

  // Las espero: si la función acaba antes, Chrome puede dormir el service
  // worker con alguna notificación sin crear.
  await Promise.all(cumplidos.map(async ({ aviso, rate }) => {
    const { titulo, cuerpo } = mensajeAviso(aviso, rate);
    const imagen = await imagenDelAviso(aviso, rate);
    // El par va en el id para saber cuál abrir si pulsas la notificación.
    return chrome.notifications.create(`aviso:${aviso.from}:${aviso.to}:${aviso.id}`, {
      type: imagen ? "image" : "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      ...(imagen ? { imageUrl: imagen } : {}),
      priority: 2,
    });
  }));
}

// En cola: dos gastos seguidos leerían a la vez lo ya avisado y saldría el
// mismo aviso dos veces.
let colaPresupuesto = Promise.resolve();

function revisarPresupuesto(antes, despues) {
  colaPresupuesto = colaPresupuesto.then(() => avisarPresupuesto(antes, despues)).then(() => avisarTopes(antes, despues)).catch((error) => {
    console.warn("No se pudo revisar el presupuesto", error);
  });
}

async function avisarTopes(antes, despues) {
  if (!despues) return;
  await idiomaListo;
  const { topesAvisados } = await chrome.storage.local.get("topesAvisados");
  const { avisos, avisados } = avisosTopes(leerViajes(antes), leerViajes(despues), topesAvisados ?? {});
  await chrome.storage.local.set({ topesAvisados: avisados });
  await Promise.all(avisos.map((aviso) => {
    const { titulo, cuerpo } = mensajeTope(aviso);
    return chrome.notifications.create(`tope:${aviso.viaje.id}:${aviso.estado.categoria}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  }));
}

async function avisarPresupuesto(antes, despues) {
  if (!despues) return;
  await idiomaListo;
  const { presupuestoAvisado } = await chrome.storage.local.get("presupuestoAvisado");
  const { avisos, avisados } = avisosPresupuesto(leerViajes(antes), leerViajes(despues), presupuestoAvisado ?? {});
  await chrome.storage.local.set({ presupuestoAvisado: avisados });
  await Promise.all(avisos.map((aviso) => {
    const { titulo, cuerpo } = mensajePresupuesto(aviso);
    // Sin par en el id: al pulsarla solo se abre el popup.
    return chrome.notifications.create(`presupuesto:${aviso.viaje.id}:${aviso.nivel}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  }));
}

async function recordarGastos() {
  try {
    await idiomaListo;
    const { recordatorioActivo = true, recordatorioHora, recordatorioAvisado, viajes } = await chrome.storage.local.get(["recordatorioActivo", "recordatorioHora", "recordatorioAvisado", "viajes"]);
    if (!recordatorioActivo || !viajes) return;
    const viaje = tocaRecordar(leerViajes(viajes), recordatorioAvisado, new Date(), recordatorioHora);
    if (!viaje) return;
    await chrome.storage.local.set({ recordatorioAvisado: hoy() });
    const { titulo, cuerpo } = mensajeRecordatorio(viaje);
    // Con el día en el id: si lo pulsas pasada la medianoche, el que cuenta es el del aviso.
    await chrome.notifications.create(`recordatorio:${viaje.id}:${hoy()}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      buttons: [{ title: tr("tranquilo.boton") }],
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar si faltan gastos", error);
  }
}

// Las semanas ya avisadas, "viaje:semana". Con las últimas veinte sobra.
const SEMANAS_AVISADAS_MAX = 20;

async function resumirSemana() {
  try {
    await idiomaListo;
    const { recordatorioActivo = true, recordatorioHora, semanasAvisadas, viajes } = await chrome.storage.local.get(["recordatorioActivo", "recordatorioHora", "semanasAvisadas", "viajes"]);
    if (!recordatorioActivo || !viajes) return;
    const avisadas = Array.isArray(semanasAvisadas) ? semanasAvisadas : [];
    const toca = tocaSemana(leerViajes(viajes), avisadas, new Date(), recordatorioHora);
    if (!toca) return;
    const clave = `${toca.viaje.id}:${toca.resumen.semana}`;
    await chrome.storage.local.set({ semanasAvisadas: [clave, ...avisadas].slice(0, SEMANAS_AVISADAS_MAX) });
    const { titulo, cuerpo } = mensajeSemana(toca.viaje, toca.resumen);
    await chrome.notifications.create(`semana:${toca.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo hacer el resumen de la semana", error);
  }
}

// No hay evento para cuando el sistema cambia de zona: lo miro al abrir Chrome y
// cada hora. Al pulsar el aviso, el clic de abajo pone el par por el id.
async function avisarCambioDePais() {
  try {
    await idiomaListo;
    const { zonaVista, viajes, lastPair, divisaCasa } = await chrome.storage.local.get(["zonaVista", "viajes", "lastPair", "divisaCasa"]);
    const par = await leerPar();
    const casa = tuDivisa({ viajes: viajes ? todosLosViajes(leerViajes(viajes)) : [], idiomas: navigator.languages, par: lastPair ?? par, elegida: divisaCasa });
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const r = cambioDePais({ zona, antes: zonaVista, par, casa });
    if (!r) return;
    await chrome.storage.local.set({ zonaVista: r.guardar });
    if (!r.aviso) return;
    const { titulo, cuerpo } = mensajeCambioDePais(r.aviso);
    await chrome.notifications.create(`pais:${r.aviso.from}:${r.aviso.to}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar la zona horaria", error);
  }
}

// Va aparte del recordatorio de la noche: quitar ese no debería costarte el IVA.
async function avisarTaxFree() {
  try {
    await idiomaListo;
    const { taxFreeAvisado, viajes } = await chrome.storage.local.get(["taxFreeAvisado", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaTaxFree(leidos, taxFreeAvisado);
    if (!aviso) return;
    // Solo de los viajes que siguen ahí, que si no la lista crecería para siempre.
    const avisados = Object.fromEntries(Object.entries(taxFreeAvisado ?? {}).filter(([id]) => leidos.lista.some((v) => v.id === id)));
    await chrome.storage.local.set({ taxFreeAvisado: { ...avisados, [aviso.viaje.id]: aviso.hasta } });
    const { titulo, cuerpo } = mensajeTaxFree(aviso);
    await chrome.notifications.create(`taxfree:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar el tax free", error);
  }
}

async function avisarFestivo() {
  try {
    await idiomaListo;
    const { festivoAvisado, viajes } = await chrome.storage.local.get(["festivoAvisado", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaFestivo(leidos, festivoAvisado);
    if (!aviso) return;
    const avisados = Object.fromEntries(Object.entries(festivoAvisado ?? {}).filter(([id]) => leidos.lista.some((v) => v.id === id)));
    await chrome.storage.local.set({ festivoAvisado: { ...avisados, [aviso.viaje.id]: aviso.fecha } });
    const { titulo, cuerpo } = mensajeFestivo(aviso);
    await chrome.notifications.create(`festivo:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: (await hojaDeCalendario(aviso.fecha)) ?? "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar el festivo", error);
  }
}

// El icono va con el día de mañana en una hoja de taco. Es lo único que se ve
// en Mac, que ahí las imágenes grandes no salen.
async function hojaDeCalendario(fecha) {
  try {
    const tam = 128;
    const [a, m, d] = fecha.split("-").map(Number);
    const lienzo = new OffscreenCanvas(tam, tam);
    const ctx = lienzo.getContext("2d");
    const letra = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    const hoja = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    hoja(10, 14, 108, 104, 16);
    ctx.fillStyle = "#FBF7EE";
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#E5534B";
    ctx.fillRect(10, 14, 108, 32);
    // Las hojas arrancadas de debajo, que asoman un poco.
    ctx.fillStyle = "rgba(139, 105, 52, 0.18)";
    ctx.fillRect(10, 112, 108, 6);
    ctx.restore();
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = `700 17px ${letra}`;
    const mes = fechas({ month: "short" }).format(new Date(a, m - 1, d)).replace(".", "").toUpperCase();
    ctx.fillText(mes, 64, 37);
    ctx.fillStyle = "#1F2328";
    ctx.font = `800 54px ${letra}`;
    ctx.fillText(String(d), 64, 98);
    // Las anillas del taco.
    for (const x of [38, 90]) {
      ctx.beginPath();
      ctx.roundRect(x - 4, 6, 8, 18, 4);
      ctx.fillStyle = "#C9A15A";
      ctx.fill();
    }
    const blob = await lienzo.convertToBlob({ type: "image/png" });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binario = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binario += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return `data:image/png;base64,${btoa(binario)}`;
  } catch (error) {
    console.warn("No se pudo dibujar la hoja del calendario", error);
    return null;
  }
}

async function avisarCambiarAntes() {
  try {
    await idiomaListo;
    const { cambiarAvisado = {}, cambiarMirado = {}, viajes } = await chrome.storage.local.get(["cambiarAvisado", "cambiarMirado", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const candidatos = porMirarCambio(leidos, cambiarAvisado, cambiarMirado);
    if (!candidatos.length) return;
    // Solo los viajes que siguen ahí, que si no esto crece para siempre.
    const siguen = (memoria) => Object.fromEntries(Object.entries(memoria).filter(([id]) => leidos.lista.some((v) => v.id === id)));
    const mirado = siguen(cambiarMirado);
    const avisado = siguen(cambiarAvisado);
    for (const candidato of candidatos) {
      let aviso = null;
      try {
        const puntos = await serieCorta(candidato.from, candidato.to, CAMBIAR_SERIE_DIAS);
        aviso = cambiarAntes(candidato, puntos.map((p) => p.valor));
        mirado[candidato.viaje.id] = hoy();
      } catch (error) {
        // Sin conexión no cuenta como mirado: en una hora lo vuelvo a intentar.
        console.warn(`No se pudo mirar el cambio de ${candidato.to}`, error);
        continue;
      }
      if (!aviso) continue;
      avisado[candidato.viaje.id] = candidato.desde;
      const { titulo, cuerpo } = mensajeCambiarAntes(aviso);
      await chrome.notifications.create(`cambiar:${aviso.from}:${aviso.to}:${aviso.viaje.id}`, {
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: titulo,
        message: cuerpo,
        priority: 1,
      });
    }
    await chrome.storage.local.set({ cambiarMirado: mirado, cambiarAvisado: avisado });
  } catch (error) {
    console.warn("No se pudo mirar si es buen momento para cambiar", error);
  }
}

// Una vez por viaje, como el del tax free: si alargas la vuelta, vuelve a mirar.
async function avisarDeudas() {
  try {
    await idiomaListo;
    const { deudasAvisadas, viajes } = await chrome.storage.local.get(["deudasAvisadas", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaDeudas(leidos, deudasAvisadas);
    if (!aviso) return;
    const avisados = Object.fromEntries(Object.entries(deudasAvisadas ?? {}).filter(([id]) => leidos.lista.some((v) => v.id === id)));
    await chrome.storage.local.set({ deudasAvisadas: { ...avisados, [aviso.viaje.id]: aviso.hasta } });
    const { titulo, cuerpo } = mensajeDeudas(aviso);
    await chrome.notifications.create(`deudas:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudieron mirar las cuentas del grupo", error);
  }
}

// Una vez por viaje y fecha de vuelta, como los otros. Con el botón se archiva
// sin abrir nada; pulsando la notificación, se abre el viaje para mirarlo antes.
async function avisarArchivar() {
  try {
    await idiomaListo;
    const { archivarAvisado, viajes } = await chrome.storage.local.get(["archivarAvisado", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaArchivar(leidos, archivarAvisado);
    if (!aviso) return;
    const avisados = Object.fromEntries(Object.entries(archivarAvisado ?? {}).filter(([id]) => leidos.lista.some((v) => v.id === id)));
    await chrome.storage.local.set({ archivarAvisado: { ...avisados, [aviso.viaje.id]: aviso.hasta } });
    const { titulo, cuerpo } = mensajeArchivar(aviso);
    await chrome.notifications.create(`archivar:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      buttons: [{ title: tr("archivar.aviso.boton") }],
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar si archivar el viaje", error);
  }
}

// Archivar desde la notificación, y deshacerlo desde la que sale después.
async function archivarDesdeAviso(viajeId, deshacer = false) {
  try {
    await idiomaListo;
    const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
    const antes = leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje);
    const despues = deshacer ? desarchivarViaje(antes, viajeId) : archivarViaje(antes, viajeId);
    if (despues === antes) {
      if (!deshacer) {
        await chrome.notifications.create(`archivado-no:${viajeId}`, {
          type: "basic", iconUrl: "icons/icon128.png", title: tr("archivar.noSe"), message: tr("archivar.noSeCuerpo"), priority: 0,
        });
      }
      return;
    }
    await chrome.storage.local.set({ viajes: despues });
    await chrome.storage.local.remove(["gastosViaje", "presupuestoViaje"]);
    if (deshacer) return;
    const viaje = antes.lista.find((v) => v.id === viajeId);
    await chrome.notifications.create(`archivado:${viajeId}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: viaje.nombre ? tr("archivar.hecho", { viaje: viaje.nombre }) : tr("archivar.hechoSinNombre"),
      message: tr("archivar.hechoCuerpo"),
      buttons: [{ title: tr("archivar.deshacer") }],
      priority: 0,
    });
  } catch (error) {
    console.warn("No se pudo archivar el viaje", error);
  }
}

// "Hoy no he gastado nada", desde el recordatorio de la noche. El día no sale en
// la lista como un olvido, y la notificación que queda deja deshacerlo.
async function hoyTranquilo(notificacion, deshacer = false) {
  const [, viajeId, dia] = notificacion.split(":");
  try {
    await idiomaListo;
    const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
    const despues = marcarTranquilo(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje), viajeId, dia, !deshacer);
    if (!despues) return;
    await chrome.storage.local.set({ viajes: despues });
    await chrome.storage.local.remove(["gastosViaje", "presupuestoViaje"]);
    if (deshacer) return;
    const viaje = despues.lista.find((v) => v.id === viajeId);
    await chrome.notifications.create(`tranquilo:${viajeId}:${dia}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: tr("tranquilo.hecho"),
      message: viaje.nombre ? tr("tranquilo.hechoEn", { viaje: viaje.nombre }) : tr("tranquilo.hechoCuerpo"),
      buttons: [{ title: tr("archivar.deshacer") }],
      priority: 0,
    });
  } catch (error) {
    console.warn("No se pudo apuntar el día sin gastos", error);
  }
}

// Tampoco depende del recordatorio: lo pusiste tú con su fecha, y quieres que salte.
async function avisarPendientes() {
  try {
    await idiomaListo;
    const { pendientesAvisados, viajes } = await chrome.storage.local.get(["pendientesAvisados", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaPendientes(leidos, pendientesAvisados);
    if (!aviso) return;
    await chrome.storage.local.set({ pendientesAvisados: avisadosPendientes(pendientesAvisados, leidos, aviso.pagos) });
    // Cuáles salían en esta, para que "Mañana" no mueva otros.
    await chrome.storage.session.set({ [`pendiente:${aviso.viaje.id}`]: aviso.pagos.map((p) => p.id) });
    const { titulo, cuerpo } = mensajePendientes(aviso);
    await chrome.notifications.create(`pendiente:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      buttons: [{ title: tr("pendientes.aviso.manana") }],
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar lo pendiente", error);
  }
}

async function avisarRetenciones() {
  try {
    await idiomaListo;
    const { retencionesAvisadas, viajes } = await chrome.storage.local.get(["retencionesAvisadas", "viajes"]);
    if (!viajes) return;
    const leidos = leerViajes(viajes);
    const aviso = tocaRetenciones(leidos, retencionesAvisadas);
    if (!aviso) return;
    await chrome.storage.local.set({ retencionesAvisadas: avisadasRetenciones(retencionesAvisadas, leidos, aviso.atascadas) });
    const { titulo, cuerpo } = mensajeRetenciones(aviso);
    await chrome.notifications.create(`retenida:${aviso.viaje.id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar lo retenido", error);
  }
}

async function posponerDesdeAviso(viajeId) {
  try {
    await idiomaListo;
    const clave = `pendiente:${viajeId}`;
    const { [clave]: ids = [] } = await chrome.storage.session.get(clave);
    const antes = leerViajes((await chrome.storage.local.get("viajes")).viajes);
    const { viajes, movidos } = posponerPendientes(antes, viajeId, ids);
    // Lo pagaste o lo quitaste desde el popup con la notificación aún a la vista.
    if (!movidos.length) return;
    await chrome.storage.local.set({ viajes });
    await chrome.storage.session.set({ [`pospuesto:${viajeId}`]: movidos });
    const uno = antes.lista.find((v) => v.id === viajeId).pendientes.find((p) => p.id === movidos[0].id);
    await chrome.notifications.create(`pospuesto:${viajeId}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: movidos.length === 1 ? tr("pospuesto.uno", { concepto: uno.concepto || tr("gastos.sinConcepto") }) : tr("pospuesto.varios", { n: movidos.length }),
      message: tr("pospuesto.cuerpo"),
      buttons: [{ title: tr("archivar.deshacer") }],
      priority: 0,
    });
  } catch (error) {
    console.warn("No se pudo dejar el pago para mañana", error);
  }
}

async function deshacerPospuesto(viajeId) {
  try {
    const clave = `pospuesto:${viajeId}`;
    const { [clave]: movidos = [] } = await chrome.storage.session.get(clave);
    const antes = leerViajes((await chrome.storage.local.get("viajes")).viajes);
    if (movidos.length) await chrome.storage.local.set({ viajes: ponerVences(antes, viajeId, movidos) });
  } catch (error) {
    console.warn("No se pudo deshacer", error);
  }
}

// Netflix en dólares: el día antes, lo que te van a cobrar en la tuya. Las tasas,
// las que dejó el popup en la caché; si no hay, solo lo de allí.
async function avisarCobros() {
  try {
    await idiomaListo;
    const guardadas = await chrome.storage.local.get(["suscripciones", "cobrosAvisados", "rateCache"]);
    const { cobrosAvisados, rateCache } = guardadas;
    // Las del viaje, ya de vuelta, a pausa antes de mirar nada.
    const { lista: suscripciones } = pausarAcabadas(guardadas.suscripciones);
    if (JSON.stringify(suscripciones) !== JSON.stringify(leerSuscripciones(guardadas.suscripciones))) await chrome.storage.local.set({ suscripciones });
    const cobros = tocaCobrar(suscripciones, cobrosAvisados);
    if (!cobros) return;
    await chrome.storage.local.set({ cobrosAvisados: avisadosCobros(cobrosAvisados, suscripciones, cobros) });
    const tasas = Object.fromEntries([...new Set(cobros.map((s) => s.to))].map((to) => {
      const rates = rateCache?.[`todas:${to}`]?.rates ?? {};
      return [to, Object.fromEntries(Object.entries(rates).map(([code, r]) => [code, 1 / r]))];
    }));
    const { titulo, cuerpo } = mensajeCobros(cobros, tasas);
    await chrome.notifications.create(`cobro:${cobros[0].id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudieron mirar los cobros", error);
  }
}

// Una vez al día y con la tasa recién pedida: la del popup puede ser de ayer.
async function avisarSubidas() {
  try {
    await idiomaListo;
    const { suscripciones, subidasAvisadas, subidasMirado } = await chrome.storage.local.get(["suscripciones", "subidasAvisadas", "subidasMirado"]);
    const lista = leerSuscripciones(suscripciones);
    if (!lista.length || subidasMirado === hoy()) return;
    const tasas = {};
    for (const to of new Set(lista.map((s) => s.to))) {
      try {
        const rates = await todasLasTasas(to);
        tasas[to] = Object.fromEntries(Object.entries(rates ?? {}).filter(([, r]) => r > 0).map(([code, r]) => [code, 1 / r]));
      } catch (error) {
        console.warn(`No se pudieron pedir las tasas de ${to}`, error);
      }
    }
    if (!Object.keys(tasas).length) return;
    const { nuevas, avisadas } = subidasSuscripciones(lista, tasas, subidasAvisadas);
    await chrome.storage.local.set({ subidasAvisadas: avisadas, subidasMirado: hoy() });
    if (!nuevas.length) return;
    await chrome.storage.session.set({ subidasNuevas: nuevas.map((f) => f.id) });
    const { titulo, cuerpo } = mensajeSubidas(nuevas);
    await chrome.notifications.create(`subida:${nuevas[0].id}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: titulo,
      message: cuerpo,
      priority: 1,
    });
  } catch (error) {
    console.warn("No se pudo mirar si te suben las suscripciones", error);
  }
}

// Te lleva a ese viaje con los gastos ya abiertos, que es a lo que vienes.
async function irAGastos(viajeId, que = true) {
  const { viajes } = await chrome.storage.local.get("viajes");
  if (viajes?.lista?.some((v) => v.id === viajeId)) await chrome.storage.local.set({ viajes: { ...viajes, activo: viajeId } });
  await chrome.storage.session.set({ abrirGastos: que });
}

async function abrirConGastos(que = true) {
  await chrome.storage.session.set({ abrirGastos: que });
  try {
    await chrome.action.openPopup();
  } catch (error) {
    // Si Chrome no deja abrirlo, que no se queden los gastos esperando a la próxima vez.
    await chrome.storage.session.remove("abrirGastos");
    console.warn("No se pudo abrir el popup", error);
  }
}

chrome.notifications.onClicked.addListener(async (id) => {
  chrome.notifications.clear(id);
  if (id.startsWith("recordatorio:")) await irAGastos(id.split(":")[1]);
  if (id.startsWith("taxfree:")) await irAGastos(id.slice(8));
  if (id.startsWith("deudas:")) await irAGastos(id.slice(7), "gente");
  if (id.startsWith("pendiente:")) await irAGastos(id.slice(10));
  if (id.startsWith("retenida:")) await irAGastos(id.slice(9), "retenciones");
  if (id.startsWith("archivar:")) await irAGastos(id.slice(9));
  if (id.startsWith("semana:")) await irAGastos(id.slice(7));
  if (id.startsWith("tope:")) await irAGastos(id.split(":")[1], `tope:${id.split(":")[2]}`);
  // Con el gráfico de tres meses, que es con lo que se dijo "buen momento".
  if (id.startsWith("cambiar:")) {
    await chrome.storage.local.set({ rangoGrafico: CAMBIAR_SERIE_DIAS });
    await chrome.storage.session.set({ latirMomento: true });
  }
  if (id.startsWith("gasto:")) await irAGastos(id.split(":")[1]);
  if (id.startsWith("cobro:") || id.startsWith("subida:")) await chrome.storage.local.set({ vistaPanel: "suscripciones" });
  const [, from, to] = id.split(":");
  if (isValidCode(from) && isValidCode(to)) await chrome.storage.local.set({ lastPair: { from, to } });
  try {
    await chrome.action.openPopup();
  } catch (error) {
    console.warn("No se pudo abrir el popup", error);
  }
});

// En Mac el botón no se ve hasta pasar el ratón por la notificación, en "Opciones".
async function deshacerGastoBarra(notificacion) {
  const [, viajeId, gastoId] = notificacion.split(":");
  try {
    await idiomaListo;
    const guardado = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
    const hecho = deshacerDeBarra(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje), viajeId, gastoId);
    if (hecho) {
      await chrome.storage.local.set({ viajes: hecho.viajes });
      await chrome.storage.local.remove(["gastosViaje", "presupuestoViaje"]);
    }
    const importe = hecho && cifraGasto(hecho.gasto.cantidad, hecho.gasto.from);
    await chrome.notifications.create(`deshecho:${gastoId}`, {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: !hecho ? tr("barra.yaNoEsta")
        : hecho.viaje.nombre ? tr("barra.deshechoEn", { importe, viaje: hecho.viaje.nombre }) : tr("barra.deshecho", { importe }),
      message: hecho ? hecho.gasto.concepto || nombreCategoria(hecho.gasto.categoria) : tr("barra.yaNoEstaCuerpo"),
      priority: 0,
    });
  } catch (error) {
    console.warn("No se pudo deshacer el gasto", error);
  }
}

chrome.notifications.onButtonClicked.addListener((id) => {
  chrome.notifications.clear(id);
  if (id.startsWith("gasto:")) deshacerGastoBarra(id);
  if (id.startsWith("repetido:")) apuntarRepetidoIgual(id);
  if (id.startsWith("archivar:")) archivarDesdeAviso(id.slice(9));
  if (id.startsWith("archivado:")) archivarDesdeAviso(id.slice(10), true);
  if (id.startsWith("recordatorio:")) hoyTranquilo(id);
  if (id.startsWith("tranquilo:")) hoyTranquilo(id, true);
  if (id.startsWith("pendiente:")) posponerDesdeAviso(id.slice(10));
  if (id.startsWith("pospuesto:")) deshacerPospuesto(id.slice(10));
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "convertir") convertirSeleccion(info, tab);
  if (info.menuItemId === "precios") convertirPagina(tab);
  if (info.menuItemId === "gastos") abrirConGastos();
  if (info.menuItemId === "insignia") chrome.storage.local.set({ insigniaActiva: info.checked });
  if (String(info.menuItemId).startsWith("recordatorio:")) {
    const valor = info.menuItemId.slice(13);
    chrome.storage.local.set(valor === "no" ? { recordatorioActivo: false } : { recordatorioActivo: true, recordatorioHora: Number(valor) });
  }
  if (String(info.menuItemId).startsWith("tema:")) chrome.storage.local.set({ tema: info.menuItemId.slice(5) });
  if (String(info.menuItemId).startsWith("acento:")) chrome.storage.local.set({ acento: info.menuItemId.slice(7) });
  if (info.menuItemId === "compacto") chrome.storage.local.set({ compacto: info.checked });
  if (info.menuItemId === "daltonico") chrome.storage.local.set({ daltonico: info.checked });
  if (String(info.menuItemId).startsWith("tamano:")) chrome.storage.local.set({ tamano: info.menuItemId.slice(7) });
  // El aviso es para el popup: la próxima vez que lo abras te dice en qué idioma está.
  if (String(info.menuItemId).startsWith("idioma:")) {
    chrome.storage.local.set({ [IDIOMA_KEY]: info.menuItemId.slice(7), avisarIdioma: true });
  }
});
