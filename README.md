# ConversorDivisas

[![Tests](https://github.com/SergioCayetano232/ConversorDivisas/actions/workflows/tests.yml/badge.svg)](https://github.com/SergioCayetano232/ConversorDivisas/actions/workflows/tests.yml)

Extensión de Chrome para convertir divisas sin salir de lo que estés haciendo.

La hice porque me cansé de abrir una pestaña y buscar "euro a dólar" cada vez
que necesitaba una conversión rápida. Ahora es un clic en la barra del navegador.

![El popup convirtiendo dólares a euros, una cuenta y el gráfico de un año](docs/demo.gif)

## Qué hace

- Convierte entre 55 divisas escribiendo en cualquiera de las dos cantidades.
  También vale una cuenta: `20+15`, `100-15%`
- En cualquier web: seleccionas un precio y sale convertido al lado, con el
  clic derecho o con `Alt+Shift+C`. Y si quieres, todos los de la página de una vez
- Desde la barra de direcciones: `cd 20 usd`
- La tasa: el gráfico de hasta un año, cuánto ha subido o bajado desde ayer y
  avisos cuando llega a donde tú digas
- Los gastos del viaje, cada uno con la tasa de su día, con presupuesto y
  repartidos entre varios
- En español y en inglés, en claro y en oscuro, en el popup o en el panel lateral

Son más de cien cosas. La lista entera, con sus ejemplos, está en
[docs/funciones.md](docs/funciones.md).

## Instalación

No está en la Chrome Web Store, así que se carga a mano:

1. Descarga el repo (clonándolo o como ZIP)
2. Abre `chrome://extensions`
3. Activa el **Modo de desarrollador**, arriba a la derecha
4. Pulsa **Cargar descomprimida** y elige la carpeta del proyecto

El icono aparecerá en la barra. Si no lo ves, está escondido detrás del icono de
la pieza de puzzle.

Lo que pasa después (la bienvenida, el tema, los atajos) está en
[docs/uso.md](docs/uso.md).

## Cómo está hecho

JavaScript a pelo con Manifest V3: sin frameworks, sin build y sin dependencias.
Las cuentas y los formatos van aparte, en los 12 módulos de `logica/`, sin tocar
la pantalla, y tienen más de 2.300 tests que van con lo que ya trae Node:

```
npm test
```

En cada push a `main` los corre también GitHub; la insignia de arriba dice si
pasan. Para lo demás, editas un archivo, le das a recargar en
`chrome://extensions` y ya está.

Qué hay en cada archivo está en [docs/estructura.md](docs/estructura.md),
y las divisas y de dónde salen las tasas, en [docs/divisas.md](docs/divisas.md).

## Licencia

MIT. Haz lo que quieras con ello.
