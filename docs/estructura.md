# Qué hay en cada archivo

El resumen está en el [README](../README.md).

```
manifest.json      configuración de la extensión (Manifest V3)
background.js      el menú del clic derecho, la barra de direcciones, los avisos
                   y la tasa para la tarjeta
logica.js          la puerta de los tests: junta los trozos de logica/

logica/            las cuentas y los formatos, sin tocar la pantalla, por temas
  divisas.js       las divisas, leer la cantidad, las tasas y el gráfico
  conversor.js     los pares recientes, las otras divisas, la chuleta, la comisión
  alli.js          lo de allí: la propina, el enchufe, el visado, los billetes
  leer.js          sacar un precio de un texto: una web, la barra o lo que dictas
  gastos.js        el historial de conversiones y los gastos, uno a uno
  viajes.js        los viajes, la gente, las cuentas entre todos y el cajero
  presupuesto.js   el presupuesto y lo que cuelga de él: la maleta, la hucha
  copiar.js        CSV, copiar y pegar, sonidos, animaciones y la insignia
  medidas.js       las medidas, de grados a tallas
  avisos.js        los resúmenes de la barra, las suscripciones, los avisos y los atajos
  datos.js         el CSV del banco, los grupos de otras apps, la copia y la sincronización
  web.js           el nivel de precios, las compras de fuera y el precio de la página
  mapa.js          el mundo en puntitos del pasaporte

popup/             el popup, que también es el panel lateral (popup.html?panel)
  popup.html       la estructura
  popup.css        los estilos
  popup.js         lo que reacciona a los clics

paginas/           las pestañas de la extensión, cada una con su .html, .css y .js
  bienvenida.*     la que sale al instalar: tu divisa, el idioma y los atajos
  copia.*          la copia de seguridad (las opciones); su CSS es la base de las demás
  imprimir.*       la chuleta en tamaño tarjeta, para imprimir
  nota.*           la nota de gastos para imprimir
  diario.*         el diario del viaje, día a día, para imprimir
  resumen.*        la tarjeta del viaje o del año, para verla y descargarla
  permiso.*        la que pide el micrófono para dictar
  tique.*          la que elige la foto del tique

web/               lo que se mete en las páginas que visitas
  tarjeta.js       la tarjeta del clic derecho, en un shadow DOM
  precios.js       las pastillas con todos los precios de la página
  alt.js           el globito de Alt sobre un precio, si diste el permiso

comun/             lo que cargan varias páginas
  textos.js        todos los textos, en español y en inglés
  tema.js          el tema a mano: va en el <head> de cada página
  luz.js           la luz que sigue al ratón por las tarjetas
  fotos.js         las fotos de los tiques, en IndexedDB

test/              tests de la lógica
icons/             16, 48 y 128 px
docs/              la lista entera de funciones, el GIF y estas notas
_locales/          el nombre y la descripción que enseña Chrome, en los dos idiomas
```

`manifest.json` y `_locales/` tienen que estar en la raíz, que Chrome los busca
ahí. `background.js` también se queda, que es el service worker.

Lo que se puede probar solo está en `logica/`, aparte del resto. Los tests van
con lo que ya trae Node, así que no hay `node_modules` que instalar. En cada
push a `main` y en cada pull request los corre también GitHub
(`.github/workflows/tests.yml`).

Para lo demás, editas un archivo, le das a recargar en `chrome://extensions` y
ya está.
