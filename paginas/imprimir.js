// La chuleta en papel. Todo llega por la URL desde el popup, que se cierra en
// cuanto Chrome abre el diálogo de imprimir.

const el = {
  cartera: document.getElementById("cartera"),
  error: document.getElementById("error"),
  imprimir: document.getElementById("imprimir"),
  hoja: document.getElementById("hoja"),
  movil: document.getElementById("movil"),
  fondo: document.getElementById("fondo"),
  hora: document.getElementById("movil-hora"),
  descargar: document.getElementById("descargar"),
  descargarTexto: document.getElementById("descargar-texto"),
  copiar: document.getElementById("copiar"),
  copiarTexto: document.getElementById("copiar-texto"),
};

async function ponerIdiomaGuardado() {
  const { idioma } = await chrome.storage.local.get("idioma");
  ponerIdioma(idiomaElegido(idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  document.title = `ConversorDivisas · ${tr(document.getElementById("titulo").dataset.t)}`;
}

// En SVG dentro de la cara y no de fondo: Chrome no imprime los fondos si no
// marcas "Gráficos de fondo".
const SVG = "http://www.w3.org/2000/svg";

function crearGuilloche(code) {
  const g = guillocheDe(code);
  if (!g) return null;
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", "cara__guilloche");
  svg.setAttribute("viewBox", `0 0 ${GUILLOCHE.ancho} ${GUILLOCHE.alto}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  [...g.roseta, ...g.ondas].forEach((d, i) => {
    const trazo = document.createElementNS(SVG, "path");
    trazo.setAttribute("d", d);
    trazo.setAttribute("pathLength", "1");
    trazo.style.setProperty("--i", i);
    svg.append(trazo);
  });
  return svg;
}

function crearCara(filas, de, a, nota) {
  const cara = document.createElement("article");
  cara.className = "cara";
  const cabeza = document.createElement("header");
  cabeza.className = "cara__cabeza";
  const par = document.createElement("span");
  par.className = "cara__par";
  par.innerHTML = `<b>${banderaDivisa(de)} ${de}</b><i aria-hidden="true">→</i><b>${banderaDivisa(a)} ${a}</b>`;
  cabeza.append(par);
  const lista = document.createElement("ol");
  lista.className = "cara__filas";
  for (const { izq: cantidad, der: valor } of filasEscritas(filas)) {
    const fila = document.createElement("li");
    const izq = document.createElement("span");
    izq.textContent = cantidad;
    const der = document.createElement("span");
    der.textContent = valor;
    fila.append(izq, der);
    lista.append(fila);
  }
  const pie = document.createElement("footer");
  pie.className = "cara__pie";
  pie.textContent = nota;
  cara.append(...[crearGuilloche(de)].filter(Boolean), cabeza, lista, pie);
  return cara;
}

function pintar(datos) {
  const { ida, vuelta } = chuletaParaImprimir(datos);
  const fecha = datos.fecha ? tr(parDeMercado(datos.from, datos.to) ? "mercado.fecha" : "imprimir.fecha", { fecha: fechaCorta(datos.fecha) }) : "";
  const conComision = datos.comision > 0
    ? tr("imprimir.comision", { pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(datos.comision) }) })
    : tr("imprimir.sinComision");
  el.cartera.replaceChildren(
    crearCara(ida, datos.from, datos.to, [conComision, fecha].filter(Boolean).join(" · ")),
    crearCara(vuelta, datos.to, datos.from, [tr("imprimir.teDan"), fecha].filter(Boolean).join(" · ")),
  );
}

// El fondo va siempre en oscuro, sea cual sea el tema: encima va la hora en
// blanco, y de noche en la mesilla un fondo claro deslumbra.
const LETRA = 'system-ui, -apple-system, "Segoe UI", Inter, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, monospace';
const NOCHE = "#0B0E13";
const DORADO = "#E8B75C";
const TINTA = "#F3EEE4";
const APAGADO = "rgba(243, 238, 228, 0.58)";
const RAYA = "rgba(243, 238, 228, 0.09)";

function mancha(ctx, x, y, r, color, ancho, alto) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, ancho, alto);
}

function cristal(ctx, x, y, ancho, alto) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, ancho, alto, 56);
  ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();
  // La línea de luz de arriba, que se apaga hacia los lados.
  const luz = ctx.createLinearGradient(x, 0, x + ancho, 0);
  luz.addColorStop(0, "rgba(255, 255, 255, 0)");
  luz.addColorStop(0.5, "rgba(255, 255, 255, 0.45)");
  luz.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.strokeStyle = luz;
  ctx.beginPath();
  ctx.moveTo(x + 56, y + 1);
  ctx.lineTo(x + ancho - 56, y + 1);
  ctx.stroke();
  ctx.restore();
}

function dibujarFondo(f) {
  const { ancho: W, alto: H, arriba } = FONDO_MOVIL;
  const lienzo = el.fondo;
  lienzo.width = W;
  lienzo.height = H;
  const ctx = lienzo.getContext("2d");

  const cielo = ctx.createLinearGradient(0, 0, 0, H);
  cielo.addColorStop(0, "#10141D");
  cielo.addColorStop(0.55, NOCHE);
  cielo.addColorStop(1, "#07090D");
  ctx.fillStyle = cielo;
  ctx.fillRect(0, 0, W, H);
  mancha(ctx, W * 0.12, H * 0.5, 760, "rgba(232, 183, 92, 0.2)", W, H);
  mancha(ctx, W * 0.95, H * 0.78, 860, "rgba(76, 123, 217, 0.2)", W, H);
  mancha(ctx, W * 0.7, H * 0.12, 620, "rgba(232, 183, 92, 0.07)", W, H);
  // El grano en una tesela que se repite: píxel a píxel sobre los tres millones
  // de la imagen, la página se quedaba colgada más de un segundo.
  const tesela = document.createElement("canvas");
  tesela.width = tesela.height = 192;
  const tctx = tesela.getContext("2d");
  const ruido = tctx.createImageData(192, 192);
  for (let i = 0; i < ruido.data.length; i += 4) {
    const v = Math.random() * 255;
    ruido.data[i] = ruido.data[i + 1] = ruido.data[i + 2] = v;
    ruido.data[i + 3] = 255;
  }
  tctx.putImageData(ruido, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.globalCompositeOperation = "overlay";
  ctx.fillStyle = ctx.createPattern(tesela, "repeat");
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const x = 100;
  const ancho = W - 2 * x;
  const dentro = 64;
  let y = Math.round(H * arriba);

  // La tabla de allí, en grande.
  const FILA = 112;
  const altoTabla = 150 + f.ida.length * FILA + 110;
  cristal(ctx, x, y, ancho, altoTabla);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = TINTA;
  ctx.font = `600 56px ${LETRA}`;
  ctx.textAlign = "left";
  ctx.fillText(`${banderaDivisa(f.from)} ${f.from}  →  ${banderaDivisa(f.to)} ${f.to}`, x + dentro, y + 104);
  ctx.fillStyle = APAGADO;
  ctx.font = `500 34px ${LETRA}`;
  ctx.textAlign = "right";
  ctx.fillText(tr("fondo.alli"), x + ancho - dentro, y + 100);
  let fy = y + 150;
  for (const [i, fila] of f.ida.entries()) {
    if (i > 0) {
      ctx.fillStyle = RAYA;
      ctx.fillRect(x + dentro, fy, ancho - 2 * dentro, 2);
    }
    ctx.font = `500 64px ${MONO}`;
    ctx.textAlign = "left";
    ctx.fillStyle = TINTA;
    ctx.fillText(fila.izq, x + dentro, fy + 80);
    ctx.textAlign = "right";
    ctx.fillStyle = DORADO;
    ctx.font = `700 64px ${MONO}`;
    ctx.fillText(fila.der, x + ancho - dentro, fy + 80);
    fy += FILA;
  }
  if (f.truco) {
    ctx.textAlign = "left";
    ctx.fillStyle = APAGADO;
    ctx.font = `500 40px ${LETRA}`;
    ctx.fillText(`🧠 ${f.truco}`, x + dentro, fy + 68);
  }
  y += altoTabla + 48;

  // Lo que te dan por los billetes de casa, en tres columnas.
  const altoVuelta = 270;
  cristal(ctx, x, y, ancho, altoVuelta);
  ctx.textAlign = "left";
  ctx.fillStyle = APAGADO;
  ctx.font = `500 34px ${LETRA}`;
  ctx.fillText(tr("imprimir.teDan"), x + dentro, y + 74);
  const columna = (ancho - 2 * dentro) / f.vuelta.length;
  for (const [i, fila] of f.vuelta.entries()) {
    const cx = x + dentro + i * columna;
    ctx.fillStyle = APAGADO;
    ctx.font = `500 36px ${MONO}`;
    ctx.fillText(`${fila.izq} ${f.to}`, cx, y + 150);
    ctx.fillStyle = TINTA;
    ctx.font = `700 50px ${MONO}`;
    ctx.fillText(fila.der, cx, y + 218);
  }
  y += altoVuelta + 72;

  ctx.textAlign = "center";
  ctx.fillStyle = APAGADO;
  ctx.font = `400 32px ${LETRA}`;
  ctx.fillText(f.nota, W / 2, y);
}

// La hora encima de la vista, solo para que se vea dónde caerá la del móvil.
function ponerHora() {
  el.hora.textContent = new Date().toLocaleTimeString(idiomaActual(), { hour: "2-digit", minute: "2-digit" });
}

const aImagen = (lienzo) => new Promise((resolver, fallar) => {
  lienzo.toBlob((b) => (b ? resolver(b) : fallar(new Error("sin imagen"))), "image/png");
});

function avisar(boton, nodoTexto, clave, vuelta) {
  nodoTexto.textContent = tr(clave);
  boton.classList.remove("is-hecho");
  void boton.offsetWidth;
  boton.classList.add("is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => {
    boton.classList.remove("is-hecho");
    nodoTexto.textContent = tr(vuelta);
  }, 1800);
}

async function onDescargar(fondo) {
  const url = URL.createObjectURL(await aImagen(el.fondo));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = fondo.archivo;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  avisar(el.descargar, el.descargarTexto, "fondo.descargada", "fondo.descargar");
}

async function onCopiar() {
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": aImagen(el.fondo) })]);
    avisar(el.copiar, el.copiarTexto, "fondo.copiada", "fondo.copiar");
  } catch (error) {
    console.warn("No se pudo copiar el fondo", error);
    avisar(el.copiar, el.copiarTexto, "fondo.noCopia", "fondo.copiar");
  }
}

function prepararFondo(datos) {
  el.hoja.hidden = true;
  el.movil.hidden = false;
  document.body.classList.add("es-fondo");
  const fondo = fondoChuleta(datos);
  el.fondo.setAttribute("aria-label", tr("fondo.alt", { from: datos.from, to: datos.to }));
  dibujarFondo(fondo);
  ponerHora();
  setInterval(ponerHora, 30000);
  el.descargar.addEventListener("click", () => onDescargar(fondo));
  el.copiar.addEventListener("click", onCopiar);
}

async function init() {
  const datos = leerImpresion(location.search);
  // Los textos cambian antes de traducirlos, que si no se ve un momento el de imprimir.
  if (datos?.fondo) {
    for (const [id, clave] of [["titulo", "fondo.titulo"], ["intro", "fondo.intro"], ["pie-texto", "fondo.pie"]]) {
      document.getElementById(id).dataset.t = clave;
    }
  }
  await ponerIdiomaGuardado();
  el.imprimir.addEventListener("click", () => window.print());
  if (!datos) {
    el.error.textContent = tr("imprimir.error");
    el.error.hidden = false;
    el.imprimir.disabled = true;
    return;
  }
  if (datos.fondo) {
    prepararFondo(datos);
    return;
  }
  pintar(datos);
  // Que se vea la tarjeta antes de que el diálogo la tape.
  setTimeout(() => window.print(), 700);
}

init();
