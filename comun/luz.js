// La luz que sigue al ratón por las tarjetas. Solo le digo al CSS dónde está
// el cursor dentro de cada una; el reflejo lo pinta .tarjeta::after.

// La sombra se va al lado contrario de la luz, como si el ratón fuera una
// lámpara. Con 8 px se nota sin que la tarjeta parezca que se despega.
const SOMBRA_MAX = 8;

function sombraDeLuz(x, y, ancho, alto, maximo = SOMBRA_MAX) {
  if (![x, y, ancho, alto].every(Number.isFinite) || ancho <= 0 || alto <= 0) return null;
  const px = Math.min(1, Math.max(0, x / ancho));
  const py = Math.min(1, Math.max(0, y / alto));
  return { x: Math.round((0.5 - px) * 2 * maximo) || 0, y: Math.round((0.5 - py) * 2 * maximo) || 0 };
}

// El hilo holográfico del resultado cambia de color según dónde esté el ratón,
// como el de un billete al ladearlo. De punta a punta, casi una vuelta entera
// de colores: la vuelta completa acabaría en el mismo y no se notaría.
const HOLO_VUELTA = 300;

function tonoHolograma(x, ancho) {
  if (!Number.isFinite(x) || !Number.isFinite(ancho) || ancho <= 0) return 0;
  return Math.round(Math.min(1, Math.max(0, x / ancho)) * HOLO_VUELTA);
}

// Al cambiar de idioma los textos se revuelven y se van colocando de izquierda
// a derecha, como un mensaje que se descifra. La primera letra llega al 30 % y
// la última al final: si llegaran todas a la vez parecería un parpadeo.
const SIGNOS_DESCIFRAR = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$€£¥";

function descifrado(texto, t, azar = Math.random) {
  if (t >= 1) return texto;
  const letras = [...texto];
  return letras.map((c, i) => {
    if (/\s/.test(c) || t >= 0.3 + 0.7 * (i / letras.length)) return c;
    const signo = SIGNOS_DESCIFRAR[Math.floor(azar() * SIGNOS_DESCIFRAR.length)];
    // Una frase en minúscula revuelta en mayúsculas parecía que gritaba.
    return c === c.toLowerCase() && c !== c.toUpperCase() ? signo.toLowerCase() : signo;
  }).join("");
}

// Las barras que bailan con tu voz al dar el permiso del micrófono. La voz cae
// en los graves y medios: con 512 puntos a 48 kHz, los 32 primeros llegan a
// unos 3.000 Hz, y lo de arriba casi siempre es ruido.
const BARRAS_VOZ = 12;
const VOZ_HASTA = 32;
// Por debajo, el ruido del cuarto; por encima ya es alguien hablando.
const SE_OYE = 0.35;

function barrasDeVoz(datos, n = BARRAS_VOZ) {
  const hasta = Math.min(datos?.length ?? 0, VOZ_HASTA);
  if (!hasta || n < 1) return Array(Math.max(n, 0)).fill(0);
  return Array.from({ length: n }, (_, i) => {
    const desde = Math.floor((i * hasta) / n);
    const fin = Math.max(desde + 1, Math.floor(((i + 1) * hasta) / n));
    let suma = 0;
    for (let k = desde; k < fin; k += 1) suma += datos[k];
    // Con la raíz las flojas se ven: hablando bajito las barras apenas subían.
    return Math.round(Math.sqrt(Math.min(1, suma / (fin - desde) / 255)) * 100) / 100;
  });
}

const seOye = (barras) => Math.max(0, ...barras) >= SE_OYE;

const DESCIFRAR_MS = 520;
const descifrando = new WeakMap();

// Lo que lee un lector de pantalla a medias sería basura: en las zonas que se
// anuncian solas lo pongo de golpe.
function escribirDescifrando(nodo, texto) {
  cancelAnimationFrame(descifrando.get(nodo));
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches || nodo.closest("[aria-live]");
  if (quieto || nodo.textContent === texto) {
    nodo.textContent = texto;
    return;
  }
  const inicio = performance.now();
  let ultimo = 0;
  const paso = (ahora) => {
    const t = Math.min((ahora - inicio) / DESCIFRAR_MS, 1);
    // Cambiar las letras en cada fotograma marea; cada 45 ms se lee mejor.
    if (t === 1 || ahora - ultimo > 45) {
      nodo.textContent = descifrado(texto, t);
      ultimo = ahora;
    }
    if (t < 1) descifrando.set(nodo, requestAnimationFrame(paso));
  };
  descifrando.set(nodo, requestAnimationFrame(paso));
}

if (typeof document !== "undefined") {
  // Con el dedo no hay nada que seguir: se quedaría encendida donde tocaste.
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const tarjeta = event.target.closest?.(".tarjeta");
    if (!tarjeta) return;
    const caja = tarjeta.getBoundingClientRect();
    const x = event.clientX - caja.left;
    const y = event.clientY - caja.top;
    tarjeta.style.setProperty("--luz-x", `${Math.round(x)}px`);
    tarjeta.style.setProperty("--luz-y", `${Math.round(y)}px`);
    const sombra = sombraDeLuz(x, y, caja.width, caja.height);
    if (!sombra) return;
    tarjeta.style.setProperty("--luz-sombra-x", `${sombra.x}px`);
    tarjeta.style.setProperty("--luz-sombra-y", `${sombra.y}px`);
  });
}

if (typeof module !== "undefined") {
  module.exports = { SOMBRA_MAX, sombraDeLuz, HOLO_VUELTA, tonoHolograma, SIGNOS_DESCIFRAR, descifrado, BARRAS_VOZ, VOZ_HASTA, SE_OYE, barrasDeVoz, seOye };
}
