const { test } = require("node:test");
const assert = require("node:assert");
const { tocaCuatroJulio, tocaCatorceJulio, tocaDiaDelRey, tocaTamborrada, tocaBarcosDragon, REGATA_RITMOS, PALADA_EMPUJE, REGATA_TOPE, avanzarBarco, tocaPi, PI_CIFRAS, vueltaPi, letraPi, tocaCandelaria, vueltaCrepe, altoCrepe, colorCrepe, tocaHelly, HELLY_ANTORCHAS, HELLY_PRENDE_S, fuegoBarco, crearVikingos, puntoAntorcha, crearCompania, REDOBLE_S, palillosTambor, CASAS_TEJADOS, crearCasasCanal, crearBarca, EIFFEL_PISOS, anchoEiffel, crearLucesEiffel, tocaSanFermin, tocaMerce, CASTELL, CASTELL_CADA_S, pisosCastell, crearCastell, tocaFeria, crearPortada, tocaPerseidas, crearPerseida, tocaTomatina, crearMancha, tocaFallas, crearMascleta, quemaNinot, tocaEclipse, momentoEclipse, TORO_CORRE, pasoToro, puntoEstrella, tocaLuciernagas } = require("../logica.js");

test("solo el 4 de julio y una vez, cuando tocarían luciérnagas", () => {
  assert.equal(tocaCuatroJulio("2027-07-04", null), true);
  assert.equal(tocaCuatroJulio("2027-07-04", "2027-07-04"), false);
  for (const d of ["2027-07-03", "2027-07-05", "2027-04-07", "hola"]) assert.equal(tocaCuatroJulio(d, null), false, d);
  assert.equal(tocaLuciernagas("2027-07-04", null), true);
});

test("la estrella empieza arriba, se cierra y no da saltos", () => {
  const cerca = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  assert.ok(cerca(puntoEstrella(0, 10), { x: 0, y: -10 }) < 1e-9);
  assert.ok(cerca(puntoEstrella(0.99999, 10), puntoEstrella(0, 10)) < 0.01);
  assert.ok(cerca(puntoEstrella(1.3, 10), puntoEstrella(0.3, 10)) < 1e-9);
  for (let p = 0; p < 1; p += 0.01) {
    assert.ok(cerca(puntoEstrella(p, 10), puntoEstrella(p + 0.01, 10)) < 1);
    assert.ok(Math.hypot(puntoEstrella(p, 10).x, puntoEstrella(p, 10).y) <= 10 + 1e-9);
  }
});

test("San Fermín, del 6 al 14 de julio y una vez al día", () => {
  for (const d of ["2027-07-06", "2027-07-10", "2031-07-14"]) assert.equal(tocaSanFermin(d, null), true, d);
  for (const d of ["2027-07-05", "2027-07-15", "2027-06-10", "hola"]) assert.equal(tocaSanFermin(d, null), false, d);
  assert.equal(tocaSanFermin("2027-07-06", "2027-07-06"), false);
});

test("el toro llega a donde le llaman, sin correr de más ni quedarse dando bandazos", () => {
  let toro = { x: 0, v: 0 };
  let lejos = 0;
  for (let i = 0; i < 60 * 4; i++) {
    toro = pasoToro(toro, 300, 1 / 60);
    assert.ok(Math.abs(toro.v) <= TORO_CORRE);
    lejos = Math.max(lejos, toro.x);
  }
  assert.ok(Math.abs(toro.x - 300) < 1 && Math.abs(toro.v) < 2);
  assert.ok(lejos < 340, "se pasa, pero poco");
  assert.ok(pasoToro({ x: 300, v: 0 }, 0, 1 / 60).v < 0);
});

test("el eclipse, solo ese día y una vez", () => {
  assert.equal(tocaEclipse("2027-08-02", null), true);
  assert.equal(tocaEclipse("2027-08-02", "2027-08-02"), false);
  for (const d of ["2026-08-02", "2028-08-02", "2027-08-03", "", undefined]) assert.equal(tocaEclipse(d, null), false, String(d));
});

