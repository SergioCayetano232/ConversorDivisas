const { test } = require("node:test");
const assert = require("node:assert");
const { previsionViaje, textoPrevision, diasDeMas, textoDiasDeMas, margenEnsayo, ensayarVuelta, textoEnsayo } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

const p = { importe: 1000, to: "EUR", desde: "2026-10-01", hasta: "2026-10-10" };
const gasto = (valor, dia, categoria = "comida", to = "EUR") => ({
  id: `${dia}-${valor}`, from: "USD", to, cantidad: valor, valor, concepto: "", categoria,
  cuando: new Date(2026, 9, dia, 13).getTime(),
});
const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test("al ritmo que llevas, lo de al día por los días del viaje", () => {
  // Día 4 con 400: 100 al día, 1.000 al acabar.
  const r = previsionViaje(p, [gasto(400, 2)], "2026-10-04");
  cerca(r.total, 1000);
  cerca(r.sobra, 0);
  cerca(r.fraccion, 1);
  assert.equal(r.to, "EUR");
});

test("si vas rápido, cuánto te pasarás", () => {
  const r = previsionViaje(p, [gasto(300, 1), gasto(200, 3)], "2026-10-04");
  cerca(r.total, 1250);
  cerca(r.sobra, -250);
});

test("las noches del hotel ya apuntadas no se cuentan dos veces", () => {
  // Tres noches de 80 apuntadas de golpe: dos pasadas y una que viene.
  const hotel = [gasto(80, 3, "alojamiento"), gasto(80, 4, "alojamiento"), gasto(80, 5, "alojamiento")];
  const r = previsionViaje(p, [...hotel, gasto(200, 2)], "2026-10-04");
  // Comida: 200 en 4 días son 50 al día, 300 más en los 6 que quedan. El hotel, lo apuntado.
  cerca(r.total, 200 + 240 + 300);
});

test("lo de otra divisa no cuenta", () => {
  const r = previsionViaje(p, [gasto(400, 2), gasto(999, 2, "comida", "JPY")], "2026-10-04");
  cerca(r.total, 1000);
});

test("el primer día, el último, antes o después del viaje, no la hay", () => {
  const g = [gasto(100, 1)];
  assert.equal(previsionViaje(p, g, "2026-10-01"), null, "primer día");
  assert.equal(previsionViaje(p, g, "2026-10-10"), null, "último día");
  assert.equal(previsionViaje(p, g, "2026-09-28"), null, "antes");
  assert.equal(previsionViaje(p, g, "2026-10-12"), null, "después");
  assert.equal(previsionViaje(null, g, "2026-10-04"), null, "sin presupuesto");
});

test("sin gastar nada, acabas en cero", () => {
  const r = previsionViaje(p, [], "2026-10-04");
  cerca(r.total, 0);
});

test("el texto dice si sobra o te pasas", () => {
  assert.equal(
    textoPrevision({ total: 735.4, sobra: -35.4, to: "EUR" }, 700),
    "A este ritmo acabarás gastando unos 735 EUR: te pasarás 35",
  );
  assert.equal(
    textoPrevision({ total: 1240, sobra: 260, to: "EUR" }, 1500),
    "A este ritmo acabarás gastando unos 1.240 EUR: te sobrarán 260",
  );
});

test("por menos de un 2 % lo da por justo", () => {
  assert.equal(
    textoPrevision({ total: 1010, sobra: -10, to: "EUR" }, 1000),
    "A este ritmo acabarás gastando unos 1.010 EUR, justo lo que tenías",
  );
  assert.equal(textoPrevision(null, 1000), "");
});

test("en inglés", () => {
  ponerIdioma("en");
  try {
    assert.equal(
      textoPrevision({ total: 1240, sobra: 260, to: "EUR" }, 1500),
      "At this pace you'll end up spending about 1,240 EUR: 260 to spare",
    );
  } finally {
    ponerIdioma("es");
  }
});

test("días de más: lo que sobra entre lo que te cuesta un día", () => {
  // Día 4 con 240: 60 al día, 600 al acabar; sobran 400, que son 6 días más.
  const r = diasDeMas(p, [gasto(240, 2)], "2026-10-04");
  assert.equal(r.dias, 6);
  assert.equal(r.muchos, false);
  cerca(r.porDia, 60);
  cerca(r.sobra, 400);
});

