const { test } = require("node:test");
const assert = require("node:assert");
const { leerDividir, textoDividir } = require("../logica.js");
const { ponerIdioma } = require("../comun/textos.js");

test("entiende la cuenta, entre cuántos y la divisa donde la pongas", () => {
  assert.deepEqual(leerDividir("dividir 120 4"), { code: null, cuenta: 120, personas: 4 });
  for (const t of ["dividir 120 usd 4", "dividir 120usd entre 4", "split 120 by 4 usd", " Split 120 USD between 4 "]) {
    assert.deepEqual(leerDividir(t), { code: "USD", cuenta: 120, personas: 4 }, t);
  }
  assert.deepEqual(leerDividir("dividir 1.200,50 3"), { code: null, cuenta: 1200.5, personas: 3 });
});

test("si falta el cuántos o no tiene sentido, lo pide", () => {
  ponerIdioma("es");
  for (const t of ["dividir 120", "dividir 120 usd", "dividir 120 1", "dividir 120 21"]) assert.equal(leerDividir(t).personas, null, t);
  assert.equal(textoDividir(leerDividir("dividir 120"), "USD"), "🧾 ¿Entre cuántos? Pon detrás el número, de 2 a 20");
});

test("lo que no es, nada", () => {
  for (const t of ["dividir", "dividir 0 4", "dividir 120 xyz 4", "dividir 120 usd 4 eur", "120 4", "", undefined]) assert.equal(leerDividir(t), null, String(t));
});

test("con la propina de allí y en la tuya", () => {
  ponerIdioma("es");
  const cuatro = { cuenta: 120, personas: 4 };
  assert.equal(textoDividir(cuatro, "USD", "EUR", 0.9), "🇺🇸 🧾 Entre 4, 35,40 USD ≈ 31,86 EUR cada uno · 18 % de propina · 120,00 + 21,60 = 141,60 USD");
  assert.equal(textoDividir(cuatro, "USD", "EUR", null).includes("≈"), false, "sin tasa, solo lo de allí");
  assert.equal(textoDividir(cuatro, "EUR", "EUR", 1).includes("≈"), false);
});

test("sin propina donde no se deja, y hacia arriba para que no falte", () => {
  ponerIdioma("es");
  assert.equal(textoDividir({ cuenta: 100, personas: 3 }, "JPY"), "🇯🇵 🧾 Entre 3, 33,34 JPY cada uno · Allí no se suele dejar propina");
  assert.match(textoDividir({ cuenta: 100, personas: 2 }, "VND"), /50,00 VND cada uno · Sin propina, que no sé la de allí$/);
  assert.match(textoDividir({ cuenta: 100, personas: 2 }, "GBP"), /service charge$/);
});

test("en inglés", () => {
  ponerIdioma("en");
  assert.equal(textoDividir({ cuenta: 120, personas: 4 }, "USD", "EUR", 0.9), "🇺🇸 🧾 Split 4 ways, 35.40 USD ≈ 31.86 EUR each · 18% tip · 120.00 + 21.60 = 141.60 USD");
  ponerIdioma("es");
});
