// Sale sola al instalar. Todo se guarda al cambiarlo: no hay botón de aceptar
// porque no hay nada que aceptar, lo adivinado ya vale.

const el = {
  divisa: document.getElementById("divisa"),
  bandera: document.getElementById("bandera"),
  idioma: document.getElementById("idioma"),
  guardado: document.getElementById("guardado"),
  teclaAbrir: document.getElementById("tecla-abrir"),
  teclaSeleccion: document.getElementById("tecla-seleccion"),
  teclaGastos: document.getElementById("tecla-gastos"),
  notaBarra: document.getElementById("nota-barra"),
  demo: document.getElementById("demo"),
  demoPrecio: document.getElementById("demo-precio"),
  demoConvertido: document.getElementById("demo-convertido"),
  ruta: document.getElementById("ruta"),
  rutaCielo: document.getElementById("ruta-cielo"),
  rutaCasa: document.getElementById("ruta-casa"),
  rutaCasaBandera: document.getElementById("ruta-casa-bandera"),
  rutaDestino: document.getElementById("ruta-destino"),
  rutaDestinoBandera: document.getElementById("ruta-destino-bandera"),
  rutaTasa: document.getElementById("ruta-tasa"),
  teclas: document.getElementById("teclas"),
};

let idiomaGuardado = "auto";
// Si el par ya lo habías tocado tú (una copia restaurada, por ejemplo), no lo piso.
let parTuyo = false;
let teclas = { abrir: "", seleccion: "", gastos: "" };

// Solo se descifra al cambiar tú el idioma; al abrir la pestaña ya sale escrito.
function pintarTextos(descifrar = false) {
  ponerIdioma(idiomaElegido(idiomaGuardado, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) {
    if (descifrar) escribirDescifrando(nodo, tr(nodo.dataset.t));
    else nodo.textContent = tr(nodo.dataset.t);
  }
  document.title = `ConversorDivisas · ${tr("bienvenida.titulo")}`;

  const casa = el.divisa.value;
  el.divisa.replaceChildren(...CURRENCIES.map((d) => new Option(`${d.code} · ${nombreDe(d.code)}`, d.code)));
  el.divisa.value = casa;
  el.idioma.replaceChildren(
    new Option(tr("menu.idioma.auto"), "auto"),
    ...Object.entries(NOMBRES_IDIOMA).map(([codigo, nombre]) => new Option(nombre, codigo)),
  );
  el.idioma.value = idiomaGuardado;
  pintarAtajos();
  pintarDemo();
}

function pintarTecla(nodo, tecla) {
  nodo.textContent = tecla || tr("bienvenida.sinTecla");
  nodo.classList.toggle("is-vacia", !tecla);
}

function pintarAtajos() {
  pintarTecla(el.teclaAbrir, teclas.abrir);
  pintarTecla(el.teclaSeleccion, teclas.seleccion);
  pintarTecla(el.teclaGastos, teclas.gastos);
  const casa = el.divisa.value;
  el.notaBarra.textContent = tr("bienvenida.barraNota", { ejemplo: `cd ${DEMO_CANTIDAD} ${divisaDeEjemplo(casa).toLowerCase()}` });
}

async function tasaDeLaDemo(from, to) {
  const { rateCache } = await chrome.storage.local.get("rateCache");
  const guardada = rateCache?.[`${from}${to}`];
  if (isFresh(guardada)) return guardada.rate;
  const respuesta = await fetch(urlTasa(from, to), { signal: AbortSignal.timeout(8000) });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return aFormatoV1(await respuesta.json()).rates?.[to];
}

// La tasa de verdad, para que el ejemplo no mienta. Si no llega, la demo no sale.
let tasaDemo = null;

// De tu divisa a la del ejemplo, en avión. Sin tasa el vuelo sale igual, sin la línea de debajo.
function pintarRuta(volar) {
  const casa = el.divisa.value;
  const destino = divisaDeEjemplo(casa);
  el.rutaCasa.textContent = casa;
  el.rutaCasaBandera.textContent = banderaDivisa(casa);
  el.rutaDestino.textContent = destino;
  el.rutaDestinoBandera.textContent = banderaDivisa(destino);
  const rate = tasaDemo?.casa === casa ? tasaDemo.rate : null;
  // "161,95" y no "161,9500": los cuatro decimales solo hacen falta por debajo de diez.
  el.rutaTasa.textContent = rate ? `1 ${destino} = ${rate >= 10 ? cifraConversion(rate) : tasaLegible(rate)} ${casa}` : "";
  if (!volar) return;
  el.ruta.classList.add("is-despegada");
  for (const nodo of [el.rutaCasaBandera, el.rutaDestinoBandera]) {
    nodo.classList.remove("is-nueva");
    void nodo.offsetWidth;
    nodo.classList.add("is-nueva");
  }
  // Sin movimiento, el avión ya está en su sitio y la estela pintada.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.rutaCielo.pauseAnimations();
    document.getElementById("ruta-vuelo").beginElement();
    document.getElementById("ruta-estela").beginElement();
    el.rutaCielo.setCurrentTime(el.rutaCielo.getCurrentTime() + 3);
    return;
  }
  document.getElementById("ruta-vuelo").beginElement();
  document.getElementById("ruta-estela").beginElement();
}

