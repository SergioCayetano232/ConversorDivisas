// Va en todas las webs, pero solo si diste el permiso desde el pie del popup.
// Con Alt pulsado y el ratón sobre un precio sale un globito con lo que vale en
// tu divisa. Sin Alt no lee nada ni manda nada.
(() => {
  if (window.__conversorAlt) return;
  window.__conversorAlt = true;

  const NO_MIRAR = "script, style, noscript, textarea, input, select, option, code, pre, svg, [contenteditable], conversor-precio, conversor-divisas, conversor-aviso, conversor-alt, conversor-visto";
  // Los precios partidos ("$" "49" ".99") se juntan en un bloque corto de arriba.
  const BLOQUE_MAX = 40;

  // Una etiqueta de tienda, de cartón, colgada del precio por un hilo que entra
  // por su ojal. Al salir se balancea hacia donde venía el ratón y se para.
  const CSS = `
    :host { all: initial; }

    .colgante {
      --carton: #F1E2BC;
      --tinta: #5B3F10;
      --tenue: rgba(91, 63, 16, 0.62);
      --hilo: #A07B3C;
      --ojal: #C9A766;

      position: fixed;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform-origin: 50% 0;
      filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.22));
      pointer-events: none;
    }

    .colgante[hidden] { display: none; }

    .hilo {
      position: relative;
      z-index: 1;
      width: 1px;
      height: 18px;
      margin-bottom: -7px;
      background: var(--hilo);
    }

    .etiqueta {
      display: inline-flex;
      align-items: baseline;
      gap: 0.35em;
      padding: 14px 10px 6px;
      font: 600 13px/1.2 ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", Menlo, monospace;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      color: var(--tinta);
      background:
        radial-gradient(circle at 50% 7px, transparent 2.6px, var(--ojal) 2.7px 4.2px, transparent 4.3px),
        linear-gradient(170deg, rgba(255, 255, 255, 0.35), transparent 60%),
        var(--carton);
      clip-path: polygon(0 9px, 9px 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);
      -webkit-mask: radial-gradient(circle at 50% 7px, transparent 2.4px, #000 2.7px);
      mask: radial-gradient(circle at 50% 7px, transparent 2.4px, #000 2.7px);
    }

    /* Sin sitio debajo, va encima: el ojal abajo y el hilo bajando al precio. */
    .colgante.is-arriba { flex-direction: column-reverse; transform-origin: 50% 100%; }
    .is-arriba .hilo { margin: -7px 0 0; }
    .is-arriba .etiqueta {
      padding: 6px 10px 14px;
      background:
        radial-gradient(circle at 50% calc(100% - 7px), transparent 2.6px, var(--ojal) 2.7px 4.2px, transparent 4.3px),
        linear-gradient(170deg, rgba(255, 255, 255, 0.35), transparent 60%),
        var(--carton);
      clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 9px 100%, 0 calc(100% - 9px));
      -webkit-mask: radial-gradient(circle at 50% calc(100% - 7px), transparent 2.4px, #000 2.7px);
      mask: radial-gradient(circle at 50% calc(100% - 7px), transparent 2.4px, #000 2.7px);
    }

    .aprox, .divisa { font-weight: 500; color: var(--tenue); }

    @media (prefers-color-scheme: dark) {
      .colgante {
        --carton: #DCC28A;
        --tinta: #3A2706;
        --tenue: rgba(58, 39, 6, 0.65);
        --hilo: rgba(232, 183, 92, 0.75);
        --ojal: #B8944F;
        filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.5));
      }
    }
  `;

  // Por cada trozo de texto, lo que ya dijo el background: dónde hay precios y
  // los ya convertidos. Así, moviendo el ratón por encima, no pregunta más.
  const vistos = new WeakMap();
  let alt = false;
  let raton = null;
  let enCola = false;
  let preguntando = false;
  let otraVez = false;
  let enseñado = false;
  let apagado = false;
  let globo = null;

  function crearGlobo() {
    const host = document.createElement("conversor-alt");
    const sombra = host.attachShadow({ mode: "closed" });
    sombra.innerHTML = `<style>${CSS}</style><div class="colgante" role="tooltip" hidden><span class="hilo"></span><div class="etiqueta"><span class="aprox">≈</span><span class="valor"></span><span class="divisa"></span></div></div>`;
    document.documentElement.append(host);
    return { host, caja: sombra.querySelector(".colgante"), valor: sombra.querySelector(".valor"), divisa: sombra.querySelector(".divisa") };
  }

  function textoEn(x, y) {
    let nodo, offset;
    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(x, y);
      [nodo, offset] = [pos?.offsetNode, pos?.offset];
    } else {
      const rango = document.caretRangeFromPoint?.(x, y);
      [nodo, offset] = [rango?.startContainer, rango?.startOffset];
    }
    if (nodo?.nodeType !== Node.TEXT_NODE || !nodo.parentElement || nodo.parentElement.closest(NO_MIRAR)) return null;
    // El cursor de texto sale del más cercano aunque el ratón esté en un hueco.
    const rango = document.createRange();
    rango.selectNodeContents(nodo);
    const encima = [...rango.getClientRects()].some((c) => x >= c.left - 2 && x <= c.right + 2 && y >= c.top - 2 && y <= c.bottom + 2);
    return encima ? { nodo, offset } : null;
  }

  function bloquesDe(nodo) {
    const bloques = [];
    let caja = nodo.parentElement;
    let antes = nodo.data.trim();
    while (caja && bloques.length < 3) {
      const texto = caja.textContent.trim();
      if (texto.length > BLOQUE_MAX) break;
      if (texto !== antes) bloques.push(texto);
      antes = texto;
      caja = caja.parentElement;
    }
    return bloques;
  }

  // Con el bloque, la etiqueta cuelga de la caja de arriba que hizo de precio.
  function cajaDe(nodo, r) {
    if (r.bloque == null) {
      const rango = document.createRange();
      rango.setStart(nodo, Math.min(r.inicio, nodo.length));
      rango.setEnd(nodo, Math.min(r.fin, nodo.length));
      return rango.getBoundingClientRect();
    }
    let caja = nodo.parentElement;
    let antes = nodo.data.trim();
    let cuenta = -1;
    while (caja) {
      const texto = caja.textContent.trim();
      if (texto !== antes && ++cuenta === r.bloque) break;
      antes = texto;
      caja = caja.parentElement;
    }
    // Lo que ocupa su texto, no la caja: un <p> va de lado a lado.
    const rango = document.createRange();
    rango.selectNodeContents(caja ?? nodo.parentElement);
    return rango.getBoundingClientRect();
  }

  // El balanceo, cada vez menos, hacia donde venía el ratón. Solo al colgar
  // una etiqueta nueva: moviendo el ratón por el mismo precio se queda quieta.
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  let colgado = null;
  let empuje = 1;

  function balancear(caja) {
    if (sinMovimiento.matches || !caja.animate) return;
    const grados = Math.max(-16, Math.min(16, empuje * 12));
    caja.animate([1, -0.55, 0.3, -0.15, 0.06, 0].map((f) => ({ rotate: `${(grados * f).toFixed(1)}deg` })),
      { duration: 1500, easing: "ease-in-out" });
  }

  function enseñar(nodo, r) {
    globo ??= crearGlobo();
    if (!globo.host.isConnected) document.documentElement.append(globo.host);
    globo.valor.textContent = r.texto;
    globo.divisa.textContent = r.to;
    const caja = globo.caja;
    const nuevo = caja.hidden || colgado?.nodo !== nodo || colgado?.inicio !== r.inicio;
    colgado = { nodo, inicio: r.inicio };
    caja.hidden = false;
    // Colgando debajo del precio; si no cabe, encima. Y sin salirse por los lados.
    const precio = cajaDe(nodo, r);
    const { width, height } = caja.getBoundingClientRect();
    const izquierda = Math.min(Math.max(precio.left + precio.width / 2 - width / 2, 4), innerWidth - width - 4);
    const debajo = precio.bottom + 1 + height <= innerHeight - 4;
    caja.classList.toggle("is-arriba", !debajo);
    caja.style.left = `${izquierda}px`;
    caja.style.top = `${debajo ? precio.bottom + 1 : precio.top - height - 1}px`;
    if (nuevo) balancear(caja);
    enseñado = true;
  }

  function ocultar() {
    if (globo) globo.caja.hidden = true;
  }

  function apagar() {
    apagado = true;
    ocultar();
    globo?.host.remove();
    removeEventListener("keydown", onTecla, true);
    removeEventListener("keyup", onSoltar, true);
    removeEventListener("mousemove", onRaton, true);
    removeEventListener("scroll", onScroll, true);
    removeEventListener("blur", onFuera);
  }

  function vigente(nodo) {
    const visto = vistos.get(nodo);
    return visto && visto.data === nodo.data ? visto : null;
  }

  function mirar() {
    enCola = false;
    if (!alt || !raton || apagado) return ocultar();
    const sitio = textoEn(raton.x, raton.y);
    if (!sitio) return ocultar();
    const { nodo, offset } = sitio;
    const visto = vigente(nodo);
    if (visto) {
      const hecho = visto.hechos.find((h) => offset >= h.inicio && offset <= h.fin);
      if (hecho) return hecho.texto ? enseñar(nodo, hecho) : ocultar();
      const falta = visto.rangos.some(([i, f]) => offset >= i && offset <= f) || (visto.rangos.length === 0 && !visto.bloquesVistos);
      if (!falta) return ocultar();
    }
    preguntar(nodo, offset);
  }

  async function preguntar(nodo, offset) {
    if (preguntando) {
      otraVez = true;
      return;
    }
    preguntando = true;
    try {
      const r = await chrome.runtime.sendMessage({ tipo: "mirarAlt", texto: nodo.data, offset, bloques: bloquesDe(nodo), url: location.href });
      if (r?.apagado) return apagar();
      if (!Array.isArray(r?.rangos)) return;
      const visto = vigente(nodo) ?? { data: nodo.data, rangos: r.rangos, hechos: [], bloquesVistos: false };
      if (r.rangos.length === 0) visto.bloquesVistos = true;
      if (r.inicio != null) visto.hechos.push(r);
      vistos.set(nodo, visto);
      otraVez = true;
    } catch (error) {
      // Si la extensión se ha recargado, esta copia ya no puede hablar con ella.
      return apagar();
    } finally {
      preguntando = false;
    }
    if (otraVez) {
      otraVez = false;
      mirar();
    }
  }

  function enCuantoPuedas() {
    if (enCola) return;
    enCola = true;
    requestAnimationFrame(mirar);
  }

  function onTecla(event) {
    if (event.key !== "Alt" || event.repeat) return;
    alt = true;
    enseñado = false;
    enCuantoPuedas();
  }

  function onSoltar(event) {
    if (event.key !== "Alt") return;
    alt = false;
    ocultar();
    // En Windows, soltar Alt lleva el foco al menú de Chrome: si lo usaste para mirar un precio, no.
    if (enseñado) event.preventDefault();
  }

  function onRaton(event) {
    if (raton && event.clientX !== raton.x) empuje = Math.max(-1.4, Math.min(1.4, (event.clientX - raton.x) / 12));
    raton = { x: event.clientX, y: event.clientY };
    alt = event.altKey;
    if (alt) enCuantoPuedas();
    else ocultar();
  }

  function onScroll() {
    if (alt) enCuantoPuedas();
    else ocultar();
  }

  function onFuera() {
    alt = false;
    ocultar();
  }

  // Al volver a un producto que ya convertiste, si ha cambiado lo que te cuesta.
  const CSS_VISTO = `
    :host { all: initial; }

    .visto {
      --tono: #4EA96B;
      --fondo: rgba(11, 14, 19, 0.92);
      --texto: #E6EDF3;
      --sheen: rgba(255, 255, 255, 0.12);

      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 2147483647;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      box-sizing: border-box;
      max-width: min(340px, calc(100vw - 32px));
      padding: 9px 8px 9px 12px;
      font: 500 12px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
      font-variant-numeric: tabular-nums;
      color: var(--texto);
      background: var(--fondo);
      backdrop-filter: blur(12px) saturate(180%);
      -webkit-backdrop-filter: blur(12px) saturate(180%);
      border: 1px solid color-mix(in srgb, var(--tono) 45%, transparent);
      border-left: 3px solid var(--tono);
      border-radius: 6px 12px 12px 6px;
      box-shadow: inset 0 1px 0 var(--sheen), 0 8px 24px rgba(0, 0, 0, 0.25);
      animation: subir 420ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
    }

    .visto[data-tono="caro"] { --tono: #E5534B; }
    .visto.is-saliendo { animation: bajar 220ms ease-in forwards; }
    .texto { flex: 1; }

    .cerrar {
      all: unset;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      font-size: 11px;
      color: inherit;
      opacity: 0.6;
      cursor: pointer;
    }

    .cerrar:hover { opacity: 1; background: rgba(127, 127, 127, 0.2); }
    .cerrar:focus-visible { outline: 2px solid var(--tono); outline-offset: 1px; }

    @keyframes subir {
      from { opacity: 0; transform: translateY(12px); }
    }

    @keyframes bajar {
      to { opacity: 0; transform: translateY(12px); }
    }

    @media (prefers-color-scheme: light) {
      .visto {
        --tono: #2E8A4E;
        --fondo: rgba(255, 252, 246, 0.96);
        --texto: #1A1D23;
        --sheen: rgba(255, 255, 255, 0.9);
      }
      .visto[data-tono="caro"] { --tono: #C7372F; }
    }

    @media (prefers-reduced-motion: reduce) {
      .visto, .visto.is-saliendo { animation: none; }
    }
  `;
  // Se va sola, salvo con el ratón encima, que entonces la estás leyendo.
  const VISTO_MS = 15000;

  function enseñarVisto({ visto, cerrar }) {
    const host = document.createElement("conversor-visto");
    const sombra = host.attachShadow({ mode: "closed" });
    sombra.innerHTML = `<style>${CSS_VISTO}</style><div class="visto" role="status"><span class="texto"></span><button class="cerrar" type="button">✕</button></div>`;
    const caja = sombra.querySelector(".visto");
    caja.dataset.tono = visto.tono;
    sombra.querySelector(".texto").textContent = visto.texto;
    const boton = sombra.querySelector(".cerrar");
    boton.setAttribute("aria-label", cerrar);
    let temporizador = null;
    const quitar = () => {
      clearTimeout(temporizador);
      caja.classList.add("is-saliendo");
      setTimeout(() => host.remove(), 230);
    };
    const esperar = () => {
      clearTimeout(temporizador);
      temporizador = setTimeout(quitar, VISTO_MS);
    };
    boton.addEventListener("click", quitar);
    caja.addEventListener("mouseenter", () => clearTimeout(temporizador));
    caja.addEventListener("mouseleave", esperar);
    document.documentElement.append(host);
    esperar();
  }

  async function mirarVisto() {
    try {
      const r = await chrome.runtime.sendMessage({ tipo: "mirarVisto", url: location.href });
      if (r?.apagado) return apagar();
      if (r?.visto) enseñarVisto(r);
    } catch (error) {
      // Sin la extensión al otro lado (recargada, por ejemplo) no hay nada que decir.
    }
  }

  // Solo la página de arriba: los iframes de anuncios no son el producto.
  if (window.top === window) mirarVisto();

  addEventListener("keydown", onTecla, true);
  addEventListener("keyup", onSoltar, true);
  addEventListener("mousemove", onRaton, { capture: true, passive: true });
  addEventListener("scroll", onScroll, { capture: true, passive: true });
  addEventListener("blur", onFuera);
})();
