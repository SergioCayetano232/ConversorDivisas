# Qué hay en cada archivo

El resumen está en el [README](../README.md).

```
manifest.json    configuración de la extensión (Manifest V3)
popup.html       estructura del popup
popup.css        estilos
textos.js        todos los textos, en español y en inglés
tema.js          el tema a mano: va en el <head> de cada página
luz.js           la luz que sigue al ratón por las tarjetas de las páginas
logica/          las cuentas y los formatos, sin tocar la pantalla, por temas
logica.js        la puerta de los tests: junta los trozos de logica/
popup.js         lo que reacciona a los clics
copia.*          la página de la copia de seguridad (las opciones)
imprimir.*       la chuleta en tamaño tarjeta, para imprimir
bienvenida.*     la pestaña que sale al instalar: tu divisa, el idioma y los atajos
permiso.*        la pestaña que pide el micrófono para dictar
tique.*          la pestaña para elegir la foto del tique
fotos.js         las fotos de los tiques, en IndexedDB
background.js    el menú del clic derecho y la tasa para la tarjeta
tarjeta.js       la tarjeta que sale en la web, en un shadow DOM
precios.js       las pastillas con los precios de toda la página
test/            tests de la lógica
icons/           16, 48 y 128 px
docs/            la lista entera de funciones, el GIF y estas notas
_locales/        el nombre y la descripción que enseña Chrome, en los dos idiomas
```

Lo que se puede probar solo está en `logica/`, aparte del resto. Los tests van
con lo que ya trae Node, así que no hay `node_modules` que instalar. En cada
push a `main` y en cada pull request los corre también GitHub
(`.github/workflows/tests.yml`).

Para lo demás, editas un archivo, le das a recargar en `chrome://extensions` y
ya está.
