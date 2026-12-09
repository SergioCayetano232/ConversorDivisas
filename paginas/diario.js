// El diario del viaje para imprimir. Como la nota, lee el viaje del
// almacenamiento: por la URL solo va cuál.

const el = {
  diario: document.getElementById("diario"),
  viaje: document.getElementById("diario-viaje"),
  periodo: document.getElementById("diario-periodo"),
  total: document.getElementById("diario-total"),
  animo: document.getElementById("diario-animo"),
  dias: document.getElementById("diario-dias"),
  aparte: document.getElementById("diario-aparte"),
  aparteLista: document.getElementById("diario-aparte-lista"),
  imprimir: document.getElementById("imprimir"),
  error: document.getElementById("error"),
};

const dos = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
const hora = (ms) => new Date(ms).toLocaleTimeString(idiomaActual(), { hour: "2-digit", minute: "2-digit" });
const totales = (lista) => lista.map((t) => `${dos.format(t.total)} ${t.to}`).join(" + ");

function nodo(tag, clase, texto) {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto !== undefined) n.textContent = texto;
  return n;
}

function filaGasto(g, conHora) {
  const li = nodo("li", "diario__gasto");
  if (g.cantidad < 0) li.classList.add("is-devuelto");
  if (conHora) li.append(nodo("span", "diario__hora", hora(g.hora)));
  li.append(nodo("span", "diario__icono", emojiCategoria(g.categoria)));
  const que = nodo("span", "diario__que", g.concepto);
  if (g.corona) que.append(nodo("span", "diario__marca", " 👑"));
  if (g.vale) que.append(nodo("span", "diario__marca", g.vale === "si" ? " 👍" : " 👎"));
  if (g.nota) que.append(nodo("span", "diario__nota-gasto", g.nota));
  li.append(que);
  const cifras = nodo("span", "diario__cifras");
  cifras.append(nodo("span", "diario__valor", `${dos.format(g.valor)} ${g.to}`));
  if (g.from !== g.to) cifras.append(nodo("span", "diario__alli", `${dos.format(g.cantidad)} ${g.from}`));
  li.append(cifras);
  return li;
}

// Las fotos de los tiques, pequeñas debajo del día, como pegadas en el cuaderno.
async function fotosDelDia(gastos) {
  const con = gastos.filter((g) => g.foto);
  const figuras = await Promise.all(con.map(async (g, i) => {
    const foto = await fotos.leer(g.id).catch(() => null);
    if (!foto) return null;
    const figura = nodo("figure", "diario__foto");
    figura.style.setProperty("--giro", `${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg`);
    const img = document.createElement("img");
    img.src = URL.createObjectURL(foto);
    img.alt = g.concepto;
    figura.append(img, nodo("figcaption", null, g.concepto));
    // Sin cargar del todo, el diálogo de imprimir las saca en blanco.
    await img.decode().catch(() => {});
    return figura;
  }));
  const hay = figuras.filter(Boolean);
  if (!hay.length) return null;
  const caja = nodo("div", "diario__fotos");
  caja.append(...hay);
  return caja;
}

async function pintarDia(d, i) {
  const dia = nodo("section", "diario__dia");
  dia.style.setProperty("--i", i);
  const cabeza = nodo("header", "diario__cabeza");
  cabeza.append(nodo("span", "diario__numero", tr("diario.dia", { n: d.numero })), nodo("span", "diario__fecha", fechaLarga(d.dia)));
  if (d.animo) cabeza.append(nodo("span", "diario__animo", EMOJI_ANIMO[d.animo]));
  if (d.tramo) cabeza.append(nodo("span", "diario__tramo", `📍 ${d.tramo}`));
  dia.append(cabeza);
  if (d.nota) dia.append(nodo("p", "diario__nota", d.nota));
  if (d.gastos.length) {
    const lista = nodo("ul", "diario__gastos");
    lista.append(...d.gastos.map((g) => filaGasto(g, true)));
    dia.append(lista);
    const fotosDia = await fotosDelDia(d.gastos);
    if (fotosDia) dia.append(fotosDia);
    dia.append(nodo("p", "diario__suma", tr("diario.totalDia", { total: totales(d.totales), n: d.gastos.length })));
  } else {
    dia.append(nodo("p", "diario__nada", tr("diario.sinGastos")));
  }
  return dia;
}

async function pintar(d) {
  el.viaje.textContent = d.nombre;
  el.periodo.textContent = d.desde === d.hasta ? fechaLarga(d.desde)
    : tr("nota.periodo", { desde: fechaLarga(d.desde), hasta: fechaLarga(d.hasta) });
  el.total.textContent = tr("diario.total", { total: totales(d.totales), n: d.n, dias: d.dias.length });
  el.animo.hidden = !d.segunAnimo;
  if (d.segunAnimo) el.animo.textContent = tr("compartir.animo", { lista: d.segunAnimo.grupos.map((g) => `${EMOJI_ANIMO[g.animo]} ${dos.format(g.media)} ${d.segunAnimo.to}`).join(" · ") });
  el.dias.replaceChildren(...await Promise.all(d.dias.map(pintarDia)));
  el.aparte.hidden = !d.aparte.length;
  el.aparteLista.replaceChildren(...d.aparte.map((g) => filaGasto(g, false)));
  document.title = `${tr("diario.titulo")} · ${d.nombre}`;
  el.diario.hidden = false;
}

async function init() {
  const guardado = await chrome.storage.local.get(["idioma", "viajes", "gastosViaje", "presupuestoViaje", "categoriasPropias"]);
  ponerIdioma(idiomaElegido(guardado.idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const n of document.querySelectorAll("[data-t]")) n.textContent = tr(n.dataset.t);
  ponerCategoriasPropias(guardado.categoriasPropias);
  const id = new URLSearchParams(location.search).get("viaje");
  const conFoto = new Set(await fotos.claves().catch(() => []));
  const viaje = todosLosViajes(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje)).find((v) => v.id === id);
  const diario = diarioDelViaje(viaje, conFoto);
  if (!diario) {
    el.error.textContent = tr("diario.error");
    el.error.hidden = false;
    return;
  }
  await pintar(diario);
  el.imprimir.addEventListener("click", () => window.print());
}

init();
