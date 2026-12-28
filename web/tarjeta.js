// Se inyecta en la página al usar el menú de «Convertir». Va en un shadow DOM:
// sin él, el CSS de cada web me la deformaba y el mío se le escapaba a la web.
(() => {
  // Cada clic en el menú vuelve a inyectar el archivo; con la primera basta.
  if (window.__conversorDivisas) return;

  const ANCHO = 260;
  const HUECO = 12;

  const CSS = `
    :host { all: initial; }

    .tarjeta {
      --fondo: rgba(18, 22, 29, 0.74);
      --texto: #E6EDF3;
      --tenue: #8B949E;
      --dorado: #E8B75C;
      --dorado-glow: rgba(232, 183, 92, 0.3);
      --dorado-ghost: rgba(232, 183, 92, 0.12);
      --dorado-dim: rgba(232, 183, 92, 0.45);
      --borde: rgba(255, 255, 255, 0.12);
      --sheen: rgba(255, 255, 255, 0.14);
      --jade: #4EA96B;
      --jade-ghost: rgba(78, 169, 107, 0.14);
      --cinabrio: #E5534B;
      --cinabrio-ghost: rgba(229, 83, 75, 0.16);
      --sombra: 0 18px 48px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.3);
      --mono: ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", Menlo, monospace;
      --suave: cubic-bezier(0.16, 1, 0.3, 1);
      --muelle: cubic-bezier(0.34, 1.56, 0.64, 1);

      position: relative;
      isolation: isolate;
      box-sizing: border-box;
      width: ${ANCHO}px;
      padding: 12px 14px 12px 16px;
      font: 13px/1.45 system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      color: var(--texto);
      text-align: left;
      background: var(--fondo);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid var(--borde);
      border-radius: 16px;
      box-shadow: inset 0 1px 0 var(--sheen), var(--sombra);
      transform-origin: var(--flecha, 50%) top;
      animation: entrar 420ms var(--muelle) both;
      -webkit-font-smoothing: antialiased;
    }

    .tarjeta.arriba { transform-origin: var(--flecha, 50%) bottom; }
    .tarjeta.arriba { animation-name: entrar-arriba; }
    .tarjeta.is-saliendo { animation: salir 180ms ease-in forwards; }

    /* La estela es el cristal que sale del precio y se estira hasta ser la
       tarjeta; ella aparece encima cuando ya casi tiene su tamaño. */
    .estela {
      position: absolute;
      z-index: -1;
      box-sizing: border-box;
      pointer-events: none;
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid transparent;
    }

    /* Como en el popup: squircle donde se pueda, algo más grande para que no
       parezca más cuadrada. El fondo y la estela tienen que llevarla también. */
    @supports (corner-shape: squircle) {
      .tarjeta { border-radius: 24px; corner-shape: squircle; }
      .fondo, .estela { corner-shape: squircle; }
    }

    .tarjeta.is-naciendo { animation: aparecer 300ms var(--suave) 190ms both; }
    .tarjeta.is-naciendo.is-error { animation: aparecer 300ms var(--suave) 190ms both, temblar 420ms ease 120ms; }

    @media (prefers-color-scheme: light) {
      .tarjeta {
        --fondo: rgba(255, 255, 255, 0.8);
        --texto: #1A1D23;
        --tenue: #6B7280;
        --dorado: #9A6B14;
        --dorado-glow: rgba(154, 107, 20, 0.22);
        --dorado-ghost: rgba(154, 107, 20, 0.1);
        --dorado-dim: rgba(154, 107, 20, 0.4);
        --borde: rgba(0, 0, 0, 0.1);
        --sheen: rgba(255, 255, 255, 0.9);
        --sombra: 0 18px 48px rgba(60, 50, 30, 0.18), 0 2px 6px rgba(60, 50, 30, 0.08);
        --jade: #2E8A4E;
        --cinabrio: #C7372F;
      }
    }

    /* Las manchas y el grano del popup, recortados a la tarjeta. La flecha va
       fuera, por eso el recorte está aquí y no en la tarjeta. */
    .fondo {
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      overflow: hidden;
      pointer-events: none;
    }

    .fondo::before {
      content: "";
      position: absolute;
      inset: 0;
      background:
        radial-gradient(200px circle at 0% 0%, var(--dorado-glow), transparent 70%),
        radial-gradient(180px circle at 100% 110%, rgba(96, 134, 224, 0.22), transparent 70%);
    }

    .fondo::after {
      content: "";
      position: absolute;
      inset: 0;
      opacity: 0.05;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    .flecha {
      position: absolute;
      top: -6px;
      left: var(--flecha, 50%);
      width: 11px;
      height: 11px;
      margin-left: -5.5px;
      background: var(--fondo);
      border: 1px solid var(--borde);
      border-right: none;
      border-bottom: none;
      transform: rotate(45deg);
    }

    /* Suelta ya no está al lado del precio: la flecha se mete para dentro. */
    .flecha { transition: opacity 180ms ease, transform 260ms var(--suave); }
    .is-suelta .flecha { opacity: 0; transform: translateY(6px) rotate(45deg) scale(0.4); }
    .is-suelta.arriba .flecha { transform: translateY(-6px) rotate(45deg) scale(0.4); }

    .arriba .flecha {
      top: auto;
      bottom: -6px;
      border: 1px solid var(--borde);
      border-left: none;
      border-top: none;
    }

    /* Se coge por arriba, como una ventana. Llega hasta los bordes de la
       tarjeta, que con el alto del texto había que atinar. */
    .cabeza {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: -12px -14px 0 -16px;
      padding: 12px 14px 0 16px;
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }

    .cabeza:hover .punto { animation-duration: 1s; }
    .tarjeta.is-cogida .cabeza { cursor: grabbing; }

    .tarjeta { transition: box-shadow 260ms var(--suave); }
    .tarjeta.is-cogida { box-shadow: inset 0 1px 0 var(--sheen), 0 34px 70px rgba(0, 0, 0, 0.42), 0 0 0 1px var(--dorado-dim); }

    .marca {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--tenue);
    }

    .punto {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--dorado);
      box-shadow: 0 0 8px var(--dorado-glow);
      animation: respirar 2.4s ease-in-out infinite;
    }

    @keyframes respirar {
      50% { transform: scale(0.7); opacity: 0.6; }
    }

    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }

    .cerrar {
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      margin-right: -4px;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      color: var(--tenue);
      font-size: 15px;
      line-height: 1;
      transition: color 180ms ease, background-color 180ms ease, transform 260ms var(--muelle);
    }

    .cerrar:hover {
      color: var(--dorado);
      background: var(--dorado-ghost);
      transform: rotate(90deg);
    }

    .original:empty { display: none; }

    .linea-original {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
    }
    .linea-original .original { flex: 0 1 auto; min-width: 0; }
    /* El precio como allí, con un altavoz que se mueve mientras lo dice. */
    .alli[hidden] { display: none; }
    .alli {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin: 8px 0 0;
      padding: 0 6px;
      font: inherit;
      font-size: 11px;
      line-height: 16px;
      color: var(--dorado);
      background: var(--dorado-ghost);
      border: 1px solid transparent;
      border-radius: 999px;
      cursor: pointer;
      transition: border-color 180ms ease, background 180ms ease;
    }
    .alli::before { content: "🔊"; font-size: 9px; }
    .alli:hover, .alli:focus-visible { border-color: var(--dorado-dim); outline: none; }
    .alli.is-diciendo::before { animation: alli-habla 420ms ease-in-out infinite alternate; }
    .is-medida .alli { display: none; }
    @keyframes alli-habla {
      to { transform: scale(1.3); }
    }
    @media (prefers-reduced-motion: reduce) {
      .alli.is-diciendo::before { animation: none; }
    }
    .original {
      margin: 8px 0 0;
      font-family: var(--mono);
      font-size: 11px;
      color: var(--tenue);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .cifra {
      display: flex;
      align-items: baseline;
      gap: 6px;
      min-height: 38px;
      margin-top: 2px;
    }

    .valor {
      font-family: var(--mono);
      font-size: 28px;
      font-weight: 500;
      letter-spacing: -0.02em;
      color: var(--dorado);
      text-shadow: 0 0 24px var(--dorado-glow);
      font-variant-numeric: tabular-nums;
    }

    .codigo {
      font-family: var(--mono);
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--dorado);
      opacity: 0.7;
    }

    .is-ok .cifra { animation: latido 420ms var(--muelle); cursor: copy; }

    /* Una medida puede ser larga ("🇺🇸 9 hombre · 10,5 mujer · 🇬🇧 8"): que parta. */
    .is-medida .cifra { flex-wrap: wrap; }
    .is-medida .valor { font-size: 22px; line-height: 1.25; overflow-wrap: anywhere; }
    .is-medida .valor.is-larga { font-size: 15px; letter-spacing: 0; }

    /* Las dos lecturas de una fecha, una por línea: entran como la hoja de un
       calendario que pasa, la segunda un poco después. */
    .is-fecha .cifra { perspective: 400px; }
    .is-fecha .valor { font-size: 17px; line-height: 1.45; }
    .fecha-linea {
      display: block;
      transform-origin: 50% 0;
      animation: hoja 460ms var(--muelle) both;
      animation-delay: calc(120ms + var(--i, 0) * 110ms);
    }
    .fecha-linea + .fecha-linea { color: var(--texto); text-shadow: none; }
    @keyframes hoja {
      from { opacity: 0; transform: rotateX(-80deg); }
    }
    .is-medida .meta,
    .is-medida .concepto,
    .is-medida .gasto { display: none; }
    .is-medida .pie { justify-content: flex-end; }

    @keyframes latido {
      from { opacity: 0; transform: translateY(6px) scale(0.96); }
      60% { opacity: 1; transform: translateY(0) scale(1.03); }
      to { opacity: 1; transform: none; }
    }

    /* Mientras llega la tasa, una barra que brilla donde irá la cifra. */
    .barra {
      display: none;
      width: 70%;
      height: 22px;
      margin: 8px 0;
      border-radius: 6px;
      background: linear-gradient(90deg, var(--dorado-ghost) 0%, var(--dorado-glow) 50%, var(--dorado-ghost) 100%);
      background-size: 200% 100%;
      animation: brillo 1.1s linear infinite;
    }

    @keyframes brillo {
      from { background-position: 100% 0; }
      to { background-position: -100% 0; }
    }

    .is-cargando .barra { display: block; }
    .is-cargando .cifra,
    .is-cargando .meta,
    .is-cargando .pie { display: none; }

    .meta,
    .nota {
      margin: 2px 0 0;
      font-family: var(--mono);
      font-size: 10.5px;
      color: var(--tenue);
      font-variant-numeric: tabular-nums;
    }

    .nota { color: var(--dorado); opacity: 0.85; }
    .nota:empty { display: none; }

    /* Lo que es en trabajo: el reloj de arena se da la vuelta al salir. */
    .trabajo[hidden] { display: none; }
    .trabajo {
      display: flex;
      align-items: center;
      gap: 4px;
      margin: 3px 0 0;
      font-family: var(--mono);
      font-size: 10.5px;
      color: var(--dorado);
      font-variant-numeric: tabular-nums;
      cursor: help;
    }
    .reloj {
      display: inline-block;
      animation: reloj-gira 700ms var(--muelle) 200ms both;
    }
    @keyframes reloj-gira {
      from { transform: rotate(-180deg) scale(0.6); opacity: 0; }
    }
    .is-medida .trabajo,
    .is-error .trabajo,
    .is-cargando .trabajo { display: none; }
    @media (prefers-reduced-motion: reduce) {
      .reloj { animation: none; }
    }

    /* Plegado de entrada: con el hotel o la cena del viaje no pinta nada, y
       solo quien compra algo para que se lo manden lo abre. */
    .fuera[hidden] { display: none; }
    .fuera { margin-top: 6px; }
    .abrir-fuera,
    .abrir-otras {
      padding: 0;
      background: none;
      border: none;
      color: var(--tenue);
      font-size: 10.5px;
      transition: color 180ms ease;
    }
    .abrir-fuera::after,
    .abrir-otras::after {
      content: "›";
      display: inline-block;
      margin-left: 4px;
      transition: transform 260ms var(--muelle);
    }
    .abrir-fuera:hover, .abrir-otras:hover { color: var(--dorado); }
    .abrir-fuera[aria-expanded="true"], .abrir-otras[aria-expanded="true"] { color: var(--texto); }
    .abrir-fuera[aria-expanded="true"]::after, .abrir-otras[aria-expanded="true"]::after { transform: rotate(90deg); }
    .abrir-fuera:focus-visible, .abrir-otras:focus-visible { outline: 2px solid var(--dorado); outline-offset: 2px; border-radius: 4px; }
    .cuenta-fuera {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 320ms var(--suave);
    }
    .cuenta-fuera > div { overflow: hidden; }
    .abrir-fuera[aria-expanded="true"] + .cuenta-fuera { grid-template-rows: 1fr; }
    .fuera-total {
      margin: 4px 0 0;
      font-family: var(--mono);
      font-size: 11px;
      color: var(--texto);
      font-variant-numeric: tabular-nums;
    }
    .fuera-detalle {
      margin: 2px 0 0;
      font-size: 10.5px;
      line-height: 1.4;
      color: var(--tenue);
    }
    /* Tus otras divisas, plegadas como lo del envío: la mayoría de las veces
       basta con la tuya. Cada fila se copia al pulsarla. */
    .otras[hidden] { display: none; }
    .otras { margin-top: 6px; }
    .is-medida .otras { display: none; }
    .cuenta-otras {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 320ms var(--suave);
    }
    .cuenta-otras > ul { overflow: hidden; margin: 0; padding: 0; list-style: none; }
    .abrir-otras[aria-expanded="true"] + .cuenta-otras { grid-template-rows: 1fr; }
    .otra {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      margin-top: 3px;
      padding: 3px 6px;
      font: inherit;
      font-family: var(--mono);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      color: var(--texto);
      text-align: left;
      background: none;
      border: 1px solid transparent;
      border-radius: 7px;
      cursor: pointer;
      transition: background 180ms ease, border-color 180ms ease;
    }
    .otra:first-child { margin-top: 5px; }
    .abrir-otras[aria-expanded="true"] + .cuenta-otras .otra {
      animation: otra-entra 360ms var(--muelle) backwards;
      animation-delay: calc(var(--i) * 45ms + 60ms);
    }
    .otra:hover, .otra:focus-visible { background: var(--dorado-ghost); border-color: var(--dorado-dim); outline: none; }
    .otra-bandera { font-family: system-ui, sans-serif; font-size: 13px; }
    .otra-copiado {
      margin-left: auto;
      font-family: system-ui, sans-serif;
      font-size: 10px;
      color: var(--jade);
      opacity: 0;
      transition: opacity 180ms ease;
    }
    .otra.is-hecho .otra-copiado { opacity: 1; }
    @keyframes otra-entra {
      from { opacity: 0; transform: translateY(-4px); }
    }
    @media (prefers-reduced-motion: reduce) {
      .cuenta-otras { transition: none; }
      .abrir-otras[aria-expanded="true"] + .cuenta-otras .otra { animation: none; }
    }
    /* Lo que te cobrarían en tu divisa contra el cambio real. Es lo más
       importante de la tarjeta cuando sale, por eso va en caja y no en línea. */
    .dcc[hidden] { display: none; }
    .dcc {
      --tono: var(--jade);
      --tono-fondo: var(--jade-ghost);
      margin: 8px 0 0;
      padding: 6px 8px;
      font-size: 11px;
      line-height: 1.4;
      color: var(--tono);
      background: var(--tono-fondo);
      border-left: 2px solid var(--tono);
      border-radius: 4px 8px 8px 4px;
      font-variant-numeric: tabular-nums;
      animation: latido 420ms var(--muelle) 80ms both;
    }
    .guardado[hidden], .visto[hidden] { display: none; }
    .guardado, .visto {
      --tono: var(--jade);
      --tono-fondo: var(--jade-ghost);
      margin: 8px 0 0;
      padding: 6px 8px;
      font-size: 11px;
      line-height: 1.4;
      color: var(--tono);
      background: var(--tono-fondo);
      border-left: 2px solid var(--tono);
      border-radius: 4px 8px 8px 4px;
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
      animation: latido 420ms var(--muelle) 160ms both;
    }
    .guardado[data-tono="normal"], .visto[data-tono="normal"] { --tono: var(--dorado); --tono-fondo: var(--dorado-ghost); }
    .guardado[data-tono="caro"], .visto[data-tono="caro"] { --tono: var(--cinabrio); --tono-fondo: var(--cinabrio-ghost); }
    .dcc[data-tono="normal"] { --tono: var(--dorado); --tono-fondo: var(--dorado-ghost); }
    .dcc[data-tono="caro"],
    .dcc[data-tono="timo"] { --tono: var(--cinabrio); --tono-fondo: var(--cinabrio-ghost); }
    .dcc[data-tono="timo"] { animation: latido 420ms var(--muelle) 80ms both, temblar 420ms ease 500ms; }
    /* Lo gastado del viaje, liso, y lo que se llevaría esto, a rayas detrás,
       como en la barra del presupuesto del popup. */
    .presupuesto[hidden] { display: none; }
    .presupuesto {
      --tono: var(--jade);
      margin-top: 8px;
      animation: latido 420ms var(--muelle) 120ms both;
    }
    .presupuesto[data-tono="justo"] { --tono: var(--dorado); }
    .presupuesto[data-tono="pasado"] { --tono: var(--cinabrio); }
    .pista {
      position: relative;
      height: 4px;
      border-radius: 2px;
      background: var(--borde);
      overflow: hidden;
    }
    .gastado,
    .esto {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
    }
    .gastado {
      width: var(--desde);
      background: var(--tenue);
      opacity: 0.55;
    }
    .esto {
      left: var(--desde);
      width: var(--trozo);
      background: repeating-linear-gradient(-45deg, var(--tono) 0 3px, transparent 3px 5px);
      transform-origin: left;
      animation: crecer 600ms var(--suave) 260ms both;
    }
    @keyframes crecer {
      from { transform: scaleX(0); }
    }
    .frase {
      margin: 4px 0 0;
      font-size: 11px;
      color: var(--tono);
      font-variant-numeric: tabular-nums;
    }
    .presupuesto[data-tono="pasado"] .pista { background: var(--cinabrio-ghost); }
    .aviso {
      display: none;
      margin: 10px 0 2px;
      font-size: 12px;
      color: var(--cinabrio);
    }

    .is-error .aviso { display: block; }
    .is-error .cifra,
    .is-error .meta,
    .is-error .nota,
    .is-error .pie { display: none; }
    .is-error { animation: entrar 420ms var(--muelle) both, temblar 420ms ease 120ms; }

    @keyframes temblar {
      20% { translate: -4px 0; }
      40% { translate: 4px 0; }
      60% { translate: -2px 0; }
      80% { translate: 2px 0; }
    }

    .pie {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 10px;
    }

    .concepto {
      flex: 1;
      min-width: 0;
      box-sizing: border-box;
      height: 24px;
      padding: 0 8px;
      font: 11px system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      color: var(--texto);
      background: var(--dorado-ghost);
      border: 1px solid var(--borde);
      border-radius: 8px;
      outline: none;
      transition: border-color 180ms ease, opacity 180ms ease;
    }

    .concepto::placeholder { color: var(--tenue); }
    .concepto:focus { border-color: var(--dorado-dim); }
    .concepto:disabled { opacity: 0.6; }

    /* Arriba, al lado de la ✕: en el pie le quitaba el sitio al concepto. */
    .guardar {
      display: none;
      place-items: center;
      width: 22px;
      height: 22px;
      margin-left: auto;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      font-size: 11px;
      line-height: 1;
      filter: grayscale(1);
      opacity: 0.55;
      transition: filter 180ms ease, opacity 180ms ease, background-color 180ms ease, transform 180ms var(--muelle);
    }
    .is-ok .guardar { display: grid; }
    .is-medida .guardar { display: none; }
    .guardar:hover,
    .avisar:hover { opacity: 1; background: var(--dorado-ghost); }
    .guardar:active,
    .avisar:active { transform: scale(0.85); }

    .avisar {
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      margin-left: auto;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      font-size: 11px;
      line-height: 1;
      filter: grayscale(1);
      opacity: 0.55;
      transition: filter 180ms ease, opacity 180ms ease, background-color 180ms ease, transform 180ms var(--muelle);
    }
    .avisar[hidden] { display: none; }
    .avisar + .guardar { margin-left: 0; }
    .avisar[hidden] + .guardar { margin-left: auto; }
    .avisar[aria-expanded="true"],
    .avisar.is-hecho { filter: none; opacity: 1; background: var(--dorado-ghost); }
    .avisar.is-hecho { animation: sonar 620ms ease; }
    .avisar:focus-visible { outline: 2px solid var(--dorado); outline-offset: 2px; }

    @keyframes sonar {
      20% { rotate: -18deg; }
      40% { rotate: 14deg; }
      60% { rotate: -9deg; }
      80% { rotate: 5deg; }
    }

    .alerta[hidden] { display: none; }
    .alerta {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      font-size: 11px;
      color: var(--tenue);
      animation: latido 320ms var(--muelle) both;
    }
    .alerta label { flex: 1; min-width: 0; }
    .alerta-max {
      flex: none;
      box-sizing: border-box;
      width: 62px;
      height: 24px;
      padding: 0 6px;
      font: 11px var(--mono);
      font-variant-numeric: tabular-nums;
      text-align: right;
      color: var(--dorado);
      background: var(--dorado-ghost);
      border: 1px solid var(--borde);
      border-radius: 8px;
      outline: none;
      transition: border-color 180ms ease;
    }
    .alerta-max:focus { border-color: var(--dorado-dim); }
    .alerta.is-mal { animation: temblar 420ms ease; }
    .alerta.is-mal .alerta-max { border-color: var(--cinabrio); }
    .guardar[aria-pressed="true"] {
      filter: none;
      opacity: 1;
      background: var(--dorado-ghost);
      transform: rotate(-20deg);
    }
    .guardar:focus-visible { outline: 2px solid var(--dorado); outline-offset: 2px; }

    .bolsa {
      display: none;
      place-items: center;
      width: 22px;
      height: 22px;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      font-size: 11px;
      line-height: 1;
      filter: grayscale(1);
      opacity: 0.55;
      transform-origin: 50% 15%;
      transition: filter 180ms ease, opacity 180ms ease, background-color 180ms ease, transform 180ms var(--muelle);
    }
    .is-ok:not(.is-medida) .bolsa { display: grid; }
    .bolsa:hover { opacity: 1; background: var(--dorado-ghost); }
    .bolsa:active { transform: scale(0.85); }
    .bolsa:focus-visible { outline: 2px solid var(--dorado); outline-offset: 2px; }
    .bolsa[aria-pressed="true"] { filter: none; opacity: 1; background: var(--dorado-ghost); }
    /* Al caer algo dentro se balancea del asa, como una bolsa con peso. */
    .bolsa.is-llena { animation: balancear 760ms ease-out; }
    @keyframes balancear {
      0% { transform: scaleY(0.82); }
      18% { transform: scaleY(1.12) rotate(-16deg); }
      42% { transform: rotate(12deg); }
      66% { transform: rotate(-7deg); }
      84% { transform: rotate(3deg); }
    }

    .copiar,
    .alerta-ok,
    .escribir,
    .gasto {
      flex: none;
      height: 24px;
      padding: 0 9px;
      background: transparent;
      border: 1px solid var(--borde);
      border-radius: 8px;
      color: var(--tenue);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      transition: color 180ms ease, border-color 180ms ease, background-color 180ms ease,
        transform 180ms var(--muelle);
    }

    .copiar:hover,
    .alerta-ok:hover,
    .escribir:hover,
    .gasto:hover:not(:disabled) {
      color: var(--dorado);
      border-color: var(--dorado-dim);
      background: var(--dorado-ghost);
    }

    .copiar:active,
    .escribir:active,
    .gasto:active:not(:disabled) { transform: scale(0.92); }

    /* En un campo de texto lo normal es querer escribirlo, así que va en dorado
       y en el sitio del concepto, que escribiendo un correo no se apunta nada. */
    .escribir {
      margin-right: auto;
      color: var(--dorado);
      border-color: var(--dorado-dim);
    }
    .escribir[hidden] { display: none; }
    .is-escribible .concepto { display: none; }

    .gasto:disabled { cursor: default; }

    .copiar.is-hecho,
    .escribir.is-hecho,
    .gasto.is-hecho {
      color: var(--jade);
      border-color: var(--jade);
      background: var(--jade-ghost);
      animation: latido 260ms var(--muelle);
    }

    .cerrar:focus-visible,
    .alerta-ok:focus-visible,
    .gasto:focus-visible,
    .escribir:focus-visible,
    .copiar:focus-visible {
      outline: 2px solid var(--dorado);
      outline-offset: 2px;
    }

    /* La vuelta: un botón con una curvita, al lado de la ✕. */
    .girar {
      display: none;
      place-items: center;
      width: 22px;
      height: 22px;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: 50%;
      color: var(--tenue);
      transition: color 180ms ease, background-color 180ms ease, transform 260ms var(--muelle);
    }
    .is-ok:not(.is-medida) .girar:not([hidden]) { display: grid; }
    .girar svg {
      width: 13px;
      height: 13px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .girar:hover,
    .girar[aria-pressed="true"] { color: var(--dorado); background: var(--dorado-ghost); }
    .girar:active { transform: scale(0.85); }
    .girar:focus-visible { outline: 2px solid var(--dorado); outline-offset: 2px; }

    /* Por detrás, la cara de delante sigue ahí pero invisible: así la tarjeta
       no cambia de tamaño al darse la vuelta. */
    .is-dorso > :not(.cabeza, .dorso, .fondo, .flecha) { visibility: hidden; }
    /* El billete de fondo es de la cara de delante: detrás cruzaba la curva. */
    .is-dorso .billete,
    .is-dorso .hilo { visibility: hidden; }
    .dorso {
      position: absolute;
      inset: 40px 14px 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-height: 0;
    }
    .dorso[hidden] { display: none; }
    .dorso p { margin: 0; }
    .dorso-cabeza {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--tenue);
    }
    .dorso-fechas { font-weight: 400; letter-spacing: 0; text-transform: none; font-variant-numeric: tabular-nums; }
    .dorso-cambio {
      font: 600 22px/1.2 var(--mono);
      font-variant-numeric: tabular-nums;
      color: var(--dorado);
    }
    .dorso[data-sentido="sube"] { --tono: var(--jade); }
    .dorso[data-sentido="baja"] { --tono: var(--cinabrio); }
    .dorso[data-sentido="igual"] { --tono: var(--dorado); }
    .dorso[data-sentido] .dorso-cambio { color: var(--tono); }
    .dorso-caja {
      position: relative;
      flex: 1;
      min-height: 34px;
      margin: 4px 0;
      color: var(--tono, var(--dorado));
    }
    .dorso-curva { display: block; width: 100%; height: 100%; overflow: visible; }
    .dorso-area { fill: currentColor; opacity: 0.12; }
    .dorso-linea {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linejoin: round;
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
      stroke-dasharray: 1;
    }
    .dorso.is-dibujando .dorso-linea { animation: dorso-traza 900ms var(--suave) 120ms backwards; }
    .dorso.is-dibujando .dorso-area { animation: dorso-area 600ms ease 500ms backwards; }
    @keyframes dorso-traza { from { stroke-dashoffset: 1; } }
    @keyframes dorso-area { from { opacity: 0; } }
    /* Donde acaba la línea, la tasa de hoy, latiendo. */
    .dorso-piloto {
      position: absolute;
      left: 100%;
      top: var(--y, 50%);
      width: 6px;
      height: 6px;
      margin: -3px 0 0 -3px;
      border-radius: 50%;
      background: currentColor;
      box-shadow: 0 0 0 0 currentColor;
      animation: dorso-late 1.8s ease-out 1s infinite;
    }
    .dorso.is-dibujando .dorso-piloto { animation: dorso-llega 300ms var(--muelle) 950ms backwards, dorso-late 1.8s ease-out 1.3s infinite; }
    @keyframes dorso-llega { from { transform: scale(0); } }
    @keyframes dorso-late {
      0% { box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 55%, transparent); }
      70%, 100% { box-shadow: 0 0 0 7px transparent; }
    }
    .dorso-tasa,
    .dorso-extremos {
      font: 11px/1.4 var(--mono);
      font-variant-numeric: tabular-nums;
      color: var(--tenue);
    }
    .dorso-tasa { color: var(--texto); }
    .dorso.is-cargando .dorso-caja {
      border-radius: 6px;
      background: linear-gradient(90deg, transparent, var(--dorado-ghost), transparent) 0 0 / 200% 100%;
      animation: dorso-carga 1.1s linear infinite;
    }
    @keyframes dorso-carga { to { background-position: -200% 0; } }

    @media (prefers-reduced-motion: reduce) {
      .dorso *, .dorso.is-cargando .dorso-caja { animation: none !important; }
      .girar { transition: none; }
    }

    @keyframes entrar {
      from { opacity: 0; transform: translateY(-8px) scale(0.92); filter: blur(4px); }
      to { opacity: 1; transform: none; filter: none; }
    }

    @keyframes entrar-arriba {
      from { opacity: 0; transform: translateY(8px) scale(0.92); filter: blur(4px); }
      to { opacity: 1; transform: none; filter: none; }
    }

    @keyframes aparecer {
      from { opacity: 0; transform: scale(0.98); filter: blur(3px); }
      to { opacity: 1; transform: none; filter: none; }
    }

    @keyframes salir {
      to { opacity: 0; transform: translateY(-4px) scale(0.96); }
    }

    /* De billete, como el resultado del popup: la roseta con el símbolo a la
       derecha, el hilo holográfico a su lado y el microtexto bajo la cifra.
       Van en el fondo, que ya recorta a la tarjeta. */
    .billete {
      position: absolute;
      top: -26px;
      right: -42px;
      width: 132px;
      height: 132px;
      display: grid;
      place-items: center;
      color: var(--dorado);
      opacity: 0.1;
    }

    .billete svg {
      position: absolute;
      inset: 0;
      overflow: visible;
    }

    .roseta {
      fill: none;
      stroke: currentColor;
      stroke-width: 0.45;
      transform-origin: center;
      transform-box: view-box;
      animation: roseta-gira 140s linear infinite;
    }

    .roseta path:nth-child(2) { stroke-dasharray: 1.2 1.6; }

    @keyframes roseta-gira {
      to { rotate: 360deg; }
    }

    .simbolo {
      position: relative;
      font: 700 40px/1 system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }

    .hilo {
      position: absolute;
      top: 0;
      right: 98px;
      width: 3px;
      height: 112px;
      background: linear-gradient(180deg in oklch longer hue, oklch(0.82 0.14 0), oklch(0.82 0.14 360));
      background-size: 100% 300%;
      -webkit-mask:
        repeating-linear-gradient(180deg, #000 0 12px, transparent 12px 18px),
        linear-gradient(#000 55%, transparent);
      -webkit-mask-composite: source-in;
      mask:
        repeating-linear-gradient(180deg, #000 0 12px, transparent 12px 18px),
        linear-gradient(#000 55%, transparent);
      mask-composite: intersect;
      opacity: 0.2;
      filter: hue-rotate(var(--holo, 0deg));
      transition: filter 420ms var(--suave), opacity 420ms ease;
      animation: hilo-corre 12s linear infinite;
    }

    .tarjeta:hover .hilo { opacity: 0.45; }

    @keyframes hilo-corre {
      to { background-position: 0 100%; }
    }

    .micro {
      display: block;
      margin: -3px 0 3px;
      overflow: hidden;
      font-family: var(--mono);
      font-size: 3.2px;
      line-height: 4px;
      letter-spacing: 0.1em;
      white-space: nowrap;
      color: var(--tenue);
      opacity: 0.6;
    }

    .billete[hidden], .hilo[hidden], .micro[hidden], .trasluz[hidden] { display: none; }

    /* El billete de allí: un lavado de su color desde abajo a la izquierda y, en
       su ventana ovalada, la marca de agua con el valor. Casi no se ve; al pasar
       el ratón por encima es como mirarlo a contraluz. */
    .tarjeta.con-alli .fondo {
      background:
        linear-gradient(28deg, color-mix(in srgb, var(--alli) 22%, transparent), transparent 58%),
        repeating-linear-gradient(118deg, color-mix(in srgb, var(--alli) 7%, transparent) 0 1px, transparent 1px 5px);
    }

    .trasluz {
      position: absolute;
      top: 92px;
      right: 14px;
      width: 62px;
      height: 76px;
      display: grid;
      place-content: center;
      justify-items: center;
      border-radius: 50%;
      background: radial-gradient(closest-side, color-mix(in srgb, #fff 9%, transparent), transparent);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--alli) 18%, transparent);
      color: var(--alli);
      opacity: 0.35;
      filter: blur(0.6px);
      transition: opacity 420ms var(--suave), filter 420ms var(--suave);
    }

    .tarjeta:hover .trasluz {
      opacity: 0.9;
      filter: none;
    }

    .trasluz__valor {
      font: 800 22px/1 system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      letter-spacing: -0.03em;
      opacity: 0.55;
    }

    .trasluz__simbolo {
      margin-top: 2px;
      font: 700 13px/1 system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
      opacity: 0.45;
    }

    .trasluz.is-solo .trasluz__simbolo {
      font-size: 28px;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;

  // La raya va en su propio shadow DOM, fuera de la tarjeta: tiene que quedarse
  // pegada al texto aunque la tarjeta se coloque encima o a un lado.
  const CSS_RAYA = `
    :host { all: initial; }

    .raya {
      position: absolute;
      height: 2px;
      border-radius: 2px;
      background: #E8B75C;
      box-shadow: 0 0 6px rgba(232, 183, 92, 0.7);
      transform-origin: left;
      animation: trazar 460ms cubic-bezier(0.16, 1, 0.3, 1) both;
      animation-delay: calc(140ms + var(--i, 0) * 90ms);
    }

    @media (prefers-color-scheme: light) {
      .raya {
        background: #9A6B14;
        box-shadow: 0 0 5px rgba(154, 107, 20, 0.45);
      }
    }

    .is-quieta .raya { animation: none; }

    .is-saliendo .raya {
      transform-origin: right;
      animation: borrar 180ms ease-in forwards;
    }

    @keyframes trazar {
      from { transform: scaleX(0); }
    }

    @keyframes borrar {
      to { transform: scaleX(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .raya { animation: none !important; }
    }
  `;

  const HTML = `
    <style>${CSS}</style>
    <div class="estela" hidden></div>
    <div class="tarjeta is-cargando" role="dialog" aria-label="Conversión de divisa">
      <div class="fondo">
        <div class="billete" hidden><svg viewBox="-64 -64 128 128"><g class="roseta"><path></path><path></path><path></path></g></svg><span class="simbolo"></span></div>
        <span class="hilo" hidden></span>
        <span class="trasluz" hidden><span class="trasluz__valor"></span><span class="trasluz__simbolo"></span></span>
      </div>
      <span class="flecha"></span>
      <div class="cabeza">
        <span class="marca"><span class="punto"></span>ConversorDivisas</span>
        <button class="avisar" type="button" aria-expanded="false" hidden>🔔</button>
        <button class="guardar" type="button" aria-pressed="false">📌</button>
        <button class="bolsa" type="button" aria-pressed="false">🛍️</button>
        <button class="girar" type="button" aria-pressed="false" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 11.5l3-3.5 2.5 2 5-6"/><path d="M10 4h3v3"/></svg></button>
        <button class="cerrar" type="button" aria-label="Cerrar">✕</button>
      </div>
      <div class="linea-original">
        <p class="original"></p>
        <button class="alli" type="button" hidden><span class="alli-texto"></span></button>
      </div>
      <div class="barra"></div>
      <div class="cifra" aria-live="polite"><span class="valor"></span><span class="codigo"></span></div>
      <span class="micro" aria-hidden="true" hidden></span>
      <p class="meta"></p>
      <p class="trabajo" hidden><span class="reloj" aria-hidden="true">⏳</span><span class="trabajo-texto"></span></p>
      <p class="nota"></p>
      <p class="dcc" hidden></p>
      <p class="guardado" hidden></p>
      <p class="visto" hidden></p>
      <div class="alerta" hidden>
        <label for="alerta-max"></label>
        <input class="alerta-max" id="alerta-max" type="text" inputmode="decimal" maxlength="12" autocomplete="off">
        <button class="alerta-ok" type="button"></button>
      </div>
      <div class="presupuesto" hidden>
        <div class="pista"><span class="gastado"></span><span class="esto"></span></div>
        <p class="frase"></p>
      </div>
      <div class="otras" hidden>
        <button class="abrir-otras" type="button" aria-expanded="false"></button>
        <div class="cuenta-otras"><ul></ul></div>
      </div>
      <div class="fuera" hidden>
        <button class="abrir-fuera" type="button" aria-expanded="false"></button>
        <div class="cuenta-fuera"><div><p class="fuera-total"></p><p class="fuera-detalle"></p></div></div>
      </div>
      <div class="dorso" aria-live="polite" hidden>
        <p class="dorso-cabeza"><span class="dorso-titulo"></span><span class="dorso-fechas"></span></p>
        <p class="dorso-cambio"></p>
        <div class="dorso-caja">
          <svg class="dorso-curva" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path class="dorso-area"></path><path class="dorso-linea" pathLength="1"></path></svg>
          <span class="dorso-piloto"></span>
        </div>
        <p class="dorso-tasa"></p>
        <p class="dorso-extremos"></p>
      </div>
      <p class="aviso" role="alert"></p>
      <div class="pie">
        <input class="concepto" type="text" maxlength="40" autocomplete="off" placeholder="Concepto" aria-label="Concepto">
        <button class="escribir" type="button" hidden>Escribir</button>
        <button class="gasto" type="button">+ Gasto</button>
        <button class="copiar" type="button">Copiar</button>
      </div>
    </div>
  `;

  // Los números, en el idioma que diga el background; hasta que llegue, español.
  const formatoDe = (locale) =>
    new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });
  let nf = formatoDe("es-ES");
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

  let host = null;
  let raiz = null;
  let ancla = null;
  let datos = null;
  let cuenta = 0;
  let avisoCopiado = null;
  let subrayado = null;
  let rango = null;
  let campo = null;
  let nace = false;
  let textosGirar = { girar: "Ver el último mes", volver: "Volver a la conversión" };
  let pidiendoDorso = 0;
  let suelta = null;
  let agarre = null;
  let enCompras = null;

  const $ = (sel) => raiz.querySelector(sel);

  function crear() {
    host = document.createElement("conversor-divisas");
    host.style.cssText = "all: initial; position: absolute; top: 0; left: 0; z-index: 2147483647;";
    raiz = host.attachShadow({ mode: "open" });
    raiz.innerHTML = HTML;
    $(".cerrar").addEventListener("click", cerrar);
    $(".tarjeta").addEventListener("pointermove", moverHolo);
    $(".cabeza").addEventListener("pointerdown", coger);
    $(".cabeza").addEventListener("pointermove", arrastrar);
    $(".cabeza").addEventListener("pointerup", soltar);
    $(".cabeza").addEventListener("pointercancel", soltar);
    $(".cabeza").addEventListener("dblclick", devolver);
    $(".copiar").addEventListener("click", copiar);
    $(".cifra").addEventListener("dblclick", copiar);
    $(".gasto").addEventListener("click", apuntar);
    $(".escribir").addEventListener("click", escribir);
    $(".guardar").addEventListener("click", guardar);
    $(".bolsa").addEventListener("click", aCompras);
    $(".girar").addEventListener("click", girar);
    $(".avisar").addEventListener("click", abrirAlerta);
    $(".alerta-ok").addEventListener("click", avisar);
    $(".abrir-otras").addEventListener("click", (event) => {
      const boton = event.currentTarget;
      boton.setAttribute("aria-expanded", String(boton.getAttribute("aria-expanded") !== "true"));
      setTimeout(colocar, 340);
    });
    $(".abrir-fuera").addEventListener("click", (event) => {
      const boton = event.currentTarget;
      boton.setAttribute("aria-expanded", String(boton.getAttribute("aria-expanded") !== "true"));
      // Al abrirse crece, y si estaba encima de la selección tiene que subir.
      setTimeout(colocar, 340);
    });
    const campo = $(".concepto");
    campo.addEventListener("keydown", (event) => {
      // En japonés o chino el Enter acepta el carácter, no es que hayas acabado.
      if (event.key === "Enter" && !event.isComposing) apuntar();
    });
    $(".alerta-max").addEventListener("keydown", (event) => {
      if (event.key === "Enter") avisar();
    });
    // Si no, al escribir aquí saltan los atajos de la web (YouTube, Gmail…).
    for (const c of [campo, $(".alerta-max")]) {
      for (const tipo of ["keydown", "keypress", "keyup"]) c.addEventListener(tipo, (event) => event.stopPropagation());
    }
    document.documentElement.appendChild(host);
    document.addEventListener("mousedown", fuera, true);
    document.addEventListener("keydown", tecla, true);
    // Si estrechas la ventana con la tarjeta abierta, se quedaba cortada.
    addEventListener("resize", colocar);
    addEventListener("resize", recolocarRayas);
  }

  // Al estrechar la ventana el texto cambia de sitio, y la raya con él; sin
  // volver a trazarla, que no es una conversión nueva.
  function recolocarRayas() {
    pintarRayas(false);
  }

  // Una raya dorada debajo de lo que has convertido, que se traza al abrir la
  // tarjeta: así se sabe de qué precio habla aunque luego se pierda la selección.
  function subrayar() {
    quitarSubrayado();
    const sel = getSelection();
    rango = sel && sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0).cloneRange() : null;
    pintarRayas(true);
  }

  function pintarRayas(animar) {
    subrayado?.remove();
    subrayado = null;
    if (!rango) return;
    // getClientRects da un trozo por cada nodo de texto: "£" en un <span> y
    // "12.99" en otro salían como dos rayas. Las junto por renglón.
    const renglones = new Map();
    for (const r of rango.getClientRects()) {
      if (r.width < 2) continue;
      const clave = Math.round(r.bottom);
      const hay = renglones.get(clave);
      renglones.set(clave, hay
        ? { left: Math.min(hay.left, r.left), right: Math.max(hay.right, r.right), bottom: clave }
        : { left: r.left, right: r.right, bottom: clave });
    }
    if (renglones.size === 0) return;

    subrayado = document.createElement("conversor-subrayado");
    subrayado.style.cssText = "all: initial; position: absolute; top: 0; left: 0; z-index: 2147483646; pointer-events: none;";
    const sombra = subrayado.attachShadow({ mode: "open" });
    const capa = document.createElement("div");
    capa.classList.toggle("is-quieta", !animar);
    [...renglones.values()].slice(0, 6).forEach((r, i) => {
      const raya = document.createElement("span");
      raya.className = "raya";
      raya.style.cssText = `left: ${r.left + scrollX}px; top: ${r.bottom + scrollY + 1}px; width: ${r.right - r.left}px; --i: ${i};`;
      capa.append(raya);
    });
    const estilo = document.createElement("style");
    estilo.textContent = CSS_RAYA;
    sombra.append(estilo, capa);
    document.documentElement.appendChild(subrayado);
  }

  function quitarSubrayado() {
    subrayado?.remove();
    subrayado = null;
    rango = null;
  }

  // Dónde está lo seleccionado, en coordenadas de la página para que la tarjeta
  // se mueva con el scroll. En un input el rango no mide nada y uso el input.
  function medirSeleccion() {
    const sel = getSelection();
    let r = sel && sel.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : null;
    if (!r || (r.width === 0 && r.height === 0)) {
      r = document.activeElement && document.activeElement !== document.body
        ? document.activeElement.getBoundingClientRect()
        : { left: innerWidth / 2, right: innerWidth / 2, top: 80, bottom: 80, width: 0 };
    }
    return {
      centro: r.left + r.width / 2 + scrollX,
      arriba: r.top + scrollY,
      abajo: r.bottom + scrollY,
      ancho: r.width,
    };
  }

  // Debajo de la selección si cabe; si no, encima. Y sin salirse por los lados,
  // con la flecha apuntando siempre a la selección aunque la tarjeta se mueva.
  function colocar() {
    const tarjeta = $(".tarjeta");
    const alto = tarjeta.offsetHeight;
    // Si la has movido tú, ahí se queda; solo la meto si se sale.
    if (suelta) {
      ponerSuelta(suelta.x, suelta.y);
      return;
    }
    const cabeAbajo = ancla.abajo - scrollY + HUECO + alto < innerHeight;
    const arriba = !cabeAbajo && ancla.arriba - scrollY - HUECO - alto > 0;

    const minX = scrollX + 8;
    const maxX = scrollX + document.documentElement.clientWidth - ANCHO - 8;
    const left = Math.min(Math.max(ancla.centro - ANCHO / 2, minX), maxX);
    const top = arriba ? ancla.arriba - HUECO - alto : ancla.abajo + HUECO;

    host.style.left = `${left}px`;
    host.style.top = `${top}px`;
    tarjeta.classList.toggle("arriba", arriba);
    const flecha = Math.min(Math.max(ancla.centro - left, 18), ANCHO - 18);
    tarjeta.style.setProperty("--flecha", `${flecha}px`);
  }

  function ponerSuelta(x, y) {
    const alto = $(".tarjeta").offsetHeight;
    const maxX = scrollX + document.documentElement.clientWidth - ANCHO - 8;
    const maxY = scrollY + innerHeight - alto - 8;
    suelta = { x: Math.max(Math.min(x, maxX), scrollX + 8), y: Math.max(Math.min(y, maxY), scrollY + 8) };
    host.style.left = `${suelta.x}px`;
    host.style.top = `${suelta.y}px`;
  }

  // Mover la tarjeta cuando tapa lo que querías leer. Hasta los cuatro píxeles
  // no la levanto, que un clic con mal pulso la despegaba del precio.
  function coger(event) {
    if (event.button !== 0 || event.target.closest("button")) return;
    agarre = {
      dx: event.pageX - parseFloat(host.style.left),
      dy: event.pageY - parseFloat(host.style.top),
      x: event.pageX,
      y: event.pageY,
      giro: 0,
      movida: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function arrastrar(event) {
    if (!agarre) return;
    if (!agarre.movida && Math.hypot(event.pageX - agarre.x, event.pageY - agarre.y) < 4) return;
    agarre.movida = true;
    $(".tarjeta").classList.add("is-cogida", "is-suelta");
    ponerSuelta(event.pageX - agarre.dx, event.pageY - agarre.dy);
    if (sinMovimiento.matches) return;
    // Cuelga un poco hacia atrás, según lo rápido que vaya.
    agarre.giro = agarre.giro * 0.8 + Math.max(-4, Math.min(4, event.movementX * 0.35)) * 0.2;
    host.style.transformOrigin = `${agarre.dx}px ${agarre.dy}px`;
    host.style.transition = "transform 120ms ease-out";
    host.style.transform = `rotate(${agarre.giro.toFixed(2)}deg) scale(1.02)`;
  }

  function soltar() {
    if (!agarre) return;
    agarre = null;
    $(".tarjeta").classList.remove("is-cogida");
    host.style.transition = "transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    host.style.transform = "";
  }

  // Con doble clic vuelve con su precio, por el camino corto.
  function devolver(event) {
    if (!suelta || event.target.closest("button")) return;
    const antes = { x: parseFloat(host.style.left), y: parseFloat(host.style.top) };
    suelta = null;
    $(".tarjeta").classList.remove("is-suelta");
    colocar();
    if (sinMovimiento.matches) return;
    const dx = antes.x - parseFloat(host.style.left);
    const dy = antes.y - parseFloat(host.style.top);
    host.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
  }

  // El precio, en las coordenadas de la tarjeta. Sin nada seleccionado no mide
  // nada, y le doy el tamaño de una cifra corta para que no salga de un punto.
  function cajaDelPrecio() {
    const ancho = Math.max(ancla.ancho ?? 0, 36);
    const alto = Math.max(ancla.abajo - ancla.arriba, 18);
    return {
      left: `${ancla.centro - ancho / 2 - parseFloat(host.style.left)}px`,
      top: `${ancla.arriba + (ancla.abajo - ancla.arriba - alto) / 2 - parseFloat(host.style.top)}px`,
      width: `${ancho}px`,
      height: `${alto}px`,
      borderRadius: "6px",
    };
  }

  function cajaDeLaTarjeta() {
    const tarjeta = $(".tarjeta");
    const pinta = getComputedStyle(tarjeta);
    return {
      left: "0px",
      top: "0px",
      width: `${tarjeta.offsetWidth}px`,
      height: `${tarjeta.offsetHeight}px`,
      borderRadius: pinta.borderTopLeftRadius,
      backgroundColor: pinta.backgroundColor,
      borderColor: pinta.borderTopColor,
      boxShadow: pinta.boxShadow,
    };
  }

  // Sale con el dorado del subrayado y se va volviendo cristal por el camino.
  function nacer() {
    const tarjeta = $(".tarjeta");
    const estela = $(".estela");
    estela.getAnimations().forEach((a) => a.cancel());
    tarjeta.classList.remove("is-naciendo");
    if (sinMovimiento.matches) return;
    const dorado = getComputedStyle(tarjeta).getPropertyValue("--dorado-glow");
    const precio = { ...cajaDelPrecio(), backgroundColor: dorado, borderColor: "transparent", boxShadow: "none", opacity: 0 };
    const llena = cajaDeLaTarjeta();
    estela.hidden = false;
    void tarjeta.offsetWidth;
    tarjeta.classList.add("is-naciendo");
    // La curva va en el tramo en que crece: puesta a toda la animación, con lo
    // que frena esta, se estiraba casi de golpe.
    estela.animate([
      precio,
      { ...precio, opacity: 1, offset: 0.1, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      { ...llena, opacity: 1, offset: 0.45 },
      // Se va pronto: mide lo que la tarjeta cargando, y con la cifra es más alta.
      { ...llena, opacity: 0, offset: 0.7 },
      { ...llena, opacity: 0 },
    ], 560).finished
      .then(() => { estela.hidden = true; })
      .catch(() => {});
  }

  // Al revés: la tarjeta se apaga y el cristal vuelve a meterse en el precio.
  function morir() {
    const estela = $(".estela");
    const precio = { ...cajaDelPrecio(), borderColor: "transparent", boxShadow: "none", opacity: 0 };
    estela.getAnimations().forEach((a) => a.cancel());
    estela.hidden = false;
    return estela.animate([
      cajaDeLaTarjeta(),
      { ...precio, backgroundColor: getComputedStyle($(".tarjeta")).getPropertyValue("--dorado-glow") },
    ], { duration: 300, easing: "cubic-bezier(0.55, 0, 0.75, 0.2)" }).finished;
  }

  function recortar(texto, max = 42) {
    const limpio = String(texto ?? "").replace(/\s+/g, " ").trim();
    return limpio.length > max ? `${limpio.slice(0, max - 1)}…` : limpio;
  }

  // La cifra sube desde cero en vez de aparecer de golpe.
  function contar(destino) {
    const valor = $(".valor");
    const id = ++cuenta;
    if (sinMovimiento.matches) {
      valor.textContent = nf.format(destino);
      return;
    }
    const inicio = performance.now();
    const DURA = 700;
    const paso = (ahora) => {
      if (id !== cuenta) return;
      const t = Math.min((ahora - inicio) / DURA, 1);
      const suave = 1 - (1 - t) ** 3;
      valor.textContent = nf.format(destino * suave);
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  const citar = (texto) => (datos.textos?.cita ?? "«{texto}»").replace("{texto}", recortar(texto));

  function traducir(d) {
    if (d.locale) nf = formatoDe(d.locale);
    if (!d.textos) return;
    $(".tarjeta").setAttribute("aria-label", d.textos.dialogo);
    $(".cerrar").setAttribute("aria-label", d.textos.cerrar);
    $(".marca").title = d.textos.mover;
    const copiar = $(".copiar");
    if (!copiar.classList.contains("is-hecho")) copiar.textContent = d.textos.copiar;
    const gasto = $(".gasto");
    if (!gasto.classList.contains("is-hecho")) gasto.textContent = d.textos.gasto;
    $(".escribir").textContent = d.textos.escribir ?? "Escribir";
    $(".avisar").title = d.textos.avisar;
    $(".avisar").setAttribute("aria-label", d.textos.avisar);
    $(".alerta label").textContent = d.textos.avisoEtiqueta;
    $(".alerta-ok").textContent = d.textos.avisoOk;
    $(".guardar").title = d.textos.guardar;
    $(".guardar").setAttribute("aria-label", d.textos.guardar);
    rotularBolsa(d.textos);
    textosGirar = { girar: d.textos.girar, volver: d.textos.volver };
    rotularGirar();
    $(".concepto").placeholder = d.textos.concepto;
    $(".concepto").setAttribute("aria-label", d.textos.concepto);
  }

  // Con la tarjeta ya abierta, otra conversión no puede heredar el "Apuntado".
  function prepararGasto() {
    const boton = $(".gasto");
    boton.disabled = false;
    boton.classList.remove("is-hecho");
    $(".concepto").disabled = false;
    $(".concepto").value = "";
  }

  function mostrar(d) {
    if (!host) crear();
    const tarjeta = $(".tarjeta");
    tarjeta.classList.remove("is-saliendo");
    datos = d;
    ponerCara(false);
    $(".girar").hidden = d.estado !== "ok";
    if (d.estado === "cargando") {
      prepararGasto();
      enCompras = null;
    }
    traducir(d);
    // Mientras carga, con una medida o con un error no hay billete que enseñar.
    if (d.estado !== "ok") pintarBillete(null);

    if (d.estado === "cargando") {
      ancla = medirSeleccion();
      suelta = null;
      tarjeta.classList.remove("is-suelta");
      campo = campoEditable();
      subrayar();
      // Si ya había una abierta, que vuelva a entrar en su sitio nuevo.
      tarjeta.style.animation = "none";
      void tarjeta.offsetWidth;
      tarjeta.style.animation = "";
      nace = true;
    }

    tarjeta.classList.toggle("is-cargando", d.estado === "cargando");
    tarjeta.classList.toggle("is-ok", d.estado === "ok" || d.estado === "medida");
    tarjeta.classList.toggle("is-medida", d.estado === "medida");
    tarjeta.classList.toggle("is-fecha", d.estado === "medida" && Boolean(d.fecha));
    tarjeta.classList.toggle("is-error", d.estado === "error" || d.estado === "nada");
    const escribible = Boolean(campo && d.escribir && (d.estado === "ok" || d.estado === "medida"));
    tarjeta.classList.toggle("is-escribible", escribible);
    $(".escribir").hidden = !escribible;
    $(".escribir").classList.remove("is-hecho");
    if (escribible) $(".escribir").title = (d.textos?.escribirTitulo ?? "{texto}").replace("{texto}", d.escribir);

    if (d.estado === "ok") {
      $(".original").textContent = d.original;
      $(".codigo").textContent = d.to;
      $(".meta").textContent = d.fecha ? `${d.tasa} · ${d.fecha}` : d.tasa;
      $(".nota").textContent = d.nota ?? "";
      pintarDcc(d.dcc);
      pintarGuardado(d.guardado);
      pintarVisto(d.visto);
      pintarAlerta(d.aviso);
      pintarFuera(d.fuera);
      pintarOtras(d.otras);
      pintarTrabajo(d.trabajo);
      pintarAlli(d.alli);
      pintarPresupuesto(d.presupuesto);
      pintarBillete(d.billete);
      contar(d.resultado);
    } else if (d.estado === "medida") {
      // Aquí no hay cifra que contar: es un texto, y a veces con dos resultados.
      cuenta++;
      $(".original").textContent = d.original;
      const lineas = d.fecha ? d.texto.split(" · ") : [];
      if (lineas.length) {
        $(".valor").replaceChildren(...lineas.map((t, i) => {
          const linea = document.createElement("span");
          linea.className = "fecha-linea";
          linea.style.setProperty("--i", i);
          linea.textContent = t;
          return linea;
        }));
      } else {
        $(".valor").textContent = d.texto;
      }
      $(".valor").classList.toggle("is-larga", !d.fecha && d.texto.length > 16);
      $(".codigo").textContent = "";
      $(".nota").textContent = d.nota ?? "";
      pintarDcc(null);
      pintarGuardado(null);
      pintarVisto(null);
      pintarAlerta(null);
      pintarFuera(null);
      pintarPresupuesto(null);
    } else if (d.estado === "cargando") {
      $(".original").textContent = citar(d.original);
      pintarDcc(null);
      pintarGuardado(null);
      pintarVisto(null);
      pintarAlerta(null);
      pintarFuera(null);
      pintarPresupuesto(null);
    } else {
      // Con el atajo y nada seleccionado no hay texto que citar: mejor nada que «».
      $(".original").textContent = d.original ? citar(d.original) : "";
      $(".aviso").textContent = d.mensaje;
      pintarDcc(null);
      pintarGuardado(null);
      pintarVisto(null);
      pintarAlerta(null);
      pintarFuera(null);
      pintarPresupuesto(null);
    }

    // Con el atajo y nada seleccionado llega sin pasar por "cargando", y sin
    // esto se quedaba en la esquina de la página.
    if (!ancla) {
      ancla = medirSeleccion();
      subrayar();
      nace = true;
    }
    colocar();
    if (nace) nacer();
    nace = false;
    if (escribible) $(".escribir").focus({ preventScroll: true });
    else if (d.estado === "ok" || d.estado === "medida") $(".copiar").focus({ preventScroll: true });
  }

  // Si lo seleccionado está en algo donde se escribe, me apunto dónde: al pulsar
  // la tarjeta el campo pierde el foco y la selección se va con él.
  function campoEditable() {
    const activo = document.activeElement;
    if (activo instanceof HTMLTextAreaElement || activo instanceof HTMLInputElement) {
      if (activo.readOnly || activo.disabled) return null;
      // Los type="number" o "email" lanzan al pedirles la selección.
      try {
        if (activo.selectionStart === activo.selectionEnd) return null;
        return { el: activo, inicio: activo.selectionStart, fin: activo.selectionEnd };
      } catch (error) {
        return null;
      }
    }
    const sel = getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
    const nodo = sel.anchorNode;
    const el = nodo?.nodeType === Node.ELEMENT_NODE ? nodo : nodo?.parentElement;
    if (!el?.isContentEditable) return null;
    return { el, rango: sel.getRangeAt(0).cloneRange() };
  }

  // Detrás de lo seleccionado, sin contar los espacios del final. Con insertText
  // entra en el Cmd+Z del campo y la web se entera como si lo hubieras tecleado.
  function escribir() {
    if (!campo || !datos?.escribir || !campo.el.isConnected) return;
    const { el } = campo;
    const texto = ` ${datos.escribir}`;
    el.focus({ preventScroll: true });
    let pos = null;
    if (campo.rango) {
      const r = campo.rango.cloneRange();
      r.collapse(false);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
    } else {
      pos = campo.inicio + el.value.slice(campo.inicio, campo.fin).trimEnd().length;
      el.setSelectionRange(pos, pos);
    }
    let hecho = false;
    try {
      hecho = document.execCommand("insertText", false, texto);
    } catch (error) {
      hecho = false;
    }
    if (!hecho && pos !== null) {
      el.setRangeText(texto, pos, pos, "end");
      el.dispatchEvent(new Event("input", { bubbles: true }));
      hecho = true;
    }
    if (!hecho) return;
    campo = null;
    const boton = $(".escribir");
    boton.classList.add("is-hecho");
    setTimeout(cerrar, sinMovimiento.matches ? 0 : 450);
  }

  // Cerrado cada vez: lo que abriste para otro precio no tiene por qué seguir abierto.
  function pintarBillete(b) {
    for (const clase of [".billete", ".hilo", ".micro"]) $(clase).hidden = !b;
    if (!b) {
      $(".tarjeta").classList.remove("con-alli");
      $(".trasluz").hidden = true;
      return;
    }
    $(".billete").querySelectorAll("path").forEach((trazo, i) => trazo.setAttribute("d", b.trazos[i]));
    $(".simbolo").textContent = b.simbolo;
    // "CHF" o "MX$" a 40 px se salían de la roseta, como en el popup.
    $(".simbolo").style.fontSize = `${[40, 40, 30, 22][Math.min(b.simbolo.length, 3)]}px`;
    $(".micro").textContent = b.micro;
    const alli = b.alli;
    $(".tarjeta").classList.toggle("con-alli", Boolean(alli));
    $(".trasluz").hidden = !alli;
    if (!alli) return;
    $(".tarjeta").style.setProperty("--alli", alli.color);
    $(".trasluz__valor").textContent = alli.valor ?? "";
    $(".trasluz__simbolo").textContent = alli.simbolo;
    $(".trasluz").classList.toggle("is-solo", !alli.valor);
    // Los de 10 000 wones no caben a 22 px en la ventana.
    $(".trasluz__valor").style.fontSize = alli.valor?.length > 4 ? "15px" : "";
  }

  // El tono del hilo según dónde está el ratón, como tonoHolograma de luz.js,
  // que aquí no está: la tarjeta va sola en la página de otro.
  function moverHolo(event) {
    const tarjeta = $(".tarjeta");
    const r = tarjeta.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width));
    tarjeta.style.setProperty("--holo", `${Math.round(x * 300)}deg`);
  }

  // Con la voz de la página: el service worker no puede hablar sin otro permiso.
  function pintarAlli(a) {
    const boton = $(".alli");
    boton.hidden = !a || !("speechSynthesis" in window);
    boton.classList.remove("is-diciendo");
    if (boton.hidden) return;
    $(".alli-texto").textContent = a.texto;
    $(".alli-texto").dir = a.rtl ? "rtl" : "ltr";
    $(".alli-texto").lang = a.lang;
    boton.title = a.titulo;
    boton.onclick = () => {
      speechSynthesis.cancel();
      const frase = new SpeechSynthesisUtterance(a.texto);
      frase.lang = a.lang;
      const voz = speechSynthesis.getVoices().find((v) => v.lang === a.lang) ?? speechSynthesis.getVoices().find((v) => v.lang.startsWith(a.lang.split("-")[0]));
      if (voz) frase.voice = voz;
      frase.onend = frase.onerror = () => boton.classList.remove("is-diciendo");
      boton.classList.add("is-diciendo");
      speechSynthesis.speak(frase);
    };
  }

  function pintarOtras(o) {
    const caja = $(".otras");
    caja.hidden = !o;
    $(".abrir-otras").setAttribute("aria-expanded", "false");
    const lista = $(".cuenta-otras ul");
    lista.replaceChildren();
    if (!o) return;
    $(".abrir-otras").textContent = o.boton;
    for (const [i, f] of o.filas.entries()) {
      const fila = document.createElement("li");
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "otra";
      boton.style.setProperty("--i", i);
      boton.title = o.copiar.replace("{texto}", f.texto);
      const bandera = document.createElement("span");
      bandera.className = "otra-bandera";
      bandera.textContent = f.bandera;
      const cifra = document.createElement("span");
      cifra.textContent = f.texto;
      const hecho = document.createElement("span");
      hecho.className = "otra-copiado";
      hecho.textContent = datos?.textos?.copiado ?? "Copiado";
      boton.append(bandera, cifra, hecho);
      boton.addEventListener("click", () => copiarOtra(f.copia, boton));
      fila.append(boton);
      lista.append(fila);
    }
  }

  // Hay webs que no dejan usar el portapapeles moderno: ahí, a la antigua.
  async function alPortapapeles(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (error) {
      const campo = document.createElement("textarea");
      campo.value = texto;
      campo.style.cssText = "position:fixed;top:-100px;opacity:0";
      document.body.appendChild(campo);
      campo.select();
      let hecho = false;
      try {
        hecho = document.execCommand("copy");
      } catch (otro) {
        hecho = false;
      }
      campo.remove();
      return hecho;
    }
  }

  async function copiarOtra(texto, boton) {
    if (!(await alPortapapeles(texto))) return;
    boton.classList.add("is-hecho");
    setTimeout(() => boton.classList.remove("is-hecho"), 1400);
  }

  function pintarFuera(f) {
    const caja = $(".fuera");
    caja.hidden = !f;
    $(".abrir-fuera").setAttribute("aria-expanded", "false");
    if (!f) return;
    $(".abrir-fuera").textContent = f.boton;
    $(".fuera-total").textContent = f.total;
    $(".fuera-detalle").textContent = f.detalle;
  }

  // Plegada cada vez, con lo propuesto: la de otro precio no vale para este.
  function pintarAlerta(a) {
    const boton = $(".avisar");
    boton.hidden = !a;
    boton.setAttribute("aria-expanded", "false");
    boton.classList.remove("is-hecho");
    $(".alerta").hidden = true;
    $(".alerta").classList.remove("is-mal");
    if (!a) return;
    $(".alerta-max").value = a.sugerido;
    $(".alerta-max").setAttribute("aria-label", a.campo);
  }

  function abrirAlerta() {
    const boton = $(".avisar");
    const abrir = boton.getAttribute("aria-expanded") !== "true";
    boton.setAttribute("aria-expanded", String(abrir));
    $(".alerta").hidden = !abrir;
    colocar();
    if (abrir) {
      $(".alerta-max").focus({ preventScroll: true });
      $(".alerta-max").select();
    } else {
      boton.focus({ preventScroll: true });
    }
  }

  async function avisar() {
    if (!datos || datos.estado !== "ok") return;
    const enviados = datos;
    let respuesta;
    try {
      respuesta = await chrome.runtime.sendMessage({
        tipo: "avisarTarjeta",
        cantidad: enviados.cantidad,
        from: enviados.from,
        to: enviados.to,
        maximo: $(".alerta-max").value,
      });
    } catch (error) {
      respuesta = null;
    }
    if (!raiz || datos !== enviados) return;
    const caja = $(".alerta");
    if (respuesta?.ok) {
      caja.hidden = true;
      $(".avisar").setAttribute("aria-expanded", "false");
      $(".avisar").classList.add("is-hecho");
      $(".copiar").focus({ preventScroll: true });
    } else {
      caja.classList.remove("is-mal");
      void caja.offsetWidth;
      caja.classList.add("is-mal");
    }
    $(".nota").textContent = respuesta?.mensaje ?? "";
    colocar();
  }

  function pintarGuardado(g) {
    const caja = $(".guardado");
    caja.hidden = !g;
    $(".guardar").setAttribute("aria-pressed", String(Boolean(g?.esEste)));
    if (!g) return;
    caja.dataset.tono = g.tono;
    caja.textContent = g.texto;
  }

  function pintarVisto(v) {
    const caja = $(".visto");
    caja.hidden = !v;
    if (!v) return;
    caja.dataset.tono = v.tono;
    caja.textContent = v.texto;
  }

  function pintarDcc(d) {
    const caja = $(".dcc");
    caja.hidden = !d;
    if (!d) return;
    caja.dataset.tono = d.tono;
    caja.textContent = d.texto;
    caja.style.animation = "none";
    void caja.offsetWidth;
    caja.style.animation = "";
  }

  function pintarTrabajo(t) {
    const caja = $(".trabajo");
    caja.hidden = !t;
    if (!t) return;
    $(".trabajo-texto").textContent = t.texto;
    caja.title = t.titulo;
    const reloj = $(".reloj");
    reloj.style.animation = "none";
    void reloj.offsetWidth;
    reloj.style.animation = "";
  }

  // Va con la tarjeta del viaje abierto; sin presupuesto o en otra divisa no sale.
  function pintarPresupuesto(p) {
    const caja = $(".presupuesto");
    caja.hidden = !p;
    if (!p) return;
    caja.dataset.tono = p.tono;
    caja.style.setProperty("--desde", `${p.desde * 100}%`);
    caja.style.setProperty("--trozo", `${p.trozo * 100}%`);
    $(".frase").textContent = p.texto;
    // Si cambia de conversión con la tarjeta abierta, que vuelva a crecer.
    for (const el of [caja, $(".esto")]) {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    }
  }

  function rotularGirar() {
    const boton = $(".girar");
    const detras = boton.getAttribute("aria-pressed") === "true";
    const texto = detras ? textosGirar.volver : textosGirar.girar;
    boton.title = texto;
    boton.setAttribute("aria-label", texto);
  }

  // Sin animar: al llegar otra conversión se vuelve de frente sin más.
  function ponerCara(detras) {
    const tarjeta = $(".tarjeta");
    tarjeta.classList.toggle("is-dorso", detras);
    $(".dorso").hidden = !detras;
    $(".girar").setAttribute("aria-pressed", String(detras));
    rotularGirar();
  }

  // Media vuelta hasta ponerse de canto, cambio de cara y la otra media. Con
  // animate y no con una clase: la de entrar está en la propia tarjeta, y al
  // quitar la clase volvía a entrar entera.
  function girar() {
    const tarjeta = $(".tarjeta");
    const detras = !tarjeta.classList.contains("is-dorso");
    if (detras) pedirDorso();
    if (sinMovimiento.matches) {
      ponerCara(detras);
      return;
    }
    tarjeta.getAnimations().filter((a) => a.id === "girar").forEach((a) => a.cancel());
    const canto = "perspective(900px) rotateY(90deg) scale(0.96)";
    const vuelta = tarjeta.animate([
      { transform: "none", easing: "cubic-bezier(0.55, 0, 0.9, 0.4)" },
      { transform: canto, offset: 0.5, easing: "cubic-bezier(0.1, 0.6, 0.35, 1.25)" },
      { transform: "none" },
    ], { duration: 460, id: "girar" });
    vuelta.id = "girar";
    setTimeout(() => {
      if (raiz && vuelta.playState !== "idle") ponerCara(detras);
      if (detras && raiz) dibujarDorso();
    }, 230);
  }

  function dibujarDorso() {
    const dorso = $(".dorso");
    dorso.classList.remove("is-dibujando");
    void dorso.offsetWidth;
    dorso.classList.add("is-dibujando");
  }

  async function pedirDorso() {
    if (!datos || datos.estado !== "ok") return;
    const enviados = datos;
    const dorso = $(".dorso");
    if (dorso.dataset.par === `${enviados.from}-${enviados.to}`) return;
    const yo = ++pidiendoDorso;
    dorso.classList.add("is-cargando");
    dorso.removeAttribute("data-sentido");
    for (const sel of [".dorso-titulo", ".dorso-fechas", ".dorso-cambio", ".dorso-tasa", ".dorso-extremos"]) $(sel).textContent = "";
    $(".dorso-titulo").textContent = textosGirar.girar;
    let respuesta;
    try {
      respuesta = await chrome.runtime.sendMessage({ tipo: "dorsoTarjeta", from: enviados.from, to: enviados.to });
    } catch (error) {
      respuesta = null;
    }
    if (!raiz || datos !== enviados || yo !== pidiendoDorso) return;
    dorso.classList.remove("is-cargando");
    const d = respuesta?.dorso;
    if (!d) {
      $(".dorso-extremos").textContent = respuesta?.mensaje ?? "";
      return;
    }
    dorso.dataset.par = `${enviados.from}-${enviados.to}`;
    dorso.dataset.sentido = d.sentido;
    $(".dorso-titulo").textContent = d.titulo;
    $(".dorso-fechas").textContent = d.fechas;
    $(".dorso-cambio").textContent = d.cambio;
    $(".dorso-tasa").textContent = d.tasa;
    $(".dorso-extremos").textContent = d.extremos;
    $(".dorso-linea").setAttribute("d", d.linea);
    $(".dorso-area").setAttribute("d", d.area);
    $(".dorso-piloto").style.setProperty("--y", `${(d.yUltimo / 20) * 100}%`);
    // Si llega cuando ya está de espaldas, se dibuja ahora.
    if (!dorso.hidden) dibujarDorso();
  }

  function cerrar() {
    if (!host) return;
    const tarjeta = $(".tarjeta");
    if (tarjeta.classList.contains("is-saliendo")) return;
    cuenta++;
    if ($(".alli").classList.contains("is-diciendo")) speechSynthesis.cancel();
    document.removeEventListener("mousedown", fuera, true);
    document.removeEventListener("keydown", tecla, true);
    removeEventListener("resize", colocar);
    removeEventListener("resize", recolocarRayas);
    const quitar = () => {
      host?.remove();
      host = null;
      raiz = null;
      ancla = null;
      suelta = null;
      agarre = null;
      campo = null;
      quitarSubrayado();
    };
    if (sinMovimiento.matches) return quitar();
    const vuelta = morir();
    tarjeta.classList.remove("is-naciendo");
    tarjeta.classList.add("is-saliendo");
    subrayado?.shadowRoot.querySelector("div").classList.add("is-saliendo");
    // Si se cancela es que ha vuelto a abrirse a mitad, y entonces se queda.
    vuelta.then(quitar, () => {});
  }

  function fuera(event) {
    if (host && !event.composedPath().includes(host)) cerrar();
  }

  function tecla(event) {
    if (event.key !== "Escape") return;
    // Con la fila del aviso abierta, el primer Esc cierra solo la fila.
    if ($(".alerta").hidden) cerrar();
    else abrirAlerta();
  }

  // Igual que el botón del popup: el número a secas, que es lo que quieres al
  // pegarlo en una hoja de cálculo. Me llega hecho, con el decimal del idioma.
  // Con Shift, la frase entera, como en el popup.
  async function copiar(event) {
    if (!datos || (datos.estado !== "ok" && datos.estado !== "medida")) return;
    const numero = datos.copia ?? datos.resultado.toFixed(2).replace(".", ",");
    const texto = event?.shiftKey && datos.frase ? datos.frase : numero;
    const hecho = await alPortapapeles(texto);

    const boton = $(".copiar");
    boton.textContent = hecho ? datos.textos?.copiado ?? "Copiado" : datos.textos?.fallo ?? "No se pudo";
    boton.classList.toggle("is-hecho", hecho);
    clearTimeout(avisoCopiado);
    avisoCopiado = setTimeout(() => {
      if (!raiz) return;
      boton.textContent = datos?.textos?.copiar ?? "Copiar";
      boton.classList.remove("is-hecho");
    }, 1400);
  }

  async function apuntar() {
    const boton = $(".gasto");
    if (!datos || datos.estado !== "ok" || boton.disabled) return;
    const enviados = datos;
    boton.disabled = true;
    let respuesta;
    try {
      respuesta = await chrome.runtime.sendMessage({
        tipo: "apuntarTarjeta",
        cantidad: enviados.cantidad,
        from: enviados.from,
        to: enviados.to,
        concepto: $(".concepto").value,
      });
    } catch (error) {
      // Pasa si recargas la extensión con la tarjeta abierta.
      respuesta = { ok: false, mensaje: enviados.textos.noApuntado };
    }
    if (!raiz || datos !== enviados) return;

    // Se queda en verde y sin poder pulsarse, para no apuntarlo dos veces.
    if (respuesta?.ok) {
      boton.textContent = enviados.textos.apuntado;
      boton.classList.add("is-hecho");
      $(".concepto").disabled = true;
    } else {
      boton.disabled = false;
    }
    $(".nota").textContent = respuesta?.mensaje ?? enviados.textos.noApuntado;
    colocar();
  }

  async function guardar() {
    if (!datos || datos.estado !== "ok") return;
    const enviados = datos;
    let respuesta;
    try {
      respuesta = await chrome.runtime.sendMessage({
        tipo: "guardarTarjeta",
        cantidad: enviados.cantidad,
        from: enviados.from,
        web: location.hostname,
      });
    } catch (error) {
      respuesta = null;
    }
    if (!raiz || datos !== enviados) return;
    // Al guardar este, lo que decía del otro ya no vale: el otro ya no está.
    if (respuesta?.ok) pintarGuardado(respuesta.guardado ? { esEste: true, tono: "normal", texto: respuesta.mensaje } : null);
    if (!respuesta?.guardado) $(".nota").textContent = respuesta?.mensaje ?? "";
    colocar();
  }

  function rotularBolsa(textos) {
    const boton = $(".bolsa");
    boton.title = (enCompras ? textos.comprasQuitar : textos.compras) ?? "";
    boton.setAttribute("aria-label", boton.title);
    boton.setAttribute("aria-pressed", String(Boolean(enCompras)));
  }

  async function aCompras() {
    const boton = $(".bolsa");
    if (!datos || datos.estado !== "ok" || boton.disabled) return;
    const enviados = datos;
    boton.disabled = true;
    let respuesta;
    try {
      respuesta = await chrome.runtime.sendMessage({
        tipo: "comprasTarjeta",
        quitar: enCompras,
        cantidad: enviados.cantidad,
        from: enviados.from,
        to: enviados.to,
        concepto: $(".concepto").value.trim() || enviados.producto || location.hostname.replace(/^www\./, ""),
      });
    } catch (error) {
      respuesta = null;
    }
    if (!raiz) return;
    boton.disabled = false;
    if (datos !== enviados) return;
    if (respuesta?.ok) {
      enCompras = respuesta.id;
      rotularBolsa(enviados.textos);
      boton.classList.remove("is-llena");
      void boton.offsetWidth;
      boton.classList.toggle("is-llena", Boolean(enCompras));
    }
    $(".nota").textContent = respuesta?.mensaje ?? enviados.textos.noApuntado;
    colocar();
  }

  window.__conversorDivisas = { mostrar, cerrar };
})();
