// El pasaporte: un sello por sitio, en páginas de cuatro, como las de visados.
// Las cuentas salen de logica/viajes.js; aquí solo se dibuja.

const el = {
  holo: document.getElementById("holo"),
  cifras: document.getElementById("cifras"),
  mapa: document.getElementById("mapa"),
  mapaMundo: document.getElementById("mapa-mundo"),
  mapaPie: document.getElementById("mapa-pie"),
  libreta: document.getElementById("libreta"),
  llevarse: document.getElementById("llevarse"),
  descargar: document.getElementById("descargar"),
  descargarTexto: document.getElementById("descargar-texto"),
  copiar: document.getElementById("copiar"),
  copiarTexto: document.getElementById("copiar-texto"),
  vacio: document.getElementById("vacio"),
  logros: document.getElementById("logros"),
  logrosCuenta: document.getElementById("logros-cuenta"),
};

const SVG_NS = "http://www.w3.org/2000/svg";
const POR_PAGINA = 4;

async function ponerIdiomaGuardado() {
  const { idioma } = await chrome.storage.local.get("idioma");
  ponerIdioma(idiomaElegido(idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  document.title = `ConversorDivisas · ${tr("pasaporte.titulo")}`;
}

const fechaDe = (iso, opciones) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString(localeActual(), opciones);
};
// En los sellos la fecha va como en la aduana: "04 DIC 25", sin el punto de "dic.".
const fechaSello = (iso) => fechaDe(iso, { day: "2-digit", month: "short", year: "2-digit" }).replace(/\./g, "").toUpperCase();

// El borde de cada forma, dos veces, que los sellos de verdad llevan doble raya.
function bordes(forma) {
  if (forma === "redondo") return '<circle r="54"/><circle r="47"/>';
  if (forma === "ovalo") return '<ellipse rx="56" ry="40"/><ellipse rx="49" ry="34"/>';
  if (forma === "rectangulo") return '<rect x="-56" y="-38" width="112" height="76" rx="5"/><rect x="-50" y="-32" width="100" height="64" rx="2"/>';
  const punto = (r, i) => {
    const a = (Math.PI / 4) * i + Math.PI / 8;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  };
  const poligono = (r) => `<polygon points="${Array.from({ length: 8 }, (_, i) => punto(r, i)).join(" ")}"/>`;
  return poligono(56) + poligono(49);
}

function crearSello(s, i) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = `sello sello--${s.forma}`;
  boton.style.setProperty("--i", i);
  boton.style.setProperty("--giro", `${s.giro}deg`);
  // Un poco descolocado, como estampado a mano: sale del giro, así es siempre igual.
  boton.style.setProperty("--dx", `${(s.giro * 7) % 13}px`);
  boton.style.setProperty("--dy", `${(s.giro * 5) % 11}px`);
  if (s.color) boton.dataset.color = s.color;
  boton.dataset.divisa = s.divisa;
  const dias = s.dias === 1 ? tr("pasaporte.unDia") : tr("pasaporte.nDias", { n: s.dias });
  const largo = { day: "numeric", month: "short", year: "numeric" };
  boton.setAttribute("aria-label", tr(s.veces > 1 ? "pasaporte.selloAriaVeces" : "pasaporte.selloAria", {
    nombre: s.nombre, desde: fechaDe(s.desde, largo), hasta: fechaDe(s.hasta, largo), dias, n: s.veces,
  }));
  boton.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/resumen.html?viaje=${encodeURIComponent(s.viaje)}` }));

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "-60 -60 120 120");
  svg.setAttribute("aria-hidden", "true");
  const nombre = s.nombre.toLocaleUpperCase(localeActual());
  // Los nombres largos se aprietan para caber dentro del borde, sin cortarse.
  const ajuste = nombre.length > 11 ? ` textLength="${s.forma === "rectangulo" ? 92 : 84}" lengthAdjust="spacingAndGlyphs"` : "";
  const dibujo = `${bordes(s.forma)}
      <text class="sello__entrada" y="-20">${tr("pasaporte.entrada").toLocaleUpperCase(localeActual())}</text>
      <text class="sello__pais" y="-5"${ajuste}></text>
      <path class="sello__raya" d="M-34 1h68"/>
      <text class="sello__fecha" y="15"></text>
      <text class="sello__dias" y="29"></text>`;
  // El mismo sello dos veces: el de tinta y, encima, el holograma que sale al pasar.
  svg.innerHTML = `<g class="sello__tinta" filter="url(#tinta)">${dibujo}</g><g class="sello__tinta sello__holo" filter="url(#tinta)">${dibujo}</g>`;
  svg.querySelectorAll(".sello__pais").forEach((t) => { t.textContent = nombre; });
  svg.querySelectorAll(".sello__fecha").forEach((t) => { t.textContent = fechaSello(s.desde); });
  svg.querySelectorAll(".sello__dias").forEach((t) => { t.textContent = `${s.bandera} ${dias.toLocaleUpperCase(localeActual())}`.trim(); });
  boton.append(svg);
  if (s.veces > 1) {
    const veces = document.createElement("span");
    veces.className = "sello__veces";
    veces.textContent = tr("pasaporte.veces", { n: s.veces });
    boton.append(veces);
  }
  return boton;
}

function pintarCifras({ sellos, dias }) {
  const cifra = (n, que, i) => {
    const li = document.createElement("li");
    li.className = "cifra";
    li.style.setProperty("--i", i);
    const num = document.createElement("span");
    num.className = "cifra__n";
    num.textContent = n;
    const texto = document.createElement("span");
    texto.className = "cifra__que";
    texto.textContent = que;
    li.append(num, texto);
    return li;
  };
  el.cifras.replaceChildren(
    cifra(sellos.length, tr(sellos.length === 1 ? "pasaporte.sello" : "pasaporte.sellos"), 0),
    cifra(dias, tr(dias === 1 ? "pasaporte.dia" : "pasaporte.dias"), 1),
    cifra(sellos[0].desde.slice(0, 4), tr("pasaporte.desde"), 2),
  );
}

// Todos los puntos de un sitio en un solo trazo: rayas de largo cero con la
// punta redonda. Así el mundo entero son cuatro nodos y no dos mil círculos.
function trazoDePuntos(puntos, clase) {
  const trazo = document.createElementNS(SVG_NS, "path");
  trazo.setAttribute("class", clase);
  trazo.setAttribute("d", puntos.map(([x, y]) => `M${x + 0.5} ${y + 0.5}h0`).join(""));
  return trazo;
}

// El mundo a oscuras y, encendidos, los sitios con sello, en el orden en que los
// pisaste. Pulsar uno te baja a su sello, que es donde están las fechas.
function pintarMapa(sellos) {
  const { tierra, sitios } = mapaPasaporte(sellos);
  const pieNormal = tr(sitios.length === 1 ? "pasaporte.mapaUno" : "pasaporte.mapaPie", { n: sitios.length });
  el.mapaMundo.setAttribute("viewBox", `0 0 ${MAPA_ANCHO} ${MAPA_FILAS.length}`);
  el.mapaMundo.setAttribute("aria-label", tr("pasaporte.mapaAria", { sitios: sitios.map((s) => s.sello.nombre).join(", ") }));
  el.mapaMundo.replaceChildren(trazoDePuntos(tierra, "mapa__tierra"), ...sitios.map(({ sello, puntos, ciudad }, i) => {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "mapa__sitio");
    g.style.setProperty("--i", i);
    if (sello.color) g.dataset.color = sello.color;
    g.dataset.divisa = sello.divisa;
    // El de debajo no se ve: es más gordo, para acertar con el ratón en los pequeños.
    g.append(trazoDePuntos(puntos, "mapa__zona"), trazoDePuntos(puntos, "mapa__puntos"));
    if (ciudad) {
      const onda = document.createElementNS(SVG_NS, "circle");
      onda.setAttribute("class", "mapa__onda");
      onda.setAttribute("cx", ciudad[0] + 0.5);
      onda.setAttribute("cy", ciudad[1] + 0.5);
      onda.setAttribute("r", 5);
      g.append(onda);
    }
    const dias = sello.dias === 1 ? tr("pasaporte.unDia") : tr("pasaporte.nDias", { n: sello.dias });
    g.addEventListener("pointerenter", () => {
      el.mapaPie.textContent = `${sello.bandera} ${sello.nombre} · ${dias} · ${fechaDe(sello.desde, { month: "short", year: "numeric" })}`.trim();
    });
    g.addEventListener("pointerleave", () => { el.mapaPie.textContent = pieNormal; });
    g.addEventListener("click", () => marcarNuevo(sello.divisa, "is-brillo"));
    return g;
  }));
  el.mapaPie.textContent = pieNormal;
  el.mapa.hidden = !sitios.length;
}

function pintarLibreta(sellos) {
  const paginas = [];
  for (let i = 0; i < sellos.length; i += POR_PAGINA) paginas.push(sellos.slice(i, i + POR_PAGINA));
  el.libreta.append(...paginas.map((suyos, p) => {
    const hoja = document.createElement("div");
    hoja.className = "hoja";
    hoja.style.setProperty("--p", p);
    const cabeza = document.createElement("p");
    cabeza.className = "hoja__cabeza";
    cabeza.setAttribute("aria-hidden", "true");
    cabeza.textContent = tr("pasaporte.visados");
    const rejilla = document.createElement("div");
    rejilla.className = "hoja__sellos";
    rejilla.append(...suyos.map((s, i) => crearSello(s, p * POR_PAGINA + i)));
    const numero = document.createElement("p");
    numero.className = "hoja__numero";
    numero.textContent = tr("pasaporte.pagina", { n: p + 1 });
    hoja.append(cabeza, rejilla, numero);
    return hoja;
  }));
}

// Las medallas: las ganadas en color, las que faltan en gris con lo que llevas.
// Las nuevas desde la última visita caen con un golpe y un brillo.
function crearLogro(l, i, nuevo) {
  const li = document.createElement("li");
  li.className = "logro";
  li.classList.toggle("is-conseguido", l.conseguido);
  li.classList.toggle("is-nuevo", nuevo);
  li.style.setProperty("--i", i);
  li.style.setProperty("--parte", l.n / l.de);
  const nombre = tr(`logro.${l.id}.nombre`);
  const como = tr(`logro.${l.id}.como`);
  const estado = l.conseguido ? tr("logros.conseguido") : tr("logros.progreso", { n: l.n, de: l.de });
  li.setAttribute("aria-label", tr("logros.aria", { nombre, como, estado }));
  const medalla = document.createElement("span");
  medalla.className = "logro__medalla";
  medalla.setAttribute("aria-hidden", "true");
  medalla.textContent = l.emoji;
  const texto = document.createElement("span");
  texto.className = "logro__texto";
  texto.setAttribute("aria-hidden", "true");
  const titulo = document.createElement("span");
  titulo.className = "logro__nombre";
  titulo.textContent = nombre;
  const pie = document.createElement("span");
  pie.className = "logro__como";
  pie.textContent = como;
  texto.append(titulo, pie);
  li.append(medalla, texto);
  // Las que faltan y no son de una sola vez, con su barra y lo que llevas.
  if (!l.conseguido && l.de > 1) {
    const barra = document.createElement("span");
    barra.className = "logro__barra";
    barra.setAttribute("aria-hidden", "true");
    barra.dataset.n = estado;
    li.append(barra);
  }
  if (nuevo) {
    const cinta = document.createElement("span");
    cinta.className = "logro__nuevo";
    cinta.setAttribute("aria-hidden", "true");
    cinta.textContent = tr("logros.nuevo");
    li.append(cinta);
  }
  return li;
}

async function pintarLogros(lista) {
  const logros = logrosViajero(lista);
  const { logrosVistos } = await chrome.storage.local.get("logrosVistos");
  const nuevos = new Set(logrosNuevos(logros, logrosVistos));
  const hechos = logros.filter((l) => l.conseguido);
  el.logrosCuenta.textContent = tr("logros.cuenta", { n: hechos.length, de: logros.length });
  // Las ganadas primero, y entre ellas las nuevas delante.
  const orden = [...logros].sort((a, b) => (b.conseguido - a.conseguido) || (nuevos.has(b.id) - nuevos.has(a.id)));
  el.logros.replaceChildren(...orden.map((l, i) => crearLogro(l, i, nuevos.has(l.id))));
  await chrome.storage.local.set({ logrosVistos: hechos.map((l) => l.id) });
}

// La imagen para enseñarlo: 1080 × 1350 como la postal del viaje, con el mapa
// arriba y los sellos sobre una hoja del pasaporte.
const IMAGEN = { ancho: 1080, alto: 1350, margen: 96 };
const HOJA = { x: 66, y: 680, ancho: 948, alto: 574 };
const LETRA = 'system-ui, -apple-system, "Segoe UI", Inter, sans-serif';
// Los del mapa en oscuro, que la imagen va siempre así aunque tu tema sea claro.
const COLORES_MAPA = { oro: "#E8B75C", azul: "#5AA9E6", coral: "#F0836B", jade: "#45BDB1", lila: "#A48BF0", rosa: "#E87BAE" };

// El mismo sello de la página, con los estilos escritos dentro: suelto, un SVG
// no ve la hoja de estilos.
async function selloComoImagen(divisa, lado) {
  const original = el.libreta.querySelector(`.sello[data-divisa="${CSS.escape(divisa)}"] svg`);
  const copia = original.cloneNode(true);
  const suyos = original.querySelectorAll("*");
  copia.querySelectorAll("*").forEach((nodo, i) => {
    const estilo = getComputedStyle(suyos[i]);
    const esTexto = nodo.tagName === "text";
    const props = ["fill", "stroke", "stroke-width", "stroke-dasharray", ...(esTexto ? ["font-family", "font-size", "font-weight", "letter-spacing", "text-anchor"] : [])];
    nodo.setAttribute("style", props.map((p) => `${p}:${estilo.getPropertyValue(p)}`).join(";"));
  });
  // El holograma es para el ratón; en la imagen, solo la tinta.
  copia.querySelector(".sello__holo")?.remove();
  copia.prepend(document.getElementById("tinta").cloneNode(true));
  copia.setAttribute("xmlns", SVG_NS);
  copia.setAttribute("width", lado);
  copia.setAttribute("height", lado);
  const imagen = new Image();
  imagen.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copia))}`;
  await imagen.decode();
  return imagen;
}