test("días de más: el hotel cuenta en lo de un día, el vuelo no", () => {
  const vuelo = { ...gasto(300, 1, "transporte"), fijo: true };
  const hotel = [1, 2, 3, 4].map((d) => gasto(50, d, "alojamiento"));
  // Un día: 50 de hotel + 25 de comida. Con 1.000 acabas en 1.050, no sobra nada.
  assert.equal(diasDeMas(p, [vuelo, ...hotel, gasto(100, 3)], "2026-10-04"), null);
  // Con 2.000 sobran 950: 12 días de 75.
  const holgado = diasDeMas({ ...p, importe: 2000 }, [vuelo, ...hotel, gasto(100, 3)], "2026-10-04");
  cerca(holgado.porDia, 75);
  assert.equal(holgado.dias, 12);
});

test("días de más: si te pasas, si no da ni para uno o sin gastos, nada", () => {
  assert.equal(diasDeMas(p, [gasto(500, 2)], "2026-10-04"), null, "te pasas");
  assert.equal(diasDeMas(p, [], "2026-10-04"), null, "sin gastos");
  // 380 en 4 días: 95 al día, 950 al acabar; los 50 que sobran no dan para uno.
  assert.equal(diasDeMas(p, [gasto(380, 2)], "2026-10-04"), null, "ni uno");
  assert.equal(diasDeMas(p, [gasto(100, 1)], "2026-10-01"), null, "primer día");
});

test("días de más: lo apuntado para días que vienen no sube lo de un día", () => {
  const r = diasDeMas(p, [gasto(240, 2), gasto(60, 8, "alojamiento")], "2026-10-04");
  cerca(r.porDia, 60);
});

test("días de más: pasado de un mes, se queda en el tope", () => {
  const r = diasDeMas(p, [gasto(4, 2)], "2026-10-04");
  assert.equal(r.dias, 30);
  assert.equal(r.muchos, true);
  assert.equal(textoDiasDeMas(r), "🌴 Te da para más de 30 días más");
});

test("días de más: los textos", () => {
  assert.equal(textoDiasDeMas({ dias: 1, muchos: false }), "🌴 Te da para un día más");
  assert.equal(textoDiasDeMas({ dias: 3, muchos: false }), "🌴 Te da para 3 días más");
  assert.equal(
    textoDiasDeMas({ dias: 3, sobra: 412.6, porDia: 85.2, to: "EUR" }, { largo: true }),
    "A este ritmo te sobrarán 413 EUR, y un día de viaje te sale por unos 85 EUR, hotel incluido",
  );
  assert.equal(textoDiasDeMas(null), "");
  ponerIdioma("en");
  try {
    assert.equal(textoDiasDeMas({ dias: 3, muchos: false }), "🌴 Enough for 3 more days");
  } finally {
    ponerIdioma("es");
  }
});

test("quedarse más días reparte lo mismo entre más, y no toca el presupuesto", () => {
  // Día 5, 400 gastados: quedan 600 para 6 días. Con 4 más, para 10.
  const antes = JSON.stringify(p);
  const r = ensayarVuelta(p, [gasto(400, 2)], 4, "2026-10-05");
  assert.equal(r.hasta, "2026-10-14");
  cerca(r.antes, 100);
  cerca(r.porDia, 60);
  // 80 al día: 400 + 80 × 9 = 1.120
  cerca(r.sobra, -120);
  assert.equal(textoEnsayo(r, 1000), "A tu ritmo te faltarían 120 EUR");
  assert.equal(JSON.stringify(p), antes);
});

test("volver antes también se ensaya, pero no antes de hoy ni de salir", () => {
  assert.deepEqual(margenEnsayo(p, [], "2026-10-08"), { min: -2, max: 14 });
  assert.deepEqual(margenEnsayo(p, [], "2026-09-01"), { min: -7, max: 14 });
  assert.equal(ensayarVuelta(p, [gasto(400, 2)], -3, "2026-10-08"), null);
  cerca(ensayarVuelta(p, [gasto(400, 2)], -2, "2026-10-08").porDia, 600);
});

test("acabado el viaje, sin presupuesto o ya pasado no hay nada que ensayar", () => {
  assert.equal(margenEnsayo(null, [], "2026-10-05"), null);
  assert.equal(margenEnsayo(p, [], "2026-10-11"), null);
  assert.equal(margenEnsayo(p, [gasto(1200, 2)], "2026-10-05"), null);
  assert.equal(textoEnsayo(null, 1000), "");
  assert.equal(ensayarVuelta(p, [], 3, "2026-10-01").sobra, null, "el primer día no hay ritmo");
});
