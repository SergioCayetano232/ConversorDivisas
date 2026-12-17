// La lógica que no toca la pantalla, separada para poder probarla con node.
// Está partida por temas en logica/. En el navegador cada página carga los
// trozos con sus <script>, uno detrás de otro; este archivo es la puerta de los
// tests, y el navegador no lo carga.

// El orden importa: los de abajo usan al cargar cosas de los de arriba.
const TROZOS = ["divisas", "conversor", "alli", "leer", "gastos", "viajes", "presupuesto", "copiar", "medidas", "avisos", "datos", "web", "mapa"];

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// En el navegador textos.js y tema.js ya van cargados delante; aquí hay que pedirlos.
if (typeof tr === "undefined") Object.assign(globalThis, require("./comun/textos.js"));
if (typeof leerTema === "undefined") Object.assign(globalThis, require("./comun/tema.js"));

// Igual que los <script>: todos en el mismo ámbito, para que se vean entre ellos
// sin tener que exportarse nada unos a otros.
for (const trozo of TROZOS) {
  const archivo = path.join(__dirname, "logica", `${trozo}.js`);
  vm.runInThisContext(fs.readFileSync(archivo, "utf8"), { filename: archivo });
}

// Lo que usan los tests. En el navegador no hace falta exportar nada: todo está
// en el ámbito global, y así no hay que montar un build.
module.exports = {
  CAMAS, leerCama, textoCama, PAPELES, leerPapel, textoPapel,
  leerSujetador, textoSujetador,
  PLANTAS, leerPlanta, textoPlanta,
  dorsoTarjeta,
  FUMAR, leerFumar, textoFumar, MULTAS, leerMultas, textoMultas, TIMOS, leerTimos, textoTimos,
  PEAJES, leerPeaje, textoPeaje, ALERGENOS, FRASE_ALERGIA, leerAlergia, frasesAlergia, textoAlergia,
  cuadritosTasa, textoCuadrito,
  reciboDelDia, barrasRecibo,
  MAPA_DIVISAS, MAPA_ANCHO, MAPA_FILAS, puntoDelMapa, mapaPasaporte,
  REGALO, leerRegalo, textoRegalo,
  MESA, leerMesa, textoMesa,
  SALUDO, leerSaludo, textoSaludo,
  GESTOS, leerGestos, textoGestos,
  BANO, leerBano, textoBano,
  TEMPLO, leerTemplo, textoTemplo,
  DEDOS, leerDedos, textoDedos,
  huellaVuelo, textoHuella, tituloHuella, VUELO_MINIMO_KM,
  METRO, leerMetro, textoMetro,
  TEMPORADA, leerTemporada, temporadaDelViaje, textoTemporada, nubeDelViaje,
  ALCOHOL, leerAlcohol, textoAlcohol,
  BARRAS_EMBARQUE, barrasEmbarque, divisaDelDestino,
  MEDICINAS, leerMedicina, textoMedicina,
  TASA_TURISTICA, leerTasaTuristica, textoTasaTuristica,
  OFERTA_MAX, leerOferta, nombreOferta, textoOferta, FILAS_TECLADO, filasTeclado, CON_SHIFT,
  datosTarjeta, anadidoConvertido, piezasGrafico,
  preguntaOjo, OJO_CLAVADO, OJO_CERCA, notaOjo, rachaOjo,
  NOTA_MAX, limpiarNota, cambiarNota,
  esFijo, delDiaADia, marcarFijo,
  numeroBanco, fechaBanco, leerCsvBanco, conceptoBanco, tasaDeEseDia, gastosDelBanco, cargoEnDivisa, comisionReal, textoComisionReal,
  TAX_FREE, taxFree,
  tasaLegible, RACHA_TASA_MINIMA, rachaTasa, textoRachaTasa, DIVISAS_BCE, DIVISAS_MERCADO, esDeMercado, parDeMercado, urlTasa, urlTasaDia, urlSerie, urlsTodas, aFormatoV1, juntarTasas, pedirTodas,
  CURRENCIES, isValidCode, nombreDe, parseAmount, isoLocal, hoy, sumarDiasIso, mesVecino, rejillaMes, mesConDias, moverDiaIso, isFresh, tasaRenovada,
  COORDENADAS, solDelDia, leerSol, textoSol, RODILLO_MAX, rodillo, PANEL_MAX, panelSalidas, MICROTEXTO_LARGO, microtexto, COLORES_BANDERA, manchasBandera, luminancia, contraste, AURORA_CONTRASTE, mezclarHex, legibleSobre, auroraBandera,
  evaluar, completar, leerImporte, UNIDADES, quitarUnidad, nombreUnidad, porUnidadMetrica, esOperacion, pasoCantidad, pasoPorDiez, RUEDA_PASO, pasosRueda, cifraCompleta, decimalesConversion, cifraConversion, leerCantidad,
  normalizar, filtrarDivisas, filtrarOpciones, trozosCoincidencia, buildPaths, marcasDeAnio, PUNTOS_TRANSFORMAR, remuestrear, curvaEnMedio, startDateFor, tipoDeFallo, errorMessageFor,
  RECIENTES_MAX, FIJOS_MAX, apuntarReciente, fijarReciente, leerRecientes, recientesVisibles,
  RANGOS, RANGO_POR_DEFECTO, leerRango, siguienteRango, coordenadas, alturaEn, MOMENTO_UMBRAL, momento, textoMomento,
  medirTramo, diasEntre, textoTramo, rebasarSerie, cambiosComparados, fechaHaceUnAnio, HACE_ANIO_PERIODOS, alinearAnioPasado, textoHaceUnAnio, trazoConHuecos, SEMANAS_MINIMAS, mejorDiaSemana, ABANICO_MINIMO, abanicoTasa, textoAbanico, nombreDiaSemana, textoDiaSemana, indiceCercano, extremos, fechaCorta, largoEnPantalla, recorridoEnPantalla,
  FOTOGRAMAS_MONEDA, vueltaMoneda,
  leerNumero, divisaDe, DOMINIOS, divisaDeLaWeb, leerSeleccion, sumarSeleccion, leerSoltado, notaDeSuma, leerCobro, COBRO_RARO, analizarCobro, textoCobro, destinoPara, leerPegado, leerPegadoSuelto, leerColumna, leerFechaReserva, leerReserva, cuentaDeColumna, columnaConvertida, curvaDelAviso, tocaNieve, tocaPetalos, crearPetalos, PETALO_TONOS, tocaFuegos, anioQueEntra, crearCohetes, chispasDe, crearCopos, dondeSePosa, buscarPrecios, precioEntero, precioBajoElRaton, leerOmnibox, leerMezcla, textoMezcla, precioUnidadBarra, leerGastoBarra, leerDictado, leerConversionDicha, gastoDeBarra, gastoDeTarjeta, escaparXml,
  divisaDeIdioma, parPorIdioma, banderaDe, banderaDivisa, LUGAR_DIVISA, proyectar, giroGlobo, reticulaGlobo,
  HISTORIAL_MAX, leerHistorial, FIJADAS_MAX, ordenarHistorial, fijarConversion, vaciarHistorial, ultimaConversion, gruposHistorial, apuntarConversion, quitarConversion, haceCuanto, ultimoDeHoy, textoParaCopiar, fraseParaCopiar, conversionParaCopiar, gastoParaCopiar, ultimoGasto, gastoMasCaro, totalParaCopiar, hoyParaCopiar, simboloDe, textoConSimbolo, fraseConSimbolo,
  celdaCsv, csvHistorial, csvGastos, tablaGastos, csvViajes, csvGrafico,
  GASTOS_MAX, CONCEPTO_MAX, crearGasto, leerPropinaGasto, propinasDelViaje, devolverSuelto, deshacerEdicion, fraseEdicion, leerGastos, esDevolucion, devolucionDe, apuntarGasto, NOCHES_MAX, repartirCentimos, repartirNoches, repartoPorDias, apuntarNoches, quitarGasto, cambiarConcepto, cambiarImporte, puedeCobrado, margenCobrado, cobradoDeVerdad, partirPago, apuntarPartido, VALES, valorarGasto, loQueValio, cambiarDia, buscarGastos, etiquetasDe, etiquetasDelViaje, trozosEtiquetas, diaDicho, diaAlFinal, leerDiaBusqueda, textoFiltroDia, preguntarGastos, textoPregunta, trozosResaltados, leerImporteBusqueda, pasaImporte, textoFiltroImporte, repetirGasto, devolverGasto, devolverTodos, sumarPorDivisa, gastosPorDia, CALOR_SEMANAS, CALOR_NIVELES, calendarioCalor, huecoEntre, cifraEnMarcha, categoriaDelDia, pesoDeLosDias, ordenarPorImporte, masCarosDelDia, pesoDeLosGastos, RARO_VECES, mediana, gastoRaro, REPETIDO_MS, gastoRepetido, mediaPorDia, DIAS_POR_MES, COMO_EN_CASA, comparaConCasa, textoCasa, categoriasAlDia, mediaPorGasto, comisionesPagadas, cambioDelViaje, cifraCambio, textoCambio, pagadoEnEfectivo, ahorroEnEfectivo,
  RETIRADAS_MAX, leerRetiradas, crearRetirada, leerCajeroGratis, ponerCajeroGratis, inicioDelPeriodo, gratisDelMes, pasaDelGratis, cambioDelCajero, sobreElBce, alCambioDelCajero, apuntarRetirada, quitarRetirada, efectivoQueda, retiradasEnSerie, resumenRetiradas, EFECTIVO_VENTANA, hastaCuandoEfectivo, textoHastaCuando, EFECTIVO_POCO, tonoEfectivo, redondoDeCajero, cuantoSacar, loQueSobra, gastadoHoy, nombreDia,
  CATEGORIAS, CATEGORIA_POR_DEFECTO, CATEGORIAS_PROPIAS_MAX, NOMBRE_CATEGORIA_MAX, esCategoria, leerCategoriasPropias, ponerCategoriasPropias, todasCategorias, nombreCategoria, emojiCategoria, crearCategoriaPropia, quitarCategoriaPropia, sinCategoria, adivinarCategoria, ejemplosDeGasto, PAGOS, PAGO_POR_DEFECTO, leerPago, comisionDelPago, desglose, conceptosUsados, conceptosFrecuentes, completarConcepto,
  EMOJI_CATEGORIA, destacados, resumenParaCompartir, trozosWhatsapp, FINDE_MINIMO, findeContraSemana, ESTRELLA_MINIMO, conceptoEstrella, INDICE_MAX, indiceCafe,
  TARJETAS_MAX, NOMBRE_TARJETA_MAX, anadirTarjeta, leerTarjetas, quitarTarjeta, tarjetaActual, siguientePago, mejorTarjeta,
  paradasTarjeta, textoParada, aniosConGastos, datosAnio, COPIA_APP, COPIA_VERSION, CLAVES_COPIA, CLAVES_SYNC, limpiarSync, cambiosSync, mezclaInicial, limpiarCopia, crearCopia, leerCopia, COPIAS_AUTO_MAX, leerCopiasAuto, tocaCopiaAuto, apuntarCopiaAuto, textoCopiaAuto, resumenCopia, frenteAFrente, textoFrente, cobrosDelMes, VENTANILLAS_MAX, VENTANILLA_DIAS, leerVentanillas, ponerVentanilla, compararVentanillas, COPIA_CADA_DIAS, PAPELERA_DIAS, PAPELERA_MAX, leerPapelera, tirarAPapelera, limpiarPapelera, recuperarGasto, diasEnPapelera, apuntadoEn, estadoCopia, textoEstadoCopia,
  leerCsvGrupo, gastosDelGrupo, categoriaDeGrupo,
  crearPaquete, leerPaquete, quienEsQuien, mapaValido, gastosParaJuntar, juntarGastos,
  puedeSerDeEmpresa, pasarAEmpresa, sacarDeEmpresa, notaDeGastos, diarioDelViaje, galeriaTiques, ANIMOS, EMOJI_ANIMO, leerAnimosDia, siguienteAnimo, gastoSegunAnimo, semanasDelViaje,
  AVISO_MEJOR_DIAS, techoDeSerie, crearAvisoMejor, ponerTechos,
  presupuestoSugerido, leerMarca, marcarPresupuesto, CAMBIO_MARCA_MINIMO, cambioDesdeMarca, textoCambioMarca, PARTES_VALIDAS, leerPartes, partesDe, repartirPorPartes, textoParte,
  VIAJES_MAX, NOMBRE_VIAJE_MAX, trozosBarraDia, PLANEADAS_MAX, leerPlaneadas, crearPlaneada, planeadaDeTarjeta, apuntarPlaneada, quitarPlaneada, comprarPlaneada, valorPlaneadas, TAX_FREE_CERCA, taxFreePlaneada, LOGROS, GRUPO_MINIMO, medidasViajero, logrosViajero, logrosNuevos, NOTA_DIA_MAX, leerNotasDia, LIBRETA_MAX, LIBRETA_LINEAS, leerLibreta, lineasLibreta, wifiDeLibreta, abrirDeLibreta, textoQRWifi, ponerNotaDia, leerViajes, leerPersonas, porPersona, consumoGente, leerPagador, leerGente, ponerNombre, leerEstancias, ponerEstancia, entranEnGasto, nombrePersona, inicialPersona, cuentasViaje, PROXIMA_MINIMO, quienPagaLaProxima, frasePago, COBRO_GASTOS_MAX, mensajeCobro, COMO_PAGAR_MAX, leerComoPagar, lineaDePago, enlaceDePago, leerEntre, entreDe, fraseEntre, cambiarEntre, leerSaldados, saldarPago, pagoAMedias, avancePago, quitarSaldado, fraseSaldado, hayOtrosPagadores, BOTE, esDelBote, BOTE_MAX, leerBote, ponerEnBote, quitarDelBote, aportesPorPersona, llenadoBote, NOMBRE_PERSONA_MAX, compararViajes, alMismoDia, textoMismoDia, viajeConTasasDeHoy, DIAS_ANTES_DE_CAMBIAR, cambioAntes, AHORRO_MINIMO, ahorroCambiandoAntes, textoCambioAntes, VIAJE_HOY_IGUAL, textoViajeHoy, COLORES_VIAJE, leerColorViaje, colorLibre, siguienteColor, viajeActivo, ARCHIVADOS_MAX, archivarViaje, desarchivarViaje, borrarArchivado, ordenarViajes, moverViajePaso, devolverViaje, devolverArchivado, fraseViajeBorrado, todosLosViajes, crearViaje, nombreCopia, nombreDeDestino, rutaViaje, duplicarViaje, renombrarViaje, elegirViaje, borrarViaje, moverGasto, buscarEnOtros, deshacerDeBarra, cambiarViaje, TRAMOS_MAX, NOMBRE_TRAMO_MAX, leerTramos, ponerTramo, quitarTramo, topeTramo, tramoDelDia, divisaDelTramo, resumenTramos, curvaPresupuesto, FRANJAS, HORAS_MINIMO, horaFiable, porFranja, PENDIENTES_MAX, leerPendientes, crearPendiente, cambiarVence, pendientesPorFecha, tocaPagar, tonoVence, textoVence, PENDIENTE_HORA, tocaPendientes, avisadosPendientes, mensajePendientes, apuntarPendiente, quitarPendiente, totalPendiente, exposicionPendientes, textoExposicion, pagarPendiente, resumenViaje, archivoGastos, plegarIcs, eventosDelViaje, calendarioViaje, archivoCalendario,
  diasHasta, leerPresupuesto, leerTopes, PRESUPUESTO_JUSTO, estadoPresupuesto, frasesPresupuesto, estadoTopes, alDiaAlli, inicioDelViaje, diaDelViaje, cuentaAtras, textoCuentaAtras, destinoDelViaje, antesDeSalir, JETLAG_MINIMO, planJetLag, textoJetLag, leerListo, marcarListo, progresoMaleta, COSAS_MIAS_MAX, COSA_MIA_LARGO, leerCosasMias, apuntarCosasMias, marcarCosaMia, quitarCosaMia, huchaViaje, loDeHoy, COLORES_ARO, aroDelIcono, FOTOGRAMAS_ARO, pasosDelAro, CELEBRADOS_MAX, leerCelebrados, anadirCelebrado, viajeParaCelebrar, textoCelebrar, RACHA_MINIMA, rachaPresupuesto, hastaCuandoLlega, previsionViaje, DIAS_DE_MAS_MAX, diasDeMas, textoDiasDeMas, PREVISION_JUSTA, textoPrevision, loQueSeLleva, presupuestoEnTarjeta, textoPresupuestoTarjeta, redondearDias,
  EXTRAS_MAX, EXTRAS_POR_DEFECTO, leerExtras, anadirExtra, quitarExtra, moverExtra, moverExtraPaso,
  extrasVisibles, disponiblesParaAnadir, convertirExtras, semanaDe, trazoMini, CHULETA, escalaChuleta, chuleta, TRUCO_TOLERANCIA, trucoDeCabeza, textoTruco, tituloTruco, chuletaParaCompartir, extrasParaCompartir,
  urlImpresion, leerImpresion, chuletaParaImprimir,
  COMISION_MAX, COMISIONES_RAPIDAS, leerComision, leerPorcentaje, conComision,
  IMPUESTO_MAX, IMPUESTOS_RAPIDOS, leerImpuesto, leerImpuestoEscrito, loQuePagas,
  COMPARAR_IGUAL, compararPrecios, inclinacion, leerTamano, compararTamanos, efectivoParaTraer, cajonDeDivisas, traerEfectivo, quitarRetiradaDeViajes, deCadaDia, semanaDelViaje, tocaSemana, mensajeSemana, FOTO_LADO, medidasFoto, fotosSinGasto, tiquesDeCopia, restoReedSolomon, formatoQR, versionQR, bytesDeDatosQR, codigoQR, svgQR, QR_VERSION_MAX, resumenParaQR, ZONAS, desfase, esNoche, momentoDelDia, cieloAlli, horaAlli, SIGLAS_ZONA, leerHoraZona, convertirHoraZona, textoHoraZona, textoDiferencia, relojDe, tituloHoraAlli, leerCafe, enCafes, textoCafes, HORAS_JORNADA, enHoras, textoHoras, trabajoDelViaje,
  PROPINAS_RAPIDAS, PROPINA_HABITUAL, propinaHabitual, leerPropina, textoPropina, leerDividir, textoDividir, ENCHUFES, leerEnchufe, enchufeDe, PATAS, escenaEnchufe, textoEnchufe, EMERGENCIAS, leerEmergencias, textoEmergencias, AGUA, leerAgua, textoAgua, POR_LA_IZQUIERDA, CARNE_EUROPEO, leerConducir, textoConducir, IDIOMA_DE_DIVISA, paraDecir, FRASE_REGATEO, paraEnsenar, VOCES_DE_BROMA, elegirVoz, PREFIJOS, leerPrefijo, textoPrefijo, FRASES, leerGracias, textoGracias, IVA, leerIva, textoIva, PAGO_ALLI, CAJERO_NOTA, leerCajero, textoCajero, leerLlegar, textoLlegar, VISADOS, leerVisado, textoVisado, ROAMING, leerRoaming, ADUANA, leerAduana, textoAduana, textoRoaming, CON_TSE, leerSanitaria, textoSanitaria, APPS_TAXI, leerTaxi, textoTaxi, REGATEO, leerRegatear, textoRegatear, FESTIVOS, FESTIVOS_LUNA, pascuaOrtodoxa, fechaFestivo, festivosProximos, leerFestivos, textoFestivos, HORARIOS, leerHorario, textoHorario, PROPINA_MAX, PERSONAS_MAX, CUENTA_POR_DEFECTO, leerCuenta, HISTORIAL_BUSCAR_DESDE, filtrarHistorial, ventanaMediaMovil, mediaMovil, lecturaMediaMovil, sonGemelos, conceptosGemelos, juntarConceptos, deshacerConceptos, viajesEnSerie, FORMAS_SELLO, sellosPasaporte, resumenPasaporte, SELLOS_IMAGEN, rejillaSellos, selloNuevo, repartoHabitual, topesSugeridos, deCadaTarjeta, recuerdoDeHoy, textoRecuerdo, repartirPorPlatos, alternarVarios, rangoVarios, resumenVarios, recategorizarVarios, deshacerCategorias, quitarVarios, devolverVarios, moverVarios, platosParaCompartir, redondoHaciaArriba, repartirCuenta, cuentaParaCompartir, gastoDeLaCuenta, BILLETES, leerBilletes, textoBilletes, ARCHIVAR_HORA, ARCHIVAR_DIAS, tocaArchivar, mensajeArchivar, MONEDAS, REDONDEO_EFECTIVO, leerMonedas, textoMonedas, PAGOS_MAX, pagosPosibles, vuelta, vueltaEnBilletes, pagoJusto,
  MARGENES, tasaOfrecida, analizarCambio,
  domingoDePascua, hayTasaEl, tasaVieja, textoTasaVieja, horaBce, textoActualizado, proximaTasa, avanceHastaProxima, textoProximaTasa,
  FECHA_MINIMA, fechaLarga, fechaValida, diaDelGrafico, mesesAtras, FECHAS_RAPIDAS, leerFecha, cambioDesde, notaDiaHabil,
  leerFechaBarra, resumenFechaBarra, radioOnda, sitioRotulo, sitioLista, vueloMoneda, SONIDOS, VIBRACIONES, SONIDO_VOLUMEN, SONIDO_VOLUMEN_MAX, notasDe, LADEO_MAX, ladeoPostal, medidasTarjeta, MATASELLOS_LARGO, matasellos, ondasMatasellos, sentidoAnio, MICROTEXTO_TARJETA, billeteTarjeta, semillaDivisa, rosetaBillete, DESLIZAR_MIN, umbralDeslizar, tirarGasto, quitarAlSoltar, repetirAlSoltar, APLASTE_ALTO, APLASTE_ANCHO, aplaste, textoInsignia, cambioDiario, sentidoDe, cambioDelDia, textoCambioDia, ULTIMA_VEZ_MINIMO, desdeLaUltimaVez, ultimoVisto, tituloInsignia, tituloHoy, leerGrados, convertirGrados, textoGrados, leerGas, convertirGas, textoGas, leerDistancia, convertirDistancia, textoDistancia, leerRitmo, convertirRitmo, textoRitmo, leerPeso, convertirPeso, textoPeso, leerOnzas, convertirOnzas, textoOnzas, leerOnzasTroy, convertirOnzasTroy, textoOnzasTroy, leerAltura, convertirAltura, textoAltura, leerVelocidad, convertirVelocidad, textoVelocidad, leerVolumen, convertirVolumen, textoVolumen, leerLongitud, convertirLongitud, textoLongitud, leerSuperficie, convertirSuperficie, textoSuperficie, leerMillasCuadradas, convertirMillasCuadradas, textoMillasCuadradas, leerYardasCuadradas, convertirYardasCuadradas, textoYardasCuadradas, leerPulgadasCuadradas, convertirPulgadasCuadradas, textoPulgadasCuadradas, leerConsumo, convertirConsumo, textoConsumo, GASOLINA_CONSUMO, leerGasolina, cuentaGasolina, textoGasolina, leerElectrico, convertirElectrico, textoElectrico, leerPresion, convertirPresion, textoPresion, leerTazas, convertirTazas, textoTazas, TAZA_DE, leerTazaDe, textoTazaDe, leerCucharadas, convertirCucharadas, textoCucharadas, leerSticks, convertirSticks, textoSticks, leerYardas, convertirYardas, textoYardas, leerStone, convertirStone, textoStone, leerLibrasYOnzas, convertirLibrasYOnzas, textoLibrasYOnzas, leerOnzasLiquidas, convertirOnzasLiquidas, textoOnzasLiquidas, leerPintas, convertirPintas, textoPintas, leerGills, convertirGills, textoGills, leerCuartos, convertirCuartos, textoCuartos, leerNudos, convertirNudos, textoNudos, leerMetrosPorSegundo, convertirMetrosPorSegundo, textoMetrosPorSegundo, leerMillasNauticas, convertirMillasNauticas, textoMillasNauticas, leerBrazas, convertirBrazas, textoBrazas, leerLeguas, convertirLeguas, textoLeguas, leerManos, convertirManos, textoManos, leerFurlongs, convertirFurlongs, textoFurlongs, leerChains, convertirChains, textoChains, leerRods, convertirRods, textoRods, leerJin, convertirJin, textoJin, leerTsubo, convertirTsubo, textoTsubo, leerJo, convertirJo, textoJo, leerLakh, convertirLakh, textoLakh, leerTola, convertirTola, textoTola, leerTael, convertirTael, textoTael, leerMach, convertirMach, textoMach, leerThou, convertirThou, textoThou, leerGramaje, convertirGramaje, textoGramaje, leerMomme, convertirMomme, textoMomme, leerPood, convertirPood, textoPood, leerVersta, convertirVersta, textoVersta, leerAnioLuz, convertirAnioLuz, textoAnioLuz, leerAcrePie, convertirAcrePie, textoAcrePie, leerBigha, convertirBigha, textoBigha, leerMu, convertirMu, textoMu, leerMaund, convertirMaund, textoMaund, leerPicul, convertirPicul, textoPicul, leerShaku, convertirShaku, textoShaku, leerTalla, convertirTalla, textoTalla, leerAnillo, convertirAnillo, textoAnillo, CAMISAS, leerCamisa, textoCamisa, ROPA, TRAJES, leerRopa, textoRopa, leerMah, convertirMah, textoMah, leerMbps, convertirMbps, textoMbps, leerGlucosa, convertirGlucosa, textoGlucosa, leerGo, convertirGo, textoGo, leerVara, convertirVara, textoVara, leerManzana, convertirManzana, textoManzana, leerRi, convertirRi, textoRi, leerDram, convertirDram, textoDram, leerFanega, convertirFanega, textoFanega, leerCodo, convertirCodo, textoCodo, leerAcres, convertirAcres, textoAcres, leerArpent, convertirArpent, textoArpent, leerCalorias, convertirCalorias, textoCalorias, leerPotencia, convertirPotencia, textoPotencia, leerBtu, convertirBtu, textoBtu, leerTherms, convertirTherms, textoTherms, leerInHg, convertirInHg, textoInHg, leerPiesCubicos, convertirPiesCubicos, textoPiesCubicos, leerYardasCubicas, convertirYardasCubicas, textoYardasCubicas, leerQuilates, convertirQuilates, textoQuilates, leerGrains, convertirGrains, textoGrains, leerPennyweight, convertirPennyweight, textoPennyweight, leerCwt, convertirCwt, textoCwt, leerCuerdas, convertirCuerdas, textoCuerdas, leerBushels, convertirBushels, textoBushels, leerPecks, convertirPecks, textoPecks, leerPulgadasCubicas, convertirPulgadasCubicas, textoPulgadasCubicas, leerBarriles, convertirBarriles, textoBarriles, leerParMotor, convertirParMotor, textoParMotor, leerToneladasCortas, convertirToneladasCortas, textoToneladasCortas, esHoyBarra, resumenHoyBarra, esAyerBarra, resumenAyerBarra, esAnteayerBarra, resumenAnteayerBarra, esSemanaBarra, resumenSemanaBarra, esMesBarra, resumenMesBarra, esTodosBarra, resumenTodosBarra, esViajeBarra, resumenViajeBarra, esCaroBarra, resumenCaroBarra, leerBuscarBarra, resumenBuscarBarra, esDeudasBarra, resumenDeudasBarra, esTasaBarra, resumenTasaBarra, lineaTasa,
  SUSCRIPCIONES_MAX, NOMBRE_SUSCRIPCION_MAX, PERIODOS_SUSCRIPCION, SUSCRIPCION_IGUAL, SUSCRIPCION_ENTRE_MAX, tuParte, crearSuscripcion, leerSuscripciones, ponerSuscripcion, cambiarSuscripcion, fichasSuscripciones, quitarSuscripcion, pausarSuscripcion, tuDivisa, cuentaSuscripciones, proximoCobro, pagadoSuscripcion, reglaCobro, calendarioSuscripciones, enPrueba, PRUEBA_AVISO_DIAS, RENUEVA_AVISO_DIAS, SUSCRIPCION_HORA, tocaCobrar, avisadosCobros, mensajeCobros,
  AVISOS_MAX, AVISO_PCT_MAX, conCaducidad, quitarCaducados, textoHasta, sentidoAviso, crearAviso, leerPorcentajeAviso, crearAvisoPorcentaje, crearCompra, leerAvisos, avisoCumplido, repartirAvisos, mensajeAviso, faltaParaAviso, avisosEnGrafico, SALTADOS_MAX, apuntarSaltados, leerSaltados, textoSaltado, cercaniaAviso, textoFalta,
  nivelPresupuesto, avisosPresupuesto, mensajePresupuesto, FESTIVOS_ESPANA, festivosDeCasa, vacacionesDelViaje,
  RECORDATORIO_HORA, RECORDATORIO_HORAS, leerHoraRecordatorio, viajesSinApuntar, tocaRecordar, mensajeRecordatorio, TAX_FREE_HORA, tocaTaxFree, mensajeTaxFree, DEUDAS_HORA, DEUDAS_DIAS, tocaDeudas, mensajeDeudas,
  ATAJOS, atajoPara, textoAtajo, FUNCIONES, FUNCIONES_MAX, buscarFunciones,
  esPanel, cambioDeFuera, MEDIDAS, medidaDeSeleccion, fechaAmbigua, textoFechaAmbigua,
  numeroDePrecio, precioDeLaPagina, precioComoTexto,
  AVISO_TARJETA_BAJA, maximoSugerido, avisoDesdeTarjeta,
  leerDivisaCasa, tocaBienvenida, parDeBienvenida, atajosDeBienvenida, DEMO_CANTIDAD, divisaDeEjemplo, demoDeBienvenida,
  NOVEDADES, compararVersiones, novedadesDesde, versionVistaAlInstalar,
  GUARDADO_DIAS, webDe, crearGuardado, leerGuardado, esElGuardado, compararConGuardado, textoGuardado, VISTOS_DIAS, VISTOS_MAX, paginaVista, apuntarVisto, cambioDesdeVisto, textoVisto,
  PPA_ANIO, PPA, PPA_EURO, NIVEL_IGUAL, paisDePrecios, PAIS_DE_ZONA, paisDeZona, cambioDePais, mensajeCambioDePais, IVA_UE, UMBRAL_ARANCEL, paisIva, compraDeFuera, textoCompraDeFuera, nivelDePrecios, nivelFrente, RINDE_MAX, dondeRindeMas, nombrePais, textoNivel,
  KONAMI, pasoKonami,
  ROSCO_HUECO, arcosRosco, DEUDAS_MAX, dibujoDeudas,
  calorAnio, leerTopeAnio, cuentaDelAnio,
  contarCartera, cuadrarCartera, gastoSinApuntar, SUBIDA_SUSCRIPCION, subidasSuscripciones, mensajeSubidas,
  avisosTopes, mensajeTope, CAMBIAR_ANTES_DIAS, porMirarCambio, cambiarAntes, mensajeCambiarAntes,
  TRANQUILOS_MAX, leerTranquilos, cambiarTranquilos, marcarTranquilo, diasDelHueco, tranquilosDelHueco,
  TASAS_PROPIAS_MAX, leerTasasPropias, tasaPropia, quitarTasaPropia, ponerTasaPropia, apartePropia, textoTasaPropia,
};
module.exports.TROZOS = TROZOS;