function dibujarFondo(ctx) {
  const { ancho, alto } = IMAGEN;
  ctx.fillStyle = "#0B0E13";
  ctx.fillRect(0, 0, ancho, alto);
  for (const [x, y, r, color] of [[160, 100, 760, "#E8B75C3A"], [1000, 520, 640, "#5AA9E626"], [260, 1350, 620, "#F0836B1E"]]) {
    const mancha = ctx.createRadialGradient(x, y, 0, x, y, r);
    mancha.addColorStop(0, color);
    mancha.addColorStop(1, `${color.slice(0, 7)}00`);
    ctx.fillStyle = mancha;
    ctx.fillRect(0, 0, ancho, alto);
  }
}

function dibujarMapa(ctx, sellos, y) {
  const { tierra, sitios } = mapaPasaporte(sellos);
  const paso = (IMAGEN.ancho - 80) / MAPA_ANCHO;
  const punto = ([cx, cy], r) => {
    ctx.beginPath();
    ctx.arc(40 + (cx + 0.5) * paso, y + (cy + 0.5) * paso, r, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.fillStyle = "#8B949E66";
  for (const p of tierra) punto(p, paso * 0.3);
  ctx.save();
  for (const { sello, puntos } of sitios) {
    ctx.fillStyle = COLORES_MAPA[sello.color] ?? COLORES_MAPA.oro;
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 12;
    for (const p of puntos) punto(p, paso * 0.42);
  }
  ctx.restore();
}

function dibujarHoja(ctx) {
  const { x, y, ancho, alto } = HOJA;
  ctx.save();
  ctx.shadowColor = "#00000099";
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = "#F1EAD8";
  ctx.beginPath();
  ctx.roundRect(x, y, ancho, alto, [10, 30, 30, 10]);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.clip();
  // El guilloche de las hojas de la página.
  ctx.strokeStyle = "rgba(120, 96, 50, 0.11)";
  ctx.lineWidth = 1.6;
  for (const [cx, cy, paso] of [[x + ancho * 0.3, y + alto * 0.4, 20], [x + ancho * 0.75, y + alto * 0.7, 28]]) {
    for (let r = paso; r < ancho; r += paso) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const lomo = ctx.createLinearGradient(x, 0, x + 44, 0);
  lomo.addColorStop(0, "rgba(0, 0, 0, 0.14)");
  lomo.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = lomo;
  ctx.fillRect(x, y, 44, alto);
  ctx.strokeStyle = "rgba(110, 98, 80, 0.4)";
  ctx.lineWidth = 3;
  ctx.setLineDash([11, 9]);
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 26);
  ctx.lineTo(x + 22, y + alto - 26);
  ctx.stroke();
  ctx.restore();
}

async function dibujarPasaporte({ sellos, dias }) {
  const lienzo = document.createElement("canvas");
  lienzo.width = IMAGEN.ancho;
  lienzo.height = IMAGEN.alto;
  const ctx = lienzo.getContext("2d");
  const { margen } = IMAGEN;
  dibujarFondo(ctx);
  ctx.fillStyle = "#8B949E";
  ctx.font = `600 24px ${LETRA}`;
  ctx.letterSpacing = "4px";
  ctx.fillText("CONVERSORDIVISAS", margen, 106);
  ctx.letterSpacing = "0px";
  ctx.fillStyle = "#E6EDF3";
  ctx.font = `700 76px ${LETRA}`;
  ctx.fillText(tr("pasaporte.mio"), margen, 190);
  ctx.fillStyle = "#E8B75C";
  ctx.font = `600 32px ${LETRA}`;
  ctx.fillText([
    `${sellos.length} ${tr(sellos.length === 1 ? "pasaporte.sello" : "pasaporte.sellos")}`,
    `${dias} ${tr(dias === 1 ? "pasaporte.dia" : "pasaporte.dias")}`,
    `${tr("pasaporte.desde")} ${sellos[0].desde.slice(0, 4)}`,
  ].join("  ·  "), margen, 246);
  dibujarMapa(ctx, sellos, 274);
  dibujarHoja(ctx);

  const visibles = sellos.slice(-SELLOS_IMAGEN);
  // El hueco de la izquierda es el del lomo.
  const caja = { x: HOJA.x + 50, y: HOJA.y + 24, ancho: HOJA.ancho - 74, alto: HOJA.alto - 48 };
  const { lado, sitios } = rejillaSellos(visibles.length, caja.ancho, caja.alto);
  const tam = Math.min(lado, 400);
  const imagenes = await Promise.all(visibles.map((s) => selloComoImagen(s.divisa, tam)));
  visibles.forEach((s, i) => {
    ctx.save();
    ctx.translate(caja.x + sitios[i].x, caja.y + sitios[i].y);
    ctx.rotate((s.giro * Math.PI) / 180);
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.9;
    ctx.drawImage(imagenes[i], -tam / 2, -tam / 2, tam, tam);
    ctx.restore();
  });
  if (sellos.length > visibles.length) {
    ctx.fillStyle = "#8B949E";
    ctx.font = `500 26px ${LETRA}`;
    ctx.fillText(tr("pasaporte.yMas", { n: sellos.length - visibles.length }), margen, 1306);
  }
  return lienzo;
}

// Para descargar, JPG; para copiar, PNG, que es lo único que coge el portapapeles.
const aImagen = (lienzo, tipo) => new Promise((resolver, fallar) => {
  lienzo.toBlob((b) => (b ? resolver(b) : fallar(new Error("sin imagen"))), tipo, 0.92);
});

function avisar(boton, nodoTexto, clave, vuelta) {
  nodoTexto.textContent = tr(clave);
  boton.classList.remove("is-hecho");
  void boton.offsetWidth;
  if (clave !== "resumen.noCopia" && clave !== "pasaporte.noImagen") boton.classList.add("is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => {
    boton.classList.remove("is-hecho");
    nodoTexto.textContent = tr(vuelta);
  }, 1800);
}

// La imagen se asoma encima del botón para que veas cómo ha quedado y luego cae dentro.
async function asomarImagen(lienzo, boton) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = boton.getBoundingClientRect();
  lienzo.className = "asoma";
  lienzo.setAttribute("aria-hidden", "true");
  // Si arriba no cabe, se asoma por donde haya sitio.
  lienzo.style.left = `${Math.max(12, Math.min(r.left + r.width / 2 - 110, innerWidth - 232))}px`;
  lienzo.style.top = `${Math.max(12, r.top - 275 - 14)}px`;
  document.body.append(lienzo);
  const cae = r.top + r.height / 2 - (lienzo.getBoundingClientRect().top + 137);
  const vuelo = lienzo.animate([
    { transform: "translateY(60px) scale(0.5) rotate(-8deg)", opacity: 0, easing: "cubic-bezier(0.2, 1.3, 0.4, 1)" },
    { transform: "rotate(-3deg)", opacity: 1, offset: 0.28 },
    { transform: "rotate(-2deg)", opacity: 1, offset: 0.72, easing: "cubic-bezier(0.55, 0, 0.45, 1)" },
    { transform: `translateY(${cae}px) scale(0.06) rotate(8deg)`, opacity: 0.3 },
  ], { duration: 1700 });
  try {
    await vuelo.finished;
  } finally {
    lienzo.remove();
  }
}

