// El pasaporte: un sello por sitio, en páginas de cuatro, como las de visados.
// Las cuentas salen de logica/viajes.js; aquí solo se dibuja.

const el = {
  cifras: document.getElementById("cifras"),
  mapa: document.getElementById("mapa"),
  mapaMundo: document.getElementById("mapa-mundo"),
  mapaPie: document.getElementById("mapa-pie"),
  libreta: document.getElementById("libreta"),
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
  svg.innerHTML = `<g class="sello__tinta" filter="url(#tinta)">
      ${bordes(s.forma)}
      <text class="sello__entrada" y="-20">${tr("pasaporte.entrada").toLocaleUpperCase(localeActual())}</text>
      <text class="sello__pais" y="-5"${ajuste}></text>
      <path class="sello__raya" d="M-34 1h68"/>
      <text class="sello__fecha" y="15"></text>
      <text class="sello__dias" y="29"></text>
    </g>`;
  svg.querySelector(".sello__pais").textContent = nombre;
  svg.querySelector(".sello__fecha").textContent = fechaSello(s.desde);
  svg.querySelector(".sello__dias").textContent = `${s.bandera} ${dias.toLocaleUpperCase(localeActual())}`.trim();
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
  marcarNuevo(new URLSearchParams(location.search).get("sello"));
}

// Si vienes del popup por un sello recién ganado, la página se va a ese y le
// da un brillo cuando cae, para que no tengas que buscarlo.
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

init();
