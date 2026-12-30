const { test } = require("node:test");
const assert = require("node:assert");
const {
  crearGasto, leerGastos, leerViajes, duplicarViaje, repetirGasto, leerPagador, leerGente, ponerNombre, nombrePersona,
  inicialPersona, cuentasViaje, frasePago, hayOtrosPagadores, resumenParaCompartir,
  gajosRuleta, giroRuleta, leerSorteo, sortear, textoSorteo, SORTEO_MAX,
} = require("../logica.js");

const gasto = (id, valor, pagador, to = "EUR") => crearGasto({
  id, from: "JPY", to, cantidad: valor * 160, valor, concepto: "Cena", cuando: Date.now(), categoria: "comida", pagador,
});

test("el pagador solo se guarda si no eres tú", () => {
  assert.equal("pagador" in gasto("a", 10), false);
  assert.equal("pagador" in gasto("a", 10, 0), false);
  assert.equal(gasto("a", 10, 2).pagador, 2);
  assert.equal("pagador" in gasto("a", 10, -1), false);
  assert.equal("pagador" in gasto("a", 10, 1.5), false);
});

test("leerGastos tira los pagadores raros y deja los buenos", () => {
  const [bueno, raro, viejo] = leerGastos([{ ...gasto("a", 10), pagador: 1 }, { ...gasto("b", 10), pagador: "Ana" }, gasto("c", 10)]);
  assert.equal(bueno.pagador, 1);
  assert.equal("pagador" in raro, false);
  assert.equal("pagador" in viejo, false);
  assert.equal(leerPagador(99), 0);
});

test("volver a apuntarlo hoy lo deja con el mismo pagador", () => {
  assert.equal(repetirGasto(gasto("a", 10, 2), { id: "b", cuando: Date.now(), tasa: 0.006 }).pagador, 2);
});

test("los nombres se limpian y sin escribir no se guarda nada", () => {
  assert.deepEqual(leerGente(undefined), []);
  assert.deepEqual(leerGente(["", "  Ana  ", 3, ""]), ["", "Ana"]);
  assert.deepEqual(leerGente(["Un nombre larguísimo de verdad"]), ["Un nombre larg"]);
  assert.deepEqual(ponerNombre([], 2, "Luis"), ["", "", "Luis"]);
  assert.deepEqual(ponerNombre(["", "", "Luis"], 2, " "), []);
});

test("sin nombre, tú eres Tú y los demás van por número", () => {
  assert.equal(nombrePersona([], 0), "Tú");
  assert.equal(nombrePersona([], 2), "Persona 3");
  assert.equal(nombrePersona(["", "Ana"], 1), "Ana");
  assert.equal(inicialPersona([], 0), "Tú");
  assert.equal(inicialPersona([], 2), "3");
  assert.equal(inicialPersona(["", "álex"], 1), "Á");
});

test("los viajes guardan la gente si la hay y la copia se la lleva", () => {
  const viajes = leerViajes({ activo: "j", lista: [{ id: "j", nombre: "Japón", gastos: [], personas: 3, gente: ["", "Ana"] }] });
  assert.deepEqual(viajes.lista[0].gente, ["", "Ana"]);
  assert.equal("gente" in leerViajes({ activo: "j", lista: [{ id: "j", nombre: "J", gastos: [] }] }).lista[0], false);
  assert.deepEqual(duplicarViaje(viajes, "j", "k").lista[1].gente, ["", "Ana"]);
});

test("tres, uno lo paga todo: los otros dos le deben su parte", () => {
  const c = cuentasViaje([gasto("a", 90), gasto("b", 30)], 3);
  assert.equal(c.to, "EUR");
  assert.deepEqual(c.gente.map((p) => p.saldo), [80, -40, -40]);
  assert.deepEqual(c.pagos, [{ de: 1, a: 0, importe: 40 }, { de: 2, a: 0, importe: 40 }]);
});

test("cada uno pone algo y salen los pagos justos", () => {
  // 60 + 30 + 0 = 90, a 30 cada uno: el 2 le debe 30 al 0.
  const c = cuentasViaje([gasto("a", 60, 0), gasto("b", 30, 1)], 3);
  assert.deepEqual(c.pagos, [{ de: 2, a: 0, importe: 30 }]);
});

test("los céntimos que no se reparten no descuadran nada", () => {
  const c = cuentasViaje([gasto("a", 100, 1)], 3);
  const partes = c.gente.map((p) => p.parte);
  assert.deepEqual(partes, [33.34, 33.33, 33.33]);
  const pagado = c.pagos.reduce((s, p) => s + p.importe, 0);
  assert.equal(Math.round(pagado * 100), 6667);
});

