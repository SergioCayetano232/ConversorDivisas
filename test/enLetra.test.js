const { test } = require("node:test");
const assert = require("node:assert");
const { cantidadEnLetra, EN_LETRA_ES, EN_LETRA_EN, isValidCode } = require("../logica.js");

const es = (v, code) => cantidadEnLetra(v, code, "es");
const en = (v, code) => cantidadEnLetra(v, code, "en");

test("la cantidad con sus céntimos", () => {
  assert.equal(es(1250.5, "EUR"), "mil doscientos cincuenta euros con cincuenta céntimos");
  assert.equal(es(15.75, "CAD"), "quince dólares canadienses con setenta y cinco centavos");
  assert.equal(es(0.5, "EUR"), "cincuenta céntimos");
});

test("el uno se corta delante del nombre", () => {
  assert.equal(es(1, "EUR"), "un euro");
  assert.equal(es(21, "EUR"), "veintiún euros");
  assert.equal(es(31000, "JPY"), "treinta y un mil yenes");
  assert.equal(es(101.01, "USD"), "ciento un dólares con un centavo");
});

test("con libras y coronas, en femenino", () => {
  assert.equal(es(21, "GBP"), "veintiuna libras");
  assert.equal(es(201, "GBP"), "doscientas una libras");
  assert.equal(es(1001, "SEK"), "mil una coronas suecas");
  // Los millones son masculinos aunque sean libras.
  assert.equal(es(200000000, "GBP"), "doscientos millones de libras");
});

test("cien, mil y los millones", () => {
  assert.equal(es(100, "EUR"), "cien euros");
  assert.equal(es(1000, "EUR"), "mil euros");
  assert.equal(es(1000000, "EUR"), "un millón de euros");
  assert.equal(es(21000000, "EUR"), "veintiún millones de euros");
  assert.equal(es(2500000, "USD"), "dos millones quinientos mil dólares");
  assert.equal(es(1000000000, "EUR"), "mil millones de euros");
});

test("las que no tienen nombre, con su código y la fracción del cheque", () => {
  assert.equal(es(1999.99, "MAD"), "mil novecientos noventa y nueve MAD con 99/100");
  assert.equal(en(1999.99, "MAD"), "one thousand nine hundred ninety-nine MAD and 99/100");
});

test("en inglés", () => {
  assert.equal(en(1250.5, "EUR"), "one thousand two hundred fifty euros and fifty cents");
  assert.equal(en(1, "GBP"), "one pound");
  assert.equal(en(2.01, "GBP"), "two pounds and one penny");
  assert.equal(en(21000000, "USD"), "twenty-one million dollars");
  assert.equal(en(1000000000, "JPY"), "one billion yen");
});

test("sin decimales donde la divisa no los tiene", () => {
  assert.equal(es(1234.6, "JPY"), "mil doscientos treinta y cinco yenes");
});

test("lo que no se puede escribir, vacío", () => {
  for (const v of [NaN, -5, 1e12, Infinity]) assert.equal(es(v, "EUR"), "", String(v));
  assert.equal(es(5, "XXX"), "");
});

test("todas las de las tablas existen", () => {
  for (const code of [...Object.keys(EN_LETRA_ES), ...Object.keys(EN_LETRA_EN)]) assert.ok(isValidCode(code), code);
});
