// Desde el popup Chrome no enseña la pregunta del micrófono: falla callado.
// Aquí sí la enseña, y lo que se da a la extensión vale también para el popup.

const el = {
  estado: document.getElementById("estado"),
  pedir: document.getElementById("pedir"),
  microfono: document.getElementById("microfono"),
  voz: document.getElementById("voz"),
};

// Con el permiso dado, escucho un rato para que veas que te oye. Poco: el
// micrófono abierto deja el punto rojo en la pestaña.
const PROBAR_MS = 8000;
// Si ya te ha oído, para enseguida: lo que querías saber ya lo sabes.
const OIDO_MS = 1500;

async function ponerIdiomaGuardado() {
  const { idioma } = await chrome.storage.local.get("idioma");
  ponerIdioma(idiomaElegido(idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  document.title = `ConversorDivisas · ${tr("voz.permisoTitulo")}`;
}

async function pedir() {
  el.pedir.hidden = true;
  el.estado.textContent = tr("voz.permisoPidiendo");
  delete el.microfono.dataset.estado;
  try {
    const flujo = await navigator.mediaDevices.getUserMedia({ audio: true });
    el.microfono.dataset.estado = "si";
    probar(flujo);
  } catch (error) {
    console.warn("Sin micrófono", error);
    el.microfono.dataset.estado = "no";
    el.estado.textContent = tr(error?.name === "NotFoundError" ? "voz.permisoSinMicro" : "voz.permisoNo");
    el.pedir.hidden = false;
  }
}

function pintarBarras(barras) {
  barras.forEach((alto, i) => el.voz.children[i]?.style.setProperty("--alto", alto));
}

// Las barras bailan con lo que dices. Al acabar suelto el micrófono, que si no
// se queda el punto rojo en la pestaña.
function probar(flujo) {
  el.estado.textContent = tr("voz.permisoPrueba");
  el.voz.replaceChildren(...Array.from({ length: BARRAS_VOZ }, (_, i) => {
    const barra = document.createElement("span");
    barra.style.setProperty("--i", i);
    return barra;
  }));
  el.voz.hidden = false;
  const audio = new AudioContext();
  const analizador = audio.createAnalyser();
  analizador.fftSize = 512;
  analizador.smoothingTimeConstant = 0.7;
  audio.createMediaStreamSource(flujo).connect(analizador);
  const datos = new Uint8Array(analizador.frequencyBinCount);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let oido = null;
  let vuelta = 0;
  const acabar = () => {
    cancelAnimationFrame(vuelta);
    clearTimeout(tope);
    for (const pista of flujo.getTracks()) pista.stop();
    audio.close();
    pintarBarras(Array(BARRAS_VOZ).fill(0));
    el.voz.classList.add("is-parado");
    el.estado.textContent = tr(oido ? "voz.permisoOido" : "voz.permisoListo");
    removeEventListener("pagehide", acabar);
  };
  const tope = setTimeout(acabar, PROBAR_MS);
  addEventListener("pagehide", acabar);
  const paso = () => {
    analizador.getByteFrequencyData(datos);
    const barras = barrasDeVoz(datos);
    if (!quieto) pintarBarras(barras);
    if (!oido && seOye(barras)) {
      oido = Date.now();
      el.voz.classList.add("is-oido");
      el.estado.textContent = tr("voz.permisoTeOigo");
    }
    if (oido && Date.now() - oido > OIDO_MS) {
      acabar();
      return;
    }
    vuelta = requestAnimationFrame(paso);
  };
  vuelta = requestAnimationFrame(paso);
}

async function init() {
  await ponerIdiomaGuardado();
  el.pedir.addEventListener("click", pedir);
  pedir();
}

init();