async function onDescargar(resumen) {
  if (el.descargar.disabled) return;
  el.descargar.disabled = true;
  try {
    const lienzo = await dibujarPasaporte(resumen);
    const url = URL.createObjectURL(await aImagen(lienzo, "image/jpeg"));
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `${tr("pasaporte.archivo")}.jpg`;
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    await asomarImagen(lienzo, el.descargar);
    avisar(el.descargar, el.descargarTexto, "resumen.descargada", "resumen.descargar");
  } catch (error) {
    console.warn("No se pudo hacer la imagen", error);
    avisar(el.descargar, el.descargarTexto, "pasaporte.noImagen", "resumen.descargar");
  } finally {
    el.descargar.disabled = false;
  }
}

async function onCopiar(resumen) {
  try {
    // La promesa va dentro: si espero antes, Chrome ya no lo cuenta como tu clic.
    const png = dibujarPasaporte(resumen).then((lienzo) => aImagen(lienzo, "image/png"));
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    avisar(el.copiar, el.copiarTexto, "resumen.copiada", "resumen.copiar");
  } catch (error) {
    console.warn("No se pudo copiar la imagen", error);
    avisar(el.copiar, el.copiarTexto, "resumen.noCopia", "resumen.copiar");
  }
}

async function init() {
  await ponerIdiomaGuardado();
  const { viajes, gastosViaje, presupuestoViaje } = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje"]);
  const lista = todosLosViajes(leerViajes(viajes, gastosViaje, presupuestoViaje));
  const resumen = resumenPasaporte(lista);
  pintarLogros(lista).catch((error) => console.warn("No se pudieron pintar los logros", error));
  if (!resumen.sellos.length) {
    el.vacio.hidden = false;
    el.libreta.hidden = true;
    el.cifras.hidden = true;
    return;
  }
  pintarCifras(resumen);
  pintarMapa(resumen.sellos);
  pintarLibreta(resumen.sellos);
  el.llevarse.hidden = false;
  el.descargar.addEventListener("click", () => onDescargar(resumen));
  el.copiar.addEventListener("click", () => onCopiar(resumen));
  marcarNuevo(new URLSearchParams(location.search).get("sello"));
}

