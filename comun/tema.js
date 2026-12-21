// El tema a mano: claro, oscuro o el del sistema. Va en el <head> de cada
// página, detrás del CSS, para que esté puesto antes de pintar nada.

const TEMAS = ["auto", "claro", "oscuro"];
const leerTema = (valor) => (TEMAS.includes(valor) ? valor : "auto");

// Todo lo del claro vive dentro de un @media. En vez de repetirlo con una
// clase, le cambio la condición a la regla: siempre, nunca o la suya.
const MEDIA_CLARO = "(prefers-color-scheme: light)";

// El color de acento: el latón de siempre, cobre o plata. Solo cambia el
// dorado; el verde y el rojo siguen diciendo lo que dicen.
const ACENTOS = ["laton", "cobre", "plata"];
const leerAcento = (valor) => (ACENTOS.includes(valor) ? valor : "laton");
const siguienteAcento = (valor) => ACENTOS[(ACENTOS.indexOf(leerAcento(valor)) + 1) % ACENTOS.length];
const mediaDeTema = (tema) => ({ claro: "all", oscuro: "not all" })[leerTema(tema)] ?? MEDIA_CLARO;

if (typeof document !== "undefined") {
  // Las busco una vez: después de tocarlas ya no dicen "light" y no las reconocería.
  const reglas = [...document.styleSheets]
    .flatMap((hoja) => [...hoja.cssRules])
    .filter((regla) => regla instanceof CSSMediaRule && regla.media.mediaText === MEDIA_CLARO);
  let puesto = "auto";

  const ponerTema = (tema) => {
    puesto = leerTema(tema);
    for (const regla of reglas) regla.media.mediaText = mediaDeTema(puesto);
    document.documentElement.dataset.tema = puesto;
  };

  // chrome.storage tarda un instante y se vería el otro tema al abrir. Me dejo
  // una copia en localStorage, que se lee en el acto.
  const recordar = (tema) => {
    try {
      localStorage.setItem("tema", tema);
    } catch {
      // Sin localStorage solo se pierde el arranque sin parpadeo.
    }
  };

  // El tema nuevo se extiende en círculo desde arriba a la derecha, donde está el
  // icono, que es desde donde se cambia. Las fotos las hace el navegador.
  let enVuelo = false;
  const cambiarEnCirculo = () => {
    const raiz = document.documentElement;
    enVuelo = true;
    raiz.classList.add("is-tema-circulo");
    const vuelo = document.startViewTransition(() => ponerTema(puesto));
    // Si el navegador se salta la animación, el tema ya está puesto igual.
    vuelo.ready.catch(() => {});
    // Si lo has vuelto a cambiar a medio camino, se pone al acabar: dos círculos
    // a la vez tumbaban la página.
    const acabar = () => {
      enVuelo = false;
      if (raiz.dataset.tema !== puesto) ponerTema(puesto);
      raiz.classList.remove("is-tema-circulo");
    };
    vuelo.finished.then(acabar, acabar);
  };

  const seVeClaro = (tema) => tema === "claro" || (tema === "auto" && matchMedia(MEDIA_CLARO).matches);

  const cambiarTema = (tema, enCirculo = false) => {
    const antes = puesto;
    if (leerTema(tema) === antes) return;
    if (enVuelo) {
      puesto = leerTema(tema);
      recordar(puesto);
      return;
    }
    if (enCirculo && seVeClaro(leerTema(tema)) !== seVeClaro(antes) && document.startViewTransition
      && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      puesto = leerTema(tema);
      cambiarEnCirculo();
      recordar(puesto);
      return;
    }
    // El mismo fundido de las manchas que cuando cambia el sistema.
    const raiz = document.documentElement;
    raiz.classList.add("is-cambiando-tema");
    setTimeout(() => raiz.classList.remove("is-cambiando-tema"), 700);
    ponerTema(tema);
    recordar(puesto);
  };

  try {
    ponerTema(localStorage.getItem("tema"));
  } catch {
    ponerTema("auto");
  }

  const ponerAcento = (acento) => {
    document.documentElement.dataset.acento = leerAcento(acento);
  };

  const cambiarAcento = (acento) => {
    if (leerAcento(acento) === document.documentElement.dataset.acento) return;
    // El metal se funde solo (los colores van con @property); las manchas, con esto.
    const raiz = document.documentElement;
    raiz.classList.add("is-cambiando-tema");
    setTimeout(() => raiz.classList.remove("is-cambiando-tema"), 700);
    ponerAcento(acento);
    try {
      localStorage.setItem("acento", leerAcento(acento));
    } catch {
      // Igual que con el tema: solo se pierde el arranque sin parpadeo.
    }
  };

  try {
    ponerAcento(localStorage.getItem("acento"));
  } catch {
    ponerAcento("laton");
  }

  // Compacto: las listas más juntas. Es un sí o un no.
  const ponerCompacto = (si) => {
    document.documentElement.toggleAttribute("data-compacto", si === true || si === "1");
    try {
      localStorage.setItem("compacto", si === true || si === "1" ? "1" : "");
    } catch {
      // Sin localStorage solo se pierde el arranque sin saltito.
    }
  };

  try {
    ponerCompacto(localStorage.getItem("compacto"));
  } catch {
    ponerCompacto(false);
  }

  if (globalThis.chrome?.storage) {
    chrome.storage.local.get(["tema", "acento", "compacto"]).then(({ tema, acento, compacto }) => {
      cambiarTema(tema);
      cambiarAcento(acento);
      ponerCompacto(compacto);
    }).catch((error) => console.warn("No se pudo leer el tema", error));
    // El panel lateral sigue abierto mientras lo cambias en el menú del icono.
    chrome.storage.onChanged.addListener((cambios, zona) => {
      if (zona === "local" && cambios.tema) cambiarTema(cambios.tema.newValue, true);
      if (zona === "local" && cambios.acento) cambiarAcento(cambios.acento.newValue);
      if (zona === "local" && cambios.compacto) ponerCompacto(cambios.compacto.newValue);
    });
  }
}

if (typeof module !== "undefined") {
  module.exports = { TEMAS, leerTema, MEDIA_CLARO, mediaDeTema, ACENTOS, leerAcento, siguienteAcento };
}
