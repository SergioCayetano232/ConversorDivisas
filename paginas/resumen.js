// La tarjeta del viaje. Lo que se ve en la página y la imagen salen de las
// mismas piezas, así lo que descargas es lo que has visto.

const el = {
  postal: document.getElementById("postal"),
  formato: document.getElementById("formato"),
  error: document.getElementById("error"),
  descargar: document.getElementById("descargar"),
  descargarTexto: document.getElementById("descargar-texto"),
  copiar: document.getElementById("copiar"),
  copiarTexto: document.getElementById("copiar-texto"),
  titulo: document.getElementById("titulo"),
  intro: document.getElementById("intro"),
  anios: document.getElementById("anios"),
  calor: document.getElementById("calor"),
  calorMeses: document.getElementById("calor-meses"),
  calorRejilla: document.getElementById("calor-rejilla"),
  calorResumen: document.getElementById("calor-resumen"),
  revivir: document.getElementById("revivir"),
  contra: document.getElementById("contra"),
  contraTitulo: document.getElementById("contra-titulo"),
  contraAnterior: document.getElementById("contra-anterior"),
  contraEste: document.getElementById("contra-este"),
  contraFilas: document.getElementById("contra-filas"),
  contraNota: document.getElementById("contra-nota"),
  revivirTexto: document.getElementById("revivir-texto"),
};

// Los colores de los viajes, los del popup en oscuro. Repetidos aquí porque el
// canvas no lee variables CSS; la tarjeta va siempre en oscuro, como la imagen.
const COLORES_POSTAL = {
  oro: "#E8B75C", azul: "#5AA9E6", coral: "#F0806A", jade: "#3FB8AF", lila: "#A78BFA", rosa: "#E879A6",
};
const FONDO = "#0B0E13";
const TEXTO = "#E6EDF3";
const TENUE = "#8B949E";
const VERDE = "#4EA96B";
const ROJO = "#E5534B";

let piezas = null;
let formatoTarjeta = "postal";

