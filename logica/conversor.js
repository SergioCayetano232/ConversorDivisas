// Lo que rodea a la conversión: los pares recientes, las otras divisas, la
// chuleta, la comisión y el impuesto.

// Guardo uno más de los que enseño, porque el par que tienes puesto está en la
// lista pero no sale como pastilla. Tres pastillas caben en una fila; con
// cuatro saltaba a dos y el popup pasaba de 600 px, que es donde Chrome corta.
const RECIENTES_MAX = 4;
// Uno menos que el máximo: si fijas todos, el par nuevo no tendría dónde entrar.
const FIJOS_MAX = RECIENTES_MAX - 1;

const esPar = (p, from, to) => p.from === from && p.to === to;

// Los fijos van siempre delante y en el orden en que los fijaste; detrás, el
// resto, del último al más viejo.
function apuntarReciente(lista, from, to) {
  if (from === to) return lista;
  if (lista.some((p) => p.fijo && esPar(p, from, to))) return lista;
  const fijos = lista.filter((p) => p.fijo);
  const resto = lista.filter((p) => !p.fijo && !esPar(p, from, to));
  return [...fijos, { from, to }, ...resto].slice(0, RECIENTES_MAX);
}

function fijarReciente(lista, from, to) {
  const par = lista.find((p) => esPar(p, from, to));
  if (!par) return lista;
  const fijos = lista.filter((p) => p.fijo && !esPar(p, from, to));
  const resto = lista.filter((p) => !p.fijo && !esPar(p, from, to));
  if (par.fijo) return [...fijos, { from, to }, ...resto];
  if (fijos.length >= FIJOS_MAX) return lista;
  return [...fijos, { from, to, fijo: true }, ...resto];
}

// Lo que venga del almacenamiento no me lo creo: puede no existir (versiones
// de antes) o traer una divisa que ya he quitado del array.
function leerRecientes(guardado) {
  if (!Array.isArray(guardado)) return [];
  const buenos = guardado
    .filter((p) => p && isValidCode(p.from) && isValidCode(p.to) && p.from !== p.to)
    .slice(0, RECIENTES_MAX)
    .map(({ from, to, fijo }) => (fijo === true ? { from, to, fijo } : { from, to }));
  // Por si vienen tocados a mano: más fijos de la cuenta, el resto se suelta.
  let fijos = 0;
  return buenos.map((p) => (p.fijo && ++fijos > FIJOS_MAX ? { from: p.from, to: p.to } : p));
}

function recientesVisibles(lista, from, to) {
  return lista.filter((p) => p.from !== from || p.to !== to).slice(0, RECIENTES_MAX - 1);
}

// Más de cinco filas y el popup se hace más alto que la pantalla de un portátil.
const EXTRAS_MAX = 5;
const EXTRAS_POR_DEFECTO = ["GBP", "JPY", "CHF"];

// Si no hay nada guardado es que nunca lo has tocado: le pongo unas cuantas
// para que se vea para qué sirve. Una lista vacía guardada sí la respeto.
function leerExtras(guardado) {
  if (!Array.isArray(guardado)) return [...EXTRAS_POR_DEFECTO];
  return [...new Set(guardado.filter(isValidCode))].slice(0, EXTRAS_MAX);
}

function anadirExtra(lista, code) {
  if (!isValidCode(code) || lista.includes(code) || lista.length >= EXTRAS_MAX) return lista;
  return [...lista, code];
}

function quitarExtra(lista, code) {
  return lista.filter((c) => c !== code);
}

// Arrastrando una encima de otra, se queda en su sitio y las de en medio se
// corren un hueco: como mover una carta en la mano.
function moverExtra(lista, code, destino) {
  const i = lista.indexOf(code);
  const j = lista.indexOf(destino);
  if (i === -1 || j === -1 || i === j) return lista;
  const nueva = [...lista];
  nueva.splice(i, 1);
  nueva.splice(j, 0, code);
  return nueva;
}

// Con el teclado, de una en una entre las que se ven: las del par están en la
// lista pero no en la rejilla, y saltarse una invisible parecería no hacer nada.
function moverExtraPaso(lista, code, paso, visibles = lista) {
  const k = visibles.indexOf(code);
  const destino = visibles[k + paso];
  return k === -1 || !destino ? lista : moverExtra(lista, code, destino);
}

// Las del par que tienes puesto ya salen arriba, no las repito.
function extrasVisibles(lista, from, to) {
  return lista.filter((c) => c !== from && c !== to);
}

function disponiblesParaAnadir(lista, from, to) {
  return CURRENCIES.map((c) => c.code).filter((c) => !lista.includes(c) && c !== from && c !== to);
}

// Con comisión, lo que pagarías de verdad; sin ella (0) sale lo de siempre.
function convertirExtras(cantidad, tasas, codes, comision = 0) {
  return codes.map((code) => ({
    code,
    valor: cantidad === null || typeof tasas?.[code] !== "number" ? null : conComision(cantidad * tasas[code], comision),
  }));
}

// La API da la serie como { "2026-09-29": { GBP: 0.86, JPY: 160 }, ... }: de
// ahí saco la semana de una divisa y cuánto se ha movido del primer día al último.
function semanaDe(rates, code) {
  const valores = Object.keys(rates ?? {})
    .sort()
    .map((dia) => rates[dia]?.[code])
    .filter((v) => typeof v === "number" && v > 0);
  if (valores.length < 2) return null;
  const cambio = cambioDesde(valores[0], valores.at(-1));
  return { valores, cambio, sentido: sentidoDe(cambio) };
}

// La cinta del pie: cada divisa con su tasa de hoy y lo que se ha movido desde
// el día anterior, como el teletipo de la bolsa. Sale de la misma semana.
function cintaCotizaciones(rates, codes) {
  return codes.map((code) => {
    const semana = semanaDe(rates, code);
    if (!semana) return null;
    const cambio = cambioDiario(semana.valores);
    return { code, tasa: semana.valores.at(-1), cambio, sentido: sentidoDe(cambio) };
  }).filter(Boolean);
}

// El minigráfico de cada casilla, en una caja de 100 × 20. Va de fondo detrás
// de la cifra, así que le dejo aire arriba y abajo para que no la pise entera.
function trazoMini(valores) {
  const min = Math.min(...valores);
  const span = Math.max(...valores) - min;
  const paso = 100 / (valores.length - 1);
  const puntos = valores.map((v, i) => {
    const y = span === 0 ? 10 : 17 - ((v - min) / span) * 14;
    return `${(i * paso).toFixed(2)},${y.toFixed(2)}`;
  });
  const linea = `M${puntos.join("L")}`;
  return { linea, area: `${linea}L100,20L0,20Z` };
}

