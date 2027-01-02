# Todo lo que hace

La lista entera, con sus ejemplos. El resumen está en el [README](../README.md).

![Captura del popup](screenshot.png)

## El conversor

- Convierte entre 55 divisas: las 30 que publica el Banco Central Europeo y 25
  más de los sitios a los que se viaja (Vietnam, Marruecos, Perú, Argentina…)
- Escribes en cualquiera de las dos cantidades y calcula la otra. Si el
  redondeo a dos decimales se come algo (100 yenes son 0,57 EUR), pasando el
  ratón por la cifra la ves entera: 0,565012 EUR. Y por debajo de diez céntimos salen
  los decimales que hagan falta: 3 yenes son 0,0172 EUR, no 0,02
- Puedes escribir una cuenta en vez de un número: `20+15`, `3*12,50`,
  `(40+60)/4` o `100-15%`. Mientras escribes te enseña el total, y al darle a
  Enter se queda con él. `2k` son dos mil y `1,5m`, millón y medio. Con la palabra también: `20 mil`,
  `1,5 millones`, `3 thousand` ("10 miles" no, que son millas). Vale igual en la barra: `cd + 20 mil taxi`
- Precios por libra, onza o galón: escribes `3,99/lb` (o `0,25 oz`, `4,59/gal`,
  `1,99 fl oz`, o `6,50/gal uk` para el galón inglés) y debajo del resultado sale lo que vale el kilo o el litro, en
  tu divisa ("≈ 7,82 EUR/kg"). Para todo lo demás cuenta como 3,99
- Si pegas un precio con su divisa ("1.299,00 £", "$49.99"), pone la cantidad
  y cambia la divisa a la vez. Pegado abajo, cambia la de destino. Y si
  pegas sin estar en ningún campo, va a la cantidad, sea un precio o un número a secas