test("la luna lo tapa poco a poco, entero en medio, y se va por el otro lado", () => {
  assert.equal(momentoEclipse(0).tapado, 0);
  assert.equal(momentoEclipse(1).tapado, 0);
  assert.deepEqual([momentoEclipse(0.5).tapado, momentoEclipse(0.5).total], [1, true]);
  assert.ok(momentoEclipse(0.1).x < 0 && momentoEclipse(0.9).x > 0);
  for (let p = 0; p < 0.5; p += 0.01) {
    const [a, b] = [momentoEclipse(p), momentoEclipse(p + 0.01)];
    assert.ok(b.tapado >= a.tapado - 1e-9 && b.tapado - a.tapado < 0.08, String(p));
    assert.ok(Math.abs(a.tapado - momentoEclipse(1 - p).tapado) < 1e-9);
  }
  let total = 0;
  for (let p = 0; p <= 1; p += 0.001) total += momentoEclipse(p).total;
  assert.ok(total > 100 && total < 400, `dura ${total}`);
});

test("Fallas, del 15 al 19 de marzo y una vez al día", () => {
  for (const d of ["2027-03-15", "2027-03-19", "2030-03-18"]) assert.equal(tocaFallas(d, null), true, d);
  for (const d of ["2027-03-14", "2027-03-20", "2027-07-16", "hola"]) assert.equal(tocaFallas(d, null), false, d);
  assert.equal(tocaFallas("2027-03-19", "2027-03-19"), false);
});

test("la mascletà va cada vez más deprisa y acaba a su hora", () => {
  const m = crearMascleta(22, 4);
  assert.equal(m.length, 22);
  assert.ok(Math.abs(m.at(-1) - 4) < 1e-9);
  const huecos = m.map((s, i) => s - (m[i - 1] ?? 0));
  assert.ok(huecos.every((h, i) => h > 0 && (!i || h < huecos[i - 1])));
});

test("el ninot no prende antes de tiempo y se quema entero", () => {
  assert.equal(quemaNinot(-3, 6), 0);
  assert.equal(quemaNinot(6, 6), 1);
  assert.equal(quemaNinot(60, 6), 1);
  for (let s = 0; s < 5.8; s += 0.1) assert.ok(quemaNinot(s + 0.1, 6) > quemaNinot(s, 6));
});

test("la Tomatina, solo el último miércoles de agosto", () => {
  for (const d of ["2026-08-26", "2027-08-25", "2022-08-31"]) assert.equal(tocaTomatina(d, null), true, d);
  for (const d of ["2027-08-18", "2027-08-26", "2027-09-01", "hola"]) assert.equal(tocaTomatina(d, null), false, d);
  assert.equal(tocaTomatina("2027-08-25", "2027-08-25"), false);
  for (let a = 2026; a < 2040; a++) {
    const dias = Array.from({ length: 31 }, (_, i) => `${a}-08-${String(i + 1).padStart(2, "0")}`);
    assert.equal(dias.filter((d) => tocaTomatina(d, null)).length, 1, String(a));
  }
});

test("la mancha da la vuelta entera y los churretes caen", () => {
  for (const azar of [() => 0, () => 0.5, () => 0.999]) {
    const { borde, churretes } = crearMancha(20, azar);
    assert.ok(borde.every((p, i) => p.r > 0 && (!i || p.a > borde[i - 1].a)));
    assert.ok(churretes.every((c) => c.largo > 5 && Math.abs(c.x) < 20 && c.ancho > 0));
  }
});

test("las Perseidas, tres noches y sin pisar a nadie", () => {
  for (const d of ["2027-08-11", "2027-08-12", "2030-08-13"]) assert.equal(tocaPerseidas(d, null), true, d);
  for (const d of ["2027-08-10", "2027-08-14", "2027-07-12", "hola", undefined]) assert.equal(tocaPerseidas(d, null), false, String(d));
  assert.equal(tocaPerseidas("2027-08-12", "2027-08-12"), false);
  for (const d of ["2027-08-11", "2027-08-12", "2027-08-13"]) for (const otra of [tocaTomatina, tocaEclipse, tocaSanFermin]) assert.equal(otra(d, null), false);
});

test("las perseidas se alejan del radiante y pasan por donde pulsas", () => {
  const radiante = { x: 320, y: 36 };
  for (const azar of [() => 0, () => 0.5, () => 0.999]) {
    for (const destino of [null, { x: 40, y: 500 }, { x: 390, y: 10 }, radiante]) {
      const p = crearPerseida(400, 600, radiante, destino, azar);
      assert.ok(Math.abs(Math.hypot(p.dx, p.dy) - 1) < 1e-9);
      assert.ok(p.recorre > 0 && p.cola < p.recorre && p.dura > 0);
      if (!destino) continue;
      const a = (destino.x - p.x) * p.dx + (destino.y - p.y) * p.dy;
      assert.ok(a > 0 && a < p.recorre);
      assert.ok(Math.hypot(p.x + p.dx * a - destino.x, p.y + p.dy * a - destino.y) < 1e-6);
    }
  }
});

