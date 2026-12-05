const { test } = require("node:test");
const assert = require("node:assert");
const { radioOnda, sitioRotulo, sitioLista } = require("../logica.js");

test("desde el centro llega a las cuatro esquinas", () => {
  assert.equal(radioOnda(80, 60, 40, 30), 50);
});

test("desde una punta tiene que cruzar el botón entero", () => {
  // Copiar es ancho y bajo: pulsado en el borde izquierdo, la esquina lejana está a la derecha.
  assert.equal(radioOnda(120, 32, 0, 16), Math.ceil(Math.hypot(120, 16)));
  assert.equal(radioOnda(120, 32, 120, 0), Math.ceil(Math.hypot(120, 32)));
});

test("redondea hacia arriba, que no quede un pelo sin cubrir", () => {
  assert.equal(radioOnda(10, 10, 0, 0), 15);
});

test("con medidas raras no hay onda", () => {
  assert.equal(radioOnda(0, 30, 0, 0), 0);
  assert.equal(radioOnda(40, 30, NaN, 10), 0);
  assert.equal(radioOnda(undefined, 30, 1, 1), 0);
});

const ventana = { ancho: 340, alto: 600 };
const rotulo = { ancho: 120, alto: 30 };

test("el rótulo va encima del botón, centrado y con la flecha en medio", () => {
  const r = sitioRotulo({ left: 150, top: 200, width: 40, height: 20 }, rotulo, ventana);
  assert.deepEqual(r, { x: 110, y: 163, abajo: false, flecha: 60 });
});

test("si arriba no cabe, debajo", () => {
  const r = sitioRotulo({ left: 150, top: 10, width: 40, height: 20 }, rotulo, ventana);
  assert.equal(r.abajo, true);
  assert.equal(r.y, 37);
});

test("pegado a un lado no se sale, y la flecha sigue apuntando al botón", () => {
  const izq = sitioRotulo({ left: 2, top: 200, width: 20, height: 20 }, rotulo, ventana);
  assert.equal(izq.x, 6);
  assert.equal(izq.flecha, 8, "no se mete en la esquina redondeada");
  const der = sitioRotulo({ left: 310, top: 200, width: 24, height: 20 }, rotulo, ventana);
  assert.equal(der.x, 214);
  assert.equal(der.flecha, 108);
});

test("en una ventana diminuta, ni arriba ni abajo: se queda arriba sin salirse", () => {
  const r = sitioRotulo({ left: 100, top: 5, width: 20, height: 20 }, rotulo, { ancho: 340, alto: 50 });
  assert.equal(r.abajo, false);
  assert.equal(r.y, 6);
  assert.equal(sitioRotulo(null, rotulo, ventana), null);
  assert.equal(sitioRotulo({ left: 1, top: 1, width: 1, height: 1 }, { ancho: NaN, alto: 1 }, ventana), null);
});

test("la lista va debajo del botón, alineada y al menos tan ancha como él", () => {
  const r = sitioLista({ left: 40, top: 100, width: 70, height: 26 }, { ancho: 120, alto: 200 }, ventana);
  assert.deepEqual(r, { x: 40, y: 130, ancho: 120, alto: 200, arriba: false });
  assert.equal(sitioLista({ left: 40, top: 100, width: 150, height: 26 }, { ancho: 120, alto: 200 }, ventana).ancho, 150);
});

test("sin sitio abajo y con más arriba, encima; y si no cabe entera, más baja", () => {
  const r = sitioLista({ left: 40, top: 540, width: 70, height: 26 }, { ancho: 120, alto: 300 }, ventana);
  assert.equal(r.arriba, true);
  assert.equal(r.alto, 300);
  assert.equal(r.y, 236);
  const corta = sitioLista({ left: 40, top: 300, width: 70, height: 26 }, { ancho: 120, alto: 500 }, ventana);
  assert.equal(corta.arriba, false);
  assert.equal(corta.alto, 264, "lo que queda hasta abajo");
});

test("pegada a la derecha no se sale", () => {
  const r = sitioLista({ left: 300, top: 100, width: 30, height: 20 }, { ancho: 120, alto: 100 }, ventana);
  assert.equal(r.x, 214);
  assert.equal(sitioLista(null, { ancho: 1, alto: 1 }, ventana), null);
});
