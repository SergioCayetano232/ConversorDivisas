# Las divisas

Cuáles hay, cómo añadir una y de dónde salen las tasas. El resumen está en el
[README](../README.md).

## Cuáles hay

Primero las 30 que publica el BCE. Las de siempre:

EUR, USD, GBP, JPY, CHF, CAD, AUD, CNY, MXN, BRL, SEK, NOK, DKK, PLN y TRY.

Y detrás el resto:

CZK, HKD, HUF, IDR, ILS, INR, ISK, KRW, MYR, NZD, PHP, RON, SGD, THB y ZAR.

Y luego las que no publica el BCE, con tasa de su banco central:

VND, ARS, MAD, PEN, COP, CLP, EGP, AED, TWD, UYU, CRC, DOP, TND, KES, LKR, NPR,
KHR, JOD, QAR, SAR, GEL, RSD, BOB, GTQ y PYG. La de Cuba no está a propósito: su
tasa oficial no se parece a la de la calle.

## Cómo añadir una

Si el BCE añade alguna, basta con meter una línea en el array `DIVISAS_BCE` de
`logica/divisas.js`, con el nombre en español y en inglés (hay un test que comprueba
que la lista es justo la del BCE, así que habrá que tocarlo también). Las demás van en
`DIVISAS_MERCADO`. Para que la tarjeta del clic derecho la reconozca por su
símbolo o su nombre, va en `PISTAS`, en el mismo archivo.

## De dónde salen las tasas

Las tasas vienen de [Frankfurter](https://frankfurter.dev), que es gratuita y no
pide API key. Las 30 del BCE van por su v1 y las otras 25 por la v2, que las saca
de otros bancos centrales; de esas no hay enchufes, emergencias, billetes ni
propina habitual, que prefiero no poner un teléfono que no sé si es bueno. Como
el BCE publica una vez al día laborable, el gráfico no tiene puntos en fines de
semana ni festivos, y las tasas guardadas valen hasta el día siguiente.