test("la Feria, del lunes al domingo dos semanas después de Pascua", () => {
  for (const d of ["2026-04-20", "2026-04-26", "2027-04-12", "2027-04-18", "2025-05-05"]) assert.equal(tocaFeria(d, null), true, d);
  for (const d of ["2026-04-19", "2026-04-27", "2027-04-11", "2027-04-19", "hola", undefined]) assert.equal(tocaFeria(d, null), false, String(d));
  assert.equal(tocaFeria("2027-04-12", "2027-04-12"), false);
});

test("la portada es simétrica, cabe y se enciende entera", () => {
  for (const ancho of [250, 330]) {
    const { luces, alto, arcos, muros } = crearPortada(ancho);
    assert.ok(luces.every((l) => Math.abs(l.x) <= ancho / 2 + 0.01 && l.y >= 0 && l.orden >= 0 && l.orden <= 1));
    assert.ok(Math.abs(luces.reduce((n, l) => n + l.x, 0)) < 0.01);
    assert.ok(alto < 220);
    for (const a of arcos) assert.ok(a.pie + a.r < muros.find((m) => Math.abs(m.x - a.x) < 1).alto);
  }
});

test("la Mercè, solo el 24 de septiembre", () => {
  assert.equal(tocaMerce("2027-09-24", null), true);
  assert.equal(tocaMerce("2027-09-24", "2027-09-24"), false);
  for (const d of ["2027-09-23", "2027-09-25", "2027-10-24", "hola", undefined]) assert.equal(tocaMerce(d, null), false, String(d));
});

test("el castell sube solo o a clics, y no pasa de siete", () => {
  assert.equal(pisosCastell(0, 0), 0);
  assert.equal(pisosCastell(CASTELL_CADA_S * 2, 0), 2);
  assert.equal(pisosCastell(0, 3), 3);
  assert.equal(pisosCastell(CASTELL_CADA_S * 5, 6), 7);
  const c = crearCastell(50);
  assert.equal(c.length, CASTELL.reduce((a, b) => a + b));
  for (let p = 1; p < 7; p++) {
    const [abajo, arriba] = [c.find((x) => x.piso === p - 1), c.find((x) => x.piso === p)];
    assert.ok(arriba.y > abajo.y && arriba.alto <= abajo.alto);
    assert.ok(Math.abs(c.filter((x) => x.piso === p).reduce((n, x) => n + x.x, 0)) < 1e-9);
  }
});

test("el 14 de julio, solo ese día y una vez", () => {
  assert.equal(tocaCatorceJulio("2027-07-14", null), true);
  assert.equal(tocaCatorceJulio("2027-07-14", "2027-07-14"), false);
  for (const d of ["2027-07-13", "2027-07-15", "2027-04-14", "hola", undefined]) assert.equal(tocaCatorceJulio(d, null), false, String(d));
});

test("la torre se estrecha sin saltos y las luces no se salen del hierro", () => {
  for (let t = 0; t < 1; t += 0.01) {
    const [a, b] = [anchoEiffel(t), anchoEiffel(t + 0.01)];
    assert.ok(b.fuera <= a.fuera && a.fuera - b.fuera < 0.02, String(t));
    assert.ok(a.dentro >= 0 && a.dentro < a.fuera, String(t));
  }
  assert.equal(anchoEiffel(-1).fuera, anchoEiffel(0).fuera);
  for (const p of EIFFEL_PISOS) assert.ok(anchoEiffel(p).fuera > 0.01);
  for (const azar of [() => 0, () => 0.5, () => 0.999]) {
    for (const l of crearLucesEiffel(5, azar)) {
      const { fuera, dentro } = anchoEiffel(l.y);
      assert.ok(Math.abs(l.x) <= fuera + 1e-9 && Math.abs(l.x) >= dentro - 1e-9);
    }
  }
});

test("el Día del Rey, el 27 de abril o el 26 si es domingo", () => {
  for (const d of ["2026-04-27", "2027-04-27", "2025-04-26", "2031-04-26"]) assert.equal(tocaDiaDelRey(d, null), true, d);
  for (const d of ["2025-04-27", "2027-04-26", "2027-05-27", "hola", undefined]) assert.equal(tocaDiaDelRey(d, null), false, String(d));
  assert.equal(tocaDiaDelRey("2027-04-27", "2027-04-27"), false);
});