function pintarDemo() {
  const demo = tasaDemo?.casa === el.divisa.value ? demoDeBienvenida(tasaDemo.casa, tasaDemo.rate) : null;
  pintarRuta(false);
  el.demo.hidden = !demo;
  if (!demo) return;
  el.demoPrecio.textContent = demo.precio;
  el.demoConvertido.textContent = demo.convertido;
}

async function cargarDemo() {
  const casa = el.divisa.value;
  pintarDemo();
  try {
    const rate = await tasaDeLaDemo(divisaDeEjemplo(casa), casa);
    // Si mientras tanto has elegido otra, esta ya no vale.
    if (casa !== el.divisa.value) return;
    tasaDemo = { casa, rate };
  } catch (error) {
    console.warn("No se pudo pedir la tasa de la demo", error);
  }
  pintarDemo();
}

// Solo salta cuando cambia: al cambiar el idioma se repinta todo y no toca.
// Los fondos de copia.css en cada tema. Calculo los colores para los dos y el
// CSS elige: así cambiar de tema no tiene que volver a pasar por aquí.
const FONDOS = { oscuro: "#0B0E13", claro: "#F4F1EA" };

function pintarAurora() {
  const titulo = document.querySelector(".cabeza__titulo");
  const code = el.divisa.value;
  const hay = auroraBandera(code, FONDOS.oscuro).length > 0;
  titulo.classList.toggle("is-aurora", hay);
  if (!hay) return;
  for (const [tema, fondo] of Object.entries(FONDOS)) {
    const colores = auroraBandera(code, fondo);
    // Con uno o dos colores repito, que el degradado tiene tres huecos.
    [0, 1, 2].forEach((i) => titulo.style.setProperty(`--aurora-${tema}-${i + 1}`, colores[i % colores.length]));
  }
}

function pintarBandera() {
  pintarAurora();
  const bandera = banderaDivisa(el.divisa.value);
  if (el.bandera.textContent === bandera) return;
  el.bandera.textContent = bandera;
  el.bandera.classList.remove("is-nueva");
  void el.bandera.offsetWidth;
  el.bandera.classList.add("is-nueva");
}

function avisarGuardado() {
  el.guardado.hidden = false;
  el.guardado.classList.remove("is-nueva");
  void el.guardado.offsetWidth;
  el.guardado.classList.add("is-nueva");
}

async function guardarDivisa() {
  const casa = el.divisa.value;
  const cambios = { divisaCasa: casa };
  if (!parTuyo) {
    const par = parDeBienvenida(casa, parPorIdioma(navigator.languages));
    if (par) cambios.lastPair = par;
    else await chrome.storage.local.remove("lastPair");
  }
  await chrome.storage.local.set(cambios);
  pintarAtajos();
  pintarBandera();
  pintarRuta(true);
  cargarDemo();
  avisarGuardado();
}

async function guardarIdioma() {
  idiomaGuardado = el.idioma.value;
  await chrome.storage.local.set({ idioma: idiomaGuardado });
  pintarTextos(true);
  avisarGuardado();
}

async function init() {
  const guardado = await chrome.storage.local.get(["idioma", "divisaCasa", "lastPair", "viajes"]);
  idiomaGuardado = guardado.idioma === "auto" || TEXTOS[guardado.idioma] ? guardado.idioma : "auto";
  parTuyo = Boolean(guardado.lastPair);
  const casa = tuDivisa({
    viajes: guardado.viajes ? todosLosViajes(leerViajes(guardado.viajes)) : [],
    idiomas: navigator.languages,
    par: guardado.lastPair,
    elegida: guardado.divisaCasa,
  });
  el.divisa.add(new Option(casa, casa));
  el.divisa.value = casa;
  // La que ves es la que vale: la dejo guardada aunque no toques nada, que es la
  // que usa la tarjeta de las webs.
  if (!leerDivisaCasa(guardado.divisaCasa)) await chrome.storage.local.set({ divisaCasa: casa });
  teclas = atajosDeBienvenida(await chrome.commands.getAll());
  pintarTextos();
  pintarBandera();
  // Despega cuando la ruta ha terminado de entrar.
  pintarRuta(false);
  setTimeout(() => pintarRuta(true), 850);
  cargarDemo();

  el.divisa.addEventListener("change", guardarDivisa);
  el.idioma.addEventListener("change", guardarIdioma);
  // A chrome:// no se llega con un enlace normal; abriendo la pestaña sí.
  el.teclas.addEventListener("click", () => chrome.tabs.create({ url: "chrome://extensions/shortcuts" }));
}

init();