async function ponerIdiomaGuardado() {
  const { idioma } = await chrome.storage.local.get("idioma");
  ponerIdioma(idiomaElegido(idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  for (const nodo of document.querySelectorAll("[data-t-title]")) nodo.title = tr(nodo.dataset.tTitle);
  for (const nodo of document.querySelectorAll("[data-t-aria]")) nodo.setAttribute("aria-label", tr(nodo.dataset.tAria));
  document.title = `ConversorDivisas · ${tr("resumen.titulo")}`;
}

const dinero = (n, to) => `${numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} ${to}`;

function rango(desde, hasta) {
  const [a1, m1, d1] = desde.split("-").map(Number);
  const [a2, m2, d2] = hasta.split("-").map(Number);
  const formato = fechas({ day: "numeric", month: "short", year: "numeric" });
  return desde === hasta ? formato.format(new Date(a1, m1 - 1, d1)) : formato.formatRange(new Date(a1, m1 - 1, d1), new Date(a2, m2 - 1, d2));
}

// Con cuatro sitios o más no cabe lo del día de todos: se queda solo en el más
// caro, que es el que cuenta algo. Los demás, con el nombre.
const RUTA_LARGA = 4;

function montarRuta(ruta) {
  if (!ruta) return null;
  const larga = ruta.length >= RUTA_LARGA;
  return ruta.map((parada) => ({ texto: larga && !parada.caro ? parada.nombre : textoParada(parada), caro: parada.caro }));
}

function montarPiezas(t) {
  const datos = [];
  if (t.media) datos.push([dinero(t.media.valor, t.media.to), tr("resumen.alDia")]);
  datos.push([String(t.n), tr(t.n === 1 ? "gastos.uno" : "resumen.gastos")]);
  if (t.cabeza) datos.push([dinero(t.cabeza.total, t.cabeza.to), tr(t.cabeza.tuyo ? "resumen.tuyo" : "resumen.cadaUno", { n: t.cabeza.personas })]);

  const destacados = [];
  if (t.caro) destacados.push([`${emojiCategoria(t.caro.categoria)} ${tr("resumen.caro")}`, `${t.caro.concepto} · ${dinero(t.caro.valor, t.caro.to)}`]);
  if (t.diaMas) destacados.push([`📅 ${tr("resumen.diaMas")}`, `${fechaCorta(t.diaMas.dia)} · ${dinero(t.diaMas.total, t.diaMas.to)}${t.diaMas.nota ? ` · ${t.diaMas.nota}` : ""}`]);

  let presupuesto = null;
  if (t.presupuesto) {
    const { queda, importe, to } = t.presupuesto;
    presupuesto = queda >= 0
      ? { texto: tr("resumen.sobro", { sobra: dinero(queda, to), importe: dinero(importe, to) }), tono: "bien" }
      : { texto: tr("resumen.pasado", { pasado: dinero(-queda, to), importe: dinero(importe, to) }), tono: "mal" };
  }
  const pie = [];
  if (t.cambio) pie.push(tr("resumen.cambio", { cambio: textoCambio(t.cambio.tasa, t.cambio.from, t.cambio.to) }));
  if (t.comisiones) pie.push(tr("resumen.comisiones", { total: dinero(t.comisiones.total, t.comisiones.to) }));

  return {
    color: COLORES_POSTAL[t.color] ?? COLORES_POSTAL.oro,
    nombre: t.nombre,
    fechas: `${rango(t.desde, t.hasta)} · ${tr(t.dias === 1 ? "copiar.unDia" : "copiar.dias", { n: t.dias })}`,
    total: dinero(t.total.total, t.total.to),
    otras: t.otras.map((o) => dinero(o.total, o.to)).join(" + "),
    datos,
    ruta: montarRuta(t.ruta),
    destacados,
    categorias: t.categorias.map((c) => ({ emoji: emojiCategoria(c.categoria), nombre: nombreCategoria(c.categoria), fraccion: c.fraccion, categoria: c.categoria })),
    presupuesto,
    pie,
    matasellos: matasellos(t.nombre, t.hasta),
    tique: t.tique.length ? {
      lineas: t.tique.map((l) => ({
        que: l.que === "resto" || l.que === "devuelto" ? tr(`tiqueViaje.${l.que}`) : nombreCategoria(l.que),
        n: l.n,
        valor: numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(l.total),
      })),
      semilla: `${t.nombre} ${t.desde} ${t.hasta}`,
    } : null,
    embarque: {
      de: t.total.to,
      a: t.destino,
      deNombre: nombreDe(t.total.to),
      // El nombre del país ya lleva su bandera; el de la divisa, no.
      aNombre: t.destino ? nombreDeDestino(t.destino) || `${banderaDivisa(t.destino)} ${nombreDe(t.destino)}` : "",
      salida: fechaCorta(t.desde),
      vuelta: fechaCorta(t.hasta),
      dias: String(t.dias),
      n: String(t.n),
      media: t.media ? dinero(t.media.valor, t.media.to) : "—",
      clase: t.categorias[0] ? `${emojiCategoria(t.categorias[0].categoria)} ${nombreCategoria(t.categorias[0].categoria)}` : "—",
      semilla: `${t.nombre} ${t.desde} ${t.hasta}`,
      ref: `CD·${t.total.to}${t.destino ?? ""}·${t.desde.replaceAll("-", "")}`,
    },
  };
}

const SVG_NS = "http://www.w3.org/2000/svg";
// El anillo por el que va el texto: radio 41, entre los dos círculos del sello.
const SELLO_RADIO = 41;
const dDeOndas = () => ondasMatasellos().map((raya) =>
  `M${raya[0].x0} ${raya[0].y0}${raya.map((t) => `Q${t.cx} ${t.cy} ${t.x1} ${t.y1}`).join("")}`).join("");

function crearMatasellos(m) {
  const sello = document.createElementNS(SVG_NS, "svg");
  sello.setAttribute("class", "sello");
  sello.setAttribute("viewBox", "-60 -60 120 120");
  sello.setAttribute("aria-hidden", "true");
  const r = SELLO_RADIO;
  sello.innerHTML = `<defs><path id="sello-anillo" d="M${-r} 0a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0"/></defs>
    <g class="sello__tinta" filter="url(#sello-borron)">
      <circle r="54"/><circle r="34"/>
      <text class="sello__anillo"><textPath href="#sello-anillo" textLength="${Math.floor(2 * Math.PI * r)}" lengthAdjust="spacing"></textPath></text>
      <text class="sello__dia" y="-3"></text><text class="sello__mes" y="11"></text><text class="sello__anio" y="22"></text>
      <path class="sello__ondas" d="${dDeOndas()}"/>
    </g>
    <filter id="sello-borron" x="-60%" y="-20%" width="160%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>`;
  sello.querySelector("textPath").textContent = m.anillo;
  sello.querySelector(".sello__dia").textContent = m.dia;
  sello.querySelector(".sello__mes").textContent = m.mes;
  sello.querySelector(".sello__anio").textContent = m.anio;
  return sello;
}

function pintarPostal(p) {
  el.postal.style.setProperty("--tono", p.color);
  const nodo = (etiqueta, clase, texto) => {
    const n = document.createElement(etiqueta);
    n.className = clase;
    if (texto !== undefined) n.textContent = texto;
    return n;
  };
  const partes = [
    nodo("p", "postal__app", "ConversorDivisas"),
    nodo("h3", "postal__nombre", p.nombre),
    nodo("p", "postal__fechas", p.fechas),
    nodo("p", "postal__total", p.total),
  ];
  if (p.otras) partes.push(nodo("p", "postal__otras", `+ ${p.otras}`));
  const datos = nodo("dl", "postal__datos");
  for (const [valor, etiqueta] of p.datos) {
    const caja = nodo("div", "postal__dato");
    caja.append(nodo("dt", "postal__dato-que", etiqueta), nodo("dd", "postal__dato-valor", valor));
    datos.append(caja);
  }
  partes.push(datos);
  if (p.ruta) {
    // La raya de abajo pasa de los datos a la ruta, como en la imagen.
    datos.classList.add("is-con-ruta");
    const ruta = nodo("ol", "postal__ruta");
    ruta.setAttribute("aria-label", tr("resumen.ruta"));
    p.ruta.forEach((parada, i) => {
      const li = nodo("li", "postal__parada", parada.caro ? `🔥 ${parada.texto}` : parada.texto);
      li.style.setProperty("--i", i);
      if (parada.caro) li.dataset.caro = "";
      ruta.append(li);
    });
    partes.push(ruta);
  }
  if (p.destacados.length) {
    const lista = nodo("ul", "postal__destacados");
    for (const [que, valor] of p.destacados) {
      const li = nodo("li", "postal__destacado");
      li.append(nodo("span", "postal__destacado-que", que), nodo("span", "postal__destacado-valor", valor));
      lista.append(li);
    }
    partes.push(lista);
  }
  if (p.categorias.length) {
    const barra = nodo("div", "postal__barra");
    barra.setAttribute("aria-hidden", "true");
    p.categorias.forEach((c, i) => {
      const trozo = nodo("span", "postal__trozo");
      trozo.style.setProperty("--parte", c.fraccion);
      trozo.style.setProperty("--i", i);
      barra.append(trozo);
    });
    const leyenda = nodo("p", "postal__leyenda",
      p.categorias.map((c) => `${c.emoji} ${c.nombre} ${tr("pct", { n: Math.round(c.fraccion * 100) })}`).join("   "));
    partes.push(barra, leyenda);
  }
  if (p.presupuesto) {
    const linea = nodo("p", "postal__presupuesto", p.presupuesto.texto);
    linea.dataset.tono = p.presupuesto.tono;
    partes.push(linea);
  }
  if (p.pie.length) partes.push(nodo("p", "postal__pie", p.pie.join(" · ")));
  if (p.banderas) partes.push(nodo("p", "postal__banderas", p.banderas));
  if (p.matasellos) partes.push(crearMatasellos(p.matasellos));
  el.postal.replaceChildren(...partes);
}

// El año sale con las mismas piezas que un viaje: así la imagen es la misma.
// Tres destacados como mucho, que con más se pisan con las categorías.
function montarPiezasAnio(d) {
  const datos = [];
  if (d.media) datos.push([dinero(d.media.valor, d.media.to), tr("resumen.alDia")]);
  if (d.divisas.length) datos.push([String(d.divisas.length), tr(d.divisas.length === 1 ? "anio.divisa1" : "anio.divisas")]);
  datos.push([String(d.n), tr(d.n === 1 ? "gastos.uno" : "resumen.gastos")]);
  const porDia = (f) => `${f.nombre} · ${tr("anio.porDia", { valor: dinero(f.media, f.to) })}`;
  const destacados = [
    d.caroDia && [`🔥 ${tr("anio.caroDia")}`, porDia(d.caroDia)],
    d.baratoDia && [`🌿 ${tr("anio.baratoDia")}`, porDia(d.baratoDia)],
    d.caro && [`${emojiCategoria(d.caro.categoria)} ${tr("resumen.caro")}`, `${d.caro.concepto} · ${dinero(d.caro.valor, d.caro.to)}`],
    d.estrella && [`⭐ ${tr("anio.estrella")}`, tr("anio.veces", { que: d.estrella.concepto, n: d.estrella.veces })],
  ].filter(Boolean).slice(0, 3);
  const viajes = tr(d.viajes === 1 ? "anio.viaje1" : "anio.viajes", { n: d.viajes });
  const dias = tr(d.dias === 1 ? "anio.diaFuera" : "anio.diasFuera", { n: d.dias });
  return {
    color: COLORES_POSTAL.oro,
    nombre: tr("anio.nombre", { anio: d.anio }),
    fechas: `${viajes} · ${dias}`,
    total: dinero(d.total.total, d.total.to),
    otras: d.otras.map((o) => dinero(o.total, o.to)).join(" + "),
    datos,
    destacados,
    categorias: d.categorias.map((c) => ({ emoji: emojiCategoria(c.categoria), nombre: nombreCategoria(c.categoria), fraccion: c.fraccion, categoria: c.categoria })),
    presupuesto: null,
    pie: [],
    // Las banderas, grandes y al pie: es lo que más se mira de un año.
    banderas: d.divisas.map((code) => banderaDivisa(code) || code).join(" "),
    archivo: `${tr("anio.archivo")}-${d.anio}`,
  };
}

// Los cuadritos del año, debajo de la postal: solo en la página, no en la imagen.
// Entran en ola de enero a diciembre; el nombre del mes, encima de su primera semana.
function pintarCalor(anio) {
  const c = calorAnio(viajesDelAnio, anio);
  el.calor.hidden = !c;
  if (!c) return;
  const fecha = (dia) => fechas({ day: "numeric", month: "short" }).format(new Date(`${dia}T12:00:00`));
  const celdas = c.semanas.flat().filter(Boolean);
  const pico = celdas.find((x) => x.valor === c.max && x.valor > 0);
  const resumen = [
    tr(c.dias === 1 ? "calorAnio.dia1" : "calorAnio.dias", { n: c.dias }),
    pico && tr("calorAnio.pico", { fecha: fecha(pico.dia), valor: dinero(pico.valor, c.to) }),
  ].filter(Boolean).join(" · ");
  el.calorResumen.textContent = resumen;
  el.calorRejilla.setAttribute("aria-label", tr("calorAnio.rejilla", { anio, resumen }));
  el.calor.style.setProperty("--semanas", c.semanas.length);

  el.calorRejilla.replaceChildren(...c.semanas.map((semana, s) => {
    const columna = document.createElement("span");
    columna.className = "calor-anio__semana";
    columna.append(...semana.map((celda, d) => {
      const cuadro = document.createElement("i");
      cuadro.className = "calor-anio__dia";
      if (!celda) {
        cuadro.classList.add("is-hueco");
        return cuadro;
      }
      cuadro.dataset.nivel = celda.nivel;
      cuadro.classList.toggle("is-fuera", celda.fuera && !celda.nivel);
      cuadro.classList.toggle("is-pico", celda === pico);
      cuadro.style.setProperty("--ola", s + d);
      cuadro.title = celda.valor > 0
        ? tr("calorAnio.celda", { fecha: fecha(celda.dia), valor: dinero(celda.valor, c.to) })
        : tr(celda.fuera ? "calorAnio.fuera" : "calorAnio.nada", { fecha: fecha(celda.dia) });
      return cuadro;
    }));
    return columna;
  }));

  const mes = fechas({ month: "short" });
  el.calorMeses.replaceChildren(...Array.from({ length: 12 }, (_, m) => {
    const primero = isoLocal(new Date(anio, m, 1));
    const columna = c.semanas.findIndex((semana) => semana.some((x) => x?.dia === primero));
    const nombre = document.createElement("span");
    nombre.textContent = mes.format(new Date(anio, m, 1)).replace(".", "");
    // La semana del 1 a veces es casi toda del mes anterior: va en la siguiente.
    const lunesDelMes = c.semanas[columna].findIndex((x) => x?.dia === primero) > 3 ? columna + 1 : columna;
    nombre.style.setProperty("--col", lunesDelMes + 1);
    return nombre;
  }));
}

// El año contra el anterior: cada cosa con dos barras que salen del centro,
// la de antes hacia la izquierda y la de ahora hacia la derecha.
function pintarContra(anio) {
  const c = anioContraAnterior(viajesDelAnio, anio);
  el.contra.hidden = !c;
  if (!c) return;
  el.contraTitulo.textContent = tr("contraAnio.titulo", { anterior: c.anterior });
  el.contraAnterior.textContent = c.anterior;
  el.contraEste.textContent = c.anio;
  const valor = (f, n) => (f.que === "dias" ? numeros({ maximumFractionDigits: 0 }).format(n) : dinero(n, c.to));
  const pct = (n) => numeros({ style: "percent", maximumFractionDigits: 0 }).format(n);
  el.contraFilas.replaceChildren(...c.filas.map((f, i) => {
    const fila = document.createElement("li");
    fila.className = "contra-anio__fila";
    fila.style.setProperty("--i", i);
    const mayor = Math.max(f.este, f.antes) || 1;
    const lado = (clase, n) => {
      const barra = document.createElement("span");
      barra.className = `contra-anio__barra ${clase}`;
      barra.style.setProperty("--parte", n / mayor);
      const relleno = document.createElement("i");
      relleno.className = "contra-anio__relleno";
      barra.append(relleno);
      const cifra = document.createElement("span");
      cifra.className = "contra-anio__cifra";
      cifra.textContent = valor(f, n);
      barra.append(cifra);
      return barra;
    };
    const centro = document.createElement("span");
    centro.className = "contra-anio__que";
    const nombre = document.createElement("span");
    nombre.textContent = tr(`contraAnio.${f.que}`);
    centro.append(nombre);
    if (f.cambio !== null) {
      const cambio = document.createElement("span");
      cambio.className = "contra-anio__cambio";
      cambio.dataset.sentido = Math.abs(f.cambio) < 0.005 ? "" : f.cambio > 0 ? "sube" : "baja";
      cambio.textContent = Math.abs(f.cambio) < 0.005 ? "=" : `${f.cambio > 0 ? "▲" : "▼"} ${pct(Math.abs(f.cambio))}`;
      centro.append(cambio);
    }
    fila.setAttribute("aria-label", tr("contraAnio.fila", { que: tr(`contraAnio.${f.que}`), antes: valor(f, f.antes), este: valor(f, f.este), anterior: c.anterior, anio: c.anio }));
    fila.append(lado("is-antes", f.antes), centro, lado("is-este", f.este));
    return fila;
  }));
  el.contraNota.hidden = c.filas.length > 1;
  el.contraNota.textContent = tr("contraAnio.otraDivisa", { anterior: c.anterior });
}

// Cambiar de año sin recargar: la página nueva se pintaría primero vacía,
// porque los datos llegan de chrome.storage, y la postal parpadearía. Así la
// vieja se va de lado y la nueva entra del otro, y la URL cambia igual.
let viajesDelAnio = null;
let anioPuesto = null;

function ponerAnio(anio) {
  const datos = datosAnio(viajesDelAnio, anio);
  if (!datos) return;
  anioPuesto = anio;
  piezas = montarPiezasAnio(datos);
  pintarPostal(piezas);
  pintarAnios(aniosConGastos(viajesDelAnio), anio);
  pintarCalor(anio);
  pintarContra(anio);
}

function onElegirAnio(event) {
  const enlace = event.target.closest(".anios__anio");
  // Con Cmd o Ctrl es para abrirlo en otra pestaña: eso no lo toco.
  if (!enlace || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  const anio = Number.parseInt(new URL(enlace.href).searchParams.get("anio"), 10);
  const sentido = sentidoAnio(anioPuesto, anio);
  if (!sentido) return;
  history.pushState(null, "", `?anio=${anio}`);
  const raiz = document.documentElement;
  if (!document.startViewTransition || sinMovimiento.matches) return ponerAnio(anio);
  raiz.style.setProperty("--sentido", sentido);
  raiz.classList.add("is-cambiando-anio");
  document.startViewTransition(() => ponerAnio(anio)).finished.finally(() => raiz.classList.remove("is-cambiando-anio"));
}

// Solo los años con algo; el que miras va marcado.
function pintarAnios(anios, actual) {
  el.anios.hidden = anios.length < 2;
  el.anios.replaceChildren(...anios.map((anio) => {
    const enlace = document.createElement("a");
    enlace.className = "anios__anio";
    enlace.href = `?anio=${anio}`;
    enlace.textContent = anio;
    if (anio === actual) enlace.setAttribute("aria-current", "page");
    return enlace;
  }));
}

// La imagen, a mano en un canvas: 1080 × 1350, lo que cabe entero en una
// historia o en el chat sin que lo recorten.
const ANCHO = 1080;
const ALTO = 1350;
const MARGEN = 96;
const LETRA = 'system-ui, -apple-system, "Segoe UI", Inter, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

// Recorto con puntos suspensivos lo que no quepa, que un nombre largo no se salga.
function texto(ctx, cadena, x, y, ancho) {
  let s = cadena;
  if (ctx.measureText(s).width > ancho) {
    while (s.length > 1 && ctx.measureText(`${s}…`).width > ancho) s = s.slice(0, -1);
    s = `${s.trimEnd()}…`;
  }
  ctx.fillText(s, x, y);
}

function pintarFondoTarjeta(ctx, alto, color, manchas) {
  ctx.fillStyle = FONDO;
  ctx.fillRect(0, 0, ANCHO, alto);
  for (const [x, y, r, alfa] of manchas) {
    const mancha = ctx.createRadialGradient(x, y, 0, x, y, r);
    mancha.addColorStop(0, `${color}${alfa}`);
    mancha.addColorStop(1, `${color}00`);
    ctx.fillStyle = mancha;
    ctx.fillRect(0, 0, ANCHO, alto);
  }
  // Y el grano, para que no parezca una plantilla.
  const grano = ctx.getImageData(0, 0, ANCHO, alto);
  for (let i = 0; i < grano.data.length; i += 4) {
    const ruido = (Math.random() - 0.5) * 14;
    grano.data[i] += ruido;
    grano.data[i + 1] += ruido;
    grano.data[i + 2] += ruido;
  }
  ctx.putImageData(grano, 0, 0);
}

// En historia el contenido es el mismo, bajado lo que sobra arriba: lo de
// dentro sigue contando con ALTO, que es el alto de la postal.
function dibujar(p, formato = formatoTarjeta) {
  const m = medidasTarjeta(formato);
  if (m.formato === "embarque" && p.embarque) return dibujarEmbarque(p);
  if (m.formato === "tique" && p.tique) return dibujarTique(p);
  const lienzo = document.createElement("canvas");
  lienzo.width = ANCHO;
  lienzo.height = m.alto;
  const ctx = lienzo.getContext("2d");
  const util = ANCHO - MARGEN * 2;

  // Las manchas de color, como en el fondo de las páginas. En la historia, una
  // más abajo del todo, que si no la franja de abajo quedaba en negro.
  const manchas = [[160, 120, 760, "40"], [1000, 900, 700, "26"], [300, 1400, 600, "1A"]].map(([x, y, r, a]) => [x, y + m.arriba, r, a]);
  if (m.arriba) manchas.push([900, m.alto - 60, 640, "30"], [120, 40, 420, "1A"]);
  pintarFondoTarjeta(ctx, m.alto, p.color, manchas);
  ctx.translate(0, m.arriba);

  ctx.textBaseline = "alphabetic";
  let y = MARGEN + 30;
  ctx.fillStyle = TENUE;
  ctx.font = `600 26px ${LETRA}`;
  ctx.letterSpacing = "4px";
  ctx.fillText("CONVERSORDIVISAS", MARGEN, y);
  ctx.letterSpacing = "0px";

  y += 110;
  ctx.fillStyle = TEXTO;
  ctx.font = `700 88px ${LETRA}`;
  texto(ctx, p.nombre, MARGEN, y, util);
  y += 60;
  ctx.fillStyle = TENUE;
  ctx.font = `400 34px ${LETRA}`;
  texto(ctx, p.fechas, MARGEN, y, util);

  // El total, lo más grande que quepa entero: cortado no sirve de nada.
  y += 170;
  ctx.fillStyle = p.color;
  let tam = 128;
  do {
    ctx.font = `700 ${tam}px ${MONO}`;
    tam -= 4;
  } while (tam > 48 && ctx.measureText(p.total).width > util);
  ctx.fillText(p.total, MARGEN, y);
  if (p.otras) {
    y += 56;
    ctx.fillStyle = TENUE;
    ctx.font = `500 34px ${MONO}`;
    texto(ctx, `+ ${p.otras}`, MARGEN, y, util);
  }

  // Los datos en columnas, como en la página.
  y += 110;
  const columna = util / Math.max(p.datos.length, 1);
  p.datos.forEach(([valor, etiqueta], i) => {
    const x = MARGEN + i * columna;
    ctx.fillStyle = TEXTO;
    ctx.font = `700 44px ${MONO}`;
    texto(ctx, valor, x, y, columna - 24);
    ctx.fillStyle = TENUE;
    ctx.font = `400 28px ${LETRA}`;
    texto(ctx, etiqueta, x, y + 42, columna - 24);
  });

  // Con ruta, los huecos de abajo se aprietan un poco: la imagen no crece.
  const apretar = p.ruta ? 8 : 0;
  if (p.ruta) {
    y += 100;
    dibujarRuta(ctx, p, y, util);
    y += 46;
  } else {
    y += 120;
  }
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGEN, y);
  ctx.lineTo(ANCHO - MARGEN, y);
  ctx.stroke();

  for (const [que, valor] of p.destacados) {
    y += 76 - apretar;
    ctx.fillStyle = TENUE;
    ctx.font = `400 30px ${LETRA}`;
    ctx.fillText(que, MARGEN, y);
    ctx.fillStyle = TEXTO;
    ctx.font = `600 34px ${LETRA}`;
    ctx.textAlign = "right";
    texto(ctx, valor, ANCHO - MARGEN, y, util * 0.6);
    ctx.textAlign = "left";
  }

  if (p.categorias.length) {
    y += 90 - apretar;
    // La barra de categorías: cada trozo en el color del viaje, cada vez más suave.
    let x = MARGEN;
    const alto = 22;
    p.categorias.forEach((c, i) => {
      const ancho = Math.max(util * c.fraccion - 6, 6);
      ctx.fillStyle = `${p.color}${["FF", "99", "55"][i] ?? "33"}`;
      ctx.beginPath();
      ctx.roundRect(x, y, ancho, alto, 11);
      ctx.fill();
      x += ancho + 6;
    });
    y += 70;
    ctx.fillStyle = TEXTO;
    ctx.font = `500 30px ${LETRA}`;
    texto(ctx, p.categorias.map((c) => `${c.emoji} ${c.nombre} ${tr("pct", { n: Math.round(c.fraccion * 100) })}`).join("     "), MARGEN, y, util);
  }

  if (p.presupuesto) {
    y += 90 - apretar;
    ctx.fillStyle = p.presupuesto.tono === "bien" ? VERDE : ROJO;
    ctx.font = `600 34px ${LETRA}`;
    texto(ctx, p.presupuesto.texto, MARGEN, y, util);
  }

  if (p.pie.length) {
    ctx.fillStyle = TENUE;
    ctx.font = `400 28px ${LETRA}`;
    texto(ctx, p.pie.join("  ·  "), MARGEN, ALTO - MARGEN, util);
  }
  if (p.banderas) {
    ctx.font = `400 56px ${LETRA}`;
    texto(ctx, p.banderas, MARGEN, ALTO - MARGEN, util);
  }
  if (p.matasellos) dibujarMatasellos(ctx, p.matasellos, p.color);
  return lienzo;
}

// La tarjeta de embarque, como la del móvil: la franja de arriba del color del
// viaje, de tu divisa a la de allí en grande, los datos en dos filas, el
// troquel con sus dos mordiscos y, debajo, la tarifa (el total) y el código.
const PAPEL = "#121821";
const BILLETE = { x: 60, y: 60, ancho: 960, alto: 1230, radio: 36, franja: 140, troquel: 880, mordisco: 34 };

function dibujarEmbarque(p) {
  const e = p.embarque;
  const b = BILLETE;
  const lienzo = document.createElement("canvas");
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const ctx = lienzo.getContext("2d");
  pintarFondoTarjeta(ctx, ALTO, p.color, [[120, 80, 700, "38"], [1000, 1250, 760, "2A"]]);

  // El billete va en otro lienzo para poder morderle el troquel sin agujerear el fondo.
  const capa = document.createElement("canvas");
  capa.width = ANCHO;
  capa.height = ALTO;
  const c = capa.getContext("2d");
  c.fillStyle = PAPEL;
  c.beginPath();
  c.roundRect(b.x, b.y, b.ancho, b.alto, b.radio);
  c.fill();
  c.fillStyle = p.color;
  c.beginPath();
  c.roundRect(b.x, b.y, b.ancho, b.franja, [b.radio, b.radio, 0, 0]);
  c.fill();
  c.globalCompositeOperation = "destination-out";
  for (const x of [b.x, b.x + b.ancho]) {
    c.beginPath();
    c.arc(x, b.troquel, b.mordisco, 0, Math.PI * 2);
    c.fill();
  }
  c.globalCompositeOperation = "source-over";
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 18;
  ctx.drawImage(capa, 0, 0);
  ctx.restore();

  const izq = b.x + 64;
  const der = b.x + b.ancho - 64;
  const util = der - izq;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = FONDO;
  ctx.font = `700 30px ${LETRA}`;
  ctx.letterSpacing = "4px";
  ctx.fillText(`✈  ${tr("embarque.titulo").toLocaleUpperCase(localeActual())}`, izq, b.y + 84);
  ctx.textAlign = "right";
  ctx.globalAlpha = 0.6;
  ctx.font = `700 22px ${LETRA}`;
  ctx.fillText("CONVERSORDIVISAS", der, b.y + 82);
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.letterSpacing = "0px";

  // De dónde a dónde: los códigos como los de los aeropuertos.
  const yRuta = 400;
  ctx.fillStyle = TEXTO;
  ctx.font = `700 150px ${MONO}`;
  ctx.fillText(e.de, izq, yRuta);
  const anchoDe = ctx.measureText(e.de).width;
  let anchoA = 0;
  if (e.a) {
    ctx.textAlign = "right";
    ctx.fillText(e.a, der, yRuta);
    anchoA = ctx.measureText(e.a).width;
    ctx.textAlign = "left";
  }
  // El avión en medio, sobre un arco a rayas, que vuela de una a otra.
  const x0 = izq + anchoDe + 40;
  const x1 = e.a ? der - anchoA - 40 : der;
  const yArco = yRuta - 52;
  ctx.strokeStyle = `${p.color}99`;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 12]);
  ctx.beginPath();
  ctx.moveTo(x0, yArco);
  ctx.quadraticCurveTo((x0 + x1) / 2, yArco - 70, x1, yArco);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = p.color;
  ctx.font = `400 60px ${LETRA}`;
  ctx.textAlign = "center";
  ctx.fillText("✈", (x0 + x1) / 2, yArco - 14);
  ctx.textAlign = "left";

  ctx.fillStyle = TENUE;
  ctx.font = `400 30px ${LETRA}`;
  texto(ctx, e.deNombre, izq, yRuta + 52, util / 2 - 20);
  if (e.a) {
    ctx.textAlign = "right";
    texto(ctx, e.aNombre, der, yRuta + 52, util / 2 - 20);
    ctx.textAlign = "left";
  }

  // Un dato: la etiqueta pequeña y espaciada encima, la cifra debajo.
  const dato = (etiqueta, valor, x, y, ancho, color = TEXTO, tam = 40) => {
    ctx.fillStyle = TENUE;
    ctx.font = `600 22px ${LETRA}`;
    ctx.letterSpacing = "3px";
    texto(ctx, etiqueta.toLocaleUpperCase(localeActual()), x, y, ancho);
    ctx.letterSpacing = "0px";
    ctx.fillStyle = color;
    // Encoge un poco antes de cortar: "🏨 Alojamiento" no cabía en su columna.
    let letra = tam;
    do {
      ctx.font = `700 ${letra}px ${LETRA}`;
      letra -= 2;
    } while (letra >= tam * 0.7 && ctx.measureText(valor).width > ancho);
    texto(ctx, valor, x, y + tam + 12, ancho);
  };
  dato(tr("embarque.viaje"), p.nombre, izq, 530, util, TEXTO, 52);
  const col = util / 3;
  const filas = [
    [[tr("embarque.salida"), e.salida], [tr("embarque.vuelta"), e.vuelta], [tr("embarque.dias"), e.dias]],
    [[tr("embarque.gastos"), e.n], [tr("embarque.alDia"), e.media], [tr("embarque.clase"), e.clase]],
  ];
  filas.forEach((fila, f) => fila.forEach(([que, valor], i) => dato(que, valor, izq + i * col, 660 + f * 110, col - 20)));

  // El troquel: a rayas de mordisco a mordisco.
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 12]);
  ctx.beginPath();
  ctx.moveTo(b.x + b.mordisco + 14, b.troquel);
  ctx.lineTo(b.x + b.ancho - b.mordisco - 14, b.troquel);
  ctx.stroke();
  ctx.setLineDash([]);

  // La tarifa es el total: lo más grande que quepa, como en la postal.
  ctx.fillStyle = TENUE;
  ctx.font = `600 22px ${LETRA}`;
  ctx.letterSpacing = "3px";
  ctx.fillText(tr("embarque.tarifa").toLocaleUpperCase(localeActual()), izq, 950);
  ctx.letterSpacing = "0px";
  ctx.fillStyle = p.color;
  let tam = 96;
  do {
    ctx.font = `700 ${tam}px ${MONO}`;
    tam -= 4;
  } while (tam > 40 && ctx.measureText(p.total).width > util);
  ctx.fillText(p.total, izq, 1040);
  if (p.presupuesto) {
    ctx.fillStyle = p.presupuesto.tono === "bien" ? VERDE : ROJO;
    ctx.font = `600 28px ${LETRA}`;
    texto(ctx, p.presupuesto.texto, izq, 1088, util);
  }

  // El código de barras, a lo ancho, con la referencia debajo.
  ctx.fillStyle = TEXTO;
  pintarBarras(ctx, e.semilla, izq, 1120, util, 110);
  ctx.fillStyle = TENUE;
  ctx.font = `500 20px ${MONO}`;
  ctx.letterSpacing = "6px";
  ctx.textAlign = "center";
  ctx.fillText(e.ref, ANCHO / 2, 1262);
  ctx.textAlign = "left";
  ctx.letterSpacing = "0px";
  return lienzo;
}