// Si vienes del popup por un sello recién ganado, la página se va a ese y le
// da un brillo cuando cae, para que no tengas que buscarlo.
// El holograma se desliza con el ratón, como al ladear un pasaporte de verdad.
// Hay uno solo para todos: a la vez solo puedes estar encima de un sello.
function moverHolograma(event) {
  if (event.pointerType !== "mouse") return;
  const sello = event.target.closest?.(".sello");
  if (!sello) return;
  const caja = sello.getBoundingClientRect();
  const corrido = (tonoHolograma(event.clientX - caja.left, caja.width) / HOLO_VUELTA) * 80 - 40;
  const alto = (tonoHolograma(event.clientY - caja.top, caja.height) / HOLO_VUELTA) * 40 - 20;
  el.holo.setAttribute("gradientTransform", `translate(${Math.round(corrido + alto)} ${Math.round(corrido - alto)})`);
}

function marcarNuevo(divisa, clase = "is-nuevo") {
  const sello = divisa && el.libreta.querySelector(`.sello[data-divisa="${CSS.escape(divisa)}"]`);
  if (!sello) return;
  // Desde el mapa ya está en la hoja: brilla sin volver a caer, las veces que pulses.
  sello.classList.remove("is-nuevo", "is-brillo");
  void sello.offsetWidth;
  sello.classList.add(clase);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  sello.scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
}

// La tapa sale al abrir la página, no cada vez que la recargas. Con el
// movimiento reducido ni aparece (va en el CSS).
function abrirTapa() {
  const tapa = document.getElementById("tapa");
  const quitar = () => {
    tapa.remove();
    removeEventListener("keydown", quitar);
  };
  if (sessionStorage.getItem("tapaVista") || getComputedStyle(tapa).display === "none") return quitar();
  sessionStorage.setItem("tapaVista", "1");
  tapa.addEventListener("click", quitar);
  addEventListener("keydown", quitar);
  tapa.addEventListener("animationend", (event) => event.target === tapa && quitar());
}

abrirTapa();
document.addEventListener("pointermove", moverHolograma);
init();
