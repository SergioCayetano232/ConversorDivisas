// Se inyecta al usar «Convertir los precios de la página», detrás de los trozos de logica/.
// No toco el texto de la web: cada precio lleva al lado su pastilla, y quitarlas
// deja la página como estaba. Partir los nodos de texto rompía las webs en React.
(() => {
  if (window.__conversorPrecios) return;

  // Con más que esto ya no es una tienda, es un listado entero, y pintarlo todo
  // se nota al hacer scroll.
  const MAX = 400;
  // En amazon.com.mx el "$" son pesos.
  const WEB = divisaDeLaWeb(location.href);
  const NO_MIRAR = "script, style, noscript, textarea, input, select, option, code, pre, svg, [contenteditable], conversor-precio, conversor-divisas, conversor-aviso";

  const CSS_PASTILLA = `
    :host { all: initial; }

    .pastilla {
      --fondo: rgba(11, 14, 19, 0.88);
      --texto: #E8B75C;
      --borde: rgba(232, 183, 92, 0.4);
      --sheen: rgba(255, 255, 255, 0.12);

      display: inline-grid;
      padding: 0.18em 0.55em 0.2em;
      font: 600 1em/1.15 ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", Menlo, monospace;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      color: var(--texto);
      background: var(--fondo);
      backdrop-filter: blur(12px) saturate(180%);
      -webkit-backdrop-filter: blur(12px) saturate(180%);
      border: 1px solid var(--borde);
      border-radius: 999px;
      box-shadow: inset 0 1px 0 var(--sheen), 0 2px 8px rgba(0, 0, 0, 0.18);
      cursor: help;
      animation: entrar 420ms cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
      animation-delay: calc(var(--i, 0) * 45ms);
      transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
      perspective: 240px;
    }

    /* Sale con el precio de la web y se da la vuelta hasta el convertido, como
       los carteles de los aeropuertos. Las dos caras van en la misma celda. */
    .cara, .cruz {
      grid-area: 1 / 1;
      display: inline-flex;
      align-items: baseline;
      justify-content: center;
      gap: 0.3em;
      backface-visibility: hidden;
      animation: 480ms cubic-bezier(0.34, 1.3, 0.64, 1) forwards;
      animation-delay: calc(320ms + var(--i, 0) * 45ms);
    }

    .cara {
      font-weight: 500;
      opacity: 0.65;
      animation-name: cara-gira;
    }

    .cruz {
      transform: rotateX(180deg);
      animation-name: cruz-gira;
    }

    @keyframes cara-gira {
      to { transform: rotateX(-180deg); }
    }

    @keyframes cruz-gira {
      to { transform: rotateX(0deg); }
    }

    @media (prefers-color-scheme: light) {
      .pastilla {
        --fondo: rgba(255, 250, 240, 0.92);
        --texto: #8A5F10;
        --borde: rgba(154, 107, 20, 0.35);
        --sheen: rgba(255, 255, 255, 0.9);
      }
    }

    .pastilla:hover { transform: translateY(-1px) scale(1.04); }

    .casi { opacity: 0.6; font-weight: 500; }

    /* A la que te lleva el aviso: se enciende y suelta dos ondas. */
    .pastilla.is-elegida {
      --borde: var(--texto);
      animation: elegida 900ms cubic-bezier(0.34, 1.56, 0.64, 1) 2;
    }

    @keyframes elegida {
      0% { transform: scale(1); box-shadow: 0 0 0 0 var(--texto); }
      30% { transform: scale(1.28); }
      100% { transform: scale(1); box-shadow: 0 0 0 16px transparent; }
    }

    /* El globo va en la capa de arriba (popover): dentro de la tienda, cualquier
       caja con overflow: hidden lo cortaba. Lo coloca el JS. */
    .globo {
      --fondo: rgba(11, 14, 19, 0.9);
      --texto: #E6EDF3;
      --tenue: #8B949E;
      --dorado: #E8B75C;
      --borde: rgba(232, 183, 92, 0.35);
      --sheen: rgba(255, 255, 255, 0.12);

      position: fixed;
      inset: auto;
      margin: 0;
      padding: 7px 10px 8px;
      display: none;
      gap: 6px;
      font: 500 12px/1.35 ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", Menlo, monospace;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      color: var(--texto);
      background: var(--fondo);
      backdrop-filter: blur(16px) saturate(180%);
      -webkit-backdrop-filter: blur(16px) saturate(180%);
      border: 1px solid var(--borde);
      border-radius: 12px;
      box-shadow: inset 0 1px 0 var(--sheen), 0 10px 30px rgba(0, 0, 0, 0.35);
      pointer-events: none;
      transform-origin: 50% 100%;
    }

    .globo.is-abajo { transform-origin: 50% 0; }

    .globo:popover-open {
      display: grid;
      animation: globo-entra 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @media (prefers-color-scheme: light) {
      .globo {
        --fondo: rgba(255, 252, 245, 0.94);
        --texto: #1A1D23;
        --tenue: #6B7280;
        --dorado: #8A5F10;
        --borde: rgba(154, 107, 20, 0.3);
        --sheen: rgba(255, 255, 255, 0.9);
        box-shadow: inset 0 1px 0 var(--sheen), 0 10px 30px rgba(60, 50, 30, 0.18);
      }
    }

    .globo__de { color: var(--tenue); }
    .globo__flecha { margin: 0 0.4em; color: var(--dorado); opacity: 0.7; }
    .globo__a { font-weight: 700; color: var(--dorado); }
    .globo__tasa { display: block; margin-top: 1px; font-size: 10px; color: var(--tenue); }

    @keyframes globo-entra {
      from { opacity: 0; transform: translateY(4px) scale(0.9); filter: blur(3px); }
    }

    .pastilla.is-esperando,
    .is-esperando .cara,
    .is-esperando .cruz { animation-play-state: paused; }

    .pastilla.is-saliendo { animation: salir 200ms ease-in forwards; }

    @keyframes entrar {
      from { opacity: 0; transform: translateY(3px) scale(0.6); }
    }

    @keyframes salir {
      to { opacity: 0; transform: scale(0.7); }
    }

    @media (prefers-reduced-motion: reduce) {
      * { animation-duration: 0.01ms !important; animation-delay: 0s !important; transition-duration: 0.01ms !important; }
    }
  `;

  const CSS_AVISO = `
    :host { all: initial; }

    .aviso {
      --fondo: rgba(18, 22, 29, 0.78);
      --texto: #E6EDF3;
      --tenue: #8B949E;
      --dorado: #E8B75C;
      --dorado-glow: rgba(232, 183, 92, 0.3);
      --dorado-ghost: rgba(232, 183, 92, 0.12);
      --dorado-dim: rgba(232, 183, 92, 0.45);
      --borde: rgba(255, 255, 255, 0.12);
      --sheen: rgba(255, 255, 255, 0.14);
      --cinabrio: #E5534B;

      position: relative;
      isolation: isolate;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 10px 10px 14px;
      font: 13px/1.4 system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      color: var(--texto);
      background: var(--fondo);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid var(--borde);
      border-radius: 14px;
      box-shadow: inset 0 1px 0 var(--sheen), 0 18px 48px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3);
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      animation: subir 480ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
    }

    @media (prefers-color-scheme: light) {
      .aviso {
        --fondo: rgba(255, 255, 255, 0.82);
        --texto: #1A1D23;
        --tenue: #6B7280;
        --dorado: #9A6B14;
        --dorado-glow: rgba(154, 107, 20, 0.22);
        --dorado-ghost: rgba(154, 107, 20, 0.1);
        --dorado-dim: rgba(154, 107, 20, 0.4);
        --borde: rgba(0, 0, 0, 0.1);
        --sheen: rgba(255, 255, 255, 0.9);
      }
    }

    /* Las manchas y el grano del popup, en pequeño. */
    .aviso::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(160px circle at 0% 0%, var(--dorado-glow), transparent 70%),
        radial-gradient(140px circle at 100% 120%, rgba(96, 134, 224, 0.2), transparent 70%);
    }

    .aviso::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: 0.05;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .punto {
      flex-shrink: 0;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--dorado);
      box-shadow: 0 0 8px var(--dorado-glow);
      animation: respirar 2.4s ease-in-out infinite;
    }

    .is-nada .punto { background: var(--tenue); box-shadow: none; animation: none; }
    .is-error .punto { background: var(--cinabrio); box-shadow: 0 0 8px var(--cinabrio); animation: none; }

    @keyframes respirar {
      50% { transform: scale(0.7); opacity: 0.6; }
    }

    .textos { display: flex; flex-direction: column; min-width: 0; }

    .mensaje { font-weight: 600; white-space: nowrap; }
    .cuantos { display: inline-block; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; color: var(--dorado); }
    .cuantos.is-sube { animation: subir-cifra 420ms cubic-bezier(0.34, 1.56, 0.64, 1); }

    @keyframes subir-cifra {
      from { opacity: 0.3; transform: translateY(6px) scale(1.3); }
    }

    .pista { font-size: 11px; color: var(--tenue); white-space: nowrap; }
    .pista:empty { display: none; }

    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }

    /* El más barato, en su línea debajo del mensaje. */
    .barato {
      align-self: flex-start;
      margin: 5px 0 3px;
      padding: 3px 9px;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      color: var(--dorado);
      background: var(--dorado-ghost);
      border: 1px solid var(--dorado-dim);
      border-radius: 999px;
      transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 180ms ease;
    }

    .barato[hidden] { display: none; }
    .barato:hover { transform: translateY(-1px); box-shadow: 0 4px 14px var(--dorado-glow); }
    .barato:active { transform: scale(0.95); }

    .quitar {
      flex-shrink: 0;
      padding: 4px 10px;
      background: transparent;
      border: 1px solid var(--borde);
      border-radius: 8px;
      color: var(--tenue);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      transition: color 180ms ease, border-color 180ms ease, background-color 180ms ease,
        transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .quitar:hover { color: var(--dorado); border-color: var(--dorado-dim); background: var(--dorado-ghost); }
    .quitar:active { transform: scale(0.92); }
    .is-nada .quitar, .is-error .quitar { display: none; }

    .cerrar {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 22px;
      height: 22px;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      color: var(--tenue);
      font-size: 13px;
      line-height: 1;
      transition: color 180ms ease, background-color 180ms ease, transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .cerrar:hover { color: var(--dorado); background: var(--dorado-ghost); transform: rotate(90deg); }

    .barato:focus-visible,
    .quitar:focus-visible,
    .cerrar:focus-visible {
      outline: 2px solid var(--dorado);
      outline-offset: 2px;
    }

    /* La barrita de abajo dice cuánto le queda al aviso. */
    .tiempo {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 2px;
      width: 100%;
      background: linear-gradient(90deg, transparent, var(--dorado));
      transform-origin: left;
      animation: gastar var(--dura, 6s) linear forwards;
    }

    .aviso:hover .tiempo { animation-play-state: paused; }

    @keyframes gastar { to { transform: scaleX(0); } }

    .is-nada, .is-error { animation: subir 480ms cubic-bezier(0.34, 1.56, 0.64, 1) both, temblar 420ms ease 200ms; }

    @keyframes temblar {
      20% { translate: -4px 0; }
      40% { translate: 4px 0; }
      60% { translate: -2px 0; }
      80% { translate: 2px 0; }
    }

    .aviso.is-saliendo { animation: bajar 220ms ease-in forwards; }

    @keyframes subir {
      from { opacity: 0; transform: translateY(16px) scale(0.94); filter: blur(4px); }
    }

    @keyframes bajar {
      to { opacity: 0; transform: translateY(10px) scale(0.96); }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
      .tiempo { display: none; }
    }
  `;

  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  let hallados = [];
  let pastillas = [];
  let aviso = null;
  let cierreAviso = null;
  // Para lo que llegue después (scroll infinito, "ver más"): las tasas que ya
  // tengo, qué tiene ya su pastilla y lo que falta por mirar.
  let ultimo = null;
  let hechos = new WeakSet();
  let totalPrecios = 0;
  let observador = null;
  let porMirar = [];
  let esperaId = null;
  // Cada pastilla espera quieta, sin verse, a que llegues a ella: las de abajo
  // salen al bajar, una detrás de otra, y no mientras estaban fuera de la vista.
  let asomando = null;
  // Para ir al más barato: cada precio con su pastilla, y por los que ya pasaste.
  let valores = [];
  let visitados = new Set();

  // Lo que no se ve no lo convierto. Amazon, por ejemplo, repite cada precio en
  // un span de 1x1 px para los lectores de pantalla.
  function seVe(elemento) {
    const r = elemento.getBoundingClientRect();
    return r.width > 2 && r.height > 2 && getComputedStyle(elemento).visibility !== "hidden";
  }

  // Los precios partidos en varias etiquetas ("$" "49" "." "99"). Subo desde la
  // cifra suelta hasta tres niveles, mientras el texto sea corto, y me quedo con
  // la primera etiqueta que lo tenga entero.
  function precioPartido(nodo) {
    let el = nodo.parentElement;
    for (let nivel = 0; nivel < 3 && el && el !== document.body; nivel++, el = el.parentElement) {
      if (el.textContent.length > 30) return null;
      if (el.childElementCount === 0) continue;
      // Con <sup> los céntimos van sin coma ("49<sup>99</sup>") y leería 4999.
      if (el.querySelector("sup")) return null;
      const precio = precioEntero(el.textContent, WEB);
      if (precio) return { el, precio };
    }
    return null;
  }

  function buscar(raiz = document.body, cupo = MAX) {
    const encontrados = [];
    const partidos = new Map();
    const paseo = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let nodo = paseo.nextNode(); nodo && encontrados.length + partidos.size < cupo; nodo = paseo.nextNode()) {
      if (!/\d/.test(nodo.data)) continue;
      const padre = nodo.parentElement;
      if (!padre || padre.closest(NO_MIRAR)) continue;
      // "$49" seguido de <sup>99</sup> parece un precio entero y no lo es.
      if (nodo.nextSibling?.nodeName === "SUP") continue;
      const precios = buscarPrecios(nodo.data, WEB);
      if (precios.length) {
        if (seVe(padre)) encontrados.push({ despues: nodo, precios });
        continue;
      }
      const partido = precioPartido(nodo);
      if (partido && !partidos.has(partido.el) && seVe(partido.el)) {
        partidos.set(partido.el, { despues: partido.el, precios: [partido.precio] });
      }
    }
    // Si un trozo ya tenía su precio completo dentro, ese manda.
    const sueltos = [...partidos.values()].filter((p) => !encontrados.some((e) => p.despues.contains(e.despues)));
    return [...encontrados, ...sueltos];
  }

  function quitar() {
    clearTimeout(cierreAviso);
    dejarDeVigilar();
    const fuera = pastillas;
    pastillas = [];
    hallados = [];
    hechos = new WeakSet();
    totalPrecios = 0;
    valores = [];
    visitados = new Set();
    asomando?.disconnect();
    asomando = null;
    for (const host of fuera) {
      const pastilla = host.shadowRoot.querySelector(".pastilla");
      // La que aún no habías visto no tiene nada que despedir.
      if (sinMovimiento.matches || !host.isConnected || pastilla.classList.contains("is-esperando")) host.remove();
      else {
        pastilla.classList.add("is-saliendo");
        pastilla.addEventListener("animationend", () => host.remove(), { once: true });
      }
    }
    cerrarAviso();
  }

  // Si ya había pastillas las quito y no devuelvo nada: el menú hace de
  // interruptor. Si no, digo qué divisas hay para que me pidan sus tasas.
  function alternar() {
    if (pastillas.length) {
      quitar();
      return null;
    }
    hallados = buscar();
    const divisas = new Set(hallados.flatMap((h) => h.precios.map((p) => p.divisa)));
    return { total: hallados.length, divisas: [...divisas] };
  }

  function crearGlobo(convertidos, formato, formatoTasa) {
    const globo = document.createElement("div");
    globo.className = "globo";
    globo.id = "globo";
    globo.popover = "manual";
    globo.setAttribute("role", "tooltip");
    for (const p of convertidos) {
      const linea = document.createElement("div");
      const de = document.createElement("span");
      de.className = "globo__de";
      de.textContent = `${formato.format(p.cantidad)} ${p.divisa}`;
      const flecha = document.createElement("span");
      flecha.className = "globo__flecha";
      flecha.textContent = "→";
      const a = document.createElement("span");
      a.className = "globo__a";
      a.textContent = `${formato.format(p.cantidad * p.rate)} ${p.to}`;
      const tasa = document.createElement("span");
      tasa.className = "globo__tasa";
      tasa.textContent = `1 ${p.divisa} = ${formatoTasa.format(p.rate)} ${p.to}`;
      linea.append(de, flecha, a, tasa);
      globo.append(linea);
    }
    return globo;
  }

  // Encima de la pastilla y centrado; si no cabe arriba, debajo. Sin salirse
  // por los lados.
  let globoAbierto = null;
  // Va fijo en la pantalla: con el scroll se quedaría flotando lejos de su precio.
  addEventListener("scroll", () => globoAbierto?.hidePopover(), { passive: true, capture: true });

  function abrirGlobo(pastilla, globo) {
    globoAbierto = globo;
    globo.showPopover();
    const r = pastilla.getBoundingClientRect();
    // offsetWidth y no getBoundingClientRect: recién abierto entra encogido y
    // con eso medía de menos y se salía por la derecha.
    const width = globo.offsetWidth;
    const height = globo.offsetHeight;
    const abajo = r.top - height - 8 < 4;
    const left = Math.min(Math.max(r.left + r.width / 2 - width / 2, 6), document.documentElement.clientWidth - width - 6);
    globo.classList.toggle("is-abajo", abajo);
    globo.style.left = `${left}px`;
    globo.style.top = `${abajo ? r.bottom + 8 : r.top - height - 8}px`;
  }

  // Las que asoman a la vez, de arriba abajo y de izquierda a derecha.
  function soltarPastillas(vistas) {
    vistas.sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left).forEach(({ host }, n) => {
      const pastilla = host.shadowRoot?.querySelector(".pastilla");
      pastilla?.style.setProperty("--i", Math.min(n, 12));
      pastilla?.classList.remove("is-esperando");
    });
  }

  // Las que ya están a la vista salen ya, con una sola lectura de posiciones:
  // esperar al primer aviso del observador las retrasaba. Las demás, al llegar.
  function asomar(hosts) {
    asomando ??= new IntersectionObserver((entradas) => {
      const vistas = entradas.filter((e) => e.isIntersecting);
      for (const e of vistas) asomando.unobserve(e.target);
      soltarPastillas(vistas.map((e) => ({ host: e.target, rect: e.boundingClientRect })));
    }, { rootMargin: "0px 0px -6% 0px" });
    const alto = innerHeight * 0.94;
    const conSitio = hosts.map((host) => ({ host, rect: host.getBoundingClientRect() }));
    const ya = conSitio.filter(({ rect }) => rect.bottom > 0 && rect.top < alto && rect.right > 0 && rect.left < innerWidth && rect.width > 0);
    soltarPastillas(ya);
    const vistas = new Set(ya.map((v) => v.host));
    for (const { host } of conSitio) if (!vistas.has(host)) asomando.observe(host);
  }

  function ponerPastillas(lista, { tasas, locale }) {
    // Siempre con los miles: en español Intl deja "1467,61" sin punto.
    const formato = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });
    const formatoTasa = new Intl.NumberFormat(locale, { minimumFractionDigits: 4, maximumFractionDigits: 4 });
    const destinos = new Set();
    const nuevas = [];
    let total = 0;

    for (const { despues, precios } of lista) {
      if (!despues.isConnected || hechos.has(despues) || pastillas.length >= MAX) continue;
      const convertidos = precios
        .map((p) => ({ ...p, ...tasas[p.divisa] }))
        .filter((p) => p.rate && p.to !== p.divisa);
      if (convertidos.length === 0) continue;

      const host = document.createElement("conversor-precio");
      host.style.cssText = "all: initial; display: inline-block; font-size: 0.78em; margin: 0 0.35em; vertical-align: 0.1em; line-height: 1;";
      const raiz = host.attachShadow({ mode: "open" });
      const pastilla = document.createElement("span");
      pastilla.className = "pastilla is-esperando";
      const cara = document.createElement("span");
      cara.className = "cara";
      cara.setAttribute("aria-hidden", "true");
      cara.textContent = convertidos.map((p) => `${formato.format(p.cantidad)} ${p.divisa}`).join(" · ");
      const cruz = document.createElement("span");
      cruz.className = "cruz";
      const casi = document.createElement("span");
      casi.className = "casi";
      casi.textContent = "≈";
      const cifras = document.createElement("span");
      cifras.textContent = convertidos.map((p) => `${formato.format(p.cantidad * p.rate)} ${p.to}`).join(" · ");
      cruz.append(casi, cifras);
      // Ya vuelta, la cara sobra: si el precio de la web era más largo, la
      // pastilla se quedaría con su ancho.
      cruz.addEventListener("animationend", () => cara.remove(), { once: true });
      pastilla.append(cara, cruz);
      const globo = crearGlobo(convertidos, formato, formatoTasa);
      pastilla.setAttribute("aria-describedby", "globo");
      pastilla.addEventListener("pointerenter", () => abrirGlobo(pastilla, globo));
      pastilla.addEventListener("pointerleave", () => globo.hidePopover());
      const estilo = document.createElement("style");
      estilo.textContent = CSS_PASTILLA;
      raiz.append(estilo, pastilla, globo);
      despues.after(host);
      nuevas.push(host);
      pastillas.push(host);
      hechos.add(despues);
      for (const p of convertidos) {
        destinos.add(p.to);
        valores.push({ host, to: p.to, valor: p.cantidad * p.rate });
      }
      total += convertidos.length;
    }
    if (nuevas.length) asomar(nuevas);
    return { total, destinos };
  }

  // El primero puede ser el envío o un "ahorra 2 €", y eso no lo distingo: por
  // eso al volver a pulsar va al siguiente. Al acabarlos, otra vez desde abajo.
  function siguienteBarato() {
    const lista = deMasBarato(valores.filter((v) => v.host.isConnected && seVe(v.host)));
    if (lista.length && lista.every((v) => visitados.has(v))) visitados.clear();
    return lista.find((v) => !visitados.has(v)) ?? null;
  }

  function ponerBarato() {
    const boton = aviso?.shadowRoot.querySelector(".barato");
    if (!boton || !ultimo?.textos) return;
    const toca = siguienteBarato();
    boton.hidden = !toca;
    if (!toca) return;
    const { barato, siguiente } = ultimo.textos;
    const cifra = new Intl.NumberFormat(ultimo.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }).format(toca.valor);
    boton.textContent = (visitados.size ? siguiente : barato).replace("{precio}", `${cifra} ${toca.to}`);
  }

  function irAlBarato() {
    const toca = siguienteBarato();
    if (!toca) return ponerBarato();
    visitados.add(toca);
    const { host } = toca;
    const pastilla = host.shadowRoot.querySelector(".pastilla");
    pastilla.classList.remove("is-esperando");
    for (const otra of pastillas) otra.shadowRoot.querySelector(".is-elegida")?.classList.remove("is-elegida");
    void pastilla.offsetWidth;
    pastilla.classList.add("is-elegida");
    host.scrollIntoView({ block: "center", inline: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
    ponerBarato();
  }

  function pintar({ tasas, locale, textos, error }) {
    ultimo = { tasas, locale, textos };
    const { total, destinos } = ponerPastillas(hallados, ultimo);
    totalPrecios = total;
    if (total > 0) vigilar();

    if (error) mostrarAviso("is-error", error);
    else if (total === 0) mostrarAviso("is-nada", textos.nada);
    else {
      const plantilla = total === 1 ? textos.uno : textos.varios;
      mostrarAviso("", plantilla.replace("{n}", total).replace("{to}", [...destinos].join(" · ")), textos, total);
    }
  }

  // Solo me fijo en lo que se añade: si mirara también los cambios de texto,
  // cada contador o reloj de la página me tendría escaneando sin parar.
  function vigilar() {
    if (observador) return;
    observador = new MutationObserver((cambios) => {
      for (const cambio of cambios) {
        for (const nodo of cambio.addedNodes) {
          const el = nodo.nodeType === Node.ELEMENT_NODE ? nodo : nodo.parentElement;
          // Las mías también son nodos nuevos; si las mirara, me vigilaría a mí mismo.
          if (el && !el.matches("conversor-precio, conversor-aviso, conversor-divisas")) porMirar.push(el);
        }
      }
      if (porMirar.length === 0) return;
      // El scroll infinito mete las tarjetas de una en una: espero a que acabe la tanda.
      clearTimeout(esperaId);
      esperaId = setTimeout(mirarLoNuevo, 300);
    });
    observador.observe(document.body, { childList: true, subtree: true });
  }

  function dejarDeVigilar() {
    observador?.disconnect();
    observador = null;
    clearTimeout(esperaId);
    porMirar = [];
  }

  function mirarLoNuevo() {
    const unicos = [...new Set(porMirar)].filter((el) => el.isConnected);
    porMirar = [];
    // Si ya voy a mirar el contenedor, sus hijos sobran.
    const raices = unicos.filter((el) => !unicos.some((otro) => otro !== el && otro.contains(el)));
    const cupo = MAX - pastillas.length;
    if (!ultimo || cupo <= 0) return;
    const nuevos = raices.flatMap((raiz) => buscar(raiz, cupo));
    const { total } = ponerPastillas(nuevos, ultimo);
    if (total === 0) return;
    totalPrecios += total;
    ponerBarato();
    // Si el aviso sigue a la vista, la cifra se pone al día con un saltito.
    const cuantos = aviso?.shadowRoot.querySelector(".cuantos");
    if (cuantos) {
      cuantos.textContent = totalPrecios;
      cuantos.classList.remove("is-sube");
      void cuantos.offsetWidth;
      cuantos.classList.add("is-sube");
    }
  }

  function mostrarAviso(clase, mensaje, textos = {}, total = 0) {
    cerrarAviso(true);
    const host = document.createElement("conversor-aviso");
    host.style.cssText = "all: initial; position: fixed; right: 20px; bottom: 20px; z-index: 2147483647; max-width: calc(100vw - 40px);";
    const raiz = host.attachShadow({ mode: "open" });
    raiz.innerHTML = `
      <style>${CSS_AVISO}</style>
      <div class="aviso ${clase}" role="status">
        <span class="punto"></span>
        <div class="textos"><span class="mensaje"></span><button class="barato" type="button" hidden></button><span class="pista"></span></div>
        <button class="quitar" type="button"></button>
        <button class="cerrar" type="button">✕</button>
        <span class="tiempo"></span>
      </div>`;
    // La cifra en dorado, que es lo que importa del mensaje.
    const [antes, despues] = mensaje.split(String(total));
    const texto = raiz.querySelector(".mensaje");
    if (clase === "" && despues !== undefined) {
      const cuantos = document.createElement("span");
      cuantos.className = "cuantos";
      cuantos.textContent = total;
      texto.append(antes, cuantos, despues);
    } else texto.textContent = mensaje;
    raiz.querySelector(".pista").textContent = clase === "" ? textos.otraVez ?? "" : "";
    raiz.querySelector(".quitar").textContent = textos.quitar ?? "Quitar";
    raiz.querySelector(".quitar").addEventListener("click", quitar);
    raiz.querySelector(".cerrar").setAttribute("aria-label", textos.cerrar ?? "Cerrar");
    raiz.querySelector(".cerrar").addEventListener("click", () => cerrarAviso());
    document.documentElement.appendChild(host);
    aviso = host;
    raiz.querySelector(".barato").addEventListener("click", irAlBarato);
    if (clase === "") ponerBarato();

    // Seis segundos, pero no mientras tienes el ratón encima: ahí está el Quitar.
    const DURA = 6000;
    raiz.querySelector(".aviso").style.setProperty("--dura", `${DURA}ms`);
    let queda = DURA;
    let desde = Date.now();
    const programar = () => {
      cierreAviso = setTimeout(() => cerrarAviso(), queda);
    };
    host.addEventListener("mouseenter", () => {
      clearTimeout(cierreAviso);
      queda -= Date.now() - desde;
    });
    host.addEventListener("mouseleave", () => {
      desde = Date.now();
      programar();
    });
    programar();
  }

  function cerrarAviso(deGolpe = false) {
    clearTimeout(cierreAviso);
    const host = aviso;
    aviso = null;
    if (!host) return;
    const caja = host.shadowRoot.querySelector(".aviso");
    if (deGolpe || sinMovimiento.matches) return host.remove();
    caja.classList.add("is-saliendo");
    caja.addEventListener("animationend", () => host.remove(), { once: true });
  }

  window.__conversorPrecios = { alternar, pintar, quitar };
})();