function pintarBarras(ctx, semilla, x0, y, ancho, alto) {
  const barras = barrasEmbarque(semilla);
  const unidades = barras.reduce((t, x) => t + x.barra + x.hueco, 0) - barras.at(-1).hueco;
  const paso = ancho / unidades;
  let x = x0;
  for (const { barra, hueco } of barras) {
    ctx.fillRect(x, y, barra * paso, alto);
    x += (barra + hueco) * paso;
  }
}

// El tique del súper: papel térmico con los bordes de sierra, un poco torcido
// sobre el color del viaje. El papel mide lo que haga falta para lo que lleva.
const TIQUE = { ancho: 720, margen: 56, diente: 20, tinta: "#2B2A27", floja: "#7A756A", papel: "#FBF8EF" };

function dibujarTique(p) {
  const q = TIQUE;
  const lienzo = document.createElement("canvas");
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const ctx = lienzo.getContext("2d");
  pintarFondoTarjeta(ctx, ALTO, p.color, [[160, 120, 760, "52"], [980, 1200, 780, "3A"]]);
  const mayus = (s) => s.toLocaleUpperCase(localeActual());
  const izq = -q.ancho / 2 + q.margen;
  const der = q.ancho / 2 - q.margen;
  const util = der - izq;

  // Cada renglón, con lo que ocupa: primero sumo y luego pinto.
  const renglones = [];
  const poner = (alto, pintar) => renglones.push({ alto, pintar });
  const centrado = (cadena, tam, alto, color = q.tinta, peso = 500) => poner(alto, (y) => {
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    // Encoge antes de cortar, como en la de embarque.
    let letra = tam;
    do {
      ctx.font = `${peso} ${letra}px ${MONO}`;
      letra -= 2;
    } while (letra >= tam * 0.6 && ctx.measureText(cadena).width > util);
    texto(ctx, cadena, 0, y, util);
  });
  const raya = () => poner(40, (y) => {
    ctx.strokeStyle = q.floja;
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.moveTo(izq, y - 16);
    ctx.lineTo(der, y - 16);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  const fila = (que, valor, tam, alto, peso = 500) => poner(alto, (y) => {
    ctx.fillStyle = q.tinta;
    let letra = tam;
    do {
      ctx.font = `${peso} ${letra}px ${MONO}`;
      letra -= 2;
    } while (letra >= tam * 0.6 && ctx.measureText(`${que}  ${valor}`).width > util);
    ctx.textAlign = "right";
    ctx.fillText(valor, der, y);
    ctx.textAlign = "left";
    texto(ctx, que, izq, y, util - ctx.measureText(`  ${valor}`).width);
  });

  centrado("CONVERSORDIVISAS", 24, 44, q.floja, 600);
  centrado(mayus(p.nombre), 50, 62, q.tinta, 700);
  centrado(p.fechas, 25, 46, q.floja);
  raya();
  for (const l of p.tique.lineas) fila(`${l.n ? `${l.n} × ` : ""}${l.que}`, l.valor, 30, 46);
  raya();
  fila(mayus(tr("tiqueViaje.total")), p.total, 46, 58, 700);
  if (p.otras) centrado(`+ ${p.otras}`, 25, 40, q.floja);
  if (p.presupuesto) centrado(p.presupuesto.texto, 25, 42, p.presupuesto.tono === "bien" ? "#2C7A46" : "#B5362D", 600);
  for (const linea of p.pie) centrado(linea, 23, 36, q.floja);
  raya();
  centrado(mayus(tr("tiqueViaje.gracias")), 28, 40, q.tinta, 700);
  centrado(tr("tiqueViaje.vuelva"), 24, 30, q.floja);
  poner(118, (y) => {
    ctx.fillStyle = q.tinta;
    pintarBarras(ctx, p.tique.semilla, izq + 60, y - 88, util - 120, 88);
  });

  const alto = renglones.reduce((t, r) => t + r.alto, 0) + q.margen * 2;
  ctx.save();
  ctx.translate(ANCHO / 2, ALTO / 2);
  ctx.rotate(-0.022);
  const arriba = -alto / 2;
  ctx.beginPath();
  ctx.moveTo(-q.ancho / 2, arriba);
  // La sierra de cortar el papel, arriba y abajo.
  const dientes = q.ancho / q.diente;
  for (let i = 0; i < dientes; i += 1) {
    ctx.lineTo(-q.ancho / 2 + (i + 0.5) * q.diente, arriba - 11);
    ctx.lineTo(-q.ancho / 2 + (i + 1) * q.diente, arriba);
  }
  for (let i = 0; i < dientes; i += 1) {
    if (i === 0) ctx.lineTo(q.ancho / 2, -arriba);
    ctx.lineTo(q.ancho / 2 - (i + 0.5) * q.diente, -arriba + 11);
    ctx.lineTo(q.ancho / 2 - (i + 1) * q.diente, -arriba);
  }
  ctx.closePath();
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = q.papel;
  ctx.fill();
  ctx.restore();
  // Las dos dobleces de haberlo llevado en el bolsillo.
  for (const parte of [-1 / 6, 1 / 6]) {
    const y = alto * parte;
    const doblez = ctx.createLinearGradient(0, y - 26, 0, y + 26);
    doblez.addColorStop(0, "rgba(90, 80, 50, 0)");
    doblez.addColorStop(0.49, "rgba(90, 80, 50, 0.09)");
    doblez.addColorStop(0.51, "rgba(255, 255, 255, 0.5)");
    doblez.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = doblez;
    ctx.fillRect(-q.ancho / 2, y - 26, q.ancho, 52);
  }
  ctx.textBaseline = "alphabetic";
  let y = arriba + q.margen;
  for (const r of renglones) {
    y += r.alto;
    r.pintar(y - 10);
  }
  ctx.restore();
  return lienzo;
}

// La ruta en una línea: un punto por sitio, unidos a rayas, y el más caro al
// día relleno. Si no cabe, la letra baja hasta 22 y luego se recortan los nombres.
function dibujarRuta(ctx, p, y, util) {
  const textos = p.ruta.map((parada) => (parada.caro ? `🔥 ${parada.texto}` : parada.texto));
  const PUNTO = 24;
  const ENTRE = 52;
  let tam = 30;
  const medir = () => textos.reduce((suma, t) => suma + ctx.measureText(t).width + PUNTO, 0) + ENTRE * (textos.length - 1);
  do {
    ctx.font = `600 ${tam}px ${LETRA}`;
    tam -= 2;
  } while (tam >= 22 && medir() > util);
  // Si ni con la letra pequeña cabe, cada uno cede en proporción a lo que mide.
  const anchos = textos.map((t) => ctx.measureText(t).width);
  const libre = util - (ENTRE + PUNTO) * textos.length + ENTRE;
  const cede = Math.min(1, libre / anchos.reduce((a, b) => a + b, 0));
  let x = MARGEN;
  const centro = y - 10;
  textos.forEach((t, i) => {
    ctx.beginPath();
    ctx.arc(x + 8, centro, 8, 0, Math.PI * 2);
    if (p.ruta[i].caro) {
      ctx.fillStyle = p.color;
      ctx.fill();
    } else {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.fillStyle = p.ruta[i].caro ? p.color : TEXTO;
    const ancho = anchos[i] * cede;
    texto(ctx, t, x + PUNTO, y, ancho + 1);
    x += PUNTO + ancho;
    if (i < textos.length - 1) {
      ctx.strokeStyle = `${p.color}88`;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(x + 12, centro);
      ctx.lineTo(x + ENTRE - 12, centro);
      ctx.stroke();
      ctx.setLineDash([]);
      x += ENTRE;
    }
  });
}

// El mismo sello que en la página, en su sitio y a su tamaño: allí mide el 30 %
// del ancho sin el margen (el 82 %, que el padding es del 9 % por lado) y está
// al 4 % del borde derecho y al 3,5 % del de arriba.
function dibujarMatasellos(ctx, m, color) {
  const lado = ANCHO * 0.82 * 0.3;
  const k = lado / 120;
  ctx.save();
  ctx.translate(ANCHO * 0.96 - lado / 2, ALTO * 0.035 + lado / 2);
  ctx.rotate(-14 * Math.PI / 180);
  ctx.scale(k, k);
  ctx.globalAlpha = 0.62;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  for (const r of [54, 34]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // El texto del anillo, letra a letra: canvas no sabe escribir por un camino.
  // Empieza a la izquierda y va por arriba, como el textPath del SVG.
  ctx.font = `700 9.5px ${MONO}`;
  const letras = [...m.anillo];
  const anchos = letras.map((c) => ctx.measureText(c).width);
  const largo = Math.floor(2 * Math.PI * SELLO_RADIO);
  const hueco = (largo - anchos.reduce((a, b) => a + b, 0)) / letras.length;
  let s = 0;
  letras.forEach((c, i) => {
    const angulo = Math.PI + (s + anchos[i] / 2) / SELLO_RADIO;
    ctx.save();
    ctx.translate(Math.cos(angulo) * SELLO_RADIO, Math.sin(angulo) * SELLO_RADIO);
    ctx.rotate(angulo + Math.PI / 2);
    ctx.fillText(c, -anchos[i] / 2, 0);
    ctx.restore();
    s += anchos[i] + hueco;
  });

  ctx.textAlign = "center";
  for (const [que, tam, y, espacio] of [[m.dia, 19, -3, 0], [m.mes, 10, 11, 1.2], [m.anio, 8, 22, 0.8]]) {
    ctx.font = `700 ${tam}px ${MONO}`;
    ctx.letterSpacing = `${espacio}px`;
    ctx.fillText(que, 0, y);
  }
  ctx.letterSpacing = "0px";

  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  for (const raya of ondasMatasellos()) {
    ctx.beginPath();
    ctx.moveTo(raya[0].x0, raya[0].y0);
    for (const t of raya) ctx.quadraticCurveTo(t.cx, t.cy, t.x1, t.y1);
    ctx.stroke();
  }
  ctx.restore();
}

// Para descargar, JPG: con el grano un PNG pasaba de 2 MB. Para copiar tiene que
// ser PNG, que es lo único que acepta el portapapeles de Chrome.
const aImagen = (lienzo, tipo = "image/png") => new Promise((resolver, fallar) => {
  lienzo.toBlob((b) => (b ? resolver(b) : fallar(new Error("sin imagen"))), tipo, 0.92);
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

async function onDescargar() {
  if (!piezas) return;
  const url = URL.createObjectURL(await aImagen(dibujar(piezas), "image/jpeg"));
  const sufijo = formatoTarjeta === "postal" ? "" : `-${tr(`resumen.${formatoTarjeta}Archivo`)}`;
  const enlace = document.createElement("a");
  enlace.href = url;
  const nombre = normalizar(piezas.nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  enlace.download = piezas.archivo ? `${piezas.archivo}${sufijo}.jpg` : `${tr("resumen.archivo")}${nombre ? `-${nombre}` : ""}${sufijo}.jpg`;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  // El botón se pone en verde cuando le llega la postal, no antes.
  await volarAlBoton(el.descargar);
  avisar(el.descargar, el.descargarTexto, "resumen.descargada", "resumen.descargar");
}

// Al descargar, una copia de la postal se encoge y se mete en el botón, como si
// se guardara. La de verdad no se mueve: es la que sigues viendo.
async function volarAlBoton(boton) {
  if (sinMovimiento.matches) return;
  const origen = el.postal.getBoundingClientRect();
  const destino = boton.getBoundingClientRect();
  const copia = el.postal.cloneNode(true);
  copia.removeAttribute("id");
  copia.removeAttribute("aria-live");
  copia.setAttribute("aria-hidden", "true");
  copia.classList.remove("is-ladeada");
  copia.classList.add("postal--vuela");
  // Un canvas clonado sale vacío: le copio el dibujo.
  const lienzo = el.postal.querySelector("canvas");
  if (lienzo) copia.querySelector("canvas").getContext("2d").drawImage(lienzo, 0, 0);
  Object.assign(copia.style, {
    left: `${origen.left}px`,
    top: `${origen.top}px`,
    width: `${origen.width}px`,
    // El 9 % de padding va sobre el padre; fija, lo sacaba de la ventana y la
    // copia salía con el contenido corrido.
    padding: getComputedStyle(el.postal).padding,
  });
  document.body.append(copia);
  const dx = destino.left + destino.width / 2 - (origen.left + origen.width / 2);
  const dy = destino.top + destino.height / 2 - (origen.top + origen.height / 2);
  // Primero se levanta un poco y luego cae en curva hacia el botón.
  const vuelo = copia.animate([
    { transform: "none", opacity: 0.95 },
    { transform: `translate(${dx * 0.3}px, ${dy * 0.15 - 24}px) scale(0.6) rotate(-5deg)`, opacity: 0.95, offset: 0.4 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.05) rotate(8deg)`, opacity: 0.3 },
  ], { duration: 720, easing: "cubic-bezier(0.55, 0, 0.45, 1)" });
  try {
    await vuelo.finished;
  } finally {
    copia.remove();
  }
}

async function onCopiar() {
  if (!piezas) return;
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": aImagen(dibujar(piezas)) })]);
    avisar(el.copiar, el.copiarTexto, "resumen.copiada", "resumen.copiar");
  } catch (error) {
    console.warn("No se pudo copiar la imagen", error);
    avisar(el.copiar, el.copiarTexto, "resumen.noCopia", "resumen.copiar");
  }
}

async function init() {
  await ponerIdiomaGuardado();
  const params = new URLSearchParams(location.search);
  const id = params.get("viaje");
  const { viajes, gastosViaje, presupuestoViaje, categoriasPropias } = await chrome.storage.local.get(["viajes", "gastosViaje", "presupuestoViaje", "categoriasPropias"]);
  ponerCategoriasPropias(categoriasPropias);
  const todos = leerViajes(viajes, gastosViaje, presupuestoViaje);
  const anio = params.has("anio") ? Number.parseInt(params.get("anio"), 10) || new Date().getFullYear() : null;
  if (anio !== null) {
    el.titulo.textContent = tr("anio.titulo");
    el.intro.textContent = tr("anio.intro");
    document.title = `ConversorDivisas · ${tr("anio.titulo")}`;
    viajesDelAnio = todosLosViajes(todos);
    anioPuesto = anio;
    pintarAnios(aniosConGastos(viajesDelAnio), anio);
    el.anios.addEventListener("click", onElegirAnio);
    addEventListener("popstate", () => ponerAnio(Number.parseInt(new URLSearchParams(location.search).get("anio"), 10)));
  }
  const datos = anio !== null ? datosAnio(todosLosViajes(todos), anio) : datosTarjeta(todosLosViajes(todos).find((v) => v.id === id) ?? viajeActivo(todos));
  if (!datos) {
    el.error.textContent = anio !== null ? tr("anio.vacio", { anio }) : tr("resumen.vacio");
    el.error.hidden = false;
    el.postal.hidden = true;
    el.descargar.disabled = true;
    el.copiar.disabled = true;
    el.formato.hidden = true;
    return;
  }
  piezas = anio !== null ? montarPiezasAnio(datos) : montarPiezas(datos);
  // Revivir, con un día por lo menos de dos: con uno no hay película.
  pelicula = anio !== null ? null : diasRevivir(todosLosViajes(todos).find((v) => v.id === id) ?? viajeActivo(todos));
  el.revivir.hidden = !(pelicula?.dias.length >= 2);
  el.revivir.addEventListener("click", onRevivir);
  el.formato.querySelector('[data-formato="embarque"]').hidden = !piezas.embarque;
  el.formato.querySelector('[data-formato="tique"]').hidden = !piezas.tique;
  el.formato.style.setProperty("--cuantos", el.formato.querySelectorAll("[data-formato]:not([hidden])").length);
  pintarPostal(piezas);
  if (anio !== null) {
    pintarCalor(anio);
    pintarContra(anio);
  }
  ponerFormato(new URLSearchParams(location.search).get("formato"), false);
  el.formato.addEventListener("click", onFormato);
  el.formato.addEventListener("keydown", onFormatoTecla);
  el.descargar.addEventListener("click", onDescargar);
  el.copiar.addEventListener("click", onCopiar);
  el.postal.addEventListener("pointermove", ladear);
  el.postal.addEventListener("pointerleave", enderezar);
}

// Revivir el viaje sobre la postal: el día, lo de ese día y el total subiendo.
// Solo en la página: la imagen sale siempre con el viaje entero.
let pelicula = null;
let revivir = null;

function pararRevivir() {
  if (!revivir) return;
  cancelAnimationFrame(revivir.frame);
  const { total, fechas, raya } = revivir;
  total.textContent = piezas.total;
  fechas.textContent = piezas.fechas;
  fechas.classList.remove("is-reviviendo");
  raya.remove();
  el.postal.classList.remove("is-reviviendo");
  revivir = null;
  el.revivir.setAttribute("aria-pressed", "false");
  el.revivirTexto.textContent = tr("revivir.boton");
}

function onRevivir() {
  if (revivir) return pararRevivir();
  const total = el.postal.querySelector(".postal__total");
  const fechas = el.postal.querySelector(".postal__fechas");
  if (!pelicula || !total || !fechas) return;
  const { to, dias } = pelicula;
  // Doce segundos el viaje entero, y cada día entre un cuarto de segundo y casi uno.
  const paso = Math.min(Math.max(12000 / dias.length, 250), 900);
  const raya = document.createElement("span");
  raya.className = "postal__avance";
  raya.setAttribute("aria-hidden", "true");
  el.postal.append(raya);
  el.postal.classList.add("is-reviviendo");
  fechas.classList.add("is-reviviendo");
  el.revivir.setAttribute("aria-pressed", "true");
  el.revivirTexto.textContent = tr("revivir.parar");
  revivir = { total, fechas, raya, frame: 0 };
  const inicio = performance.now();
  const dia = (d) => {
    const cuando = tr("revivir.dia", { n: d.n, fecha: fechaDiaRevivir(d.dia) });
    const que = d.gastado ? `+${dinero(d.gastado, to)}` : tr("revivir.nada");
    const extra = d.nota ?? (d.caro ? `${emojiCategoria(d.caro.categoria)} ${d.caro.concepto}` : null);
    return [cuando, que, extra].filter(Boolean).join(" · ");
  };
  let pintado = -1;
  const fotograma = (ahora) => {
    if (!revivir) return;
    const t = (ahora - inicio) / paso;
    const i = Math.min(Math.floor(t), dias.length - 1);
    if (i !== pintado) {
      pintado = i;
      fechas.textContent = dia(dias[i]);
      restartAnimacion(fechas, "is-dia");
    }
    // Dentro de cada día el total sube suave hasta lo que llevabas; sin movimiento, de golpe.
    const antes = i ? dias[i - 1].llevas : 0;
    const dentro = sinMovimiento.matches ? 1 : Math.min(t - i, 1);
    total.textContent = dinero(antes + (dias[i].llevas - antes) * (1 - (1 - dentro) ** 3), to);
    raya.style.setProperty("--avance", Math.min(t / dias.length, 1));
    if (t >= dias.length + 1.5) return pararRevivir();
    revivir.frame = requestAnimationFrame(fotograma);
  };
  revivir.frame = requestAnimationFrame(fotograma);
}

const fechaDiaRevivir = (iso) => fechas({ weekday: "short", day: "numeric", month: "short" }).format(new Date(`${iso}T12:00:00`)).replace(".", "");

function restartAnimacion(nodo, clase) {
  nodo.classList.remove(clase);
  void nodo.offsetWidth;
  nodo.classList.add(clase);
}

// Postal o historia. La vista se estira hasta el 9:16 con el contenido en su
// sitio, que es lo que pasa en la imagen: solo crece el fondo.
const EN_LIENZO = ["embarque", "tique"];

function ponerFormato(formato, animar = true) {
  pararRevivir();
  const antes = formatoTarjeta;
  formatoTarjeta = medidasTarjeta(formato).formato;
  // La de embarque y el tique solo son del viaje: el año no va de un sitio a otro.
  if (EN_LIENZO.includes(formatoTarjeta) && !piezas?.[formatoTarjeta]) formatoTarjeta = "postal";
  const historia = formatoTarjeta === "historia";
  const enLienzo = EN_LIENZO.includes(formatoTarjeta);
  for (const opcion of el.formato.querySelectorAll("[data-formato]")) {
    const elegida = opcion.dataset.formato === formatoTarjeta;
    opcion.setAttribute("aria-checked", String(elegida));
    opcion.tabIndex = elegida ? 0 : -1;
  }
  el.formato.dataset.elegido = formatoTarjeta;
  el.formato.classList.toggle("is-historia", historia);
  // Estas dos se ven como salen, el mismo canvas: dibujarlas dos veces en
  // HTML y en canvas acabaría con alguna diferencia.
  if (enLienzo) {
    const lienzo = dibujar(piezas);
    lienzo.className = "postal__lienzo";
    lienzo.setAttribute("role", "img");
    lienzo.setAttribute("aria-label", `${tr(formatoTarjeta === "tique" ? "resumen.tique" : "embarque.titulo")}: ${piezas.nombre}, ${piezas.total}`);
    el.postal.replaceChildren(lienzo);
  } else if (EN_LIENZO.includes(antes)) {
    pintarPostal(piezas);
  }
  el.postal.classList.toggle("postal--lienzo", enLienzo);
  el.revivir.disabled = enLienzo;
  // El tique sale a tirones, como de la impresora.
  if (formatoTarjeta === "tique" && animar && !sinMovimiento.matches) el.postal.firstElementChild.animate([
    { clipPath: "inset(0 0 100% 0)", transform: "translateY(6%)" },
    { clipPath: "inset(0 0 0 0)", transform: "none" },
  ], { duration: 900, easing: "steps(14, end)" });
  if (formatoTarjeta === "embarque" && animar && !sinMovimiento.matches) el.postal.animate([
    { transform: "translateY(-14%) rotate(-3deg)", opacity: 0 },
    { transform: "translateY(2%) rotate(0.6deg)", opacity: 1, offset: 0.7 },
    { transform: "none" },
  ], { duration: 560, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  if (!animar || sinMovimiento.matches) el.postal.classList.add("is-sin-estirar");
  el.postal.classList.toggle("postal--historia", historia);
  if (el.postal.classList.contains("is-sin-estirar")) requestAnimationFrame(() => el.postal.classList.remove("is-sin-estirar"));
}

function onFormato(event) {
  const opcion = event.target.closest("[data-formato]");
  if (opcion && opcion.dataset.formato !== formatoTarjeta) ponerFormato(opcion.dataset.formato);
}

// Con las flechas, como un grupo de radios de verdad.
function onFormatoTecla(event) {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  const opciones = [...el.formato.querySelectorAll("[data-formato]:not([hidden])")].map((o) => o.dataset.formato);
  const paso = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
  const otro = opciones[(opciones.indexOf(formatoTarjeta) + paso + opciones.length) % opciones.length];
  ponerFormato(otro);
  el.formato.querySelector(`[data-formato="${otro}"]`).focus();
}

// Solo con ratón: en el móvil el dedo la taparía, y se movería al desplazar.
// La imagen se dibuja aparte en el canvas, así que el ladeo no sale en ella.
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

function ladear(event) {
  if (event.pointerType !== "mouse" || sinMovimiento.matches) return;
  const r = el.postal.getBoundingClientRect();
  const l = ladeoPostal(event.clientX - r.left, event.clientY - r.top, r.width, r.height);
  if (!l) return;
  el.postal.classList.add("is-ladeada");
  el.postal.style.setProperty("--girar-x", `${l.girarX}deg`);
  el.postal.style.setProperty("--girar-y", `${l.girarY}deg`);
  el.postal.style.setProperty("--luz-x", `${l.luzX}%`);
  el.postal.style.setProperty("--luz-y", `${l.luzY}%`);
  // La sombra se va al lado contrario, como si la luz viniera de delante.
  el.postal.style.setProperty("--sombra-x", `${Math.round(-l.girarY * 2)}px`);
  el.postal.style.setProperty("--sombra-y", `${Math.round(18 + l.girarX * 2)}px`);
}

function enderezar() {
  el.postal.classList.remove("is-ladeada");
  el.postal.style.removeProperty("--girar-x");
  el.postal.style.removeProperty("--girar-y");
}

init();