test("las casas llenan el canal sin huecos ni dos iguales seguidas", () => {
  for (const azar of [() => 0, () => 0.5, () => 0.999, Math.random]) {
    const casas = crearCasasCanal(340, azar);
    assert.ok(casas[0].x <= 0 && casas.at(-1).x + casas.at(-1).ancho >= 340);
    casas.slice(1).forEach((c, i) => {
      assert.ok(Math.abs(c.x - casas[i].x - casas[i].ancho) < 1e-9);
      assert.ok(c.tejado !== casas[i].tejado && c.tono !== casas[i].tono);
      assert.ok(CASAS_TEJADOS[c.tejado]);
    });
  }
});

test("la barca entra por el lado de donde pulsas y va hacia dentro", () => {
  for (const azar of [() => 0, () => 0.999]) {
    const [izq, der] = [crearBarca(340, 20, azar), crearBarca(340, 300, azar)];
    assert.ok(izq.x < 0 && izq.sentido === 1 && der.x > 340 && der.sentido === -1);
    for (const b of [izq, der]) assert.ok(b.v > 0 && b.gente >= 3 && b.gente <= 5);
  }
});

test("la Tamborrada, solo el 20 de enero y una vez", () => {
  assert.equal(tocaTamborrada("2027-01-20", "2027-01-19"), true);
  assert.equal(tocaTamborrada("2027-01-20", "2027-01-20"), false);
  for (const d of ["2027-01-19", "2027-01-21", "2027-02-20", "hola", undefined]) assert.equal(tocaTamborrada(d, null), false, String(d));
});

test("la compañía cabe entera y alterna soldados y cocineros", () => {
  for (const ancho of [300, 340, 400, 800]) {
    for (const fila of [0, 1]) {
      const unos = crearCompania(ancho).filter((m) => m.fila === fila);
      assert.ok(unos.length >= 3 && unos.every((m) => m.x > 15 && m.x < ancho - 15));
      unos.slice(1).forEach((m, i) => assert.notEqual(m.cocinero, unos[i].cocinero));
    }
  }
});

test("los palillos van a turnos, y en el redoble más bajos", () => {
  const altos = (clic) => Array.from({ length: 200 }, (_, i) => palillosTambor(i * 0.007, clic));
  for (const [a, b] of altos()) assert.ok(a >= 0 && a <= 1 && b >= 0 && b <= 1 && Math.max(a, b) > 0.6);
  for (const par of altos(0.2)) assert.ok(Math.max(...par) <= 0.5);
  assert.deepEqual(palillosTambor(0.3, REDOBLE_S), palillosTambor(0.3));
});

test("Up Helly Aa, el último martes de enero y una vez", () => {
  for (const d of ["2026-01-27", "2027-01-26", "2028-01-25", "2029-01-30", "2034-01-31"]) assert.equal(tocaHelly(d, null), true, d);
  assert.equal(tocaHelly("2027-01-26", "2027-01-26"), false);
  for (const d of ["2027-01-19", "2027-01-25", "2027-02-23", "2029-01-23", "hola", undefined]) assert.equal(tocaHelly(d, null), false, String(d));
});

test("el barco arde del todo con seis antorchas, y no de golpe", () => {
  const seis = Array.from({ length: HELLY_ANTORCHAS }, (_, i) => i);
  assert.equal(fuegoBarco(0, []), 0);
  assert.ok(fuegoBarco(HELLY_PRENDE_S / 2, [0]) < fuegoBarco(HELLY_PRENDE_S, [0]));
  assert.ok(fuegoBarco(20, seis.slice(1)) < 1);
  assert.equal(fuegoBarco(20, seis), 1);
  assert.equal(fuegoBarco(20, [...seis, ...seis]), 1);
});

test("los vikingos no tapan el barco y la antorcha sale y cae donde toca", () => {
  for (const ancho of [340, 400, 800]) for (const v of crearVikingos(ancho)) assert.ok(Math.abs(v.x - ancho / 2) > 110 && v.x > 10 && v.x < ancho - 10);
  const [a, b] = [{ x: 30, y: 100 }, { x: 170, y: 600 }];
  const casi = (p, q) => assert.ok(Math.abs(p.x - q.x) < 0.01 && Math.abs(p.y - q.y) < 0.01);
  casi(puntoAntorcha(a, b, 0), a);
  casi(puntoAntorcha(a, b, 1), b);
  assert.ok(puntoAntorcha(a, b, 0.5).y < 350, "va en arco");
});