// La cara de atrás de la tarjeta del clic derecho: el último mes del par, ya
// con los textos puestos, que la tarjeta no tiene ni tr ni formatos.
function dorsoTarjeta(puntos, from, to) {
  const buenos = (Array.isArray(puntos) ? puntos : []).filter((p) => p?.valor > 0 && typeof p.fecha === "string");
  if (buenos.length < 2) return null;
  const valores = buenos.map((p) => p.valor);
  const { linea, area } = trazoMini(valores);
  const cambio = cambioDesde(valores[0], valores.at(-1));
  const sentido = sentidoDe(cambio);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  // El último punto, para el piloto que late donde acaba la línea.
  const yUltimo = Number(linea.split(",").at(-1));
  return {
    linea, area, sentido, yUltimo,
    titulo: tr("dorso.titulo"),
    cambio: textoCambioDia({ cambio, sentido }),
    tasa: lineaTasa(valores.at(-1), from, to),
    extremos: tr("dorso.extremos", { max: tasaLegible(max), min: tasaLegible(min) }),
    fechas: `${fechaCorta(buenos[0].fecha)} – ${fechaCorta(buenos.at(-1).fecha)}`,
  };
}

const CHULETA = [1, 5, 10, 20, 50, 100];

// Con yenes o rupias una tabla de 1 a 100 no sirve para nada (100 JPY son
// céntimos), así que la subo de diez en diez hasta que la primera fila valga
// al menos medio en la otra divisa.
function escalaChuleta(rate) {
  if (!Number.isFinite(rate) || rate <= 0) return 1;
  let escala = 1;
  while (escala * rate < 0.5) escala *= 10;
  return escala;
}

// La escala sale de la tasa sin comisión: un 3 % no debe cambiar la tabla de
// 100 a 1.000 yenes.
function chuleta(rate, comision = 0) {
  const escala = escalaChuleta(rate);
  const hay = Number.isFinite(rate) && rate > 0;
  return CHULETA.map((n) => ({ cantidad: n * escala, valor: hay ? conComision(n * escala * rate, comision) : null }));
}

// En la tienda no vas a sacar el móvil para cada precio. Busco la cuenta más
// fácil que no se aparte más de un 4 %: antes "quítale un 10 %" que "por 0,92".
const TRUCO_TOLERANCIA = 0.04;

function candidatosTruco(rate) {
  const lista = [{ tipo: "igual", factor: 1, nivel: 0 }];
  for (let pct = 5; pct <= 30; pct += 5) {
    lista.push({ tipo: "mas", pct, factor: 1 + pct / 100, nivel: 1 });
    lista.push({ tipo: "menos", pct, factor: 1 - pct / 100, nivel: 1 });
  }
  const k = Math.floor(Math.log10(rate));
  for (let e = k - 1; e <= k + 1; e++) {
    // Quitar ceros y luego multiplicar es un paso más que multiplicar sin más.
    for (let d = 1; d <= 9; d++) lista.push({ tipo: "por", d, e, factor: d * 10 ** e, nivel: d === 1 ? 1 : e < 0 ? 2.5 : 2 });
  }
  for (let d = 10; d <= 99; d++) lista.push({ tipo: "por", d, e: k - 1, factor: d * 10 ** (k - 1), nivel: 4 });
  // Dividir solo entre números de 1,5 para arriba: "divide entre 0,2" no lo hace nadie.
  const kq = Math.floor(Math.log10(1 / rate));
  for (let e = Math.max(0, kq - 1); e <= kq + 1; e++) {
    // Mitades solo por debajo de 10: "entre 7,5" sí, "entre 12,5" ya no.
    for (let d = 1.5; d <= 20; d += d < 10 ? 0.5 : 1) {
      const nivel = !Number.isInteger(d) ? 3.5 : d < 10 ? 2 : 3;
      lista.push({ tipo: "entre", d, e, factor: 1 / (d * 10 ** e), nivel });
    }
  }
  return lista;
}

function trucoDeCabeza(rate) {
  if (!Number.isFinite(rate) || rate <= 0) return null;
  const lista = candidatosTruco(rate).map((c) => ({ ...c, desvio: c.factor / rate - 1 }));
  const buenos = lista.filter((c) => Math.abs(c.desvio) <= TRUCO_TOLERANCIA);
  // Si ninguno entra en el 4 % (pasa con 1,05 o 10,5), el que menos se aparte.
  if (buenos.length === 0) return lista.reduce((a, b) => (Math.abs(b.desvio) < Math.abs(a.desvio) ? b : a));
  return buenos.reduce((a, b) =>
    b.nivel < a.nivel || (b.nivel === a.nivel && Math.abs(b.desvio) < Math.abs(a.desvio)) ? b : a);
}

function textoTruco(truco) {
  if (!truco) return "";
  const { tipo, d, e } = truco;
  if (tipo === "igual") return tr("truco.igual");
  if (tipo === "mas" || tipo === "menos") return tr(`truco.${tipo}`, { pct: tr("pct", { n: truco.pct }) });
  const numero = (n) => numeros({ maximumFractionDigits: 1 }).format(Number(n.toPrecision(6)));
  // En cifra y con × y ÷: al lado de los botones caben unas veinte letras.
  const ceros = (n) => tr(n === 1 ? "truco.ceros.1" : "truco.ceros", { n });
  if (tipo === "entre") {
    return e >= 3 ? tr("truco.quitaEntre", { ceros: ceros(e), d: numero(d) }) : tr("truco.entre", { n: numero(d * 10 ** e) });
  }
  if (d === 1) return tr(e > 0 ? "truco.pon" : "truco.quita", { ceros: ceros(Math.abs(e)) });
  if (e >= 3) return tr("truco.porPon", { d: numero(d), ceros: ceros(e) });
  if (d * 10 ** e < 1) return tr("truco.quitaPor", { ceros: ceros(-e), d: numero(d) });
  return tr("truco.por", { n: numero(d * 10 ** e) });
}

// Para que sepas cuánto te fías: lo que se aparta de la cuenta buena.
function tituloTruco(truco) {
  if (!truco) return "";
  const pct = Math.round(Math.abs(truco.desvio) * 100);
  if (pct === 0) return tr("truco.clavado");
  return tr(truco.desvio > 0 ? "truco.deMas" : "truco.deMenos", { pct: tr("pct", { n: pct }) });
}