test("si alguien ya no está en el viaje, lo suyo cuenta como tuyo", () => {
  const c = cuentasViaje([gasto("a", 40, 3)], 2);
  assert.deepEqual(c.pagos, [{ de: 1, a: 0, importe: 20 }]);
});

test("solo cuenta la divisa del total, como el por cabeza", () => {
  const c = cuentasViaje([gasto("a", 90, 1), gasto("b", 5, 0, "USD")], 2);
  assert.deepEqual(c.pagos, [{ de: 0, a: 1, importe: 45 }]);
});

test("solo o sin gastos no hay cuentas", () => {
  assert.equal(cuentasViaje([gasto("a", 90)], 1), null);
  assert.equal(cuentasViaje([], 3), null);
});

test("las frases se cuentan desde ti", () => {
  const gente = ["", "Ana", "Luis"];
  assert.equal(frasePago({ de: 1, a: 0, importe: 40 }, gente, "EUR"), "Ana te debe 40,00 EUR");
  assert.equal(frasePago({ de: 0, a: 2, importe: 12.5 }, gente, "EUR"), "Le debes 12,50 EUR a Luis");
  assert.equal(frasePago({ de: 1, a: 2, importe: 5 }, gente, "EUR"), "Ana le debe 5,00 EUR a Luis");
});

test("el resumen lleva las cuentas solo si alguien más ha pagado algo", () => {
  const viaje = { nombre: "Japón", personas: 2, gente: ["", "Ana"] };
  assert.doesNotMatch(resumenParaCompartir({ ...viaje, gastos: [gasto("a", 90)] }), /debe/);
  assert.match(resumenParaCompartir({ ...viaje, gastos: [gasto("a", 90), gasto("b", 30, 1)] }), /💸 Ana te debe 30,00 EUR/);
  assert.match(resumenParaCompartir({ ...viaje, gastos: [gasto("a", 30), gasto("b", 30, 1)] }), /nadie debe nada/);
  assert.equal(hayOtrosPagadores([gasto("a", 30, 1)], 1), false, "con uno solo no cuenta");
});

// Lo pagado entre dos.
const { pusieronDe, pagadoPor, cambiarPago, frasePusieron, miParteDelPago, cambiarImporte, devolucionDe, efectivoQueda, puedeSerDeEmpresa, mensajeCobro, crearGasto: nuevoGasto, leerGastos: leer, cuentasViaje: cuentas } = require("../logica.js");
const cena = (extra = {}) => nuevoGasto({ id: "c", from: "JPY", to: "EUR", cantidad: 8000, valor: 80, concepto: "Cena", cuando: 1764000000000, categoria: "comida", ...extra });
const aMedias = cena({ pagador: 1, pusieron: { 0: 3000, 1: 5000 } });

test("entre dos: a cada uno se le apunta lo que puso", () => {
  const c = cuentas([aMedias], 2);
  assert.deepEqual(c.gente.map((p) => p.pagado), [30, 50]);
  assert.deepEqual(c.pagos, [{ de: 0, a: 1, importe: 10 }]);
});

test("entre tres no se pierde ni un céntimo", () => {
  const g = cena({ valor: 10, pusieron: { 0: 1, 1: 1, 2: 1 } });
  assert.equal(pagadoPor(g, 3).reduce((s, p) => s + p.centimos, 0), 1000);
});

test("los de antes, con un solo pagador, salen igual", () => {
  assert.deepEqual(pagadoPor(cena({ pagador: 1 }), 2), [{ i: 1, centimos: 8000 }]);
  assert.deepEqual(pagadoPor(cena(), 2), [{ i: 0, centimos: 8000 }]);
  assert.equal(miParteDelPago(cena()), 1);
  assert.equal(miParteDelPago(cena({ pagador: 1 })), 0);
});

test("se guarda, se vuelve a leer y lo raro se tira", () => {
  assert.deepEqual(leer([aMedias])[0].pusieron, { 0: 3000, 1: 5000 });
  for (const malo of [null, [1, 2], { 0: 5 }, { 0: 5, 1: -2 }, { 0: 5, 99: 3 }, "x"]) assert.equal(leer([{ ...cena(), pusieron: malo }])[0].pusieron, undefined);
});

test("cambiar quién pagó: a dos, a uno y sin cambios", () => {
  const [dos] = cambiarPago([cena()], "c", { 0: 3000, 1: 5000 });
  assert.equal(dos.pagador, 1);
  assert.deepEqual(dos.pusieron, { 0: 3000, 1: 5000 });
  const [uno] = cambiarPago([dos], "c", { 0: 8000 });
  assert.equal(uno.pagador, undefined);
  assert.equal(uno.pusieron, undefined);
  const igual = [dos];
  assert.equal(cambiarPago(igual, "c", { 0: 3000, 1: 5000 }), igual);
});

