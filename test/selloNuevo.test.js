const { test } = require("node:test");
const assert = require("node:assert");
const { crearGasto, selloNuevo } = require("../logica.js");

let n = 0;
const gasto = (from, extra = {}) => crearGasto({
  id: `g${n++}`, from, to: "EUR", cantidad: 1000, valor: 10, concepto: "x", cuando: new Date(2025, 3, 1, 12).getTime(), categoria: "comida", ...extra,
});

test("el primer gasto en una divisa nueva da su sello", () => {
  const antes = [{ id: "jp", gastos: [gasto("JPY")] }];
  const despues = [{ id: "jp", gastos: [gasto("JPY"), gasto("KRW")] }];
  const s = selloNuevo(antes, despues);
  assert.equal(s.divisa, "KRW");
  assert.equal(s.bandera, "🇰🇷");
});

test("otro gasto en la misma divisa no es sello nuevo", () => {
  const antes = [{ id: "jp", gastos: [gasto("JPY")] }];
  assert.equal(selloNuevo(antes, [{ id: "jp", gastos: [gasto("JPY"), gasto("JPY")] }]), null);
});

test("volver al mismo sitio en otro viaje tampoco", () => {
  const antes = [{ id: "jp", gastos: [gasto("JPY")] }, { id: "jp2", gastos: [] }];
  const despues = [{ id: "jp", gastos: [gasto("JPY")] }, { id: "jp2", gastos: [gasto("JPY")] }];
  assert.equal(selloNuevo(antes, despues), null);
});

test("el primero de todos sí, y lo pagado aparte o en tu divisa no", () => {
  assert.equal(selloNuevo([{ id: "a", gastos: [] }], [{ id: "a", gastos: [gasto("THB")] }]).divisa, "THB");
  assert.equal(selloNuevo([], [{ id: "a", gastos: [gasto("THB", { fijo: true })] }]), null);
  assert.equal(selloNuevo(null, []), null);
});