- Pegar una columna de precios, de una hoja de cálculo o de las líneas de un
  tique, y que se sumen: en la cantidad se queda la cuenta ("12,50 + 3,20 +
  8,00 = 23,70"), y si cada línea lleva su divisa ("£4.50"), cambia el par. Los
  descuentos con su menos restan. Si alguna línea tiene texto, se pega como siempre
- Cómo se dice el precio allí: con el altavoz que hay al lado de **Cantidad**,
  la voz del navegador dice la cantidad de allí en su idioma ("￥84,000" en
  japonés), para repetirla en un mercado o un taxi. Si no tienes ninguna voz de
  ese idioma, el botón no sale. Con el euro tampoco, que no tiene un idioma
- Convertir hablando, con el micrófono de al lado del altavoz: dices "¿cuánto
  son 30 dólares?", "20 libras en yenes" o "how much is 30 dollars in pounds"
  y pone el par y la cantidad. Sin decir adónde, a tu divisa; y si dices la
  tuya ("doce euros con cincuenta"), la pone abajo. Entiende lo mismo que el
  dictado de los gastos, y como ese, el reconocimiento es el de Chrome
- Enseñar el precio al vendedor, con el botón de las esquinas al lado del
  micrófono: todo el popup para la cifra, escrita como allí ("฿300",
  "￥84,000"), y pequeño debajo lo que es en la tuya. Donde se regatea
  (Marruecos, Tailandia, Vietnam, México…), con la frase para pedirlo por ese
  precio en su idioma ("฿300 ได้ไหม", "¿Me lo deja en $200?"); donde no la sé
  decir bien, en inglés. Se cierra tocando o con cualquier tecla
- Buscas la divisa escribiendo: pones "mex" y sale el peso mexicano. También por el país, aunque no salga en el nombre: "suiza" trae el franco y "marruecos" el dírham, con el país colgado al final de la fila. Vale en los desplegables pequeños y en la barra, con el país entero: `cd 20 eur a marruecos`
- Un botón para dar la vuelta al par sin tocar los dos desplegables
- Un botón para copiar el resultado. Con Shift (clic o `Shift+C`) copia la
  frase entera, "38,90 EUR = 42,79 USD", para mandársela a alguien. También
  se copia con doble clic en la cifra. Con Alt, con su símbolo: "42,79 $" o,
  en inglés, "$42.79". Si el símbolo lo comparten varias divisas, va el que no
  deja dudas (MX$, CA$, CN¥)
- La cantidad en letra, para una transferencia, un contrato o un cheque: con `Ctrl+K` "letra" (o "cheque", "transferencia") copia el resultado escrito, "mil trescientos treinta y cinco dólares con veintiocho centavos", con sus femeninos ("veintiuna libras") y en inglés si lo tienes en inglés. Las divisas sin nombre van con su código y los céntimos en fracción ("… noventa y nueve MAD con 99/100"). Sale escrito a mano debajo de **Copiar**
- Pulsando la tasa de arriba la ves al revés (`1 JPY = 0,005650 EUR`), que en
  la tienda muchas veces se piensa así. Se queda como la dejes. Debajo, cuánto ha
  subido o bajado desde el día anterior, en verde o en rojo. Si llevabas días
  sin abrirlo, al entrar te dice cuánto se ha movido desde entonces ("▲ 1,01 %
  desde el 1 oct, la última vez que miraste")
- Al cambiar de pestaña debajo del resultado, la píldora va como una gota: se estira hasta la nueva, adelgaza por el camino y se encoge al llegar (con "reducir movimiento", el salto de siempre)
- Lo que tienes copiado al abrir: con el botón del portapapeles del pie (o Ctrl+K "copiado"), si al abrir tienes copiado un precio con su divisa ("1.299,00 £"), debajo de la cantidad sale **Convertir 1.299,00 GBP, que tienes copiado**; un clic y lo pone. No cambia nada solo, un número a secas no cuenta, y cada cosa copiada sale una vez. El permiso para leer lo copiado se pide al encenderlo, nunca al instalar, y de lo copiado no se guarda nada
- Devolver la columna convertida: al pegar una columna de precios, debajo de la cantidad sale **Copiar las 4 en EUR**, que copia cada línea convertida, una por fila y con la coma de la hoja ("11,49", "1194,86"), para pegarla al lado en Excel o Sheets. Se va en cuanto tocas la cantidad o cambias la divisa de origen
- Pastillas con tus últimos pares, para cambiar de uno a otro con un clic. Con
  la chincheta que sale al pasar el ratón fijas uno, y ese ya no se va aunque
  cambies mucho de par. Hasta tres. El que tienes puesto, con la `F`
- En la pestaña de al lado, la misma cantidad en otras divisas a la vez (hasta
  cinco, las eliges tú). Pulsando una la pones como destino, y arrastrándola (o con Alt y las flechas) la cambias de sitio: se levanta y las demás le hacen hueco. Detrás de cada una
  va un minigráfico de su última semana, verde si ahora te dan más que hace
  siete días y rojo si menos, con una flechita al lado del código; pasando el
  ratón ves el porcentaje. Con el botón de **WhatsApp** las copias todas, con su
  bandera ("🇯🇵 9.030,06 JPY"), para mandar en cuánto sale algo en cada sitio
- Una chuleta de viaje en otra pestaña: 1, 5, 10, 20, 50 y 100 en las dos
  divisas, para mirar precios de un vistazo. Si la divisa es muy pequeña (yenes,
  rupias…) empieza en 100 o en 10.000, que si no la tabla no sirve. Pulsando una
  fila la pones como cantidad. Abajo, el truco para hacerlo de cabeza en la
  tienda ("Quítale un 10 %", "Quita 3 ceros, × 6"), el más fácil que no se
  aparte más de un 4 %; pasando el ratón, cuánto se aparta. Pulsando el truco
  lo practicas: en el sitio de la tabla te pregunta un precio de allí ("¿Cuánto
  son 1.200 JPY?"), escribes tu cuenta y te dice si lo has clavado (hasta un 5 %),
  si te has acercado (hasta un 15 %) o cuánto te has ido, con una racha 🔥 de
  aciertos seguidos y la mejor guardada. Con Enter, otra; con Esc, la tabla. Con el botón de **WhatsApp** la copias en
  columna, lista para pegar en el grupo del viaje, y con **Imprimir** te la
  llevas en papel: sale del tamaño de una tarjeta de crédito, por un lado los
  precios de allí y por el otro lo que te dan por lo tuyo, para recortarla,
  doblarla y meterla en la cartera. Cada cara lleva detrás un guilloché como el de los billetes, una roseta de curvas cruzadas y una cenefa de ondas arriba, distinto para cada divisa; en pantalla se dibuja solo y en papel sale en gris claro, sin tener que marcar los gráficos de fondo
- La chuleta como fondo del móvil: con el móvil de al lado de **Imprimir** (o Ctrl+K "fondo") sale en una imagen para la pantalla de bloqueo, con la tabla en grande, el truco de cabeza y lo que te dan por 20, 50 y 100 de los tuyos. Arriba deja sitio para la hora. Se descarga o se copia para mandártela al móvil, y allí se mira sin desbloquear ni tener conexión
- Lo que sueles pagar allí: debajo de la chuleta, lo que más has comprado en esa divisa en tus viajes, con lo normal que pagaste ("🍽️ Café 480 JPY", al pasar el ratón lo que es en la tuya). Lo que compraste al menos dos veces, sin el hotel. Pulsando uno, lo pone de cantidad
- La tasa de un día concreto: eliges la fecha (o "hace 1 mes, 6 meses, 1 año")
  y te dice cuánto era tu cantidad entonces y cuánto ha cambiado hasta hoy. Si
  ese día fue fin de semana o festivo, te avisa y usa la del último día con tasa
- Si te cambian bien: en la pestaña de la lupa pones la tasa que te ofrecen en
  la casa de cambio o el cajero y te dice cuánto pierdes con tu cantidad, qué
  margen se quedan y si es "Bien", "Normal", "Caro" o "Te timan". Da igual
  que la escribas al derecho o al revés (`1 EUR = 1,10 USD` o `1 USD = 0,91
  EUR`), la entiende igual. Si tienes puesta la comisión de tu tarjeta, te dice
  qué te sale mejor. Y si cobran algo fijo por operación, al lado de la tasa lo pones ("+ 3") y cuenta en lo que pierdes y en el veredicto, con desde cuánto compensa ("Compensa desde 183 EUR; si no, tu tarjeta")
- Varias casas de cambio: en esa misma pestaña, con **📌 Guardar** apuntas la oferta de cada ventanilla ("Aeropuerto", "Centro") y salen ordenadas de la que menos te quita a la que más, con tu cantidad y tu tarjeta compitiendo. Hasta cuatro por par, y a la semana se borran solas
- Tu propia tasa, para el dólar blue o lo que te dio la casa de cambio: en la pestaña de la lupa, con **✋ Convertir con esta**, las conversiones y los gastos de ese par van con ella y no con la oficial (también al revés, desde la barra y en las webs). Arriba sale "✋ Tu tasa · +20 % vs. la oficial", y pulsándola vuelves a la oficial. El gráfico sigue con la oficial
- La hora que es allí, al lado de la divisa de origen, con un relojito que la
  marca de verdad: si es de noche sale la luna con la fase que toca
  hoy (en el hemisferio sur, del revés), que estará todo cerrado. Pasando el
  ratón, la ciudad y cuántas horas te lleva. El fondo va con esa
  hora: rosado al amanecer, naranja y morado al atardecer y azul con estrellas
  de noche, y se funde al cambiar de divisa. De noche y en oscuro, de vez en
  cuando cruza una estrella fugaz por detrás de las tarjetas
- Si allí es caro o barato: encima de la divisa de destino sale "🛒 allí −11 %"
  (en verde) o "allí +67 %" (en rojo), lo que cuesta la vida allí comparado
  con tu casa. Pasando el ratón, la frase entera y a cuánto te sale de verdad
  ("Pagar esto allí es como pagar 28,58 EUR en casa"). Sale de la paridad de
  poder adquisitivo del FMI de 2026 y la tasa del día, así que si su moneda se
  hunde, allí se abarata. Con el euro, compara con el país de tu navegador
  (España con `es-ES`) o con la media de la zona euro. Por debajo de un 10 % de
  diferencia no sale, y tampoco si ninguna de las dos divisas es la tuya
- Dónde rinde más tu dinero, en la pestaña del globo (o `Alt+8`): los seis
  sitios donde lo de cada día te sale más barato que en casa ("🇪🇬 Egipto
  −77 %"), con una barra verde de lo que te ahorras. Pulsando uno lo pones como
  destino. Sale de la misma paridad del FMI y la tasa de hoy, no de cuánto ha
  caído su moneda: si cae porque allí suben los precios, no es más barato
- La primera vez elige el par según el idioma del navegador: con `es-MX` empieza
  en MXN → USD, con `en-GB` en GBP → EUR. Si no lo tiene claro, EUR → USD
- Recuerda la última pareja de divisas, la cantidad, el periodo del gráfico,
  la pestaña y las divisas que tienes puestas
- Guarda las tasas del día, así que al abrirlo ya está el número puesto. Si
  la que tiene es de hace días (llevas tiempo sin conexión y el BCE ha
  publicado otras), al lado de la tasa sale "del lunes" en ámbar, y pulsándolo
  lo vuelve a intentar. Sabe que el BCE no publica los fines de semana ni en
  los festivos de TARGET, Semana Santa incluida. Abajo pone de cuándo es
  ("BCE hoy 16:00", a tu hora) y, pasando el ratón, cuándo sale la siguiente
- La tasa de tu par en el propio icono de la barra, en verde si ha subido desde
  el día anterior, en rojo si ha bajado. Se actualiza cada hora; si no la
  quieres, clic derecho en el icono y la quitas. Pasando el ratón por el icono,
  lo que llevas gastado hoy en el viaje ("Hoy llevas 42,00 de 100,00 EUR en
  Japón"), que cambia en cuanto apuntas algo. Antes de salir, lo que falta ("✈ Japón en 12 días"). Y con presupuesto, durante el
  viaje, un aro alrededor del icono con lo de hoy contra lo que toca hoy: verde,
  dorado pasado el 80 % y rojo si te pasas. Al apuntar algo, corre hasta su sitio
- Cinta de cotizaciones: encima del pie pasan tu divisa de destino y las de la rejilla con la tasa de hoy y lo que se han movido desde ayer, como un teletipo. Al pasar el ratón se para y, pulsando una, la pone de destino

## El historial

- Las últimas cincuenta conversiones, en el reloj que hay al lado de **Copiar**. Pulsando
  una copias su resultado (con Shift, la frase entera; con Alt, con su símbolo,
  igual que en **Copiar**); con la flecha de al lado la vuelves a poner. Se
  apunta sola cuando dejas de escribir, al darle a Enter o al copiar
- Fijar conversiones en el historial: al pasar por una fila sale la ☆, y pulsándola esa conversión (el alquiler, el sueldo) se queda arriba con una cinta dorada y no se va aunque conviertas otras cincuenta. Hasta diez, y **Borrar** se las salta
- El historial por días: las conversiones van bajo "Hoy", "Ayer" o "3 dic", con cuántas hay ese día, y la cabecera se queda arriba en cristal al bajar. De ayer para atrás la fila dice la hora, que la fecha ya está encima. Las fijadas, aparte y arriba
- Lo que daría hoy: en el historial, las conversiones de otros días llevan una pastillita con lo que ha cambiado desde entonces ("▲2,0 %", en verde si hoy te dan más), y pasando el ratón, la cifra ("Con la tasa de hoy serían 267,67 USD")
- Un aviso desde el historial: al pasar por una conversión de otro día sale una campana al lado de la ☆, y pulsándola te avisa cuando el par vuelva a la tasa de aquel día ("🔔 Te aviso cuando 1 JPY suba a 0,006123 EUR"). Cuenta en los cuatro avisos
- Sumar conversiones del historial: con el **Σ** de arriba tocas las que quieras y abajo sale el total en tu divisa ("3 = 214,30 EUR"), con **Copiar**. Las que ya estaban en la tuya van con lo que dieron aquel día; las demás, a la tasa de hoy. Se sale con **Hecho** o Escape
- El historial de conversiones guarda las últimas 50 y, a partir de 6, lleva un buscador: por código, por el nombre de la divisa ("yen", "dólar") o por la cantidad ("1000" encuentra 1.000,00); Escape borra lo escrito

## La tasa, el gráfico y los avisos

- En la gráfica de la tasa, tus viajes con ese par salen como franjas del color de cada viaje y con su bandera; al pasar por encima, el globo dice de qué viaje es
- Tus avisos de tasa en la gráfica: cada uno del par (o del par al revés) es una raya dorada a trazos a su altura, con la tasa en la punta; si se sale del gráfico va al borde con una flecha ("↑ 1,5000"), y si está al caer la campana se mueve
- Contra hace un año: con el reloj de debajo de la gráfica (en 7 días, 1 mes, 3 meses o un año) sale a trazos grises cómo iba el par las mismas fechas del año pasado, y debajo "↺ Hace un año, 1,1666: hoy te dan un 7,4 % menos". Se queda como lo dejes
- Notas en la gráfica: pulsas un día, escribes debajo lo que pasó ("Compré los vuelos") y queda una banderita clavada en ese punto; al pasar por ella, se lee. Sale mires el par que mires y va en la copia de seguridad
- Media móvil en la gráfica de la tasa: una línea de puntos con la media de los últimos 5, 20, 50 o 200 días según el periodo; el botón **media N d** la enciende o la apaga, y su título dice cuánto va hoy la tasa por encima o por debajo
- La racha de la tasa: al lado de lo de ayer, si lleva tres días con tasa o más hacia el mismo lado sale "▲▲▲ 3 días", con una flecha por día que se encienden en cadena. Pasando el ratón, cuánto lleva desde que empezó ("+1,10 % desde el 4 dic"). Un día quieto la corta
- La tasa en contexto: si hoy está más alta o más baja que en mucho tiempo, al lado sale una pastilla dorada, "★ Máx. desde mar 2025" o "☆ Mín. en 5 años". Mira los últimos cinco años del par, aunque el gráfico esté en otro periodo; por debajo de tres meses no sale
- La notificación de un aviso de tasa trae la curva del último mes del par, con la raya del aviso (las dos si es de porcentaje) y un punto donde está ahora. Si no se puede dibujar, llega sin imagen, como antes. En Mac Chrome no enseña imágenes en las notificaciones
- Un gráfico de cómo ha ido la tasa, a 7 días, 1 mes, 3 meses, 1 año o 5 años (con una raya en cada cambio de año). Pasando
  el ratón ves la tasa de cada día, y marca el máximo y el mínimo del periodo.
  Al cambiar de periodo la curva se transforma en la nueva, y el punto de hoy, el máximo, el mínimo y la media van con ella a su sitio en vez de apagarse y volver a salir.
  Pulsando un día (o con Enter) te lleva a la pestaña del día con esa fecha.
  Arrastrando de un día a otro (o con Shift y las flechas) mides ese tramo: "6 nov → 24 nov (18 días):
  ▲ 1,84 %", y con tu cantidad, lo que es en dinero ("tus 1.000,00 USD, +16,50 EUR"), con la franja en
  verde si ha subido y en rojo si ha bajado.
  Con la cámara de al lado de **Comparar con…** copias el gráfico como imagen, con el par, el periodo, lo que ha subido, el máximo y el mínimo, para pegarlo en el chat; con Shift, se descarga.
  Y con la flecha de al lado, o desde Ctrl+K, lo bajas en CSV: la tasa de cada día, con la otra divisa y la de hace un año si las tienes puestas.
  Con **⇄ Comparar con…**, debajo, pones otra divisa encima, a rayas: con EUR → USD y la libra, las dos
  salen del mismo punto y se ve cuál ha subido más ("USD −3,21 % · GBP −0,23 %"). Se queda puesta
  Los días que sacaste del cajero (con lo que te costó apuntado) salen como
  monedas sobre la línea, con aro verde o rojo según lo que se quedó el banco;
  pasando por encima, lo que sacaste y el % sobre el BCE de ese día, y debajo,
  la media de todas ("el banco se quedó +4,2 % sobre el BCE")
- Si es buen momento para cambiar: arriba a la derecha sale "Buen momento",
  "Momento normal" o "Mal momento", según si la tasa de hoy es mejor que la de
  tres de cada cuatro días del periodo del gráfico, y cuánto se aparta de la
  media. En el gráfico, la media es la línea de puntos
- Buen momento para cambiar antes de salir: con el viaje a dos semanas o menos y sabiendo adónde vas, si un día te dan más que tres de cada cuatro de los últimos tres meses, te salta una notificación ("🇯🇵 Buen momento para cambiar a JPY · Faltan 6 días para Japón y 1 EUR da 165,90 JPY…"). Una vez por viaje; pulsándola se abre ese par con el gráfico de tres meses y el "Buen momento" latiendo
- Dónde suele estar la tasa, debajo del gráfico desde el periodo de un mes: una barra por cada tramo, más alta cuantos más días pasó ahí, y la de hoy encendida. Debajo, lo más habitual y si hoy te dan más o menos; al pasar por una barra, sus días
- El año en cuadritos, debajo del gráfico de un año: cada día en verde si la tasa subió o en rojo si bajó, más fuerte cuanto más se movió. Al pasar por uno ves cuánto ("12 mar · ▲ 1,02 %") y se marca en la línea; pulsándolo, la conversión de ese día
- Si esperas un mes, cuánto te juegas: debajo del gráfico (de 1 mes, 3 meses o
  un año) sale entre qué tasas estará 8 de cada 10 veces ("entre 0,8895 y
  0,9267, ±2,1 %") y lo que serían tus cantidades ("Tus 1.000,00 USD serían de
  889,51 a 926,75 EUR"). Sale de cuánto se ha movido en ese periodo, no dice si
  subirá o bajará. La barra va siempre de −10 % a +10 %, para comparar pares
- Qué día de la semana suele salir mejor, debajo del gráfico de 3 meses o de un
  año: "Los lunes suele darte un 0,09 % más que los jueves", con una barrita por
  día. Cada día se compara con la media de su semana, para que no gane el
  viernes solo porque la divisa vaya subiendo. Ya te digo que la diferencia es
  poca; con menos de dos meses de datos no lo enseña
- Qué mes del año suele salir mejor, debajo del gráfico de 5 años: "En marzo suele darte un 1 % más que en abril", con una barrita por mes del color de su estación. Cada mes se compara con los doce que lo rodean, para que no gane diciembre solo porque la divisa vaya subiendo. Y si la diferencia es de las que salen por casualidad, que con cinco años es lo normal, lo dice: "Ningún mes sale mejor de verdad"
- Avisos de tasa: pones a cuánto quieres que llegue ("avísame si el dólar pasa
  de 1,15") y te salta una notificación cuando pase, aunque tengas el popup
  cerrado. Hasta cuatro a la vez. También vale un porcentaje: con "2 %" te
  avisa si se mueve eso para cualquier lado, y con "+2 %" o "-1 %", solo
  hacia ese. Debajo te dice en qué tasa saltará. Con la bolsa 🛍 de al lado
  el aviso es por precio: pones arriba lo que cuesta (180 USD) y lo máximo que
  quieres pagar (152 EUR), y te avisa cuando el cambio lo deje ahí. Pulsando
  la pastilla vuelves a ver lo que cuesta hoy. Pulsando otra vez esa bolsa sale el 🏆: sin
  poner ninguna cifra, te avisa el día que tu par marque su mejor tasa de los
  últimos 3 meses
- Avisos que caducan: con el calendario de dentro del campo eliges hasta qué día vale (te propone la vuelta del viaje), y al día siguiente se quita solo. Los que caducan llevan un ⏳ en la esquina
- Los avisos que ya saltaron no desaparecen sin más: los últimos ocupan los huecos libres de la pestaña, en gris y con un ✓ ("✓ EUR→USD 1,0801"); pasando el ratón, qué día fue, pulsándolo vas a ese par y con la ✕ lo olvidas
- Sin avisos, al lado de la pista sale una campana que se dibuja sola, le cae el badajo y suena. Con el primer aviso se va

## En las webs

- Arrastrar un precio de una web al panel lateral: seleccionas "£1,299.00" y lo sueltas encima, y sale convertido, con la divisa cambiada. Varios precios a la vez se suman, como en la tarjeta. En el popup no, que al pulsar en la página Chrome lo cierra
- Seleccionas un precio en cualquier web, clic derecho, **Convertir**, y te sale
  el resultado en una tarjeta al lado del texto. Entiende "1.299,00 €",
  "$1,049.99", "R$ 10,50" o "20 euros". Si seleccionas varios, como el carrito
  de una tienda, los suma y te dice cuáles ("Suma de 3 precios: 12,50 + 39,99 +
  3,95"), siempre que vayan en la misma divisa. Mira también la web: en
  amazon.co.jp un "1.299" sin nada son yenes, en amazon.com.mx el "$" son pesos
  y en una tienda china el "¥", yuanes. Lo mismo con las pastillas de la página.
  Los .com no dicen nada, así que ahí el "$" sigue siendo el dólar. Sin ratón, con `Alt+Shift+C` (`⌥⇧C`
  en Mac), también dentro de un campo de texto. Con **+ Gasto** lo apuntas en el
  viaje abierto, con un concepto si quieres, para el hotel o el vuelo que pagas
  en la web: va con tarjeta y con tu comisión. Si el precio ya está en tu divisa,
  entra ese importe tal cual, sin comisión. Si el viaje abierto tiene presupuesto,
  antes de apuntarlo ya ves lo que se come de lo que te queda ("Se lleva el 19 %
  de lo que te queda · ≈ 1,1 días"), con una barrita a rayas, o en cuánto te pasas
- Si la tarjeta tapa algo, la coges por arriba y la dejas donde quieras, sin salirse de la ventana. Con doble clic ahí mismo vuelve al lado del precio, y la siguiente conversión sale otra vez en su sitio
- La tarjeta se da la vuelta: con la curvita de al lado de la ✕ gira como una carta y por detrás sale el último mes del par, la línea que se dibuja sola (verde si ha subido, roja si ha bajado), lo que se ha movido, la tasa de hoy con un punto que late, y el máximo y el mínimo. Pulsando otra vez vuelve a la conversión
- Y las medidas, igual: seleccionas "65 mph", "350 °F", "2 cups" o "talla 42"
  en una receta o en una tienda de allí, **Convertir**, y la tarjeta te da los
  km/h, los grados o los mililitros. Son las mismas que entiende `cd`. Con la
  divisa escrita ("$20") sigue siendo un precio. **Copiar** se lleva el
  resultado, y con Shift, la frase entera ("65 mph = 104,6 km/h")
- Escribirlo convertido: si lo que seleccionas está en algo donde se escribe (un
  correo, un chat, un formulario), la tarjeta trae **Escribir** en vez del
  concepto, ya con el foco. Con un Enter, "50 USD" se queda en "50 USD (≈ 45,71
  EUR)" en el propio texto, y con las medidas igual. Se deshace con `Cmd+Z`
- De una web a Compras: con la bolsa 🛍️ de la tarjeta, ese precio va a la lista de compras del viaje abierto, con el nombre del producto si la página lo dice (o el concepto que pongas). Pulsándola otra vez, se quita
- Comparar el mismo producto en dos tiendas: en la tarjeta, con la chincheta 📌
  de arriba guardas ese precio, y cuando conviertas el de otra web te dice cuál
  sale mejor, los dos en tu divisa y al cambio de hoy ("📌 Este sale 21,74 EUR
  más barato que en amazon.co.uk, un 12 %"). Solo guarda uno: el siguiente lo
  sustituye, y pulsándola otra vez sobre el mismo lo suelta. Al mes se olvida
- Y lo que ha cambiado desde la última vez: al convertir el precio del
  producto de una página que ya miraste otro día, la tarjeta te recuerda lo
  que era y separa lo que ha puesto la tienda de lo que ha puesto el cambio
  ("🕘 El 12 nov eran 212,00 EUR; hoy 192,85: −9,00 por el cambio y −10,15 por
  la tienda"). Solo con el precio del producto, el que la tienda deja escrito
  para los buscadores, que en un listado cada precio es de una cosa. Se acuerda
  de 200 páginas durante un mes, y en Amazon la página es la del producto
  aunque llegues por otro enlace. Con el permiso de la tecla `⌥` del pie, no
  hace falta convertirlo: al abrir la página sale sola una pastilla abajo a la
  derecha, si lo que te cuesta ha cambiado. Si está igual no dice nada, y las
  webs que no tiene en la memoria ni las mira
- Y que te avise cuando el cambio lo abarate: con la campana 🔔 de al lado
  pones lo máximo que quieres pagar (te propone un 5 % menos, en redondo) y se
  queda como un aviso de precio de los del popup: "180,00 GBP ya son 198,00
  EUR". Cuenta en los cuatro avisos, y si el precio ya está en tu divisa la
  campana no sale, que ahí no hay cambio que esperar
- Sin seleccionar ni hacer clic: con `Alt` (`⌥` en Mac) pulsado y el ratón
  encima de un precio le cuelga una etiqueta de tienda, de cartón y con su
  ojal, con lo que vale en tu divisa ("≈ 45,71 EUR"). Cuelga de un hilo, se
  balancea hacia donde venía el ratón hasta pararse, y si no cabe debajo va
  encima. Al soltar se va. Entiende los mismos precios que las pastillas,
  también los partidos en trozos ("$" "49" ".99"). Necesita leer todas las
  webs, así que viene apagado: se enciende con la tecla `Alt` del pie del popup,
  que te pide el permiso, y pulsándola otra vez lo devuelves
- Y sin seleccionar nada: en la página de un producto, el atajo a secas coge
  el precio que la tienda deja escrito para los buscadores, con su divisa, y
  lo convierte ("El precio de esta página: Sony WH-1000XM5"). En un listado
  con varios precios no adivina, y ahí te pide que selecciones uno
- La trampa del "¿quiere pagar en euros?": si en la pantalla de pago seleccionas
  el precio de allí y lo que te cobrarían en tu divisa ("USD 249.99 · EUR
  240.50"), la tarjeta te dice cuánto pagas de más sobre el cambio real ("13,52
  EUR de más (+6 %). Mejor en USD"). Si tienes puesta la comisión de tu tarjeta,
  la tiene en cuenta: con un 3 %, aceptar un +1,8 % te vale
- Lo mismo con el datáfono de una tienda, que ahí no hay nada que seleccionar: `cd dcc 6000 jpy 38,90 eur` (o `cd datáfono`) dice cuánto pagas de más si aceptas que te cobre en la tuya ("🇯🇵 💳 6.000,00 JPY → 38,90 EUR · Cobrándote en EUR pagas 4,26 EUR de más (+12 %). Mejor en JPY")
- Lo que cuesta de verdad algo que te mandan de fuera de la UE: en la tarjeta,
  **📦 Si te lo envían** despliega el precio con el IVA de importación de tu
  país, que saca del idioma del navegador ("274,64 EUR con el IVA de importación
  (21 %: 47,66 EUR)"), y si pasa de 150 € avisa de que puede haber aranceles.
  Va plegado porque con el hotel o la cena del viaje no pinta nada. Solo con el
  euro como tu divisa
- El precio como allí en la tarjeta del clic derecho: al lado del precio de la web sale escrito como lo escriben allí ("🔊 ฿300", "￥84,000"), y pulsándolo te lo dice con la voz de allí, que es como lo vas a oír en la tienda. Solo con precios de fuera; el euro no tiene idioma propio
- Tus otras divisas en la tarjeta del clic derecho: **En tus otras divisas (4)** despliega las mismas que tienes en el popup y en la barra ("🇯🇵 3.239,00 JPY"), y pulsando una se copia la cifra
- La tarjeta del clic derecho lleva el billete de allí, el de la divisa del precio: un lavado de su color (el azul de los 1000 yenes, el morado de las 20 libras, el verde de los 10 000 wones) y, en una ventana ovalada, su marca de agua con el valor, que casi no se ve y aparece al pasar el ratón, como mirándolo a contraluz. De las que no tengo, un color fijo para cada una y solo el símbolo
- Lo que es en trabajo, en la misma tarjeta: con lo que ganas a la hora puesto en el popup, debajo de la tasa sale "⏳ ≈ 9,5 h de trabajo", y el reloj de arena se da la vuelta al salir. Si ni el precio ni el resultado van en la divisa de tu sueldo, lo pasa con la tasa del día
- Todos los precios de una web a la vez: clic derecho en la página, **Convertir
  los precios de la página**, y al lado de cada precio sale lo que vale en tu
  divisa. Solo cuenta los que llevan la divisa pegada (`49,99 €`, `$1,049.99`,
  `USD 35`), así que un "20 unidades" no se convierte. Volviendo a darle, o con
  **Quitar**, la página se queda como estaba. Lo que la web va cargando
  después (el scroll infinito de las tiendas, el "ver más") también sale
  convertido, mientras las tengas puestas. Los precios con los céntimos en
  pequeño (`$49⁹⁹`) se los salta, que los leería mal. Las que ves salen ya, una detrás de otra; las de más abajo esperan a que bajes y van saliendo según llegas a ellas
- El más barato de la página: con los precios convertidos, el aviso lleva **↓ El más barato: 12,40 EUR**, que te baja hasta él y lo enciende. Volviendo a pulsar va al siguiente, por si el primero era el envío

## Desde la barra de direcciones

- Lo que es un vuelo: `cd vuelo tokio` (o `cd flight tokyo`, `cd vuelo jpy`) da los km desde tu ciudad, lo que se tarda en directo y la huella de ida y vuelta: "✈️ Madrid → Tokio: 10.760 km · ≈ 14 h en directo · ≈ 2,2 t de CO₂ ida y vuelta". Con origen, `cd vuelo de lisboa a nueva york`. Tu ciudad sale de tu zona horaria y tu divisa, con las mismas ciudades que la huella de los viajes; si es corto, sugiere el tren
- El vuelo con retraso: `cd retraso 4h madrid nueva york` (o `cd delay 3:30 tokyo`, desde tu ciudad) dice lo que te toca por persona con la norma europea, 250, 400 o 600 €, y si depende de que la aerolínea sea europea. Sin ciudades, la tabla entera
- El tren con retraso: `cd retraso tren 90 min 45` (o `cd train delay 2h`) dice lo que te devuelven del billete con la norma europea, el 25 % desde una hora y el 50 % desde dos, y qué te deben mientras esperas
- El vuelo cancelado: `cd cancelado madrid tokio` (o `cd vuelo cancelado`, `cd cancelled flight`) dice hasta cuánto te toca por persona, que eliges entre la devolución y otro vuelo, lo que te deben mientras esperas y qué guardar. Con los días de aviso, `cd cancelado 20 días madrid tokio`: desde 14 ya no hay indemnización
- El overbooking: `cd overbooking madrid tokio` (o `cd sobreventa`, `cd denied boarding`) dice lo que te pagan en el momento si te dejan en tierra, qué pasa si te ofreces voluntario y qué pedir por escrito. Saliendo de Estados Unidos, con la norma y los topes de allí
- Si te da tiempo en la escala: `cd escala 1:30 londres` (o `cd layover 50 min miami`) dice si vas bien, justo o muy justo, con más margen en Estados Unidos por inmigración, y debajo lo de los pasaportes y qué pasa si lo pierdes con un solo billete o con dos sueltos. Los márgenes son orientativos
- Quién paga esta, a suertes: `cd sorteo ana luis marta` (o `cd quién paga`, `cd who pays`) saca a uno: "🎲 Paga Luis · a suertes entre Ana, Luis y Marta". Sin nombres, entre la gente del viaje. Para repetir, se borra y se vuelve a escribir `cd`
- La tarjeta perdida o robada: `cd tarjeta robada` (o `cd stolen card`) dice por orden qué hacer: bloquearla, los teléfonos de Visa y Mastercard si no puedes (en Estados Unidos, los gratuitos de allí), la denuncia y lo que pagarías como mucho
- Qué echarle al coche: `cd gasóleo` (o `cd gasolina jpy`, `cd diesel`) dice lo que pone en el surtidor de allí para la gasolina y el diésel, avisa de lo que despista (la nafta es gasolina en Argentina y diésel en Chequia) y qué hacer si te equivocas
- El patinete eléctrico: `cd patinete` (o `cd patinete jpy`, `cd scooter`) dice desde qué edad, si hace falta casco o carné, por dónde se puede ir y dónde está prohibido. Con el euro, país por país
- El dron: `cd dron` (o `cd dron jpy`, `cd drone`) dice si puedes llevarlo, si hay que registrarlo y desde qué peso, lo alto que puede volar y en qué países te lo quitan
- La fianza de botellas y latas: `cd envase` (o `cd pfand`, `cd envase 12 sek`, `cd bottle deposit`) dice cuánto te devuelven, también en tu divisa, y dónde se llevan
- Si te muerde un perro o un mono: `cd mordedura` (o `cd rabia thb`, `cd dog bite`) dice por orden qué hacer: lavarla 15 minutos, ir al médico ya, si allí hay riesgo de rabia por los perros y qué más cuenta como mordedura
- El termómetro de allí: `cd fiebre 101` (o `cd fiebre 38,5`, `cd fever 102`) lo pasa a tus grados, dice si es fiebre y cuándo ir al médico o a urgencias, con los cortes de los bebés
- El móvil perdido o robado: `cd móvil robado` (o `cd stolen phone`) dice por orden qué hacer: marcarlo como perdido, cortar la SIM, avisar al banco, la denuncia con el teléfono de la policía de allí y el timo que suele venir después
- Si compensa el abono: `cd abono 24 2,40` (el abono y el billete suelto) dice desde cuántos viajes sale a cuenta. Con `7 días` detrás, cuántos son al día, y con `14 viajes`, qué coger y lo que ahorras
- El año de allí: `cd año 2570` (Tailandia), `cd reiwa 9` (Japón, también Heisei y Showa) o `cd minguo 116` (Taiwán) lo pasan al nuestro, y `cd año 2027` al revés. Con el día también, `cd 15/03/2570`, que es como vienen allí las caducidades
- La maleta perdida, rota o que no llega: `cd maleta perdida` (o `cd lost luggage`) dice qué pedir antes de salir del aeropuerto, qué guardar, los plazos para reclamar (7 o 21 días) y hasta cuánto pagan
- Lo que sale de verdad el coche de alquiler: `cd alquiler 45 3 días 600 km gasolina 1,90` (lo de un día, los días, lo que vas a hacer y el litro) suma el coche y la gasolina y dice a cuánto sale el kilómetro. Vale con millas y galones y con otra divisa, `cd alquiler 60 usd 2 días 300 mi gasolina 3,50`
- Si pierdes el pasaporte o te lo roban: `cd embajada` (o `cd pasaporte perdido`, `cd lost passport`) dice por orden qué hacer: la denuncia, qué llevar al consulado para el salvoconducto, a quién ir si tu país no tiene uno allí y que el denunciado ya no vale
- Lo que pasa el control: `cd líquidos` (o `cd liquids`, `cd power bank`) dice lo de los 100 ml, lo que también cuenta como líquido, las medicinas, las baterías externas y lo que compras dentro. Con el tamaño del bote, `cd líquidos 150 ml` (o `3.4 oz`), si pasa o no
- Deletrear por teléfono: `cd deletrear Núñez` (o `cd spell Smith`) lo dice con el alfabeto internacional, "🔤 November · Uniform · November · Echo · Zulu (la ñ, como n)". Vale para el localizador del vuelo y para el correo, con "at" y "dot"
- Lo que no comes, dicho allí: `cd vegetariano` o `cd vegano` (con otra divisa, `cd vegano thb`) da la frase para el camarero en su idioma, "🇯🇵 肉と魚が食べられません（魚のだしも）", y con Intro sale en grande para enseñársela. Dice los alimentos y no la palabra, que en muchos sitios incluye el pollo o el caldo
- El punto de la carne, dicho allí: `cd carne poco hecha` (o `al punto`, `muy hecha`, `cd steak rare jpy`) da la frase en su idioma, "🇯🇵 お肉はレアでお願いします", y con Intro sale en grande para enseñársela al camarero
- Sin picante, dicho allí: `cd picante` (o `cd sin picante thb`, `cd not spicy`) da la frase en su idioma, "🇹🇭 ขอแบบไม่เผ็ด", y con Intro sale en grande para enseñársela al camarero
- Los días entre dos fechas: `cd días 3 ene 20 ene` (o `cd días del 3 al 20 de enero`, `cd nights jan 3 jan 20`) dice las noches de hotel, los días contando los dos, que es lo que miran los visados, y las semanas. Con una sola, `cd días 14 mar`, los que faltan. Sin año coge el más cercano
- El mal de altura: `cd altitud 3400` (o `cd altitude 11000 ft`, `cd altitud cusco`) dice cuánto se nota, el oxígeno que hay y a cuánto hierve el agua ("⛰️ Cusco, 3.400 m (11.150 ft)…"), y debajo cómo subir, qué beber y cuándo hay que bajar ya. Se sabe la altura de diecisiete sitios
- Lo que quema el sol: `cd uv 8` (o `cd índice uv 8`, `cd uv index 8`) dice si es bajo, alto o extremo y qué hacer, con los niveles de la OMS: "🔴 UV 8, muy alto: a mediodía mejor no estar fuera…". Debajo, lo de la crema. No da minutos, que dependen de la piel
- Las pistas de esquí: `cd pista negra` (o `cd esquí USD`, `cd black run`) dice los colores de allí de fácil a difícil, quién esquiva a quién y desde cuándo hay que temer los aludes
- Viajar con el perro o el gato: `cd mascota` (o `cd perro mad`, `cd dog`) dice qué piden para entrar y si para volver a la UE hace falta el análisis de la rabia, que se hace antes de salir
- El alcohol al volante: `cd alcoholemia` (o `cd alcoholemia GBP`, `cd drink driving`) dice el límite de allí, el de los que acaban de sacarse el carné y por qué no vale echar cuentas
- La sillita del coche: `cd sillita` (o `cd sillita GBP`, `cd car seat`) dice hasta qué edad o altura la llevan los niños y si los taxis se libran
- El mareo: `cd mareo` (o `cd mareo barco`, `cd mareo avión`, `cd seasick`) dice dónde sentarse, adónde mirar, cuándo tomar la pastilla y qué no comer antes
- La tripa de viaje: `cd diarrea` (o `cd gastroenteritis`, `cd diarrhea`) dice qué beber y qué comer, cuándo no hay que cortarla con pastillas, cuándo ir al médico o a urgencias y cuánto esperar para la piscina
- El aire de allí: `cd aire 150` (o `cd aqi 150`, `cd air quality 150`) dice si conviene salir con esa contaminación, con los niveles de la EPA: "🔴 Aire 180, malo: menos rato y sin esfuerzos…". Debajo, qué mascarilla sirve, qué hacer dentro y por qué la escala de India no es la misma
- En la playa: `cd playa` (o `cd beach`) dice qué es cada bandera, cómo salir de una corriente y qué hacer si te pica una medusa. También va directo, `cd bandera morada`, `cd medusa` o `cd rip current`
- Los mosquitos: `cd mosquitos thb` (o `cd dengue`, `cd malaria`, `cd repellent`) dice si allí hay dengue y en qué zonas hay malaria, y debajo qué repelente llevar, a qué hora pican y cuándo ir al médico. Con lo que ponían los CDC y la OMS a final de 2026; donde no está contrastado, lo dice. Es orientativo, no sustituye a la consulta
- Un terremoto: `cd terremoto 6,2` (o `cd earthquake 7`) dice lo que suele hacer uno de esa magnitud, y debajo, o con `cd terremoto` a secas, qué hacer dentro, en la calle y en la costa
- La lavadora de allí: `cd lavadora` (o `cd laundry`) dice cuántos grados son *cold*, *warm* y *hot*, y qué quiere decir cada símbolo de la etiqueta. Con los grados, `cd lavadora 40`, qué programa es: "🧺 40 °C (104 °F) = warm, templado…"
- La ropa de bebé: `cd bebé 12 meses` (o `cd bebé 80 cm`, `cd baby 2 years`) dice la talla de aquí, que son los centímetros, la americana y la inglesa: "👶 12 meses = 🇪🇺 80 · 🇺🇸 12M · 🇬🇧 9-12 m". Hasta los cuatro años
- Lo fuerte que sopla: `cd viento 40 km/h` (o `cd wind 25 mph`, `cd viento 20 nudos`) da la fuerza en la escala de Beaufort, que es como la dicen los avisos del mar, y qué se nota: "💨 40 km/h (25 mph, 22 kn) = fuerza 6, fresco · cuesta llevar el paraguas". Al revés, `cd viento fuerza 6`, de cuánto a cuánto va
- La maleta facturada: `cd facturada ryanair` (o `cd maleta facturada iberia`, `cd checked bag ba`) dice los kilos y las medidas de la normal, que con la tarifa más barata se paga aparte, y con el peso detrás, `cd facturada ryanair 24kg` (o en libras, `50 lb`), si entra o cuánto te pasas: "⚠️ tus 24 kg se pasan 4 kg". De 32 kg para arriba avisa de que no la dejan ni pagando. Diez aerolíneas, con los datos de 2026, y siempre manda a su web
- El equipaje de mano: `cd cabina ryanair` (o `cd equipaje de mano vueling`, `cd carry-on ba`) dice lo que entra gratis bajo el asiento y la maleta de cabina con sus kilos, y si va incluida o hay que pagarla. Con tu maleta detrás, `cd cabina easyjet 50x35x20`, si cabe en una o en otra, girándola ("🧳 no cabe en la gratis (se pasa 5 cm), pero sí en la maleta"). Doce aerolíneas, con los datos de 2026, que cambian a menudo: siempre manda a su web
- El cambio de hora: `cd cambio de hora` (o `cd horario de verano`, `cd dst gbp`) dice cuándo adelantan o atrasan allí y en casa ("🇺🇸 🕐 Nueva York: adelantan 1 h el dom 14 mar, a las 2:00 · en casa adelantáis 1 h el dom 28 mar"), y si te pilla en el viaje, cómo cambia la diferencia ("−6 h a −5 h"). Eso también sale en la maleta, para revisar las alarmas. Se calcula, sin conexión
- Las vacunas: `cd vacunas` o `cd vacunas brl` dice lo que se suele recomendar para ir (fiebre amarilla, malaria, hepatitis A y tifoidea, la meningitis para La Meca) y que pidas cita en Vacunación Internacional 4–8 semanas antes. También sale en la maleta de antes de salir. Es orientativo, no sustituye a la consulta
- Una oferta de trabajo de fuera: `cd sueldo 60000 usd` (o `cd salario 4000 chf al mes`) dice lo que es en tu divisa, al mes y al año, y a cuánto equivale cobrando en casa con los precios de allí ("🇺🇸 💼 60.000 USD al año = 55.200 EUR (4.600 al mes) · con los precios de allí, es como cobrar 35.880 EUR en España · allí cunde un 35 % menos"). Si no dices si es al mes o al año, lo grande es al año. Sale de la misma paridad del FMI que el "allí −11 %", y sin conexión, solo eso
- Lo que es en trabajo: `cd horas 120 usd` (o `cd hours £45`), con lo que ganas a la hora puesto en el popup, lo pasa a la divisa de tu sueldo y te dice cuánto es ("120 USD = 112,20 EUR · ≈ 9,5 h de trabajo")
- Con la inflación: `cd 100 eur 2015` o `cd 50 gbp de 2008` dice lo que serían hoy ("100 EUR de 2015 ≈ 129 EUR de hoy · +29 % de inflación, hasta 2025"). Euro, dólar, libra, yen y franco suizo, desde el 2000. Sin divisa, la de casa
- Lo de antes del euro: `cd 1000 pesetas` (o `pts`, `marcos`, `escudos`, `dracmas`, `francos franceses`, `liras italianas`, `kunas`… o su código, `ESP`, `DEM`) al cambio fijo de cuando se cambió, y en la tuya si no es el euro ("🇪🇸 🪙 1.000 pesetas = 6,01 EUR · 166,386 por euro, fijo desde 1999"). Los "francos" y las "liras" a secas siguen siendo el suizo y la turca
- Si con `cd +` apuntas lo mismo que hace un momento (mismo importe y concepto, en menos de dos minutos), la sugerencia ya avisa ("⚠ Ya lo apuntaste hace 40 s") y el Enter no lo apunta: sale una notificación "¿Otra vez Taxi?" con **Apuntarlo igual**, por si de verdad eran dos
- Apuntar con `cd +` lo de otro día: `cd + 20 cena ayer`, `cd + 1500 jpy taxi el lunes` o `cd + 30 museo 12 dic`. Va a su día y con la tasa de ese día
- Deshacer desde la notificación: al apuntar con `cd +`, la notificación trae **↩ Deshacer** (en Mac, en "Opciones"), por si se coló un cero. Si ya lo quitaste desde el popup, te lo dice y no toca nada
- Desde la barra de direcciones, sin abrir nada: escribes `cd`, espacio, y
  luego `20 usd`, `50 eur a gbp` o `100-15% jpy`. El resultado sale en las
  sugerencias de Chrome, con tus otras divisas debajo, y con Enter se abre el
  popup con esa conversión puesta. Con varias divisas, `cd 20 usd + 15 gbp + 1000 jpy`, lo suma todo en la tuya (o en la que digas al final, `… a usd`), con lo que vale cada parte: lo que te ha sobrado de otros viajes. Con `cd 20 usd vs 18 eur`, cuál sale más barato y por cuánto ("🏆 Más barato, 20,00 USD: 0,14 EUR menos (0,8 %)"), sin contar la comisión del banco. Con la unidad detrás, `cd 3,50 usd/gal` o `cd 3,99 usd/lb`, te da el litro o el kilo: "3,50 USD/gal = 0,80 EUR/l". Con un `+` delante apuntas un gasto en el
  viaje abierto: `cd + 20 cena` o `cd + 1500 jpy taxi efectivo`. Usa tu
  comisión y cómo sueles pagar, salvo que pongas "efectivo" o "tarjeta". Con `cd tasa`, la de tu par y cuánto se ha movido desde el día anterior ("1 EUR = 1,1179 USD · ▼ 0,33 %"), con la del revés y de qué día es. Con una fecha detrás, `cd 100 usd 1 ene 2025` o `cd 100 usd hace 6 meses`, lo que valían ese día y lo que valen hoy ("100,00 USD el 1 ene 2025 = 96,26 EUR · Hoy, 92,36 EUR"), y con Enter se abre la pestaña del día con esa fecha. Con `cd enchufe`, el enchufe y el voltaje de allí y si el tuyo entra ("🇯🇵 Enchufe A/B · 100 V · Necesitas adaptador"), o de otro sitio con `cd enchufe gbp`. Están las 55 divisas, y si allí el voltaje es otro te dice qué puedes enchufar: solo lo que ponga 100-240 V, como los cargadores del móvil y del portátil. Con `cd emergencias` (o `cd sos`), a qué número llamar allí ("🇯🇵 🚨 110 policía · 119 ambulancia y bomberos"), en las 55 divisas. Con `cd agua`, si se puede beber la del grifo allí ("🇲🇽 🚱 Mejor embotellada, y ojo con el hielo"), o de otro sitio con `cd agua jpy`. Con `cd conducir` (o `cd coche`), por qué lado se va allí y si hace falta el permiso internacional ("🇯🇵 🚗 Por la izquierda · Lleva el permiso internacional"). Con `cd prefijo`, el prefijo para llamar allí ("🇯🇵 📞 +81"), y con el euro, los de los países de la zona a los que más se va. Con `cd gracias` (o `cd hola`), cómo se dice hola, gracias y la cuenta allí, escrito como suena ("🇯🇵 💬 👋 Konnichiwa · 🙏 Arigatō · 🧾 Okaikei onegaishimasu"). Con `cd iva`, el IVA de allí, y con un precio detrás, `cd iva 1100`, lo que es impuesto ("🇯🇵 🧾 IVA del 10 % · 1.100,00 JPY = 1.000,00 + 100,00 de IVA"). En Estados Unidos y Canadá avisa de que va aparte. Con `cd cajero` (o `cd pagar`), si allí te apañas con la tarjeta o hay que llevar efectivo, y lo que conviene saber de los cajeros ("🇹🇭 💳💵 Tarjeta en las ciudades; efectivo para mercados, taxis y puestos · Los cajeros cobran 220 THB cada vez que sacas"). Y con `cd llegar`, todo eso en una línea para mirarlo al aterrizar: el enchufe, el agua, a qué número llamar, por qué lado se conduce y el prefijo ("🇯🇵 🔌 A/B 100 V (adaptador) · 🚰 agua del grifo · 🚨 110/119 · 🚗 por la izquierda · 📞 +81"). Con `cd visado`, si con pasaporte español hace falta visado allí y cuántos días te dejan estar ("🇺🇸 🛂 Sin visado, hasta 90 días, pero pide antes el ESTA por internet"). Si vives fuera de Schengen, con `cd schengen` (o `cd 90/180`) cuántos de tus 90 días de cada 180 llevas, contando tus viajes y los archivados por la divisa de cada tramo, cuántos te quedan y, si estás dentro, hasta qué día puedes seguir ("🇪🇺 🛂 51 de 90 días en Schengen en los últimos 180 · te quedan 39 · si sigues dentro, hasta el 4 feb"). Va por la divisa, así que Irlanda y Chipre, con euro, también cuentan. Es de noviembre de 2026 y esto cambia, así que siempre manda a comprobarlo en exteriores.gob.es. Con `cd roaming` (o `cd esim`), si allí vale el roaming de la UE o te van a cobrar ("🇯🇵 📵 Fuera de la UE: el roaming sale caro, mejor una eSIM o una SIM de allí"). Con el euro avisa de Andorra, que no entra, y en Reino Unido y Suiza depende de tu compañía. Con `cd 12/10/2026` (o seleccionando la fecha en una web y «Convertir»), una fecha que se lee de dos maneras sale de las dos: "🇺🇸 jue 10 dic · 🇪🇺 lun 12 oct". Solo si las dos valen; "25/10/2026" no tiene duda. Con `cd sol` (o `cd amanecer`, `cd atardecer`), a qué hora sale y se pone el sol hoy allí, a su hora, y cuántas horas de luz hay ("🇯🇵 Tokio · 🌅 6:40 · 🌇 16:28 · 9 h 48 min de luz"), para no llegar al mirador de noche. Se calcula, sin conexión. Con `cd llamar a casa`, a qué horas de allí pillas despiertos a los de casa, y si ahora es buena hora ("🇯🇵 📞 Tokio · 17:00–22:00 (en casa, 9:00–14:00) · ahora no: en casa son las 4:15"). Con `cd aduana`, lo que puedes traer al volver a la UE sin pagar, con los 430 € en la divisa de allí ("🇯🇵 🛃 … 430 € (≈ 75.242 JPY) en compras si vuelves en avión, 300 € por tierra · 200 cigarrillos · 1 l de licor…"), y con lo que has comprado detrás, `cd aduana 80000`, si entra o cuánto te pasas ("⚠️ 80.000 JPY ≈ 457 EUR: te pasas 28 €"). Dentro de la UE no hay límite. Con `cd sanitaria` (o `cd seguro`), si allí vale la Tarjeta Sanitaria Europea o hace falta un seguro de viaje ("🇯🇵 🏥 La Tarjeta Sanitaria Europea no vale: lleva seguro de viaje"). Vale en la UE, Noruega, Islandia, Suiza y Reino Unido. Con `cd taxi`, las apps de taxi que funcionan allí, para tenerlas bajadas antes de aterrizar ("🇹🇭 🚕 Apps de taxi que funcionan: Grab, Bolt"). Con `cd regatear`, si allí se regatea, y con lo que te piden detrás, `cd regatear 400`, por cuánto empezar y dónde suele quedar ("🇲🇦 🤝 Se regatea casi todo… · Si piden 400 MAD, empieza por 160-200 y suele quedar en 240-280"). Con `cd festivos`, los de allí en los próximos 30 días, que es cuando te encuentras los bancos y las tiendas cerrados ("🇺🇸 📅 Festivos en los próximos 30 días: jue 26 nov Acción de Gracias"). Solo los nacionales; los que van con la luna (el Ramadán, el Año Nuevo chino, Diwali) están hasta 2028. Con `cd horario` (o `cd cenar`), a qué hora se come y se cena allí y hasta cuándo abren las tiendas, para no llegar a cenar a las diez a un sitio que cerró a las nueve ("🇬🇧 🕐 Comida 12-14 · Cena 18-21 · Tiendas hasta las 20, el domingo menos rato"). Con `cd propina`, la que se suele dejar allí, y con la cuenta detrás, `cd propina 60`, cuánto es y el total ("🇺🇸 18 % de propina · 60,00 + 10,80 = 70,80 USD"). Con `cd dividir 120 4` (o `cd dividir 120 usd entre 4`), lo que pone cada uno con la propina de allí ya dentro, y en la tuya ("🇺🇸 🧾 Entre 4, 35,40 USD ≈ 32,72 EUR cada uno · …"). Con `cd noche 840 usd 4 3` (o `cd alquiler 840 usd 4 noches 3 personas`, `cd airbnb …`), el piso o el hotel por persona y noche, que es como se comparan, y en tu divisa ("🇺🇸 🏠 840,00 USD · 4 noches entre 3: 70,00 USD ≈ 65,56 EUR por persona y noche · 210,00 la noche · 280,00 cada uno"). Con `cd 3x2 4,50` (o `cd 2ª al 50 % 12`, `cd 3 por 2`, `cd bogo 5`), a cuánto te sale cada una con la oferta y lo que es en tu divisa ("🏷️ 3x2 a 4,50: 3 por 9,00 USD, cada una a 3,00 (−33 %) · ≈ 2,76 EUR cada una"); `cd 3x2` a secas sigue siendo la cuenta. Con `cd rebajas 120 usd -30% -10%` (o `cd descuento`, `cd sale`), en qué se queda y el descuento de verdad, que encadenados no se suman ("🇺🇸 🏷️ 120,00 USD −30 % −10 % → 75,60 USD ≈ 70,69 EUR · Es un 37 % menos, no un 40 % · Te ahorras 44,40 USD"). Con `cd plazos 1200 usd 12` (o `cd cuotas`), la cuota, lo que es hoy en tu divisa y, como cada una se cobra con la tasa de su mes, entre qué dos cifras acabará el total 8 de cada 10 veces, sacado de cuánto se ha movido el par en el último año ("12 cuotas de 100,00 USD · hoy ≈ 93,50 EUR al mes, 1.122,02 EUR en total · Si el USD se mueve como suele, el total irá de 1.073,98 a 1.172,65 EUR 8 de cada 10 veces"). Con `cd tasa turística` (o `cd city tax`), lo que cobran los hoteles aparte por noche en las ciudades de tu divisa, y con la ciudad y las noches detrás, `cd tasa turística lisboa 10`, cuánto te sale ("🇵🇹 🏨 Lisboa: 4 EUR/noche · como mucho 7 noches · 10 noches: 28,00 EUR por persona"). Son las de diciembre de 2026 que he podido comprobar: París, Barcelona, Roma, Venecia, Lisboa, Oporto, Ámsterdam, Berlín, Viena, Kioto (y la de salir de Japón), Edimburgo, Bali, Nueva Zelanda y Nueva York. Con `cd paracetamol` o `cd ibuprofeno` (o `cd farmacia` para los dos), cómo pedirlos allí, con el nombre de la caja y la marca ("🇺🇸 💊 Paracetamol: Acetaminophen (Tylenol) · allí van de 325 o 500 mg, no de 650 ni de 1 g"). En Estados Unidos, Canadá, Reino Unido, Australia, Nueva Zelanda, Japón, Corea, México e India; en la zona euro se llaman igual. Con `cd alcohol` (o `cd beber`, `cd cerveza`), desde qué edad allí, si se puede beber en la calle y lo que pilla de nuevas: dónde lo venden, a qué horas o la ley seca ("🇸🇪 🍺 Desde los 18-20 años · En la calle, no · en el súper solo cerveza floja; el resto, en Systembolaget, desde los 20"). Con `cd temporada` (o `cd lluvias`, `cd monzón`), cuándo llueve allí, cuándo hay tifones o huracanes y cuándo va todo lleno, y si tu viaje cae en algo de eso ("🇯🇵 🌀 Lluvias jun-jul · Tifones ago-oct · … · Tu viaje cae en lluvias y tifones"). Solo los sitios donde se nota. Con `cd metro` (o `cd transporte`, `cd bus`), la tarjeta del transporte de allí y si en el torno vale la del banco sin contacto ("🇬🇧 🚇 Oyster · La del banco sin contacto vale en el torno · y te pone el mismo tope al día que la Oyster"). Con `cd números` (o `cd contar`), del 1 al 10, el 100 y el 1.000 allí, escritos como suenan, y cómo se escriben si es con otras cifras ("🇹🇭 🔢 1 nueng · 2 song · … · se escriben ๑ ๒ ๓…"), para entender el precio en el mercado. En Marruecos, lo del rial del zoco. Con `cd dedos`, cómo cuentan con la mano allí, para pedir dos cafés o regatear sin hablar ("🇨🇳 ✋ Con una mano llegan al 10: 6 🤙 pulgar y meñique · …"). Con `cd templo` (o `cd mezquita`, `cd descalzo`), dónde hay que descalzarse y qué tapar para entrar en templos, mezquitas e iglesias ("🇹🇭 🛕 En los templos, descalzo y con hombros y rodillas tapados; …"). Con `cd baño` (o `cd wc`, `cd toilet`), lo que pilla de nuevas en el váter de allí: si el papel va a la papelera, si son de pago o qué es la manguera de al lado ("🇯🇵 🚻 Washlet con botones: 止 es parar · …"). Con `cd gestos`, los que allí ofenden o se entienden al revés ("🇧🇷 🙅 👌 es un insulto: para decir que algo está bien, 👍"). Con `cd saludo` (o `cd besos`), cómo se saluda allí: la mano, cuántos besos o la reverencia ("🇨🇭 🤝 Tres besos entre conocidos; con desconocidos, la mano"). Con `cd mesa` (o `cd palillos`), cómo se come allí: si se sorbe, se comparte o se come con la mano ("🇯🇵 🥢 Sorber los fideos está bien visto · …"). Con `cd regalo`, qué no llevar si te invitan a una casa ("🇨🇳 🎁 Ni relojes de pared, ni paraguas, ni peras: suenan a muerte o a separarse · …"). Con `cd fumar` (o `cd vapear`), dónde no se puede fumar y dónde vapear te puede salir muy caro ("🇹🇭 🚭 Vapear está prohibido, también traerlo: multas grandes y hasta cárcel · …"). Con `cd multas` (o `cd fines`), lo que aquí no es nada y allí se paga ("🇸🇬 👮 Chicles, ni traerlos · En el metro no se come ni se bebe, tampoco agua: hasta 500 SGD"), de los trece sitios que tengo mirados. Con `cd timos` (o `cd estafas`, `cd scams`), el engaño que más se repite allí con los turistas ("🇿🇦 🎭 En el cajero, el que se acerca a ayudarte te cambia la tarjeta por otra: no aceptes ayuda de nadie"), de catorce sitios. Con `cd alergia cacahuete` (o `cd allergy peanuts`), la frase para el restaurante escrita en el idioma de allí ("🇯🇵 ピーナッツアレルギーがあります"), con siete alérgenos, y al pulsar Intro sale en grande para enseñarla; donde no sé ponerla, va en inglés y lo dice. Con `cd peaje` (o `cd viñeta`, `cd tolls`), lo que hay que pagar por la carretera allí antes de que llegue la multa al coche de alquiler ("🇨🇭 🛣️ Viñeta obligatoria en las autopistas, y solo la hay de un año…"), de diecisiete sitios y sin precios, que cambian cada año. Con `cd planta 3` (o `cd floor 3`), lo que es esa planta del ascensor de allí contada como aquí: en Estados Unidos, Japón o Chile la de la calle ya es la 1 ("🇺🇸 🛗 Su planta 3 es tu 2ª · muchos edificios se saltan el 13"), y con `cd planta b1`, el sótano. Avisa de las que se saltan, como el 4 en China. Con `cd billetes`, los de allí y lo que vale cada uno en tu divisa ("🇯🇵 Billetes: 1.000 ≈ 5,65 · 5.000 ≈ 28,25 · 10.000 ≈ 56,50 EUR"); sin conexión, solo cuáles son. Con `cd monedas`, las de allí y lo que vale la más grande, y si en efectivo se redondea el total porque no hay monedas pequeñas ("🇨🇭 Monedas: 0,05 · … · 5 CHF · la de 5 ≈ 5,42 EUR · en efectivo se redondea a 0,05"). Con `cd gasolina 350 km 1,90`, lo que te cuesta el trayecto con el coche de alquiler: los litros con lo que gasta uno normal, o con el consumo que pongas (`cd gas 220 mi 30 mpg 3,50`), y lo que es en tu divisa ("⛽ 350 km con 7 l/100 km: 24,5 l · 46,55 EUR"). Con millas, el precio va por galón. Con `cd 15:00 pst`, `cd 3pm est` o `cd 9:30 jpy`, esa hora en la tuya, para las llamadas y los vuelos ("15:00 PST = 🕐 00:00 tu hora (del día siguiente)"). También seleccionándola en una web, como la escriben allí: "3 p.m. ET", "noon (EST)", "9:00 AM Pacific Time", "15:00 UTC+2" o un rato, "3–4pm EST" ("🕐 21:00–22:00 tu hora"). Y con
  `cd hoy` ves cómo vas sin abrir nada: lo de hoy, el total del viaje y lo que
  te queda del presupuesto. Con `cd ayer`, lo de ayer y lo más caro
  ("Ayer: 64,20 EUR en 4 gastos · Lo más caro: Cena 27,60"), y con `cd anteayer`, lo del día de antes. Con `cd semana`, los últimos siete días, lo que sale al día y el día que más. Con `cd mes`, lo mismo con los últimos treinta. Y con `cd viaje`, el viaje entero: el total, los días, cuántos gastos, lo que sale al día y lo que te queda del presupuesto. Con `cd caro`, el gasto más caro del viaje, de qué día es y lo que pesa en el total ("👑 Ryokan · 120,00 EUR (19.200,00 JPY) · Ayer · el 60 % del viaje"). Con `cd buscar taxi` (o `cd buscar comida ayer`, `cd buscar efectivo hoy`), cuántos gastos son, lo que suman y lo que pesan en el viaje ("🔎 3 gastos: 40,00 EUR · el 40 % del viaje"), con cada concepto debajo, y con Enter se abren los gastos con la lupa puesta. Con `cd deudas`, quién le debe a quién en el viaje, lo tuyo delante ("💸 Ana te debe 32,75 EUR · Luis te debe 10,00 EUR"), y con Enter se abren las cuentas. Con `cd nota hotel` (o `cd nota wifi`), esa línea de las notas del viaje ("📝 Wifi: Sakura_Guest / sakura2026"), con las demás que encajen debajo; con Enter, la dirección se abre en el mapa y el enlace en su web. Con `cd maleta`, lo que te falta de la lista de antes de salir ("🧳 Te faltan 3 de 9 · sales en 5 días · Adaptador A/B…"), y con Enter se abre. Con `cd suscripciones`, lo que pagas al mes en la tuya y el próximo cobro ("🔁 24,10 EUR al mes en 3 suscripciones · Próximo cobro: Netflix, mañana (15,49 USD)"), y con Enter se abren. Y con `cd todos`, todos los viajes juntos: lo que llevas gastado en total, en cuántos días, y el más caro y el más barato al día ("2 viajes: 800,00 EUR en 5 días"). Con Enter se abren los gastos. Para el tiempo de
  allí, `cd 75f` o `cd 20c`: "75 °F = 23,9 °C". Con la humedad detrás, `cd 32c 80%`, a cuánto se nota ("32 °C con 80 % de humedad = como 44 °C"). Y con el viento, para el frío: `cd -5c 30 km/h` (o `cd 20f 15 mph`, `cd 0 °C con viento de 10 m/s`): "-5 °C con viento de 30 km/h = como -13 °C · 🧣 gorro, guantes y algo que corte el viento", y a partir de −28, en cuánto se congela la piel. Y para los que vienen en kelvin, `cd 300 kelvin`: "300 K = 26,9 °C". Y para las señales de la
  carretera, `cd 10mi` o `cd 5km`: "10 mi = 16,1 km", y para salir a correr, `cd 9 min/mi` o `cd 5:30/km`: "9:00 min/mi = 5:36 min/km". Y para la maleta,
  `cd 50lb` o `cd 23kg`: "50 lb = 22,7 kg". Y para el súper,
  `cd 8oz` o `cd 200g`: "8 oz = 226,8 g", y para el oro, `cd 1 ozt`: "1 ozt = 31,1 g". Y para los diamantes, `cd 1,5 ct`: "1,5 ct = 0,3 g". Y para la aspirina de las farmacias de allí, `cd 5 grains`: "5 grain = 324 mg". Y para el oro y la plata de los anuncios de allí, `cd 10 dwt`: "10 dwt = 15,6 g". Y para las alturas, `cd 6ft`, `cd 5'10"` o
  `cd 2 metros`: "5 ft 10 in = 1,78 m". Y para los límites de velocidad, `cd 65mph` (o `cd 65 mi/h`)
  o `cd 120 km/h`: "65 mph = 104,6 km/h". Y para la gasolina, `cd 10gal` o
  `cd 40 litros`: "10 gal = 37,9 l", y el inglés, `cd 10 gal uk`: "10 gal UK = 45,5 l". Con `us` detrás, `cd 10 gal us`, el americano de siempre. Y para pantallas, tallas o la maleta de
  cabina, `cd 55in`, `cd 32"` o `cd 40cm`: "55 in = 139,7 cm", y para los tornillos, `cd 10mm`: "10 mm = 0,39 in". Y para la maleta entera, `cd 22x14x9 in` o `cd 55x40x20 cm`, con los litros y lo que suma: "22×14×9 in = 55,9×35,6×22,9 cm · 45,4 l · suman 114 cm". Y para los pisos
  de alquiler, `cd 800sqft` o `cd 75m2`: "800 sq ft = 74,3 m²", y para los parques y las ciudades, `cd 5 sq mi` o `cd 10 km²`: "5 sq mi = 12,9 km²". Y para las alfombras, `cd 10 sq yd`: "10 sq yd = 8,4 m²". Y para las baldosas, `cd 12 sq in`: "12 sq in = 77,4 cm²". Y al revés, `cd 100 cm²`: "100 cm² = 15,5 sq in". Y para el
  coche de alquiler, `cd 30mpg` o `cd 6,5 l/100km`: "30 mpg = 7,8 l/100 km", y en Reino Unido, con su galón, `cd 40 mpg uk`: "40 mpg UK = 7,1 l/100 km", y en Japón o en Latinoamérica, `cd 15 km/l`: "15 km/l = 6,7 l/100 km". Y si es eléctrico, `cd 3,5 mi/kWh`: "3,5 mi/kWh = 17,8 kWh/100 km". Y si es un Tesla, que lo da en Wh/mi, `cd 250 wh/mi`: "250 Wh/mi = 15,5 kWh/100 km". Y para las ruedas, `cd 35psi` o `cd 2,4 bar`: "35 psi
  = 2,4 bar", y si el coche lo pone en kPa, `cd 250 kpa`: "250 kPa = 36 psi", y en kg/cm², como en Asia y en Latinoamérica, `cd 2,2 kg/cm2`: "2,2 kg/cm² = 31 psi", y en atmósferas, como en las ollas exprés, `cd 2 atm`: "2 atm = 29 psi", y en MPa, como en las bombonas, `cd 20 mpa`: "20 MPa = 2.901 psi". Y para las recetas, `cd 2 cups` o `cd 250ml`: "2 cups = 473 ml", y con lo que lleva, `cd 1 cup harina` o `cd 1/2 cup sugar`: "1 taza de harina = 125 g", o `cd 2 dl` para las de aquí: "2 dl = 0,85 cups", y `cd 2 tbsp` o `cd 1 tsp` para las cucharas: "2 tbsp = 29,6 ml", `cd 1 stick` para la mantequilla: "1 stick = 113 g", y `cd gas 4` para el horno: "Gas 4 = 180 °C (350 °F)". Y
  para el golf o las telas, `cd 100yd`: "100 yd = 91,4 m". Y
  para el peso en Reino Unido, `cd 11st` o `cd 11 st 4 lb`: "11 st 4 lb = 71,7 kg", y para las básculas de Estados Unidos, `cd 5 lb 4 oz`: "5 lb 4 oz = 2,38 kg", y los quintales, que según el país son de 100 kg o de 100 libras, `cd 2 qq`: "2 qq = 200 kg · 200 lb (90,7 kg)". Y las arrobas, que en Brasil son de 15 kg, `cd 2 @`: "2 @ = 23 kg · 🇧🇷 30 kg". Y el hundredweight del grano y el ganado, que en Estados Unidos son 100 libras y en Reino Unido 112, `cd 2 cwt`: "2 cwt = 🇺🇸 90,7 kg · 🇬🇧 101,6 kg". Y para las latas y las botellas, `cd 12 fl oz`: "12 fl oz = 354,9 ml", y la inglesa, `cd 10 fl oz uk`: "10 fl oz UK = 284,1 ml", y al revés, para el vino, `cd 75 cl`: "75 cl = 25,4 fl oz". Y para el pub, `cd 1 pint`: "1 pt = 568 ml". La americana, con `cd 1 pint us`: "1 pt US = 473 ml". Con `uk` detrás, `cd 1 pint uk`, la del pub igual. Y para los cócteles de los libros antiguos, `cd 1 gill`: "1 gill = 🇺🇸 118 ml · 🇬🇧 142 ml". Y para la leche de allí, `cd 2 qt`: "2 qt = 1,89 l", y el inglés, `cd 2 qt uk`: "2 qt UK = 2,27 l". Y para el barco o el viento, `cd 20 kn`: "20 kn = 37 km/h", y `cd 3 nmi` para la distancia: "3 nmi = 5,6 km", y `cd 10 fathoms` para la profundidad de las cartas y del buceo: "10 fathoms = 18,3 m". Y para los libros y los caminos de antes, `cd 3 leguas`, la castellana y la inglesa: "3 leguas = 🇪🇸 16,7 km · 🇬🇧 14,5 km". Y para la alzada de los caballos, `cd 15.2 hh`, que son 15 manos y 2 pulgadas: "15.2 hh = 157 cm". Y para las carreras de allí, `cd 6 furlongs`: "6 furlongs = 1.207 m". Y para el críquet, `cd 1 chain`: "1 chain = 20,1 m". Y para las fincas y los porteos de las canoas, `cd 10 rods`: "10 rods = 50,3 m". Y para los mercados de China, `cd 2 jin` (o `cd 2 斤`): "2 jin = 🇨🇳 1 kg · 🇭🇰 1,21 kg", que en Hong Kong sigue siendo el catty de antes. Y para los pisos de Japón, `cd 20 tsubo`: "20 tsubo = 66,1 m²", que en Corea se llaman pyeong y en Taiwán ping, `cd 32 pyeong`: "32 pyeong = 105,8 m²". Y para las habitaciones de esos mismos anuncios, que van en tatamis, `cd 6 jo` (o `cd 6 畳`): "6 jo = 9,7 m²". Y para los precios y los sueldos de India, `cd 5 lakh`: "5 lakh = 500.000", y `cd 2 crore` (o `cd 2 cr`): "2 crore = 20.000.000". Y para el oro de India y de Dubái, `cd 10 tola`: "10 tola = 116,6 g · 3,75 ozt", con las onzas troy, que es como viene el precio. Y para el té y el oro de Hong Kong, `cd 1 tael` (o `cd 1 兩`): "1 tael = 🇭🇰 37,8 g · 🇨🇳 50 g · oro 37,43 g", que el del oro pesa un poco menos. Y para los aviones de las noticias, `cd mach 2`: "Mach 2 = 🌊 2.450 km/h · ✈️ 2.125 km/h", a nivel del mar y a 11 km de altura, que allí arriba el sonido va más lento. Y para el grosor de las bolsas y el plástico de allí, `cd 2 thou`: "2 thou = 0,051 mm · 51 µm". Y para las toallas y el papel, `cd 200 gsm`: "200 g/m² = 5,9 oz/yd²", y al revés, para las telas americanas, `cd 6 oz/yd2`: "6 oz/yd² = 203 g/m²". Y para las sábanas de seda y las perlas japonesas, `cd 22 momme` (o `cd 22 匁`): "22 momme = 🧵 95,5 g/m² · ⚖️ 82,5 g", el gramaje de la seda y el peso de las perlas. Y para las kettlebells rusas, `cd 2 pood` (o `cd 2 пуд`): "2 pood = 32,8 kg · 🏋️ pesa de 32 kg", que las pesas van a 16 kg justos por pood. Y para las novelas rusas, `cd 5 verst` (o `cd 5 вёрст`): "5 versts = 5,3 km". Y por curiosidad, las estrellas, `cd 4,2 ly` (o `cd 4,2 años luz`): "4,2 años luz = 39,7 billones de km", y `cd 1 parsec`: "1 pc = 3,26 años luz · 30,9 billones de km". Y para los embalses de las noticias de allí, `cd 1000 acre-ft`: "1.000 acre-ft = 1.233.482 m³ · 1,23 hm³". Y para los terrenos de Bangladesh y Nepal, `cd 10 bigha`: "10 bigha = 🇧🇩 1,34 ha · 🇳🇵 6,77 ha", que en India cada estado tiene la suya. Y para las fincas de China, `cd 30 mu` o `cd 30 亩`: "30 mu = 2 ha". Y para el grano de los mercados de India y Pakistán, `cd 5 maund`: "5 maund = 🇮🇳 186,6 kg · 🇵🇰 200 kg". Y para el arroz y el té de Asia, `cd 2 picul`: "2 picul = 🇨🇳 100 kg · 🇭🇰 121 kg". Y para los zapatos de allí, `cd talla 42`: "Talla 42 = 🇺🇸 9 hombre · 10,5 mujer · 🇬🇧 8". Y los de los niños, que van por otra escala, `cd talla niño 25` (o `cd kids size 25`): "👟 Talla de niño 25 = 🇺🇸 8,5 niño · 🇬🇧 7,5", y desde la 33, con la Y de los mayores: "🇺🇸 2Y · 🇬🇧 1". Y para los anillos, `cd anillo 7`: "Anillo 🇺🇸 7 = 🇪🇸 14 · 🇬🇧 N½ · ⌀ 17,3 mm", y al revés, `cd anillo 14`. Y para las camisas, que allí van por el cuello en pulgadas, `cd camisa 40`: "Camisa 🇪🇺 40 = 🇺🇸🇬🇧 15¾ · M", o `cd camisa 16` o `cd camisa L`. Y para la ropa de mujer, que entre Europa, Reino Unido y Estados Unidos cambia mucho, `cd ropa 38`: "Ropa de mujer 🇪🇺 38 = 🇬🇧 10 · 🇺🇸 6 · M", o desde allí con `cd ropa us 6` o `cd ropa uk 10`. Los guantes, que van por el contorno de la mano en pulgadas, `cd guantes 8` o `cd guantes 20 cm`: "🧤 Guantes 8 = mano de 20,3 cm · S de hombre · XL de mujer", y con letra, `cd guantes M`, la talla de cada uno. Los sombreros y las gorras, que allí van a octavos de pulgada, `cd sombrero 57` o `cd gorra 7 1/8`: "🎩 Sombrero 🇪🇺 57 = 🇺🇸 7⅛ · 🇬🇧 7 · M · cabeza de 57 cm". Y para los pantalones y los vaqueros, que fuera van por la cintura en pulgadas, `cd pantalón 32` o `cd jeans 32/34`: "👖 Pantalón 🇺🇸🇬🇧 W32 L34 = 🇪🇺 42 · M · cintura 81 cm, pierna 86 cm", y al revés, `cd pantalón 48`. Del 36 al 44 puede ser de los dos sitios, y saca las dos. Y para las chaquetas de hombre, que fuera van por el pecho, `cd traje 50`: "Traje 🇪🇺 50 = 🇺🇸🇬🇧 40 · L". Y para los sujetadores, `cd sujetador 75B` (o `cd bra 34C`): "Sujetador 🇪🇺 75B = 🇬🇧🇺🇸 34B · 🇫🇷 90B", que a partir de la D cada uno sigue a su manera: "🇪🇺 80F = 🇬🇧 36E · 🇺🇸 36DDD · 🇫🇷 95F". La francesa, con `fr` delante, que choca con la europea. Y para la cama del hotel, `cd cama queen`: "🛏️ 🇺🇸 Queen 152×203 cm ≈ 🇬🇧 King 150×200 · 🇪🇺 150×200", o por el ancho de aquí, `cd colchón 135`. La king sin decir de dónde sale doble, que la americana mide 193 y la inglesa 150; con `us` o `uk`, la suya. Y para imprimir allí, `cd a4` o `cd letter`: "📄 A4 = 210×297 mm · 8,3×11,7 in · en EE. UU. y Canadá usan Letter (216×279 mm)", y `cd papel usd`, si allí imprimen en A4 o en Letter, que si no lo cambias la impresora del hotel se queda pidiendo papel. Y para el wifi del hotel, `cd 100 mbps`: "100 Mbps = 12,5 MB/s · 1 GB en 1 min 20 s". Y para la batería externa, `cd 20000 mah`: "20.000 mAh = 74 Wh · ✅ Puede ir en cabina, nunca facturada", que las aerolíneas cuentan en Wh. Y para el glucómetro, que en Estados Unidos va en mg/dL, `cd 120 mg/dl`: "120 mg/dL = 6,7 mmol/L (glucosa)", y al revés, `cd 6,7 mmol/l`. Y para la arrocera japonesa, `cd 2 go` (o `cd 2 合`): "2 go = 361 ml · 🍚 300 g de arroz". Y para la carpintería japonesa, `cd 6 shaku` o `cd 6 尺`: "6 shaku = 🇯🇵 1,82 m · 🇨🇳 2 m". Y para los caminos antiguos de Japón, `cd 3 ri` (o `cd 3 里`): "3 ri = 🇯🇵 11,78 km · 🇨🇳 1,5 km", que en China el mismo carácter es medio kilómetro. Y para los cartuchos de caza, `cd 3 dram`: "3 dram = 5,32 g", y para los frascos de perfume, `cd 1 fl dr`: "1 fl dr = 3,7 ml". Y para las escrituras de la finca del pueblo, `cd 10 fanegas`: "10 fanegas = 6,44 ha", con la fanega de Castilla, que cada comarca tenía la suya. Y para las varas de esas mismas escrituras, `cd 10 varas`: "10 varas = 🇪🇸 8,36 m · 🇦🇷 8,66 m", con la castellana y la argentina, que salió más larga. Y para las fincas de Centroamérica, que van por manzanas de 100 por 100 varas, `cd 2 manzanas` (o `cd 2 mz`): "2 manzanas = 1,4 ha · 13.975 m²". Y por curiosidad, el arca de Noé, `cd 300 codos`: "300 codos = 📜 137,2 m · 🇪🇬 157,1 m", con el codo de la Biblia y el real egipcio. Y si el parte da el viento en metros por segundo, `cd 10 m/s`: "10 m/s = 36 km/h", y en pies por segundo, `cd 100 ft/s`: "100 ft/s = 30,5 m/s". Y para la casa rural, `cd 2 acres` o `cd 2 ha`: "2 acres = 0,81 ha". Y para las fincas de Quebec y de Luisiana, `cd 10 arpents`: "10 arpents = 3,42 ha · 8,45 acres". Y para las etiquetas de la comida, `cd 250 kcal` o `cd 1000 kJ`: "1.000 kJ = 239 kcal". Y para el coche de alquiler, `cd 150 hp`, `cd 150 cv` o `cd 110 kW`: "150 hp = 112 kW · 152 CV", y los PS de los coches alemanes, `cd 150 ps`: "150 PS = 110 kW · 148 hp". Y para el aire acondicionado del hotel, `cd 12000 btu`: "12.000 BTU = 3,5 kW". Y para la factura del gas de allí, `cd 50 therm`: "50 therm = 1.465 kWh". Y para el parte del tiempo de allí, `cd 30 inhg`: "30 inHg = 1.016 hPa", o en mmHg, como lo dan en Rusia, `cd 760 mmhg`: "760 mmHg = 1.013 hPa". Y en torr, `cd 760 torr`: "760 Torr = 1.013 hPa". Y al revés, `cd 1013 hpa`: "1.013 hPa = 29,91 inHg". Y para la nevera o el maletero, `cd 10 cu ft`: "10 cu ft = 283 l". Y para la leña de la chimenea, `cd 1 cord`: "1 cord = 3,62 m³". Y para la tierra o el hormigón, `cd 2 cu yd`: "2 cu yd = 1,53 m³". Y al revés, `cd 2 m³`: "2 m³ = 2,62 cu yd". Y para los coches americanos, `cd 350 ci`: "350 ci = 5,7 l", y al revés, para las motos, `cd 1000 cc`: "1.000 cc = 61 ci". Y para el petróleo de las noticias, `cd 1 bbl`: "1 bbl = 159 l". Y para el trigo y el maíz, `cd 2 bu`: "2 bu = 70,5 l". Y para la fruta de los mercados, `cd 1 peck`: "1 peck = 8,8 l". Y para el par del coche de alquiler, `cd 300 lb-ft`: "300 lb-ft = 407 Nm", y al revés, `cd 400 Nm`: "400 Nm = 295 lb-ft" (con la N mayúscula, que "nm" son millas náuticas), y los kgf·m de los coches japoneses, `cd 40 kgm`: "40 kgf·m = 392 Nm". Y para los límites de peso de los puentes, `cd 2 ton`: "2 ton = 1,81 t", y al revés, `cd 2 t`: "2 t = 2,2 ton", y en Reino Unido, `cd 2 long ton`: "2 long ton = 2,03 t"

## Los gastos del viaje

- Los gastos del viaje, en la cartera que hay al lado del reloj: con una
  cantidad puesta, le das a **+ 38,90 EUR** (con un concepto si quieres, "Cena",
  "Taxi"…) y se apunta. El concepto se completa con los que ya has usado
  (escribes "ca" y sale "Café", con su categoría), y lo aceptas con Tab o →. Y con el campo vacío, debajo salen los cuatro que más repites ("🍽️ Café", "🚕 Metro"), para ponerlos con un clic. Si lo escribiste mal, pulsas el concepto y lo cambias, y ahí mismo el importe: si pusiste 4.500 en vez de 450, lo de tu divisa se rehace con la tasa y la comisión de aquel día, no con las de hoy. Con doble clic en la cifra copias el gasto, "Cena · 27,60 EUR (4.500,00 JPY)", para mandarlo suelto, y en el total, el del viaje ("Japón: 40,46 EUR en 3 días").
  Ahí mismo sale una tira con **Hoy**, **Ayer** y un calendario, para la cena
  que se te olvidó apuntar: el gasto se va a su día con lo que valía.
  O más rápido: mantienes pulsado el gasto, lo llevas a otro día (a su cabecera o encima de cualquiera de sus gastos) y lo sueltas ("Metro pasa al 24 dic", con **Deshacer**). Escape lo deja donde estaba.
  Con las flechas de al lado lo vuelves a apuntar hoy, para el metro o el café
  de cada día, con la tasa de hoy. Y si algo lo apuntaste ayer y anteayer y hoy
  aún no, arriba de la lista te pregunta "¿Hoy también?" con el metro o el
  desayuno ("🚕 Metro 300 JPY"), y pulsándolo se apunta. Con la ✕, hoy no
  vuelve a preguntar. Arriba sale el total en tu divisa y lo que llevas de media
  al día, y debajo los gastos por días con lo de cada día, cuántos son y una barrita que dice cuánto pesa al lado del día que más. La barrita va partida por categorías, cada trozo con su color (coral la comida, azul el transporte…). Al bajar por la lista, el día en el que estás se queda arriba, en cristal, hasta que llega el siguiente. Entre
  dos días con gastos, los que no apuntaste nada salen a rayas ("🧘 2 días sin
  gastos"), por si se te olvidó algo. Cada uno se guarda con la tasa y la comisión de
  ese momento, así que lo que gastaste el lunes no cambia aunque el euro suba
  el martes. Hasta 200, y para vaciarlo hay que darle dos veces. Si
  quitas uno o los vacías todos sin querer, tienes cinco segundos para
  deshacerlo. También se quita arrastrándolo a la izquierda: se va tiñendo de
  rojo y, pasado un tercio de la fila (o lanzándolo rápido), sale volando. A la derecha, en verde, se vuelve a apuntar hoy
- La papelera: lo que quitas de un viaje (uno, varios o con **Vaciar**) se queda 30 días debajo de la lista, en **Papelera · 3**. Dentro, cada uno con los días que le quedan, y con ↩ vuelve a su sitio por fecha, con su nota y su foto. Va en la copia de seguridad, pero no en el archivo que le pasas al grupo
- Varios gastos a la vez, con la casilla de al lado de ordenar: tocas los que quieras (con Shift, todo el tramo) y abajo te dice cuántos y cuánto suman, para cambiarles la categoría, llevarlos a otro viaje o quitarlos de golpe. Todo se puede deshacer, y con `Esc` dejas de elegir
- La nota del día: pasando por el nombre de un día sale "✎ ¿Qué tal el día?",
  y pulsándolo le pones una línea ("Playa en Kamakura") que se queda debajo, en
  cursiva, como en un diario. Va también en el resumen para WhatsApp, al lado
  de lo de ese día, y en la tarjeta del viaje junto al día que más gastaste
- ¿Mereció la pena? Al pulsar el concepto, con 👍 o 👎 lo dices de cada gasto
  (otra vez el mismo y se quita). Sale pequeño en la esquina de su icono, y en
  el resumen para WhatsApp va lo que más mereció la pena y lo que te sobró
  ("👎 Lo que no: 45,00 EUR en 2 cosas")
- Dictar el gasto, con el micrófono del concepto: dices "cena cuarenta y
  cinco", "doce con cincuenta de taxi" o "500 de metro en efectivo" y se
  apunta, con su concepto, su categoría y cómo pagaste (eso, solo para ese
  gasto). La cantidad puede ir delante o detrás, en número o en palabras, y
  si dices la divisa la cambia ("taxi 30 dólares"); si es la tuya ("12 euros
  con 50"), la pone abajo. Pasa por los mismos avisos que uno escrito. La
  primera vez abre una pestaña para dar permiso al micrófono, que desde el
  popup Chrome no lo pregunta. Ojo: el reconocimiento de voz es el de Chrome,
  que manda el audio a Google
- En esa pestaña, al dar el permiso, unas barras bailan con tu voz unos segundos para que veas que te oye (se ponen verdes en cuanto te oye, "Te oigo bien"). Luego suelta el micrófono sola, sin dejar el punto rojo en la pestaña
- El viaje en un calendario, con el botón de los cuatro cuadritos: cada día
  teñido de dorado según lo que gastaste, de lunes a domingo, con hoy
  recuadrado, lo que falta del viaje a rayas y un puntito rojo en los días que
  pasan de lo que tocaba al día con el presupuesto. Pulsando un día vas a él en
  la lista. Lo pagado aparte no cuenta, y como mucho enseña ocho semanas
- Modo discreto, con el ojo de arriba de los gastos: las cifras se difuminan
  para enseñar la pantalla sin que se vea lo que llevas. Pasando el ratón por
  una, se asoma. Se queda como lo dejes
- Lo del viaje, en pastillas debajo del total: a la vista la gente, el efectivo, los tramos y las notas, y con **+6** salen las comisiones, el cambio, el tax free y lo demás. Se queda como lo dejes
- Buscar en los gastos con la lupa: escribes "taxi" y salen solo esos, con lo
  que coincide marcado y cuántos son y cuánto suman al lado. Busca también por
  la categoría, así que "comida" encuentra la cena aunque no lo pusieras. Y con
  el botón de las tres barras, del más caro al más barato, con una barra de
  fondo en cada uno que dice lo que pesa al lado del que más
- Buscar por importe en la lupa: ">50", "<20", "más de 30", "18-30" (o "over 50"), solo o junto a palabras ("taxi >20"). Sale una pastilla con el filtro y la cifra que lo cumple marcada; con la divisa detrás (">5000 jpy") va contra lo pagado allí.
- Buscar por día en la lupa: "ayer", "12 dic", "del 8 al 12 dic", "esta semana", "finde" o "lunes" (todos los lunes), solo o con lo demás ("taxi ayer", "finde >20"). Vale igual en `Ctrl+K` y en `cd buscar`
- La lupa busca también en tus otros viajes, archivados incluidos: debajo de lo del viaje abierto sale **En otros viajes**, con cuántos son, lo que suman y su día. Pulsando uno vas a él, en su viaje y con la búsqueda puesta (en los archivados solo se lee)
- Etiquetas para lo que no es una categoría sino un plan: escribes "Cena
  #cumpleAna" o "Taxi #boda" (en el concepto o en la nota) y la etiqueta sale
  como una pastilla. Al abrir la lupa salen todas, con cuántos gastos llevan, y
  pulsando una ves solo esos y lo que suman. #Málaga y #malaga son la misma, y
  #cumple no trae los de #cumpleAna. Las tres que más suman van en el resumen
- Si un gasto es cinco veces lo normal de su categoría, te avisa antes de
  apuntarlo ("11 veces lo normal en comida"), que un cero de más se cuela
  fácil. Para apuntarlo igual, le das otra vez. Lo mismo si apuntas otra vez
  lo que acabas de apuntar hace menos de dos minutos ("Este ya lo apuntaste
  hace 20 s"), que un doble clic sin querer descuadra el viaje
- El día más barato del viaje lleva un brote 🌱 y su total en verde. Hoy no cuenta, que aún no ha acabado, ni lo pagado aparte; sale a partir de tres días
- El más caro de cada día lleva una corona 👑, y cuando otro le quita el
  puesto, cae y rebota
- Cada gasto dice si fue con tarjeta o en efectivo, con el botón que hay al
  lado de la categoría. En efectivo no se le suma la comisión del banco, y en
  la lista lleva un puntito verde. Se queda como lo dejes. Arriba, con un
  puntito rojo, lo que llevas pagado en comisiones en el viaje, y con uno verde
  lo que te has ahorrado pagando en efectivo, con la comisión que tengas puesta.
  Si pagaste una parte en efectivo y el resto con tarjeta, al pulsar el concepto
  el 💵💳 lo parte en dos, ya con lo que te queda en la cartera puesto: cada
  parte con lo suyo (la comisión solo en la de tarjeta), unidas en la lista como
  un tique roto por el troquel
- Cada gasto con su categoría (comida, transporte, alojamiento, ocio, compras
  u otros), que sale sola por el concepto ("taxi", "cena", "hotel") y se cambia
  con un clic. Arriba, en qué se te va el dinero en porcentajes; pulsando una
  ves solo esos gastos, y pasando el ratón, lo que llevas al día en ella

  ("Comida: 120,00 EUR, 30,00 al día"). Y hasta tres tuyas ("Buceo",
  "Regalos"), con el + del final al elegir la categoría: salen con su inicial,
  cuentan en los porcentajes, en los topes, en el resumen y en la búsqueda.
  Para quitar una, la ✕ de su esquina, dos veces: sus gastos pasan a Otros
- A qué hora gastas: al final de las categorías sale la franja que más se
  lleva ("🌙 53 %"), y pulsándola, las cinco (madrugada, mañana, mediodía,
  tarde y noche) en barras, con "La noche se lleva el 53 %, sobre todo en
  comida". Sale de la hora a la que apuntas cada gasto, sin preguntar nada.
  Lo pagado aparte, las devoluciones, las noches del hotel repartidas y lo
  traído del banco no cuentan, que no dicen la hora de verdad. A partir de
  ocho gastos
- Conceptos que son lo mismo escrito distinto ("Taxi" y "taxis", "7eleven" y "7-Eleven", una errata): encima de la lista pregunta **¿Es lo mismo?**, y con **Juntar** pasan todos a llamarse como el que más usas (se puede deshacer); con ✕ no vuelve a preguntar
- Deshacer también lo que cambias al pulsar el concepto (el importe, el nombre, el día, la nota o quién entra): abajo sale lo que cambió ("Cena: 4.500,00 → 450,00 JPY") con **Deshacer**, o `Cmd+Z`
- Rehacer: si deshaces sin querer, `Cmd+Shift+Z` (o `Ctrl+Shift+Z`, o `Shift+Z`) lo deja como estaba, con su **Deshacer** otra vez. Vale para gastos y viajes, mientras no cambies nada más
- Deshacer al borrar un viaje entero, también uno archivado: debajo de la lista sale "Borrado: Japón, con 12 gastos" con **Deshacer** (o `Z`) durante cinco segundos, y vuelve a su sitio, abierto si lo estaba
- Deshacer también al quitar una suscripción, un aviso, un tramo, una compra o algo pendiente: debajo de su lista sale "Quitado: Netflix" con **Deshacer** (o `Z`) durante cinco segundos, y vuelve a su sitio
- Copiar los gastos como tabla, con el botón de la cuadrícula al lado de **CSV**: se pegan directamente en Excel o en Google Sheets, cada cosa en su columna y con las mismas que el CSV. Copia lo que ves, así que buscando "taxi" van solo los taxis
- Lo que te cobró de verdad el banco, gasto a gasto: al pulsar el concepto, con el 🏦 pones lo que sale en la app del banco ("27,81") y te dice cuánto se aparta del BCE ("+3,0 %"). Ese pasa a ser el importe y su comisión, la real, así que las comisiones del viaje dejan de ser a ojo. La cifra lleva un sello dorado. Solo con tarjeta, y una errata (un cero de más) no la deja pasar
- Un tique con cosas de dos categorías: al pulsar el concepto, con ✂️ pones lo que va aparte ("800+400") y pulsas a qué categoría. Se queda en dos gastos unidos por el corte, con la misma tasa y comisión, y los topes y los porcentajes cuentan cada parte en la suya. Se puede deshacer
- Notas en los gastos: al pulsar el concepto, debajo de la tira de días hay
  un campo para lo que no cabe en él ("pedir factura", "pagó Ana"). Sale en
  pequeño debajo del gasto y la lupa también busca ahí. Al volver a apuntarlo
  hoy la nota no se copia, que era de aquel
- La foto del tique, para los gastos de empresa o para reclamar: al pulsar el
  concepto, con el 📎 de al lado de la nota (o pegándola con Ctrl+V mientras
  lo editas). Desde el popup se abre una pestaña para elegirla, que Chrome no
  deja coger archivos desde ahí; en el panel lateral, directamente. El gasto
  lleva un 🧾 y pulsándolo la ves en grande, la cambias o la quitas. Se guarda
  reducida (una de 4000 px queda en unos 30 KB) en este ordenador, y va en la
  copia de seguridad
- La página de la foto del tique es una caja registradora: arriba el gasto como la cabecera de un tique (qué, cuánto y cuándo), al arrastrar la foto se enciende el piloto, y la foto sale a tirones por la ranura de la caja y le cae un sello de **Guardado**. Con "reducir movimiento" sale ya puesta
- Lo pendiente de pagar: el hotel que se paga al salir o la cena ya
  reservada. Con **⏳ Pendiente**, debajo del total, lo apuntas con lo que
  vale hoy. No cuenta como gastado, pero sí sale de lo que te queda al día y
  de la previsión, y en la barra del presupuesto va a rayas detrás de lo
  gastado. El día que lo pagas, con **Pagar** pasa a gasto con la tasa y la
  comisión de ese momento. Si le pones el día en que toca pagarlo, salen los más
  urgentes arriba ("📅 Mañana"), y ese día a partir de las nueve te salta una
  notificación ("Hoy toca pagar Hotel Kioto"), o al abrir Chrome si ese día no lo
  abriste. Con su botón **Mañana** lo dejas para el día siguiente, y en la que sale después hay un **Deshacer**. El día se cambia pulsándolo. Si es en otra divisa, debajo de la
  lista sale lo que vale a la tasa de hoy frente a cuando lo apuntaste ("625,78
  EUR: 34,22 menos que al apuntarlo") y, si el gráfico tiene la franja de un
  mes, cuánto puede moverse hasta entonces ("±17,02 EUR")
- Lo que te tienen que devolver y aún no ha llegado: el tax free que pediste en el aeropuerto o una compra devuelta que tarda semanas. Pulsando la línea del tax free se abre **Por cobrar** con él ya puesto (también con Ctrl+K "por cobrar"), y le pones el día en que crees que llega. No resta hasta que lo cobras: con **Cobrado** entra como devolución, con la tasa de ese día y sin comisión. Si se pasa el día, la pastilla 💶 se pone roja
- Lo retenido en la tarjeta: la fianza del coche o del hotel. Con el 🔒 de debajo del total la apuntas y no cuenta en lo gastado ni en el presupuesto. Con **Liberada** se quita (con su Deshacer) y con **Cobrada** pasa a gasto con la tasa de hoy. Si a los diez días sigue ahí, sale en rojo y te llega una notificación para reclamarla
- Los gastos de empresa: al pulsar el concepto, con el 💼 de al lado de la nota
  dices que te lo paga el trabajo. Sale de tus cuentas (el total, el presupuesto,
  el resumen) y va a su propia lista, con **CSV** e **Imprimir** para sacar la
  nota de gastos. Si fue en efectivo, sí sigue saliendo de tu cartera. En esa
  lista cada uno lleva su 📎 para ponerle la foto del tique, y la nota sale con
  una columna **Tique** ("#1", "#2") y debajo las fotos con su número, fecha,
  concepto e importe, de dos en dos y sin partirse entre páginas
- Lo que ya te ha pagado la empresa: en la lista de empresa, cada gasto tiene un ✓ para marcarlo como pagado (otro clic lo desmarca), o **✓ Pagado** para todos. Abajo dice lo que aún te deben, y el 💼 enseña solo eso. En la nota de gastos, los pagados llevan "✓ pagado el 25 dic" y una línea con lo pendiente; con todo pagado, un sello de REEMBOLSADO con la fecha, que sale también impreso
- La dieta de la empresa: en la lista de empresa, **🍽️ ¿Te dan dieta al día?** pones lo que te pagan por comer (50 EUR) y cada día compara con eso la comida de empresa, con una columna por día y en rojo lo que asoma por encima ("35,00 no entran"). Lo de un día no tapa lo de otro, y el hotel y el taxi van aparte. Las comidas de esos días llevan un puntito rojo, y en la nota de gastos sale "pasa de la dieta", lo que no entra y lo que queda a reembolsar. Va con el viaje
- La nota de gastos, en pantalla, es de papel autocopiativo: por debajo asoman la copia rosa y la amarilla, un poco corridas y con los mismos dientes de arrancar, y una grapa las coge por la esquina. Salen justo después de que la nota se imprima en pantalla. En papel no salen, que ahí es una hoja normal
- Mover un gasto a otro viaje, si lo apuntaste con el que no era abierto: al
  pulsar el concepto, con las flechas ⇄ que hay al lado de **↩ Devuelto**,
  eliges a cuál. Se va con su tasa, su fecha y su nota, y con **Deshacer**
  vuelve a su sitio
- Las devoluciones: al pulsar el concepto, al lado de la nota, con **↩
  Devuelto** apuntas que te han devuelto ese gasto (la compra que llevas a la
  tienda, la fianza del piso). Sale en verde y en negativo, y resta del total,
  del día, de su categoría y del presupuesto. Va al cambio de aquel día pero sin
  la comisión, que el banco no la devuelve. Si fue en efectivo, vuelve a la cartera
- Pegar el correo de la reserva: copias el de Booking, Airbnb o el hotel y lo
  pegas en el popup (fuera de los campos o en un concepto). Saca el nombre, el
  total, las noches y la fecha de entrada. Si dice que se paga en el
  alojamiento, abre **⏳ Pendiente** relleno, con la fecha; si ya está pagada,
  deja el gasto listo con sus noches. No apunta nada solo: lo confirmas tú
- Lo pagado aparte: el vuelo, el hotel reservado meses antes o el seguro. Al
  pulsar el concepto, con el 📌 de la tira de días lo sacas del día a día: sale
  arriba, en "Pagado aparte", y cuenta en el total, en las categorías y en el
  presupuesto, pero no en la media al día, en lo de hoy, en la corona ni en
  hasta cuándo te llega el presupuesto. En el resumen va en su propia línea
- El hotel por noches: si apuntas algo de alojamiento sale una fila con las
  noches, y con 5 se apunta un gasto por noche desde ese día ("1/5 · Hotel"),
  para que el día que pagas no parezca el más caro del viaje. Lo mismo, por días, con
  lo que se paga una vez y dura: el coche de alquiler, el abono del metro, el
  forfait o la eSIM ("Alquiler de coche" de 7 días sale a "38,80 EUR/día")
- Las conversiones y los gastos se bajan en CSV con el botón **CSV** de cada
  panel, listos para abrir en Excel o en Google Sheets: en español van con
  punto y coma y "12,50", en inglés con coma y "12.50", y las tildes no se rompen.
  Los gastos llevan una columna con la comisión de cada uno. En la lista de
  viajes, **CSV** baja los de todos juntos, con el viaje en la primera columna
- Rosco de categorías delante de las pastillas del viaje: cada una con su color, se abre en abanico al abrir el panel o si cambia el reparto, y al filtrar se queda encendida solo la tuya
- Al apuntar un gasto su icono hace su escena: el taxi llega con rayas de velocidad, la comida humea, la cama suelta zetas, la entrada tira confeti, la bolsa cae y levanta polvo, y las demás hacen una onda. Solo el recién apuntado, no al editar; sin nada si pides menos movimiento
- La galería de tiques, con el botón del tique arriba de los gastos (sale con el número de fotos): todas las del viaje en miniatura, como fotos sueltas, con su concepto, su importe y su día, las de empresa con 💼. Pulsando una se abre en grande y al cerrarla vuelves a la galería. Si algún gasto de empresa no tiene la suya, te lo dice arriba
- El tique del día: en la cabecera de cada día de los gastos, al pasar, sale un papelito; pulsándolo, sus gastos salen por la ranura como el recibo de una caja, con lo de allí, el total, la nota y la carita de ese día. Se copia como imagen o se descarga. Con Ctrl+K "tique" sale el del último día
- Cómo fue el día: delante del nombre de cada día, al pasar, sale una carita; pulsándola va de 😄 a 😐, a 😩 y a nada. Con dos distintas, el resumen para WhatsApp dice lo que gastaste al día según cómo lo pasaste ("😄 60,00 EUR · 😩 12,00 EUR al día") y cada día lleva la suya. También salen en el diario
- El resumen antes de mandarlo: al pasar por el botón de copiar el resumen sale tal cual lo verá el otro en WhatsApp, en su burbuja verde, con las negritas puestas, la hora y los dos checks, que se ponen azules al copiarlo
- Semanas plegables en los viajes de más de una semana: la lista va por semanas del viaje ("Semana 3 · 2 dic – 8 dic"), con su total y siete barritas, una por día. Al abrir solo está desplegada la de ahora; pulsando una se abre en cascada. Buscando o filtrando no se pliega nada, y si vas a un día desde el calendario, su semana se abre sola
- Con el viaje sin gastos, en vez de la cartera sale una maleta que se dibuja sola (la etiqueta cae y se balancea, le pegan una pegatina) y debajo tres ejemplos: **Café**, **Metro** y **Museo**. Pulsar uno lo pone de concepto con su categoría

## Los viajes

- Varios viajes, cada uno con sus gastos y su presupuesto: pulsando el nombre
  del viaje, arriba del panel, cambias de uno a otro, ves cuánto llevas en
  cada uno y empiezas otro ("Japón", "Lisboa"). Si no le pones nombre, coge
  el país de la divisa de arriba, con su bandera ("🇯🇵 Japón"). Se les cambia el nombre con el
  lápiz, y para borrar uno hay que darle dos veces. Con el botón de las dos
  hojas, al lado del +, empiezas uno como el que tienes abierto, con su
  presupuesto y la gente pero sin gastos, para la escapada que repites: empieza
  hoy y dura lo mismo. Se ordenan arrastrándolos por el nombre (o con `Alt` y las flechas). Hasta ocho. Lo que tenías
  apuntado antes de esto pasa al primero, sin perder nada
- Archivar los viajes acabados, para que no cuenten en los ocho: al darle a
  la ✕ de uno, al lado de **Borrar** sale la caja para archivarlo. Abajo, en
  **Archivados**, siguen con sus gastos y su media al día para compararlos, y
  se puede abrir su tarjeta, sacarlos (vuelven a la lista y se abren) o
  borrarlos. Caben cuarenta, y van en el CSV de todos y en la copia de seguridad
- Aviso para archivar al volver: el día de vuelta, a partir de las seis de la tarde (o hasta dos días después), una notificación te propone archivar el viaje con lo que gastaste ("🧳 ¿Archivas Japón? Ya estás de vuelta: 2 gastos, 42,50 EUR"). Con su botón **Archivar** se archiva sin abrir nada, y en la siguiente hay un **Deshacer**. Con un solo viaje no sale, que ese no se puede archivar
- Comparar los viajes: en esa misma lista, debajo de cada uno, lo que gastaste
  de media al día y en qué se fue más ("110,00/día · 🏨 80 %"), con una barrita
  medida contra el que más gasta al día. El más caro y el más barato llevan su
  marca. Va por días y no por el total, que una semana en Japón siempre suma
  más que un finde en Lisboa. En los archivados, además, lo que te saldría hoy
  lo mismo que gastaste, con el cambio de hoy ("Hoy, un 12 % más barato (−114
  EUR)"). Solo cuenta la divisa, no lo que hayan subido los precios allí. Y
  debajo, lo que te habrías ahorrado comprando la divisa el mejor día del mes
  antes de salir ("Cambiando el 22 sept: 12 EUR menos (4 %)"), o "Cambiaste
  bien" si ese mes no estuvo mejor. Sin la comisión, que esa la pagas igual
- Pasar de un viaje a otro sin abrir la lista: deslizando el nombre del viaje a los lados, o con `←` y `→` si tiene el foco. Debajo asoma un punto por viaje, cada uno de su color, y en las puntas rebota
- Contra tu viaje anterior al mismo día: de viaje, debajo del total sale cómo vas comparado con lo que llevabas en el último viaje a esas alturas ("−25 % vs. Lisboa"), con dos barritas; pasando el ratón, las dos cifras. Sin lo pagado aparte y desde el segundo día
- Lo mismo en cada viaje: debajo de los archivados, **☕ Lo mismo en cada
  viaje** pone lado a lado lo que has comprado en más de uno (el café, el
  metro, la cerveza), con lo que te costó en cada sitio, del más barato al más
  caro, y cuántas veces más ("×3,7"). Va con lo normal de cada viaje y no con
  la media, que un "café" de cuatro no te suba el de Lisboa. Los cinco que
  salen en más viajes
- Dos viajes cara a cara: en la lista de viajes, **🆚 Dos viajes cara a cara** enfrenta dos, los que elijas, categoría por categoría y siempre al día, con las barras saliendo del centro. Abajo, el resumen: "En Lisboa gastaste un 45 % menos al día, sobre todo en 🏨 Alojamiento (−50,00)". Cuentan también los archivados, pero no lo pagado aparte
- Cada viaje con su color (dorado, azul, coral, turquesa, lila o rosa): el panel
  de los gastos se tiñe del suyo, así sabes de un vistazo en cuál apuntas. Se
  cambia pulsando el puntito de delante del nombre, y el nuevo coge uno libre
- ¿Más caro que quedarte en casa? Debajo de la media, con **🏠 ¿Y en casa?**
  pones lo que gastas al mes en casa sin el alquiler ni las facturas (que esos
  los pagas igual), y te dice cuánto más o menos te cuesta cada día del viaje
  ("🏠 +30,43/día vs. casa"). Va con la media, que ya no cuenta el vuelo ni lo
  pagado aparte. Por debajo de un 5 % es "Como en casa"
- Lo que hay que hacer antes de salir: con el día de salida puesto, al lado de
  la curva sale una maleta con lo que llevas hecho ("🧳 2/8"). Dentro, lo de
  allí sacado de los `cd`: el visado o el ESTA, la tarjeta sanitaria o el
  seguro, la cita de las vacunas, la eSIM, el adaptador si tu enchufe no entra, el voltaje, el permiso
  de conducir, el efectivo y los teléfonos de emergencia. Y si allí hay tres
  horas o más de diferencia, el jet lag: hacia dónde mover el sueño las tres
  noches de antes y cuántos días tardarás en hacerte ("Jet lag de +8 h…"). Solo lo que pide
  hacer algo, y lo vas marcando. El destino lo saca del primer tramo, de los
  gastos o, si aún no hay nada, de la divisa de arriba. Debajo metes lo tuyo
  ("cargador, gafas" son dos), que también cuenta, y si duplicas el viaje se
  viene sin marcar
- La caducidad del pasaporte, en la maleta: debajo del visado escribes cuándo caduca ("12/03/2029") y te dice si llega a lo que piden allí: seis meses desde que llegas en Tailandia, Vietnam o China, tres después de irte en Nueva Zelanda, y en el resto, todo el viaje. Si vale se marca sola con un sello verde; si no, sale en rojo con hasta cuándo tendría que valer, y también en `cd maleta`. Donde basta el DNI no sale. Es tuya y no del viaje, va en la copia y a tus otros ordenadores
- Los tramos se ven como una línea de metro: cada sitio es una parada, el tren está en la de hoy y lo que falta por recorrer va con la vía a trazos
- El enchufe de allí, dibujado en la maleta: tu clavija prueba a entrar en el suyo, cada uno con sus patas de verdad, y entra o rebota. Al marcar el adaptador, sale en medio y ya encaja
- La maleta en papel: debajo de la cuenta de la maleta, **🖨 Imprimir la lista** abre la misma lista en una hoja con una casilla por renglón para tacharla con boli (lo que ya marcaste sale con su palomita y en gris), cinco renglones en blanco en "Y además" para lo que se te ocurra y abajo "2 de 12 hechas · impresa el…". Se abre el diálogo de imprimir solo, y en papel sale en negro sobre blanco aunque tengas el modo oscuro
- Un tope al día para cada tramo, que en Kioto no se gasta lo mismo que en el pueblo: en **📍 Tramos**, pulsando el "/día" de uno pones lo que quieres gastar allí. Sale "65,00 de 60/día" con una raya debajo, verde, dorada pasado el 80 % y roja si te pasas, y arriba el del tramo de ahora con el mismo color
- Lista de compras: con **🛍️ Compras**, debajo del total, apuntas lo que quieres comprar allí con su precio. Cada una dice lo que te cuesta a la tasa de hoy y si llega al tax free ("🧾 Tax free: hasta 6,27 EUR", o "800 JPY más y hay tax free"); con **Comprado** pasa a gasto de compras
- Los regalos, debajo de las compras: a quién le llevas algo y, si quieres, hasta cuánto ("Mamá, 30"). Arriba, "faltan Luis y Abuela · quedan 32,68 EUR". Cuando lo compras pones lo que costó en la divisa de allí, y pasa a gasto de compras ("Regalo para Mamá") con la tasa de hoy, con lo gastado de su tope y en rojo si te pasas. Si quitas ese gasto, el regalo vuelve a faltar. Sin compras apuntadas, el botón dice los que faltan ("🎁 Faltan 2")
- El peso de las compras: en **🛍️ Compras** escribes la aerolínea de vuelta y lo que pesaba la maleta al salir ("Ryanair 15"), y suma a ojo lo que has comprado por lo que es (una botella 1,3 kg, unas zapatillas 1 kg, un imán 0,1; lo que no conoce, medio kilo) contra la facturada de esa aerolínea: "15 + ~4,1 = 19,1 kg · te quedan 0,9 kg", con una barra y en rojo si te pasas
- Notas del viaje: con **📝 Notas**, debajo del total, una libreta con rayas para la dirección del hotel, la reserva o el wifi. Cada línea se copia con un clic, y con "Wifi: sakura2026" se copia solo la clave. Si pones también la red, "Wifi: Sakura_Guest / sakura2026", al lado sale un botón con un QR: lo lees con el móvil y te ofrece conectarte
- Notas que se abren: una línea con un enlace lleva un botón que lo abre en una pestaña, y una dirección ("Hotel: Calle Mayor 3, Kioto"), una chincheta que la busca en Google Maps. Solo sale de tu navegador cuando la pulsas
- Enseñarle la dirección al taxista: al lado de la chincheta, un taxi pone la dirección en grande con "Lléveme a esta dirección, por favor" encima en el idioma de allí ("この住所までお願いします"). En la zona euro lo saca de la calle ("Rue…", "Via…"); donde no sé su idioma, va en inglés y lo dice
- Tramos dentro del viaje (Tokio, Kioto, Osaka): con **📍 Tramos**, debajo
  del total, pones dónde estás desde qué día. Cada tramo dura hasta que
  empieza el siguiente, así los gastos caen solos en el suyo por la fecha.
  Sale lo de cada uno, sus días y lo que gastas al día allí, con 🔥 en el
  más caro, y en la lista una marca en el día que empieza cada uno. Arriba
  se queda el de ahora ("📍 Kioto · 46,67/día"). Lo pagado aparte no cuenta,
  que el vuelo no es de ninguna ciudad. Cada tramo puede llevar su divisa
  (Viena en euros, Budapest en forintos): el día que llegas, al abrir, la pone
  arriba sola ("🇭🇺 HUF para Budapest"). Una vez por tramo, así que si luego
  cambias tú la divisa, se queda la tuya
- Al acabar un viaje sin pasarte del presupuesto, la primera vez que abres sus
  gastos sale confeti y lo que te ha sobrado
- El viaje al calendario: en la lista de viajes, el botón del calendario
  baja un `.ics` con las fechas del viaje, cada tramo ("📍 Kioto", del día que
  empieza al antes del siguiente) y lo pendiente el día que toca pagarlo, con
  un aviso a las nueve ("💳 Pagar Hotel Kioto · 72.000 JPY"). Todo de día
  entero, que la hora del vuelo no la sé. Lo abres y tu calendario lo añade;
  si lo importas otra vez, se actualiza en vez de duplicarse. Solo sale si el
  viaje tiene algo con fecha
- Lo que te das al año para viajar: en la lista de viajes, encima del pie, **🎯 ¿Cuánto te das para viajar en 2026?**. Con el tope puesto, "2026: 1.240 de 2.500 EUR · quedan 540", con una barra de lo gastado, a rayas lo que falta de los viajes con presupuesto que tienes por delante y una raya de dónde irías yendo parejo. Cuenta los archivados, va en la copia y, vacío, se quita
- Tus días de vacaciones del año: debajo, **🌅 ¿Cuántos días de vacaciones tienes en 2026?** (o Ctrl+K "vacaciones"). Con los tuyos puestos, "2026: 10 de 23 días libres · quedan 9", con un cuadrito por día: llenos los gastados, a rayas los de los viajes que vienen y en rojo los que no te llegan. Cuenta los días de entre semana que no son festivo en casa, como en cada viaje, sin repetir los que se solapan. Va en la copia y a tus otros ordenadores
- Al aterrizar en otro país, si el ordenador cambia solo de hora, te avisa:
  "¿Estás en Japón? 🇯🇵", y pulsando pone JPY → tu divisa. Una vez por cambio
  de zona; de vuelta en casa o con el par ya puesto no dice nada. Lo mira al
  abrir Chrome y cada hora
- Si estás de viaje y a las nueve de la noche no has apuntado nada, te lo
  recuerda con una notificación, una vez al día. Pulsándola se abren los gastos
  de ese viaje. Con clic derecho en el icono lo pasas a las ocho o a las diez,
  o lo quitas
- La víspera de un festivo allí: si mañana es festivo donde estás (con la divisa del tramo de ese día), a partir de las seis de la tarde te llega "📅 Mañana es festivo en 🇯🇵 Japón · Golden Week, 3 días seguidos", para sacar efectivo antes de que cierren los bancos. El icono es una hoja de calendario con el día. Una vez por festivo
- "Hoy no he gastado nada": la notificación de las nueve trae **🧘 Nada, hoy no he gastado**, y ese día ya no sale a rayas como un olvido (con **Deshacer** en la siguiente). En la lista, pulsando el hueco de "3 días sin gastos" los marcas igual: se queda liso y en verde
- Tu semana de viaje: en los viajes con fechas, cada siete días (y no el último,
  que tiene su resumen) a esa misma hora te llega lo de la semana: "300,00 EUR
  en 7 días, 42,86 al día", dónde se fue más ("🍽️ Comida, un 67 %") y, desde la
  segunda, si vas por encima o por debajo de la anterior. Se quita con el
  recordatorio
- El cajón, en la lista de viajes: los billetes que te sobraron de todos los viajes, por divisa, con lo que valen hoy y el total en el botón ("🪙 El cajón · ≈ 149,71 EUR"). El viaje que estás haciendo no cuenta, que eso aún es la cartera. Pulsando una, pone ese par con esa cantidad

## La gente y las cuentas

- Cuántos sois: debajo del total, con el − y el +, y te dice lo que sale por
  cabeza. Va también en el resumen para WhatsApp ("Entre 3: 40,00 EUR cada uno")
- La ruleta: en las cuentas, **Echarlo a suertes** saca una rueda con un gajo por
  persona, de su color, que gira y frena en quien paga. Pulsando el nombre, el
  siguiente gasto va a su cuenta. Con "reducir movimiento" sale directamente quién es
- Quién ha pagado: siendo varios, al lado de tarjeta/efectivo sale un botón
  con tu inicial; pulsándolo apuntas el gasto a otro. Y pulsando lo de cada
  uno se abren las cuentas: lo que ha puesto cada cual, con sus nombres, y
  quién le debe a quién ("Ana te debe 32,75 EUR"), con los mínimos pagos para
  quedar en paz. Arriba de esos pagos, a quién le toca la próxima ("🍻 La próxima la paga Luis"), el que más por debajo va de lo suyo, y pulsándolo el siguiente gasto va a su nombre: así las cuentas se cuadran solas. Si un gasto no es de todos (el museo de Ana y tuyo), al
  pulsar su concepto sale la fila **Entre** con las caras: quitas a los que no
  entran, te dice lo que sale cada uno y en la lista se queda "👥 Solo Ana y
  tú". Las cuentas lo reparten solo entre ellos. Y si no todos cuentan lo
  mismo (la pareja, el niño), con la balanza ⚖ de esa fila pulsas su cara y
  cuenta ×2, ×3 o ×½ ("👥 Ana ×2, Luis y tú"). Entonces el por cabeza de
  arriba pasa a ser lo tuyo ("tú 70,00"), en las cuentas sale lo que le toca
  a cada uno debajo de lo que puso, y en el resumen para WhatsApp, lo de
  cada uno con su nombre. Cuando alguien te lo da, le pulsas **Pagado** y deja de
  contar ("✓ Ana te pagó 32,75 EUR"), con lo que lleváis pagado y lo que
  queda debajo. Si luego cambia un gasto, sale solo la diferencia, y con la ✕
  lo desmarcas. Si alguien más ha pagado algo, va también en el resumen.
  Para cobrarle por privado, el 💬 de al lado de **Pagado** copia un mensaje
  solo para esa persona: lo que le toca, lo que puso ella, los gastos de solo
  algunos en los que entraba y lo que ya te dio ("💸 *Me debes 30,00 EUR*").
  Debajo, en **Cómo te pagan**, pones tu enlace o tu Bizum y va al final del
  mensaje; si es un `paypal.me`, con el importe ya puesto (`paypal.me/tu/30EUR`).
  Y si lo que has puesto es un enlace, al lado del 💬 sale un botón con su QR:
  lo enseñas, lo escanean con el móvil y te pagan en la mesa. Y al día siguiente de volver, si aún
  queda algo, te salta una notificación ("Luis te debe 40,00 EUR · Ana te debe 10,00 EUR"), que es
  cuando se olvida cobrar; pulsándola se abren las cuentas con los **Pagado** latiendo. Solo con
  fecha de vuelta, si alguien más pagó algo, y una vez por viaje
- Las deudas dibujadas: encima de la lista de pagos, los que deben a la izquierda y los que cobran a la derecha, con una flecha de cada uno a quien le paga, más gruesa cuanto más es, y monedas que van cayendo por ella. Pasando por una deuda de la lista se enciende la suya. Con más de diez caras no sale
- Lo que os debéis entre todos los viajes: en la lista de viajes, **💸 Lo que os debéis** junta a cada persona por su nombre en todos tus viajes, archivados también, y lo compensa: si en Japón Ana te debe 30 y en Lisboa le debes 10, "Ana te debe 20,00 EUR", con lo de cada viaje debajo. Con el 💬 copias un mensaje para cobrárselo todo de una vez (con tu enlace de pago y el importe), y con **✓ Pagado**, dos veces, queda saldado en cada viaje. Si todo es del viaje abierto no sale, que eso ya está en sus cuentas
- Pagos a medias: si solo te ha dado una parte, con el **½** de al lado de **Pagado** pones cuánto ("20" de 32,75). Se queda con su sello de **A cuenta**, la deuda baja a lo que falta y una raya dice cuánto lleva
- Un gasto pagado entre dos: al pulsar el concepto, en **Pagó** tocas las caras de los que pusieron dinero y cuánto cada uno ("Pagaron Ana 5.000 y tú 3.000 JPY"). El último se queda con el resto, y las cuentas y el efectivo cuentan solo lo de cada cual. Sirve también para cambiar quién lo pagó
- Parejas: en las cuentas, en **Pagan juntos** pulsas dos caras y al saldar cuentan como uno ("Ana y Luis te deben 40,00 EUR"), con menos pagos. Vale también para ti ("Luis os debe"), y pulsando la pareja se separa
- Al pulsar **Pagado**, un sello de tinta torcido cae sobre la deuda y la fila acusa el golpe; las saldadas se quedan con su sello "PAGADO".
- Cuándo estuvo cada uno: en las cuentas, al lado de cada nombre hay un calendario con **Llega** y **Se va**. Lo que es de todos se reparte solo entre los que estaban ese día: si Ana llega el 13, la cena del 11 no la paga. Lo que repartiste a mano ("solo Ana y tú") se queda como lo pusiste. Cuenta también en el por cabeza, en lo de al día de cada uno, en el resumen para WhatsApp y en los avisos de deudas
- En qué divisa te paga cada uno: en el calendario de cada nombre, **Te paga en** (Ana vive en Londres: GBP). Su bandera se queda en la esquina, y lo que te debe sale también en la suya, a la tasa de hoy ("Ana te debe 40,00 EUR (≈ 33,50 GBP)"), igual que en el mensaje del 💬
- El bote: en las cuentas, pones cuánto echa cada uno (o **Todos**, "50 cada uno") y el tarro se llena. Con el botón de quién paga, después del último sale 🫙: ese gasto sale del bote. El tarro se vacía según gastáis, y lo que sobra se reparte solo en las cuentas ("🫙 Del bote le tocan 20,00 EUR a Ana"); si se acaba, dice cuánto tiene que poner cada uno
- El resumen del viaje para mandarlo: el bocadillo que hay al lado de **CSV**
  copia el total, lo más caro, el día que más, si el finde gastáis más que entre
  semana ("un 50 % más al día"), lo que más se repite ("🍽️ Café: 12 veces,
  38,40 EUR"), lo que se ha llevado el banco, en
  qué se ha ido, lo de cada día y cómo va el presupuesto,
  con negritas y emojis para que en WhatsApp se lea bien
- Y al móvil, con el cuadradito de al lado: el mismo resumen en un código QR,
  para leerlo con la cámara y copiarlo o mandarlo desde ahí. El QR está hecho a
  mano, sin librerías (modo byte en UTF-8, corrección M). Si el viaje es muy
  largo, va sin la lista de días, que con todos los módulos saldrían
  demasiado pequeños para la cámara
- Dividir la cuenta, en el tique que hay al lado de la cartera: con lo que
  pone la cuenta arriba, eliges la propina (sin, 5, 10, 15, 18, 20, 25 % o la que quieras)
  y entre cuántos sois, y te dice lo que paga cada uno, en esa divisa y en la
  tuya. Se redondea hacia arriba al céntimo, para que en la mesa no falte nada.
  Puedes cambiar la cantidad con el panel abierto, y la propina y la gente se
  quedan guardadas. Debajo de la propina sale la que se suele dejar allí
  ("🇺🇸 Allí se suele dejar un 18 %"), y pulsándola se pone. Más abajo, con
  qué billetes lo pagas justo ("20 + 10 + 5 + 2,20") y, si no llevas suelto,
  con qué puedes pagar y cuánto te devuelven ("Pagas con 50: te devuelven
  12,80"), y debajo, con qué te debería llegar esa vuelta ("10 + 2,80 en
  monedas"), para contarla en la mano. Arriba, con **+ 19,02 EUR**, apuntas tu parte en los gastos del
  viaje, propina incluida, y se queda en verde para que no la metas dos veces
- Y si cada uno pidió lo suyo, con **Lo suyo** en la misma cuenta: pones lo de cada uno ("12+4,50") y lo que queda (el pan, el vino) va a partes iguales, con la propina en proporción ("Tú 27,50 · Ana 33,00 · Luis 5,50")

## El dinero: presupuesto, efectivo y comisiones

- La devolución del IVA (tax free): con compras en Japón, Suiza, Noruega,
  Corea, Singapur, Tailandia, Australia, Turquía, Islandia o los países de la
  UE sin euro, debajo del total sale lo que te pueden devolver ("🧾 9,07 de tax
  free"). Cuenta solo las compras que llegan al mínimo de allí por tique, y
  pasando el ratón te dice cuántas son y cuántas se quedan cerca. Si vives en la
  UE, dentro de la UE no te lo devuelven, así que esos no los cuenta. Y el
  penúltimo día del viaje (o el último, si ese no abriste Chrome) te salta una
  notificación para que no se te olvide en el aeropuerto: "En Japón tienes 2
  compras con tax free, unos 18,00 EUR. Lleva los tiques y el pasaporte…".
  Solo con fecha de vuelta en el presupuesto, y una vez por viaje
- Las propinas del viaje, debajo del tax free: "🫴 12,57 en propinas". Suma tu parte de propina de las cuentas que apuntas desde dividir la cuenta y los gastos que se llaman propina o tip; en el title, cuántas son y qué parte de lo gastado.
- El viaje en trabajo, al lado de las propinas: con lo que ganas a la hora puesto (en la burbuja de la comisión), lo que llevas gastado son "⏳ ≈ 8 días de trabajo". Solo si el sueldo va en la divisa del total, y cuando apuntas algo la arena vuelve a caer
- Los días de vacaciones que te cuesta: con la vuelta puesta, "🌅 3 días de vacaciones", los de entre semana que no son festivo en casa. Con el euro y el navegador en `es-ES` cuenta también los nacionales de España (Reyes, Viernes Santo, 12 de octubre, 6 y 8 de diciembre); los de cada comunidad no. Pasando el ratón, cuántos son de finde y qué festivos pillas
- La huella del vuelo, debajo de las propinas: "✈ ≈ 2,2 t CO₂", lo que supone ir y volver en turista de tu ciudad a la del viaje (con la zona horaria del ordenador sabe si vives en Madrid o en Lisboa). Pasando el ratón, las ciudades y los km; pulsándola, el avión vuelve a cruzar y el CO₂ sube mientras vuela. Por debajo de 400 km no sale, que eso es tren
- La nube del viaje, debajo de la huella: si las fechas del viaje caen en la época de lluvias o de tifones de allí, una nubecilla que llueve ("Tifones", con un rayo de vez en cuando si es tormenta). Pasando el ratón, lo de `cd temporada`. Cuando vuelves del viaje se quita
- A cuánto te ha salido el cambio en el viaje: debajo de las comisiones,
  "⇄ Cambio: 162,9 JPY", lo que te ha dado cada euro de media con la comisión
  dentro. Pasando el ratón, a cuánto te saldría hoy ("un 6 % más barato"), y
  va también en el resumen para WhatsApp
- El efectivo que te queda: pulsando la línea verde apuntas lo que sacas del
  cajero ("20k" son veinte mil) y los gastos en efectivo lo van descontando, en
  yenes y no en euros, que es lo que llevas en la cartera. Arriba pone "Quedan
  3.000 JPY", en dorado si te queda menos de una quinta parte y en rojo si has
  pagado más de lo sacado. Al lado, un relojito de arena con hasta cuándo te
  dura a lo que pagas en efectivo esta semana ("⌛ jue", en rojo si es hoy o
  mañana, y "✓" si te llega hasta el final del viaje). Si al sacarlo pones también lo que te ha cobrado el
  banco ("20k" que te costaron 120 EUR), lo que pagues en efectivo va a ese
  cambio y no al del BCE, y al lado te dice cuánto se ha quedado ("+6,1 %").
  Eso cuenta en las comisiones, y si el cajero te sale más caro que la
  tarjeta, en vez de lo ahorrado sale en rojo lo que has perdido. Cada viaje con el suyo. Con presupuesto, te dice
  también cuánto sacar para lo que queda ("Saca 24.000 JPY para los 3 días que
  quedan"): lo que te toca al día, por la parte que sueles pagar en efectivo,
  menos lo que llevas, y redondeado a lo que da un cajero. Pulsándolo se pone.
  El último día y a la vuelta te dice lo que te sobra y lo que vale en tu
  divisa ("Te sobran 3.000 JPY ≈ 16,92"), para gastarlo o cambiarlo. Debajo,
  en qué se te puede ir con lo que sueles pagar allí ("🛍️ Da para Metro ×4,
  Café ×3 y Ramen"), una de cada cosa por vuelta para que salga variado. O
  para el siguiente: en otro viaje con la misma divisa, la línea verde te
  dice "Tienes 3.000 JPY de 🇯🇵 Japón", y con **🧳 Ponerme los 3.000 JPY**
  pasan a este, con lo que te costaron, y en el otro dejan de contar. Si los
  quitas de cualquiera de los dos, vuelven a donde estaban
- Cambiar en varias veces antes de salir: antes del viaje, en el efectivo (o en **💱 Cambiar antes de salir**, debajo del total) dices cuánto quieres llevar ("200k") y te lo reparte en una vez por semana hasta que sales, como mucho cuatro ("Cambia hoy 50.000 JPY (≈ 289 EUR) · quedan 4 veces"). Lo que cambias lo apuntas como siempre, con lo que te costó, y te dice tu media contra la de hoy ("Tu media: 1 EUR = 166,7 JPY · hoy 173,2 (−3,8 %)") y cuándo toca el siguiente. Pulsando el próximo se pone en lo que sacas. Así no te lo juegas todo a la tasa de un día
- Contar la cartera: en el efectivo, con **🧮 Contar**, pulsas cada billete que llevas (con el − o el botón derecho lo quitas), que se van apilando en su montón, y pones lo suelto en monedas. Te dice si cuadra con lo apuntado, si faltan ("Faltan 1.000 JPY: algo pagaste sin apuntarlo", y con **+ Apuntarlo** va como gasto en efectivo) o si sobran
- Lo que puedes sacar gratis este mes: en el mismo panel del efectivo le dices
  cuánto deja sacar sin comisión la tarjeta que tienes elegida (Revolut, 200
  EUR al mes) y te dice "te quedan 50,00 EUR de 200,00 EUR", sumando lo que has
  sacado con ella este mes en todos los viajes, archivados también. Mientras
  escribes lo que vas a sacar, si te pasas te dice cuánto ("Con esto te pasas
  64,38 EUR del gratis"). Cada tarjeta con el suyo, y con varias, cada retirada
  dice con cuál fue. Lo que pasa de un viaje a otro no cuenta. Si tu banco no
  empieza a contar el día 1 sino otro (el de cuando abriste la cuenta), se lo
  pones al lado y cuenta desde ahí ("desde el 12 nov"); con el 31, en los meses
  cortos vale el último día
- El máximo del cajero al día: debajo, le dices cuánto te deja sacar la tarjeta en un día (600 EUR) y te dice "hoy puedes sacar 120,00 EUR más", sumando lo de hoy en todos los viajes. Si lo que vas a sacar pasa, te avisa antes de que el cajero te lo rechace. Cada tarjeta con el suyo, va en la copia y a tus otros ordenadores
- Un presupuesto para el viaje: le dices cuánto quieres gastar, qué día sales y
  hasta qué día (si aún no has salido, lo de al día se reparte entre los días del viaje),
  y una barra te enseña lo que llevas (verde, dorada pasado el 80 %, roja si te
  pasas) y cuánto te queda al día, también en la divisa de allí ("🇯🇵 ≈ 8.600
  JPY/día"), que es la de los precios que ves. Antes de apuntar un gasto, sale a rayas en
  la barra lo que se llevaría y cuántos días de presupuesto son ("≈ 0,6 días"). Al lado, en qué
  día del viaje vas ("Día 3/7"), y una marca en la barra con lo que llevarías
  gastado hoy yendo parejo: si la pasas, vas rápido. Detrás de lo gastado, una
  sombra hasta donde llegarás al acabar el viaje a este ritmo, en rojo si te vas a
  pasar, y pasando el ratón, cuánto ("acabarás gastando unos 735 EUR: te pasarás
  35"). Las noches de hotel ya apuntadas cuentan una vez, no dos. Cuando un gasto te lleva
  al 80 % o te pasas, te salta una notificación, y la barra da un latido con
  un brillo dorado. Arriba, una llamita con los días seguidos que llevas
  gastando lo que toca o menos ("🔥 3"), y un aro que se va cerrando con lo que
  llevas hoy contra lo que te toca hoy. Antes de salir, en vez del día del
  viaje, cuántos faltan ("✈ 12 días"), y debajo de la barra cuánto apartar cada semana
  hasta salir para llegar con el presupuesto ("🐷 Aparta 150 EUR a la semana"),
  sin contar lo que ya has pagado, como el vuelo. Con menos de una semana, lo
  que falta de una vez. Y debajo, si el cambio se ha movido desde el día que
  pusiste el presupuesto, lo que eso te da o te quita allí ("💱 +13.258 JPY
  desde el 24 oct", en verde, o en rojo si es menos). Por debajo de medio punto
  no sale, y al cambiar el importe o las fechas cuenta desde el primer día. Si no sabes cuánto poner, mira tus otros viajes y te lo
  propone ("💡 Sueles gastar 100 al día: 7 días, 700 EUR"), y pulsándolo se pone.
  Si sabe adónde vas, lo ajusta a lo que cuestan las cosas allí y en cada viaje
  que hiciste: con 60 al día en Tailandia, para Suiza te propone unos 234 ("💡 En
  🇨🇭 Suiza, unos 234 al día: 7 días, 1.600 EUR"). Sale de la paridad del FMI y
  de la tasa a la que te salió cada viaje
- Para qué te da lo que vas a ahorrar: si a tu ritmo te va a sobrar, debajo de la barra del presupuesto sale en días de viaje ("🌴 Te da para 3 días más"), con el hotel dentro y sin el vuelo
- ¿Y si me quedo más días?: con el calendario del + que hay al lado de la barra del presupuesto, mueves la vuelta hasta dos semanas más (o unos días menos) y ves a cuánto te sale el día y si a tu ritmo te llega ("3 días más: 64,29 EUR al día · te faltarían 120 EUR"). Solo para mirar: la vuelta no cambia
- Cómo va el gasto día a día: con la curva que hay al lado de la barra del
  presupuesto se abre un gráfico con lo que llevas gastado, la línea de ir
  parejo hasta el último día y, a puntos, adónde llegas a este ritmo (en rojo
  si te pasas). Pasando el ratón, o con las flechas, cada día te dice lo que
  llevabas y lo que tocaba. Debajo, desde cuándo vas por encima ("Desde el 5
  nov vas por encima de lo justo: 80,00 EUR de más") o cuánto margen te queda
- Un tope por categoría, en el mismo sitio que el presupuesto: debajo de las
  fechas pones lo máximo para comida, ocio… (los que quieras, vacío es sin
  tope). En las pastillas de las categorías sale una rayita con lo que llevas
  de él, verde, dorada pasado el 80 % y roja si te pasas, y pasando el ratón,
  cuánto te queda ("85,00 de 100,00: te quedan 15,00 EUR")
- La racha con cada tope: tu tope repartido entre los días del viaje es lo que te toca al día, y en la pastilla sale cuántos días seguidos llevas sin pasarte ("🔥6"), con un halo dorado si es tu mejor racha y un salto cuando sube. Pasando el ratón, "6 días seguidos sin pasar de 30 EUR al día en comida". Desde dos días, y no en alojamiento, que el hotel se paga de golpe
- Aviso al pasarte de un tope: el gasto que te pasa del de comida (u otro) te salta en una notificación ("Japón · Te has pasado en 🍽️ Comida · 110,00 EUR de los 100,00 EUR que te diste"). Una vez por tope, y si lo subes y te vuelves a pasar, otra. Pulsándola se abren los gastos de esa categoría
- Y si no sabes qué tope poner, en cada campo sale de pista lo que te tocaría repartiendo el presupuesto como en tus otros viajes ("≈ 420"), y con **💡 Topes como sueles repartir** se ponen en los que tengas vacíos
- La comisión de tu banco: pones el % que te cobra la tarjeta (0, 1, 2, 3 o el
  que quieras) y al lado del resultado sale lo que pagarías de verdad. También
  va sumada en la chuleta y en las otras divisas. Se queda guardada para la
  próxima vez. Si llevas varias tarjetas (hasta cuatro), las apuntas en esa misma
  burbuja con su comisión ("Revolut 0 %", "BBVA 3 %"): el botón de tarjeta/efectivo
  va pasando por ellas, con la inicial de la que llevas, y si tienes una más barata
  te lo dice antes de apuntar ("💳 Con Revolut te ahorras 1,70 EUR"), y pulsándolo
  se pone
- Lo de cada tarjeta: pulsando la línea roja de las comisiones, lo que has pagado con cada una en el viaje y lo que se ha quedado el banco ("BBVA · 154,50 EUR · 4,50 al banco"), con el efectivo y su cajero aparte y una barra partida por colores. Si tienes una más barata, cuánto te habrías ahorrado con ella en todo, y pulsándolo la pones
- El cashback de cada tarjeta: al apuntarla, en el ↩ pones lo que te devuelve ("Amex 1 % ↩4 %"). Al elegir con qué pagar cuenta lo que te cuesta de verdad, la comisión menos lo devuelto, así que una que cobra un poco puede salir la mejor ("💳 Con Amex te ahorras 5,58 EUR"). En lo de cada tarjeta, debajo de lo que se quedó el banco, "↩ 2,42 de vuelta". Va con lo que la tarjeta devuelve hoy, que el gasto no lo guarda
- El saldo de la tarjeta multidivisa: en lo de cada tarjeta (o con Ctrl+K, "saldo", también antes de tener gastos) cargas lo que llevas en la divisa de allí en tu Revolut o tu Wise ("30.000 JPY"), y descuenta lo que pagas con ella en esa divisa: "Revolut: quedan 16.000,00 JPY de 30.000 · para unos 2 días", al ritmo de los días que la has usado. Dorado si no llega a mañana, rojo con lo que falta si te has pasado ("te faltan 4.000,00 JPY, recarga"). Recargar suma; con otra tarjeta u otra divisa empieza de cero. Las devoluciones vuelven al saldo. Va con el viaje
- El impuesto de venta, en la misma burbuja que la comisión: en Estados Unidos
  y Canadá la etiqueta va sin él, así que pones el tuyo (5, 8, 10 % o el 8,875
  de Nueva York) y la pastilla te da lo que pasa por caja, con la comisión
  encima
- Cuántos cafés son: en esa misma burbuja pones lo que te cuesta un café en
  casa, y al lado de la cifra sale "☕ ≈ 30". Para hacerse a la idea
- Y cuánto trabajo es: pones lo que ganas a la hora y sale "⏳ 7 h", en
  minutos si es poco y en días de 8 horas si es mucho. Con los cafés puestos
  también, se turnan en el mismo sitio
- Dónde sale más barato, en la balanza que hay al lado del tique: con el precio
  de allí puesto arriba, escribes lo que cuesta aquí y te dice dónde te ahorras
  y cuánto ("Allí te ahorras 255,20 EUR, un 22 %"). La balanza baja hacia el
  lado caro. Lo de allí lleva tu comisión y tu impuesto, y por debajo de un 1 %
  lo da por igual
- Qué tamaño sale más barato, en la misma balanza, con **Tamaños** arriba: pones
  el precio y el tamaño de los dos ("500 g" a 3,20 y "1 kg" a 5,90) y te dice
  lo que sale el kilo, el litro o la unidad de cada uno, también en tu divisa, y
  cuál gana ("El de 1 kg sale un 8 % más barato"). Vale con packs ("6 x 330
  ml") y con onzas y libras. Se queda en el modo que lo dejes
- Efectivo a declarar: si lo que te queda en la cartera, sumando todas las divisas, llega a 10.000 €, en el cajero sale un sello avisando de que al entrar o salir de la UE hay que declararlo en la aduana

## Los recuerdos: tarjetas, pasaporte y diario

- **🛂 Pasaporte**, en la lista de viajes: una página con un sello por cada país en el que has pagado algo, del color del viaje, que caen uno detrás de otro; pulsar uno abre la tarjeta de ese viaje. Encima, el mapa del mundo en puntitos, donde se encienden los sitios en los que has pagado; pulsar uno te lleva a su sello. Debajo, ocho logros ("Cinco países", "En el presupuesto", "En pandilla"…) que salen de lo que ya tienes apuntado: los que faltan, en gris con lo que llevas ("3 de 5"), y los ganados desde la última vez caen como un sello con la cinta de "¡Nuevo!"
- Los sellos del pasaporte son holográficos: al pasar el ratón por encima la tinta se vuelve un arcoíris que se desliza según por dónde lo muevas, como al ladear un pasaporte de verdad. Con el teclado se enciende al llegar al sello, y en la imagen para compartir no sale
- La tapa del pasaporte: granate con el escudo dorado; se abre sola al entrar y entonces caen los sellos. Un clic o cualquier tecla la salta, y al recargar no vuelve a salir
- El pasaporte en una imagen para compartir: el mapa con tus sitios encendidos y los sellos sobre una hoja (los veinte últimos, si tienes más). Se descarga o se copia, sin importes
- Sello nuevo: el primer gasto en una divisa en la que nunca habías pagado estampa un sello encima de la lista ("Sello nuevo en tu pasaporte: Corea del Sur"); pulsándolo, el pasaporte se abre en ese sello, que brilla al caer
- La tarjeta del viaje: en la lista de viajes, al lado de duplicar, el botón
  del cuadro abre el viaje en una imagen para mandarla al grupo: el total, lo
  de cada día, lo más caro, el día que más, en qué se fue, si sobró
  presupuesto y el cambio medio, con el color del viaje. Con tramos, también por dónde fuiste ("Tokio 30/día --- 🔥 Kioto 85/día --- Osaka 40/día"), con el más caro al día relleno; con cuatro o más, solo ese lleva la cifra. Se descarga en JPG o
  se copia para pegarla directamente en el chat
- Tal día como hoy: si un día como este de otro año estabas de viaje, encima del pie sale una polaroid que se revela ("Hace un año, en 🇯🇵 Japón · «Playa en Kamakura» · 129,00 EUR en 2 gastos"). Pulsándola se abre la tarjeta de ese viaje, y con la ✕ no vuelve hasta mañana
- Tu año viajando: abajo del todo en la lista de viajes, **✨ Mi 2026** abre
  el año entero en una imagen como la del viaje: cuántos viajes, los días
  fuera (sin contar dos veces los que se solapan), el total, lo de media al
  día, dónde gastaste más y menos al día, lo más caro y las banderas de las
  divisas por orden de llegada. Cuenta también los archivados, y si tienes
  más de un año, arriba eliges cuál
- En «Mi año», debajo de la postal, el año en cuadritos como el de GitHub: cada día teñido por lo que gastaste (sin vuelos ni lo fijo), los días de viaje sin gastos con borde y el más caro con halo. Solo en la página, no en la imagen
- El diario del viaje, con el botón del libro en la lista de viajes (o Ctrl+K "diario"): una página como un cuaderno, con cada día numerado, su nota escrita a mano, lo que gastaste a la hora que fue, las fotos de los tiques pegadas y el total del día. El tramo sale el día que llegas, los días con nota y sin gastos también, y lo pagado aparte va al final. Para imprimirlo o guardarlo en PDF
- La tarjeta del viaje y la del año se pueden sacar en **Historia** (9:16, 1080 × 1920) además de en **Postal** (4:5): lo mismo, centrado, con aire arriba y abajo para que no lo tapen las barras de Instagram. La vista se estira al cambiar, y el archivo sale con "-historia" en el nombre
- Y como **Embarque**, la tarjeta de embarque del viaje, como la del móvil: de tu divisa a la de allí en grande ("EUR ✈ JPY"), la salida, la vuelta, los días, los gastos, lo de al día y la categoría que más se llevó como clase, y bajo el troquel la tarifa, que es el total, con su código de barras. El mismo viaje lleva siempre el mismo código. Solo en la del viaje, no en la del año
- Y como **Tique**, el viaje en un recibo del súper: papel con los bordes de sierra, una línea por categoría con cuántas veces ("12 × Comida … 180,40"), el total, lo que sobró del presupuesto y su código de barras. Las líneas suman justo el total, y lo que te devolvieron va aparte. Solo en la del viaje, no en la del año
- Revivir el viaje: en la tarjeta del viaje, con **▶ Revivir** pasan los días uno a uno sobre la postal, cada uno con lo que gastaste y su nota o lo más caro, mientras el total sube hasta el del viaje. Solo en la página: la imagen sale igual
- Tu año contra el anterior: en la tarjeta del año, debajo de los cuadritos, los días fuera, lo gastado y lo que salió al día, con la barra del año pasado y la de este enfrentadas y lo que ha cambiado ("▲ 12 %"). El dinero solo si los dos años van en la misma divisa

## Las suscripciones

- Las suscripciones que pagas en otra divisa, en la pestaña de las flechas en
  círculo (o con `7`): Netflix en dólares, iCloud en libras al año. Te dice lo
  que te cuestan en la tuya al mes y al año, y cuánto te han subido o bajado
  solo por el cambio desde que te diste de alta ("▼ 2,2 %"), con el cambio de
  ese día. Tu divisa es la de tus gastos de viaje, o la de tu idioma si aún
  no tienes. Si pones otra vez una con el mismo nombre, le cambias el precio.
  Hasta doce, y van en la copia de seguridad. Cada una dice cuándo te cobra
  ("15 dic", o "Mañana" en dorado), que es cada mes o cada año el día que
  pusiste de alta, con una raya debajo que se llena según se acerca. Y el día
  antes, a partir de las nueve, te salta una notificación con lo que será en la
  tuya al cambio de hoy ("Mañana te cobra Netflix: 15,49 USD ≈ 14,14 EUR")
- Lo que llevas pagado: pasando por una suscripción, su cifra gira y dice lo que te ha costado desde el alta ("Σ 376 EUR"), y en el rótulo, cuántos cobros y en su divisa. Al cambio de hoy, y sin contar la prueba gratis
- Cada suscripción lleva su ficha, con su letra y su color, para encontrarla de un vistazo
- Cambiar una suscripción: pulsando su nombre se abre el formulario ya relleno, con el precio elegido. Si no tocas el día ni la divisa, sigue comparándose con el cambio de cuando te diste de alta
- Las compartidas (Spotify familiar, YouTube entre cuatro): en el formulario, el botón de las dos caras dice entre cuántos la pagáis (con Shift, hacia atrás). La ficha lleva el número, y al mes, al año, lo que sube por el cambio y lo pagado cuentan solo tu parte. El aviso de la víspera sigue diciendo lo que te cobran entero
- Los cobros al calendario: con el calendario de al lado del **+** de las suscripciones bajas un `.ics` con cada una repitiéndose su día (del 29 en adelante, el último que tenga el mes) y un aviso la víspera a las nueve. Las pausadas no van, y si lo importas otra vez se actualiza
- El año de cobros: con las barritas de al lado del calendario salen los doce meses que vienen, con lo de las anuales en coral, y cuál es el más caro ("El más caro, febrero: 65,00 EUR (Dropbox, Netflix)"). Pasando por un mes, el suyo. Al cambio de hoy y sin las pausadas
- Un tope al mes para las suscripciones: con **🎯 ¿Hasta cuánto al mes?** pones 40 EUR y sale una barra con lo que llevas y lo que queda. Mientras escribes una nueva ya cuenta, a rayas ("🎯 Con esta, 43,10 de 40,00 EUR · te pasas 3,10"). Las anuales entran repartidas entre doce, y las pausadas no cuentan
- El mes de cobros: encima de las suscripciones, una tira del 1 al 31 con un punto por cobro (en verde los que ya pasaron, con un número si coinciden varios) y lo que falta ("quedan 23,40 EUR"). Pulsando un punto, la lista va a esa
- Pausar una suscripción, con el ⏸ de su fila: se queda al final de la lista, rayada, pero no cuenta en los totales ni en el mes de cobros y no te avisa de nada. Con ▶ vuelve como estaba
- Las de al año, un mes antes: a 30 días de que se renueve una anual te salta "🔁 Dropbox se renueva en 30 días · El 16 de enero te cobra otro año: 119,88 USD ≈ 107,89 EUR. Si ya no la usas, es el momento de cancelarla". Una vez por renovación, y la víspera avisa del cobro como siempre
- Las pruebas gratis: al apuntar una suscripción, con el 🎁 dices hasta cuándo es gratis. La fila va envuelta en lila con el día que acaba ("🎁 4 ene", en coral los tres últimos días), el primer cobro es ese día y te avisa tres días antes y la víspera: "🎁 En 3 días acaba la prueba de Disney+ · Si no la cancelas, te cobra 13,99 USD ≈ 12,59 EUR"
- Las del viaje, como la eSIM o el seguro: con un viaje por delante, el ✈️ del formulario la deja solo hasta la vuelta. La víspera de volver, a partir de las nueve, te salta "✈️ Vuelves mañana: cancela Airalo", con lo que te cobra el siguiente mes si no lo haces, y al día siguiente de volver se pone en pausa sola. En la lista lleva su avioncito, y pasando el ratón, hasta cuándo
- Si una suscripción te sube por el cambio: el día que pasa de un 5 % más cara que al darte de alta, te salta una notificación ("📈 Netflix te sale un 15,2 % más cara · … Al año, 22,30 EUR más"). Una vez cada vez que lo pasa; pulsándola se abre la pestaña con esa latiendo
- ¿Compensa el plan anual?: en el formulario de una suscripción, con la balanza pones el precio del otro plan y te dice cuánto ahorras al año y desde cuántos meses sale a cuenta ("Al año ahorras 20,88 USD (un 17 %). Compensa si la vas a tener 10 meses o más"). Solo mira: no se guarda

## Tus datos: copias e importar

- Tus preferencias en todos tus ordenadores, con tu cuenta de Chrome: la
  comisión del banco, el impuesto, los cafés y el sueldo, cómo sueles pagar,
  las divisas de la otra pestaña, los pares fijados, el idioma y el
  recordatorio. Cambias la comisión en el portátil y en el de casa ya está.
  Los viajes y los avisos de tasa se quedan en cada ordenador: los gastos no
  caben en lo que da Chrome, y los avisos saltarían en todos a la vez. Si no
  tienes la sincronización de Chrome puesta, no pasa nada
- Copia de seguridad: con el escudo que hay al lado de **Atajos** (o clic
  derecho en el icono → **Opciones**) se abre una página para bajarte en un
  archivo tus viajes, gastos, avisos, historial y preferencias, y para
  restaurarlos arrastrándolo. Antes de restaurar te enseña qué trae la copia,
  porque sustituye lo que tienes. Las fotos de los tiques van también, en el
  mismo archivo ("🧾 Con 2 fotos de tiques"). Como la extensión se carga a
  mano, si borras la carpeta lo perderías todo. Si hace un mes de la última y hay gastos nuevos, el escudo se enciende y, pasando el ratón, dice cuántos se perderían ("Última copia hace 34 días · 12 gastos sin guardar")
- La copia como caja fuerte: arriba, al lado de lo que tienes ahora, una puerta redonda con su rueda. Al bajar la copia la rueda gira, se recogen los pestillos, la puerta se abre y sale el fajo; al restaurar, el fajo entra, la puerta se cierra y echa los pestillos, con un pulso verde de "a salvo". Sin movimiento, quieta
- La copia con contraseña, con el candado de al lado de **Descargar la copia**: el archivo sale cifrado (AES-256, con lo que ya trae el navegador) y al restaurarlo te la pide. No se guarda en ningún sitio, así que si la olvidas no se puede abrir
- Copias automáticas: una al día dentro de Chrome, las siete últimas. En la página de la copia de seguridad sale cada una con lo que cambiaría ("2 gastos más que ahora"); con **Ver** y **Restaurar** vuelves a ella, y lo que tenías se queda en **Antes de volver** por si te arrepientes. Van sin las fotos de los tiques
- Los gastos del banco, en esa misma página: sueltas el CSV de movimientos de
  tu banco (BBVA, Santander, CaixaBank, ING… el que da los importes en euros)
  y los cargos de las fechas del viaje pasan a sus gastos, con la cantidad en
  la divisa de allí y la categoría adivinada por el concepto. Si el banco pone
  en el concepto lo que pagaste allí ("3.400,00 JPY"), va esa cantidad y lo que
  se aparta del BCE queda como la comisión de ese gasto; si no, sale a la tasa
  del BCE de cada día. Antes de importar los ves y quitas los que no son del viaje; lo
  que ya tenías apuntado ese día con ese importe no se repite. Y se puede deshacer
- Lo que te cobra de verdad tu tarjeta, con ese mismo CSV: si el banco pone en
  el concepto lo que pagaste allí ("LAWSON SHIBUYA 3.400,00 JPY"), lo compara
  con la tasa del BCE de ese día, suma las comisiones que cobre en otra línea y
  te dice "Tu tarjeta te cobra un 2,9 % sobre el cambio del BCE", con un botón
  para ponerla como tu comisión. Así la del popup deja de ser a ojo
- Lo que llevabais en Splitwise o Tricount, también ahí: exportas el grupo en
  CSV y lo sueltas. Te pregunta quién eres tú y pasan los gastos con quién
  pagó y entre quiénes ("Museo · pagaste tú · entre 2"), cada uno a la tasa de
  su día; lo que estaba en tu divisa se guarda en la de allí, como lo del
  banco. Por defecto va a un viaje nuevo con la gente puesta, y a uno que ya
  tiene su gente no deja, que se mezclarían. Los pagos entre vosotros no son
  gastos y no pasan. Se puede deshacer
- Los gastos del grupo, también ahí: cada uno baja su viaje en un archivo (sin
  sus notas) y os lo pasáis. Al soltarlo eliges a qué viaje va y quién es quién,
  que cada uno tiene a la gente en su orden. Lo que pagó el otro entra a su
  nombre y no se repite lo que ya tienes, aunque el archivo vaya y vuelva. Si
  algo coincide en día e importe, sale desmarcado por si es la misma cena. Los
  de otra divisa se quedan fuera, y se puede deshacer

## Cómo se usa y cómo se ve

- La bienvenida al instalarla entra a escalones, y arriba un avión vuela de tu divisa a la del ejemplo dejando la estela, con lo que vale allí lo tuyo debajo ("1 USD = 0,9350 EUR"). Al cambiar tu divisa vuelve a despegar
- Las pistas de los botones, en un rótulo de cristal a juego en vez del recuadro gris de Chrome: sale encima (o debajo, si arriba no cabe) con una flecha al botón, y pasando de uno a otro ya no hay que esperar. Con `Tab` también salen
- Los desplegables pequeños (comparar con, la divisa del tramo y de la suscripción, mover un gasto a otro viaje) con su lista de cristal en vez de la gris de Chrome. En las de divisas puedes escribir para filtrar, también por el nombre ("yen"), y van con flechas, `Enter` y `Esc`
- Las fechas, con un calendario de cristal en vez del gris de Chrome: de lunes a domingo, con hoy marcado y los días que no valen tachados. En el presupuesto eliges la ida y luego la vuelta sin cerrarlo, y el viaje se estira hasta donde pasas el ratón. Con las flechas, `RePág`/`AvPág` para cambiar de mes y `Esc`
- Color de acento: latón (el de siempre), cobre o plata, en el menú del icono (Tema) o con Ctrl+K "color". Se funde al cambiar, va en la copia y a tus otros ordenadores; con alto contraste manda su paleta
- Alto contraste: si lo tienes puesto en el sistema, el popup y todas las páginas de la extensión (la copia, la bienvenida, el diario, la nota…) cambian a una paleta propia en claro y en oscuro, con el texto por encima de 7:1, el cristal opaco, bordes marcados y sin manchas ni grano detrás. También con el modo para daltónicos
- Para daltónicos: en el menú del icono (Tema) o con Ctrl+K "daltónico", lo que sube sale en azul y lo que baja en naranja, en vez de verde y rojo: la tasa, el gráfico, las deudas, los avisos y la foto del gráfico. Con su paleta para claro, oscuro y alto contraste, y va en la copia y a tus otros ordenadores
- El tamaño del texto: normal, grande o más grande, en el menú del icono (Tema) o con Ctrl+K "letra". Crece todo a la vez, en el popup y en las páginas de la extensión, y va en la copia y a tus otros ordenadores. En el panel lateral crece solo lo que quepa: si lo haces estrecho, se queda en lo que entra sin cortarse
- Modo compacto: las filas de gastos e historial más bajas y juntas (caben un par más sin desplazar). En el menú del icono (Tema) o con Ctrl+K "compacto"; va en la copia y a tus otros ordenadores
- En diciembre y hasta Reyes, la primera vez que abres el popup cada día caen unos copos, y los que dan con el borde de la cantidad se quedan posados un rato antes de fundirse. No tapan ningún clic, y con "reducir movimiento" no salen
- En Nochebuena y Navidad, además de la nieve, una guirnalda: la primera vez que abres el popup ese día cuelga de arriba columpiándose, las bombillas (de los colores de los viajes) se encienden de una en una y luego parpadean cada una a su ritmo, y al rato sube. No tapa ningún clic, y con "reducir movimiento" no sale
- En primavera, pétalos de cerezo: del 20 de marzo a final de abril, la primera vez que abres el popup cada día caen unos pétalos rosas que dan vueltas y se posan en las tarjetas, como la nieve en diciembre. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- En otoño, hojas de arce: del 1 de octubre al 20 de noviembre, la primera vez que abres el popup cada día caen unas cuantas, rojas, naranjas y doradas, y alguna se queda un rato encima de las tarjetas. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- Los botones principales (copiar, girar el par y apuntar) dejan un pulso al pulsarlos: un círculo que nace donde has pulsado y se apaga. Con el teclado sale del centro, y con "reducir movimiento" no sale
- En Halloween, en vez de hojas, murciélagos: el 31 de octubre, la primera vez que abres el popup, sale una luna naranja en la esquina y la cruzan murciélagos aleteando, de un lado y del otro. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- A final de noviembre, lluvia: del 21 al 30, la primera vez que abres el popup cada día aparecen gotas en el cristal; las gordas resbalan a tirones, se comen las pequeñas y dejan un reguero. Cuando escampa sale un arcoíris que se dibuja de lado a lado y se apaga. Con "reducir movimiento" no salen
- En Acción de Gracias de Estados Unidos, el cuarto jueves de noviembre, en lugar de la lluvia: abajo sale una tarta de calabaza recién hecha en su plato, con el repulgo de masa y el vapor subiendo en tres hilos, mientras caen hojas de arce, y sale "🥧 ¡Feliz Acción de Gracias!". Cada clic corta una porción, que se va con sus migas, hasta dejar el plato vacío, sin quitarle el clic a nada. Con "reducir movimiento" no sale
- La víspera y el día de Reyes, encima de la nieve, la caravana: tres camellos con sus reyes (manto de oro, granate y verde, y su corona) cruzan por abajo de izquierda a derecha detrás de la estrella con su cola. Los camellos andan de lado, con las dos patas de un costado a la vez, como de verdad. No tapa ningún clic, y con "reducir movimiento" no sale
- En Santa Lucía, el 13 de diciembre, encima de la nieve: abajo gira despacio una corona de hojas y bayas con siete velas, que se encienden una a una, y sale "🕯️ Glad Lucia! Feliz Santa Lucía". Cada clic la empuja, tumba las llamas y suelta chispas. Si cae en Janucá, como en 2028, sale solo la menorá. Con "reducir movimiento" no sale
- En Janucá, las ocho noches (va por la luna; la tabla llega a 2028), encima de la nieve: abajo sale una menorá dorada con las velas de esa noche, blancas y azules, colocadas desde la derecha. Primero prende el shamash, el de en medio, y luego enciende las demás una a una empezando por la nueva, y sale "🕎 ¡Feliz Janucá! · Noche 3 de 8" con el saludo en hebreo. Cada clic es un soplo: las llamas se tumban y tiemblan, pero no se apagan. Con "reducir movimiento" no sale
- En San Valentín, corazones en lugar de la escarcha: la primera vez que abres el popup ese día suben desde abajo como globos, meciéndose y latiendo con su pum-pum, y si les pasas el ratón por encima estallan en corazoncitos. No tapan ningún clic, y con "reducir movimiento" no salen
- En San Patricio, el 17 de marzo, tréboles en lugar de la escarcha: caen girando como hojas y se apartan del ratón, menos uno de cuatro hojas escondido entre ellos. Si lo pillas, se queda quieto, crece con un brillo dorado y sale "🍀 ¡El de cuatro hojas! Suerte". No tapan ningún clic, y con "reducir movimiento" no salen
- En Semana Santa, del Domingo de Ramos al Lunes de Pascua, en lugar de los pétalos: tres huevos pintados (a rayas, a puntos y en zigzag) asoman uno por cada borde del popup. Al pasarles el ratón, o tocándolos, tiemblan, se cascan y sale el pollito, con la cuenta encima ("🐣 2 de 3", y con el último "¡Los tres! Felices Pascuas"). A los veinte segundos se esconden. Ya cascados no tapan nada, y con "reducir movimiento" no salen
- En el fin del Ramadán y los dos días de fiesta de después (las fechas de `cd festivos`, que pueden moverse un día con la luna), en lugar de la escarcha o los pétalos: el popup anochece un poco por arriba, sale la media luna dorada por la esquina, titilan unas estrellas y bajan tres faroles fanous de cristal de colores con la llama temblando dentro, con "عيد مبارك · ¡Feliz fin del Ramadán!". No tapan ningún clic, y con "reducir movimiento" no salen
- En Holi (la fecha de `cd festivos`), en lugar de los pétalos: seis puñados de polvo de colores revientan por el popup en nubes rosas, amarillas, verdes, azules y naranjas, y el polvo fino flota y va cayendo. Mientras dura, cada clic lanza otro puñado donde pulsas, sin quitarle el clic a lo que hayas pulsado. Si cae en Semana Santa, gana Holi, que dura un día. Con "reducir movimiento" no sale
- En Songkran, el año nuevo tailandés (del 13 al 15 de abril), en lugar de los pétalos: entran chorros de pistolas de agua por los dos lados, en arco, y salpican donde caen, con una onda en el suelo y las gotas saltando. Mientras dura, cada clic es un cubo de agua donde pulsas, sin quitarle el clic a nada, y sale "💦 ¡Feliz Songkran!" con el saludo en tailandés debajo. Si cae en Semana Santa, gana el agua, que dura menos. Con "reducir movimiento" no sale
- En Nowruz, el año nuevo persa (el 20 y el 21 de marzo, que según la hora del equinoccio cae uno u otro), en lugar de los pétalos: abajo se pone el haft-sin, con el sabzeh (los brotes de trigo, que van saliendo cada uno a su tiempo, con su cinta roja), una pecera con el pez rojo dando vueltas y un jacinto morado que se abre de abajo arriba, y sale "🌱 ¡Feliz Nowruz!" con el saludo en persa. Cada clic asusta al pez: da un acelerón y suelta burbujas. Con "reducir movimiento" no sale
- En Sant Jordi, el 23 de abril, en lugar de los pétalos de cerezo: abajo se abre un libro y a su lado crece una rosa roja, primero el tallo con sus espinas, luego las hojas y al final el capullo, que se abre despacio, con la cinta de la senyera atada al tallo. Caen pétalos rojos y sale "🌹 ¡Feliz Sant Jordi! 📖". Cada clic pasa una página del libro, sin quitarle el clic a nada. Si cae en Semana Santa, gana la rosa, que dura un día. Con "reducir movimiento" no sale
- La noche de San Juan, el 23 y el 24 de junio, en lugar de las luciérnagas: abajo prende una hoguera sobre dos troncos cruzados, con las lenguas bailando cada una a su ritmo, un resplandor naranja que tiembla por el popup y pavesas que suben meciéndose y se apagan. Cada clic echa leña: el fuego crece y salta un chorro de chispas, sin quitarle el clic a nada. A los trece segundos se apaga, y con "reducir movimiento" no sale
- El 28 de junio, Día del Orgullo, en lugar de las luciérnagas: una cinta arcoíris de seis franjas se despliega de lado a lado bajo la cabecera, ondeando con sus pliegues y la punta en cola de golondrina, y se agita más donde pasas el ratón, con "🏳️‍🌈 ¡Feliz Orgullo!". No tapa ningún clic, y con "reducir movimiento" no sale
- En Tanabata, el 7 de julio, en lugar de las luciérnagas: una rama de bambú cruza por arriba con nueve tiras de papel de deseos colgando (azules, rojas, amarillas, blancas y moradas, sin repetir al lado) que se mecen cada una a su ritmo, y por detrás pasa la Vía Láctea en diagonal, titilando. Orihime y Hikoboshi, una estrella azulada y otra dorada, salen cada una de su orilla del río y se acercan hasta juntarse encima de él, y entonces sale "🎋 Esta noche se encuentran · 七夕". Cada clic es una ráfaga que empuja todas las tiras hacia el mismo lado, sin quitarle el clic a nada. Con "reducir movimiento" no sale
- En Chuseok, el Día de Acción de Gracias coreano (el de la luna llena de `cd festivos`, con el de antes y el de después), en lugar de los vilanos o las hojas: sube por la derecha una luna llena con su brillo y, dentro, el conejo de la leyenda machacando arroz en el mortero, con migas que saltan en cada golpe, y "🌕 풍성한 한가위 · ¡Feliz Chuseok!". No tapa ningún clic, y con "reducir movimiento" no sale
- El día del Año Nuevo chino y los dos siguientes, farolillos rojos en lugar de la escarcha: bajan de arriba con cuerdas de largos distintos, se balancean como un péndulo y brillan por dentro, con un "¡Feliz año del caballo!" (o del animal que toque). Las fechas van con la luna, las mismas de `cd festivos`. No tapan ningún clic, y con "reducir movimiento" no salen
- En Carnaval, del sábado al martes antes del Miércoles de Ceniza (sale de la Pascua, así que cambia cada año), serpentinas de los colores de los viajes que se desenrollan desde arriba rizándose y se mecen, con confeti cayendo por todo el popup unos diez segundos. Si coincide con San Valentín o el Año Nuevo chino, ganan esos, que son más cortos. Con "reducir movimiento" no sale
- El Día de Muertos, 1 y 2 de noviembre, en lugar de las hojas: una tira de papel picado baja bandera a bandera colgada de una cuerda (con flores, calaveras y rombos recortados, en los colores de los viajes) y se mece, mientras caen pétalos de cempasúchil naranjas y amarillos. Se va a los once segundos y no tapa ningún clic
- En Diwali y el día siguiente (las fechas de `cd festivos`, que van con la luna), en lugar de las hojas: una fila de diyas de barro se posa abajo y se encienden del centro hacia fuera, con la llama temblando cada una a su ritmo, chispitas que suben y una luz cálida desde abajo, y un "🪔 ¡Feliz Diwali!" cuando ya arden todas. Se va a los once segundos y no tapa ningún clic
- En Loy Krathong, la luna llena del duodécimo mes tailandés (va por la luna; la tabla llega a 2028), en lugar de las hojas, la lluvia o el papel picado: abajo corre un río de noche con la luna llena reflejada, y bajan por él krathongs de hoja de plátano con sus flores, su incienso y la vela encendida, cada uno cabeceando a su paso, mientras suben farolillos de papel. Cada clic echa uno nuevo al agua donde pulsas, sin quitarle el clic a nada, y sale "🪷 ¡Feliz Loy Krathong!" con el saludo en tailandés. Con "reducir movimiento" no sale
- En invierno, escarcha: del 7 de enero al 19 de marzo, la primera vez que abres el popup cada día crecen cristales de hielo desde las esquinas de las cajas, y pasando el ratón se limpian como el cristal del coche. Al rato se derriten. No tapan ningún clic, y con "reducir movimiento" no salen
- En mayo y hasta el 20 de junio, mariposas: la primera vez que abres el popup cada día entran unas cuantas por los lados (la monarca, la limonera, una azul y la de la col), aleteando y dando tumbos, y un par se posa en el borde de las cajas abriendo y cerrando las alas despacio. Si les acercas el ratón, se van. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- En verano, luciérnagas: del 21 de junio a final de agosto, la primera vez que abres el popup cada día flotan unas cuantas que se encienden y se apagan, cada una a su ritmo. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- En Midsommar, el viernes entre el 19 y el 25 de junio y el sábado siguiente, en lugar de las mariposas o las luciérnagas: abajo sale el palo de hojas y flores con sus dos aros y sus cintas, y seis ranas con corona bailan alrededor, por la canción que se baila allí. Sale "🌼 Glad midsommar!" y con cada clic saltan más alto y vuelan pétalos. Si cae en San Juan, como en 2028, sale la hoguera. Con "reducir movimiento" no sale
- El 4 de julio, en lugar de las luciérnagas: cuelgan banderines rojos, blancos y azules, y una bengala dibuja estrellas en el aire. Sale "🎇 ¡Feliz 4 de julio!". Si mueves el ratón te sigue y puedes escribir con ella, y cada clic revienta en chispas de los tres colores. Con "reducir movimiento" no sale
- En Oktoberfest, el fin de semana que se abre el primer barril (el sábado después del 15 de septiembre), en lugar de los vilanos: arriba cuelgan los rombos de Baviera, abajo se llenan dos jarras y sale "🍻 ¡O'zapft is! Feliz Oktoberfest". Cada clic es un brindis: chocan, salpican y baja la cerveza, y vacías se vuelven a llenar. Con "reducir movimiento" no sale
- En Fallas, del 15 al 19 de marzo: abajo se planta un ninot, una moneda con chistera y bigote, y suena a la vista una mascletà que va cada vez más deprisa. Luego prende, se quema de abajo arriba y se viene abajo. Cada clic es un petardo donde pulsas. El 17 es San Patricio y salen los tréboles. No tapa ningún clic, y con "reducir movimiento" no sale
- En la Tamborrada de San Sebastián, el 20 de enero, en lugar de la escarcha: abajo tocan cocineros con barriles y soldados con tambores, y sube la bandera de la ciudad. Cada clic es un redoble, con sus ondas y sus notas. No suena, no tapa ningún clic y con "reducir movimiento" no sale
- En Up Helly Aa, la fiesta vikinga de las Shetland, el último martes de enero, en lugar de la escarcha: abajo hay un barco con su vela y su dragón entre cuatro vikingos con antorchas. Cada clic tira una desde donde pulsas, y con seis arde entero, se quema la vela y cae el palo. Si no pulsas, las tiran ellos. No tapa ningún clic, y con "reducir movimiento" no sale
- En La Candelaria, el 2 de febrero, el día de los crepes en Francia, en lugar de la escarcha: abajo hay una sartén al fuego y una mano con una moneda, que es la costumbre para que no falte dinero en todo el año. Cada clic le da la vuelta al crepe, que salta hasta donde pulsas, y a las dos vueltas va al plato. No tapa ningún clic, y con "reducir movimiento" no sale
- El Día de Pi, el 14 de marzo (3/14 en inglés), en lugar de la escarcha: abajo rueda una moneda sobre una regla que mide en monedas, y al dar una vuelta entera llega justo a π. Cada clic suelta la cifra siguiente, que vuela a su sitio, hasta 50. No tapa ningún clic, y con "reducir movimiento" no sale
- El día de los barcos dragón, el 5 del quinto mes chino (en 2027, el 9 de junio): abajo sale una regata de tres barcos con su tambor. El rojo es el tuyo y cada clic es una palada: sin remar no llega, y si entra primero hay confeti. La fecha la saca del calendario chino de Chrome. No tapa ningún clic, y con "reducir movimiento" no sale
- El Día del Rey de Países Bajos, el 27 de abril (el 26 si cae en domingo), en lugar de los pétalos: abajo se levantan las casas de un canal de Ámsterdam con banderines, y pasan barcas con gente de naranja bailando. Cada clic bota una, que entra por el lado más cercano. No tapa ningún clic, y con "reducir movimiento" no sale
- El 14 de julio, la fiesta de Francia, en lugar del toro: pasan tres aviones dejando la bandera, la torre Eiffel se enciende de abajo arriba y centellea, y salen cohetes azules, blancos y rojos. Cada clic lanza uno a donde pulsas. No tapa ningún clic, y con "reducir movimiento" no sale
- En San Fermín, del 6 al 13 de julio, en lugar de las luciérnagas: vuelan pañuelos rojos y abajo corre un toro que va detrás del ratón, con su galope y su polvo. Cada clic lanza más pañuelos y lo llama hasta ahí. Sale "🐂 ¡Viva San Fermín! Gora!". El 7 es Tanabata y salen los deseos. No tapa ningún clic, y con "reducir movimiento" no sale
- En la Feria de Abril, del lunes del alumbrado al domingo (dos semanas después de Semana Santa, así que algún año cae en mayo), en lugar de los pétalos o las mariposas: abajo se levanta la portada y sus bombillas se encienden de abajo arriba, con dos tiras de farolillos. Cada clic cuelga uno más donde pulsas. No tapa ningún clic, y con "reducir movimiento" no sale
- En la Mercè, el 24 de septiembre, en lugar de los vilanos: abajo se junta la pinya y sube un castell de siete pisos, uno por clic (o solos, si no tocas nada), que tiembla más cuanto más alto. Cuando la enxaneta levanta la mano saltan papelillos, y desde ahí cada clic tira más. No tapa ningún clic, y con "reducir movimiento" no sale
- En las Perseidas, del 11 al 13 de agosto, en lugar de las luciérnagas: el popup se hace de noche, con la Vía Láctea y una tienda encendida abajo, y caen estrellas que salen todas del mismo punto, como las de verdad. Cada clic lanza una que pasa por donde pulsas, y si te pones a escribir se quita. No tapa ningún clic, y con "reducir movimiento" no sale
- En la Tomatina, el último miércoles de agosto, en lugar de las luciérnagas: vuelan tomates que se estampan contra el popup, salpican y chorrean hasta que se limpian solos. Cada clic tira uno donde pulsas. No tapa ningún clic, y con "reducir movimiento" no sale
- El 2 de agosto de 2027, el día del eclipse total que se ve en el sur de España: arriba sale el sol, la luna lo va tapando y el popup se queda a oscuras, con la corona, el anillo de diamante y las estrellas. Mientras es de noche, cada clic es una estrella fugaz. Luego vuelve la luz. No tapa ningún clic, y con "reducir movimiento" no sale
- En septiembre, vilanos: la primera vez que abres el popup cada día, unas semillas de diente de león cruzan llevadas por el aire, cabeceando, y si pasas el ratón cerca salen volando como si las soplaras. Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- En Nochevieja, antes de los fuegos, las uvas: abajo sale un reloj con doce uvas en lugar de los números. Cada clic te comes una, que vuela hasta donde pulsas, y la aguja avanza; si no tocas nada van cayendo solas. Con la última dan las doce y salen los cohetes. No tapa ningún clic, y con "reducir movimiento" no sale
- En Nochevieja y Año Nuevo, en vez de nieve, fuegos artificiales: la primera vez que abres el popup ese día suben seis cohetes de los colores de los viajes, revientan en chispas que caen y sale "¡Feliz 2027!". Tampoco tapan ningún clic, y con "reducir movimiento" no salen
- Se abre con `Ctrl+Shift+U` (en Mac, `Cmd+Shift+U`). Con clic derecho en el
  icono → **Gastos del viaje**, se abre directamente en los gastos, y desde cualquier pestaña, con `Alt+Shift+G` (`⌥⇧G`)
- Un buscador de funciones, con `Ctrl+K` (`Cmd+K` en Mac) o la lupa del pie:
  escribes "presupuesto", "tax free", "netflix" o "excel" y te lleva ahí, con
  las flechas y Enter. Busca por el principio de las palabras, sin tildes y
  en los dos idiomas, y al lado de cada una sale su atajo, si tiene. Lo que
  no se puede hacer ahora no sale: sin gastos no hay CSV que bajar. También
  se le pregunta a los gastos del viaje: "taxis en Kioto", "comida ayer" o
  "cuánto en efectivo hoy", y arriba del todo sale "🔎 3 gastos: 40,00 EUR".
  Entiende el tramo por su nombre, hoy y ayer, tarjeta o efectivo, y el
  plural ("taxis" encuentra el "Taxi"). Con Enter abre los gastos con la lupa
  puesta
- Convertir desde `Ctrl+K`: escribes "20 usd a jpy", "1500 jpy" o "20 dólares a libras" y la primera fila es el resultado ("💱 20,00 USD = 3.239,00 JPY"); con Enter se pone en el popup. Entiende lo mismo que `cd` en la barra, pero solo si nombras alguna divisa: un número suelto sigue siendo buscar en los gastos
- Atajos dentro del popup: `S` da la vuelta al par, `I` a la tasa de arriba, `C` copia, `T` copia la tasa ("1 EUR = 1,1253 USD"; con Shift, al revés), `Y` copia el resultado con su símbolo ("42,79 $"; con Shift, la frase: "38,90 € = 42,79 $"), `D` y `A` abren
  los desplegables, `G` los gastos, `U` apunta la cantidad en ellos (con Shift, en efectivo), `/` busca en ellos, `E` cambia entre tarjeta y efectivo, `V` abre la lista de viajes, `N` empieza uno nuevo, `P` dividir la cuenta, `B` la balanza, `R` las últimas conversiones, `O` el modo discreto, `M` cambia el periodo del gráfico, `X` baja los gastos en CSV (con Shift, los de todos los viajes), `W` copia el resumen del viaje para WhatsApp, `J` copia el total del viaje ("Japón: 40,46 EUR en 3 días"; con Shift, lo de hoy: "Japón, hoy: 42,00 EUR en 3 gastos"), `Q` el último gasto ("Cena · 27,60 EUR (4.500,00 JPY)"; con Shift, el más caro del viaje), `K` la chuleta (con Shift, la imprime), `L` las otras divisas, `F` fija el par que tienes puesto, `Z` (o `Cmd+Z`, `Ctrl+Z`) deshace lo último que
  has quitado de los gastos y del `1` al `6` cambian de pestaña, y el `0` pone la cantidad en 1, para ver la tasa. Si estás escribiendo en
  un campo, con `Alt` delante (`⌥` en Mac). En la cantidad, `↑` y `↓` suben o
  bajan 1, y con Shift, 10. La rueda del ratón hace lo mismo, con el cursor puesto en ella. Con
  Alt, por diez o entre diez: de 50 a 500. Y `Esc` la vacía; con ella vacía, otro `Esc` cierra el popup Con `?` salen todos
- La ayuda de los atajos (`?`) empieza con un teclado dibujado: las teclas que hacen algo, en latón, se encienden una detrás de otra. Pasando por una, o pulsándola de verdad, se hunde, dice qué hace (y con Shift) y se marca su fila en la lista, sin hacerlo. El teclado se queda arriba al bajar por la lista
- En el panel lateral de Chrome, con el botón que hay al lado del nombre: se
  queda abierto mientras miras otras pestañas, para ir apuntando gastos o
  comparando precios sin que se cierre a cada clic. Ocupa el alto entero, así
  que la cartera enseña más gastos, y lo que apuntes desde la barra (`cd + 20
  taxi`) o la copia de seguridad aparece en él sin tener que cerrarlo
- Tiene modo claro y oscuro, según cómo tengas el sistema
- Al cambiar de claro a oscuro desde el menú del icono, el tema nuevo se extiende en círculo desde esa esquina en lo que tengas abierto: el panel lateral o cualquier página de la extensión
- En español o en inglés, según el idioma de Chrome o el que elijas con clic
  derecho en el icono → **Idioma**. En inglés los números van a la inglesa
  (1,084.70), pero si escribes "12,50" también lo entiende
- Si algo falla te dice qué ha pasado, no se queda en blanco
## Lo que pide

Pide lo justo: guardar tus preferencias, hablar con la API de las tasas, una
alarma para refrescar el icono y mirar los avisos cada hora, mandar las
notificaciones de esos avisos, de los del presupuesto, del recordatorio de la
noche y de los gastos apuntados desde la barra, abrirse en el panel lateral y, para lo del clic derecho, el menú y poner la
tarjeta en la pestaña en la que estás.
Esto último solo pasa cuando pulsas **Convertir**, **Convertir los precios de
la página** o el atajo; no lee ninguna web por su cuenta, y por eso Chrome no avisa de nada al instalarla. No hay analítica ni
seguimiento de ningún tipo.

En Mac, para ver los avisos Chrome necesita permiso para mandar notificaciones
(Ajustes del Sistema → Notificaciones → Google Chrome).

En las páginas donde Chrome no deja meter nada (las de `chrome://`, la Web Store
o el visor de PDF) se abre el popup con la cantidad ya puesta.