test("si corriges el importe, cada uno sigue con su parte", () => {
  const [g] = cambiarImporte([aMedias], "c", 16000);
  assert.deepEqual(pagadoPor(g, 2).map((p) => p.centimos), [6000, 10000]);
  assert.equal(frasePusieron(g, 2, ["", "Ana"]), "Pagaron Ana 10.000 y tú 6.000 JPY");
});

test("si quitas a uno, lo suyo pasa a ser tuyo", () => {
  assert.equal(pusieronDe(aMedias, 1), null);
  const g = cena({ pagador: 2, pusieron: { 1: 3000, 2: 5000 } });
  assert.deepEqual(pusieronDe(g, 2), { 0: 5000, 1: 3000 });
});

test("en efectivo, de tu cartera solo sale lo tuyo", () => {
  const saco = [{ id: "r", divisa: "JPY", cantidad: 10000, cuando: 1 }];
  assert.equal(efectivoQueda(saco, [{ ...aMedias, pago: "efectivo" }])[0].queda, 7000);
});

test("la devolución vuelve a cada uno y no va a la empresa", () => {
  const vuelta = devolucionDe(aMedias, { id: "d", cuando: 1764000000001 });
  assert.deepEqual(pagadoPor(vuelta, 2).map((p) => p.centimos), [-3000, -5000]);
  assert.equal(puedeSerDeEmpresa({ ...aMedias, pagador: undefined }), false);
});

test("el mensaje para cobrar dice lo que puso, no la cena entera", () => {
  const g = cena({ pusieron: { 0: 6000, 1: 2000 } });
  const texto = mensajeCobro({ nombre: "Japón", gastos: [g], personas: 2, gente: ["", "Ana"], saldados: [], bote: [], estancias: [] }, 1);
  assert.match(texto, /Cena 20,00/);
  assert.match(texto, /20,00 EUR\*/);
});

// Parejas.
const { leerParejas, parejasDe, juntarPareja, separarPareja, frasePago: fraseDePago, quienPagaLaProxima: laProxima, duplicarViaje: duplicar, leerViajes: leerLosViajes } = require("../logica.js");
const paga = (id, valor, pagador) => nuevoGasto({ id, from: "JPY", to: "EUR", cantidad: valor * 100, valor, concepto: id, cuando: 1764000000000, categoria: "comida", pagador });
const cuatro = ["", "Ana", "Luis", "Marta"];

test("una pareja sale en un solo pago, y lo suyo se compensa", () => {
  const gastos = [paga("Hotel", 400, 0), paga("Cena", 40, 1)];
  const sueltos = cuentas(gastos, 4);
  const juntos = cuentas(gastos, 4, [], [], [], [[1, 2]]);
  assert.equal(sueltos.pagos.length, 3);
  assert.deepEqual(juntos.pagos, [{ de: 1, a: 0, importe: 180, deJuntos: [1, 2] }, { de: 3, a: 0, importe: 110 }]);
  assert.equal(juntos.queda, sueltos.queda);
  // Lo de cada uno no cambia: solo cómo os pagáis.
  assert.deepEqual(juntos.gente, sueltos.gente);
});

test("las frases, en plural cuando toca", () => {
  const f = (p) => fraseDePago({ importe: 10, ...p }, cuatro, "EUR");
  assert.equal(f({ de: 1, a: 0, deJuntos: [1, 2] }), "Ana y Luis te deben 10,00 EUR");
  assert.equal(f({ de: 2, a: 0, aJuntos: [0, 1] }), "Luis os debe 10,00 EUR");
  assert.equal(f({ de: 0, a: 2, deJuntos: [0, 1] }), "Ana y tú le debéis 10,00 EUR a Luis");
  assert.equal(f({ de: 0, a: 1, aJuntos: [1, 2] }), "Les debes 10,00 EUR a Ana y Luis");
  assert.equal(f({ de: 3, a: 1, aJuntos: [1, 2] }), "Marta les debe 10,00 EUR a Ana y Luis");
  assert.equal(f({ de: 1, a: 3, deJuntos: [1, 2] }), "Ana y Luis le deben 10,00 EUR a Marta");
  assert.equal(f({ de: 1, a: 0 }), "Ana te debe 10,00 EUR");
});

test("juntar, cambiar de pareja y separar", () => {
  assert.deepEqual(juntarPareja([], 2, 1), [[1, 2]]);
  assert.deepEqual(juntarPareja([[1, 2]], 2, 3), [[2, 3]]);
  assert.deepEqual(separarPareja([[0, 1], [2, 3]], 3), [[0, 1]]);
  assert.deepEqual(leerParejas([[1, 1], [1, 2], [2, 3], "x", [1], [0, 99], null]), [[1, 2]]);
  assert.deepEqual(parejasDe([[0, 1]], 2), []);
  assert.deepEqual(parejasDe([[0, 1], [2, 3]], 3), [[0, 1]]);
});