test("La Candelaria, solo el 2 de febrero y una vez", () => {
  assert.equal(tocaCandelaria("2027-02-02", "2027-02-01"), true);
  assert.equal(tocaCandelaria("2027-02-02", "2027-02-02"), false);
  for (const d of ["2027-02-01", "2027-02-03", "2027-12-02", "hola", undefined]) assert.equal(tocaCandelaria(d, null), false, String(d));
});

test("el crepe sale y cae en la sartén, plano y del otro lado", () => {
  const [sale, cae] = [vueltaCrepe(0), vueltaCrepe(1)];
  for (const v of [sale, cae]) assert.ok(v.alto === 0 && v.abre < 1e-9);
  assert.equal(sale.otra, false);
  assert.equal(cae.otra, true);
  assert.equal(vueltaCrepe(0.5).alto, 1);
});

test("salta hasta donde pulsas, con su tope, y se va dorando", () => {
  assert.equal(altoCrepe(520, 300), 220);
  assert.equal(altoCrepe(520, 510), 110);
  assert.equal(altoCrepe(520, 0), 330);
  assert.equal(colorCrepe(0), "rgb(250, 236, 200)");
  assert.equal(colorCrepe(1), "rgb(236, 184, 100)");
});

test("el Día de Pi, solo el 14 de marzo y una vez", () => {
  assert.equal(tocaPi("2027-03-14", "2027-03-13"), true);
  assert.equal(tocaPi("2027-03-14", "2027-03-14"), false);
  for (const d of ["2027-03-13", "2027-03-15", "2027-04-14", "hola", undefined]) assert.equal(tocaPi(d, null), false, String(d));
});

test("las cifras de pi son las de verdad", () => {
  assert.equal(PI_CIFRAS.length, 50);
  assert.ok(String(Math.PI).startsWith(`3.${PI_CIFRAS.slice(0, 15)}`));
  // Con la fórmula de Machin y enteros grandes, para comprobarlas todas.
  const uno = 10n ** 60n;
  const arcotan = (x) => {
    let [suma, resto, n, signo] = [0n, uno / x, 1n, 1n];
    while (resto) {
      suma += signo * (resto / n);
      [resto, n, signo] = [resto / (x * x), n + 2n, -signo];
    }
    return suma;
  };
  assert.equal(String(4n * (4n * arcotan(5n) - arcotan(239n))).slice(0, 51), `3${PI_CIFRAS}`);
});

test("la moneda llega justo a pi, espera y vuelve", () => {
  assert.equal(vueltaPi(-1), 0);
  assert.equal(vueltaPi(0), 0);
  assert.equal(vueltaPi(1.2), 1);
  assert.equal(vueltaPi(2.4), 0);
  for (let k = 0; k < 6; k += 0.01) assert.ok(vueltaPi(k) >= 0 && vueltaPi(k) <= 1 && Math.abs(vueltaPi(k + 0.01) - vueltaPi(k)) < 0.03);
  for (const n of [0, 10, 50]) assert.ok(letraPi(n, 296) * 0.62 * (n + 2) <= 296.01);
});

test("los barcos dragón, el 5 del 5 chino, también con el mes repetido", () => {
  const dias = ["2027-06-09", "2028-05-28", "2029-06-16", "2030-06-05", "2031-06-24", "2032-06-12"];
  for (const d of dias) assert.equal(tocaBarcosDragon(d, null), true, d);
  assert.equal(tocaBarcosDragon("2027-06-09", "2027-06-09"), false);
  for (const d of ["2027-06-08", "2027-06-10", "2028-06-27", "2027-05-05", "hola", undefined]) assert.equal(tocaBarcosDragon(d, null), false, String(d));
});

test("la regata: sin remar no llegas, y remando ganas", () => {
  const llega = (ritmo, paladas, limite = 14.8) => {
    let b = { x: 0, v: 0 };
    for (let s = 0; s < limite; s += 0.016) {
      if (paladas.length && s >= paladas[0]) {
        paladas.shift();
        b.v = Math.min(REGATA_TOPE, b.v + PALADA_EMPUJE);
      }
      b = avanzarBarco(b, 0.016, ritmo);
      if (b.x >= 1) return s;
    }
    return Infinity;
  };
  const [lento, rapido, mio] = REGATA_RITMOS;
  const rival = llega(rapido, []);
  assert.ok(rival < llega(lento, []) && llega(lento, []) < 14);
  assert.equal(llega(mio, []), Infinity);
  assert.ok(llega(mio, [1, 2, 3, 4, 5, 6, 7, 8, 9]) < rival);
  assert.ok(llega(mio, [1, 2, 3]) > rival);
});
