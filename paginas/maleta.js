// La lista de la maleta en papel, para ir tachando con boli mientras la haces.
// Es la misma que la del popup: el viaje llega por la URL y la divisa de
// arriba también, que sin tramos ni gastos es la que dice adónde vas.

const el = {
  hoja: document.getElementById("hoja"),
  destino: document.getElementById("hoja-destino"),
  periodo: document.getElementById("hoja-periodo"),
  lista: document.getElementById("hoja-lista"),
  pie: document.getElementById("hoja-pie"),
  imprimir: document.getElementById("imprimir"),
  error: document.getElementById("error"),
};

function pintar(hoja) {
  const pais = nombreDeDestino(hoja.destino) || `${banderaDivisa(hoja.destino)} ${nombreDe(hoja.destino)}`;
  el.destino.textContent = tr("maleta.titulo", { destino: pais });
  el.periodo.textContent = hoja.hasta && hoja.hasta !== hoja.desde
    ? tr("nota.periodo", { desde: fechaLarga(hoja.desde), hasta: fechaLarga(hoja.hasta) })
    : fechaLarga(hoja.desde);
  el.lista.replaceChildren(...hoja.cosas.map((c, i) => {
    const li = document.createElement("li");
    li.className = "hoja__cosa";
    li.classList.toggle("is-hecha", c.hecha);
    li.classList.toggle("is-mia", c.mia);
    li.style.setProperty("--i", i);
    li.textContent = c.texto;
    return li;
  }));
  el.pie.textContent = tr("hojaMaleta.cuenta", { hechas: hoja.hechas, total: hoja.cosas.length, hoy: fechaLarga(hoy()) });
  el.hoja.hidden = false;
}

async function init() {
  const guardado = await chrome.storage.local.get(["idioma", "viajes", "gastosViaje", "presupuestoViaje", "pasaporteCaduca"]);
  ponerIdioma(idiomaElegido(guardado.idioma, chrome.i18n.getUILanguage()));
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  document.title = `ConversorDivisas · ${tr("hojaMaleta.titulo")}`;
  const params = new URLSearchParams(location.search);
  const viaje = todosLosViajes(leerViajes(guardado.viajes, guardado.gastosViaje, guardado.presupuestoViaje)).find((v) => v.id === params.get("viaje"));
  const from = isValidCode(params.get("from")) ? params.get("from") : null;
  const hoja = viaje ? hojaMaleta(viaje, { from, caduca: esIso(guardado.pasaporteCaduca) ? guardado.pasaporteCaduca : null }) : null;
  if (!hoja) {
    el.error.textContent = tr("hojaMaleta.error");
    el.error.hidden = false;
    return;
  }
  pintar(hoja);
  el.imprimir.addEventListener("click", () => window.print());
  // Que se vea la lista antes de que el diálogo la tape.
  setTimeout(() => window.print(), 700);
}

init();
