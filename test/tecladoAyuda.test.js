const { test } = require("node:test");
const assert = require("node:assert");
const { ATAJOS, CON_SHIFT, filasTeclado } = require("../logica.js");

test("cuatro filas como un teclado: números, QWERTY, ASDF y ZXCV con la /", () => {
  const filas = filasTeclado();
  assert.deepEqual(filas.map((f) => f.length), [10, 10, 9, 8]);
  assert.equal(filas[0].map((t) => t.tecla).join(""), "1234567890");
  assert.equal(filas[1].map((t) => t.tecla).join(""), "QWERTYUIOP");
  assert.equal(filas[3].at(-1).tecla, "/");
  assert.equal(filas[3].at(-1).accion, "buscar");
});

test("cada atajo está en su tecla, y ninguno se queda fuera", () => {
  const teclas = filasTeclado().flat();
  for (const [code, accion] of Object.entries(ATAJOS)) {
    assert.equal(teclas.find((t) => t.code === code)?.accion, accion, code);
  }
});

test("la H es la ? de la ayuda, y las que no hacen nada van sin acción", () => {
  const teclas = filasTeclado().flat();
  assert.equal(teclas.find((t) => t.code === "KeyH").tecla, "?");
  assert.equal(teclas.find((t) => t.code === "Digit9").accion, null);
});

test("con Shift, la otra versión", () => {
  const c = filasTeclado().flat().find((t) => t.code === "KeyC");
  assert.equal(c.conShift, CON_SHIFT.copiar);
  assert.equal(filasTeclado().flat().find((t) => t.code === "KeyS").conShift, null);
});