// Entrena el ojo: un precio de allí para adivinar cuánto es. De la escala de la
// chuleta a cien veces más, repartido en logaritmo para que salgan tanto cafés
// como cenas, y a dos cifras, que en una tienda nadie pone 3.718 yenes.
function preguntaOjo(rate, azar = Math.random) {
  if (!Number.isFinite(rate) || rate <= 0) return null;
  const bruto = escalaChuleta(rate) * 10 ** (azar() * 2);
  const paso = 10 ** Math.max(Math.floor(Math.log10(bruto)) - 1, 0);
  return Math.max(Math.round(bruto / paso) * paso, 1);
}

// Clavado hasta un 5 %, que es lo que se aparta el truco de cabeza; cerca hasta
// un 15 %, que aún te dice si algo es caro o barato.
const OJO_CLAVADO = 0.05;
const OJO_CERCA = 0.15;

function notaOjo(respuesta, correcta) {
  if (!(respuesta > 0) || !(correcta > 0)) return null;
  const error = respuesta / correcta - 1;
  // Redondeado: 21 por 20 da un 5,0000000000004 % y no contaba como clavado.
  const cuanto = Math.round(Math.abs(error) * 1e6) / 1e6;
  const tono = cuanto <= OJO_CLAVADO ? "clavado" : cuanto <= OJO_CERCA ? "cerca" : "lejos";
  return { error, tono };
}

const rachaOjo = (racha, nota) => (nota && nota.tono !== "lejos" ? racha + 1 : 0);

// Para el grupo del viaje. Las filas van entre ``` para que WhatsApp las ponga
// en letra de máquina y los números queden en columna.
function chuletaParaCompartir(filas, from, to, comision = 0) {
  if (filas.length === 0 || filas.some((f) => f.valor === null)) return "";
  const entero = numeros({ maximumFractionDigits: 0 });
  const izquierda = filas.map((f) => `${entero.format(f.cantidad)} ${from}`);
  const derecha = filas.map((f) => `${cifraConversion(f.valor)} ${to}`);
  const ancho = (lista) => Math.max(...lista.map((t) => t.length));
  const lineas = filas.map((_, i) => `${izquierda[i].padStart(ancho(izquierda))} = ${derecha[i].padStart(ancho(derecha))}`);
  const texto = [`*💱 ${tr("chuleta.titulo", { from, to })}*`, "```", ...lineas, "```"];
  if (comision > 0) texto.push(`_${tr("chuleta.conComision", { pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(comision) }) })}_`);
  return texto.join("\n");
}

// Lo mismo en varias divisas, para el grupo. Con las banderas no va en bloque de
// código: los emojis ocupan lo que quieren y la columna no cuadraría igual.
function extrasParaCompartir(cantidad, from, filas, comision = 0) {
  if (!(cantidad > 0) || filas.length === 0 || filas.some((f) => f.valor === null)) return "";
  const texto = [
    `*💱 ${tr("extras.compartirTitulo", { cantidad: `${cifraConversion(cantidad)} ${from}` })}*`,
    ...filas.map((f) => `${banderaDivisa(f.code)} ${cifraConversion(f.valor)} ${f.code}`),
  ];
  if (comision > 0) texto.push(`_${tr("chuleta.conComision", { pct: tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(comision) }) })}_`);
  return texto.join("\n");
}

// Tus otras divisas en la tarjeta del clic derecho, como debajo en la barra. Las
// tasas son las del origen a todas; las que no trae, fuera.
function otrasEnTarjeta({ cantidad, from, to }, extras, rates) {
  if (!(cantidad > 0) || !rates) return [];
  return leerExtras(extras)
    .filter((code) => code !== from && code !== to && Number.isFinite(rates[code]) && rates[code] > 0)
    .map((code) => {
      const valor = cantidad * rates[code];
      return { code, bandera: banderaDivisa(code), texto: `${cifraConversion(valor)} ${code}`, copia: textoParaCopiar(valor) };
    });
}

// La chuleta para imprimir va por la URL de su pestaña: así no depende de que el
// popup siga abierto, que se cierra en cuanto sale el diálogo de imprimir.
function urlImpresion({ from, to, rate, comision = 0, fecha = null, fondo = false }) {
  const p = new URLSearchParams({ from, to, rate: String(rate), comision: String(comision) });
  if (fecha) p.set("fecha", fecha);
  if (fondo) p.set("fondo", "1");
  return `/paginas/imprimir.html?${p}`;
}

function leerImpresion(busqueda) {
  const p = new URLSearchParams(busqueda);
  const from = p.get("from");
  const to = p.get("to");
  const rate = Number(p.get("rate"));
  if (!isValidCode(from) || !isValidCode(to) || from === to || !(rate > 0) || !Number.isFinite(rate)) return null;
  const fecha = p.get("fecha");
  return { from, to, rate, comision: leerComision(Number(p.get("comision"))), fecha: esIso(fecha) ? fecha : null, fondo: p.get("fondo") === "1" };
}

// Por las dos caras: la de los precios de allí y la de cuánto te dan por lo tuyo.
// La vuelta va sin comisión, que es lo que recibes y no lo que pagas.
function chuletaParaImprimir({ rate, comision }) {
  return { ida: chuleta(rate, comision), vuelta: chuleta(1 / rate) };
}

// Si la tabla llega a los miles, toda sin céntimos: 17.730 yenes, no 17.730,50,
// y sin mezclar filas con y sin.
function filasEscritas(filas) {
  const entero = numeros({ maximumFractionDigits: 0 });
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formato = Math.max(...filas.map((f) => f.valor)) >= 1000 ? entero : dinero;
  return filas.map(({ cantidad, valor }) => ({ izq: entero.format(cantidad), der: formato.format(valor) }));
}

// La de un iPhone; Android la recorta por los lados, así que nada va pegado al borde.
// Arriba queda libre para la hora y abajo para la linterna y la cámara.
// El guilloché de los billetes para cada cara de la chuleta impresa: una roseta
// de curvas que se cruzan y una cenefa de ondas arriba. Sale del código de la
// divisa, así cada una tiene la suya y la misma siempre. Medidas en décimas de
// milímetro, las de la cara: 856 por 540.
const GUILLOCHE = { ancho: 856, alto: 540 };
const ROSETAS = [[96, 36], [100, 35], [90, 33], [105, 40], [84, 30], [99, 42]];