test("la próxima ronda mira a la pareja junta", () => {
  // Ana no ha puesto nada y Luis de sobra: entre los dos van bien, le toca a Marta.
  const c = cuentas([paga("Hotel", 90, 2), paga("Cena", 30, 0)], 4, [], [], [], [[1, 2]]);
  assert.equal(laProxima(c).i, 3);
});

test("el mensaje para cobrar a una pareja suma lo de los dos", () => {
  const texto = mensajeCobro({ nombre: "Japón", gastos: [paga("Hotel", 400, 0), paga("Cena", 40, 1), paga("Taxi", 20, 2)], personas: 4, gente: cuatro, saldados: [], bote: [], estancias: [], parejas: [[1, 2]] }, 1);
  assert.match(texto, /^.*\nAna y Luis, del viaje te toca \*230,00 EUR\*/);
  assert.match(texto, /Pusiste 60,00 EUR: Cena 40,00 · Taxi 20,00/);
  assert.match(texto, /Me debes 170,00 EUR/);
});

test("la pareja se guarda y va al duplicar el viaje", () => {
  const v = leerLosViajes({ activo: "v", lista: [{ id: "v", nombre: "Japón", gastos: [], personas: 4, gente: cuatro, parejas: [[2, 1]] }] });
  assert.deepEqual(v.lista[0].parejas, [[1, 2]]);
  assert.deepEqual(duplicar(v, "v", "w").lista[1].parejas, [[1, 2]]);
});

test("sorteo: los nombres, con espacios, con comas o con una y", () => {
  ponerIdioma("es");
  const ver = (t) => leerSorteo(t)?.nombres ?? null;
  assert.deepEqual(ver("sorteo ana luis marta"), ["Ana", "Luis", "Marta"]);
  assert.deepEqual(ver("sorteo entre ana, luis y marta"), ["Ana", "Luis", "Marta"]);
  assert.deepEqual(ver("quién paga ana y luis?"), ["Ana", "Luis"]);
  assert.deepEqual(ver("sorteo ana & luis"), ["Ana", "Luis"]);
  assert.deepEqual(ver("who pays ana maría, luis, and yaiza"), ["Ana maría", "Luis", "Yaiza"]);
  assert.deepEqual(ver("a suertes"), []);
  assert.equal(ver(`sorteo ${"a ".repeat(40)}`).length, SORTEO_MAX);
  for (const t of ["sorteos", "pagar", "deudas", "", undefined]) assert.equal(ver(t), null, String(t));
});

test("sorteo: sale cualquiera de ellos, y ninguno más", () => {
  assert.equal(sortear(3, () => 0), 0);
  assert.equal(sortear(3, () => 0.5), 1);
  assert.equal(sortear(3, () => 0.999999), 2);
  assert.equal(sortear(3, () => 1), 2);
});

test("sorteo: el texto, y que solo te habla de tú con la gente del viaje", () => {
  ponerIdioma("es");
  assert.equal(textoSorteo(["Ana", "Luis", "Marta"], 1), "🎲 Paga Luis · a suertes entre Ana, Luis y Marta");
  assert.match(textoSorteo(["Tú", "Luis"], 0, true), /Te toca pagar a ti/);
  assert.match(textoSorteo(["Ana", "Luis"], 0), /Paga Ana/);
  assert.match(textoSorteo(["Ana"], 0), /Entre quiénes/);
});

test("ruleta: para siempre en el que ha salido, girando hacia delante y sin caer en una raya", () => {
  let desde = 0;
  for (let n = 2; n <= 20; n++) {
    for (let i = 0; i < n; i++) {
      for (const azar of [0, 0.5, 1]) {
        const giro = giroRuleta(n, i, { desde, azar: () => azar });
        assert.ok(giro >= desde + 360 * 4, `${n} ${i}`);
        const arriba = ((360 - (giro % 360)) % 360) / (360 / n);
        assert.equal(Math.floor(arriba), i, `${n} ${i}`);
        assert.ok(arriba - i > 0.1 && arriba - i < 0.9);
        desde = giro;
      }
    }
  }
});

test("ruleta: un gajo por persona, con la letra dentro", () => {
  const dos = gajosRuleta(2, 48);
  assert.equal(dos.length, 2);
  assert.ok(dos[0].x > 0 && dos[1].x < 0, "el primero, a la derecha");
  for (const g of gajosRuleta(7, 48)) {
    assert.ok(Math.hypot(g.x, g.y) < 48);
    assert.match(g.d, /^M0 0L.+A48 48 0 0 1 .+Z$/);
  }
});
