// El mapa del pasaporte: el mundo en puntitos, uno cada dos grados y medio.

// De qué divisa es cada punto. Los que llevan un "." son tierra de un sitio cuya
// divisa no está. Los contornos son de Natural Earth, que son de dominio público.
const MAPA_DIVISAS = {
  A: "EUR", B: "USD", C: "GBP", D: "JPY", E: "CHF", F: "CAD", G: "AUD", H: "CNY",
  I: "MXN", J: "BRL", K: "SEK", L: "NOK", M: "DKK", N: "PLN", O: "TRY", P: "CZK",
  R: "HUF", S: "IDR", U: "INR", V: "ISK", W: "KRW", X: "MYR", Y: "NZD", Z: "PHP",
  a: "RON", c: "THB", d: "ZAR", e: "VND", f: "ARS", g: "MAD", h: "PEN", i: "COP",
  j: "CLP", k: "EGP", l: "AED", m: "TWD", n: "UYU", o: "CRC", p: "DOP", q: "TND",
  r: "KES", s: "LKR", t: "NPR", u: "KHR", v: "JOD", w: "QAR", x: "SAR", y: "GEL",
  z: "RSD", 0: "BOB", 1: "GTQ", 2: "PYG",
};
const MAPA_PASO = 2.5;
// La latitud de la primera fila; la última cae por la punta de América.
const MAPA_NORTE = 77.5;
const MAPA_ANCHO = 360 / MAPA_PASO;
const MAPA_FILAS = [
  "                        FF       FF FFFFF  .....................              L LL                              ...",
  "                      FF FFF F FF  FF FF         ...............                              ...          ..........          ...",
  "                      FFFFFFFF  FFF FFFFFF        .............                              .      .  .....................    ..",
  "       BBBBBBBBB  F FFFF FFFFFF  FFF FFFFFFFF     .............                 LLLL.         . .. ........................................ ...",
  "..    BBBBBBBBBBFFFFFFFFFFFFFFFFFFFFFFF  F FFFF   .........                  LKKKAAA.... .......................................................",
  " ... BBBBBBBBBBBFFFFFFFFFFFFFFFFFFFFFFF  FFFF F    .....       VVV          LLKKK AA.. .........................................................",
  "      BBBBBBBBBBFFFFFFFFFFFFFFFFFFF      FF F       ...                   LLLKK AAAA............................................................",
  "      BBBBBBB BBFFFFFFFFFFFFFFFFFF       FFF          .                   LLLKKK AA...................................................  ....",
  "         BB       BFFFFFFFFFFFFFFFFF     FFFFFF                      CC    M KK  AA.............................................       ..",
  "       B           BFFFFFFFFFFFFFFFFFFF  FFFFFFF                    ACCC   MAA N.A.............................................       ...",
  "                     FFFFFFFFFFFFFFFFFF FFFFFFFFFF                  A CCC AAAANNN.......................................HH........    ..",
  "                     FFFFFFFFFFFFFFFFFFFFFFFFFFFFF                      AAAAAPPNN.......................................HHH..... .",
  "                      BBBBBBBBBBBBBBBFFFFFFFFF   FF                    AAAAEAAARRaa.......................HH............HHHHHH..",
  "                      BBBBBBBBBBBBBBBBBFFFBBBFFF                       AAAAAAA..zaaa . .... ............HHHHH.........HHHHHHH..",
  "                      BBBBBBBBBBBBBBBBBFBBBB                        AAAAAA  AA ..AA  O  yy.  ...........HHHHHHHHH...HHHHHHHHH.  DD",
  "                      BBBBBBBBBBBBBBBBBBBBB                         AAAA   A  A A OOOOOOOO.. .........HHHHHHHHHHHHHHHHHHHH.     D",
  "                       BBBBBBBBBBBBBBBBBBB                          AAA    .A   A  OOOOOOO.. .........HHHHHHHHHHHHHHHHHHH .W   DD",
  "                        BBBBBBBBBBBBBBBBB                            gg....q          .................HHHHHHHHHHHHHHHHH   W  DD",
  "                         IBBBBBBBBBBBBBB                            gggg...qq.  ..    .v..............UHHHHHHHHHHHHHHHHHH   D",
  "                          IIIIBBBBBBBBBB                            gg............kkkkvxx............UUUtHHHHHHHHHHHHHHHH",
  "                          IIIIIIB      B                           g..............kkkkxxxxxx .......UUUUUttU.UUHHHHHHHHH",
  "                           I IIII                                 g...............kkkk xxxxxw l.....UUUUUUU..U.HHHHHHHHHm",
  "                              III     . .                        g................kkkkkxxxxxxx..   UUUUUUUUU....HeeHHH",
  "                              III   I    . p                     ...................... xxxxxx.      UUUUUU  .....e",
  "                               IIIII.                            .......................xxx...       UUUU    ..ccce     Z",
  "                                   1...                          ....................... ....        UUU       ccc.e    Z",
  "                                     ..                          ........................             UU       . uue    Z",
  "                                      o   i.....                  ...........................         UU          e    Z Z",
  "                                         ii......                  .........................            s                ZZ",
  "                                         iiii......                 ....  .................                   S X     XX",
  "                                         iiii.JJ...J                        ..........rr..                     SXX   XS",
  "                                        ..iiJJJJJJJJ                        ..........rr.                       S  SSSS SS S",
  "                                        .hhhJJJJJJJJJJJJ                    ...........r                        SSS SSSSS  S S S.",
  "                                       hhhhJJJJJJJJJJJJJJJ                   ...........                         SS           SS.. .",
  "                                        hhJJJJJJJJJJJJJJJJ                   ...........                          SSS          S...",
  "                                         hhhJ0JJJJJJJJJJJJ                   ...........                                 S         .",
  "                                         hhhh00JJJJJJJJJJ                    ...........                                    GGG",
  "                                          hh0000JJJJJJJJJ                    ...........   .                              GGGGG GG",
  "                                           h00000JJJJJJJ                    ...........  ...                             GGGGGGGGGG            .",
  "                                            j0022JJJJJJJ                     .........   ...                           GGGGGGGGGGGG",
  "                                            jff222JJJJJ                       ......d.   ..                          GGGGGGGGGGGGGGG",
  "                                            jffff2JJJ                         ....ddd.    .                          GGGGGGGGGGGGGGGG",
  "                                           jffffffJJJ                         ..ddddd                                GGGGGGGGGGGGGGGGG",
  "                                           jfffffJJJ                           dddd.                                  GGGGGGGGGGGGGGG",
  "                                           jfffffnn                            dddd                                   GGGGG  GGGGGGGG",
  "                                           jfffffn                                                                    GG      GGGGGG",
  "                                          jjfffff                                                                               GGGG          Y",
  "                                          jffff                                                                                               Y",
  "                                           fff                                                                                    G         Y",
  "                                          jfff                                                                                             YY",
  "                                          jfff",
  "                                          jff",
  "                                          jjj",
  "                                            j",
];

// En qué punto del mapa cae un sitio.
function puntoDelMapa(lat, lon) {
  return [Math.floor((lon + 180) / MAPA_PASO), Math.round((MAPA_NORTE - lat) / MAPA_PASO)];
}

// La tierra por un lado y, por otro, los sitios con sello con los suyos. A los
// muy pequeños, como Singapur, no les toca ninguno: les pongo el de su ciudad.
function mapaPasaporte(sellos) {
  const sitios = new Map((sellos ?? []).map((s) => [s.divisa, { sello: s, puntos: [], ciudad: COORDENADAS[s.divisa] ? puntoDelMapa(...COORDENADAS[s.divisa]) : null }]));
  const tierra = [];
  MAPA_FILAS.forEach((fila, y) => {
    for (let x = 0; x < fila.length; x++) {
      if (fila[x] === " ") continue;
      (sitios.get(MAPA_DIVISAS[fila[x]])?.puntos ?? tierra).push([x, y]);
    }
  });
  for (const s of sitios.values()) if (!s.puntos.length && s.ciudad) s.puntos.push(s.ciudad);
  return { tierra, sitios: [...sitios.values()].filter((s) => s.puntos.length) };
}