const mcd = (a, b) => (b ? mcd(b, a % b) : a);
const trazoCerrado = (puntos) => `M${puntos.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

// Una hipotrocoide: lo que dibuja un punto de una rueda que gira dentro de otra.
function hipotrocoide(R, r, d, cx, cy, radio, giro) {
  const vueltas = r / mcd(R, r);
  const escala = radio / (R - r + d);
  const pasos = Math.round(240 * vueltas);
  const puntos = [];
  for (let i = 0; i < pasos; i++) {
    const t = (i / pasos) * 2 * Math.PI * vueltas;
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    puntos.push([cx + escala * (x * Math.cos(giro) - y * Math.sin(giro)), cy + escala * (x * Math.sin(giro) + y * Math.cos(giro))]);
  }
  return trazoCerrado(puntos);
}

function guillocheDe(code) {
  if (!isValidCode(code)) return null;
  const semilla = [...code].reduce((n, c, i) => n + c.charCodeAt(0) * (i + 7), 0);
  const [R, r] = ROSETAS[semilla % ROSETAS.length];
  const { ancho, alto } = GUILLOCHE;
  const cx = ancho * 0.72;
  const cy = alto * 0.56;
  const giro = (semilla % 360) * (Math.PI / 180);
  // Cuatro anillos con la rueda un poco más larga cada vez: se cruzan como en un billete.
  const roseta = [0.55, 0.75, 0.95, 1.15].map((f, i) => hipotrocoide(R, r, r * f, cx, cy, 150 + i * 22, giro + i * 0.06));
  const ondas = [];
  const largo = 60 + (semilla % 5) * 8;
  for (let i = 0; i < 6; i++) {
    const puntos = [];
    // Arriba, en el margen antes de la cabecera: abajo quedaban detrás del pie y lo emborronaban.
    for (let x = 0; x <= ancho; x += 4) puntos.push([x, 16 + 9 * Math.sin((2 * Math.PI * x) / largo + (i * Math.PI) / 3)]);
    ondas.push(`M${puntos.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`);
  }
  return { roseta, ondas };
}

const FONDO_MOVIL = { ancho: 1170, alto: 2532, arriba: 0.38, abajo: 0.1 };

// La chuleta como fondo de la pantalla de bloqueo: se mira sin desbloquear y sin
// conexión. El truco va con la comisión, como en el popup.
function fondoChuleta({ from, to, rate, comision = 0, fecha = null }) {
  if (!isValidCode(from) || !isValidCode(to) || !(rate > 0)) return null;
  const { ida, vuelta } = chuletaParaImprimir({ rate, comision });
  const pct = tr("pct", { n: numeros({ maximumFractionDigits: 2 }).format(comision) });
  const fechaTexto = fecha ? tr(parDeMercado(from, to) ? "mercado.fecha" : "imprimir.fecha", { fecha: fechaCorta(fecha) }) : "";
  return {
    from,
    to,
    ida: filasEscritas(ida),
    // La vuelta, de la mitad para arriba: con poco sitio, los billetes que sacas.
    vuelta: filasEscritas(vuelta).slice(3),
    truco: textoTruco(trucoDeCabeza(conComision(rate, comision))),
    nota: [comision > 0 ? tr("imprimir.comision", { pct }) : tr("imprimir.sinComision"), fechaTexto].filter(Boolean).join(" · "),
    archivo: `${tr("fondo.archivo")}-${from}-${to}.png`.toLowerCase(),
  };
}

// Las tarjetas normales cobran entre un 1 y un 3 %. Más de un 10 % seguro que
// es un error al teclear.
const COMISION_MAX = 10;
const COMISIONES_RAPIDAS = [0, 1, 2, 3];

const redondearComision = (pct) => Math.round(pct * 100) / 100;

// Quien viene de antes no tiene nada guardado: sin comisión, como hasta ahora.
function leerComision(guardado) {
  if (typeof guardado !== "number" || !Number.isFinite(guardado)) return 0;
  if (guardado < 0 || guardado > COMISION_MAX) return 0;
  return redondearComision(guardado);
}

function leerPorcentaje(texto, max = COMISION_MAX, redondear = redondearComision) {
  const limpio = String(texto ?? "").replace(/[\s%]/g, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(limpio)) return null;
  const pct = Number(limpio);
  return pct > max ? null : redondear(pct);
}

function conComision(valor, pct) {
  if (valor === null || !Number.isFinite(valor)) return null;
  return valor * (1 + pct / 100);
}

// En Estados Unidos y Canadá la etiqueta va sin el impuesto, y cada sitio pone
// el suyo. Tres decimales porque Nueva York cobra un 8,875 %.
const IMPUESTO_MAX = 25;
const IMPUESTOS_RAPIDOS = [0, 5, 8, 10];

const redondearImpuesto = (pct) => Math.round(pct * 1000) / 1000;

function leerImpuesto(guardado) {
  if (typeof guardado !== "number" || !Number.isFinite(guardado)) return 0;
  if (guardado < 0 || guardado > IMPUESTO_MAX) return 0;
  return redondearImpuesto(guardado);
}

const leerImpuestoEscrito = (texto) => leerPorcentaje(texto, IMPUESTO_MAX, redondearImpuesto);

// El banco cobra sobre lo que pasa por caja, que ya lleva el impuesto.
function loQuePagas(valor, comision = 0, impuesto = 0) {
  return conComision(conComision(valor, impuesto), comision);
}

// Allí es lo de arriba convertido, con la comisión y el impuesto; aquí, lo que
// pone la etiqueta de tu tienda. Por debajo de un 1 % lo doy por igual: es lo
// que se mueve la tasa entre que lo miras y lo pagas.
const COMPARAR_IGUAL = 0.01;

function compararPrecios(alli, aqui) {
  if (!(alli > 0) || !(aqui > 0)) return null;
  const diferencia = aqui - alli;
  const fraccion = Math.abs(diferencia) / Math.max(alli, aqui);
  const donde = fraccion < COMPARAR_IGUAL ? "igual" : diferencia > 0 ? "alli" : "aqui";
  return { donde, ahorro: Math.abs(diferencia), fraccion };
}

// La balanza: baja el lado que cuesta más. Con un 30 % ya está del todo, que si
// no las diferencias normales casi no se notarían.
function inclinacion(comparacion, maximo = 14) {
  if (!comparacion || comparacion.donde === "igual") return 0;
  const grados = Math.min(comparacion.fraccion / 0.3, 1) * maximo;
  return comparacion.donde === "alli" ? grados : -grados;
}

// Todo a gramos, mililitros o unidades, para poder dividir. La onza a secas es
// la de peso; la de líquidos lleva su "fl" delante.
const TAMANOS = {
  mg: [0.001, "peso"], g: [1, "peso"], kg: [1000, "peso"], oz: [28.3495231, "peso"], lb: [453.59237, "peso"],
  ml: [1, "volumen"], cl: [10, "volumen"], dl: [100, "volumen"], l: [1000, "volumen"],
  floz: [29.5735296, "volumen"], gal: [3785.41178, "volumen"],
  ud: [1, "unidades"],
};
const POR_MAGNITUD = { peso: [1000, "kg"], volumen: [1000, "l"], unidades: [1, "ud"] };

const HAY_TAMANO = /\s*(fl\.?\s*oz|kg|kilos?|mg|gr?s?|gramos?|oz|onzas?|lbs?|libras?|ml|cl|dl|l|lt|litros?|gal(?:ones|lons?|[oó]n)?|uds?|u|unidades?|units?|pcs|piezas?)\.?\s*$/i;

function unidadTamano(u) {
  const t = u.toLowerCase().replace(/[\s.]/g, "");
  if (t.startsWith("fl")) return "floz";
  if (/^(kg|kilo)/.test(t)) return "kg";
  if (t === "mg") return "mg";
  if (t.startsWith("gal")) return "gal";
  if (/^(g|gr|gram)/.test(t)) return "g";
  if (/^(oz|onza)/.test(t)) return "oz";
  if (/^(lb|libra)/.test(t)) return "lb";
  if (["ml", "cl", "dl"].includes(t)) return t;
  if (/^(l|lt|litro)/.test(t)) return "l";
  return "ud";
}

// "cd 3x2 4,50", "cd 2ª al 50 % 12" o "cd bogo 5 usd": a cuánto sale cada una
// con la oferta. "3x2" a secas sigue siendo la cuenta, 6: sin precio detrás no
// sé si es una oferta o una multiplicación. Con "por" no hay duda.
const OFERTA_MAX = 10;

function leerOferta(texto) {
  let t = String(texto ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  let code = null;
  const conCode = t.match(/ ([a-z]{3})$/);
  if (conCode && isValidCode(conCode[1].toUpperCase())) {
    code = conCode[1].toUpperCase();
    t = t.slice(0, -4);
  }
  // "3 por 2" acaba en número y no es un precio: primero lo pruebo entero.
  let precio = null;
  let oferta = partesOferta(t, false);
  const conPrecio = t.match(/ (\d+(?:[.,]\d+)*)$/);
  if (!oferta && conPrecio) {
    precio = leerNumero(conPrecio[1]);
    if (!(precio > 0)) return null;
    oferta = partesOferta(t.slice(0, -conPrecio[0].length), true);
  }
  if (!oferta) return null;
  const { lleva, paga } = oferta;
  if (!(paga >= 1 && paga < lleva && lleva <= OFERTA_MAX)) return null;
  return { lleva, paga, precio, code };
}

function partesOferta(t, conPrecio) {
  const nxm = t.match(/^(\d{1,2}) ?(x|×|por|for) ?(\d{1,2})$/);
  const segunda = t.match(/^(?:2 ?[ªaº]?|segunda)(?: unidad)? al? (\d{1,3}) ?%$/) ?? t.match(/^2nd (?:at )?(\d{1,3}) ?% ?off$/);
  if (nxm) {
    if (/^[x×]$/.test(nxm[2]) && !conPrecio) return null;
    return { lleva: Number(nxm[1]), paga: Number(nxm[3]) };
  }
  if (segunda) {
    // "2ª al 50 %" pagas la segunda a la mitad; "2nd 50% off", igual.
    const pct = Number(segunda[1]);
    if (pct >= 100) return null;
    return { lleva: 2, paga: 1 + (t.startsWith("2nd") ? 100 - pct : pct) / 100 };
  }
  return t === "bogo" ? { lleva: 2, paga: 1 } : null;
}

function nombreOferta({ lleva, paga }) {
  if (Number.isInteger(paga)) return `${lleva}x${paga}`;
  return tr("oferta.segunda", { pct: tr("pct", { n: numeros({ maximumFractionDigits: 0 }).format((paga - 1) * 100) }) });
}

function textoOferta(leido, code = null, tuya = null, tasa = null) {
  const { lleva, paga, precio } = leido;
  const menos = tr("pct", { n: numeros({ maximumFractionDigits: 0 }).format((1 - paga / lleva) * 100) });
  const nombre = nombreOferta(leido);
  if (!precio) return `🏷️ ${tr("oferta.sinPrecio", { oferta: nombre, menos, n: lleva })}`;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const total = Math.round(precio * paga * 100) / 100;
  const cada = Math.round((total / lleva) * 100) / 100;
  const partes = [tr("oferta.conPrecio", {
    oferta: nombre, precio: dinero.format(precio), n: lleva,
    total: `${dinero.format(total)}${code ? ` ${code}` : ""}`, cada: dinero.format(cada), menos,
  })];
  if (code && tuya && code !== tuya && tasa > 0) partes.push(tr("oferta.enLaTuya", { cada: `${dinero.format(cada * tasa)} ${tuya}` }));
  return `🏷️ ${partes.join(" · ")}`;
}

// "cd rebajas 120 usd -30% -10%": el 10 % va sobre lo ya rebajado, así que no
// es un 40 %. Sin el menos también vale, que en la barra nadie lo pone.
const HAY_REBAJAS = /^\s*(?:rebajas?|descuentos?|sales?|discounts?)\s+(\d+(?:[.,]\d+)*)(?:\s*([a-z]{3}))?((?:\s*-?\s*\d{1,2}(?:[.,]\d+)?\s*%)*)\s*$/i;
const REBAJAS_MAX = 5;

function leerRebajas(texto) {
  const m = String(texto ?? "").match(HAY_REBAJAS);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const precio = leerNumero(m[1]);
  if (!(precio > 0)) return null;
  const descuentos = [...m[3].matchAll(/(\d{1,2}(?:[.,]\d+)?)\s*%/g)].map((d) => leerNumero(d[1]));
  if (descuentos.length > REBAJAS_MAX || descuentos.some((d) => !(d > 0))) return null;
  return { precio, code, descuentos };
}

function textoRebajas({ precio, descuentos }, code, tuya = null, tasa = null) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (n) => tr("pct", { n: numeros({ maximumFractionDigits: 1 }).format(n) });
  const inicio = `${banderaDivisa(code)} 🏷️ ${dinero.format(precio)} ${code}`;
  if (!descuentos.length) return `${inicio} · ${tr("rebajas.cuales")}`;
  const queda = descuentos.reduce((p, d) => p * (1 - d / 100), precio);
  const enLaTuya = tuya && tuya !== code && tasa > 0 ? ` ≈ ${dinero.format(queda * tasa)} ${tuya}` : "";
  const partes = [`${descuentos.map((d) => `−${pct(d)}`).join(" ")} → ${dinero.format(queda)} ${code}${enLaTuya}`];
  // El real solo tiene gracia si hay más de uno: con uno es el mismo.
  if (descuentos.length > 1) {
    partes.push(tr("rebajas.real", { real: pct((1 - queda / precio) * 100), suma: pct(descuentos.reduce((a, b) => a + b, 0)) }));
  }
  partes.push(tr("rebajas.ahorras", { ahorro: `${dinero.format(precio - queda)} ${code}` }));
  return `${inicio} ${partes.join(" · ")}`;
}

// "cd plazos 1200 usd 12": cada cuota se cobra con la tasa de su mes, así que lo
// de hoy es solo por dónde empieza. Lo que baila sale del abanico del gráfico.
const HAY_PLAZOS = /^\s*(?:plazos?|cuotas?|installments?)\s+(\d+(?:[.,]\d+)*)(?:\s*([a-z]{3}))?(?:\s+(?:en\s+|in\s+)?(\d{1,2})(?:\s*(?:meses|mes|cuotas|plazos|months?|m))?)?\s*$/i;
const PLAZOS_MAX = 60;

// "cd abono 24 2,40": cuántos viajes hacen falta para que salga a cuenta. El caro
// es el abono, en el orden que sea. Detrás, los días que dura o los viajes que harás.
const HAY_ABONO = /^\s*(?:abono|bono|pase|(?:travel\s+|day\s+)?pass)\s+(\d+(?:[.,]\d+)*)\s+(?:o\s+|vs\s+|or\s+)?(\d+(?:[.,]\d+)*)(?:\s+(?!d[ií]a|day)([a-z]{3}))?(?:\s+(\d{1,3})\s*(d[ií]as?|days?|viajes?|trips?|rides?))?\s*$/i;

function leerAbono(texto) {
  const m = String(texto ?? "").match(HAY_ABONO);
  if (!m) return null;
  const uno = leerNumero(m[1]);
  const otro = leerNumero(m[2]);
  const code = m[3]?.toUpperCase() ?? null;
  const n = m[4] ? Number(m[4]) : null;
  if (!(uno > 0 && otro > 0) || uno === otro || (code && !isValidCode(code)) || n === 0) return null;
  const enDias = /^d/i.test(m[5] ?? "");
  return { abono: Math.max(uno, otro), suelto: Math.min(uno, otro), code, dias: enDias ? n : null, viajes: enDias ? null : n };
}

function cuentaAbono({ abono, suelto }) {
  // En céntimos, que 24 / 2,4 da 10,000000000000002 y pediría uno de más.
  const veces = Math.round(abono * 100) / Math.round(suelto * 100);
  const igual = Number.isInteger(veces) ? veces : null;
  return { desde: Math.floor(veces) + 1, igual };
}

function textoAbono(leido, code) {
  const { desde, igual } = cuentaAbono(leido);
  const dinero = (v) => `${numeros({ minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 }).format(v)} ${code}`;
  const partes = [];
  if (leido.viajes) {
    const suelto = leido.viajes * leido.suelto;
    const dif = Math.round((suelto - leido.abono) * 100) / 100;
    const clave = dif > 0 ? "abono.si" : dif < 0 ? "abono.no" : "abono.igual";
    partes.push(tr(clave, { n: leido.viajes, dif: dinero(Math.abs(dif)) }));
  }
  partes.push(tr("abono.desde", { n: desde }));
  if (leido.dias) {
    const alDia = numeros({ maximumFractionDigits: 1 }).format(Math.ceil((desde / leido.dias) * 10) / 10);
    partes.push(tr(leido.dias === 1 ? "abono.unDia" : "abono.alDia", { n: alDia, dias: leido.dias }));
  } else if (igual && !leido.viajes) partes.push(tr("abono.con", { n: igual }));
  return `🎫 ${partes.join(" · ")}`;
}

function leerPlazos(texto) {
  const m = String(texto ?? "").match(HAY_PLAZOS);
  if (!m) return null;
  const code = m[2]?.toUpperCase() ?? null;
  if (code && !isValidCode(code)) return null;
  const total = leerNumero(m[1]);
  if (!(total > 0)) return null;
  const n = m[3] ? Number(m[3]) : null;
  if (n !== null && !(n >= 2 && n <= PLAZOS_MAX)) return null;
  return { total, code, n };
}

// abanico es lo de abanicoTasa: pct es lo que sube en un mes 8 de cada 10 veces.
// Lo que se mueve crece con la raíz del tiempo, así que la cuota k va con √k. Sumo
// los extremos de todas, que van casi a la par: el cambio de un mes arrastra al siguiente.
function textoPlazos({ total, n }, code, tuya = null, tasa = null, abanico = null) {
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const inicio = `${banderaDivisa(code)} 🗓️ ${dinero.format(total)} ${code}`;
  if (!n) return `${inicio} · ${tr("plazos.cuantos")}`;
  const cuota = total / n;
  const partes = [tr("plazos.cuota", { n, cuota: `${dinero.format(cuota)} ${code}` })];
  if (tuya && tuya !== code && tasa > 0) {
    partes.push(tr("plazos.hoy", { cuota: `${dinero.format(cuota * tasa)} ${tuya}`, total: `${dinero.format(total * tasa)} ${tuya}` }));
    if (abanico?.pct > 0) {
      const a = Math.log(1 + abanico.pct);
      let bajo = 0;
      let alto = 0;
      for (let k = 0; k < n; k += 1) {
        bajo += cuota * tasa * Math.exp(-a * Math.sqrt(k));
        alto += cuota * tasa * Math.exp(a * Math.sqrt(k));
      }
      partes.push(tr("plazos.baila", { from: code, bajo: dinero.format(bajo), alto: `${dinero.format(alto)} ${tuya}` }));
    }
  }
  return `${inicio} · ${partes.join(" · ")}`;
}

// "cd 1000 pesetas": las de antes del euro se cambian a uno fijo, para siempre.
// [cuántas por euro, desde qué año, cómo se escriben]. Los "francos" a secas y
// las "liras" ya son el suizo y la turca: aquí van con apellido o con el código.
const ANTIGUAS = {
  ESP: [166.386, 1999, /^(?:pesetas?|ptas?|pts|esp)$/],
  DEM: [1.95583, 1999, /^(?:marcos?(?: alemanes?)?|deutsche ?marks?|dm|dem)$/],
  FRF: [6.55957, 1999, /^(?:francos? franceses?|french francs?|frf)$/],
  ITL: [1936.27, 1999, /^(?:liras? italianas?|lire|italian liras?|itl)$/],
  PTE: [200.482, 1999, /^(?:escudos?(?: portugueses?)?|pte)$/],
  NLG: [2.20371, 1999, /^(?:flor[ií]n(?:es)?(?: neerlandeses?)?|guilders?|gulden|nlg)$/],
  BEF: [40.3399, 1999, /^(?:francos? belgas?|belgian francs?|bef)$/],
  ATS: [13.7603, 1999, /^(?:chel[ií]n(?:es)?(?: austriacos?)?|schillings?|ats)$/],
  IEP: [0.787564, 1999, /^(?:libras? irlandesas?|irish pounds?|punts?|iep)$/],
  FIM: [5.94573, 1999, /^(?:marcos? finlandeses?|markkas?|fim)$/],
  GRD: [340.75, 2001, /^(?:dracmas?|drachmas?|drachmae|grd)$/],
  HRK: [7.5345, 2023, /^(?:kunas?|hrk)$/],
};
const HAY_ANTIGUA = /^\s*(\d+(?:[.,]\d+)*)\s*([a-zñí][a-zñí\s]*?)\s*$/i;

function leerAntigua(texto) {
  const m = String(texto ?? "").match(HAY_ANTIGUA);
  if (!m) return null;
  const nombre = m[2].toLowerCase().replace(/\s+/g, " ");
  const code = Object.keys(ANTIGUAS).find((c) => ANTIGUAS[c][2].test(nombre));
  const cantidad = leerNumero(m[1]);
  return code && cantidad > 0 ? { cantidad, code } : null;
}

// tasa es lo que vale un euro en la tuya, si no es el euro.
function textoAntigua({ cantidad, code }, tuya = "EUR", tasa = null) {
  const [porEuro, desde] = ANTIGUAS[code];
  const euros = cantidad / porEuro;
  const dinero = numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const cifra = numeros({ maximumFractionDigits: 6 });
  const bandera = banderaDe(`x-${code.slice(0, 2)}`);
  const enLaTuya = tuya !== "EUR" && tasa > 0 ? ` ≈ ${dinero.format(euros * tasa)} ${tuya}` : "";
  return `${bandera} 🪙 ${numeros({ maximumFractionDigits: 2 }).format(cantidad)} ${tr(`antigua.${code}`)} = ${dinero.format(euros)} EUR${enLaTuya} · ${tr("antigua.fijo", { n: cifra.format(porEuro), desde })}`;
}

// "500 g", "1,5 l", "6 x 330 ml" o "12": sin unidad son unidades, los huevos o
// las latas. El "6 x" va con la cuenta de siempre.
function leerTamano(texto) {
  const t = String(texto ?? "").trim();
  if (!t) return null;
  const m = t.match(HAY_TAMANO);
  const resto = m && m.index > 0 ? t.slice(0, m.index) : t;
  if (m && m.index === 0) return null;
  const n = evaluar(resto.trim());
  if (!(n > 0)) return null;
  const [factor, magnitud] = TAMANOS[m ? unidadTamano(m[1]) : "ud"];
  return { cantidad: n * factor, magnitud };
}

// Lo que sale el kilo, el litro o la unidad de cada uno. El porcentaje va sobre
// el caro, como en la balanza, y por debajo de un 1 % lo doy por igual.
function compararTamanos(a, b) {
  const ta = leerTamano(a?.tamano);
  const tb = leerTamano(b?.tamano);
  if (!(a?.precio > 0) || !(b?.precio > 0) || !ta || !tb) return null;
  if (ta.magnitud !== tb.magnitud) return { donde: "distinto" };
  const [base, unidad] = POR_MAGNITUD[ta.magnitud];
  const porA = (a.precio / ta.cantidad) * base;
  const porB = (b.precio / tb.cantidad) * base;
  const fraccion = Math.abs(porA - porB) / Math.max(porA, porB);
  const donde = fraccion < COMPARAR_IGUAL ? "igual" : porA < porB ? "a" : "b";
  return { donde, porA, porB, unidad, fraccion };
}

// Lo que te cuesta un café en casa, para hacerte a la idea de lo que vale algo.
// Va con su divisa: 1,50 en euros no es lo mismo que 1,50 en libras.
function leerCafe(guardado) {
  const { precio, divisa } = guardado ?? {};
  if (!Number.isFinite(precio) || precio <= 0 || !isValidCode(divisa)) return null;
  return { precio: Math.round(precio * 100) / 100, divisa };
}

// Cuántos cafés son, con la cantidad de cualquiera de los dos lados que vaya en
// la divisa del café. Menos de medio no lo digo, que no ayuda.
function enCafes(cafe, cantidades) {
  if (!cafe) return null;
  const suya = cantidades.find((c) => c.divisa === cafe.divisa && Number.isFinite(c.valor));
  if (!suya) return null;
  const n = suya.valor / cafe.precio;
  if (n < 0.5) return null;
  return n < 0.75 ? 0.5 : Math.round(n);
}

function textoCafes(n) {
  if (n === null) return "";
  if (n === 0.5) return tr("cafe.medio");
  if (n === 1) return tr("cafe.uno");
  return tr("cafe.varios", { n: numeros({ maximumFractionDigits: 0 }).format(n) });
}

const HORAS_JORNADA = 8;

// Lo que ganas a la hora, con su divisa como el café. Más de cinco minutos para
// que salga: por debajo es calderilla.
function enHoras(hora, cantidades) {
  if (!hora) return null;
  const suya = cantidades.find((c) => c.divisa === hora.divisa && Number.isFinite(c.valor));
  if (!suya) return null;
  const min = (suya.valor / hora.precio) * 60;
  if (min < 5) return null;
  if (min < 60) return Math.round(min / 5) * 5;
  if (min < HORAS_JORNADA * 60 * 2) return Math.round(min / 30) * 30;
  // De dos jornadas en adelante ya se piensa en días, de medio en medio.
  return Math.round(min / (HORAS_JORNADA * 30)) * HORAS_JORNADA * 30;
}

function textoHoras(min, corto = false) {
  if (min === null) return "";
  const n = numeros({ maximumFractionDigits: 1 });
  const sufijo = corto ? ".corto" : "";
  if (min < 60) return tr(`horas.min${sufijo}`, { n: n.format(min) });
  if (min < HORAS_JORNADA * 60 * 2) return tr(`horas.h${sufijo}`, { n: n.format(min / 60) });
  return tr(`horas.dias${sufijo}`, { n: n.format(min / 60 / HORAS_JORNADA) });
}

// El cuentakilómetros del resultado. Cada dígito gira lo que giraría en uno de
// verdad: el de los céntimos pasa por todos y el de los miles casi no se mueve.
// Más de 19 pasos no se distinguen, así que se quedan en una vuelta y pico.
const RODILLO_MAX = 19;

function rodillo(desde, hasta, texto, decimales = 2) {
  const escala = 10 ** decimales;
  const a = Math.round(Math.abs(desde) * escala);
  const b = Math.round(Math.abs(hasta) * escala);
  // Las cifras que antes no estaban salen de vacío: un "0.109,35" no lo escribe nadie.
  const habia = Math.max(String(a).length, decimales + 1);
  let p = 0;
  const columnas = [...texto].reverse().map((c) => {
    if (!/\d/.test(c)) return { signo: c };
    const de = Math.floor(a / 10 ** p);
    const pasos = Math.floor(b / 10 ** p) - de;
    const nueva = p >= habia;
    p++;
    const n = Math.abs(pasos) > RODILLO_MAX ? Math.sign(pasos) * (10 + (Math.abs(pasos) % 10)) : pasos;
    const cifras = Array.from({ length: Math.abs(n) + 1 }, (_, k) => (((de + Math.sign(n) * k) % 10) + 10) % 10);
    if (nueva) cifras[0] = null;
    return { cifras };
  }).reverse();
  // El punto de los miles llega con la cifra que tiene a la izquierda.
  return columnas.map((c, i) => (c.signo && columnas[i - 1]?.cifras?.[0] === null ? { ...c, nuevo: true } : c));
}

// Las letras del par, como las de un panel de salidas: siempre giran hacia
// delante y de la Z vuelven a la A. De USD a EUR la U daría 10 vueltas; con 8
// ya se ve que gira y no hace esperar, así que empieza más cerca.
const PANEL_MAX = 8;

function panelSalidas(antes, despues) {
  const A = "A".charCodeAt(0);
  return [...despues].map((letra, i) => {
    const de = antes[i];
    if (!de || de === letra || !/[A-Z]/.test(de) || !/[A-Z]/.test(letra)) return [letra];
    const pasos = (letra.charCodeAt(0) - de.charCodeAt(0) + 26) % 26;
    const desde = pasos > PANEL_MAX ? pasos - PANEL_MAX : 0;
    return Array.from({ length: pasos - desde + 1 }, (_, k) =>
      String.fromCharCode(A + ((de.charCodeAt(0) - A + desde + k) % 26)));
  });
}

// El microtexto de los billetes: una línea que de lejos parece una raya y con
// lupa dice el par. Lo repito hasta llenar el ancho y lo corto en seco, que en
// los billetes tampoco acaba en una palabra entera.
const MICROTEXTO_LARGO = 260;

function microtexto(from, to, largo = MICROTEXTO_LARGO) {
  const trozo = `${from} · ${to} · CONVERSORDIVISAS · `;
  if (!from || !to || largo <= 0) return "";
  return trozo.repeat(Math.ceil(largo / trozo.length)).slice(0, largo);
}

// Tu tasa para un par: el dólar blue de Argentina o lo que te dio la casa de
// cambio. Va por par y vale también al revés. Pocas, que esto es para un viaje.
const TASAS_PROPIAS_MAX = 6;
// Por debajo de esto es la misma tasa con otros decimales.
const PROPIA_IGUAL = 0.0005;

const esDelPar = (t, from, to) => (t.from === from && t.to === to) || (t.from === to && t.to === from);

function leerTasasPropias(crudo) {
  if (!Array.isArray(crudo)) return [];
  return crudo
    .filter((t) => t && isValidCode(t.from) && isValidCode(t.to) && t.from !== t.to && Number.isFinite(t.valor) && t.valor > 0)
    .map(({ from, to, valor, cuando }) => ({ from, to, valor, cuando: Number.isFinite(cuando) ? cuando : 0 }))
    .slice(0, TASAS_PROPIAS_MAX);
}

function tasaPropia(lista, from, to) {
  const t = leerTasasPropias(lista).find((p) => esDelPar(p, from, to));
  if (!t) return null;
  return t.from === from ? t.valor : 1 / t.valor;
}

function quitarTasaPropia(lista, from, to) {
  return leerTasasPropias(lista).filter((t) => !esDelPar(t, from, to));
}

// La última que pones va delante; si ya había seis, se va la más vieja.
function ponerTasaPropia(lista, from, to, valor, cuando = Date.now()) {
  const sin = quitarTasaPropia(lista, from, to);
  if (from === to || !isValidCode(from) || !isValidCode(to) || !(Number.isFinite(valor) && valor > 0)) return sin;
  return [{ from, to, valor, cuando }, ...sin].slice(0, TASAS_PROPIAS_MAX);
}

// Lo que te dan de más (o de menos) por cada unidad, contra la oficial.
function apartePropia(propia, oficial) {
  if (!(propia > 0) || !(oficial > 0)) return null;
  return propia / oficial - 1;
}

function textoTasaPropia(propia, oficial) {
  const aparte = apartePropia(propia, oficial);
  if (aparte === null) return tr("propia.corta");
  if (Math.abs(aparte) < PROPIA_IGUAL) return tr("propia.igual");
  const pct = numeros({ style: "percent", maximumFractionDigits: 1, signDisplay: "always" });
  return tr("propia.aparte", { pct: pct.format(aparte) });
}
