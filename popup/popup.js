// El de Chrome de entrada; init() lo cambia por el que hayas elegido en el menú
// del icono antes de pintar nada.
const idiomaDeChrome = chrome.i18n?.getUILanguage?.() ?? navigator.language;
ponerIdioma(idiomaPara(idiomaDeChrome));



const el = {
  form: document.getElementById("converter-form"),
  amount: document.getElementById("amount"),
  amountDivisa: document.getElementById("amount-divisa"),
  calculo: document.getElementById("calculo"),
  from: document.getElementById("from"),
  to: document.getElementById("to"),
  swap: document.getElementById("swap"),
  result: document.getElementById("result"),
  resultCode: document.getElementById("result-code"),
  resultRodillo: document.getElementById("result-rodillo"),
  copiar: document.getElementById("copiar"),
  copiarTexto: document.getElementById("copiar-texto"),
  resultBox: document.querySelector(".result"),
  resultMeta: document.getElementById("result-meta"),
  rateLine: document.getElementById("rate-line"),
  cambioDia: document.getElementById("cambio-dia"),
  columnaCopiar: document.getElementById("columna-copiar"),
  copiado: document.getElementById("copiado"),
  columnaCopiarTexto: document.getElementById("columna-copiar-texto"),
  rachaTasa: document.getElementById("racha-tasa"),
  rachaTasaFlechas: document.getElementById("racha-tasa-flechas"),
  rachaTasaTexto: document.getElementById("racha-tasa-texto"),
  marcaTasa: document.getElementById("marca-tasa"),
  tasaPropia: document.getElementById("tasa-propia"),
  tasaVieja: document.getElementById("tasa-vieja"),
  tasaViejaTexto: document.getElementById("tasa-vieja-texto"),
  amountError: document.getElementById("amount-error"),
  updated: document.getElementById("updated"),
  status: document.getElementById("status"),
  error: document.getElementById("error"),
  errorMessage: document.getElementById("error-message"),
  retry: document.getElementById("retry"),
  trend: document.getElementById("trend"),
  trendControles: document.getElementById("trend-controles"),
  vistas: document.getElementById("vistas"),
  botonesVista: document.querySelectorAll(".vista"),
  suscripciones: document.getElementById("suscripciones"),
  rinde: document.getElementById("rinde"),
  rindeLista: document.getElementById("rinde-lista"),
  rindePie: document.getElementById("rinde-pie"),
  suscripcionesMes: document.getElementById("suscripciones-mes"),
  suscripcionesTira: document.getElementById("suscripciones-tira"),
  suscripcionesQueda: document.getElementById("suscripciones-queda"),
  suscripcionesTotal: document.getElementById("suscripciones-total"),
  suscripcionesLista: document.getElementById("suscripciones-lista"),
  suscripcionesForm: document.getElementById("suscripciones-form"),
  suscripcionesAnadir: document.getElementById("suscripciones-anadir"),
  suscripcionesNombre: document.getElementById("suscripciones-nombre"),
  suscripcionesImporte: document.getElementById("suscripciones-importe"),
  suscripcionesDivisa: document.getElementById("suscripciones-divisa"),
  suscripcionesPeriodo: document.getElementById("suscripciones-periodo"),
  suscripcionesEntre: document.getElementById("suscripciones-entre"),
  suscripcionesAlta: document.getElementById("suscripciones-alta"),
  suscripcionesRegalo: document.getElementById("suscripciones-regalo"),
  suscripcionesViaje: document.getElementById("suscripciones-viaje"),
  suscripcionesPruebaFila: document.getElementById("suscripciones-prueba-fila"),
  suscripcionesPrueba: document.getElementById("suscripciones-prueba"),
  suscripcionesBalanza: document.getElementById("suscripciones-balanza"),
  suscripcionesAnual: document.getElementById("suscripciones-anual"),
  suscripcionesAnualQue: document.getElementById("suscripciones-anual-que"),
  suscripcionesAnualPrecio: document.getElementById("suscripciones-anual-precio"),
  suscripcionesAnualDivisa: document.getElementById("suscripciones-anual-divisa"),
  suscripcionesAnualMeses: document.getElementById("suscripciones-anual-meses"),
  suscripcionesAnualVeredicto: document.getElementById("suscripciones-anual-veredicto"),
  suscripcionesNota: document.getElementById("suscripciones-nota"),
  suscripcionesAbrir: document.getElementById("suscripciones-abrir"),
  cobrosAnioAbrir: document.getElementById("cobros-anio-abrir"),
  cobrosAnio: document.getElementById("cobros-anio"),
  cobrosAnioMeses: document.getElementById("cobros-anio-meses"),
  cobrosAnioTexto: document.getElementById("cobros-anio-texto"),
  suscripcionesCalendario: document.getElementById("suscripciones-calendario"),
  suscripcionesCerrar: document.getElementById("suscripciones-cerrar"),
  extras: document.getElementById("extras"),
  rejilla: document.getElementById("extras-rejilla"),
  bandeja: document.getElementById("bandeja"),
  bandejaOpciones: document.getElementById("bandeja-opciones"),
  bandejaCerrar: document.getElementById("bandeja-cerrar"),
  avisos: document.getElementById("avisos"),
  avisoForm: document.getElementById("aviso-form"),
  avisoModo: document.getElementById("aviso-modo"),
  avisoSentido: document.getElementById("aviso-sentido"),
  avisoUmbral: document.getElementById("aviso-umbral"),
  avisoCodigo: document.getElementById("aviso-codigo"),
  avisoBoton: document.getElementById("aviso-boton"),
  avisosLista: document.getElementById("avisos-lista"),
  avisoNota: document.getElementById("aviso-nota"),
  chuleta: document.getElementById("chuleta"),
  cinta: document.getElementById("cinta"),
  cintaPista: document.getElementById("cinta-pista"),
  sueles: document.getElementById("sueles"),
  suelesTitulo: document.getElementById("sueles-titulo"),
  suelesLista: document.getElementById("sueles-lista"),
  fecha: document.getElementById("fecha"),
  fechaCampo: document.getElementById("fecha-campo"),
  fechaRapidas: document.getElementById("fecha-rapidas"),
  fechaValor: document.getElementById("fecha-valor"),
  fechaTasa: document.getElementById("fecha-tasa"),
  fechaHoy: document.getElementById("fecha-hoy"),
  fechaCambio: document.getElementById("fecha-cambio"),
  timo: document.getElementById("timo"),
  timoOferta: document.getElementById("timo-oferta"),
  timoDe: document.getElementById("timo-de"),
  timoA: document.getElementById("timo-a"),
  timoCampo: document.getElementById("timo-campo"),
  timoFija: document.getElementById("timo-fija"),
  avisoHasta: document.getElementById("aviso-hasta"),
  avisoFecha: document.getElementById("aviso-fecha"),
  timoVeredicto: document.getElementById("timo-veredicto"),
  timoPerdida: document.getElementById("timo-perdida"),
  timoMargen: document.getElementById("timo-margen"),
  timoNota: document.getElementById("timo-nota"),
  ventanilla: document.getElementById("ventanilla"),
  ventanillaNombre: document.getElementById("ventanilla-nombre"),
  ventanillaGuardar: document.getElementById("ventanilla-guardar"),
  ventanillas: document.getElementById("ventanillas"),
  timoUsar: document.getElementById("timo-usar"),
  abrirHistorial: document.getElementById("abrir-historial"),
  abrirGastos: document.getElementById("abrir-gastos"),
  abrirCuenta: document.getElementById("abrir-cuenta"),
  cuenta: document.getElementById("cuenta"),
  comparar: document.getElementById("comparar"),
  abrirComparar: document.getElementById("abrir-comparar"),
  compararCerrar: document.getElementById("comparar-cerrar"),
  compararBrazo: document.getElementById("comparar-brazo"),
  compararPlatoAlli: document.getElementById("comparar-plato-alli"),
  compararPlatoAqui: document.getElementById("comparar-plato-aqui"),
  compararLadoAlli: document.getElementById("comparar-lado-alli"),
  compararLadoAqui: document.getElementById("comparar-lado-aqui"),
  compararAlli: document.getElementById("comparar-alli"),
  compararAlliNota: document.getElementById("comparar-alli-nota"),
  compararCampo: document.getElementById("comparar-campo"),
  compararCodigo: document.getElementById("comparar-codigo"),
  compararVeredicto: document.getElementById("comparar-veredicto"),
  compararModos: document.getElementById("comparar-modos"),
  compararSitios: document.getElementById("comparar-sitios"),
  compararTamanos: document.getElementById("comparar-tamanos"),
  compararLadoA: document.getElementById("comparar-lado-a"),
  compararLadoB: document.getElementById("comparar-lado-b"),
  compararPrecioA: document.getElementById("comparar-precio-a"),
  compararPrecioB: document.getElementById("comparar-precio-b"),
  compararTamanoA: document.getElementById("comparar-tamano-a"),
  compararTamanoB: document.getElementById("comparar-tamano-b"),
  compararPorA: document.getElementById("comparar-por-a"),
  compararPorB: document.getElementById("comparar-por-b"),
  compararPorANota: document.getElementById("comparar-por-a-nota"),
  compararPorBNota: document.getElementById("comparar-por-b-nota"),
  cuentaCerrar: document.getElementById("cuenta-cerrar"),
  cuentaCompartir: document.getElementById("cuenta-compartir"),
  cuentaEtiqueta: document.getElementById("cuenta-etiqueta"),
  cuentaCifra: document.getElementById("cuenta-cifra"),
  cuentaTuyo: document.getElementById("cuenta-tuyo"),
  cuentaRedondear: document.getElementById("cuenta-redondear"),
  cuentaPropinas: document.getElementById("cuenta-propinas"),
  cuentaCampo: document.getElementById("cuenta-campo"),
  cuentaHabitual: document.getElementById("cuenta-habitual"),
  cuentaMenos: document.getElementById("cuenta-menos"),
  cuentaMas: document.getElementById("cuenta-mas"),
  cuentaN: document.getElementById("cuenta-n"),
  cuentaGente: document.getElementById("cuenta-gente"),
  cuentaModos: document.getElementById("cuenta-modos"),
  viajesPasaporte: document.getElementById("viajes-pasaporte"),
  presupuestoTopesSugeridos: document.getElementById("presupuesto-topes-sugeridos"),
  tarjetasViaje: document.getElementById("tarjetas-viaje"),
  tarjetasViajeBarra: document.getElementById("tarjetas-viaje-barra"),
  tarjetasViajeLista: document.getElementById("tarjetas-viaje-lista"),
  tarjetasViajeBarata: document.getElementById("tarjetas-viaje-barata"),
  saldo: document.getElementById("saldo"),
  saldoLinea: document.getElementById("saldo-linea"),
  saldoQuitar: document.getElementById("saldo-quitar"),
  saldoBarra: document.getElementById("saldo-barra"),
  saldoForm: document.getElementById("saldo-form"),
  saldoCantidad: document.getElementById("saldo-cantidad"),
  saldoDivisa: document.getElementById("saldo-divisa"),
  saldoCargar: document.getElementById("saldo-cargar"),
  recuerdo: document.getElementById("recuerdo"),
  recuerdoAbrir: document.getElementById("recuerdo-abrir"),
  recuerdoBandera: document.getElementById("recuerdo-bandera"),
  recuerdoFecha: document.getElementById("recuerdo-fecha"),
  recuerdoTitulo: document.getElementById("recuerdo-titulo"),
  recuerdoDetalle: document.getElementById("recuerdo-detalle"),
  recuerdoCerrar: document.getElementById("recuerdo-cerrar"),
  elegirAbrir: document.getElementById("elegir-abrir"),
  elegir: document.getElementById("elegir"),
  elegirMenu: document.getElementById("elegir-menu"),
  elegirCuenta: document.getElementById("elegir-cuenta"),
  elegirTodos: document.getElementById("elegir-todos"),
  elegirCategoria: document.getElementById("elegir-categoria"),
  elegirMover: document.getElementById("elegir-mover"),
  elegirQuitar: document.getElementById("elegir-quitar"),
  elegirSalir: document.getElementById("elegir-salir"),
  cuentaPlatos: document.getElementById("cuenta-platos"),
  cuentaComun: document.getElementById("cuenta-comun"),
  cuentaPie: document.getElementById("cuenta-pie"),
  cuentaJusto: document.getElementById("cuenta-justo"),
  cuentaJustoBilletes: document.getElementById("cuenta-justo-billetes"),
  cuentaPago: document.getElementById("cuenta-pago"),
  cuentaBilletes: document.getElementById("cuenta-billetes"),
  cuentaVuelta: document.getElementById("cuenta-vuelta"),
  cuentaApuntar: document.getElementById("cuenta-apuntar"),
  cuentaApuntarCifra: document.getElementById("cuenta-apuntar-cifra"),
  gastosCuenta: document.getElementById("gastos-cuenta"),
  gastosTitulo: document.getElementById("gastos-titulo"),
  viajePuntos: document.getElementById("viaje-puntos"),
  viaje: document.getElementById("viaje"),
  viajes: document.getElementById("viajes"),
  cajero: document.getElementById("cajero"),
  cajeroCuentas: document.getElementById("cajero-cuentas"),
  cajeroDeclarar: document.getElementById("cajero-declarar"),
  cartera: document.getElementById("cartera"),
  carteraBilletes: document.getElementById("cartera-billetes"),
  carteraSuelto: document.getElementById("cartera-suelto"),
  carteraDivisa: document.getElementById("cartera-divisa"),
  carteraLlevas: document.getElementById("cartera-llevas"),
  carteraEstado: document.getElementById("cartera-estado"),
  carteraApuntar: document.getElementById("cartera-apuntar"),
  carteraCerrar: document.getElementById("cartera-cerrar"),
  cajeroForm: document.getElementById("cajero-form"),
  cajeroCantidad: document.getElementById("cajero-cantidad"),
  cajeroCoste: document.getElementById("cajero-coste"),
  cajeroEn: document.getElementById("cajero-en"),
  cajeroDivisa: document.getElementById("cajero-divisa"),
  cajeroSugerencia: document.getElementById("cajero-sugerencia"),
  cajeroAntes: document.getElementById("cajero-antes"),
  antesVer: document.getElementById("antes-ver"),
  antesForm: document.getElementById("antes-form"),
  antesCampo: document.getElementById("antes-campo"),
  antesDivisa: document.getElementById("antes-divisa"),
  antesPlan: document.getElementById("antes-plan"),
  antesMedia: document.getElementById("antes-media"),
  antesProximo: document.getElementById("antes-proximo"),
  cajeroTraer: document.getElementById("cajero-traer"),
  cajeroGratisVer: document.getElementById("cajero-gratis-ver"),
  cajeroGratisForm: document.getElementById("cajero-gratis-form"),
  cajeroGratisNombre: document.getElementById("cajero-gratis-nombre"),
  cajeroGratisCampo: document.getElementById("cajero-gratis-campo"),
  cajeroGratisEn: document.getElementById("cajero-gratis-en"),
  cajeroGratisDia: document.getElementById("cajero-gratis-dia"),
  cajeroGratisAviso: document.getElementById("cajero-gratis-aviso"),
  cajeroDiarioVer: document.getElementById("cajero-diario-ver"),
  cajeroDiarioForm: document.getElementById("cajero-diario-form"),
  cajeroDiarioNombre: document.getElementById("cajero-diario-nombre"),
  cajeroDiarioCampo: document.getElementById("cajero-diario-campo"),
  cajeroDiarioEn: document.getElementById("cajero-diario-en"),
  cajeroDiarioAviso: document.getElementById("cajero-diario-aviso"),
  gastosPersonas: document.getElementById("gastos-personas"),
  gastosDatos: document.getElementById("gastos-datos"),
  gastosMas: document.getElementById("gastos-mas"),
  personasMenos: document.getElementById("personas-menos"),
  personasN: document.getElementById("personas-n"),
  personasMas: document.getElementById("personas-mas"),
  personasCabeza: document.getElementById("personas-cabeza"),
  gente: document.getElementById("gente"),
  genteLista: document.getElementById("gente-lista"),
  gentePagos: document.getElementById("gente-pagos"),
  genteDeudas: document.getElementById("gente-deudas"),
  parejas: document.getElementById("parejas"),
  parejasCaras: document.getElementById("parejas-caras"),
  genteProxima: document.getElementById("gente-proxima"),
  genteProximaTexto: document.getElementById("gente-proxima-texto"),
  gastosTramo: document.getElementById("gastos-tramo"),
  gastosPendiente: document.getElementById("gastos-pendiente"),
  gastosPlaneadas: document.getElementById("gastos-planeadas"),
  gastosLibreta: document.getElementById("gastos-libreta"),
  libreta: document.getElementById("libreta"),
  libretaEditar: document.getElementById("libreta-editar"),
  libretaLista: document.getElementById("libreta-lista"),
  libretaTexto: document.getElementById("libreta-texto"),
  libretaNota: document.getElementById("libreta-nota"),
  planeadas: document.getElementById("planeadas"),
  planeadasLista: document.getElementById("planeadas-lista"),
  pesoLinea: document.getElementById("peso-linea"),
  pesoBarra: document.getElementById("peso-barra"),
  pesoForm: document.getElementById("peso-form"),
  pesoCampo: document.getElementById("peso-campo"),
  regalosResumen: document.getElementById("regalos-resumen"),
  regalosLista: document.getElementById("regalos-lista"),
  regalosForm: document.getElementById("regalos-form"),
  regalosPara: document.getElementById("regalos-para"),
  regalosTope: document.getElementById("regalos-tope"),
  regalosDivisa: document.getElementById("regalos-divisa"),
  planeadasTotal: document.getElementById("planeadas-total"),
  planeadasForm: document.getElementById("planeadas-form"),
  planeadasConcepto: document.getElementById("planeadas-concepto"),
  planeadasCantidad: document.getElementById("planeadas-cantidad"),
  planeadasDivisa: document.getElementById("planeadas-divisa"),
  gastosEmpresa: document.getElementById("gastos-empresa"),
  empresa: document.getElementById("empresa"),
  empresaLista: document.getElementById("empresa-lista"),
  empresaTotal: document.getElementById("empresa-total"),
  dietaLinea: document.getElementById("dieta-linea"),
  dietaTexto: document.getElementById("dieta-texto"),
  dietaVeredicto: document.getElementById("dieta-veredicto"),
  dietaCampo: document.getElementById("dieta-campo"),
  dietaPlatos: document.getElementById("dieta-platos"),
  empresaTodo: document.getElementById("empresa-todo"),
  empresaCsv: document.getElementById("empresa-csv"),
  empresaImprimir: document.getElementById("empresa-imprimir"),
  pendientes: document.getElementById("pendientes"),
  pendientesLista: document.getElementById("pendientes-lista"),
  pendientesRiesgo: document.getElementById("pendientes-riesgo"),
  pendientesHoy: document.getElementById("pendientes-hoy"),
  pendientesBaila: document.getElementById("pendientes-baila"),
  pendientesForm: document.getElementById("pendientes-form"),
  pendientesConcepto: document.getElementById("pendientes-concepto"),
  pendientesCantidad: document.getElementById("pendientes-cantidad"),
  pendientesDivisa: document.getElementById("pendientes-divisa"),
  pendientesVence: document.getElementById("pendientes-vence"),
  presupuestoPendiente: document.getElementById("presupuesto-pendiente"),
  gastosRetenido: document.getElementById("gastos-retenido"),
  retenciones: document.getElementById("retenciones"),
  retencionesLista: document.getElementById("retenciones-lista"),
  retencionesForm: document.getElementById("retenciones-form"),
  retencionesConcepto: document.getElementById("retenciones-concepto"),
  retencionesCantidad: document.getElementById("retenciones-cantidad"),
  retencionesDivisa: document.getElementById("retenciones-divisa"),
  retencionesNota: document.getElementById("retenciones-nota"),
  gastosPorCobrar: document.getElementById("gastos-porcobrar"),
  porCobrar: document.getElementById("porcobrar"),
  porCobrarLista: document.getElementById("porcobrar-lista"),
  porCobrarForm: document.getElementById("porcobrar-form"),
  porCobrarConcepto: document.getElementById("porcobrar-concepto"),
  porCobrarCantidad: document.getElementById("porcobrar-cantidad"),
  porCobrarDivisa: document.getElementById("porcobrar-divisa"),
  porCobrarVence: document.getElementById("porcobrar-vence"),
  ensayoAbrir: document.getElementById("ensayo-abrir"),
  ensayo: document.getElementById("ensayo"),
  ensayoTexto: document.getElementById("ensayo-texto"),
  ensayoBarra: document.getElementById("ensayo-barra"),
  ensayoCifra: document.getElementById("ensayo-cifra"),
  ensayoAntes: document.getElementById("ensayo-antes"),
  ensayoRitmo: document.getElementById("ensayo-ritmo"),
  curvaAbrir: document.getElementById("curva-abrir"),
  etiquetas: document.getElementById("etiquetas"),
  calor: document.getElementById("calor"),
  calorAbrir: document.getElementById("calor-abrir"),
  calorSemana: document.getElementById("calor-semana"),
  calorRejilla: document.getElementById("calor-rejilla"),
  calorPie: document.getElementById("calor-pie"),
  maleta: document.getElementById("maleta"),
  maletaAbrir: document.getElementById("maleta-abrir"),
  maletaCuenta: document.getElementById("maleta-cuenta"),
  maletaTitulo: document.getElementById("maleta-titulo"),
  maletaLista: document.getElementById("maleta-lista"),
  maletaEnchufe: document.getElementById("maleta-enchufe"),
  maletaPie: document.getElementById("maleta-pie"),
  maletaImprimir: document.getElementById("maleta-imprimir"),
  maletaForm: document.getElementById("maleta-form"),
  maletaCampo: document.getElementById("maleta-campo"),
  horas: document.getElementById("horas"),
  horasFrase: document.getElementById("horas-frase"),
  horasBarras: document.getElementById("horas-barras"),
  horasNota: document.getElementById("horas-nota"),
  curva: document.getElementById("curva"),
  curvaLienzo: document.getElementById("curva-lienzo"),
  curvaSvg: document.getElementById("curva-svg"),
  curvaTip: document.getElementById("curva-tip"),
  curvaDesde: document.getElementById("curva-desde"),
  curvaHasta: document.getElementById("curva-hasta"),
  curvaTexto: document.getElementById("curva-texto"),
  curvaClavePrevision: document.getElementById("curva-clave-prevision"),
  tramos: document.getElementById("tramos"),
  tramosLista: document.getElementById("tramos-lista"),
  tramosForm: document.getElementById("tramos-form"),
  tramosNombre: document.getElementById("tramos-nombre"),
  tramosDesde: document.getElementById("tramos-desde"),
  tramosDivisa: document.getElementById("tramos-divisa"),
  genteDevuelto: document.getElementById("gente-devuelto"),
  bote: document.getElementById("bote"),
  boteTarro: document.getElementById("bote-tarro"),
  boteQueda: document.getElementById("bote-queda"),
  boteDe: document.getElementById("bote-de"),
  boteCantidad: document.getElementById("bote-cantidad"),
  boteCaras: document.getElementById("bote-caras"),
  boteTodos: document.getElementById("bote-todos"),
  comoPagar: document.getElementById("como-pagar"),
  cajeroLista: document.getElementById("cajero-lista"),
  viajesLista: document.getElementById("viajes-lista"),
  viajesDeshacer: document.getElementById("viajes-deshacer"),
  viajesDeshacerTexto: document.getElementById("viajes-deshacer-texto"),
  viajesDeshacerBoton: document.getElementById("viajes-deshacer-boton"),
  viajesDeshacerTiempo: document.getElementById("viajes-deshacer-tiempo"),
  viajesNuevo: document.getElementById("viajes-nuevo"),
  viajesNombre: document.getElementById("viajes-nombre"),
  viajesDuplicar: document.getElementById("viajes-duplicar"),
  viajesTarjeta: document.getElementById("viajes-tarjeta"),
  viajesCalendario: document.getElementById("viajes-calendario"),
  viajesDiario: document.getElementById("viajes-diario"),
  viajesLleno: document.getElementById("viajes-lleno"),
  viajesArchivo: document.getElementById("viajes-archivo"),
  viajesAbrirArchivo: document.getElementById("viajes-abrir-archivo"),
  viajesArchivados: document.getElementById("viajes-archivados"),
  viajesIndice: document.getElementById("viajes-indice"),
  viajesAbrirIndice: document.getElementById("viajes-abrir-indice"),
  viajesIndiceLista: document.getElementById("viajes-indice-lista"),
  viajesFrente: document.getElementById("viajes-frente"),
  viajesAbrirFrente: document.getElementById("viajes-abrir-frente"),
  viajesFrenteCuerpo: document.getElementById("viajes-frente-cuerpo"),
  frenteA: document.getElementById("frente-a"),
  frenteB: document.getElementById("frente-b"),
  frenteMediaA: document.getElementById("frente-media-a"),
  frenteMediaB: document.getElementById("frente-media-b"),
  frenteDiasA: document.getElementById("frente-dias-a"),
  frenteDiasB: document.getElementById("frente-dias-b"),
  frenteFilas: document.getElementById("frente-filas"),
  frentePie: document.getElementById("frente-pie"),
  viajesCajon: document.getElementById("viajes-cajon"),
  viajesAbrirCajon: document.getElementById("viajes-abrir-cajon"),
  viajesCajonCuerpo: document.getElementById("viajes-cajon-cuerpo"),
  viajesCajonLista: document.getElementById("viajes-cajon-lista"),
  viajesCajonPie: document.getElementById("viajes-cajon-pie"),
  viajesDeudas: document.getElementById("viajes-deudas"),
  viajesAbrirDeudas: document.getElementById("viajes-abrir-deudas"),
  viajesDeudasCuerpo: document.getElementById("viajes-deudas-cuerpo"),
  viajesDeudasLista: document.getElementById("viajes-deudas-lista"),
  viajesPie: document.getElementById("viajes-pie"),
  viajesCsv: document.getElementById("viajes-csv"),
  viajesAnio: document.getElementById("viajes-anio"),
  viajesAnual: document.getElementById("viajes-anual"),
  wasap: document.getElementById("gastos-wasap"),
  wasapTexto: document.getElementById("gastos-wasap-texto"),
  wasapHora: document.getElementById("gastos-wasap-hora"),
  anualLinea: document.getElementById("anual-linea"),
  anualTexto: document.getElementById("anual-texto"),
  anualQueda: document.getElementById("anual-queda"),
  anualCampo: document.getElementById("anual-campo"),
  anualBarra: document.getElementById("anual-barra"),
  viajesVacas: document.getElementById("viajes-vacas"),
  vacasLinea: document.getElementById("vacas-linea"),
  vacasTexto: document.getElementById("vacas-texto"),
  vacasQueda: document.getElementById("vacas-queda"),
  vacasCampo: document.getElementById("vacas-campo"),
  vacasDias: document.getElementById("vacas-dias"),
  gastos: document.getElementById("gastos"),
  gastosVaciar: document.getElementById("gastos-vaciar"),
  gastosSuma: document.getElementById("gastos-suma"),
  gastosN: document.getElementById("gastos-n"),
  gastosMedia: document.getElementById("gastos-media"),
  gastosComisiones: document.getElementById("gastos-comisiones"),
  gastosCambio: document.getElementById("gastos-cambio"),
  gastosAhorro: document.getElementById("gastos-ahorro"),
  gastosTaxFree: document.getElementById("gastos-taxfree"),
  gastosPropinas: document.getElementById("gastos-propinas"),
  gastosVuelo: document.getElementById("gastos-vuelo"),
  gastosNube: document.getElementById("gastos-nube"),
  gastosTrabajo: document.getElementById("gastos-trabajo"),
  gastosVacaciones: document.getElementById("gastos-vacaciones"),
  gastosEfectivo: document.getElementById("gastos-efectivo"),
  gastosGastarlo: document.getElementById("gastos-gastarlo"),
  gastosForm: document.getElementById("gastos-form"),
  gastosConcepto: document.getElementById("gastos-concepto"),
  gastosVoz: document.getElementById("gastos-voz"),
  gastosPago: document.getElementById("gastos-pago"),
  gastosMejor: document.getElementById("gastos-mejor"),
  tarjetasLista: document.getElementById("tarjetas-lista"),
  tarjetasForm: document.getElementById("tarjetas-form"),
  tarjetasNombre: document.getElementById("tarjetas-nombre"),
  tarjetasPct: document.getElementById("tarjetas-pct"),
  tarjetasDevuelve: document.getElementById("tarjetas-devuelve"),
  gastosPagador: document.getElementById("gastos-pagador"),
  presupuestoEsto: document.getElementById("presupuesto-esto"),
  presupuestoEstoTexto: document.getElementById("presupuesto-esto-texto"),
  gastosSugerencia: document.getElementById("gastos-sugerencia"),
  gastosApuntar: document.getElementById("gastos-apuntar"),
  gastosRaro: document.getElementById("gastos-raro"),
  cadaDia: document.getElementById("cada-dia"),
  gastosFrecuentes: document.getElementById("gastos-frecuentes"),
  tique: document.getElementById("tique"),
  tiqueTitulo: document.getElementById("tique-titulo"),
  tiqueImagen: document.getElementById("tique-imagen"),
  tiqueCambiar: document.getElementById("tique-cambiar"),
  tiqueQuitar: document.getElementById("tique-quitar"),
  tiqueCerrar: document.getElementById("tique-cerrar"),
  papeleraAbrir: document.getElementById("papelera-abrir"),
  papeleraCuantos: document.getElementById("papelera-cuantos"),
  papelera: document.getElementById("papelera"),
  papeleraTitulo: document.getElementById("papelera-titulo"),
  papeleraCerrar: document.getElementById("papelera-cerrar"),
  papeleraNota: document.getElementById("papelera-nota"),
  papeleraLista: document.getElementById("papelera-lista"),
  papeleraVaciar: document.getElementById("papelera-vaciar"),
  papeleraTodos: document.getElementById("papelera-todos"),
  galeriaAbrir: document.getElementById("galeria-abrir"),
  galeriaCuantos: document.getElementById("galeria-cuantos"),
  galeria: document.getElementById("galeria"),
  galeriaTitulo: document.getElementById("galeria-titulo"),
  galeriaCerrar: document.getElementById("galeria-cerrar"),
  galeriaFalta: document.getElementById("galeria-falta"),
  galeriaFotos: document.getElementById("galeria-fotos"),
  tiqueArchivo: document.getElementById("tique-archivo"),
  cadaDiaChips: document.getElementById("cada-dia-chips"),
  cadaDiaCerrar: document.getElementById("cada-dia-cerrar"),
  gemelos: document.getElementById("gemelos"),
  selloNuevo: document.getElementById("sello-nuevo"),
  selloNuevoBoton: document.getElementById("sello-nuevo-boton"),
  selloNuevoBandera: document.getElementById("sello-nuevo-bandera"),
  selloNuevoTexto: document.getElementById("sello-nuevo-texto"),
  gemelosTexto: document.getElementById("gemelos-texto"),
  gemelosJuntar: document.getElementById("gemelos-juntar"),
  gemelosNo: document.getElementById("gemelos-no"),
  gastosLista: document.getElementById("gastos-lista"),
  gastosVacio: document.getElementById("gastos-vacio"),
  gastosEjemplos: document.getElementById("gastos-ejemplos"),
  gastosCerrar: document.getElementById("gastos-cerrar"),
  gastosCategoria: document.getElementById("gastos-categoria"),
  categorias: document.getElementById("categorias"),
  desglose: document.getElementById("desglose"),
  buscar: document.getElementById("buscar"),
  buscarAbrir: document.getElementById("buscar-abrir"),
  gastosOrdenar: document.getElementById("gastos-ordenar"),
  gastosDiscreto: document.getElementById("gastos-discreto"),
  buscarCampo: document.getElementById("buscar-campo"),
  otros: document.getElementById("otros"),
  otrosLista: document.getElementById("otros-lista"),
  buscarTotal: document.getElementById("buscar-total"),
  buscarImporte: document.getElementById("buscar-importe"),
  presupuesto: document.getElementById("presupuesto"),
  presupuestoAnadir: document.getElementById("presupuesto-anadir"),
  presupuestoVer: document.getElementById("presupuesto-ver"),
  presupuestoLleno: document.getElementById("presupuesto-lleno"),
  presupuestoRitmo: document.getElementById("presupuesto-ritmo"),
  presupuestoHoy: document.getElementById("presupuesto-hoy"),
  presupuestoDia: document.getElementById("presupuesto-dia"),
  presupuestoRacha: document.getElementById("presupuesto-racha"),
  hoy: document.getElementById("hoy"),
  noches: document.getElementById("noches"),
  nochesNombre: document.getElementById("noches-nombre"),
  nochesMenos: document.getElementById("noches-menos"),
  nochesMas: document.getElementById("noches-mas"),
  nochesN: document.getElementById("noches-n"),
  nochesLunas: document.getElementById("noches-lunas"),
  nochesCada: document.getElementById("noches-cada"),
  hoyLleno: document.getElementById("hoy-lleno"),
  presupuestoTexto: document.getElementById("presupuesto-texto"),
  presupuestoHucha: document.getElementById("presupuesto-hucha"),
  presupuestoCambio: document.getElementById("presupuesto-cambio"),
  presupuestoDeMas: document.getElementById("presupuesto-de-mas"),
  presupuestoAlli: document.getElementById("presupuesto-alli"),
  presupuestoForm: document.getElementById("presupuesto-form"),
  presupuestoImporte: document.getElementById("presupuesto-importe"),
  presupuestoCodigo: document.getElementById("presupuesto-codigo"),
  presupuestoHasta: document.getElementById("presupuesto-hasta"),
  presupuestoDesde: document.getElementById("presupuesto-desde"),
  presupuestoQuitar: document.getElementById("presupuesto-quitar"),
  presupuestoSugerido: document.getElementById("presupuesto-sugerido"),
  presupuestoTopes: document.getElementById("presupuesto-topes"),
  historialCuenta: document.getElementById("historial-cuenta"),
  historial: document.getElementById("historial"),
  historialLista: document.getElementById("historial-lista"),
  historialVacio: document.getElementById("historial-vacio"),
  historialBuscar: document.getElementById("historial-buscar"),
  historialBuscarCampo: document.getElementById("historial-buscar-campo"),
  historialHallados: document.getElementById("historial-hallados"),
  historialNada: document.getElementById("historial-nada"),
  historialBorrar: document.getElementById("historial-borrar"),
  historialCsv: document.getElementById("historial-csv"),
  gastosCsv: document.getElementById("gastos-csv"),
  gastosTabla: document.getElementById("gastos-tabla"),
  gastosCompartir: document.getElementById("gastos-compartir"),
  gastosQr: document.getElementById("gastos-qr"),
  qr: document.getElementById("qr"),
  qrTitulo: document.getElementById("qr-titulo"),
  qrCodigo: document.getElementById("qr-codigo"),
  qrPista: document.getElementById("qr-pista"),
  qrCerrar: document.getElementById("qr-cerrar"),
  sueltoDeshacer: document.getElementById("suelto-deshacer"),
  sueltoDeshacerTexto: document.getElementById("suelto-deshacer-texto"),
  sueltoDeshacerBoton: document.getElementById("suelto-deshacer-boton"),
  sueltoDeshacerTiempo: document.getElementById("suelto-deshacer-tiempo"),
  deshacer: document.getElementById("gastos-deshacer"),
  deshacerTexto: document.getElementById("gastos-deshacer-texto"),
  deshacerBoton: document.getElementById("gastos-deshacer-boton"),
  deshacerTiempo: document.getElementById("gastos-deshacer-tiempo"),
  comision: document.getElementById("comision"),
  panelComision: document.getElementById("panel-comision"),
  comisionPct: document.getElementById("comision-pct"),
  comisionTotal: document.getElementById("comision-total"),
  comisionImp: document.getElementById("comision-imp"),
  impuestoRapidas: document.getElementById("impuesto-rapidas"),
  impuestoCampo: document.getElementById("impuesto-campo"),
  cafeCampo: document.getElementById("cafe-campo"),
  cafeDivisa: document.getElementById("cafe-divisa"),
  resultCafes: document.getElementById("result-cafes"),
  sueldoCampo: document.getElementById("sueldo-campo"),
  gastosCasa: document.getElementById("gastos-casa"),
  gastosCasaCampo: document.getElementById("gastos-casa-campo"),
  sueldoDivisa: document.getElementById("sueldo-divisa"),
  resultHoras: document.getElementById("result-horas"),
  resultPistas: document.getElementById("result-pistas"),
  alli: document.getElementById("alli"),
  alliLuna: document.getElementById("alli-luna"),
  alliHora: document.getElementById("alli-hora"),
  burbuja: document.getElementById("comision-burbuja"),
  burbujaDentro: document.getElementById("comision-dentro"),
  comisionRapidas: document.getElementById("comision-rapidas"),
  comisionCampo: document.getElementById("comision-campo"),
  chuletaTabla: document.getElementById("chuleta-tabla"),
  chuletaCompartir: document.getElementById("chuleta-compartir"),
  chuletaTruco: document.getElementById("chuleta-truco"),
  extrasCompartir: document.getElementById("extras-compartir"),
  chuletaImprimir: document.getElementById("chuleta-imprimir"),
  chuletaFondo: document.getElementById("chuleta-fondo"),
  ojo: document.getElementById("ojo"),
  ojoPregunta: document.getElementById("ojo-pregunta"),
  ojoRacha: document.getElementById("ojo-racha"),
  ojoCampo: document.getElementById("ojo-campo"),
  ojoCodigo: document.getElementById("ojo-codigo"),
  ojoVer: document.getElementById("ojo-ver"),
  ojoNota: document.getElementById("ojo-nota"),
  semana: document.getElementById("trend-semana"),
  semanaBarras: document.getElementById("semana-barras"),
  semanaTexto: document.getElementById("semana-texto"),
  mesTasa: document.getElementById("trend-mes"),
  mesTasaBarras: document.getElementById("mes-tasa-barras"),
  mesTasaTexto: document.getElementById("mes-tasa-texto"),
  decir: document.getElementById("decir"),
  oir: document.getElementById("oir"),
  ensenar: document.getElementById("ensenar"),
  ensenarAbrir: document.getElementById("ensenar-abrir"),
  ensenarPrecio: document.getElementById("ensenar-precio"),
  ensenarFrase: document.getElementById("ensenar-frase"),
  ensenarTuyo: document.getElementById("ensenar-tuyo"),
  cuadritos: document.getElementById("trend-cuadritos"),
  cuadritosCuenta: document.getElementById("cuadritos-cuenta"),
  cuadritosRejilla: document.getElementById("cuadritos-rejilla"),
  cuadritosMeses: document.getElementById("cuadritos-meses"),
  cuadritosTexto: document.getElementById("cuadritos-texto"),
  abanico: document.getElementById("trend-abanico"),
  abanicoRango: document.getElementById("abanico-rango"),
  abanicoDinero: document.getElementById("abanico-dinero"),
  campana: document.getElementById("vista-avisos"),
  abrirAyuda: document.getElementById("abrir-ayuda"),
  abrirCopia: document.getElementById("abrir-copia"),
  abrirPanel: document.getElementById("abrir-panel"),
  nivel: document.getElementById("nivel"),
  abrirNovedades: document.getElementById("abrir-novedades"),
  novedades: document.getElementById("novedades"),
  novedadesCerrar: document.getElementById("novedades-cerrar"),
  novedadesLista: document.getElementById("novedades-lista"),
  novedadesTitulo: document.getElementById("novedades-titulo"),
  ayuda: document.getElementById("ayuda"),
  ayudaCerrar: document.getElementById("ayuda-cerrar"),
  ayudaLista: document.getElementById("ayuda-lista"),
  ayudaTeclado: document.getElementById("ayuda-teclado"),
  ayudaPie: document.getElementById("ayuda-pie"),
  ayudaNota: document.getElementById("ayuda-nota"),
  teclaFlash: document.getElementById("tecla-flash"),
  funciones: document.getElementById("funciones"),
  funcionesBuscar: document.getElementById("funciones-buscar"),
  funcionesLista: document.getElementById("funciones-lista"),
  funcionesPie: document.getElementById("funciones-pie"),
  abrirFunciones: document.getElementById("abrir-funciones"),
  trendChange: document.getElementById("trend-change"),
  rangos: document.querySelectorAll("#rangos .rango"),
  grupoRangos: document.getElementById("rangos"),
  trendLine: document.getElementById("trend-line"),
  trendAnios: document.getElementById("trend-anios"),
  trendFoto: document.getElementById("trend-foto"),
  trendCsv: document.getElementById("trend-csv"),
  recibo: document.getElementById("recibo"),
  reciboTitulo: document.getElementById("recibo-titulo"),
  reciboHueco: document.getElementById("recibo-hueco"),
  reciboCopiar: document.getElementById("recibo-copiar"),
  reciboBajar: document.getElementById("recibo-bajar"),
  reciboCerrar: document.getElementById("recibo-cerrar"),
  gastosMismoDia: document.getElementById("gastos-mismo-dia"),
  gastosMismoDiaTexto: document.getElementById("gastos-mismo-dia-texto"),
  trendArea: document.getElementById("trend-area"),
  recientes: document.getElementById("recientes"),
  lienzo: document.getElementById("trend-lienzo"),
  tramo: document.getElementById("trend-tramo"),
  trendOtra: document.getElementById("trend-otra"),
  compararGrafico: document.getElementById("trend-comparar"),
  compararCon: document.getElementById("comparar-con"),
  compararLeyenda: document.getElementById("comparar-leyenda"),
  compararTuya: document.getElementById("comparar-tuya"),
  compararOtra: document.getElementById("comparar-otra"),
  compararQuitar: document.getElementById("comparar-quitar"),
  tramoTexto: document.getElementById("trend-tramo-texto"),
  marcaMax: document.getElementById("marca-max"),
  marcaMin: document.getElementById("marca-min"),
  trendHoy: document.getElementById("trend-hoy"),
  trendChispa: document.getElementById("trend-chispa"),
  guia: document.getElementById("trend-guia"),
  punto: document.getElementById("trend-punto"),
  tip: document.getElementById("trend-tip"),
  tipFecha: document.getElementById("tip-fecha"),
  tipValor: document.getElementById("tip-valor"),
  tipNota: document.getElementById("tip-nota"),
  trendNotas: document.getElementById("trend-notas"),
  fechaNota: document.getElementById("fecha-nota"),
  tipCajero: document.getElementById("tip-cajero"),
  vistasPildora: document.getElementById("vistas-pildora"),
  trendMovil: document.getElementById("trend-movil"),
  trendMovilBoton: document.getElementById("trend-movil-boton"),
  trendPasado: document.getElementById("trend-pasado"),
  trendPasadoBoton: document.getElementById("trend-pasado-boton"),
  trendPasadoTexto: document.getElementById("trend-pasado-texto"),
  trendMovilTexto: document.getElementById("trend-movil-texto"),
  tipViaje: document.getElementById("tip-viaje"),
  trendViajes: document.getElementById("trend-viajes"),
  trendMonedas: document.getElementById("trend-monedas"),
  trendCajero: document.getElementById("trend-cajero"),
  pie: document.getElementById("trend-pie"),
  pieMin: document.getElementById("pie-min"),
  pieMax: document.getElementById("pie-max"),
  momento: document.getElementById("momento"),
  momentoTitulo: document.getElementById("momento-titulo"),
  momentoDetalle: document.getElementById("momento-detalle"),
  lineaMedia: document.getElementById("trend-media"),
  trendAvisos: document.getElementById("trend-avisos"),
  textoMedia: document.getElementById("media-texto"),
};

let rate = null;
let rateDate = null;
// Que campo manda. Si escribes en el de abajo hay que convertir al reves, y
// sobre todo no le puedo reescribir lo que esta tecleando.
let ladoActivo = "amount";
let dias = RANGO_POR_DEFECTO;
let requestId = 0;
let trendId = 0;
let recientes = [];
// Lo que está dibujado ahora, para que el tooltip no tenga que recalcularlo.
let serie = [];
let coords = [];
let mirando = null;
let hayGrafico = false;
let vista = "evolucion";
let extras = [];
// Las tasas de la divisa de origen a todas las demás, y de qué origen son: si
// cambias el origen, las viejas no valen ni un segundo.
let tasasBase = null;
let extrasId = 0;
let semanaBase = null;
let semanaId = 0;
let avisos = [];
// Hasta qué día vale el próximo aviso que crees, si le pones caducidad.
let hastaAviso = null;
// Los que ya saltaron: los últimos, en los huecos que dejan los de verdad.
let saltados = [];
const SALTADOS_KEY = "avisosSaltados";
// De qué par es lo que hay en el campo del aviso: al cambiar de par le pongo
// la tasa nueva, pero mientras sea el mismo no le toco lo que hayas escrito.
let parDelUmbral = null;
let modoCompra = false;
let modoMejor = false;
let comision = 0;
let tarjetas = [];
let impuesto = 0;
let cafe = null;
let sueldo = null;
let casa = null;
// La última cuenta que apuntaste, para que un segundo clic no la meta dos veces.
let cuentaApuntada = null;
// El billete con el que pagas en el tique. No lo guardo: es de esa cuenta.
let pagoCon = null;
let tasaAlReves = false;
let historial = [];
// Abrir el popup y verlo con su 1 de siempre no es convertir nada: solo apunto
// cuando has tocado algo tú.
let tocado = false;
let apunteId = null;
let fecha = null;
// La tasa del día que miras y de qué par y fecha es, para no pintar la de otro.
let tasaDelDia = null;
let fechaId = 0;
// De qué par es la tasa escrita en la pestaña de la ventanilla, sin orden: al
// dar la vuelta al par sigue valiendo (la leo al revés), con otro par no.
let parDelTimo = null;
// Las tasas que has puesto tú (el blue, la de la casa de cambio). La de arriba
// sigue siendo la oficial; estas solo cambian lo que conviertes.
let tasasPropias = [];
const PROPIAS_KEY = "tasasPropias";
// Los gastos y el presupuesto de abajo son los del viaje abierto; al guardar
// vuelven a su sitio dentro de viajes.
let viajes = null;
let quedanSueltos = false;
let gastos = [];
// El que acabas de apuntar entra con su salto; los demás se quedan quietos.
let gastoNuevo = null;
// Solo el que acabas de apuntar (no el editado ni el movido): su icono hace su escena.
let gastoApuntado = null;
// Las coronas de la vez anterior: la que cambia de gasto cae con su animación.
let reyesAntes = new Set();
// El gasto raro que ya te he avisado: el segundo clic lo apunta. Cambiar la
// cantidad o la categoría vuelve a preguntar.
let raroAvisado = null;
// Igual con el que ya apuntaste hace nada. Guardo los segundos del primer clic
// para que el cartel no vaya contando mientras lo miras.
let repetidoAvisado = null;
let cascadaGastos = false;
let vaciarId = null;
// Lo último que has quitado, mientras se puede deshacer: un gasto y dónde
// estaba, o la lista entera si has vaciado.
let quitado = null;
// Lo último que deshiciste: cómo estaba antes y cómo quedó.
let deshecho = null;
// El viaje que acabas de borrar, mientras se puede deshacer. Va aparte de
// quitado porque al borrar el abierto ponerViaje lo vacía.
let viajeQuitado = null;
// Lo mismo con una suscripción, un aviso, un tramo, una compra o un pendiente.
let sueltoQuitado = null;
// Eligiendo varios gastos: la lista de ids, o null si no estás eligiendo.
let gastosElegidos = null;
let ultimoElegido = null;
let presupuesto = null;
let reparto = { ...CUENTA_POR_DEFECTO };
// Lo que escribes para cada uno, tal cual ("12+4,50"). Solo mientras el popup
// está abierto: es de esta cena, no de la siguiente.
let platosCuenta = [];
// La categoría del gasto que vas a apuntar. Mientras no la elijas tú, la saco
// del concepto; si la eliges, ya no te la cambio por mucho que escribas.
let categoriaNueva = CATEGORIA_POR_DEFECTO;
// Entre cuántas noches va el alojamiento que vas a apuntar. Uno es sin repartir.
let nochesNuevas = 1;
let categoriaAMano = false;
let pagoNuevo = PAGO_POR_DEFECTO;
let filtroCategoria = null;
let busqueda = "";
// false, "caro" o "barato": el botón va pasando por los tres.
let ordenado = false;
let cajero = [];
// Quién paga lo que vas a apuntar. No lo guardo: cada vez que abres eres tú,
// que es lo normal, y si no lo cambias con un clic.
let pagadorNuevo = 0;
// El precio de aquí va en la divisa de destino: si cambia, el de antes ya no vale.
let compararDivisa = null;
let compararModo = "sitio";
const COMPARAR_MODO_KEY = "compararModo";
let pidiendoTasa = false;
let retiradaNueva = null;
let saldadoNuevo = null;
let tramoNuevo = null;
let pendienteNuevo = null;
let retencionNueva = null;
let porCobrarNuevo = null;
// Lo que trae puesto al abrirlo desde el tax free, con su divisa y lo que vale.
let porCobrarPuesto = null;
let planeadaNueva = null;
let curvaMirando = null;

// Con el mismo trazo que los iconos de las pestañas.
const ICONOS_CATEGORIA = {
  comida: '<path d="M4 1.5v3.3a1.5 1.5 0 0 0 3 0V1.5M5.5 1.5v11M10.5 12.5v-11c-1.6 0-2.6 1.6-2.6 3.8 0 1.9.9 3 2.6 3"/>',
  transporte: '<rect x="1.8" y="3" width="10.4" height="7" rx="2"/><path d="M1.8 7h10.4"/><circle cx="4.5" cy="11.2" r="1"/><circle cx="9.5" cy="11.2" r="1"/>',
  alojamiento: '<path d="M1.5 3v9.5M1.5 9.5h11v3M12.5 9.5V7.5a2 2 0 0 0-2-2H6.5v4"/><circle cx="4" cy="7.3" r="1.1"/>',
  ocio: '<path d="M1.8 4h10.4v2a1 1 0 0 0 0 2v2H1.8V8a1 1 0 0 0 0-2z"/><path d="M8.5 4.5v1M8.5 6.6v.8M8.5 8.5v1"/>',
  compras: '<path d="M3 5h8l-.6 7.5H3.6z"/><path d="M5.2 5V4a1.8 1.8 0 0 1 3.6 0v1"/>',
  otros: '<circle cx="3.2" cy="7" r="0.9"/><circle cx="7" cy="7" r="0.9"/><circle cx="10.8" cy="7" r="0.9"/>',
};
// Una tarjeta y un billete, del mismo trazo que los iconos de las categorías.
const ICONOS_PAGO = {
  tarjeta: '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.2" y="2.6" width="9.6" height="6.8" rx="1.3"/><path d="M1.2 4.9h9.6M3 7.6h2"/></svg>',
  efectivo: '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3" width="10" height="6" rx="1"/><circle cx="6" cy="6" r="1.4"/><path d="M2.8 4.8v2.4M9.2 4.8v2.4"/></svg>',
};

// Las tuyas, con su inicial en un círculo: un emoji en color desentonaría al
// lado de los iconos de línea de las otras seis.
function iconoCategoria(categoria) {
  if (ICONOS_CATEGORIA[categoria] || !todasCategorias().includes(categoria)) {
    return `<svg viewBox="0 0 14 14" aria-hidden="true">${ICONOS_CATEGORIA[categoria] ?? ICONOS_CATEGORIA.otros}</svg>`;
  }
  const letra = [...nombreCategoria(categoria)][0].toLocaleUpperCase(localeActual());
  return `<span class="cat__letra" aria-hidden="true">${escaparXml(letra)}</span>`;
}

// Se piden en el momento a numeros(), que los guarda por idioma: así da igual
// que el idioma elegido llegue después de cargar el archivo. Y todos agrupan
// siempre los miles, que es lo que pone numeros() por defecto.
const formatoNumero = (opciones) => ({ format: (n) => numeros(opciones).format(n) });

const nf = formatoNumero({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nfDias = formatoNumero({ maximumFractionDigits: 1 });
const nfRate = { format: (n) => tasaLegible(n) };
const nfEntero = formatoNumero({ maximumFractionDigits: 0 });
const nfComision = formatoNumero({ maximumFractionDigits: 2 });
const nfCajero = formatoNumero({ maximumFractionDigits: 1 });
const nfImpuesto = formatoNumero({ maximumFractionDigits: 3 });
const nfMargen = formatoNumero({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nfPercent = formatoNumero({
  style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero",
});


const STORAGE_KEY = "lastPair";
const RANGO_KEY = "rangoGrafico";
const RECIENTES_KEY = "paresRecientes";
const EXTRAS_KEY = "divisasExtra";
const VISTA_KEY = "vistaPanel";
const AVISOS_KEY = "avisos";
const COMISION_KEY = "comisionBanco";
const TARJETAS_KEY = "tarjetasBanco";
const IMPUESTO_KEY = "impuestoVenta";
const CAFE_KEY = "precioCafe";
const SUELDO_KEY = "sueldoHora";
const CASA_KEY = "gastoCasa";
const PAGO_KEY = "pagoGasto";
const FECHA_KEY = "fechaConsulta";
const NOTAS_GRAFICO_KEY = "notasGrafico";
let notasGrafico = {};
let notasDeSerie = [];
const HISTORIAL_KEY = "historialConversiones";
// Estas dos son de antes de los viajes: solo se leen para pasarlas al primero.
const GASTOS_KEY = "gastosViaje";
const PRESUPUESTO_KEY = "presupuestoViaje";
const VIAJES_KEY = "viajes";
const SUSCRIPCIONES_KEY = "suscripciones";
const TRAMO_APLICADO_KEY = "tramoAplicado";
const CATEGORIAS_KEY = "categoriasPropias";
const CELEBRADOS_KEY = "viajesCelebrados";
const CUENTA_KEY = "cuentaReparto";
// El día en que le diste a la ✕ del recuerdo: ese día ya no sale.
const RECUERDO_KEY = "recuerdoVisto";
const NIEVE_KEY = "nieveVista";
const AL_REVES_KEY = "tasaAlReves";
const DISCRETO_KEY = "gastosDiscretos";
const DATOS_KEY = "gastosDatos";
const CANTIDAD_KEY = "ultimaCantidad";
// Lo que tardo en dar por buena una cantidad: mientras escribes "1", "12",
// "125" no quiero tres entradas, solo la última.
const PAUSA_APUNTE = 2000;
const CACHE_KEY = "rateCache";
const CACHE_MAX = 40;


async function loadPair() {
  try {
    const stored = await chrome.storage.local.get(STORAGE_KEY);
    const pair = stored[STORAGE_KEY];
    if (pair && isValidCode(pair.from) && isValidCode(pair.to)) {
      return pair;
    }
  } catch (error) {
    console.warn("No se pudo leer el almacenamiento", error);
  }
  // La primera vez no hay nada guardado: tiro por el idioma del navegador, que
  // a alguien de México EUR → USD no le sirve de mucho.
  return parPorIdioma(navigator.languages);
}

async function savePair(from, to) {
  try {
    await chrome.storage.local.set({ [STORAGE_KEY]: { from, to } });
  } catch (error) {
    console.warn("No se pudo guardar el almacenamiento", error);
  }
}

// Lo deja el menú de «Convertir» cuando no puede poner la tarjeta en la página.
// Lo borro al leerlo, que si no cada vez que abres el popup volvería a salir.
async function tomarPendiente() {
  try {
    const { pendiente } = await chrome.storage.session.get("pendiente");
    if (!pendiente) return null;
    await chrome.storage.session.remove("pendiente");
    if (isValidCode(pendiente.from) && isValidCode(pendiente.to) && typeof pendiente.cantidad === "number") {
      return pendiente;
    }
  } catch (error) {
    console.warn("No se pudo leer la conversión pendiente", error);
  }
  return null;
}

async function cargarExtras() {
  try {
    const guardado = await chrome.storage.local.get(EXTRAS_KEY);
    return leerExtras(guardado[EXTRAS_KEY]);
  } catch (error) {
    console.warn("No se pudieron leer las divisas extra", error);
    return leerExtras(undefined);
  }
}

async function guardarExtras() {
  try {
    await chrome.storage.local.set({ [EXTRAS_KEY]: extras });
  } catch (error) {
    console.warn("No se pudieron guardar las divisas extra", error);
  }
}

async function cargarAvisos() {
  try {
    const guardado = await chrome.storage.local.get(AVISOS_KEY);
    return leerAvisos(guardado[AVISOS_KEY]);
  } catch (error) {
    console.warn("No se pudieron leer los avisos", error);
    return [];
  }
}

// El sueldo se guarda con la misma forma que el café: precio y divisa.
async function cargarSueldo() {
  try {
    const guardado = await chrome.storage.local.get(SUELDO_KEY);
    return leerCafe(guardado[SUELDO_KEY]);
  } catch (error) {
    console.warn("No se pudo leer el sueldo", error);
    return null;
  }
}

// Lo de casa, también con la forma del café: lo que gastas al mes y en qué divisa.
async function cargarCasa() {
  try {
    const guardado = await chrome.storage.local.get(CASA_KEY);
    return leerCafe(guardado[CASA_KEY]);
  } catch (error) {
    console.warn("No se pudo leer lo de casa", error);
    return null;
  }
}

async function cargarCafe() {
  try {
    const guardado = await chrome.storage.local.get(CAFE_KEY);
    return leerCafe(guardado[CAFE_KEY]);
  } catch (error) {
    console.warn("No se pudo leer el café", error);
    return null;
  }
}

async function cargarImpuesto() {
  try {
    const guardado = await chrome.storage.local.get(IMPUESTO_KEY);
    return leerImpuesto(guardado[IMPUESTO_KEY]);
  } catch (error) {
    console.warn("No se pudo leer el impuesto", error);
    return 0;
  }
}

async function cargarComision() {
  try {
    const guardado = await chrome.storage.local.get(COMISION_KEY);
    return leerComision(guardado[COMISION_KEY]);
  } catch (error) {
    console.warn("No se pudo leer la comisión", error);
    return 0;
  }
}

async function cargarTarjetas() {
  try {
    const guardado = await chrome.storage.local.get(TARJETAS_KEY);
    return leerTarjetas(guardado[TARJETAS_KEY]);
  } catch (error) {
    console.warn("No se pudieron leer las tarjetas", error);
    return [];
  }
}

async function cargarPago() {
  try {
    const guardado = await chrome.storage.local.get(PAGO_KEY);
    return leerPago(guardado[PAGO_KEY]);
  } catch (error) {
    console.warn("No se pudo leer cómo pagas", error);
    return PAGO_POR_DEFECTO;
  }
}

async function guardarPago() {
  try {
    await chrome.storage.local.set({ [PAGO_KEY]: pagoNuevo });
  } catch (error) {
    console.warn("No se pudo guardar cómo pagas", error);
  }
}

async function cargarTasaAlReves() {
  try {
    const guardado = await chrome.storage.local.get(AL_REVES_KEY);
    return guardado[AL_REVES_KEY] === true;
  } catch (error) {
    console.warn("No se pudo leer cómo ver la tasa", error);
    return false;
  }
}

async function guardarTasaAlReves() {
  try {
    await chrome.storage.local.set({ [AL_REVES_KEY]: tasaAlReves });
  } catch (error) {
    console.warn("No se pudo guardar cómo ver la tasa", error);
  }
}

// Para enseñar la pantalla sin que se vea lo que llevas gastado. Se queda como
// lo dejes: si lo quieres discreto, lo quieres también mañana en el metro.
let discreto = false;

async function cargarDiscreto() {
  try {
    const guardado = await chrome.storage.local.get(DISCRETO_KEY);
    return guardado[DISCRETO_KEY] === true;
  } catch (error) {
    console.warn("No se pudo leer el modo discreto", error);
    return false;
  }
}

function pintarDiscreto() {
  el.gastos.classList.toggle("is-discreto", discreto);
  el.gastosDiscreto.setAttribute("aria-pressed", String(discreto));
  el.gastosDiscreto.title = tr(discreto ? "discreto.ensenar" : "discreto.ocultar");
  el.gastosDiscreto.setAttribute("aria-label", el.gastosDiscreto.title);
}

async function onDiscreto() {
  discreto = !discreto;
  pintarDiscreto();
  try {
    await chrome.storage.local.set({ [DISCRETO_KEY]: discreto });
  } catch (error) {
    console.warn("No se pudo guardar el modo discreto", error);
  }
}

let datosAbiertos = false;

// Lo que solo informa va detrás del +N: todo a la vez dejaba la lista fuera de
// la pantalla.
function pintarMasDatos() {
  const datos = [...el.gastosDatos.querySelectorAll(".gastos__dato:not([hidden], input)")];
  // Solo si cambia: volver a poner hidden despierta al observador y no para nunca.
  if (el.gastosMas.hidden !== (datos.length === 0)) el.gastosMas.hidden = datos.length === 0;
  el.gastosDatos.classList.toggle("is-abierto", datosAbiertos);
  el.gastosMas.setAttribute("aria-expanded", String(datosAbiertos));
  const texto = datosAbiertos ? tr("datos.menos") : `+${datos.length}`;
  if (el.gastosMas.textContent !== texto) el.gastosMas.textContent = texto;
  el.gastosMas.title = tr(datosAbiertos ? "datos.cerrar" : "datos.abrir");
  el.gastosMas.setAttribute("aria-label", el.gastosMas.title);
  datos.forEach((nodo, i) => nodo.style.setProperty("--i", i));
}

async function onMasDatos() {
  datosAbiertos = !datosAbiertos;
  pintarMasDatos();
  try {
    await chrome.storage.local.set({ [DATOS_KEY]: datosAbiertos });
  } catch (error) {
    console.warn("No se pudo guardar si quieres ver todos los datos", error);
  }
}

// Apagado de primeras: una extensión que suena sin pedirlo se desinstala.
const SONIDO_KEY = "sonido";
// Lo que dijiste que hoy no, solo para hoy: mañana vuelve a preguntar.
const CADA_DIA_KEY = "cadaDiaHoyNo";
let cadaDiaHoyNo = { dia: "", claves: [] };
// Los gastos con foto del tique. Las fotos van aparte, en fotos.js; aquí solo los ids.
let conTique = new Set();
let tiqueAbierto = null;
let tiqueParaElegir = null;
const CAJERO_GRATIS_KEY = "cajeroGratis";
let cajeroGratis = {};
const CAJERO_DIARIO_KEY = "cajeroDiario";
let cajeroDiario = {};
let sonido = false;
let audio = null;

async function cargarSonido() {
  try {
    return (await chrome.storage.local.get(SONIDO_KEY))[SONIDO_KEY] === true;
  } catch (error) {
    console.warn("No se pudo leer el sonido", error);
    return false;
  }
}

function pintarSonido() {
  const boton = document.getElementById("sonido");
  boton.setAttribute("aria-pressed", String(sonido));
  boton.title = tr(sonido ? "sonido.quitar" : "sonido.poner");
  boton.setAttribute("aria-label", boton.title);
}

async function onSonido() {
  sonido = !sonido;
  pintarSonido();
  // Al encenderlo suena una vez, para saber cómo es y que está puesto.
  sonar("moneda");
  try {
    await chrome.storage.local.set({ [SONIDO_KEY]: sonido });
  } catch (error) {
    console.warn("No se pudo guardar el sonido", error);
  }
}

// Alt + ratón sobre un precio, en cualquier web. Manda el permiso: si está dado,
// está puesto, sin nada guardado aparte que se pueda desacompasar.
const TODAS_LAS_WEBS = { origins: ["<all_urls>"] };
let altPuesto = false;

async function pintarAlt() {
  try {
    altPuesto = await chrome.permissions.contains(TODAS_LAS_WEBS);
  } catch (error) {
    altPuesto = false;
  }
  const boton = document.getElementById("alt");
  boton.setAttribute("aria-pressed", String(altPuesto));
  boton.title = tr(altPuesto ? "alt.quitar" : "alt.poner", { tecla: esMac ? "⌥" : "Alt" });
  boton.setAttribute("aria-label", boton.title);
}

// Nada de await antes del request: Chrome solo pregunta dentro del clic.
function onAlt() {
  const cambio = altPuesto ? chrome.permissions.remove(TODAS_LAS_WEBS) : chrome.permissions.request(TODAS_LAS_WEBS);
  cambio.then(pintarAlt, (error) => console.warn("No se pudo cambiar el permiso", error));
}

// Mirar lo copiado al abrir. Como con Alt, manda el permiso: se pide al
// encenderlo y nunca al instalar.
const PORTAPAPELES = { permissions: ["clipboardRead"] };
const COPIADO_VISTO_KEY = "copiadoVisto";
let portapapelesPuesto = false;
let copiado = null;

async function pintarPortapapeles() {
  try {
    portapapelesPuesto = await chrome.permissions.contains(PORTAPAPELES);
  } catch (error) {
    portapapelesPuesto = false;
  }
  const boton = document.getElementById("portapapeles");
  boton.setAttribute("aria-pressed", String(portapapelesPuesto));
  boton.title = tr(portapapelesPuesto ? "copiado.quitar" : "copiado.poner");
  boton.setAttribute("aria-label", boton.title);
}

// Nada de await antes del request: Chrome solo pregunta dentro del clic.
function onPortapapeles() {
  const cambio = portapapelesPuesto ? chrome.permissions.remove(PORTAPAPELES) : chrome.permissions.request(PORTAPAPELES);
  cambio.then(async (dado) => {
    await pintarPortapapeles();
    if (dado && portapapelesPuesto) ofrecerCopiado(true);
    if (!portapapelesPuesto) quitarCopiado();
  }, (error) => console.warn("No se pudo cambiar el permiso", error));
}

// No lo pongo yo: te lo ofrezco, que lo copiado puede ser de hace una hora. Y
// cada cosa copiada una vez; si no la quisiste, al abrir otra vez ya no sale.
async function ofrecerCopiado(aunqueVisto = false) {
  if (!portapapelesPuesto) return;
  let texto = "";
  try {
    texto = await navigator.clipboard.readText();
  } catch {
    return;
  }
  const s = sugerenciaCopiado(texto, { from: el.from.value, to: el.to.value }, { cantidad: leerImporte(el.amount.value), from: el.from.value });
  if (!s) return;
  const huella = huellaCopiado(texto);
  try {
    const visto = (await chrome.storage.session.get(COPIADO_VISTO_KEY))[COPIADO_VISTO_KEY];
    if (visto === huella && !aunqueVisto) return;
    await chrome.storage.session.set({ [COPIADO_VISTO_KEY]: huella });
  } catch {}
  copiado = s;
  document.getElementById("copiado-texto").textContent = tr("copiado.convertir", { cantidad: nf.format(s.cantidad), divisa: s.from });
  el.copiado.hidden = false;
  restartAnimation(el.copiado, "is-entra");
}

function quitarCopiado() {
  copiado = null;
  el.copiado.hidden = true;
}

function onCopiado() {
  if (!copiado) return;
  ponerPegado(el.amount, copiado);
  quitarCopiado();
  el.amount.focus();
}

// El AudioContext se crea con el primer sonido, que siempre viene de un clic
// o una tecla: antes de eso Chrome no deja que suene.
function sonar(nombre) {
  if (!sonido) return;
  try {
    navigator.vibrate?.(VIBRACIONES[nombre] ?? 0);
  } catch {}
  const notas = notasDe(nombre);
  if (!notas.length) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const t0 = audio.currentTime + 0.01;
    for (const n of notas) {
      const osc = audio.createOscillator();
      const volumen = audio.createGain();
      osc.type = n.tipo;
      osc.frequency.value = n.hz;
      // Rampas exponenciales y no cortes: con cortes secos hace un clic feo.
      volumen.gain.setValueAtTime(0.0001, t0 + n.empieza);
      volumen.gain.exponentialRampToValueAtTime(Math.max(n.volumen, 0.0002), t0 + n.empieza + 0.006);
      volumen.gain.exponentialRampToValueAtTime(0.0001, t0 + n.empieza + n.dura);
      osc.connect(volumen).connect(audio.destination);
      osc.start(t0 + n.empieza);
      osc.stop(t0 + n.empieza + n.dura + 0.02);
    }
  } catch (error) {
    console.warn("No se pudo sonar", error);
  }
}

async function cargarCantidad() {
  try {
    const guardado = await chrome.storage.local.get(CANTIDAD_KEY);
    return leerCantidad(guardado[CANTIDAD_KEY]);
  } catch (error) {
    console.warn("No se pudo leer la última cantidad", error);
    return null;
  }
}

// Con cada tecla, pero esperando un poco: si cierras el popup a medias se
// queda lo último que dio tiempo a guardar, que es casi lo mismo.
let cantidadId = 0;
function guardarCantidad() {
  clearTimeout(cantidadId);
  cantidadId = setTimeout(async () => {
    const cantidad = leerCantidad(cantidadOrigen());
    if (cantidad === null) return;
    try {
      await chrome.storage.local.set({ [CANTIDAD_KEY]: cantidad });
    } catch (error) {
      console.warn("No se pudo guardar la cantidad", error);
    }
  }, 250);
}

async function cargarFecha() {
  try {
    const guardado = await chrome.storage.local.get(FECHA_KEY);
    return leerFecha(guardado[FECHA_KEY]);
  } catch (error) {
    console.warn("No se pudo leer la fecha", error);
    return leerFecha(undefined);
  }
}

async function cargarHistorial() {
  try {
    const guardado = await chrome.storage.local.get(HISTORIAL_KEY);
    return leerHistorial(guardado[HISTORIAL_KEY]);
  } catch (error) {
    console.warn("No se pudo leer el historial", error);
    return [];
  }
}

async function cargarViajes() {
  try {
    const guardado = await chrome.storage.local.get([VIAJES_KEY, GASTOS_KEY, PRESUPUESTO_KEY, CATEGORIAS_KEY]);
    quedanSueltos = GASTOS_KEY in guardado || PRESUPUESTO_KEY in guardado;
    ponerCategoriasPropias(guardado[CATEGORIAS_KEY]);
    return leerViajes(guardado[VIAJES_KEY], guardado[GASTOS_KEY], guardado[PRESUPUESTO_KEY]);
  } catch (error) {
    console.warn("No se pudieron leer los viajes", error);
    return leerViajes(undefined);
  }
}

async function cargarReparto() {
  try {
    const guardado = await chrome.storage.local.get(CUENTA_KEY);
    return leerCuenta(guardado[CUENTA_KEY]);
  } catch (error) {
    console.warn("No se pudo leer la propina", error);
    return { ...CUENTA_POR_DEFECTO };
  }
}

const conElActivo = (v, cambiar) => ({ ...v, lista: v.lista.map((viaje) => (viaje.id === v.activo ? cambiar(viaje) : viaje)) });

async function guardarViajes() {
  viajes = conElActivo(viajes, (v) => limpiarPapelera({ ...v, gastos, presupuesto, cajero }));
  try {
    await chrome.storage.local.set({ [VIAJES_KEY]: viajes });
    // Lo suelto de antes se borra cuando ya está a salvo dentro del primer viaje.
    if (quedanSueltos) {
      quedanSueltos = false;
      await chrome.storage.local.remove([GASTOS_KEY, PRESUPUESTO_KEY]);
    }
  } catch (error) {
    console.warn("No se pudieron guardar los viajes", error);
  }
}

async function cargarVista() {
  try {
    const guardado = await chrome.storage.local.get(VISTA_KEY);
    if (VISTAS.includes(guardado[VISTA_KEY])) return guardado[VISTA_KEY];
  } catch (error) {
    console.warn("No se pudo leer la pestaña", error);
  }
  return "evolucion";
}

async function cargarRecientes() {
  try {
    const guardado = await chrome.storage.local.get(RECIENTES_KEY);
    return leerRecientes(guardado[RECIENTES_KEY]);
  } catch (error) {
    console.warn("No se pudieron leer los recientes", error);
    return [];
  }
}

async function guardarRecientes() {
  try {
    await chrome.storage.local.set({ [RECIENTES_KEY]: recientes });
  } catch (error) {
    console.warn("No se pudieron guardar los recientes", error);
  }
}

// Guardo todo en una sola clave: son cuatro pares y chrome.storage cobra por
// escritura, no por tamaño.
async function loadCache() {
  try {
    const stored = await chrome.storage.local.get(CACHE_KEY);
    return stored[CACHE_KEY] ?? {};
  } catch (error) {
    console.warn("No se pudo leer la caché", error);
    return {};
  }
}

// Recibe solo lo nuevo y lo fusiona con lo que haya. La tasa y el histórico se
// guardan casi a la vez, y si cada uno escribiera su copia entera el segundo
// borraría lo del primero. Y en cola: fusionar no basta si dos leen a la vez
// antes de que ninguno haya escrito.
let colaCache = Promise.resolve();

function saveCache(nuevas) {
  colaCache = colaCache.then(() => guardarEnCache(nuevas));
  return colaCache;
}

async function guardarEnCache(nuevas) {
  try {
    const actual = await loadCache();
    const mezcla = { ...actual, ...nuevas };

    // Si alguien va probando divisas esto crece sin parar, así que me quedo con
    // las últimas y tiro el resto.
    const entries = Object.entries(mezcla)
      .sort((a, b) => (b[1].saved ?? 0) - (a[1].saved ?? 0))
      .slice(0, CACHE_MAX);
    await chrome.storage.local.set({ [CACHE_KEY]: Object.fromEntries(entries) });
  } catch (error) {
    console.warn("No se pudo guardar la caché", error);
  }
}

// Cada desplegable guarda aqui su divisa. Le pongo un .value al boton para que
// el resto del codigo lo lea igual que cuando esto era un <select>.
const buscadores = {};

function crearBuscador(lado) {
  const boton = document.getElementById(lado);
  const panel = document.getElementById(`${lado}-panel`);
  const filtro = document.getElementById(`${lado}-filtro`);
  const lista = document.getElementById(`${lado}-lista`);

  let abierto = false;
  let marcado = 0;
  let visibles = CURRENCIES;
  const globo = crearGlobo();
  filtro.after(globo.nodo);

  const conMarcas = (trozos) => trozos.map(({ texto, marca }) => {
    if (!marca) return texto;
    const m = document.createElement("mark");
    m.className = "buscador__marca";
    m.textContent = texto;
    return m;
  });

  function pintar() {
    visibles = filtrarDivisas(filtro.value);
    if (marcado >= visibles.length) marcado = Math.max(visibles.length - 1, 0);

    lista.replaceChildren();
    if (visibles.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "buscador__vacio";
      vacio.textContent = tr("buscar.nada");
      lista.appendChild(vacio);
      return;
    }

    const trozo = document.createDocumentFragment();
    visibles.forEach((divisa, i) => {
      const fila = document.createElement("li");
      fila.className = "buscador__opcion";
      fila.setAttribute("role", "option");
      fila.setAttribute("aria-selected", String(divisa.code === boton.value));
      fila.dataset.code = divisa.code;
      if (i === marcado) fila.classList.add("is-marcada");
      if (divisa.code === boton.value) fila.classList.add("is-elegida");

      const cod = document.createElement("span");
      cod.className = "buscador__codigo";
      cod.append(...conMarcas(trozosCoincidencia(divisa.code, filtro.value, true)));
      const nom = document.createElement("span");
      nom.className = "buscador__nombre";
      nom.append(...conMarcas(trozosCoincidencia(nombreDe(divisa.code), filtro.value)));

      fila.append(crearBandera(divisa.code), cod, nom);
      // Si ha salido por el país ("suiza"), lo digo, que si no no se ve por qué está.
      const yaSale = trozosCoincidencia(divisa.code, filtro.value, true).length > 1 || trozosCoincidencia(nombreDe(divisa.code), filtro.value).length > 1;
      const pais = !yaSale && paisQueCoincide(divisa.code, filtro.value);
      if (pais) {
        const donde = document.createElement("span");
        donde.className = "buscador__pais";
        donde.append(...conMarcas(trozosCoincidencia(pais, filtro.value)));
        fila.append(donde);
      }
      fila.addEventListener("mousedown", (e) => {
        e.preventDefault();
        elegir(divisa.code);
      });
      fila.addEventListener("mouseenter", () => globo.ir(divisa.code));
      trozo.appendChild(fila);
    });
    lista.appendChild(trozo);

    const activa = lista.querySelector(".is-marcada");
    if (activa) activa.scrollIntoView({ block: "nearest" });
    if (visibles[marcado]) globo.ir(visibles[marcado].code);
    cascadaOpciones();
  }

  // Solo las que caben en la ventana de la lista: animar las 55 haría que las
  // de abajo llegaran tarde para nada.
  function cascadaOpciones() {
    const arriba = lista.scrollTop;
    const abajo = arriba + lista.clientHeight;
    let i = 0;
    for (const fila of lista.children) {
      if (fila.offsetTop + fila.offsetHeight <= arriba || fila.offsetTop >= abajo) continue;
      fila.style.setProperty("--i", i++);
      fila.classList.add("is-nueva");
    }
  }

  function abrir() {
    if (abierto) return;
    abierto = true;
    panel.hidden = false;
    boton.setAttribute("aria-expanded", "true");
    filtro.value = "";
    marcado = Math.max(CURRENCIES.findIndex((c) => c.code === boton.value), 0);
    globo.ir(boton.value, false);
    pintar();
    filtro.focus();
  }

  function cerrar() {
    if (!abierto) return;
    abierto = false;
    panel.hidden = true;
    boton.setAttribute("aria-expanded", "false");
  }

  function elegir(code) {
    const cambia = code !== boton.value;
    poner(code);
    cerrar();
    boton.focus();
    if (cambia) onCurrencyChange();
  }

  function poner(code, { quieto = false } = {}) {
    const cambia = boton.value !== code;
    const antes = boton.value;
    boton.value = code;
    const bandera = crearBandera(code);
    const texto = document.createElement("span");
    texto.className = "buscador__codigo";
    texto.textContent = code;
    const nombre = document.createElement("span");
    nombre.className = "buscador__nombre";
    // El espacio es para el lector de pantalla, que si no lee "EUREuro".
    nombre.textContent = ` ${nombreDe(code)}`;
    boton.replaceChildren(bandera, texto, nombre);
    boton.title = nombreDe(code);
    // Al abrir el popup no salta: solo cuando cambias tú la divisa.
    if (cambia && boton.dataset.puesto) bandera.classList.add("is-nueva");
    if (cambia && boton.dataset.puesto && !quieto && !sinMovimiento.matches) girarPanel(texto, antes, code);
    boton.dataset.puesto = "1";
  }

  boton.addEventListener("click", () => (abierto ? cerrar() : abrir()));
  filtro.addEventListener("input", () => {
    marcado = 0;
    pintar();
  });

  filtro.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (visibles.length === 0) return;
      marcado = (marcado + (event.key === "ArrowDown" ? 1 : -1) + visibles.length) % visibles.length;
      pintar();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (visibles[marcado]) elegir(visibles[marcado].code);
    } else if (event.key === "Escape") {
      event.preventDefault();
      cerrar();
      boton.focus();
    } else if (event.key === "Tab") {
      cerrar();
    }
  });

  // Un clic fuera lo cierra. Uso mousedown para que llegue antes de que el
  // panel pierda el foco y se cierre solo a medias.
  document.addEventListener("mousedown", (event) => {
    if (abierto && !panel.contains(event.target) && event.target !== boton) cerrar();
  });

  return { poner, cerrar };
}

// Los <select> pequeños con la lista de cristal en vez de la gris de Chrome. El
// select se queda, escondido: sigue siendo el que manda, y el resto del código
// le lee el .value, le cambia las opciones y escucha su change como siempre.
// Encima va un botón que lo imita y una sola lista para todos, flotando en el body.
const LISTA_CON_FILTRO = 8;
const valorDeSelect = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
let desplegable = null;

function crearDesplegable() {
  const panel = document.createElement("div");
  panel.className = "desplegable";
  panel.hidden = true;
  const filtro = document.createElement("input");
  filtro.className = "desplegable__filtro";
  filtro.type = "text";
  filtro.autocomplete = "off";
  filtro.spellcheck = false;
  const lista = document.createElement("ul");
  lista.className = "desplegable__lista";
  lista.id = "desplegable-lista";
  lista.setAttribute("role", "listbox");
  lista.tabIndex = -1;
  panel.append(filtro, lista);
  document.body.append(panel);
  desplegable = { panel, filtro, lista, de: null, opciones: [], visibles: [], marcado: 0 };

  // Lo que se toca dentro no es "tocar fuera" para las bandejas de debajo, que
  // si no se cerraría la de gastos al mover un gasto a otro viaje.
  panel.addEventListener("mousedown", (event) => {
    event.stopPropagation();
    if (event.target !== filtro) event.preventDefault();
  });
  lista.addEventListener("mousedown", (event) => {
    const fila = event.target.closest(".desplegable__opcion");
    if (fila && !fila.classList.contains("is-apagada")) elegirDesplegable(desplegable.visibles[Number(fila.dataset.i)]);
  });
  lista.addEventListener("mousemove", (event) => {
    const fila = event.target.closest(".desplegable__opcion");
    if (fila && Number(fila.dataset.i) !== desplegable.marcado) marcarDesplegable(Number(fila.dataset.i));
  });
  filtro.addEventListener("input", () => {
    desplegable.marcado = 0;
    pintarDesplegable();
  });
  // Las teclas se quedan aquí: Escape cierra la lista y no la bandeja, y una
  // letra filtra en vez de lanzar un atajo.
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Tab") return cerrarDesplegable();
    event.stopPropagation();
    const { visibles } = desplegable;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (visibles.length) marcarDesplegable((desplegable.marcado + (event.key === "ArrowDown" ? 1 : -1) + visibles.length) % visibles.length);
    } else if (event.key === "Enter" || (event.key === " " && event.target === lista)) {
      event.preventDefault();
      const opcion = visibles[desplegable.marcado];
      if (opcion && !opcion.apagada) elegirDesplegable(opcion);
    } else if (event.key === "Escape") {
      event.preventDefault();
      cerrarDesplegable({ volver: true });
    }
  });
  document.addEventListener("mousedown", (event) => {
    if (desplegable.de && !desplegable.de.boton.contains(event.target)) cerrarDesplegable();
  });
  // Si lo de debajo se desplaza, la lista se quedaría flotando lejos de su botón.
  // Miro que el botón se haya movido de verdad: el scroll llega un fotograma
  // tarde y a veces es de antes de abrir.
  addEventListener("scroll", (event) => {
    const de = desplegable.de;
    if (!de || panel.contains(event.target)) return;
    const { top, left } = de.boton.getBoundingClientRect();
    if (Math.abs(top - de.top) > 2 || Math.abs(left - de.left) > 2) cerrarDesplegable();
  }, { capture: true, passive: true });
  addEventListener("resize", () => cerrarDesplegable());
  addEventListener("blur", () => cerrarDesplegable());
}

function pintarDesplegable() {
  const { lista, filtro, de } = desplegable;
  desplegable.visibles = filtrarOpciones(desplegable.opciones, filtro.value);
  const { visibles } = desplegable;
  if (desplegable.marcado >= visibles.length) desplegable.marcado = Math.max(visibles.length - 1, 0);
  lista.replaceChildren();
  if (!visibles.length) {
    const vacio = document.createElement("li");
    vacio.className = "desplegable__vacio";
    vacio.textContent = tr("buscar.nada");
    lista.append(vacio);
    return;
  }
  const actual = valorDeSelect.get.call(de.select);
  lista.append(...visibles.map((opcion, i) => {
    const fila = document.createElement("li");
    fila.className = "desplegable__opcion";
    fila.id = `desplegable-${i}`;
    fila.dataset.i = i;
    fila.setAttribute("role", "option");
    fila.setAttribute("aria-selected", String(opcion.valor === actual));
    fila.classList.toggle("is-elegida", opcion.valor === actual);
    fila.classList.toggle("is-apagada", opcion.apagada);
    if (opcion.apagada) fila.setAttribute("aria-disabled", "true");
    fila.textContent = opcion.texto;
    const pais = !normalizar(opcion.texto).includes(normalizar(filtro.value.trim())) && paisQueCoincide(opcion.valor, filtro.value);
    if (pais) {
      const donde = document.createElement("span");
      donde.className = "buscador__pais";
      donde.textContent = pais;
      fila.append(donde);
    }
    return fila;
  }));
  marcarDesplegable(desplegable.marcado);
}

function marcarDesplegable(i) {
  const { lista, filtro } = desplegable;
  desplegable.marcado = i;
  lista.querySelector(".is-marcada")?.classList.remove("is-marcada");
  const fila = lista.children[i];
  if (!fila?.classList.contains("desplegable__opcion")) return;
  fila.classList.add("is-marcada");
  // A mano y no con scrollIntoView, que movería también la página de debajo.
  if (fila.offsetTop < lista.scrollTop) lista.scrollTop = fila.offsetTop - 4;
  else if (fila.offsetTop + fila.offsetHeight > lista.scrollTop + lista.clientHeight) lista.scrollTop = fila.offsetTop + fila.offsetHeight - lista.clientHeight + 4;
  (filtro.hidden ? lista : filtro).setAttribute("aria-activedescendant", fila.id);
}

function abrirDesplegable(de) {
  if (!desplegable) crearDesplegable();
  if (desplegable.de === de) return cerrarDesplegable({ volver: true });
  cerrarDesplegable();
  soltarRotulo();
  const { panel, filtro, lista } = desplegable;
  desplegable.de = de;
  // La pista deshabilitada sin valor (el "⇄" de mover) es el rótulo del botón, no una opción.
  desplegable.opciones = [...de.select.options]
    .filter((o) => !(o.disabled && o.value === ""))
    .map((o) => ({ valor: o.value, texto: o.textContent, apagada: o.disabled }));
  const actual = valorDeSelect.get.call(de.select);
  desplegable.marcado = Math.max(desplegable.opciones.findIndex((o) => o.valor === actual), 0);
  filtro.value = "";
  filtro.placeholder = tr("desplegable.buscar");
  filtro.setAttribute("aria-label", tr("desplegable.buscar"));
  filtro.hidden = desplegable.opciones.length <= LISTA_CON_FILTRO;
  for (const nodo of [filtro, lista]) nodo.removeAttribute("aria-activedescendant");
  lista.setAttribute("aria-label", de.select.getAttribute("aria-label") ?? "");
  panel.hidden = false;
  panel.style.maxHeight = "";
  pintarDesplegable();
  const rect = de.boton.getBoundingClientRect();
  Object.assign(de, { top: rect.top, left: rect.left });
  const sitio = sitioLista(rect, { ancho: panel.offsetWidth, alto: panel.offsetHeight }, { ancho: innerWidth, alto: innerHeight });
  if (sitio) {
    panel.style.translate = `${sitio.x}px ${sitio.y}px`;
    panel.style.minWidth = `${sitio.ancho}px`;
    panel.style.maxHeight = `${sitio.alto}px`;
    panel.classList.toggle("is-arriba", sitio.arriba);
  }
  marcarDesplegable(desplegable.marcado);
  // Cascada solo con las que se ven, como en el buscador de arriba.
  let n = 0;
  for (const fila of lista.children) {
    if (fila.offsetTop - lista.scrollTop > lista.clientHeight) break;
    if (fila.offsetTop + fila.offsetHeight < lista.scrollTop) continue;
    fila.style.setProperty("--i", n++);
    fila.classList.add("is-nueva");
  }
  restartAnimation(panel, "is-entra");
  de.boton.setAttribute("aria-expanded", "true");
  de.boton.classList.add("is-abierto");
  (filtro.hidden ? lista : filtro).focus({ preventScroll: true });
}

function cerrarDesplegable({ volver = false } = {}) {
  const de = desplegable?.de;
  if (!de) return;
  desplegable.de = null;
  desplegable.panel.hidden = true;
  de.boton.setAttribute("aria-expanded", "false");
  de.boton.classList.remove("is-abierto");
  if (volver && de.boton.isConnected) de.boton.focus({ preventScroll: true });
}

function elegirDesplegable(opcion) {
  const { select } = desplegable.de;
  const cambia = valorDeSelect.get.call(select) !== opcion.valor;
  cerrarDesplegable({ volver: true });
  if (!cambia) return;
  select.value = opcion.valor;
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

function cristalizar(select) {
  if (select.dataset.cristal) return;
  select.dataset.cristal = "1";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.setAttribute("aria-haspopup", "listbox");
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-controls", "desplegable-lista");
  const texto = document.createElement("span");
  texto.className = "desplegable__texto";
  const flecha = document.createElement("span");
  flecha.className = "desplegable__flecha";
  flecha.setAttribute("aria-hidden", "true");
  boton.append(texto, flecha);
  const de = { select, boton };

  const pintarBoton = () => {
    const elegida = select.selectedOptions[0];
    const nuevo = elegida?.textContent ?? "";
    if (texto.textContent && texto.textContent !== nuevo && !sinMovimiento.matches) restartAnimation(texto, "is-cambia");
    texto.textContent = nuevo;
    boton.disabled = select.disabled;
    boton.hidden = select.hidden;
  };
  // Copio sus clases (el tamaño y el is-mal de la validación) y sus rótulos.
  const copiar = () => {
    boton.className = `${select.className.replace("is-cristal", "")} desplegable__boton`;
    for (const atributo of ["aria-label", "title"]) {
      if (select.hasAttribute(atributo)) boton.setAttribute(atributo, select.getAttribute(atributo));
    }
    if (select.classList.contains("is-mal")) restartAnimation(boton);
  };
  copiar();
  pintarBoton();

  // El código le pone el valor a mano (select.value = "USD") y eso no avisa: lo intercepto.
  Object.defineProperty(select, "value", {
    configurable: true,
    get() { return valorDeSelect.get.call(this); },
    set(valor) {
      valorDeSelect.set.call(this, valor);
      pintarBoton();
    },
  });
  select.addEventListener("change", pintarBoton);
  select.focus = (opciones) => boton.focus(opciones);
  new MutationObserver((cambios) => {
    if (cambios.some((c) => c.type === "attributes")) copiar();
    pintarBoton();
  }).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "aria-label", "title", "disabled", "hidden"] });

  boton.addEventListener("click", () => abrirDesplegable(de));
  boton.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    abrirDesplegable(de);
  });
  select.classList.add("is-cristal");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  select.after(boton);
  return boton;
}

// El calendario de cristal, en lugar del gris de Chrome. Como con los select,
// el <input type="date"> sigue mandando: le pongo el .value y le lanzo el
// change, y escribir la fecha a mano en el campo sigue valiendo igual.
let calendario = null;

// La ida y la vuelta del presupuesto se eligen seguidas, sin cerrar.
function parejaDeFecha(campo) {
  const pareja = [el.presupuestoDesde, el.presupuestoHasta];
  return pareja.includes(campo) ? pareja : null;
}

function crearCalendario() {
  const panel = document.createElement("div");
  panel.className = "calendario";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.innerHTML = `
    <div class="calendario__cabeza">
      <button class="calendario__paso" type="button" data-paso="-1"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5"/></svg></button>
      <span class="calendario__titulo" aria-live="polite"></span>
      <button class="calendario__paso" type="button" data-paso="1"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6 4.5 9.5"/></svg></button>
    </div>
    <div class="calendario__semana" aria-hidden="true"></div>
    <div class="calendario__rejilla" role="grid"></div>
    <div class="calendario__pie">
      <span class="calendario__pista"></span>
      <button class="calendario__hoy" type="button"></button>
    </div>`;
  document.body.append(panel);
  const [antes, despues] = panel.querySelectorAll(".calendario__paso");
  calendario = {
    panel, antes, despues,
    titulo: panel.querySelector(".calendario__titulo"),
    semana: panel.querySelector(".calendario__semana"),
    rejilla: panel.querySelector(".calendario__rejilla"),
    pista: panel.querySelector(".calendario__pista"),
    hoy: panel.querySelector(".calendario__hoy"),
    campo: null, ancla: null, anio: 0, mes: 0, marcado: "",
  };

  // Como en la lista de cristal: lo de dentro no es "tocar fuera" para las
  // bandejas de debajo, y el foco no se va del día al pulsar.
  panel.addEventListener("mousedown", (event) => {
    event.stopPropagation();
    event.preventDefault();
  });
  panel.addEventListener("click", (event) => {
    const paso = event.target.closest(".calendario__paso");
    if (paso && !paso.disabled) return pasarMesCalendario(Number(paso.dataset.paso));
    if (event.target.closest(".calendario__hoy")) return elegirDiaCalendario(hoy());
    const dia = event.target.closest(".calendario__dia");
    if (dia && !dia.disabled) elegirDiaCalendario(dia.dataset.iso);
  });
  // Eligiendo la vuelta, el viaje se estira hasta donde tengas el ratón.
  calendario.rejilla.addEventListener("mouseover", (event) => {
    const dia = event.target.closest(".calendario__dia");
    if (dia) rangoCalendario(dia.dataset.iso);
  });
  calendario.rejilla.addEventListener("mouseleave", () => rangoCalendario());
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Tab") return cerrarCalendario();
    event.stopPropagation();
    const { campo, marcado } = calendario;
    const pasos = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (event.key in pasos) {
      event.preventDefault();
      moverCalendario(moverDiaIso(marcado, pasos[event.key], campo.min, campo.max));
    } else if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      pasarMesCalendario(event.key === "PageUp" ? -1 : 1);
    } else if ((event.key === "Enter" || event.key === " ") && event.target.closest(".calendario__rejilla")) {
      event.preventDefault();
      elegirDiaCalendario(marcado);
    } else if (event.key === "Escape") {
      event.preventDefault();
      cerrarCalendario({ volver: true });
    }
  });
  document.addEventListener("mousedown", (event) => {
    if (calendario.campo && event.target !== calendario.campo && !calendario.ancla?.contains(event.target)) cerrarCalendario();
  });
  addEventListener("scroll", (event) => {
    const { ancla } = calendario;
    if (!ancla || panel.contains(event.target)) return;
    const { top, left } = ancla.getBoundingClientRect();
    if (Math.abs(top - calendario.top) > 2 || Math.abs(left - calendario.left) > 2) cerrarCalendario();
  }, { capture: true, passive: true });
  addEventListener("resize", () => cerrarCalendario());
  addEventListener("blur", () => cerrarCalendario());
}

function abrirCalendario(campo, ancla = campo) {
  if (!calendario) crearCalendario();
  if (calendario.campo === campo) return cerrarCalendario({ volver: true });
  cerrarCalendario();
  cerrarDesplegable();
  soltarRotulo();
  Object.assign(calendario, { campo, ancla });
  const pareja = parejaDeFecha(campo);
  // Sin fecha, empiezo donde tenga sentido: en la vuelta, desde la ida.
  const desdeOtro = pareja && campo === pareja[1] ? pareja[0].value : "";
  const inicio = campo.value || desdeOtro || hoy();
  calendario.marcado = moverDiaIso(inicio, 0, campo.min, campo.max);
  const { panel, semana, antes, despues, hoy: botonHoy } = calendario;
  // Lunes primero, con el nombre del día en el idioma de la extensión.
  const corto = new Intl.DateTimeFormat(localeActual(), { weekday: "narrow" });
  semana.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
    const letra = document.createElement("span");
    letra.textContent = corto.format(new Date(2026, 10, 30 + i));
    return letra;
  }));
  antes.setAttribute("aria-label", tr("cristalFecha.antes"));
  despues.setAttribute("aria-label", tr("cristalFecha.despues"));
  botonHoy.textContent = tr("cristalFecha.hoy");
  botonHoy.hidden = Boolean((campo.min && hoy() < campo.min) || (campo.max && hoy() > campo.max));
  panel.setAttribute("aria-label", campo.getAttribute("aria-label") ?? tr("cristalFecha.titulo"));
  panel.hidden = false;
  pintarCalendario();
  colocarCalendario();
  restartAnimation(panel, "is-entra");
  calendario.rejilla.querySelector(".is-marcado")?.focus({ preventScroll: true });
}

// Tiene que caber entero: una lista se puede desplazar por dentro, un mes no.
// Debajo del campo si cabe; si no, encima, y si tampoco, donde quepa más.
function colocarCalendario() {
  const { panel, ancla } = calendario;
  const rect = ancla.getBoundingClientRect();
  Object.assign(calendario, { top: rect.top, left: rect.left });
  const { offsetWidth: ancho, offsetHeight: alto } = panel;
  const debajo = innerHeight - rect.bottom - 10;
  const encima = rect.top - 10;
  const arriba = alto > debajo && encima > debajo;
  const y = arriba ? Math.max(rect.top - 4 - alto, 6) : Math.min(rect.bottom + 4, innerHeight - alto - 6);
  const x = Math.min(Math.max(rect.left, 6), innerWidth - ancho - 6);
  panel.style.translate = `${Math.round(x)}px ${Math.round(Math.max(y, 6))}px`;
  panel.classList.toggle("is-arriba", arriba);
}

function pintarCalendario(paso = 0) {
  const { campo, marcado, titulo, rejilla, antes, despues, pista } = calendario;
  const [anio, mes] = marcado.split("-").map(Number);
  Object.assign(calendario, { anio, mes });
  const nombre = new Intl.DateTimeFormat(localeActual(), { month: "long", year: "numeric" }).format(new Date(anio, mes - 1, 1));
  titulo.textContent = nombre.charAt(0).toLocaleUpperCase(localeActual()) + nombre.slice(1);
  const atras = mesVecino(anio, mes, -1);
  const alante = mesVecino(anio, mes, 1);
  antes.disabled = !mesConDias(atras.anio, atras.mes, campo.min, campo.max);
  despues.disabled = !mesConDias(alante.anio, alante.mes, campo.min, campo.max);
  const largo = new Intl.DateTimeFormat(localeActual(), { weekday: "long", day: "numeric", month: "long" });
  // Con ida y vuelta mandan los dos extremos del rango, no el día suelto.
  const elegido = parejaDeFecha(campo) ? "" : campo.value;
  rejilla.replaceChildren(...rejillaMes(anio, mes, { min: campo.min, max: campo.max, elegido }).map((d, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "calendario__dia";
    boton.dataset.iso = d.iso;
    boton.textContent = d.dia;
    boton.tabIndex = d.iso === marcado ? 0 : -1;
    boton.disabled = d.apagado;
    boton.style.setProperty("--i", i);
    boton.setAttribute("aria-label", largo.format(new Date(anio, Number(d.iso.slice(5, 7)) - 1, d.dia)));
    boton.classList.toggle("is-fuera", d.fuera);
    boton.classList.toggle("is-hoy", d.hoy);
    boton.classList.toggle("is-elegido", d.elegido);
    boton.classList.toggle("is-marcado", d.iso === marcado);
    if (d.elegido) boton.setAttribute("aria-pressed", "true");
    return boton;
  }));
  rangoCalendario();
  const pareja = parejaDeFecha(campo);
  pista.textContent = pareja ? tr(campo === pareja[0] ? "cristalFecha.ida" : "cristalFecha.vuelta") : "";
  if (paso && !sinMovimiento.matches) restartAnimation(rejilla, paso < 0 ? "is-pasa-atras" : "is-pasa-alante");
}

// El tramo del viaje, de la ida a la vuelta. Pasando el ratón mientras eliges
// la vuelta, se estira hasta ese día para que veas cómo queda.
function rangoCalendario(encima = "") {
  const pareja = parejaDeFecha(calendario.campo);
  let desde = pareja?.[0].value ?? "";
  let hasta = pareja?.[1].value ?? "";
  if (pareja && encima && calendario.campo === pareja[1] && desde && encima >= desde) hasta = encima;
  const dias = rejillaMes(calendario.anio, calendario.mes, { desde, hasta });
  for (const [i, boton] of [...calendario.rejilla.children].entries()) {
    boton.classList.toggle("is-rango", dias[i].enRango);
    boton.classList.toggle("is-inicio", dias[i].inicio);
    boton.classList.toggle("is-fin", dias[i].fin);
  }
}

function moverCalendario(iso) {
  if (!iso) return;
  const mismoMes = iso.slice(0, 7) === calendario.marcado.slice(0, 7);
  const paso = iso < calendario.marcado ? -1 : 1;
  calendario.marcado = iso;
  if (mismoMes) {
    for (const boton of calendario.rejilla.children) {
      const es = boton.dataset.iso === iso;
      boton.classList.toggle("is-marcado", es);
      boton.tabIndex = es ? 0 : -1;
    }
  } else {
    pintarCalendario(paso);
  }
  calendario.rejilla.querySelector(".is-marcado")?.focus({ preventScroll: true });
}

function pasarMesCalendario(paso) {
  const { campo, marcado } = calendario;
  const destino = mesVecino(calendario.anio, calendario.mes, paso);
  if (!mesConDias(destino.anio, destino.mes, campo.min, campo.max)) return;
  // El mismo día del otro mes, o el último si no lo tiene (31 de marzo → 30 de abril).
  const ultimo = new Date(destino.anio, destino.mes, 0).getDate();
  const dia = Math.min(Number(marcado.slice(8)), ultimo);
  const iso = `${destino.anio}-${String(destino.mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  calendario.marcado = moverDiaIso(iso, 0, campo.min, campo.max);
  pintarCalendario(paso);
  calendario.rejilla.querySelector(".is-marcado")?.focus({ preventScroll: true });
}

function elegirDiaCalendario(iso) {
  const { campo } = calendario;
  if ((campo.min && iso < campo.min) || (campo.max && iso > campo.max)) return;
  if (campo.value !== iso) {
    campo.value = iso;
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    campo.dispatchEvent(new Event("change", { bubbles: true }));
  }
  const pareja = parejaDeFecha(campo);
  // Puesta la ida, sigo en la vuelta sin cerrar: el panel se queda donde está.
  if (pareja && campo === pareja[0] && calendario.panel.isConnected) {
    calendario.campo = pareja[1];
    calendario.ancla = pareja[1];
    const vuelta = pareja[1].value;
    calendario.marcado = moverDiaIso(vuelta && vuelta >= iso ? vuelta : iso, 0, pareja[1].min, pareja[1].max);
    pintarCalendario();
    restartAnimation(calendario.pista, "is-cambia");
    calendario.rejilla.querySelector(".is-marcado")?.focus({ preventScroll: true });
    return;
  }
  const elegido = calendario.rejilla.querySelector(`[data-iso="${iso}"]`);
  if (!elegido || sinMovimiento.matches) return cerrarCalendario({ volver: true });
  // Un golpecito en el día antes de cerrar, para que se vea qué has elegido.
  for (const boton of calendario.rejilla.children) boton.classList.toggle("is-elegido", boton === elegido);
  restartAnimation(elegido, "is-golpe");
  setTimeout(() => {
    if (calendario.campo === campo) cerrarCalendario({ volver: true });
  }, 170);
}

function cerrarCalendario({ volver = false } = {}) {
  const ancla = calendario?.ancla;
  if (!calendario?.campo) return;
  calendario.campo = null;
  calendario.ancla = null;
  calendario.panel.hidden = true;
  if (volver && ancla?.isConnected) ancla.focus({ preventScroll: true });
}

// Para todos los campos de fecha del popup, también los que se crean luego
// (la tira de días de un gasto, lo pendiente). Escribir a mano sigue igual.
function esFechaCristal(nodo) {
  return nodo instanceof HTMLInputElement && nodo.type === "date" && !nodo.disabled && !nodo.readOnly;
}

document.addEventListener("click", (event) => {
  if (!esFechaCristal(event.target)) return;
  event.preventDefault();
  abrirCalendario(event.target);
}, true);

document.addEventListener("keydown", (event) => {
  if (!esFechaCristal(event.target)) return;
  if ((event.altKey && event.key === "ArrowDown") || event.key === "F4" || event.key === " ") {
    event.preventDefault();
    event.stopPropagation();
    abrirCalendario(event.target);
  }
}, true);

// Cada letra va en su pieza para poder girarla sola. Si cambias otra vez a
// medias, las piezas viejas ya no están en el botón y sus vueltas no pintan nada.
const PANEL_PASO = 55;

function girarPanel(nodo, antes, despues) {
  const letras = panelSalidas(antes, despues).map((vuelta, i) => {
    const letra = document.createElement("span");
    letra.className = "panel__letra";
    letra.textContent = vuelta[0];
    letra.addEventListener("animationend", () => letra.classList.remove("is-girando"));
    vuelta.slice(1).forEach((c, k) => setTimeout(() => {
      letra.textContent = c;
      restartAnimation(letra, "is-girando");
    }, i * 90 + (k + 1) * PANEL_PASO));
    return letra;
  });
  nodo.replaceChildren(...letras);
}

// El globo del buscador: gira hasta el país de la divisa que marcas. Sin costas,
// que pesarían más que todo el popup: la retícula y un punto por cada divisa.
const GLOBO_RADIO = 13;
const GLOBO_GIRO = 650;

function crearGlobo() {
  const nodo = document.createElementNS(SVG_NS, "svg");
  nodo.setAttribute("class", "globo");
  nodo.setAttribute("viewBox", `${-GLOBO_RADIO - 2} ${-GLOBO_RADIO - 2} ${2 * GLOBO_RADIO + 4} ${2 * GLOBO_RADIO + 4}`);
  nodo.setAttribute("aria-hidden", "true");
  nodo.innerHTML = `<circle class="globo__mar" r="${GLOBO_RADIO}"/><path class="globo__reticula"/><g class="globo__puntos"></g><circle class="globo__marca" r="1.9"/>`;
  const reticula = nodo.querySelector(".globo__reticula");
  const marca = nodo.querySelector(".globo__marca");
  const puntos = Object.keys(LUGAR_DIVISA).map((code) => {
    const punto = document.createElementNS(SVG_NS, "circle");
    punto.setAttribute("class", "globo__punto");
    punto.setAttribute("r", "0.75");
    nodo.querySelector(".globo__puntos").appendChild(punto);
    return { code, punto };
  });

  let centro = LUGAR_DIVISA.EUR;
  let destino = "EUR";
  let vuelta = 0;

  function pintar(c) {
    reticula.setAttribute("d", reticulaGlobo(c, GLOBO_RADIO));
    for (const { code, punto } of puntos) {
      const p = proyectar(LUGAR_DIVISA[code], c, GLOBO_RADIO);
      punto.style.display = p.visible && code !== destino ? "" : "none";
      punto.setAttribute("cx", p.x.toFixed(1));
      punto.setAttribute("cy", p.y.toFixed(1));
    }
    const m = proyectar(LUGAR_DIVISA[destino], c, GLOBO_RADIO);
    marca.setAttribute("cx", m.x.toFixed(1));
    marca.setAttribute("cy", m.y.toFixed(1));
  }

  function ir(code, animar = true) {
    if (!LUGAR_DIVISA[code] || code === destino && animar) return;
    destino = code;
    cancelAnimationFrame(vuelta);
    if (!animar || sinMovimiento.matches) {
      centro = LUGAR_DIVISA[code];
      return pintar(centro);
    }
    const camino = giroGlobo(centro, LUGAR_DIVISA[code]);
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / GLOBO_GIRO, 1);
      centro = camino(1 - (1 - t) ** 3);
      pintar(centro);
      if (t < 1) vuelta = requestAnimationFrame(paso);
      else restartAnimation(marca, "is-llega");
    };
    vuelta = requestAnimationFrame(paso);
  }

  pintar(centro);
  return { nodo, ir };
}

function crearBandera(code) {
  const bandera = document.createElement("span");
  bandera.className = "buscador__bandera";
  bandera.setAttribute("aria-hidden", "true");
  bandera.textContent = banderaDivisa(code);
  return bandera;
}

function populateSelects(pair) {
  buscadores.from = crearBuscador("from");
  buscadores.to = crearBuscador("to");
  buscadores.from.poner(pair.from);
  buscadores.to.poner(pair.to);
}

const TIMEOUT_MS = 8000;

async function fetchRate(from, to) {
  const url = urlTasa(from, to);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = aFormatoV1(await response.json());
    const value = data.rates?.[to];
    if (typeof value !== "number") throw new Error("Respuesta inesperada");

    return { rate: value, date: data.date };
  } finally {
    clearTimeout(timer);
  }
}


// Sin symbols la API devuelve todas las divisas de golpe: una petición al día
// por origen sirve para todas las filas, añadas las que añadas.
async function fetchTodas(from) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    return await pedirTodas(from, null, controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

// Toda la semana de todas las divisas de una vez: son unos pocos días, y así
// sirve también para las que añadas luego sin volver a pedir nada.
async function fetchSemana(from) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    return await pedirTodas(from, startDateFor(7), controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

async function fetchDia(from, to, dia) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(urlTasaDia(from, to, dia), { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = aFormatoV1(await response.json());
    const value = data.rates?.[to];
    if (typeof value !== "number") throw new Error("Respuesta inesperada");
    return { rate: value, date: data.date };
  } finally {
    clearTimeout(timer);
  }
}

const fetchHistory = (from, to, desde) => pedirSerie(from, to, startDateFor(desde));

async function pedirSerie(from, to, desdeIso, hastaIso = "") {
  const url = urlSerie(from, to, desdeIso, hastaIso);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = aFormatoV1(await response.json(), true);
    // La API devuelve un objeto por fecha; el BCE no publica fines de semana
    // ni festivos, así que el número de puntos varía entre peticiones.
    return Object.keys(data.rates ?? {})
      .sort()
      .map((fecha) => ({ fecha, valor: data.rates[fecha]?.[to] }))
      .filter((p) => typeof p.valor === "number");
  } finally {
    clearTimeout(timer);
  }
}


// Quitar y volver a poner la clase no basta: el navegador agrupa los dos
// cambios y la animación no se reinicia. Leer offsetWidth le obliga a mirar.
function restartAnimation(node, className) {
  if (className) node.classList.remove(className);
  node.style.animation = "none";
  void node.offsetWidth;
  node.style.animation = "";
  if (className) node.classList.add(className);
}

function hideTrend() {
  dejarDeMirar();
  quitarMedida();
  escalaGrafico = null;
  pintarOtra(null);
  pintarPasado(null);
  pintarMovil();
  pararTransformar();
  el.trendAnios.replaceChildren();
  serie = [];
  coords = [];
  retiradasGrafico = [];
  el.trendMonedas.replaceChildren();
  el.trendCajero.hidden = true;
  hayGrafico = false;
  pintarVista();
  el.trendLine.setAttribute("d", "");
  el.trendArea.setAttribute("d", "");
  pararCuentaCambio();
  cambioPintado = null;
  el.trendChange.textContent = "";
  el.trendChange.classList.remove("is-up", "is-down");
  pintarMomento(null);
  pintarDiaSemana(null);
  pintarMesTasa(null);
  parDeLaSerie = "";
  pintarCuadritos(null);
  pintarAbanico(null);
  pintarCambioDia();
}

// Las coordenadas van sobre el viewBox de 100x28; en porcentaje valen tal cual
// para colocar encima cosas en HTML.
function colocar(nodo, { x, y }) {
  nodo.style.left = `${x}%`;
  nodo.style.top = `${(y / 28) * 100}%`;
}

function mirar(i) {
  const punto = serie[i];
  colocar(el.punto, coords[i]);
  el.guia.style.left = `${coords[i].x}%`;
  el.lienzo.style.setProperty("--mirando-x", `${coords[i].x}%`);
  el.tipFecha.textContent = fechaCorta(punto.fecha);
  el.tipValor.textContent = nfRate.format(punto.valor);
  const enViaje = viajesGrafico.find((f) => i >= f.i1 && i <= f.i2);
  el.tipViaje.hidden = !enViaje;
  if (enViaje) el.tipViaje.textContent = `${enViaje.bandera} ${enViaje.nombre}`.trim();
  const apuntado = notasDeSerie.find((n) => n.i === i);
  el.tipNota.hidden = !apuntado;
  if (apuntado) el.tipNota.textContent = `✎ ${apuntado.nota}`;
  const sacaste = retiradasGrafico.filter((r) => r.i === i);
  el.tipCajero.hidden = !sacaste.length;
  if (sacaste.length) {
    const [r] = sacaste;
    el.tipCajero.textContent = `💵 ${nf.format(sacaste.reduce((s, x) => s + x.cantidad, 0))} ${r.divisa} · ${signoPct(r.sobre)}`;
    el.tipCajero.dataset.tono = r.sobre > 0.03 ? "caro" : "bien";
  }

  // Centrado sobre el punto, pero pegado al borde si no cabe: en los extremos
  // se salía de la tarjeta y lo cortaba el overflow.
  const ancho = el.lienzo.clientWidth;
  const tip = el.tip.offsetWidth;
  const centro = (coords[i].x / 100) * ancho;
  el.tip.style.left = `${Math.min(Math.max(centro - tip / 2, 0), ancho - tip)}px`;
  el.tip.style.top = el.punto.style.top;

  // La primera vez no quiero que venga deslizándose desde donde se quedó la
  // última: coloco, obligo a pintar y luego ya enciendo las transiciones.
  if (mirando === null) void el.lienzo.offsetWidth;
  el.lienzo.classList.add("is-mirando");
  mirando = i;
}

function dejarDeMirar() {
  el.lienzo.classList.remove("is-mirando");
  mirando = null;
}

// Arrastrando se mide un tramo: desde dónde empezaste hasta donde estás.
// Al soltar se queda puesto hasta que sales del gráfico o vuelves a pulsar.
let anclaMedida = null;
let midiendo = false;
let hayMedida = false;
let yaMedido = false;

function indiceDelPuntero(event) {
  const rect = el.lienzo.getBoundingClientRect();
  return indiceCercano(((event.clientX - rect.left) / rect.width) * 100, serie.length);
}

function onPunteroGrafico(event) {
  if (serie.length < 2) return;
  const i = indiceDelPuntero(event);
  if (midiendo && i !== anclaMedida) {
    yaMedido = true;
    pintarMedida(anclaMedida, i);
    return;
  }
  if (!hayMedida && i !== mirando) mirar(i);
}

function empezarMedida(event) {
  if (serie.length < 2 || event.button > 0) return;
  quitarMedida();
  anclaMedida = indiceDelPuntero(event);
  midiendo = true;
  yaMedido = false;
  el.lienzo.setPointerCapture?.(event.pointerId);
  mirar(anclaMedida);
}

function soltarMedida() {
  midiendo = false;
}

function pintarMedida(a, b) {
  const t = medirTramo(serie, a, b);
  if (!t) return quitarMedida();
  const izq = coords[t.i].x;
  const der = coords[t.j].x;
  el.tramo.style.left = `${izq}%`;
  el.tramo.style.width = `${der - izq}%`;
  const tono = t.cambio > 0 ? "sube" : t.cambio < 0 ? "baja" : "";
  el.tramo.dataset.tono = tono;
  el.tramoTexto.dataset.tono = tono;
  // En dos líneas, el cambio y lo que es en dinero: en una no cabía. Con 1, que
  // es lo que se pone para ver la tasa, lo del dinero son céntimos sueltos.
  const importe = leerImporte(el.amount.value);
  const lineas = textoTramo(t, { cantidad: importe === 1 ? null : importe, from: el.from.value, to: el.to.value }).split(" · ");
  el.tramoTexto.replaceChildren(...lineas.map((linea) => {
    const span = document.createElement("span");
    span.textContent = linea;
    return span;
  }));
  // Encima del centro del tramo, pero sin salirse por los lados, como el tip.
  const ancho = el.lienzo.clientWidth;
  const caja = el.tramoTexto.offsetWidth;
  const centro = (((izq + der) / 2) / 100) * ancho;
  el.tramoTexto.style.left = `${Math.min(Math.max(centro - caja / 2, 0), Math.max(ancho - caja, 0))}px`;
  if (!hayMedida) restartAnimation(el.tramo, "is-entra");
  el.lienzo.classList.add("is-midiendo");
  hayMedida = true;
}

function quitarMedida() {
  hayMedida = false;
  el.lienzo.classList.remove("is-midiendo");
}

// Al pulsar un día, a la pestaña del día con esa fecha puesta. Antes, un latido
// en el punto para que se vea qué has pulsado.
function irAlDia(conTeclado) {
  const dia = mirando === null ? null : diaDelGrafico(serie, mirando);
  if (!dia) return;
  restartAnimation(el.punto, "is-pulsado");
  const ir = () => {
    // Primero la fecha y luego la pestaña: al revés pedía la tasa dos veces.
    ponerFecha(dia);
    cambiarVista("fecha");
    restartAnimation(el.fechaCampo, "is-cambiado");
    if (conTeclado) el.fechaCampo.focus();
  };
  if (sinMovimiento.matches) ir();
  else setTimeout(ir, 200);
}

function onTeclaGrafico(event) {
  if (serie.length < 2) return;
  if (event.key === "Enter") {
    event.preventDefault();
    irAlDia(true);
    return;
  }
  const ultimo = serie.length - 1;
  const actual = mirando ?? ultimo;
  const destino = {
    ArrowLeft: Math.max(actual - 1, 0),
    ArrowRight: Math.min(actual + 1, ultimo),
    Home: 0,
    End: ultimo,
  }[event.key];
  if (destino === undefined) return;
  event.preventDefault();
  if (event.shiftKey) {
    anclaMedida ??= actual;
    mirar(destino);
    if (destino === anclaMedida) quitarMedida();
    else pintarMedida(anclaMedida, destino);
    return;
  }
  anclaMedida = null;
  quitarMedida();
  mirar(destino);
}

function pintarExtremos(values) {
  const { max, min } = extremos(values);
  // Con la tasa quieta máximo y mínimo son el mismo punto, y dos marcas una
  // encima de otra solo confunden.
  const plano = values[max] === values[min];
  el.marcaMax.hidden = plano;
  el.marcaMin.hidden = plano;
  el.pie.hidden = plano;
  if (plano) return;

  colocar(el.marcaMax, coords[max]);
  colocar(el.marcaMin, coords[min]);
  el.pieMin.textContent = `${nfRate.format(values[min])} · ${fechaCorta(serie[min].fecha)}`;
  el.pieMax.textContent = `${nfRate.format(values[max])} · ${fechaCorta(serie[max].fecha)}`;
  el.pieMin.setAttribute("aria-label", tr("grafico.minimo", { valor: el.pieMin.textContent }));
  el.pieMax.setAttribute("aria-label", tr("grafico.maximo", { valor: el.pieMax.textContent }));

  if (deslizandoGrafico) return;
  restartAnimation(el.marcaMax);
  restartAnimation(el.marcaMin);
  restartAnimation(el.pie);
}

// Al cambiar de periodo el porcentaje corre del que había al nuevo, como la
// cifra del resultado. El color va directo al final, que si no pasa por el gris.
let cambioPintado = null;
let cuentaCambio = null;

function pararCuentaCambio() {
  if (!cuentaCambio) return;
  cancelAnimationFrame(cuentaCambio.raf);
  cuentaCambio = null;
}

function contarCambio(hasta) {
  pararCuentaCambio();
  const desde = cambioPintado;
  cambioPintado = hasta;
  el.trendChange.textContent = nfPercent.format(hasta);
  if (sinMovimiento.matches || desde === null || desde === hasta) return;
  const yo = {};
  cuentaCambio = yo;
  const paso = (ahora) => {
    if (cuentaCambio !== yo) return;
    yo.empieza ??= ahora;
    const t = (ahora - yo.empieza) / 400;
    el.trendChange.textContent = nfPercent.format(cifraEnMarcha(desde, hasta, t, 4));
    if (t >= 1) return pararCuentaCambio();
    yo.raf = requestAnimationFrame(paso);
  };
  el.trendChange.textContent = nfPercent.format(desde);
  yo.raf = requestAnimationFrame(paso);
}

function renderTrend(puntos) {
  quitarMedida();
  // Con menos de dos puntos no hay nada que dibujar ni con qué comparar.
  if (puntos.length < 2) {
    hideTrend();
    return;
  }

  dejarDeMirar();
  pararTransformar();
  // Mismo par y otro periodo: la curva se transforma en la nueva en vez de
  // borrarse y dibujarse otra vez desde la izquierda.
  const vieja = coords.length > 1 && !el.trend.hidden && !sinMovimiento.matches
    && parDeLaSerie === `${el.from.value}-${el.to.value}` ? coords : null;
  deslizarMarcas(Boolean(vieja));
  serie = puntos;
  const values = puntos.map((p) => p.valor);
  const otra = otraEnSerie();
  const pasada = pasadaEnSerie();
  escalaGrafico = escalaConExtras(values, otra, pasada);
  coords = coordenadas(values, escalaGrafico);
  pintarOtra(otra);
  pintarPasado(pasada);
  pintarMovil();

  const { line, area } = trazos(coords);
  el.trendLine.setAttribute("d", line);
  el.trendArea.setAttribute("d", area);
  pintarAniosGrafico(puntos);

  const first = values[0];
  const last = values[values.length - 1];
  const change = first === 0 ? 0 : (last - first) / first;

  contarCambio(change);
  el.trend.dataset.tendencia = change > 0 ? "sube" : change < 0 ? "baja" : "";
  el.trendChange.classList.toggle("is-up", change > 0);
  el.trendChange.classList.toggle("is-down", change < 0);

  hayGrafico = true;
  pintarVista();
  pintarMomento(values);
  pintarDiaSemana(puntos);
  pintarMesTasa(puntos);
  parDeLaSerie = `${el.from.value}-${el.to.value}`;
  pintarCuadritos(puntos);
  pintarAbanico(puntos);
  pintarCambioDia(true);
  mirarUltimaVez();
  if (el.trend.hidden) return;
  if (vieja) transformarCurva(vieja, coords, { line, area });
  dibujarLinea(Boolean(vieja));
}

// Las rayas de cada año caen de una en una, de izquierda a derecha.
function pintarAniosGrafico(puntos) {
  el.trendAnios.replaceChildren(...marcasDeAnio(puntos).map(({ anio, x }, i) => {
    const marca = document.createElement("span");
    marca.className = "trend__anio";
    marca.style.left = `${x}%`;
    marca.style.setProperty("--i", i);
    marca.textContent = anio;
    return marca;
  }));
}

// La foto del gráfico va siempre en oscuro, como la tarjeta del viaje. Los
// colores repetidos aquí porque el canvas no lee variables CSS.
const FOTO_ANCHO = 1200;
const FOTO_ALTO = 675;
const FOTO_COLORES = { fondo: "#0B0E13", texto: "#E6EDF3", tenue: "#8B949E", sube: "#4EA96B", baja: "#E5534B", igual: "#E8B75C" };
// La foto va siempre en oscuro: con el modo para daltónicos, los de la paleta oscura.
const FOTO_DALTONICO = { sube: "#56A8F0", baja: "#F0A030" };
const FOTO_LETRA = 'system-ui, -apple-system, "Segoe UI", Inter, sans-serif';
const FOTO_MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

function dibujarFotoGrafico(p, anios) {
  const lienzo = document.createElement("canvas");
  lienzo.width = FOTO_ANCHO;
  lienzo.height = FOTO_ALTO;
  const ctx = lienzo.getContext("2d");
  const c = document.documentElement.hasAttribute("data-daltonico") ? { ...FOTO_COLORES, ...FOTO_DALTONICO } : FOTO_COLORES;
  const tono = c[p.tono];
  const m = 64;

  ctx.fillStyle = c.fondo;
  ctx.fillRect(0, 0, FOTO_ANCHO, FOTO_ALTO);
  for (const [x, y, r, alfa] of [[180, 80, 640, "38"], [1100, 640, 560, "22"]]) {
    const mancha = ctx.createRadialGradient(x, y, 0, x, y, r);
    mancha.addColorStop(0, `${tono}${alfa}`);
    mancha.addColorStop(1, `${tono}00`);
    ctx.fillStyle = mancha;
    ctx.fillRect(0, 0, FOTO_ANCHO, FOTO_ALTO);
  }
  const grano = ctx.getImageData(0, 0, FOTO_ANCHO, FOTO_ALTO);
  for (let i = 0; i < grano.data.length; i += 4) {
    const ruido = (Math.random() - 0.5) * 12;
    grano.data[i] += ruido;
    grano.data[i + 1] += ruido;
    grano.data[i + 2] += ruido;
  }
  ctx.putImageData(grano, 0, 0);

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = c.tenue;
  ctx.font = `600 18px ${FOTO_LETRA}`;
  ctx.letterSpacing = "4px";
  ctx.fillText("CONVERSORDIVISAS", m, m + 10);
  ctx.letterSpacing = "0px";
  ctx.fillStyle = c.texto;
  ctx.font = `700 64px ${FOTO_LETRA}`;
  ctx.fillText(p.par, m, m + 88);
  ctx.fillStyle = c.tenue;
  ctx.font = `400 24px ${FOTO_LETRA}`;
  ctx.fillText(`${p.periodo} · ${p.fechas}`, m, m + 126);

  ctx.textAlign = "right";
  ctx.fillStyle = tono;
  ctx.font = `700 64px ${FOTO_MONO}`;
  ctx.fillText(p.cambioTexto, FOTO_ANCHO - m, m + 88);
  ctx.fillStyle = c.texto;
  ctx.font = `500 24px ${FOTO_MONO}`;
  ctx.fillText(p.tasa, FOTO_ANCHO - m, m + 126);
  ctx.textAlign = "left";

  // La curva, con aire arriba y abajo para las etiquetas del máximo y el mínimo.
  const arriba = 260;
  const abajo = FOTO_ALTO - m - 20;
  const ancho = FOTO_ANCHO - m * 2;
  const xy = ({ x, y }) => [m + x * ancho, arriba + y * (abajo - arriba)];

  // Los años en su propia fila, abajo del todo: más arriba se pisaban con el mínimo.
  ctx.font = `500 16px ${FOTO_MONO}`;
  for (const { anio, x } of anios) {
    const px = m + x * ancho;
    ctx.strokeStyle = `${c.tenue}55`;
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, arriba - 30);
    ctx.lineTo(px, FOTO_ALTO - 22);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = c.tenue;
    ctx.fillText(String(anio), px + 6, FOTO_ALTO - 22);
  }

  const relleno = ctx.createLinearGradient(0, arriba, 0, FOTO_ALTO);
  relleno.addColorStop(0, `${tono}55`);
  relleno.addColorStop(1, `${tono}00`);
  ctx.beginPath();
  p.curva.forEach((punto, i) => ctx[i ? "lineTo" : "moveTo"](...xy(punto)));
  ctx.lineTo(m + ancho, FOTO_ALTO);
  ctx.lineTo(m, FOTO_ALTO);
  ctx.closePath();
  ctx.fillStyle = relleno;
  ctx.fill();

  ctx.beginPath();
  p.curva.forEach((punto, i) => ctx[i ? "lineTo" : "moveTo"](...xy(punto)));
  ctx.strokeStyle = tono;
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.shadowColor = `${tono}AA`;
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // El máximo y el mínimo, con la etiqueta hacia dentro para que no se salga.
  const etiqueta = ({ i, texto }, nombre, encima) => {
    const [x, y] = xy(p.curva[i]);
    ctx.fillStyle = c.texto;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `500 18px ${FOTO_MONO}`;
    const linea = `${nombre} ${texto}`;
    const w = ctx.measureText(linea).width;
    const lx = Math.min(Math.max(x - w / 2, m), FOTO_ANCHO - m - w);
    ctx.fillStyle = c.tenue;
    ctx.fillText(linea, lx, encima ? y - 18 : y + 34);
  };
  etiqueta(p.max, tr("fotoGrafico.max"), true);
  if (p.min.i !== p.max.i) etiqueta(p.min, tr("fotoGrafico.min"), false);

  // Hoy, con un aro, que es donde se mira primero.
  const [hx, hy] = xy(p.curva[p.curva.length - 1]);
  ctx.strokeStyle = tono;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hx, hy, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = tono;
  ctx.beginPath();
  ctx.arc(hx, hy, 6, 0, Math.PI * 2);
  ctx.fill();
  return lienzo;
}

const fotoEnPng = (lienzo) => new Promise((resolver, fallar) => {
  lienzo.toBlob((b) => (b ? resolver(b) : fallar(new Error("sin imagen"))), "image/png");
});

function bajarFoto(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `${nombre}.png`;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Copia la foto; con Shift, o si el portapapeles no la quiere, la descarga.
async function onFotoGrafico(event) {
  const p = piezasGrafico(serie, { from: el.from.value, to: el.to.value, dias });
  if (!p || parDeLaSerie !== `${el.from.value}-${el.to.value}`) return;
  const anios = marcasDeAnio(serie).map(({ anio, x }) => ({ anio, x: (x - PAD_X) / (100 - PAD_X * 2) }));
  const blob = fotoEnPng(dibujarFotoGrafico(p, anios));
  restartAnimation(el.trend, "is-foto");
  let copiada = false;
  if (!event.shiftKey) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      copiada = true;
    } catch (error) {
      console.warn("No se pudo copiar el gráfico", error);
    }
  }
  if (!copiada) bajarFoto(await blob, `conversordivisas-${p.archivo}`);
  restartAnimation(el.trendFoto, "is-hecho");
  avisar(tr(copiada ? "fotoGrafico.copiada" : "fotoGrafico.bajada"), true);
}

const serieAlDia = () => serie.length > 1 && parDeLaSerie === `${el.from.value}-${el.to.value}`;

function onCsvGrafico() {
  if (!serieAlDia()) return;
  const from = el.from.value;
  const to = el.to.value;
  const otra = otraEnSerie() ? { code: compararCon, puntos: serieEncima.puntos } : null;
  bajarCsv(csvGrafico(serie, { from, to, otra, pasada: pasadaEnSerie() }), `${from}-${to}-${dias}`.toLowerCase());
  restartAnimation(el.trendCsv, "is-hecho");
  avisar(tr("csvGrafico.bajado", { n: serie.length }), true);
}

let transformando = null;

function pararTransformar() {
  if (!transformando) return;
  cancelAnimationFrame(transformando.raf);
  el.trendLine.setAttribute("d", transformando.final.line);
  el.trendArea.setAttribute("d", transformando.final.area);
  transformando = null;
}

// Mientras la curva se transforma, los puntos de hoy, el máximo, el mínimo y la
// media van a su sitio nuevo con ella, en vez de apagarse y volver a salir.
let deslizandoGrafico = false;
let finDeslizar = 0;

function deslizarMarcas(si) {
  clearTimeout(finDeslizar);
  deslizandoGrafico = si;
  el.trend.classList.toggle("is-deslizando", si);
  if (si) finDeslizar = setTimeout(() => deslizarMarcas(false), 700);
}

function transformarCurva(desde, hasta, final) {
  const a = remuestrear(desde);
  const b = remuestrear(hasta);
  const yo = { final };
  transformando = yo;
  const pintar = ({ line, area }) => {
    el.trendLine.setAttribute("d", line);
    el.trendArea.setAttribute("d", area);
  };
  el.trendLine.classList.add("is-transformando");
  pintar(curvaEnMedio(a, b, 0));
  const paso = (ahora) => {
    if (transformando !== yo) return;
    yo.empieza ??= ahora;
    const t = (ahora - yo.empieza) / 650;
    if (t >= 1) return pararTransformar();
    pintar(curvaEnMedio(a, b, t));
    yo.raf = requestAnimationFrame(paso);
  };
  yo.raf = requestAnimationFrame(paso);
}

// El veredicto de arriba sale del mismo periodo que el gráfico: si cambias a
// 7 días, "buen momento" pasa a ser respecto a esa semana.
// Vienes del aviso de "buen momento para cambiar": que se vea dónde lo dice.
let latirMomento = false;
chrome.storage.session.get("latirMomento").then(({ latirMomento: latir }) => {
  if (!latir) return;
  chrome.storage.session.remove("latirMomento");
  latirMomento = true;
  if (!el.momento.hidden) pintarLatido();
}).catch(() => {});

function pintarLatido() {
  latirMomento = false;
  restartAnimation(el.momento, "is-recordado");
}

function pintarMomento(values) {
  const m = values ? momento(values) : null;
  el.momento.hidden = !m;
  el.lineaMedia.style.display = m ? "" : "none";
  el.textoMedia.hidden = !m;
  if (!m) {
    delete el.momento.dataset.veredicto;
    return;
  }

  const texto = textoMomento(m, dias, el.from.value, el.to.value);
  const cambia = el.momento.dataset.veredicto !== m.veredicto;
  el.momento.dataset.veredicto = m.veredicto;
  el.momentoTitulo.textContent = texto.titulo;
  el.momentoDetalle.textContent = texto.detalle;
  el.momento.title = texto.explicacion;
  el.momento.setAttribute("aria-label", tr("momento.aria", { ...texto, dias }));
  if (cambia) restartAnimation(el.momento, "is-nuevo");
  if (latirMomento) pintarLatido();

  // Con transform y no con y1/y2, que los atributos no se pueden deslizar.
  const y = alturaEn(escalaGrafico ?? values)(m.media);
  el.lineaMedia.setAttribute("y1", 0);
  el.lineaMedia.setAttribute("y2", 0);
  el.lineaMedia.style.transform = `translateY(${y}px)`;
  el.textoMedia.style.top = `${(y / 28) * 100}%`;
  if (deslizandoGrafico) return;
  restartAnimation(el.lineaMedia);
  restartAnimation(el.textoMedia);
}

// De lunes a viernes, cada barra lo que ese día se aparta de su semana. Con 7
// días o un mes no hay semanas bastantes y no sale.
function pintarDiaSemana(puntos) {
  const r = puntos ? mejorDiaSemana(puntos) : null;
  el.semana.hidden = !r;
  if (!r) return;
  const medias = r.porDia.map((d) => d.media);
  const max = Math.max(...medias);
  const min = Math.min(...medias);
  // La inicial corta del idioma: en español el miércoles es la X, que con la
  // primera letra martes y miércoles salían iguales.
  const inicial = (dia) => fechas({ weekday: "narrow" }).format(new Date(2026, 0, 4 + dia));
  el.semanaBarras.replaceChildren(...r.porDia.map(({ dia, media }, i) => {
    const barra = document.createElement("span");
    barra.className = "semana__barra";
    barra.style.setProperty("--alto", max === min ? 0.5 : 0.25 + (0.75 * (media - min)) / (max - min));
    barra.style.setProperty("--i", i);
    barra.dataset.dia = inicial(dia);
    if (!r.igual && dia === r.mejor) barra.classList.add("is-mejor");
    return barra;
  }));
  el.semanaTexto.textContent = textoDiaSemana(r);
  el.semana.title = tr("semana.titulo", { semanas: r.semanas });
  el.semana.dataset.igual = r.igual;
}

// Lo mismo con los meses, solo con los cinco años: con uno no hay con qué comparar.
// Cada barra lleva el color de su estación, del azul de enero al ámbar de agosto.
function pintarMesTasa(puntos) {
  const r = puntos && dias === 1825 ? mejorMesTasa(puntos) : null;
  el.mesTasa.hidden = !r;
  if (!r) return;
  const medias = r.meses.map((m) => m.media);
  const max = Math.max(...medias);
  const min = Math.min(...medias);
  const inicial = (mes) => fechas({ month: "narrow" }).format(new Date(2026, mes, 15));
  el.mesTasaBarras.replaceChildren(...r.meses.map(({ mes, media }) => {
    const barra = document.createElement("span");
    barra.className = "semana__barra mes__barra";
    barra.style.setProperty("--alto", max === min ? 0.5 : 0.25 + (0.75 * (media - min)) / (max - min));
    barra.style.setProperty("--i", mes);
    // Lo lejos que está de enero, de 0 a 1 y vuelta: enero 0, julio 1.
    barra.style.setProperty("--calor", (1 - Math.cos((mes * Math.PI) / 6)) / 2);
    barra.dataset.dia = inicial(mes);
    barra.title = nombreMesTasa(mes);
    if (!r.igual && mes === r.mejor) barra.classList.add("is-mejor");
    return barra;
  }));
  el.mesTasaTexto.textContent = textoMesTasa(r);
  el.mesTasa.title = tr("mesTasa.titulo", { anios: r.anios });
}

// Solo con el periodo de un año: con menos son cuatro columnas y con cinco no caben.
let cuadritos = null;

function pintarCuadritos(puntos) {
  cuadritos = puntos && dias === 365 ? cuadritosTasa(puntos) : null;
  el.cuadritos.hidden = !cuadritos;
  if (!cuadritos) return;
  const { semanas, filas, meses, suben, bajan } = cuadritos;
  el.cuadritos.style.setProperty("--semanas", semanas.length);
  el.cuadritosRejilla.style.setProperty("--filas", filas);
  el.cuadritosRejilla.replaceChildren(...semanas.flatMap((semana, s) => semana.map((dia) => {
    const celda = document.createElement("span");
    celda.className = "cuadrito";
    celda.style.setProperty("--s", s);
    if (!dia) return celda;
    celda.dataset.i = dia.i;
    celda.dataset.sentido = dia.sentido;
    celda.dataset.nivel = dia.nivel;
    return celda;
  })));
  // El que empieza en las dos últimas no cabe y se cortaba.
  el.cuadritosMeses.replaceChildren(...meses.filter((m) => m.semana < semanas.length - 2).map(({ semana, mes }) => {
    const nombre = document.createElement("span");
    nombre.style.gridColumnStart = semana + 1;
    nombre.textContent = fechas({ month: "short" }).format(new Date(`${mes}-01T12:00`)).replace(".", "").slice(0, 3);
    return nombre;
  }));
  const sube = document.createElement("span");
  sube.className = "is-up";
  sube.textContent = `▲ ${suben}`;
  const baja = document.createElement("span");
  baja.className = "is-down";
  baja.textContent = `▼ ${bajan}`;
  el.cuadritosCuenta.replaceChildren(sube, baja);
  el.cuadritosCuenta.title = tr("cuadritos.cuenta", { suben, bajan });
  mirarCuadrito(null);
  el.cuadritosRejilla.setAttribute("aria-label", `${tr("cuadritos.cuenta", { suben, bajan })}. ${el.cuadritosTexto.textContent}`);
}

// El día que señalas se ve también en la línea de arriba, que es el mismo.
function mirarCuadrito(celda) {
  el.cuadritosRejilla.querySelector(".is-mirado")?.classList.remove("is-mirado");
  if (!celda) {
    const { mayor } = cuadritos;
    el.cuadritosTexto.textContent = tr("cuadritos.mayor", { fecha: fechaCorta(mayor.fecha), cambio: textoCuadrito(mayor) });
    return;
  }
  celda.classList.add("is-mirado");
  const dia = cuadritos.semanas.flat().find((d) => d?.i === Number(celda.dataset.i));
  el.cuadritosTexto.textContent = [fechaCorta(dia.fecha), textoCuadrito(dia)].filter(Boolean).join(" · ");
  quitarMedida();
  mirar(dia.i);
}

// La barra va a escala fija, de −10 % a +10 %, y no ajustada a cada par: así un
// par tranquilo sale estrecho y uno movido ancho, y se ve cuánto te juegas.
const ESCALA_ABANICO = 0.1;
let abanico = null;

function pintarAbanico(puntos) {
  abanico = puntos ? abanicoTasa(puntos) : null;
  el.abanico.hidden = !abanico;
  if (!abanico) return;
  el.abanico.style.setProperty("--ancho", Math.min(abanico.pct / ESCALA_ABANICO, 1));
  el.abanico.title = tr("abanico.explicacion");
  pintarAbanicoDinero();
  if (!el.pendientes.hidden) pintarRiesgoPendientes();
}

// Con lo que tengas escrito; va aparte porque cambia con cada tecla y la franja no.
function pintarAbanicoDinero() {
  if (!abanico) return;
  const de = parDeLaSerie === `${el.from.value}-${el.to.value}`;
  const texto = textoAbanico(abanico, de ? { cantidad: cantidadOrigen(), from: el.from.value, to: el.to.value } : {});
  el.abanicoRango.textContent = texto.rango;
  el.abanicoDinero.textContent = texto.dinero;
  el.abanicoDinero.hidden = !texto.dinero;
}

// El precio de allí dicho por la voz del navegador en el idioma de allí. Si no
// hay voz de ese idioma, el botón no sale: mejor nada que un japonés en inglés.
let voces = [];
let paraHablar = null;

function cargarVoces() {
  voces = globalThis.speechSynthesis?.getVoices() ?? [];
  pintarDecir();
}

// El lado de allí: arriba, salvo que arriba esté la tuya.
function precioDeAlli() {
  const tuya = miDivisa();
  const cantidad = cantidadOrigen();
  const from = el.from.value;
  const to = el.to.value;
  if (from !== tuya) return { cantidad, code: from, tuyo: rate && to === tuya ? { cantidad: cantidad * rate, code: to } : null };
  if (to !== tuya && rate) return { cantidad: cantidad * rate, code: to, tuyo: { cantidad, code: from } };
  return null;
}

function pintarDecir() {
  const alli = precioDeAlli();
  el.ensenarAbrir.hidden = !(alli?.cantidad > 0);
  el.ensenarAbrir.title = tr("ensenar.abrir");
  el.ensenarAbrir.setAttribute("aria-label", el.ensenarAbrir.title);
  const d = alli ? paraDecir(alli.cantidad, alli.code) : null;
  const voz = d && elegirVoz(voces, d.lang);
  paraHablar = voz ? { ...d, voz } : null;
  el.decir.hidden = !paraHablar;
  if (!paraHablar) return;
  const idioma = new Intl.DisplayNames([localeActual()], { type: "language" }).of(d.lang);
  el.decir.title = tr("decir.titulo", { idioma, texto: d.texto });
  el.decir.setAttribute("aria-label", el.decir.title);
}

let focoAntesDeEnsenar = null;

function abrirEnsenar() {
  const alli = precioDeAlli();
  const e = alli && paraEnsenar(alli.cantidad, alli.code);
  if (!e) return;
  el.ensenar.classList.remove("is-alergia", "is-taxista");
  el.ensenarPrecio.textContent = e.precio;
  el.ensenarPrecio.lang = e.lang;
  el.ensenarFrase.hidden = !e.frase;
  el.ensenarFrase.textContent = e.frase ?? "";
  el.ensenarFrase.lang = e.lang;
  el.ensenarFrase.dir = e.rtl ? "rtl" : "auto";
  // Abajo y pequeño, lo tuyo: para ti, no para el vendedor.
  el.ensenarTuyo.textContent = alli.tuyo ? `≈ ${cifraConversion(alli.tuyo.cantidad)} ${alli.tuyo.code}` : "";
  focoAntesDeEnsenar = document.activeElement;
  el.ensenar.hidden = false;
  el.ensenar.focus();
}

// El mismo cartel con la frase de "cd alergia", para dejársela leer al camarero.
function ensenarAlergia({ que, code } = {}) {
  const frases = frasesAlergia(que, code);
  if (frases.length === 0) return;
  el.ensenar.classList.remove("is-taxista");
  el.ensenar.classList.add("is-alergia");
  el.ensenar.style.setProperty("--frases", frases.length);
  el.ensenarPrecio.removeAttribute("lang");
  el.ensenarPrecio.replaceChildren(...frases.map(({ frase, lang, rtl, bandera }, i) => {
    const linea = document.createElement("span");
    linea.className = "ensenar__linea";
    linea.lang = lang;
    linea.dir = rtl ? "rtl" : "ltr";
    linea.style.setProperty("--i", i);
    linea.textContent = frases.length > 1 && code === "EUR" ? `${bandera} ${frase}` : frase;
    return linea;
  }));
  el.ensenarFrase.hidden = true;
  el.ensenarTuyo.textContent = `${banderaDivisa(code)} ${tr("alergia.tuyo", { que: tr(`alergia.${que}`) })}`;
  focoAntesDeEnsenar = document.activeElement;
  el.ensenar.hidden = false;
  el.ensenar.focus();
}

// La dirección en grande y encima, en su idioma, que la lleve ahí.
function ensenarTaxista(direccion) {
  const aqui = miDivisa();
  const code = destinoDelViaje(viajeActivo(viajes), { aqui, from: el.from.value }) ?? el.from.value;
  const frases = frasesTaxista(code, direccion);
  if (frases.length === 0) return;
  el.ensenar.classList.remove("is-alergia");
  el.ensenar.classList.add("is-taxista");
  el.ensenar.style.setProperty("--frases", frases.length);
  el.ensenarFrase.hidden = false;
  el.ensenarFrase.removeAttribute("lang");
  el.ensenarFrase.dir = "auto";
  el.ensenarFrase.replaceChildren(...frases.map(({ frase, lang, rtl, bandera }, i) => {
    const linea = document.createElement("span");
    linea.className = "ensenar__linea";
    linea.lang = lang;
    linea.dir = rtl ? "rtl" : "ltr";
    linea.style.setProperty("--i", i);
    linea.textContent = frases.length > 1 ? `${bandera} ${frase}` : frase;
    return linea;
  }));
  el.ensenarPrecio.removeAttribute("lang");
  el.ensenarPrecio.textContent = direccion;
  el.ensenarTuyo.textContent = tr(frases[0].prestado ? "taxista.prestado" : "taxista.tuyo");
  focoAntesDeEnsenar = document.activeElement;
  el.ensenar.hidden = false;
  el.ensenar.focus();
}

function cerrarEnsenar() {
  if (el.ensenar.hidden) return false;
  el.ensenar.hidden = true;
  focoAntesDeEnsenar?.focus?.();
  return true;
}

function onDecir() {
  if (!paraHablar) return;
  speechSynthesis.cancel();
  const frase = new SpeechSynthesisUtterance(paraHablar.texto);
  frase.lang = paraHablar.lang;
  frase.voice = paraHablar.voz;
  // Un pelín más despacio: es para repetirlo, no para oírlo de pasada.
  frase.rate = 0.85;
  frase.addEventListener("start", () => el.decir.classList.add("is-hablando"));
  for (const fin of ["end", "error"]) frase.addEventListener(fin, () => el.decir.classList.remove("is-hablando"));
  speechSynthesis.speak(frase);
}

// Se mide ya visible: con el gráfico oculto el SVG tiene ancho cero. El +1 es
// para que el redondeo no deje una rendija al final. Por eso también se llama
// al volver a la pestaña del gráfico, y de paso la línea se vuelve a dibujar.
// Una chispa va en la punta de la línea mientras se dibuja. Los fotogramas van
// a pasos iguales de largo y con la curva del trazo encima, así que avanza
// justo lo que avanza el guion.
function encenderPunta(ancho, alto) {
  const chispa = el.trendChispa;
  chispa.getAnimations().forEach((a) => a.cancel());
  if (sinMovimiento.matches || coords.length < 2) return;
  const camino = recorridoEnPantalla(coords, ancho, alto).map(({ x, y }) => ({ left: `${x}%`, top: `${(y / 28) * 100}%` }));
  chispa.animate(camino, { duration: 900, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
  // Se enciende al salir y se apaga cuando llega, que ahí aparece el punto de hoy.
  chispa.animate([{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 900);
}

function dibujarLinea(seTransforma = false) {
  if (!seTransforma) {
    pararTransformar();
    el.trendLine.classList.remove("is-transformando");
    const { width, height } = el.trendLine.ownerSVGElement.getBoundingClientRect();
    el.trendLine.style.setProperty("--len", Math.ceil(largoEnPantalla(coords, width, height)) + 1);
    restartAnimation(el.trendLine);
    encenderPunta(width, height);
  }
  colocar(el.trendHoy, coords[coords.length - 1]);
  if (!deslizandoGrafico) restartAnimation(el.trendHoy);
  pintarExtremos(serie.map((p) => p.valor));
  pintarRetiradasGrafico();
  pintarNotasGrafico();
  pintarViajesGrafico();
  pintarAvisosGrafico();
}

// Tus avisos de este par, como rayas a trazos a la altura a la que saltan. La
// etiqueta a la derecha, que a la izquierda ya está la de la media.
function pintarAvisosGrafico() {
  const rayas = escalaGrafico && serie.length > 1
    ? avisosEnGrafico(avisos, { from: el.from.value, to: el.to.value }, rate, escalaGrafico)
    : [];
  el.trendAvisos.replaceChildren(...rayas.map((r, n) => {
    const raya = document.createElement("span");
    raya.className = "trend__aviso";
    raya.style.setProperty("--n", n);
    raya.style.top = `${(r.y / 28) * 100}%`;
    if (r.fuera) raya.dataset.fuera = r.fuera;
    if (r.falta !== null && cercaniaAviso(r.falta) > 0.6) raya.classList.add("is-cerca");
    const etiqueta = document.createElement("span");
    etiqueta.className = "trend__aviso-texto";
    const flecha = r.fuera === "arriba" ? "↑ " : r.fuera === "abajo" ? "↓ " : "";
    etiqueta.textContent = `${flecha}${nfRate.format(r.valor)}`;
    raya.append(etiqueta);
    return raya;
  }));
  separarEtiquetasAviso();
}

// El gráfico mide 40 px en el popup: con dos avisos cerca las etiquetas se
// montaban. Las bajo o subo lo justo para que quepan una encima de otra.
function separarEtiquetasAviso() {
  const alto = el.trendAvisos.clientHeight;
  const rayas = [...el.trendAvisos.children];
  if (!alto || rayas.length < 2) return;
  const ALTO_ETIQUETA = 12;
  const sitios = rayas.map((raya) => {
    const linea = (parseFloat(raya.style.top) / 100) * alto;
    const quiere = raya.dataset.fuera === "arriba" ? 0 : raya.dataset.fuera === "abajo" ? alto - ALTO_ETIQUETA : linea - ALTO_ETIQUETA;
    return { raya, linea, top: quiere };
  }).sort((a, b) => a.top - b.top);
  for (let i = 1; i < sitios.length; i++) sitios[i].top = Math.max(sitios[i].top, sitios[i - 1].top + ALTO_ETIQUETA);
  sitios.at(-1).top = Math.min(sitios.at(-1).top, alto - ALTO_ETIQUETA);
  for (let i = sitios.length - 2; i >= 0; i--) sitios[i].top = Math.max(0, Math.min(sitios[i].top, sitios[i + 1].top - ALTO_ETIQUETA));
  for (const { raya, linea, top } of sitios) {
    const etiqueta = raya.firstElementChild;
    etiqueta.style.top = `${top - linea}px`;
    etiqueta.style.bottom = "auto";
  }
}

// Tus viajes con este par, como franjas del color de cada uno detrás de la
// línea, con la bandera arriba. Así se ve si fuiste en buen momento.
let viajesGrafico = [];

function pintarViajesGrafico() {
  viajesGrafico = viajesEnSerie(viajes, el.from.value, el.to.value, serie);
  el.trendViajes.replaceChildren(...viajesGrafico.map((f, n) => {
    const franja = document.createElement("span");
    franja.className = "trend__viaje";
    if (f.color) franja.dataset.color = f.color;
    franja.style.setProperty("--n", n);
    franja.style.left = `${coords[f.i1].x}%`;
    franja.style.width = `${coords[f.i2].x - coords[f.i1].x}%`;
    franja.textContent = f.bandera;
    return franja;
  }));
}

// Los días que sacaste del cajero, como monedas sobre la línea. Pasando por
// una, lo que sacaste y lo que se quedó el banco sobre el BCE de ese día.
let retiradasGrafico = [];
const signoPct = (n) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${tr("pct", { n: nfDias.format(Math.abs(n) * 100) })}`;

function pintarNotasGrafico() {
  notasDeSerie = serie.length === coords.length ? notasEnSerie(notasGrafico, serie) : [];
  el.trendNotas.replaceChildren(...notasDeSerie.map((n, k) => {
    const nota = document.createElement("span");
    nota.className = "trend__nota";
    nota.style.setProperty("--n", k);
    colocar(nota, coords[n.i]);
    return nota;
  }));
}

function guardarNotaGrafico() {
  const nuevas = ponerNotaGrafico(notasGrafico, fecha, el.fechaNota.value);
  if (nuevas[fecha] === notasGrafico[fecha]) return;
  notasGrafico = nuevas;
  chrome.storage.local.set({ [NOTAS_GRAFICO_KEY]: notasGrafico }).catch((error) => console.warn("No se pudo guardar la nota", error));
  el.fechaNota.classList.toggle("is-puesta", Boolean(notasGrafico[fecha]));
  pintarNotasGrafico();
}

function pintarRetiradasGrafico() {
  retiradasGrafico = viajes ? retiradasEnSerie(viajes, el.from.value, el.to.value, serie) : [];
  el.trendMonedas.replaceChildren(...retiradasGrafico.map((r, n) => {
    const moneda = document.createElement("span");
    moneda.className = "trend__moneda";
    moneda.dataset.tono = r.sobre > 0.03 ? "caro" : "bien";
    moneda.style.setProperty("--n", n);
    colocar(moneda, coords[r.i]);
    return moneda;
  }));
  const resumen = resumenRetiradas(retiradasGrafico);
  el.trendCajero.hidden = !resumen;
  if (resumen) {
    el.trendCajero.textContent = tr(resumen.n === 1 ? "grafico.cajeroUno" : "grafico.cajero", { n: resumen.n, pct: signoPct(resumen.sobre) });
    el.trendCajero.dataset.tono = resumen.sobre > 0.03 ? "caro" : "bien";
  }
}

// Otra divisa encima del gráfico, desde la misma de arriba: con EUR → USD y la
// libra, EUR → GBP. Se queda como la dejes.
const COMPARAR_KEY = "compararCon";
let compararCon = null;
let serieEncima = null;
let escalaGrafico = null;

const claveComparacion = () => `${el.from.value}-${compararCon}-${dias}`;
const comparaDeVerdad = () => compararCon && compararCon !== el.from.value && compararCon !== el.to.value;

function otraEnSerie() {
  if (!comparaDeVerdad() || serieEncima?.clave !== claveComparacion()) return null;
  return rebasarSerie(serie, serieEncima.puntos);
}

async function cargarComparacion(trend) {
  pintarLeyendaEncima();
  if (!comparaDeVerdad() || serieEncima?.clave === claveComparacion()) return;
  const from = el.from.value;
  const code = compararCon;
  const clave = claveComparacion();
  const key = `hist:${from}${code}:${dias}`;
  try {
    const cache = await loadCache();
    let puntos = isFresh(cache[key]) && Array.isArray(cache[key].puntos) ? cache[key].puntos : null;
    if (!puntos) {
      puntos = await fetchHistory(from, code, dias);
      saveCache({ [key]: { puntos, day: hoy(), saved: Date.now() } });
    }
    if (trend !== trendId || clave !== claveComparacion()) return;
    serieEncima = { clave, puntos };
    reescalarGrafico();
  } catch (error) {
    // Es un extra encima de otro extra: si falla, el gráfico se queda solo.
    console.warn("No se pudo comparar con otra divisa", error);
  }
}

// La misma serie con otra escala: la línea pasa de una a otra en vez de
// borrarse, igual que al cambiar de periodo.
function reescalarGrafico() {
  if (serie.length < 2) return;
  const values = serie.map((p) => p.valor);
  const vieja = coords;
  const otra = otraEnSerie();
  const pasada = pasadaEnSerie();
  escalaGrafico = escalaConExtras(values, otra, pasada);
  coords = coordenadas(values, escalaGrafico);
  const final = trazos(coords);
  pintarOtra(otra);
  pintarPasado(pasada);
  pintarMovil(false);
  pintarMomento(values);
  pintarLeyendaEncima();
  quitarMedida();
  if (el.trend.hidden || sinMovimiento.matches || vieja.length < 2) {
    pararTransformar();
    el.trendLine.setAttribute("d", final.line);
    el.trendArea.setAttribute("d", final.area);
  } else {
    pararTransformar();
    transformarCurva(vieja, coords, final);
  }
  dibujarLinea(true);
}

// Con otras líneas encima, la escala es la de todas, para que ninguna se salga.
const escalaConExtras = (values, ...extras) => [...values, ...extras.flatMap((e) => (e ?? []).filter((v) => v !== null))];

// La misma tasa hace un año, a trazos detrás de la de ahora. Con cinco años no:
// serían diez de datos para una línea que no se distinguiría.
const PASADO_KEY = "haceUnAnio";
let conAnioPasado = false;
let seriePasada = null;

const clavePasado = () => `${el.from.value}-${el.to.value}-${dias}`;

function pasadaEnSerie() {
  if (!conAnioPasado || !HACE_ANIO_PERIODOS.includes(dias) || seriePasada?.clave !== clavePasado()) return null;
  return alinearAnioPasado(serie, seriePasada.puntos);
}

function pintarPasado(pasada) {
  const cabe = serie.length > 1 && HACE_ANIO_PERIODOS.includes(dias);
  el.trendPasadoBoton.hidden = !cabe;
  el.trendPasadoBoton.setAttribute("aria-pressed", String(conAnioPasado));
  el.trendPasadoBoton.title = tr(conAnioPasado ? "haceAnio.quitar" : "haceAnio.boton");
  el.trendPasadoBoton.setAttribute("aria-label", el.trendPasadoBoton.title);
  el.trendPasado.setAttribute("d", pasada ? trazoConHuecos(pasada, escalaGrafico) : "");
  const frase = pasada ? textoHaceUnAnio(serie, pasada) : null;
  el.trendPasadoTexto.hidden = !frase;
  if (!frase) return;
  el.trendPasadoTexto.textContent = frase.texto;
  el.trendPasadoTexto.dataset.tono = frase.cambio > 0 ? "mas" : frase.cambio < 0 ? "menos" : "";
  restartAnimation(el.trendPasado);
}

async function cargarAnioPasado(trend) {
  if (!conAnioPasado || !HACE_ANIO_PERIODOS.includes(dias) || seriePasada?.clave === clavePasado()) return;
  const { value: from } = el.from;
  const { value: to } = el.to;
  const clave = clavePasado();
  const key = `hist1a:${from}${to}:${dias}`;
  try {
    const cache = await loadCache();
    let puntos = isFresh(cache[key]) && Array.isArray(cache[key].puntos) ? cache[key].puntos : null;
    if (!puntos) {
      // Unos días más por delante, por si el primero cayó en fin de semana.
      puntos = await pedirSerie(from, to, fechaHaceUnAnio(startDateFor(dias + HACE_ANIO_HUECO)), fechaHaceUnAnio(hoy()));
      saveCache({ [key]: { puntos, day: hoy(), saved: Date.now() } });
    }
    if (trend !== trendId || clave !== clavePasado()) return;
    seriePasada = { clave, puntos };
    reescalarGrafico();
  } catch (error) {
    console.warn("No se pudo traer la tasa de hace un año", error);
  }
}

function onAnioPasado() {
  conAnioPasado = !conAnioPasado;
  chrome.storage.local.set({ [PASADO_KEY]: conAnioPasado }).catch((error) => console.warn("No se pudo guardar lo de hace un año", error));
  restartAnimation(el.trendPasadoBoton, "is-pulsado");
  if (conAnioPasado && seriePasada?.clave !== clavePasado()) {
    pintarPasado(null);
    cargarAnioPasado(trendId);
  } else reescalarGrafico();
}

// La media móvil, en puntos por debajo de la línea. Se queda como la dejes.
const MOVIL_KEY = "mediaMovil";
let conMediaMovil = true;

function pintarMovil(entra = true) {
  const values = serie.map((p) => p.valor);
  const lectura = escalaGrafico ? lecturaMediaMovil(values) : null;
  el.trendMovilBoton.hidden = !lectura;
  el.trendMovil.setAttribute("d", lectura && conMediaMovil ? trazoConHuecos(mediaMovil(values, lectura.ventana), escalaGrafico) : "");
  if (!lectura) return;
  const n = lectura.ventana;
  el.trendMovilTexto.textContent = tr("movil.boton", { n });
  el.trendMovilBoton.setAttribute("aria-pressed", String(conMediaMovil));
  const pct = nfPercent.format(Math.abs(lectura.sobre)).replace(/^[+−-]/, "");
  el.trendMovilBoton.title = conMediaMovil
    ? `${tr(lectura.sobre >= 0 ? "movil.sobre" : "movil.bajo", { n, pct })}. ${tr("movil.quitar", { n })}`
    : tr("movil.poner", { n });
  el.trendMovilBoton.dataset.lado = lectura.sobre >= 0 ? "sobre" : "bajo";
  if (entra && conMediaMovil) restartAnimation(el.trendMovil);
}

function onMediaMovil() {
  conMediaMovil = !conMediaMovil;
  chrome.storage.local.set({ [MOVIL_KEY]: conMediaMovil }).catch((error) => console.warn("No se pudo guardar la media", error));
  pintarMovil();
}

function pintarOtra(otra) {
  el.trendOtra.setAttribute("d", otra ? trazoConHuecos(otra, escalaGrafico) : "");
  if (otra) restartAnimation(el.trendOtra);
}

function pintarLeyendaEncima() {
  const lista = el.compararCon;
  const fuera = new Set([el.from.value, el.to.value]);
  // Rehago las opciones solo si cambia el par, que si no se cierra el desplegable.
  if (lista.dataset.par !== `${el.from.value}-${el.to.value}-${idiomaActual()}`) {
    lista.dataset.par = `${el.from.value}-${el.to.value}-${idiomaActual()}`;
    const ninguna = new Option(tr("comparar.corto"), "");
    lista.replaceChildren(ninguna, ...CURRENCIES.filter(({ code }) => !fuera.has(code)).map(({ code }) => new Option(`${banderaDivisa(code)} ${code}`, code)));
  }
  const activa = comparaDeVerdad();
  lista.value = activa ? compararCon : "";
  el.compararGrafico.classList.toggle("is-activa", Boolean(activa));
  el.compararQuitar.hidden = !activa;
  const otra = activa ? otraEnSerie() : null;
  const cambios = otra ? cambiosComparados(serie, otra) : null;
  el.compararLeyenda.hidden = !cambios;
  if (!cambios) return;
  el.compararTuya.textContent = `${el.to.value} ${nfPercent.format(cambios.tuya)}`;
  el.compararOtra.textContent = `${compararCon} ${nfPercent.format(cambios.otra)}`;
  // Gana la que más ha subido: es la que más te da ahora por lo mismo.
  el.compararTuya.classList.toggle("is-gana", cambios.tuya > cambios.otra);
  el.compararOtra.classList.toggle("is-gana", cambios.otra > cambios.tuya);
  restartAnimation(el.compararLeyenda, "is-entra");
}

function ponerComparar(code) {
  compararCon = code || null;
  chrome.storage.local.set({ [COMPARAR_KEY]: compararCon });
  if (!compararCon) {
    serieEncima = null;
    reescalarGrafico();
    pintarLeyendaEncima();
    return;
  }
  cargarComparacion(trendId);
}

async function refreshTrend(from, to) {
  const currentTrend = ++trendId;

  if (from === to) {
    hideTrend();
    return;
  }

  const cache = await loadCache();
  if (currentTrend !== trendId) return;

  const key = `hist:${from}${to}:${dias}`;
  const cached = cache[key];
  // Lo guardado antes del tooltip trae values sin fechas: no me vale, lo pido
  // otra vez y se sobrescribe.
  if (isFresh(cached) && Array.isArray(cached.puntos)) {
    renderTrend(cached.puntos);
    cargarComparacion(currentTrend);
    cargarAnioPasado(currentTrend);
    cargarSerieLarga(from, to, currentTrend);
    return;
  }

  el.trend.classList.add("is-cargando");
  dejarDeMirar();

  try {
    const puntos = await fetchHistory(from, to, dias);
    if (currentTrend !== trendId) return;
    el.trend.classList.remove("is-cargando");
    renderTrend(puntos);
    cargarComparacion(currentTrend);
    cargarAnioPasado(currentTrend);

    saveCache({ [key]: { puntos, day: hoy(), saved: Date.now() } });
    cargarSerieLarga(from, to, currentTrend);
  } catch (error) {
    if (currentTrend !== trendId) return;
    // El histórico es un extra: si falla, el conversor sigue funcionando y
    // no mostramos un segundo mensaje de error.
    console.warn("No se pudo obtener el histórico", error);
    el.trend.classList.remove("is-cargando");
    hideTrend();
  }
}


function pintarVista() {
  const enEvolucion = vista === "evolucion";
  el.trend.hidden = !(enEvolucion && hayGrafico);
  el.trendControles.hidden = !(enEvolucion && hayGrafico);
  el.extras.hidden = vista !== "extras";
  el.avisos.hidden = vista !== "avisos";
  el.chuleta.hidden = vista !== "chuleta";
  el.fecha.hidden = vista !== "fecha";
  el.timo.hidden = vista !== "timo";
  el.suscripciones.hidden = vista !== "suscripciones";
  el.rinde.hidden = vista !== "rinde";
  pintarAvisoComision();
  el.vistas.dataset.vista = vista;
  for (const boton of el.botonesVista) {
    const suya = boton.dataset.vista === vista;
    boton.classList.toggle("is-activa", suya);
    boton.setAttribute("aria-selected", String(suya));
    boton.tabIndex = suya ? 0 : -1;
  }
}

// La píldora va como una gota: el borde de delante se estira hasta la nueva,
// el de detrás le alcanza después, y por el camino adelgaza un poco. Cuanto
// más lejos, más tarda, pero sin pasarse, que es para cambiar de pestaña.
function derramarPildora(antes, nueva) {
  const pildora = el.vistasPildora;
  const de = [...el.botonesVista].find((b) => b.dataset.vista === antes);
  const a = [...el.botonesVista].find((b) => b.dataset.vista === nueva);
  pildora.getAnimations().forEach((animacion) => animacion.cancel());
  if (sinMovimiento.matches || !de || !a || !pildora.offsetWidth) return;
  // La píldora empieza a 2 px del borde, como los botones.
  const x0 = de.offsetLeft - 2;
  const x1 = a.offsetLeft - 2;
  const ancho = pildora.offsetWidth;
  const lejos = Math.abs(x1 - x0);
  const hacia = x1 > x0 ? 1 : -1;
  const duracion = Math.min(380 + lejos * 0.8, 620);
  pildora.classList.add("is-liquida");
  const gota = pildora.animate([
    { transform: `translateX(${x0}px)`, width: `${ancho}px`, easing: "cubic-bezier(0.5, 0, 0.6, 1)" },
    // Estirada entre las dos, fina como un hilo de miel.
    { transform: `translateX(${hacia > 0 ? x0 : x1}px) scaleY(0.72)`, width: `${lejos + ancho}px`, offset: 0.42, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.25)" },
    { transform: `translateX(${x1}px)`, width: `${ancho}px` },
  ], { duration: duracion });
  gota.finished.catch(() => {}).finally(() => {
    if (!pildora.getAnimations().length) pildora.classList.remove("is-liquida");
  });
}

function cambiarVista(nueva) {
  if (nueva === vista) return;
  const antes = vista;
  vista = nueva;
  cerrarBandeja();
  dejarDeMirar();
  derramarPildora(antes, nueva);
  pintarVista();
  deslizarVista(VISTAS.indexOf(nueva) > VISTAS.indexOf(antes) ? 1 : -1);
  if (vista === "evolucion" && hayGrafico) dibujarLinea();
  // Al entrar en la rejilla las casillas vuelven a llegar en cascada.
  if (vista === "extras") {
    for (const celda of el.rejilla.children) celda.classList.add("is-nueva");
    restartAnimation(el.extras);
  }
  if (vista === "avisos") {
    for (const pastilla of el.avisosLista.children) pastilla.classList.add("is-nueva");
    restartAnimation(el.avisos);
  }
  if (vista === "chuleta") {
    for (const fila of el.chuletaTabla.children) fila.classList.add("is-nueva");
  }
  if (vista === "rinde") {
    for (const fila of el.rindeLista.children) fila.classList.add("is-nueva");
  }
  if (vista === "fecha") refreshFecha();
  if (vista === "suscripciones") abrirSuscripciones();
  try {
    chrome.storage.local.set({ [VISTA_KEY]: vista });
  } catch (error) {
    console.warn("No se pudo guardar la pestaña", error);
  }
}

// Lo de la pestaña nueva entra desde el lado en el que está, como si las
// pestañas fueran páginas en fila.
function deslizarVista(lado) {
  const paneles = {
    evolucion: [el.trend, el.trendControles],
    extras: [el.extras],
    avisos: [el.avisos],
    chuleta: [el.chuleta],
    fecha: [el.fecha],
    timo: [el.timo],
    suscripciones: [el.suscripciones],
    rinde: [el.rinde],
  };
  // Al ocultarse a medias no llega ningún evento, así que limpio aquí los de
  // las pestañas por las que pasaste deprisa.
  for (const panel of Object.values(paneles).flat()) panel.classList.remove("is-llega");
  for (const panel of paneles[vista]) {
    panel.style.setProperty("--lado", lado);
    restartAnimation(panel, "is-llega");
    // animationend sube desde dentro (las casillas en cascada), así que solo
    // me vale el del propio panel. Si cambias antes de que acabe, llega cancel.
    const quitar = (event) => {
      if (event.target !== panel) return;
      panel.classList.remove("is-llega");
      panel.removeEventListener("animationend", quitar);
      panel.removeEventListener("animationcancel", quitar);
    };
    panel.addEventListener("animationend", quitar);
    panel.addEventListener("animationcancel", quitar);
  }
}

// El patrón de pestañas de siempre: con las flechas cambias, y el foco va con
// la pestaña elegida.
const VISTAS = ["evolucion", "extras", "avisos", "chuleta", "fecha", "timo", "suscripciones", "rinde"];

function onTeclaVistas(event) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const paso = event.key === "ArrowRight" ? 1 : -1;
  const nueva = VISTAS[(VISTAS.indexOf(vista) + paso + VISTAS.length) % VISTAS.length];
  cambiarVista(nueva);
  document.getElementById(`vista-${nueva}`).focus();
}

// Las suscripciones en otra divisa. Se cargan al entrar en la pestaña, que es
// la única que las usa, y las tasas son las mismas "todas" que la rejilla.
let suscripciones = [];
let tasasSuscripciones = {};
let periodoNuevo = "mes";
let conPrueba = false;
// Hasta cuándo, si es solo para el viaje: el día de vuelta del que tienes abierto.
let hastaViaje = null;
// Entre cuántos la pagáis: 1 es solo tuya.
let entreNuevo = 1;
let suscripcionNueva = null;
let suscripcionTocada = null;
// Con el formulario abierto la lista se aparta: no caben los dos en la pestaña.
let anadiendoSuscripcion = false;
// La que estás cambiando, o null si es una nueva.
let suscripcionEditada = null;

// La que eliges en la bienvenida. Sin ella, tuDivisa la adivina como siempre.
let divisaCasa = null;
// Lo que te das al año para viajar.
const TOPE_ANIO_KEY = "topeAnio";
let topeAnio = null;
const VACAS_KEY = "vacacionesAnio";
let vacacionesAnio = null;
// Es tuyo y no del viaje: el mismo pasaporte vale para todos.
const PASAPORTE_KEY = "pasaporteCaduca";
let pasaporteCaduca = null;
const miDivisa = () => tuDivisa({ viajes: todosLosViajes(viajes), idiomas: navigator.languages, par: { from: el.from.value, to: el.to.value }, elegida: divisaCasa });

async function abrirSuscripciones() {
  try {
    const leidas = leerSuscripciones((await chrome.storage.local.get(SUSCRIPCIONES_KEY))[SUSCRIPCIONES_KEY]);
    // Si volviste y el service worker aún no ha pasado, la del viaje se pausa ya.
    suscripciones = pausarAcabadas(leidas).lista;
    if (JSON.stringify(suscripciones) !== JSON.stringify(leidas)) guardarSuscripciones();
  } catch (error) {
    console.warn("No se pudieron leer las suscripciones", error);
  }
  anadiendoSuscripcion = false;
  prepararFormSuscripcion();
  pintarSuscripciones();
  await cargarTasasSuscripciones();
  pintarSuscripciones();
}

async function guardarSuscripciones() {
  try {
    await chrome.storage.local.set({ [SUSCRIPCIONES_KEY]: suscripciones });
  } catch (error) {
    console.warn("No se pudieron guardar las suscripciones", error);
  }
}

// Por defecto la de arriba, que si estás mirando dólares suele ser por eso.
function prepararFormSuscripcion() {
  suscripcionEditada = null;
  el.suscripcionesAnadir.textContent = "+";
  el.suscripcionesAnadir.setAttribute("aria-label", tr("suscripciones.anadir"));
  if (!el.suscripcionesDivisa.options.length) {
    el.suscripcionesDivisa.replaceChildren(...CURRENCIES.map((c) => new Option(`${banderaDivisa(c.code)} ${c.code}`, c.code)));
  }
  const tuya = miDivisa();
  el.suscripcionesDivisa.value = el.from.value !== tuya ? el.from.value : el.to.value !== tuya ? el.to.value : "USD";
  el.suscripcionesAlta.max = hoy();
  el.suscripcionesAlta.min = FECHA_MINIMA;
  el.suscripcionesAlta.value = hoy();
  el.suscripcionesNombre.value = "";
  el.suscripcionesImporte.value = "";
  for (const campo of [el.suscripcionesNombre, el.suscripcionesImporte, el.suscripcionesDivisa]) campo.classList.remove("is-mal");
  notaSuscripcion(null);
  pintarPeriodo();
  conPrueba = false;
  pintarRegalo();
  hastaViaje = null;
  pintarViajeSuscripcion();
  conAnual = false;
  el.suscripcionesAnualPrecio.value = "";
  pintarAnualSuscripcion();
  entreNuevo = 1;
  pintarEntreSuscripcion();
}

const SILUETAS = '<svg viewBox="0 0 14 10" aria-hidden="true"><circle cx="5" cy="3" r="2"/><path d="M1.2 9.2a3.8 3.8 0 0 1 7.6 0z"/><circle class="siluetas__otra" cx="10" cy="3.3" r="1.7"/><path class="siluetas__otra" d="M9.6 6.1a3.3 3.3 0 0 1 3.6 3.1H9.9"/></svg>';

function pintarEntreSuscripcion() {
  const boton = el.suscripcionesEntre;
  boton.dataset.entre = entreNuevo;
  boton.innerHTML = entreNuevo === 1 ? SILUETAS : `${SILUETAS}<span>${entreNuevo}</span>`;
  boton.setAttribute("aria-pressed", String(entreNuevo > 1));
  boton.title = entreNuevo === 1 ? tr("suscripciones.entreSola") : tr("suscripciones.entre", { n: entreNuevo });
  boton.setAttribute("aria-label", boton.title);
}

// La prueba de un mes es lo más normal: la propongo y la cambias si no.
function pintarRegalo() {
  el.suscripcionesRegalo.setAttribute("aria-pressed", String(conPrueba));
  el.suscripcionesPruebaFila.hidden = !conPrueba;
  const [a, m, d] = hoy().split("-").map(Number);
  el.suscripcionesPrueba.min = isoLocal(new Date(a, m - 1, d + 1));
  if (!el.suscripcionesPrueba.value || el.suscripcionesPrueba.value < el.suscripcionesPrueba.min) {
    el.suscripcionesPrueba.value = isoLocal(new Date(a, m, d));
  }
}

// Solo sale con un viaje que aún no ha acabado, o si la que cambias ya era de uno.
const vueltaDelViaje = () => {
  const hasta = viajeActivo(viajes).presupuesto?.hasta;
  return hasta && hasta >= hoy() ? hasta : null;
};

function pintarViajeSuscripcion() {
  const boton = el.suscripcionesViaje;
  boton.hidden = !hastaViaje && !vueltaDelViaje();
  boton.setAttribute("aria-pressed", String(Boolean(hastaViaje)));
  boton.title = hastaViaje ? tr("suscripciones.viaje.puesto", { fecha: diaDeAlta(hastaViaje) })
    : tr("suscripciones.viaje.boton", { viaje: nombreViaje(viajeActivo(viajes)) });
  boton.setAttribute("aria-label", boton.title);
}

// La balanza: con el precio del otro plan, si compensa pagarla al año. Solo
// mira, no guarda nada: lo que apuntas es lo que pagas.
let conAnual = false;

function pintarAnualSuscripcion() {
  el.suscripcionesBalanza.setAttribute("aria-pressed", String(conAnual));
  el.suscripcionesAnual.hidden = !conAnual;
  if (!conAnual) return;
  const otro = periodoNuevo === "mes" ? "anio" : "mes";
  el.suscripcionesAnualQue.textContent = tr(`anualSub.${otro}`);
  el.suscripcionesAnualPrecio.setAttribute("aria-label", tr(`anualSub.${otro}`));
  el.suscripcionesAnualDivisa.textContent = el.suscripcionesDivisa.value;
  const este = leerImporte(el.suscripcionesImporte.value);
  const aquel = leerImporte(el.suscripcionesAnualPrecio.value);
  const r = periodoNuevo === "mes" ? compensaAnual(este, aquel) : compensaAnual(aquel, este);
  const dinero = (n) => `${nf.format(n)} ${el.suscripcionesDivisa.value}`;
  const pct = r && numeros({ style: "percent", maximumFractionDigits: 0 }).format(Math.abs(r.pct));
  el.suscripcionesAnualVeredicto.dataset.tono = !r ? "" : r.ahorro > 0 ? "si" : r.ahorro < 0 ? "no" : "";
  el.suscripcionesAnualVeredicto.textContent = !r ? tr("anualSub.pista")
    : r.ahorro > 0 ? tr(r.meses > 12 ? "anualSub.siAnio" : "anualSub.si", { ahorro: dinero(r.ahorro), pct, n: r.meses })
      : r.ahorro < 0 ? tr("anualSub.no", { mas: dinero(-r.ahorro) }) : tr("anualSub.igual");
  // Doce meses: los que ya salen a cuenta pagando el año, en dorado.
  const clave = JSON.stringify([r?.meses ?? null]);
  if (el.suscripcionesAnualMeses.dataset.clave === clave) return;
  el.suscripcionesAnualMeses.dataset.clave = clave;
  el.suscripcionesAnualMeses.hidden = !r?.meses;
  el.suscripcionesAnualMeses.replaceChildren(...Array.from({ length: 12 }, (_, i) => {
    const mes = document.createElement("span");
    mes.className = "anual__mes";
    mes.classList.toggle("is-gana", Boolean(r?.meses) && i + 1 >= r.meses);
    mes.style.setProperty("--i", i);
    return mes;
  }));
}

function pintarPeriodo() {
  el.suscripcionesPeriodo.dataset.periodo = periodoNuevo;
  el.suscripcionesPeriodo.textContent = tr(`suscripciones.${periodoNuevo}`);
  el.suscripcionesPeriodo.title = tr("suscripciones.periodoTitulo");
  el.suscripcionesPeriodo.setAttribute("aria-label", `${tr(`suscripciones.${periodoNuevo}Largo`)}. ${tr("suscripciones.periodoTitulo")}`);
}

// Lo que vale hoy 1 de cada divisa en la tuya. Si no hay red, la de ayer vale
// más que nada: una suscripción no cambia de un día para otro.
async function tasasHacia(to) {
  const key = `todas:${to}`;
  const cache = await loadCache();
  let rates = cache[key]?.rates ?? null;
  if (!isFresh(cache[key])) {
    try {
      rates = await fetchTodas(to);
      saveCache({ [key]: { rates, day: hoy(), saved: Date.now() } });
    } catch (error) {
      console.warn("No se pudieron obtener las tasas de las suscripciones", error);
    }
  }
  return rates && Object.fromEntries(Object.entries(rates).map(([code, r]) => [code, 1 / r]));
}

async function cargarTasasSuscripciones() {
  for (const to of new Set(suscripciones.map((s) => s.to))) {
    const tasas = await tasasHacia(to);
    if (tasas) tasasSuscripciones[to] = tasas;
  }
}

const fechaSuscripcion = (iso, formato) => {
  const [a, m, d] = iso.split("-").map(Number);
  return fechas(formato).format(new Date(a, m - 1, d));
};
const mesYAnio = (iso) => fechaSuscripcion(iso, { month: "short", year: "numeric" });
const diaDeAlta = (iso) => fechaSuscripcion(iso, { day: "numeric", month: "long", year: "numeric" });

// Las que acaban de avisar que suben: al abrir desde la notificación, laten.
let subidasRecientes = new Set();
chrome.storage.session.get("subidasNuevas").then(({ subidasNuevas }) => {
  if (!Array.isArray(subidasNuevas)) return;
  chrome.storage.session.remove("subidasNuevas");
  subidasRecientes = new Set(subidasNuevas);
  pintarSuscripciones();
}).catch(() => {});

// El mes en una tira: un punto por día de cobro, y hoy con su raya. Pulsando
// uno, la lista va a esa suscripción.
function pintarCobrosAnio() {
  const r = anadiendoSuscripcion ? null : cobrosDelAnio(suscripciones, tasasSuscripciones);
  el.cobrosAnioAbrir.hidden = !r;
  if (!r) {
    el.cobrosAnio.hidden = true;
    el.cobrosAnioAbrir.setAttribute("aria-expanded", "false");
    return;
  }
  if (el.cobrosAnio.hidden) return;
  const decirMes = (i = null) => { el.cobrosAnioTexto.textContent = textoCobrosAnio(r, i); };
  el.cobrosAnioMeses.replaceChildren(...r.meses.map((x, i) => {
    const mes = document.createElement("button");
    mes.type = "button";
    mes.className = "cobros-anio__mes";
    mes.classList.toggle("is-caro", i === r.caro && x.anual > 0);
    mes.style.setProperty("--i", i);
    mes.style.setProperty("--alto", (x.total / r.max).toFixed(3));
    mes.style.setProperty("--anual", x.total ? (x.anual / x.total).toFixed(3) : 0);
    mes.dataset.letra = fechaSuscripcion(`${x.mes}-01`, { month: "narrow" });
    mes.setAttribute("aria-label", textoCobrosAnio(r, i));
    for (const evento of ["pointerenter", "focus"]) mes.addEventListener(evento, () => decirMes(i));
    for (const evento of ["pointerleave", "blur"]) mes.addEventListener(evento, () => decirMes());
    return mes;
  }));
  decirMes();
}

function onCobrosAnio() {
  el.cobrosAnio.hidden = !el.cobrosAnio.hidden;
  el.cobrosAnioAbrir.setAttribute("aria-expanded", String(!el.cobrosAnio.hidden));
  pintarCobrosAnio();
}

function pintarCobrosMes() {
  const mes = cobrosDelMes(suscripciones, tasasSuscripciones);
  el.suscripcionesMes.hidden = !mes;
  if (!mes) return;
  const sitio = (dia) => `${(((dia - 0.5) / mes.dias) * 100).toFixed(2)}%`;
  const ahora = document.createElement("span");
  ahora.className = "cobros__hoy";
  ahora.style.setProperty("--x", sitio(mes.hoy));
  const puntos = mes.puntos.map((p, i) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "cobros__punto";
    punto.dataset.estado = p.estado;
    punto.classList.toggle("is-prueba", p.prueba && p.estado !== "pagado");
    punto.style.setProperty("--x", sitio(p.dia));
    punto.style.setProperty("--i", i);
    punto.textContent = p.cobros.length > 1 ? p.cobros.length : "";
    const cobros = p.cobros.map((c) => (c.tuyo === null ? c.nombre : `${c.nombre} ${nf.format(c.tuyo)} ${c.to}`)).join(", ");
    punto.title = tr("suscripciones.mesPunto", { fecha: fechaSuscripcion(p.iso, { day: "numeric", month: "short" }), cobros });
    punto.setAttribute("aria-label", punto.title);
    punto.addEventListener("click", () => {
      const filas = p.cobros.map((c) => el.suscripcionesLista.querySelector(`[data-id="${c.id}"]`)).filter(Boolean);
      filas[0]?.scrollIntoView({ block: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
      for (const fila of filas) restartAnimation(fila, "is-senalada");
    });
    return punto;
  });
  el.suscripcionesTira.style.setProperty("--x", sitio(mes.hoy));
  el.suscripcionesTira.replaceChildren(ahora, ...puntos);
  el.suscripcionesQueda.hidden = mes.to === null;
  if (mes.to === null) return;
  const dinero = (n) => `${nf.format(n)} ${mes.to}`;
  el.suscripcionesQueda.textContent = mes.pendientes ? tr("suscripciones.mesQueda", { valor: dinero(mes.queda) }) : tr("suscripciones.mesPagado", { valor: dinero(mes.total) });
  el.suscripcionesQueda.classList.toggle("is-pagado", mes.pendientes === 0);
  el.suscripcionesQueda.title = tr("suscripciones.mesTitulo", { total: dinero(mes.total), n: mes.pendientes });
}

function pintarSuscripciones() {
  pintarCobrosMes();
  pintarCobrosAnio();
  const { filas, totales } = cuentaSuscripciones(suscripciones, tasasSuscripciones);
  if (totales.length) {
    const linea = totales.map((t) => tr("suscripciones.total", { mes: `${nf.format(t.alMes)} ${t.to}`, anio: nf.format(t.alAnio) })).join(" + ");
    const dif = totales[0].diferenciaAnio;
    const nodo = document.createElement("span");
    nodo.className = "suscripciones__cifra";
    nodo.textContent = linea;
    const cambio = document.createElement("span");
    cambio.className = "suscripciones__cambio";
    if (Math.abs(dif) >= 0.01) {
      cambio.dataset.tono = dif > 0 ? "sube" : "baja";
      cambio.textContent = tr(dif > 0 ? "suscripciones.sube" : "suscripciones.baja", { valor: `${nf.format(Math.abs(dif))} ${totales[0].to}` });
    } else {
      cambio.textContent = tr("suscripciones.igual");
    }
    el.suscripcionesTotal.replaceChildren(nodo, cambio);
    // Con muchas el cambio se corta: entero, al pasar por encima.
    el.suscripcionesTotal.title = `${linea} · ${cambio.textContent}`;
  } else {
    el.suscripcionesTotal.textContent = suscripciones.length ? (suscripciones.every((s) => s.pausada) ? tr("suscripciones.todasEnPausa") : "") : tr("suscripciones.vacio");
    el.suscripcionesTotal.removeAttribute("title");
  }
  el.suscripcionesTotal.classList.toggle("is-vacio", !totales.length);
  el.suscripciones.classList.toggle("is-sin-nada", !suscripciones.length);

  const fichas = fichasSuscripciones(suscripciones);
  el.suscripcionesLista.replaceChildren(...filas.map((f, i) => {
    const fila = document.createElement("li");
    fila.className = "suscripcion";
    fila.dataset.id = f.id;
    fila.style.setProperty("--i", i);
    if (f.id === suscripcionNueva) fila.classList.add("is-nueva");
    const que = document.createElement("span");
    que.className = "suscripcion__que";
    const nombre = document.createElement("button");
    nombre.type = "button";
    nombre.className = "suscripcion__nombre";
    nombre.setAttribute("aria-label", tr("suscripciones.editar", { nombre: f.nombre }));
    nombre.addEventListener("click", () => editarSuscripcion(f.id));
    nombre.textContent = f.nombre;
    const precio = document.createElement("span");
    precio.className = "suscripcion__precio";
    precio.textContent = tr("suscripciones.desde", {
      importe: `${nf.format(f.importe)} ${f.divisa}${tr(`suscripciones.${f.periodo}`)}`, fecha: mesYAnio(f.alta),
    });
    nombre.title = `${tr("suscripciones.editar", { nombre: f.nombre })} · ${precio.textContent}`;
    // Cuándo te cobran, y una raya abajo que se llena según se acerca.
    const cobro = proximoCobro(f);
    const faltan = diasHasta(cobro) - 1;
    const proxima = document.createElement("span");
    proxima.className = "suscripcion__cobro";
    proxima.textContent = faltan === 0 ? tr("suscripciones.proximaHoy") : faltan === 1 ? tr("suscripciones.proximaManana") : fechaSuscripcion(cobro, { day: "numeric", month: "short" });
    proxima.title = tr("suscripciones.proxima", { fecha: diaDeAlta(cobro) });
    if (faltan <= 1) proxima.classList.add("is-ya");
    fila.style.setProperty("--avance", Math.max(0, 1 - faltan / (f.periodo === "anio" ? 365 : 30)).toFixed(3));
    // En la prueba, la raya va de lo que dura la prueba, y el lazo se suelta al acercarse.
    if (enPrueba(f)) {
      fila.classList.add("is-prueba");
      proxima.classList.add("suscripcion__regalo");
      proxima.classList.toggle("is-ya", faltan <= PRUEBA_AVISO_DIAS);
      proxima.textContent = faltan === 0 ? tr("suscripciones.prueba.filaHoy") : faltan === 1 ? tr("suscripciones.prueba.filaManana")
        : faltan <= PRUEBA_AVISO_DIAS ? tr("suscripciones.prueba.filaPronto", { n: faltan })
          : tr("suscripciones.prueba.fila", { fecha: fechaSuscripcion(cobro, { day: "numeric", month: "short" }) });
      proxima.title = tr("suscripciones.prueba.titulo", { fecha: diaDeAlta(cobro), n: PRUEBA_AVISO_DIAS });
      const dura = Math.max(diasEntre(f.alta, f.prueba), 1);
      fila.style.setProperty("--avance", Math.min(Math.max(1 - faltan / dura, 0), 1).toFixed(3));
    }
    if (f.pausada) {
      fila.classList.remove("is-prueba");
      fila.classList.add("is-pausada");
      fila.style.setProperty("--avance", 0);
      proxima.className = "suscripcion__cobro";
      proxima.textContent = tr("suscripciones.enPausa");
      proxima.title = f.alMes === null ? "" : tr("suscripciones.enPausaTitulo", { valor: `${nf.format(f.alMes)} ${f.to}` });
    }
    if (f.id === suscripcionTocada) fila.classList.add("is-tocada");
    const cabeza = document.createElement("span");
    cabeza.className = "suscripcion__cabeza";
    const ficha = document.createElement("span");
    ficha.className = "suscripcion__ficha";
    ficha.setAttribute("aria-hidden", "true");
    ficha.textContent = fichas.get(f.id).letra;
    fila.style.setProperty("--ficha", `var(--viaje-${fichas.get(f.id).color})`);
    // Compartida, la ficha lleva cuántos sois y otras detrás, como un mazo.
    if (f.entre) {
      const n = document.createElement("small");
      n.textContent = f.entre;
      ficha.append(n);
      ficha.classList.add("is-compartida");
      nombre.title += ` · ${tr("suscripciones.entreFila", { n: f.entre, importe: `${nf.format(f.importe)} ${f.divisa}` })}`;
    }
    cabeza.append(ficha, nombre, proxima);
    if (f.hasta && !f.pausada) {
      const viaje = document.createElement("span");
      viaje.className = "suscripcion__viaje";
      viaje.textContent = "✈️";
      viaje.title = tr("suscripciones.viaje.filaTitulo", { fecha: diaDeAlta(f.hasta) });
      cabeza.append(viaje);
    }
    que.append(cabeza, precio);
    const cifras = document.createElement("span");
    cifras.className = "suscripcion__cifras";
    const tuyo = document.createElement("span");
    tuyo.className = "suscripcion__tuyo";
    tuyo.textContent = f.alMes === null ? "—" : `${nf.format(f.alMes)} ${f.to}${tr("suscripciones.mes")}`;
    // Al pasar por la fila, la cifra gira y dice lo que llevas pagado. En la tuya
    // al cambio de hoy, que el de cada mes no lo guardo.
    const pagado = pagadoSuscripcion(f);
    if (pagado) {
      const enTuya = f.alMes === null ? null : pagado.n * f.alMes * (f.periodo === "mes" ? 1 : 12);
      const mes = document.createElement("span");
      mes.className = "suscripcion__mes";
      mes.textContent = tuyo.textContent;
      const llevas = document.createElement("span");
      llevas.className = "suscripcion__llevas";
      llevas.textContent = enTuya === null ? `Σ ${nfEntero.format(pagado.importe)} ${pagado.divisa}` : `Σ ${nfEntero.format(enTuya)} ${f.to}`;
      tuyo.replaceChildren(mes, llevas);
      tuyo.classList.add("is-rodillo");
      tuyo.title = tr(pagado.n === 1 ? "suscripciones.llevasUno" : "suscripciones.llevas", {
        fecha: diaDeAlta(pagado.desde), n: pagado.n, importe: `${nf.format(pagado.importe)} ${pagado.divisa}`,
      }) + (enTuya === null ? "" : tr("suscripciones.llevasTuya", { valor: `${nf.format(enTuya)} ${f.to}` }));
    }
    cifras.append(tuyo);
    // En pausa no pagas, así que el cambio da igual: deja el sitio a "en pausa".
    if (f.cambio !== null && !f.pausada) {
      const marca = document.createElement("span");
      marca.className = "suscripcion__cambio";
      marca.dataset.tono = f.cambio > 0 ? "sube" : f.cambio < 0 ? "baja" : "igual";
      marca.textContent = f.cambio === 0 ? "=" : `${f.cambio > 0 ? "▲" : "▼"} ${tr("pct", { n: nfDias.format(Math.abs(f.cambio) * 100) })}`;
      cifras.append(marca);
      if (subidasRecientes.has(f.id) && f.cambio > 0) fila.classList.add("is-subida");
      fila.title = f.cambio === 0
        ? tr("suscripciones.filaIgual", { fecha: diaDeAlta(f.alta) })
        : tr(f.cambio > 0 ? "suscripciones.filaSube" : "suscripciones.filaBaja", {
          fecha: diaDeAlta(f.alta), valor: `${nf.format(Math.abs(f.diferenciaAnio))} ${f.to}`,
        });
    }
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("suscripciones.quitar", { nombre: f.nombre }));
    quitar.addEventListener("click", () => onQuitarSuscripcion(f.id));
    const pausar = document.createElement("button");
    pausar.type = "button";
    pausar.className = "gastos__quitar historial__quitar suscripcion__pausar";
    pausar.innerHTML = f.pausada
      ? '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1.8v6.4L8.2 5z"/></svg>'
      : '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.6 2h1.6v6H2.6zM5.8 2h1.6v6H5.8z"/></svg>';
    pausar.title = tr(f.pausada ? "suscripciones.reanudar" : "suscripciones.pausar", { nombre: f.nombre });
    pausar.setAttribute("aria-label", pausar.title);
    pausar.addEventListener("click", () => onPausarSuscripcion(f.id));
    fila.append(que, cifras, pausar, quitar);
    return fila;
  }));
  suscripcionNueva = null;
  suscripcionTocada = null;
  const lleno = suscripciones.length >= SUSCRIPCIONES_MAX;
  if (lleno && !suscripcionEditada) anadiendoSuscripcion = false;
  el.suscripciones.classList.toggle("is-anadiendo", anadiendoSuscripcion);
  el.suscripcionesForm.hidden = !anadiendoSuscripcion;
  el.suscripcionesAbrir.hidden = lleno || anadiendoSuscripcion;
  el.suscripcionesCalendario.hidden = anadiendoSuscripcion || !suscripciones.some((s) => !s.pausada);
  el.suscripcionesAbrir.textContent = tr(suscripciones.length ? "suscripciones.otra" : "suscripciones.primera");
  el.suscripcionesAbrir.setAttribute("aria-expanded", String(anadiendoSuscripcion));
}

function abrirFormSuscripcion() {
  anadiendoSuscripcion = true;
  prepararFormSuscripcion();
  pintarSuscripciones();
  el.suscripcionesNombre.focus();
}

// El mismo formulario, ya relleno.
function editarSuscripcion(id) {
  const era = suscripciones.find((s) => s.id === id);
  if (!era) return;
  anadiendoSuscripcion = true;
  prepararFormSuscripcion();
  suscripcionEditada = era;
  periodoNuevo = era.periodo;
  // Si acaba hoy ya no se puede mover: el calendario empieza mañana.
  conPrueba = Boolean(era.prueba && era.prueba > hoy());
  entreNuevo = era.entre ?? 1;
  pintarEntreSuscripcion();
  el.suscripcionesNombre.value = era.nombre;
  el.suscripcionesImporte.value = nf.format(era.importe);
  el.suscripcionesDivisa.value = era.divisa;
  el.suscripcionesAlta.value = era.alta;
  if (conPrueba) el.suscripcionesPrueba.value = era.prueba;
  hastaViaje = era.hasta ?? null;
  pintarPeriodo();
  pintarRegalo();
  pintarViajeSuscripcion();
  el.suscripcionesAnadir.textContent = "✓";
  el.suscripcionesAnadir.setAttribute("aria-label", tr("suscripciones.guardar"));
  pintarSuscripciones();
  // Casi siempre es que te han subido el precio.
  el.suscripcionesImporte.focus();
  el.suscripcionesImporte.select();
}

function cerrarFormSuscripcion() {
  const era = suscripcionEditada;
  anadiendoSuscripcion = false;
  prepararFormSuscripcion();
  pintarSuscripciones();
  const nombre = era && el.suscripcionesLista.querySelector(`[data-id="${CSS.escape(era.id)}"] .suscripcion__nombre`);
  (nombre ?? el.suscripcionesAbrir).focus();
}

function notaSuscripcion(clave, datos) {
  el.suscripcionesNota.textContent = clave ? tr(clave, datos) : "";
}

async function onAnadirSuscripcion(event) {
  event.preventDefault();
  const nombre = el.suscripcionesNombre.value.trim();
  const importe = leerImporte(el.suscripcionesImporte.value);
  const divisa = el.suscripcionesDivisa.value;
  const era = suscripcionEditada;
  const to = era?.to ?? miDivisa();
  const alta = el.suscripcionesAlta.value && el.suscripcionesAlta.value < hoy() ? el.suscripcionesAlta.value : hoy();
  if (!nombre) {
    restartAnimation(el.suscripcionesNombre, "is-mal");
    el.suscripcionesNombre.focus();
    return;
  }
  if (!(importe > 0)) {
    restartAnimation(el.suscripcionesImporte, "is-mal");
    el.suscripcionesImporte.focus();
    return;
  }
  if (divisa === to) {
    notaSuscripcion("suscripciones.tuya", { divisa });
    restartAnimation(el.suscripcionesDivisa, "is-mal");
    return;
  }
  if (era && suscripciones.some((s) => s.id !== era.id && normalizar(s.nombre) === normalizar(nombre))) {
    notaSuscripcion("suscripciones.repetida", { nombre });
    restartAnimation(el.suscripcionesNombre, "is-mal");
    el.suscripcionesNombre.focus();
    return;
  }
  // Si no tocas ni el día ni la divisa, la tasa de alta sigue siendo la suya.
  const mismaTasa = era && era.alta === alta && era.divisa === divisa;
  if (!mismaTasa) notaSuscripcion("suscripciones.buscando");
  let tasa = null;
  try {
    // La de aquel día, que es contra la que tiene sentido comparar.
    tasa = mismaTasa ? era.tasa : alta === hoy() ? (await tasasHacia(to))?.[divisa] : (await fetchDia(divisa, to, alta)).rate;
  } catch (error) {
    console.warn("No se pudo obtener el cambio de ese día", error);
  }
  if (!(tasa > 0)) {
    notaSuscripcion("suscripciones.sinTasa");
    return;
  }
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  // La prueba que ya acabó se queda: de ella sale qué día te cobran.
  const acabada = era?.prueba && era.prueba <= hoy() && era.alta === alta ? era.prueba : undefined;
  const prueba = conPrueba && el.suscripcionesPrueba.value > hoy() ? el.suscripcionesPrueba.value : acabada;
  const datos = { nombre, importe, divisa, to, periodo: periodoNuevo, alta, tasa, prueba, entre: entreNuevo > 1 ? entreNuevo : undefined, hasta: hastaViaje ?? undefined };
  suscripciones = era ? cambiarSuscripcion(suscripciones, era.id, datos) : ponerSuscripcion(suscripciones, { id, ...datos });
  suscripcionNueva = era?.id ?? suscripciones.find((s) => normalizar(s.nombre) === normalizar(nombre))?.id ?? null;
  await guardarSuscripciones();
  anadiendoSuscripcion = false;
  prepararFormSuscripcion();
  // Ya, sin esperar a las tasas: si no, se queda el formulario vacío delante.
  const cambiada = suscripcionNueva;
  pintarSuscripciones();
  await cargarTasasSuscripciones();
  suscripcionNueva = cambiada;
  pintarSuscripciones();
  const fila = era && el.suscripcionesLista.querySelector(`[data-id="${CSS.escape(era.id)}"]`);
  fila?.scrollIntoView({ block: "nearest" });
  (fila?.querySelector(".suscripcion__nombre") ?? el.suscripcionesAbrir).focus({ preventScroll: true });
}

function onPausarSuscripcion(id) {
  suscripciones = pausarSuscripcion(suscripciones, id);
  suscripcionTocada = id;
  guardarSuscripciones();
  pintarSuscripciones();
  // Cambia de sitio en la lista: el foco se va con ella.
  const fila = el.suscripcionesLista.querySelector(`[data-id="${CSS.escape(id)}"]`);
  fila?.scrollIntoView({ block: "nearest" });
  fila?.querySelector(".suscripcion__pausar").focus({ preventScroll: true });
}

function onQuitarSuscripcion(id) {
  const indice = suscripciones.findIndex((s) => s.id === id);
  const era = suscripciones[indice];
  suscripciones = quitarSuscripcion(suscripciones, id);
  guardarSuscripciones();
  pintarSuscripciones();
  if (era) {
    ofrecerSuelto(era.nombre, el.suscripcionesLista, () => {
      const choca = (s) => normalizar(s.nombre) === normalizar(era.nombre);
      const nuevas = devolverSuelto(suscripciones, era, indice, { max: SUSCRIPCIONES_MAX, choca });
      if (nuevas === suscripciones) return null;
      suscripciones = nuevas;
      guardarSuscripciones();
      pintarSuscripciones();
      return el.suscripcionesLista.querySelector(`[data-id="${CSS.escape(id)}"]`);
    });
  }
  (el.suscripcionesLista.querySelector(".gastos__quitar:not(.suscripcion__pausar)") ?? el.suscripcionesAbrir).focus();
}

// Lo que hay arriba, lo hayas escrito tú o salga de lo que tecleas abajo.
function cantidadOrigen() {
  if (ladoActivo === "result") {
    const valor = leerImporte(el.result.value);
    return valor === null || !rate ? null : valor / rate;
  }
  return leerImporte(el.amount.value);
}

function crearCelda(code) {
  const celda = document.createElement("li");
  celda.className = "extra is-nueva";
  celda.dataset.code = code;

  const elegir = document.createElement("button");
  elegir.type = "button";
  elegir.className = "extra__elegir";
  elegir.title = tr("extras.elegir", { nombre: nombreDe(code) });
  const cod = document.createElement("span");
  cod.className = "extra__codigo";
  cod.textContent = code;
  const valor = document.createElement("span");
  valor.className = "extra__valor";
  valor.textContent = "—";
  elegir.append(cod, valor);
  elegir.addEventListener("click", () => onElegirExtra(code));

  // La semana va de fondo, detrás del código y la cifra.
  const mini = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  mini.setAttribute("class", "extra__mini");
  mini.setAttribute("viewBox", "0 0 100 20");
  mini.setAttribute("preserveAspectRatio", "none");
  mini.setAttribute("aria-hidden", "true");
  mini.innerHTML = '<path class="extra__mini-area"/><path class="extra__mini-linea" vector-effect="non-scaling-stroke"/>';
  const flecha = document.createElement("span");
  flecha.className = "extra__flecha";
  flecha.setAttribute("aria-hidden", "true");
  cod.after(flecha);
  elegir.prepend(mini);

  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "extra__quitar";
  quitar.setAttribute("aria-label", tr("extras.quitar", { nombre: nombreDe(code) }));
  quitar.textContent = "✕";
  quitar.addEventListener("click", () => onQuitarExtra(code));

  celda.append(elegir, quitar);
  // Igual que las pastillas: si no la quito, reordenar la haría entrar otra vez.
  celda.addEventListener("animationend", (event) => {
    if (event.target === celda) celda.classList.remove("is-nueva");
  });
  valor.addEventListener("animationend", () => valor.classList.remove("is-tic"));
  return celda;
}

function crearCeldaAnadir() {
  const celda = document.createElement("li");
  celda.className = "extra extra--anadir is-nueva";
  celda.dataset.code = "anadir";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "extra__elegir";
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-controls", "bandeja");
  boton.innerHTML = '<span class="extra__mas" aria-hidden="true">+</span> ';
  boton.append(tr("extras.anadir"));
  boton.addEventListener("click", abrirBandeja);
  celda.append(boton);
  celda.addEventListener("animationend", (event) => {
    if (event.target === celda) celda.classList.remove("is-nueva");
  });
  return celda;
}

function pintarExtras() {
  pintarCinta();
  const from = el.from.value;
  const to = el.to.value;
  const codes = extrasVisibles(extras, from, to);
  const tasas = tasasBase?.de === from ? tasasBase.rates : null;
  const filas = convertirExtras(cantidadOrigen(), tasas, codes, comision);

  const celdas = filas.map(({ code, valor }, i) => {
    const celda = el.rejilla.querySelector(`[data-code="${code}"]`) ?? crearCelda(code);
    celda.style.setProperty("--i", i);
    const texto = valor === null ? "—" : cifraConversion(valor);
    const cifra = celda.querySelector(".extra__valor");
    if (cifra.textContent !== texto) {
      cifra.textContent = texto;
      // El tic solo en las que ya estaban; las nuevas ya entran con su rebote.
      if (!celda.classList.contains("is-nueva") && texto !== "—") restartAnimation(cifra, "is-tic");
    }
    const semana = semanaBase?.de === from ? semanaDe(semanaBase.rates, code) : null;
    pintarSemana(celda, semana);
    const elegir = celda.querySelector(".extra__elegir");
    const aria = tr("extras.aria", { nombre: nombreDe(code), valor: texto });
    const cambio = semana?.cambio == null ? "" : tr("extras.semana", { cambio: nfPercent.format(semana.cambio) });
    elegir.setAttribute("aria-label", cambio ? `${aria}. ${cambio}` : aria);
    elegir.title = cambio ? `${tr("extras.elegir", { nombre: nombreDe(code) })}\n${cambio}` : tr("extras.elegir", { nombre: nombreDe(code) });
    return celda;
  });

  const puedeAnadir = extras.length < EXTRAS_MAX && disponiblesParaAnadir(extras, from, to).length > 0;
  if (puedeAnadir) {
    const anadir = el.rejilla.querySelector('[data-code="anadir"]') ?? crearCeldaAnadir();
    anadir.style.setProperty("--i", celdas.length);
    celdas.push(anadir);
  }

  // Solo muevo nodos si cambia qué hay o en qué orden: sacarlos y meterlos otra
  // vez reinicia sus animaciones, y al teclear se pintaba en cada tecla.
  const antes = [...el.rejilla.children].map((c) => c.dataset.code).join();
  const ahora = celdas.map((c) => c.dataset.code).join();
  if (antes !== ahora) el.rejilla.replaceChildren(...celdas);
  el.extrasCompartir.hidden = !textoExtras();
  pintarRinde();
  if (presupuesto) pintarCambioMarca();
}

// Va con las tasas de la rejilla de al lado, sean desde la divisa que sean.
function pintarRinde() {
  const tuya = miDivisa();
  const lista = tasasBase ? dondeRindeMas(tasasBase.rates, tasasBase.de, tuya, navigator.languages) : [];
  const casa = paisDePrecios(tuya, navigator.languages);
  const filas = lista.map((sitio, i) => {
    const fila = el.rindeLista.querySelector(`[data-code="${sitio.code}"]`) ?? crearFilaRinde(sitio.code);
    fila.style.setProperty("--i", i);
    fila.style.setProperty("--ahorro", `${Math.min(100, Math.max(0, (1 - sitio.ratio) * 100))}%`);
    const pais = nombrePais(sitio.region);
    fila.querySelector(".rinde__pais").textContent = pais.charAt(0).toLocaleUpperCase() + pais.slice(1);
    fila.querySelector(".rinde__pct").textContent = textoNivel(sitio, { corto: true }).replace(/^\S+\s/, "");
    const frase = textoNivel({ ...sitio, alli: sitio.region, casa: casa?.region ?? null });
    const boton = fila.querySelector(".rinde__elegir");
    boton.title = tr("rinde.elegir", { frase });
    boton.setAttribute("aria-label", boton.title);
    return fila;
  });
  const antes = [...el.rindeLista.children].map((f) => f.dataset.code).join();
  if (antes !== filas.map((f) => f.dataset.code).join()) el.rindeLista.replaceChildren(...filas);
  el.rindePie.textContent = !tasasBase ? "" : lista.length ? tr("rinde.pie", { casa: nombrePais(casa?.region ?? null) }) : tr("rinde.vacio");
  el.rindePie.title = tr("precios.fuente", { anio: PPA_ANIO });
}

function crearFilaRinde(code) {
  const fila = document.createElement("li");
  fila.className = "rinde__fila is-nueva";
  fila.dataset.code = code;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "rinde__elegir";
  const barra = document.createElement("span");
  barra.className = "rinde__barra";
  barra.setAttribute("aria-hidden", "true");
  const bandera = crearBandera(code);
  bandera.className = "rinde__bandera";
  const pais = document.createElement("span");
  pais.className = "rinde__pais";
  const pct = document.createElement("span");
  pct.className = "rinde__pct";
  boton.append(barra, bandera, pais, pct);
  boton.addEventListener("click", () => onElegirExtra(code));
  fila.append(boton);
  fila.addEventListener("animationend", (event) => {
    if (event.target === fila) fila.classList.remove("is-nueva");
  });
  return fila;
}

// La de arriba primero, con la comisión como las otras, y luego las de la rejilla.
function textoExtras() {
  const from = el.from.value;
  const to = el.to.value;
  const cantidad = cantidadOrigen();
  const tasas = tasasBase?.de === from ? tasasBase.rates : null;
  const codes = extrasVisibles(extras, from, to);
  if (codes.length === 0) return "";
  const principal = from === to || rate === null || cantidad === null ? [] : [{ code: to, valor: conComision(cantidad * rate, comision) }];
  return extrasParaCompartir(cantidad, from, [...principal, ...convertirExtras(cantidad, tasas, codes, comision)], comision);
}

async function onCompartirExtras() {
  const texto = textoExtras();
  if (!texto) return;
  const bien = await copiar(texto);
  const boton = el.extrasCompartir;
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  if (bien) {
    restartAnimation(el.rejilla, "is-copiada");
    setTimeout(() => el.rejilla.classList.remove("is-copiada"), 1000);
  }
  mostrarFlash([tr(bien ? "extras.copiadas" : "compartir.fallo")], 2200);
}

const FLECHAS = { sube: "▲", baja: "▼", igual: "" };

// Si cambia la forma (otra divisa de origen, el dato de hoy), la línea se
// dibuja de nuevo de izquierda a derecha.
function pintarSemana(celda, semana) {
  const mini = celda.querySelector(".extra__mini");
  const sentido = semana?.sentido ?? "";
  celda.dataset.sentido = sentido;
  celda.querySelector(".extra__flecha").textContent = FLECHAS[sentido] ?? "";
  const linea = semana ? trazoMini(semana.valores).linea : "";
  if (mini.dataset.linea === linea) return;
  mini.dataset.linea = linea;
  if (!semana) {
    mini.querySelector(".extra__mini-linea").removeAttribute("d");
    mini.querySelector(".extra__mini-area").removeAttribute("d");
    return;
  }
  const { area } = trazoMini(semana.valores);
  mini.querySelector(".extra__mini-linea").setAttribute("d", linea);
  mini.querySelector(".extra__mini-area").setAttribute("d", area);
  // Un svg no tiene offsetWidth: el reflujo para reiniciar lo fuerzo con el botón.
  mini.classList.remove("is-dibujando");
  void celda.querySelector(".extra__elegir").offsetWidth;
  mini.classList.add("is-dibujando");
}

// Como las tasas de hoy: guardada en la caché y pedida otra vez al día siguiente.
async function refreshSemana(from) {
  const actual = ++semanaId;
  const key = `semana:${from}`;
  const cache = await loadCache();
  if (actual !== semanaId) return;

  const cached = cache[key];
  if (cached?.rates) semanaBase = { de: from, rates: cached.rates };
  else if (semanaBase?.de !== from) semanaBase = null;
  pintarExtras();
  if (isFresh(cached)) return;

  try {
    const rates = await fetchSemana(from);
    if (actual !== semanaId) return;
    semanaBase = { de: from, rates };
    pintarExtras();
    saveCache({ [key]: { rates, day: hoy(), saved: Date.now() } });
  } catch (error) {
    if (actual === semanaId) console.warn("No se pudo obtener la semana de las demás divisas", error);
  }
}

async function refreshExtras(from) {
  refreshSemana(from);
  const actual = ++extrasId;
  const key = `todas:${from}`;

  const cache = await loadCache();
  if (actual !== extrasId) return;

  const cached = cache[key];
  if (cached?.rates) {
    tasasBase = { de: from, rates: cached.rates };
  } else if (tasasBase?.de !== from) {
    tasasBase = null;
  }
  pintarExtras();
  if (isFresh(cached)) return;

  el.extras.classList.toggle("is-cargando", !cached);
  try {
    const rates = await fetchTodas(from);
    if (actual !== extrasId) return;
    tasasBase = { de: from, rates };
    pintarExtras();
    saveCache({ [key]: { rates, day: hoy(), saved: Date.now() } });
  } catch (error) {
    // Como el gráfico, es un extra: si falla, sin segundo mensaje de error.
    if (actual === extrasId) console.warn("No se pudieron obtener las demás tasas", error);
  } finally {
    if (actual === extrasId) el.extras.classList.remove("is-cargando");
  }
}

// La cinta del pie: la de abajo y tus otras divisas, con lo de ayer, pasando
// como un teletipo. Va dos veces seguida para que dé la vuelta sin salto; la
// copia no se lee ni se pulsa. Al pasar el ratón se para.
let cintaPintada = "";
// 173,0500 JPY no cabe ni se lee: de cien para arriba, con dos decimales.
const tasaCinta = (n) => (n >= 100 ? numeros({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) : tasaLegible(n));

function pintarCinta() {
  const from = el.from.value;
  const to = el.to.value;
  const codes = [...new Set([to, ...extrasVisibles(extras, from, to)])].filter((c) => c !== from);
  const items = semanaBase?.de === from ? cintaCotizaciones(semanaBase.rates, codes) : [];
  el.cinta.hidden = items.length < 2;
  if (el.cinta.hidden) return;
  const clave = JSON.stringify([idiomaActual(), from, items]);
  if (clave === cintaPintada) return;
  cintaPintada = clave;
  const pct = numeros({ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tanda = (copia) => items.map(({ code, tasa, cambio, sentido }) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "cinta__item";
    boton.dataset.sentido = sentido;
    boton.innerHTML = '<span class="cinta__code"></span><span class="cinta__tasa"></span><span class="cinta__cambio"></span>';
    boton.children[0].textContent = `${banderaDivisa(code)} ${code}`;
    boton.children[1].textContent = tasaCinta(tasa);
    boton.children[2].textContent = sentido === "igual" ? "=" : `${FLECHA_SENTIDO[sentido]}${pct.format(Math.abs(cambio))}`;
    if (copia) {
      boton.tabIndex = -1;
      boton.setAttribute("aria-hidden", "true");
    } else {
      boton.title = tr("cinta.titulo", { from, tasa: tasaCinta(tasa), code, cambio: textoCambioDia({ cambio, sentido }) });
      boton.setAttribute("aria-label", boton.title);
    }
    boton.addEventListener("click", () => code !== el.to.value && onElegirExtra(code));
    return boton;
  });
  el.cintaPista.replaceChildren(...tanda(false), ...tanda(true));
  el.cintaPista.style.setProperty("--dura", `${items.length * 4.5}s`);
  el.cinta.setAttribute("aria-label", tr("cinta.aria"));
}

function onElegirExtra(code) {
  buscadores.to.poner(code);
  restartAnimation(el.to, "is-cambiado");
  onCurrencyChange();
}

// Arrastrar una de la rejilla para cambiarla de sitio. Hasta que no se mueve
// unos píxeles es un clic de siempre, que la pone de destino.
const ARRASTRE_UMBRAL = 5;
let arrastreCelda = null;
let celdaSoltada = false;

// Dónde está cada una sin contar lo que se esté moviendo: offsetLeft no ve los
// translate, así que no se lía con las que van de camino.
function posicionesCeldas() {
  return new Map([...el.rejilla.children].map((c) => [c.dataset.code, { x: c.offsetLeft, y: c.offsetTop }]));
}

// Las que cambian de hueco no saltan: salen de donde estaban y llegan con muelle.
function deslizarCeldas(antes, quieta) {
  if (sinMovimiento.matches) return;
  for (const celda of el.rejilla.children) {
    const estaba = antes.get(celda.dataset.code);
    if (celda === quieta || !estaba) continue;
    const dx = estaba.x - celda.offsetLeft;
    const dy = estaba.y - celda.offsetTop;
    if (!dx && !dy) continue;
    celda.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 340, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  }
}

function celdaEn(x, y, menos) {
  return [...el.rejilla.children].find((c) => c !== menos && c.dataset.code !== "anadir"
    && x >= c.offsetLeft && x < c.offsetLeft + c.offsetWidth && y >= c.offsetTop && y < c.offsetTop + c.offsetHeight);
}

function agarrarCelda(event) {
  if (event.button > 0 || event.target.closest(".extra__quitar")) return;
  const celda = event.target.closest(".extra");
  if (!celda || celda.dataset.code === "anadir") return;
  arrastreCelda = { celda, code: celda.dataset.code, x: event.clientX, y: event.clientY, id: event.pointerId, moviendo: false };
}

function arrastrarCelda(event) {
  const a = arrastreCelda;
  if (!a || event.pointerId !== a.id) return;
  const caja = el.rejilla.getBoundingClientRect();
  if (!a.moviendo) {
    if (Math.hypot(event.clientX - a.x, event.clientY - a.y) < ARRASTRE_UMBRAL) return;
    a.moviendo = true;
    // Por dónde la cogiste, para que no pegue un salto al levantarla.
    a.agarre = { x: a.x - caja.left - a.celda.offsetLeft, y: a.y - caja.top - a.celda.offsetTop };
    a.celda.classList.add("is-arrastrada");
    el.rejilla.classList.add("is-ordenando");
    el.rejilla.setPointerCapture(event.pointerId);
  }
  const x = event.clientX - caja.left;
  const y = event.clientY - caja.top;
  const debajo = celdaEn(x, y, a.celda);
  if (debajo) {
    const nueva = moverExtra(extras, a.code, debajo.dataset.code);
    if (nueva !== extras) {
      const antes = posicionesCeldas();
      extras = nueva;
      pintarExtras();
      deslizarCeldas(antes, a.celda);
    }
  }
  a.celda.style.translate = `${x - a.agarre.x - a.celda.offsetLeft}px ${y - a.agarre.y - a.celda.offsetTop}px`;
}

function soltarCelda(event) {
  const a = arrastreCelda;
  if (!a || event.pointerId !== a.id) return;
  arrastreCelda = null;
  if (!a.moviendo) return;
  // El clic que viene detrás de soltar no es para elegirla.
  celdaSoltada = true;
  setTimeout(() => { celdaSoltada = false; }, 0);
  const desde = a.celda.style.translate;
  a.celda.style.translate = "";
  a.celda.classList.remove("is-arrastrada");
  el.rejilla.classList.remove("is-ordenando");
  if (!sinMovimiento.matches && desde) {
    a.celda.animate([{ translate: desde }, { translate: "0 0" }], { duration: 380, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  }
  restartAnimation(a.celda, "is-aterriza");
  guardarExtras();
}

// Alt y las flechas: ← → de una en una, ↑ ↓ de fila en fila, que son dos.
function onTeclaRejilla(event) {
  const paso = event.altKey ? { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[event.key] : null;
  const celda = event.target.closest?.(".extra");
  if (!paso || !celda || celda.dataset.code === "anadir") return;
  event.preventDefault();
  event.stopPropagation();
  const visibles = extrasVisibles(extras, el.from.value, el.to.value);
  const nueva = moverExtraPaso(extras, celda.dataset.code, paso, visibles);
  if (nueva === extras) return;
  const antes = posicionesCeldas();
  extras = nueva;
  pintarExtras();
  deslizarCeldas(antes, null);
  celda.querySelector(".extra__elegir").focus();
  restartAnimation(celda, "is-aterriza");
  guardarExtras();
}

function onQuitarExtra(code) {
  const celda = el.rejilla.querySelector(`[data-code="${code}"]`);
  const quitar = () => {
    extras = quitarExtra(extras, code);
    guardarExtras();
    pintarExtras();
  };
  if (!celda || sinMovimiento.matches) return quitar();
  celda.classList.remove("is-nueva");
  celda.classList.add("is-saliendo");
  celda.addEventListener("animationend", quitar, { once: true });
}

function abrirBandeja() {
  const disponibles = disponiblesParaAnadir(extras, el.from.value, el.to.value);
  el.bandejaOpciones.replaceChildren(...disponibles.map((code, i) => {
    const opcion = document.createElement("button");
    opcion.type = "button";
    opcion.className = "bandeja__opcion";
    opcion.style.setProperty("--i", i);
    opcion.textContent = code;
    opcion.title = nombreDe(code);
    opcion.setAttribute("aria-label", tr("bandeja.opcion", { nombre: nombreDe(code) }));
    opcion.addEventListener("click", () => onAnadirExtra(code));
    return opcion;
  }));
  el.bandeja.hidden = false;
  el.rejilla.querySelector('[data-code="anadir"] button')?.setAttribute("aria-expanded", "true");
  el.bandejaOpciones.firstElementChild?.focus();
}

function cerrarBandeja() {
  if (el.bandeja.hidden) return;
  el.bandeja.hidden = true;
  const boton = el.rejilla.querySelector('[data-code="anadir"] button');
  boton?.setAttribute("aria-expanded", "false");
  return boton;
}

// Con la bandeja abierta, teclear "hu" salta al forinto, como en un <select>.
let tecleado = "";
let borrarTecleado = null;

function onTeclaBandeja(event) {
  if (event.key.length !== 1 || !/\p{L}/u.test(event.key) || event.metaKey || event.ctrlKey) return;
  tecleado += event.key.toUpperCase();
  clearTimeout(borrarTecleado);
  borrarTecleado = setTimeout(() => (tecleado = ""), 700);

  const opciones = [...el.bandejaOpciones.children];
  const destino = opciones.find((o) => o.textContent.startsWith(tecleado))
    ?? opciones.find((o) => normalizar(nombreDe(o.textContent)).startsWith(normalizar(tecleado)));
  if (destino) {
    destino.focus();
    destino.scrollIntoView({ block: "nearest" });
  }
}

function onAnadirExtra(code) {
  extras = anadirExtra(extras, code);
  guardarExtras();
  cerrarBandeja();
  pintarExtras();
  // La nueva cae donde estaba el botón de añadir; que el foco no se pierda.
  el.rejilla.querySelector(`[data-code="${code}"] .extra__elegir`)?.focus();
}

function crearFilaChuleta() {
  const fila = document.createElement("li");
  fila.className = "chuleta__fila is-nueva";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "chuleta__boton";
  boton.innerHTML =
    '<span class="chuleta__cantidad"></span><span class="chuleta__flecha" aria-hidden="true">→</span><span class="chuleta__valor"></span>';
  boton.addEventListener("click", () => onElegirChuleta(Number(fila.dataset.cantidad)));
  fila.append(boton);
  fila.addEventListener("animationend", (event) => {
    if (event.target === fila) fila.classList.remove("is-nueva");
  });
  const valor = boton.querySelector(".chuleta__valor");
  valor.addEventListener("animationend", () => valor.classList.remove("is-tic"));
  return fila;
}

function pintarChuleta() {
  const from = el.from.value;
  const to = el.to.value;
  const filas = chuleta(rate, comision);
  el.chuletaCompartir.disabled = filas[0].valor === null;
  el.chuletaImprimir.disabled = filas[0].valor === null;
  el.chuletaFondo.disabled = filas[0].valor === null;
  // Con la comisión dentro, que si no el truco y la tabla no dirían lo mismo.
  const truco = trucoDeCabeza(conComision(rate, comision));
  el.chuletaTruco.textContent = textoTruco(truco);
  // Pulsando el truco se practica con él: es lo que entrena el ojo.
  el.chuletaTruco.title = truco ? `${tituloTruco(truco)}\n${tr("ojo.boton")}` : "";
  el.chuletaTruco.disabled = !truco;
  // Con otro par la pregunta de antes ya no vale.
  if (!el.ojo.hidden && (ojo.par !== `${from}-${to}` || (ojo.cantidad === null && rate !== null))) preguntarOjo({ foco: false });
  const tuya = cantidadOrigen();
  if (el.chuletaTabla.children.length !== filas.length) {
    el.chuletaTabla.replaceChildren(...filas.map(crearFilaChuleta));
  }
  // Si cambia la escala (de euros a yenes, por ejemplo) es otra tabla: que
  // entre de nuevo en cascada en vez de cambiar los números sin más.
  const otraEscala = el.chuletaTabla.dataset.primera !== String(filas[0].cantidad);
  el.chuletaTabla.dataset.primera = filas[0].cantidad;

  filas.forEach(({ cantidad, valor }, i) => {
    const fila = el.chuletaTabla.children[i];
    fila.style.setProperty("--i", i);
    fila.dataset.cantidad = cantidad;
    if (otraEscala && !el.chuleta.hidden) restartAnimation(fila, "is-nueva");
    fila.classList.toggle("is-tuya", tuya !== null && Math.abs(tuya - cantidad) < 1e-9);

    const texto = valor === null ? "—" : cifraConversion(valor);
    fila.querySelector(".chuleta__cantidad").textContent = nfEntero.format(cantidad);
    const cifra = fila.querySelector(".chuleta__valor");
    if (cifra.textContent !== texto) {
      cifra.textContent = texto;
      if (!otraEscala && texto !== "—") restartAnimation(cifra, "is-tic");
    }
    fila.querySelector("button").setAttribute(
      "aria-label",
      tr("chuleta.aria", { cantidad: nfEntero.format(cantidad), from, valor: texto, to }),
    );
  });
  pintarSueles();
}

// Lo que sueles pagar allí, sacado de tus gastos: debajo de la tabla, para
// saber si lo que te piden es normal. Pulsando uno, lo pone de cantidad.
let suelesPintado = "";

function pintarSueles() {
  const from = el.from.value;
  const to = el.to.value;
  const casa = miDivisa();
  const alli = from !== casa ? from : to !== casa ? to : null;
  const lista = alli ? preciosDeAlli(todosLosViajes(viajes).map((v) => (v.id === viajes.activo ? { ...v, gastos } : v)), alli) : [];
  el.sueles.hidden = lista.length === 0 || !el.ojo.hidden;
  if (el.sueles.hidden) return;
  // La tasa del par, de allí a lo otro: si allí es la de abajo, al revés.
  const tasa = rate ? (alli === from ? rate : 1 / rate) : null;
  const otra = alli === from ? to : from;
  el.suelesTitulo.textContent = tr("sueles.titulo", { bandera: banderaDivisa(alli) });
  const clave = JSON.stringify([idiomaActual(), lista, tasa]);
  if (clave === suelesPintado) return;
  const nueva = !suelesPintado.includes(`"code":"${alli}"`);
  suelesPintado = clave;
  el.suelesLista.replaceChildren(...lista.map((p, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", i);
    if (nueva && !el.chuleta.hidden) li.classList.add("is-nueva");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "sueles__precio";
    boton.innerHTML = '<span class="sueles__que"></span><span class="sueles__cifra"></span>';
    boton.firstChild.textContent = `${EMOJI_CATEGORIA[p.categoria] ?? "📌"} ${p.concepto}`;
    // Pasado de cien sin céntimos, que nadie paga un café de 480,00 yenes.
    const precio = `${p.precio >= 100 ? nfEntero.format(Math.round(p.precio)) : cifraConversion(p.precio)} ${alli}`;
    boton.lastChild.textContent = precio;
    const enLaOtra = tasa ? `${cifraConversion(p.precio * tasa)} ${otra}` : "";
    boton.title = tr("sueles.fila", { que: p.concepto, n: p.veces, valor: precio, otra: enLaOtra ? ` ≈ ${enLaOtra}` : "" });
    boton.setAttribute("aria-label", boton.title);
    boton.addEventListener("click", () => onElegirSueles(alli === from ? p.precio : tasa ? p.precio * tasa : null));
    li.append(boton);
    return li;
  }));
}

function onElegirSueles(cantidad) {
  if (!(cantidad > 0)) return;
  tocado = true;
  el.amount.value = cifraConversion(cantidad);
  restartAnimation(el.amount, "is-cambiado");
  onAmountInput();
}

async function onCompartirChuleta() {
  const texto = chuletaParaCompartir(chuleta(rate, comision), el.from.value, el.to.value, comision);
  if (!texto) return;
  const bien = await copiar(texto);
  const boton = el.chuletaCompartir;
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  // Una ola por las filas, como si se las llevara el portapapeles.
  if (bien) {
    restartAnimation(el.chuletaTabla, "is-copiada");
    setTimeout(() => el.chuletaTabla.classList.remove("is-copiada"), 1000);
  }
  mostrarFlash([tr(bien ? "chuleta.copiada" : "compartir.fallo")], 2200);
}

// Entrena el ojo. La racha es de esta vez; la mejor se guarda.
const OJO_KEY = "ojoMejor";
const ojo = { cantidad: null, par: "", respondida: false, racha: 0, mejor: 0 };

async function entrenarOjo(abrir) {
  el.ojo.hidden = !abrir;
  el.chuletaTabla.hidden = abrir;
  el.chuletaTruco.setAttribute("aria-pressed", String(abrir));
  pintarSueles();
  if (!abrir) {
    for (const fila of el.chuletaTabla.children) restartAnimation(fila, "is-nueva");
    return;
  }
  try {
    ojo.mejor = Math.max(ojo.mejor, Number((await chrome.storage.local.get(OJO_KEY))[OJO_KEY]) || 0);
  } catch (error) {
    console.warn("No se pudo leer la mejor racha", error);
  }
  preguntarOjo();
  restartAnimation(el.ojo, "is-nueva");
}

function preguntarOjo({ foco = true } = {}) {
  ojo.cantidad = preguntaOjo(rate);
  ojo.par = `${el.from.value}-${el.to.value}`;
  ojo.respondida = false;
  el.ojoPregunta.textContent = ojo.cantidad === null ? "—"
    : tr("ojo.pregunta", { cantidad: `${nfEntero.format(ojo.cantidad)} ${el.from.value}` });
  el.ojoCodigo.textContent = el.to.value;
  el.ojoCampo.setAttribute("aria-label", tr("ojo.campo", { to: el.to.value }));
  el.ojoCampo.value = "";
  el.ojoCampo.disabled = false;
  el.ojoNota.textContent = "";
  delete el.ojoNota.dataset.tono;
  el.ojoVer.textContent = tr("ojo.ver");
  pintarRachaOjo();
  restartAnimation(el.ojoPregunta, "is-nueva");
  if (foco) el.ojoCampo.focus();
}

function pintarRachaOjo() {
  el.ojoRacha.hidden = ojo.racha === 0;
  el.ojoRacha.textContent = `🔥 ${ojo.racha}`;
  el.ojoRacha.title = tr("ojo.racha", { n: ojo.racha, mejor: ojo.mejor });
}

function onOjo(event) {
  event.preventDefault();
  if (ojo.respondida || ojo.cantidad === null) {
    preguntarOjo();
    return;
  }
  const correcta = conComision(ojo.cantidad * rate, comision);
  const nota = notaOjo(leerImporte(el.ojoCampo.value), correcta);
  if (!nota) {
    restartAnimation(el.ojoCampo, "is-mal");
    el.ojoCampo.focus();
    return;
  }
  ojo.respondida = true;
  ojo.racha = rachaOjo(ojo.racha, nota);
  if (ojo.racha > ojo.mejor) {
    ojo.mejor = ojo.racha;
    chrome.storage.local.set({ [OJO_KEY]: ojo.mejor }).catch((error) => console.warn("No se pudo guardar la racha", error));
  }
  el.ojoNota.textContent = tr(`ojo.${nota.tono}`, {
    correcta: `${cifraConversion(correcta)} ${el.to.value}`,
    pct: tr("pct", { n: Math.round(Math.abs(nota.error) * 100) }),
  });
  el.ojoNota.dataset.tono = nota.tono;
  restartAnimation(el.ojoNota, "is-nueva");
  el.ojoCampo.disabled = true;
  el.ojoVer.textContent = tr("ojo.otra");
  pintarRachaOjo();
  if (ojo.racha > 0) restartAnimation(el.ojoRacha, "is-tic");
  el.ojoVer.focus();
}

function onImprimirChuleta() {
  if (rate === null) return;
  chrome.tabs.create({ url: urlImpresion({ from: el.from.value, to: el.to.value, rate, comision, fecha: rateDate }) });
}

function onFondoChuleta() {
  if (rate === null) return;
  chrome.tabs.create({ url: urlImpresion({ from: el.from.value, to: el.to.value, rate, comision, fecha: rateDate, fondo: true }) });
}

function onElegirChuleta(cantidad) {
  tocado = true;
  el.amount.value = nfEntero.format(cantidad);
  restartAnimation(el.amount, "is-cambiado");
  onAmountInput();
}

// Solo pido cuando la pestaña está a la vista: cada fecha es una petición, y
// abrir el popup para convertir no debería gastarla.
async function refreshFecha() {
  if (vista !== "fecha") return;
  const from = el.from.value;
  const to = el.to.value;
  const dia = fecha;
  const clave = `dia:${dia}:${from}${to}`;
  const actual = ++fechaId;

  if (from === to) {
    tasaDelDia = { clave, rate: 1, date: dia };
    pintarFecha();
    return;
  }

  const cache = await loadCache();
  if (actual !== fechaId) return;
  const cached = cache[clave];
  // Una tasa pasada ya no cambia; solo la de hoy caduca.
  if (cached && (dia < hoy() || isFresh(cached))) {
    tasaDelDia = { clave, rate: cached.rate, date: cached.date };
    pintarFecha();
    return;
  }

  tasaDelDia = null;
  pintarFecha();
  el.fecha.classList.add("is-cargando");
  try {
    const data = await fetchDia(from, to, dia);
    if (actual !== fechaId) return;
    tasaDelDia = { clave, ...data };
    pintarFecha();
    saveCache({ [clave]: { rate: data.rate, date: data.date, day: hoy(), saved: Date.now() } });
  } catch (error) {
    if (actual !== fechaId) return;
    console.warn("No se pudo obtener la tasa de ese día", error);
    el.fechaTasa.textContent = errorMessageFor(error);
  } finally {
    if (actual === fechaId) el.fecha.classList.remove("is-cargando");
  }
}

function pintarFecha() {
  const from = el.from.value;
  const to = el.to.value;
  const hoyIso = hoy();
  el.fechaCampo.min = FECHA_MINIMA;
  el.fechaCampo.max = hoyIso;
  if (el.fechaCampo.value !== fecha) el.fechaCampo.value = fecha;
  if (document.activeElement !== el.fechaNota) el.fechaNota.value = notasGrafico[fecha] ?? "";
  el.fechaNota.classList.toggle("is-puesta", Boolean(notasGrafico[fecha]));
  for (const boton of el.fechaRapidas.children) {
    boton.setAttribute("aria-pressed", String(mesesAtras(hoyIso, Number(boton.dataset.meses)) === fecha));
  }

  const datos = tasaDelDia?.clave === `dia:${fecha}:${from}${to}` ? tasaDelDia : null;
  const cantidad = cantidadOrigen() ?? 1;
  const texto = datos ? `${cifraConversion(cantidad * datos.rate)} ${to}` : "—";
  if (el.fechaValor.textContent !== texto) {
    el.fechaValor.textContent = texto;
    if (datos) restartAnimation(el.fechaValor, "is-tic");
  }
  el.fechaValor.title = datos ? tr("fecha.valor", { cantidad: nf.format(cantidad), from, fecha: fechaLarga(fecha) }) : "";

  if (datos) {
    const nota = notaDiaHabil(fecha, datos.date);
    el.fechaTasa.textContent = nota ? tr("fecha.del", { fecha: fechaLarga(datos.date) }) : `1 ${from} = ${nfRate.format(datos.rate)}`;
    el.fechaTasa.classList.toggle("is-otro-dia", Boolean(nota));
    el.fechaTasa.title = nota || "";
  } else if (!el.fecha.classList.contains("is-cargando")) {
    el.fechaTasa.classList.remove("is-otro-dia");
  }

  const cambio = datos && rate !== null ? cambioDesde(datos.rate, rate) : null;
  el.fechaHoy.textContent = rate === null ? "" : tr("fecha.hoy", { valor: `${cifraConversion(cantidad * rate)} ${to}` });
  const sentido = sentidoDe(cambio);
  // La flecha ya dice si sube o baja; el signo de delante sobraba.
  const flecha = { sube: "▲", baja: "▼", igual: "=" }[sentido];
  const textoCambio = cambio === null ? "" : `${flecha} ${nfPercent.format(Math.abs(cambio)).replace("+", "")}`;
  if (el.fechaCambio.textContent !== textoCambio) {
    el.fechaCambio.textContent = textoCambio;
    if (textoCambio) restartAnimation(el.fechaCambio, "is-nueva");
  }
  el.fechaCambio.dataset.sentido = sentido;
  el.fechaCambio.title = cambio === null ? "" : tr("fecha.cambio", { fecha: fechaLarga(fecha) });
}

function ponerFecha(nueva) {
  if (nueva === fecha) return;
  fecha = nueva;
  pintarFecha();
  refreshFecha();
  try {
    chrome.storage.local.set({ [FECHA_KEY]: fecha });
  } catch (error) {
    console.warn("No se pudo guardar la fecha", error);
  }
}

function crearFechasRapidas() {
  el.fechaRapidas.replaceChildren(...FECHAS_RAPIDAS.map(({ meses, clave }) => {
    const texto = tr(clave);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "fecha__rapida";
    boton.dataset.meses = meses;
    boton.textContent = texto;
    boton.setAttribute("aria-label", tr("fecha.hace", { texto }));
    boton.addEventListener("click", () => ponerFecha(mesesAtras(hoy(), meses)));
    return boton;
  }));
}

// Con el teclado el campo de fecha va soltando días a medias ("0002-03-01"
// mientras escribes el año), así que solo hago caso cuando es una fecha buena.
function onCampoFecha() {
  const valor = el.fechaCampo.value;
  if (fechaValida(valor)) {
    el.fechaCampo.removeAttribute("aria-invalid");
    ponerFecha(valor);
  }
}

function onSalirCampoFecha() {
  if (fechaValida(el.fechaCampo.value)) return;
  el.fechaCampo.setAttribute("aria-invalid", "true");
  restartAnimation(el.fechaCampo, "is-mal");
  el.fechaCampo.value = fecha;
}

function analisisTimo() {
  if (el.from.value === el.to.value || rate === null) return null;
  return analizarCambio(leerImporte(el.timoCampo.value), rate, cantidadOrigen() ?? 1, comision, leerImporte(el.timoFija.value) ?? 0);
}

// Con lo fijo por operación la tasa sola ya no es lo que te cuesta: ahí no la ofrezco.
function pintarUsarPropia(r) {
  const boton = el.timoUsar;
  boton.hidden = !r || r.fija > 0;
  if (boton.hidden) return;
  const actual = tasaPropia(tasasPropias, el.from.value, el.to.value);
  const usando = actual !== null && Math.abs(actual / r.tasa - 1) < 1e-9;
  boton.textContent = tr(usando ? "propia.usando" : "propia.usar");
  boton.disabled = usando;
}

// Las ofertas de otras ventanillas. Se guardan las del par que tienes puesto y
// se ordenan solas cada vez que cambias la cantidad.
let ventanillas = [];
let ventanillaNueva = null;
const VENTANILLAS_KEY = "ventanillas";

chrome.storage.local.get(VENTANILLAS_KEY).then((guardado) => {
  ventanillas = leerVentanillas(guardado[VENTANILLAS_KEY]);
  pintarVentanillas();
}).catch((error) => console.warn("No se pudieron leer las ofertas", error));

function guardarVentanillas() {
  chrome.storage.local.set({ [VENTANILLAS_KEY]: ventanillas }).catch((error) => console.warn("No se pudieron guardar las ofertas", error));
}

function crearFilaVentanilla(v, i) {
  const to = el.to.value;
  const nombre = v.tarjeta ? tr("ventanilla.tarjeta") : v.nombre;
  const valor = `${v.perdida > 0 ? "−" : "+"}${nf.format(Math.abs(v.perdida))} ${to}`;
  const fila = document.createElement("li");
  fila.className = "ventanillas__fila";
  fila.style.setProperty("--peso", v.peso.toFixed(3));
  fila.classList.toggle("is-mejor", v.mejor);
  fila.classList.toggle("is-nueva", v.id === ventanillaNueva);
  fila.dataset.id = v.id;
  const puesto = document.createElement("span");
  puesto.className = "ventanillas__puesto";
  puesto.textContent = v.mejor ? "🏆" : i + 1;
  const que = document.createElement(v.tarjeta ? "span" : "button");
  que.className = "ventanillas__que";
  que.textContent = `${v.tarjeta ? "💳 " : ""}${nombre}`;
  const tasa = document.createElement("span");
  tasa.className = "ventanillas__tasa";
  tasa.textContent = v.tarjeta ? `+${tr("pct", { n: nfComision.format(comision) })}` : `${nfRate.format(v.tasa)}${v.fija ? ` + ${nf.format(v.fija)}` : ""}`;
  const pierdes = document.createElement("span");
  pierdes.className = "ventanillas__pierdes";
  pierdes.textContent = valor;
  fila.append(puesto, que, tasa, pierdes);
  if (v.tarjeta) return fila;
  que.type = "button";
  que.title = tr("ventanilla.fila", { nombre, valor: `${nf.format(Math.max(v.perdida, 0))} ${to}` });
  que.addEventListener("click", () => {
    // Sin puntos de miles, que el campo los podría leer como decimales.
    const aCampo = (n) => numeros({ maximumSignificantDigits: 8, useGrouping: false }).format(n);
    el.timoCampo.value = aCampo(v.tasa);
    el.timoFija.value = v.fija ? aCampo(v.fija) : "";
    pintarTimo();
  });
  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "gastos__quitar historial__quitar";
  quitar.textContent = "✕";
  quitar.setAttribute("aria-label", tr("ventanilla.quitar", { nombre }));
  quitar.addEventListener("click", () => {
    ventanillas = ventanillas.filter((x) => x.id !== v.id);
    guardarVentanillas();
    pintarTimo();
    el.timoCampo.focus();
  });
  fila.append(quitar);
  return fila;
}

function pintarVentanillas(r = null) {
  const from = el.from.value;
  const to = el.to.value;
  const filas = compararVentanillas(ventanillas, { from, to, real: rate, cantidad: cantidadOrigen() || 1, comision });
  const guardadas = filas.filter((f) => !f.tarjeta);
  const yaEsta = r && guardadas.some((f) => Math.abs(f.tasa / r.tasa - 1) < 1e-6 && f.fija === r.fija);
  const lleno = guardadas.length >= VENTANILLAS_MAX;
  el.ventanilla.hidden = !r || yaEsta;
  el.ventanillaNombre.disabled = lleno;
  el.ventanillaGuardar.disabled = lleno;
  el.ventanillaNombre.placeholder = lleno ? tr("ventanilla.lleno", { n: VENTANILLAS_MAX }) : tr("ventanilla.donde");
  el.ventanillas.hidden = !filas.length;
  el.timo.classList.toggle("is-sin-nada", !r && !filas.length && from !== to);
  el.ventanillas.replaceChildren(...filas.map(crearFilaVentanilla));
  ventanillaNueva = null;
}

function onGuardarVentanilla(event) {
  event.preventDefault();
  const r = analisisTimo();
  if (!r) return;
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  ventanillas = ponerVentanilla(ventanillas, {
    id, nombre: el.ventanillaNombre.value, from: el.from.value, to: el.to.value, tasa: r.tasa, fija: r.fija, sentido: r.sentido, cuando: Date.now(),
  });
  ventanillaNueva = ventanillas.at(-1)?.id ?? null;
  guardarVentanillas();
  // Campos limpios para la siguiente, que es lo que vas a hacer.
  el.ventanillaNombre.value = "";
  el.timoCampo.value = "";
  el.timoFija.value = "";
  pintarTimo();
  el.timoCampo.focus();
}

function pintarTimo() {
  const from = el.from.value;
  const to = el.to.value;
  const par = [from, to].sort().join();
  if (par !== parDelTimo) {
    if (parDelTimo !== null) {
      el.timoCampo.value = "";
      el.timoFija.value = "";
    }
    parDelTimo = par;
  }

  const hay = from !== to && rate !== null;
  el.timoCampo.disabled = from === to;
  el.timoFija.disabled = from === to;
  el.timoFija.setAttribute("aria-label", tr("timo.fija", { to }));
  el.timoFija.title = el.timoFija.getAttribute("aria-label");
  el.timoCampo.placeholder = hay ? nfRate.format(rate) : "";
  const r = hay ? analisisTimo() : null;
  el.timo.classList.toggle("con-fija", Boolean(r?.fija));
  pintarUsarPropia(r);
  pintarVentanillas(r);

  // Si la has escrito al revés, giro los códigos para que se lea como la pusiste.
  const [de, a] = r?.invertida ? [to, from] : [from, to];
  el.timoDe.textContent = `1 ${de} =`;
  el.timoA.textContent = a;
  const girada = String(Boolean(r?.invertida));
  if (el.timoOferta.dataset.girada !== girada) {
    if (el.timoOferta.dataset.girada !== undefined) restartAnimation(el.timoOferta, "is-girada");
    el.timoOferta.dataset.girada = girada;
  }
  el.timoOferta.title = r?.invertida
    ? tr("timo.alReves", { de, tasa: nfRate.format(leerImporte(el.timoCampo.value)), a })
    : "";

  const veredicto = r?.veredicto ?? "";
  el.timoVeredicto.hidden = !r;
  if (el.timo.dataset.veredicto !== veredicto) {
    el.timo.dataset.veredicto = veredicto;
    if (r) {
      el.timoVeredicto.textContent = tr(`timo.${veredicto}`);
      restartAnimation(el.timoVeredicto, veredicto === "timo" ? "is-alarma" : "is-nuevo");
    }
  }

  const perdida = r ? tr("timo.pierdes", { valor: `${nf.format(r.perdida)} ${to}` }) : "—";
  if (el.timoPerdida.textContent !== perdida) {
    el.timoPerdida.textContent = perdida;
    if (r) restartAnimation(el.timoPerdida, "is-tic");
  }
  // Con lo fijo, lo que se quedan de verdad: si no, decía −0,5 % al lado de "Caro".
  el.timoMargen.textContent = r ? `−${nfMargen.format(Math.min(r.efectivo, 1))}` : "";

  let nota;
  if (!r) nota = from === to ? tr("timo.mismo") : tr("timo.pista");
  else if (r.fija) {
    const desde = Number.isFinite(r.desde) ? `${nfEntero.format(Math.ceil(r.desde))} ${from}` : null;
    nota = comision > 0 ? (desde ? tr("timo.desdeTarjeta", { desde }) : tr("timo.nuncaTarjeta")) : tr("timo.desde", { desde });
  } else if (r.tarjeta) nota = tr(`timo.${r.tarjeta}`, { pct: tr("pct", { n: nfComision.format(comision) }) });
  else {
    nota = tr(r.sentido === "vendes" ? "timo.teDan" : "timo.pagas", {
      valor: `${nf.format(r.ofrecido)} ${to}`, justo: nf.format(r.justo),
    });
  }
  el.timoNota.textContent = nota;
  el.timoNota.title = nota;
  el.timoNota.dataset.tarjeta = r?.tarjeta ?? "";
}

// Lo de abajo más el impuesto y la comisión: lo que pagas de verdad.
// Al lado de la cifra pequeña, cuántos cafés de los de casa son. Sin café
// puesto no sale nada: la invitación ya está en la burbuja de la comisión.
function pintarCafes() {
  const n = enCafes(cafe, [
    { valor: leerImporte(el.amount.value), divisa: el.from.value },
    { valor: leerImporte(el.result.value), divisa: el.to.value },
  ]);
  const texto = textoCafes(n);
  const nodo = el.resultCafes;
  const habia = nodo.textContent;
  nodo.hidden = !texto;
  if (!texto) {
    nodo.textContent = "";
    return;
  }
  // En la pastilla, la taza y el número: con "cafés" no cabía al lado de la comisión.
  const corto = n === 0.5 ? "½" : `≈ ${nfEntero.format(n)}`;
  nodo.textContent = corto;
  nodo.title = `${texto}. ${tr("cafe.cuenta", { precio: `${nf.format(cafe.precio)} ${cafe.divisa}` })}`;
  nodo.setAttribute("aria-label", nodo.title);
  if (habia !== corto) restartAnimation(nodo, habia ? "is-tic" : "is-entra");
}

// Encima de la divisa de abajo, si allí la vida es más cara o más barata. Va
// con la tasa del día, así que cambia sola si su moneda se hunde.
function pintarNivel() {
  const nivel = nivelDePrecios(el.from.value, el.to.value, rate, navigator.languages, miDivisa());
  const nodo = el.nivel;
  const habia = nodo.textContent;
  const corto = textoNivel(nivel, { corto: true });
  nodo.hidden = !corto;
  nodo.textContent = corto;
  if (!corto) return;
  nodo.dataset.sentido = nivel.pct > 0 ? "caro" : "barato";
  // Lo que pagarías allí, pasado a tu divisa, esté en el campo que esté.
  const cantidad = leerImporte(el.amount.value) ?? 0;
  const tuya = miDivisa();
  nodo.title = textoNivel(nivel, { importe: tuya === el.to.value ? cantidad * rate : cantidad, to: tuya });
  nodo.setAttribute("aria-label", nodo.title);
  if (habia !== corto) restartAnimation(nodo, habia ? "is-tic" : "is-entra");
}

// Al lado de los cafés, el rato que tendrías que trabajar para pagarlo.
function pintarHoras() {
  const min = enHoras(sueldo, [
    { valor: leerImporte(el.amount.value), divisa: el.from.value },
    { valor: leerImporte(el.result.value), divisa: el.to.value },
  ]);
  const nodo = el.resultHoras;
  const habia = nodo.textContent;
  const corto = textoHoras(min, true);
  nodo.hidden = !corto;
  nodo.textContent = corto;
  if (!corto) return;
  nodo.title = `${textoHoras(min)}. ${tr("horas.cuenta", { precio: `${nf.format(sueldo.precio)} ${sueldo.divisa}` })}`;
  nodo.setAttribute("aria-label", nodo.title);
  if (habia !== corto) restartAnimation(nodo, habia ? "is-tic" : "is-entra");
}

function pintarMicrotexto(from, to) {
  const texto = microtexto(from, to);
  for (const nodo of document.querySelectorAll("#micro > span")) nodo.textContent = texto;
}

// La lupa va donde esté el ratón, pero solo en horizontal: el microtexto es una
// raya y por arriba o por abajo no hay nada que leer.
function moverLupa(event) {
  const micro = document.getElementById("micro");
  if (event.pointerType !== "mouse" || sinMovimiento.matches) return;
  micro.style.setProperty("--lupa-x", `${event.clientX - micro.getBoundingClientRect().left}px`);
  micro.classList.add("is-lupa");
}

// La marca de agua del resultado, con la roseta y el símbolo de la divisa a
// la que conviertes. Solo se rehace al cambiar de divisa, con su entrada.
function pintarBillete(code) {
  const caja = document.getElementById("result-billete");
  if (caja.dataset.code === code) return;
  const roseta = rosetaBillete(code);
  caja.hidden = !roseta;
  if (!roseta) return;
  const habia = caja.dataset.code;
  caja.dataset.code = code;
  caja.querySelectorAll("path").forEach((trazo, i) => trazo.setAttribute("d", roseta.trazos[i]));
  const simbolo = simboloDe(code);
  const nodo = document.getElementById("result-simbolo");
  nodo.textContent = simbolo;
  // "CHF" o "MX$" a 52 px se salían de la roseta.
  nodo.style.fontSize = `${[52, 52, 40, 30][Math.min(simbolo.length, 3)]}px`;
  if (habia) restartAnimation(caja, "is-nuevo");
}

// Al quitar un color dejo el de antes y bajo solo el peso: si el color se fuera
// a transparente a la vez, la mancha pasaría por gris al fundirse.
function pintarBandera(code) {
  const raiz = document.documentElement.style;
  manchasBandera(code).forEach((color, i) => {
    if (color) raiz.setProperty(`--bandera-${i + 1}`, color);
    raiz.setProperty(`--peso-${i + 1}`, color ? "100%" : "0%");
  });
}

// La hora de la divisa de origen, que es la de allí. Las agujas giran hasta su
// sitio cuando cambias de divisa; con el paso de los minutos solo se mueven.
function pintarHoraAlli() {
  const code = el.from.value;
  document.documentElement.dataset.cielo = cieloAlli(code) ?? "dia";
  pintarBandera(code);
  const h = horaAlli(code);
  const nodo = el.alli;
  nodo.hidden = !h;
  if (!h) {
    delete nodo.dataset.code;
    return;
  }
  nodo.style.setProperty("--h", `${(h.horas % 12) * 30 + h.minutos / 2}deg`);
  nodo.style.setProperty("--m", `${h.minutos * 6}deg`);
  nodo.classList.toggle("is-noche", esNoche(h.horas));
  el.alliHora.textContent = relojDe(h);
  const luna = faseLuna();
  el.alliLuna.setAttribute("d", dibujoLuna(luna.angulo, 5, COORDENADAS[code]?.[0] < 0));
  nodo.title = tituloHoraAlli(h) + (esNoche(h.horas) ? ` · ${textoLuna(luna)}` : "");
  nodo.setAttribute("aria-label", nodo.title);
  if (nodo.dataset.code !== code) {
    nodo.dataset.code = code;
    restartAnimation(nodo, "is-entra");
  }
}

// Cafés y horas juntos no caben al lado de la comisión, así que se turnan en
// el mismo sitio. Con el ratón encima se queda quieto, para poder leerlo.
const TURNO_PISTAS = 4000;

function pintarPistas() {
  const ambas = !el.resultCafes.hidden && !el.resultHoras.hidden;
  el.resultPistas.classList.toggle("is-turnos", ambas);
  if (!ambas) el.resultPistas.classList.remove("is-horas");
  const horas = el.resultPistas.classList.contains("is-horas");
  el.resultCafes.inert = ambas && horas;
  el.resultHoras.inert = ambas && !horas;
}

function turnarPistas() {
  const pistas = el.resultPistas;
  if (!pistas.classList.contains("is-turnos") || pistas.matches(":hover, :focus-within")) return;
  const horas = pistas.classList.toggle("is-horas");
  pintarPistas();
  restartAnimation(horas ? el.resultHoras : el.resultCafes, "is-entra");
}

// Sin lo de casa puesto, la pregunta; con él, cuánto más (o menos) al día. Si
// lo de casa va en otra divisa que el viaje, no comparo: no sabría a qué tasa.
function pintarCasa(media) {
  const editando = !el.gastosCasaCampo.hidden;
  const r = comparaConCasa(media, casa);
  el.gastosCasa.hidden = editando || !media || (casa && !r);
  if (el.gastosCasa.hidden) return;
  el.gastosCasa.dataset.tono = r?.tono ?? "";
  el.gastosCasa.textContent = r ? textoCasa(r) : tr("casa.anadir");
  el.gastosCasa.title = r
    ? tr("casa.titulo", { mes: `${nf.format(casa.precio)} ${casa.divisa}`, dia: nf.format(r.diaCasa), media: `${nf.format(media.media)} ${media.to}` })
    : tr("casa.anadirTitulo");
}

// Dos barritas, la del otro viaje y la de este, medidas contra la más alta. Solo
// laten cuando cambia lo que dicen, no en cada repintado de la lista.
function pintarMismoDia() {
  const r = alMismoDia(viajeActivo(viajes), todosLosViajes(viajes));
  el.gastosMismoDia.hidden = !r;
  if (!r) return;
  const texto = textoMismoDia(r);
  const cambia = el.gastosMismoDiaTexto.textContent !== texto;
  const alto = Math.max(r.antes, r.ahora);
  el.gastosMismoDia.style.setProperty("--antes", (r.antes / alto).toFixed(3));
  el.gastosMismoDia.style.setProperty("--ahora", (r.ahora / alto).toFixed(3));
  el.gastosMismoDia.dataset.tono = r.tono;
  el.gastosMismoDiaTexto.textContent = texto;
  el.gastosMismoDia.title = textoMismoDia(r, { largo: true });
  if (cambia) restartAnimation(el.gastosMismoDia, "is-nuevo");
}

function editarCasa() {
  const media = mediaPorDia(gastos);
  if (!media) return;
  el.gastosCasaCampo.value = casa?.divisa === media.to ? nf.format(casa.precio) : "";
  el.gastosCasaCampo.placeholder = tr("casa.campo");
  el.gastosCasaCampo.setAttribute("aria-label", tr("casa.campoAria", { divisa: media.to }));
  el.gastosCasaCampo.dataset.divisa = media.to;
  el.gastosCasaCampo.hidden = false;
  el.gastosCasa.hidden = true;
  el.gastosCasaCampo.focus();
  el.gastosCasaCampo.select();
}

function dejarCasa(guardar) {
  if (el.gastosCasaCampo.hidden) return false;
  const texto = el.gastosCasaCampo.value.trim();
  const nuevo = texto === "" ? null : leerCafe({ precio: leerImporte(texto), divisa: el.gastosCasaCampo.dataset.divisa });
  if (guardar && texto !== "" && !nuevo) {
    restartAnimation(el.gastosCasaCampo, "is-mal");
    return true;
  }
  el.gastosCasaCampo.hidden = true;
  if (guardar) {
    const antes = textoCasa(comparaConCasa(mediaPorDia(gastos), casa));
    casa = nuevo;
    try {
      if (casa) chrome.storage.local.set({ [CASA_KEY]: casa });
      else chrome.storage.local.remove(CASA_KEY);
    } catch (error) {
      console.warn("No se pudo guardar lo de casa", error);
    }
    pintarCasa(mediaPorDia(gastos));
    if (textoCasa(comparaConCasa(mediaPorDia(gastos), casa)) !== antes) restartAnimation(el.gastosCasa, "is-tic");
  } else {
    pintarCasa(mediaPorDia(gastos));
  }
  el.gastosCasa.focus();
  return true;
}

function onCampoSueldo() {
  const texto = el.sueldoCampo.value.trim();
  el.sueldoCampo.removeAttribute("aria-invalid");
  const divisa = sueldo?.divisa ?? el.to.value;
  const nuevo = texto === "" ? null : leerCafe({ precio: leerImporte(texto), divisa });
  if (texto !== "" && !nuevo) return;
  sueldo = nuevo;
  pintarHoras();
  if (!el.gastos.hidden) {
    pintarTrabajo();
    pintarMasDatos();
  }
  pintarPistas();
  try {
    if (sueldo) chrome.storage.local.set({ [SUELDO_KEY]: sueldo });
    else chrome.storage.local.remove(SUELDO_KEY);
  } catch (error) {
    console.warn("No se pudo guardar el sueldo", error);
  }
}

function onTeclaCampoSueldo(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const texto = el.sueldoCampo.value.trim();
  if (texto !== "" && !leerCafe({ precio: leerImporte(texto), divisa: "EUR" })) {
    el.sueldoCampo.setAttribute("aria-invalid", "true");
    restartAnimation(el.sueldoCampo, "is-mal");
    return;
  }
  cerrarBurbuja()?.focus();
}

function pintarCampoSueldo() {
  const divisa = sueldo?.divisa ?? el.to.value;
  el.sueldoCampo.value = sueldo ? nf.format(sueldo.precio) : "";
  el.sueldoCampo.removeAttribute("aria-invalid");
  el.sueldoDivisa.textContent = divisa;
  el.sueldoCampo.setAttribute("aria-label", tr("horas.campo", { divisa }));
}

// La divisa es la que tenga ya el café; si no hay, la de destino, que suele ser
// la tuya. Vacío lo quita.
function onCampoCafe() {
  const texto = el.cafeCampo.value.trim();
  el.cafeCampo.removeAttribute("aria-invalid");
  const divisa = cafe?.divisa ?? el.to.value;
  const nuevo = texto === "" ? null : leerCafe({ precio: leerImporte(texto), divisa });
  if (texto !== "" && !nuevo) return;
  cafe = nuevo;
  pintarCafes();
  pintarPistas();
  try {
    if (cafe) chrome.storage.local.set({ [CAFE_KEY]: cafe });
    else chrome.storage.local.remove(CAFE_KEY);
  } catch (error) {
    console.warn("No se pudo guardar el café", error);
  }
}

function onTeclaCampoCafe(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const texto = el.cafeCampo.value.trim();
  if (texto !== "" && !leerCafe({ precio: leerImporte(texto), divisa: "EUR" })) {
    el.cafeCampo.setAttribute("aria-invalid", "true");
    restartAnimation(el.cafeCampo, "is-mal");
    return;
  }
  cerrarBurbuja()?.focus();
}

function pintarCampoCafe() {
  const divisa = cafe?.divisa ?? el.to.value;
  el.cafeCampo.value = cafe ? nf.format(cafe.precio) : "";
  el.cafeCampo.removeAttribute("aria-invalid");
  el.cafeDivisa.textContent = divisa;
  el.cafeCampo.setAttribute("aria-label", tr("cafe.campo", { divisa }));
}

function pintarComision() {
  const hay = comision > 0 || impuesto > 0;
  const total = rate === null ? null : loQuePagas(leerImporte(el.result.value), comision, impuesto);
  const texto = total === null ? "—" : `${cifraConversion(total)} ${el.to.value}`;

  el.comision.classList.toggle("is-puesta", hay);
  const pct = tr("pct", { n: nfComision.format(comision) });
  // Con solo el impuesto, la pastilla de la comisión sobra.
  el.comisionPct.hidden = hay && comision === 0;
  el.comisionPct.textContent = comision > 0 ? `+${pct}` : tr("comision.anadir");
  const imp = impuesto > 0 ? tr("impuesto.pastilla", { pct: tr("pct", { n: nfImpuesto.format(impuesto) }) }) : "";
  if (el.comisionImp.textContent !== imp && imp) restartAnimation(el.comisionImp, "is-tic");
  el.comisionImp.hidden = !imp;
  el.comision.classList.toggle("is-con-impuesto", Boolean(imp));
  el.comisionImp.textContent = imp;
  if (!hay) {
    el.comisionTotal.textContent = "";
    el.comision.setAttribute("aria-label", tr("comision.anadirAria"));
    el.comision.title = tr("comision.anadirTitulo");
    return;
  }
  if (el.comisionTotal.textContent !== texto) {
    const habia = el.comisionTotal.textContent !== "";
    el.comisionTotal.textContent = texto;
    if (habia && texto !== "—") restartAnimation(el.comisionTotal, "is-tic");
  }
  if (impuesto === 0) {
    el.comision.setAttribute("aria-label", tr("comision.aria", { pct, total: texto }));
    el.comision.title = tr("comision.conTitulo", { total: texto });
    return;
  }
  el.comision.title = tr(comision > 0 ? "impuesto.yComisionTitulo" : "impuesto.conTitulo", { total: texto });
  el.comision.setAttribute("aria-label", `${el.comision.title}. ${tr("impuesto.cambiar")}`);
}

// En la chuleta y en las otras divisas las cifras ya llevan la comisión: que se
// vea, que si no parece que la tasa está mal.
function pintarAvisoComision() {
  const toca = comision > 0 && (vista === "extras" || vista === "chuleta");
  el.panelComision.hidden = !toca;
  if (!toca) return;
  el.panelComision.textContent = tr("comision.incluida", { pct: tr("pct", { n: nfComision.format(comision) }) });
  el.panelComision.title = tr("comision.incluidaTitulo");
}

function ponerComision(pct) {
  const antes = comision;
  comision = pct;
  pintarComision();
  pintarExtras();
  pintarChuleta();
  pintarTimo();
  pintarCuenta();
  pintarComparar();
  pintarBotonGasto();
  pintarAvisoComision();
  pintarAhorro();
  pintarPago();
  pintarTarjetas();
  for (const boton of el.comisionRapidas.children) {
    boton.setAttribute("aria-pressed", String(Number(boton.dataset.pct) === pct));
  }
  // El salto solo al pasar de no tener a tener, que al cambiar de 2 a 3 ya
  // basta con el tic de la cifra.
  if (antes === 0 && pct > 0 && impuesto === 0) restartAnimation(el.comision, "is-estrenada");
  try {
    chrome.storage.local.set({ [COMISION_KEY]: comision });
  } catch (error) {
    console.warn("No se pudo guardar la comisión", error);
  }
}

const textoTarjeta = (t) => {
  const tarjeta = `${t.nombre} ${tr("pct", { n: nfComision.format(t.comision) })}`;
  return t.devuelve ? tr("tarjetas.conVuelta", { tarjeta, vuelta: tr("pct", { n: nfComision.format(t.devuelve) }) }) : tarjeta;
};

function pintarTarjetas() {
  const actual = tarjetaActual(tarjetas, comision);
  el.tarjetasLista.replaceChildren(...tarjetas.map((t, i) => {
    const caja = document.createElement("span");
    caja.className = "burbuja__mia";
    const elegir = document.createElement("button");
    elegir.type = "button";
    elegir.className = "burbuja__rapida";
    elegir.style.setProperty("--i", i);
    elegir.textContent = textoTarjeta(t);
    if (t.devuelve) {
      const pct = (n) => tr("pct", { n: nfComision.format(n) });
      const neto = (costeTarjeta(t.comision, t.devuelve) - 1) * 100;
      elegir.title = tr("tarjetas.conVueltaTitulo", { comision: pct(t.comision), vuelta: pct(t.devuelve), neto: `${neto < 0 ? "−" : "+"}${pct(Math.abs(Math.round(neto * 100) / 100))}` });
    }
    elegir.setAttribute("aria-pressed", String(t === actual));
    elegir.addEventListener("click", () => {
      elegirTarjeta(t);
      cerrarBurbuja()?.focus();
    });
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "burbuja__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("tarjetas.quitar", { nombre: t.nombre }));
    quitar.addEventListener("click", (event) => {
      // Si llega al clic de fuera, el botón ya no está y cerraría la burbuja.
      event.stopPropagation();
      guardarTarjetas(quitarTarjeta(tarjetas, t.nombre));
      el.tarjetasNombre.focus();
    });
    caja.append(elegir, quitar);
    return caja;
  }));
  el.tarjetasForm.hidden = tarjetas.length >= TARJETAS_MAX;
}

function guardarTarjetas(lista) {
  tarjetas = lista;
  pintarTarjetas();
  pintarPago();
  pintarBotonGasto();
  try {
    chrome.storage.local.set({ [TARJETAS_KEY]: tarjetas });
  } catch (error) {
    console.warn("No se pudieron guardar las tarjetas", error);
  }
}

// Si eliges una tarjeta es que pagas con ella, aunque vinieras del efectivo.
function elegirTarjeta(t) {
  ponerComision(t.comision);
  if (pagoNuevo === "efectivo") ponerPago("tarjeta");
}

function onAnadirTarjeta(event) {
  event.preventDefault();
  const pct = leerPorcentaje(el.tarjetasPct.value);
  if (pct === null) {
    restartAnimation(el.tarjetasPct, "is-mal");
    el.tarjetasPct.focus();
    return;
  }
  const vuelta = el.tarjetasDevuelve.value.trim() === "" ? 0 : leerPorcentaje(el.tarjetasDevuelve.value, CASHBACK_MAX);
  if (vuelta === null) {
    restartAnimation(el.tarjetasDevuelve, "is-mal");
    el.tarjetasDevuelve.focus();
    return;
  }
  const lista = anadirTarjeta(tarjetas, el.tarjetasNombre.value, pct, vuelta);
  if (!lista) {
    el.tarjetasNombre.title = tr("tarjetas.noCabe");
    restartAnimation(el.tarjetasNombre, "is-mal");
    el.tarjetasNombre.focus();
    return;
  }
  el.tarjetasNombre.value = "";
  el.tarjetasPct.value = "";
  el.tarjetasDevuelve.value = "";
  el.tarjetasNombre.title = "";
  guardarTarjetas(lista);
  (lista.length < TARJETAS_MAX ? el.tarjetasNombre : el.tarjetasLista.querySelector("button")).focus();
}

function pintarMejorTarjeta() {
  const base = rate === null ? null : leerImporte(el.result.value);
  const mejor = pagoNuevo === "tarjeta" ? mejorTarjeta(tarjetas, comision, base) : null;
  el.gastosMejor.hidden = !mejor;
  if (!mejor) return;
  el.gastosMejor.textContent = tr("tarjetas.mejor", { nombre: mejor.tarjeta.nombre, ahorro: `${nf.format(mejor.ahorro)} ${el.to.value}` });
  el.gastosMejor.title = tr("tarjetas.mejorTitulo");
  el.gastosMejor.onclick = () => elegirTarjeta(mejor.tarjeta);
}

function ponerImpuesto(pct) {
  const antes = impuesto;
  impuesto = pct;
  pintarComision();
  pintarComparar();
  for (const boton of el.impuestoRapidas.children) {
    boton.setAttribute("aria-pressed", String(Number(boton.dataset.pct) === pct));
  }
  if (antes === 0 && pct > 0 && comision === 0) restartAnimation(el.comision, "is-estrenada");
  try {
    chrome.storage.local.set({ [IMPUESTO_KEY]: impuesto });
  } catch (error) {
    console.warn("No se pudo guardar el impuesto", error);
  }
}

function onCampoImpuesto() {
  const pct = leerImpuestoEscrito(el.impuestoCampo.value);
  el.impuestoCampo.removeAttribute("aria-invalid");
  if (pct !== null) ponerImpuesto(pct);
}

function onTeclaCampoImpuesto(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (leerImpuestoEscrito(el.impuestoCampo.value) === null) {
    el.impuestoCampo.setAttribute("aria-invalid", "true");
    restartAnimation(el.impuestoCampo, "is-mal");
    return;
  }
  cerrarBurbuja()?.focus();
}

function abrirBurbuja() {
  cerrarHistorial();
  cerrarGastos();
  cerrarCuenta();
  cerrarComparar();
  el.comisionRapidas.replaceChildren(...COMISIONES_RAPIDAS.map((pct, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "burbuja__rapida";
    boton.style.setProperty("--i", i);
    boton.dataset.pct = pct;
    boton.textContent = pct === 0 ? tr("comision.sin") : tr("pct", { n: pct });
    boton.setAttribute("aria-label", pct === 0 ? tr("comision.sinAria") : tr("pct", { n: pct }));
    boton.setAttribute("aria-pressed", String(pct === comision));
    boton.addEventListener("click", () => {
      ponerComision(pct);
      cerrarBurbuja()?.focus();
    });
    return boton;
  }));
  el.impuestoRapidas.replaceChildren(...IMPUESTOS_RAPIDOS.map((pct, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "burbuja__rapida";
    // Entran detrás de las de la comisión, que están encima.
    boton.style.setProperty("--i", i + COMISIONES_RAPIDAS.length);
    boton.dataset.pct = pct;
    boton.textContent = pct === 0 ? tr("comision.sin") : tr("pct", { n: pct });
    boton.setAttribute("aria-label", pct === 0 ? tr("impuesto.sinAria") : tr("pct", { n: pct }));
    boton.setAttribute("aria-pressed", String(pct === impuesto));
    boton.addEventListener("click", () => {
      ponerImpuesto(pct);
      cerrarBurbuja()?.focus();
    });
    return boton;
  }));
  el.impuestoCampo.value = IMPUESTOS_RAPIDOS.includes(impuesto) ? "" : nfImpuesto.format(impuesto);
  el.impuestoCampo.removeAttribute("aria-invalid");
  const rapida = COMISIONES_RAPIDAS.includes(comision);
  el.comisionCampo.value = rapida ? "" : nfComision.format(comision);
  el.comisionCampo.removeAttribute("aria-invalid");
  pintarCampoCafe();
  pintarCampoSueldo();
  el.burbuja.hidden = false;
  // El resultado recorta lo que se le sale, y las últimas filas se quedaban sin poder tocarse.
  const hueco = el.burbuja.closest(".result").getBoundingClientRect().bottom - el.comision.getBoundingClientRect().bottom;
  el.burbujaDentro.style.maxHeight = `${Math.max(Math.round(hueco) - 38, 100)}px`;
  el.comision.setAttribute("aria-expanded", "true");
  (rapida ? el.comisionRapidas.querySelector('[aria-pressed="true"]') : el.comisionCampo).focus();
}

function cerrarBurbuja() {
  if (el.burbuja.hidden) return;
  el.burbuja.hidden = true;
  el.comision.setAttribute("aria-expanded", "false");
  return el.comision;
}

// Mientras escribes se va viendo el total detrás; lo que no se entiende no lo
// aplico, pero tampoco protesto hasta que das a Enter.
function onCampoComision() {
  const pct = leerPorcentaje(el.comisionCampo.value);
  el.comisionCampo.removeAttribute("aria-invalid");
  if (pct !== null) ponerComision(pct);
}

function onTeclaCampoComision(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (leerPorcentaje(el.comisionCampo.value) === null) {
    el.comisionCampo.setAttribute("aria-invalid", "true");
    restartAnimation(el.comisionCampo, "is-mal");
    return;
  }
  cerrarBurbuja()?.focus();
}

function marcarTocado() {
  tocado = true;
  programarApunte();
}

function programarApunte() {
  if (!tocado) return;
  clearTimeout(apunteId);
  apunteId = setTimeout(apuntarAhora, PAUSA_APUNTE);
}

// Leo lo que se ve en los dos campos y no lo recalculo: así lo apuntado es
// justo lo que tenías delante, con sus dos decimales.
function apuntarAhora() {
  clearTimeout(apunteId);
  if (!tocado || rate === null) return;
  const nuevo = apuntarConversion(historial, {
    from: el.from.value,
    to: el.to.value,
    cantidad: leerImporte(el.amount.value),
    resultado: leerImporte(el.result.value),
    cuando: Date.now(),
  });
  if (nuevo === historial) return;
  const clave = (e) => e && `${e.from}${e.to}${e.cantidad}`;
  const esOtra = nuevo.length > 0 && clave(ultimaConversion(nuevo)) !== clave(ultimaConversion(historial));
  historial = nuevo;
  pintarHistorial();
  if (esOtra) restartAnimation(el.abrirHistorial, "is-apuntado");
  try {
    chrome.storage.local.set({ [HISTORIAL_KEY]: historial });
  } catch (error) {
    console.warn("No se pudo guardar el historial", error);
  }
}

// Con la cabecera del día encima, la fecha sobra: de ayer para atrás va la hora.
function crearFilaHistorial(entrada, i, conHora = false) {
  const cuandoFue = () => (conHora ? horaCorta(entrada.cuando) : haceCuanto(entrada.cuando));
  const fila = document.createElement("li");
  fila.className = "historial__fila";
  fila.style.setProperty("--i", i);

  const botonCopiar = document.createElement("button");
  botonCopiar.type = "button";
  botonCopiar.className = "historial__copiar";
  const cuenta = document.createElement("span");
  cuenta.className = "historial__cuenta";
  cuenta.innerHTML = '<span class="historial__de"></span><span class="historial__flecha" aria-hidden="true">→</span><span class="historial__a"></span>';
  cuenta.querySelector(".historial__de").textContent = `${cifraConversion(entrada.cantidad)} ${entrada.from}`;
  cuenta.querySelector(".historial__a").textContent = `${cifraConversion(entrada.resultado)} ${entrada.to}`;
  cuenta.title = `${cifraConversion(entrada.cantidad)} ${entrada.from} → ${cifraConversion(entrada.resultado)} ${entrada.to}`;
  const cuando = document.createElement("span");
  cuando.className = "historial__cuando";
  cuando.textContent = cuandoFue();
  botonCopiar.append(cuenta);
  // Lo que daría hoy: en la fila, el %; la cifra, en el rótulo, que al pasar
  // el ratón salen la ☆ y la ✕ y no cabe más.
  const deHoy = conversionHoy(entrada, tasasHistorial[entrada.to]?.[entrada.from]);
  if (deHoy) {
    const hoyCifra = `${cifraConversion(deHoy.resultado)} ${entrada.to}`;
    const chip = document.createElement("span");
    chip.className = "historial__hoy";
    chip.dataset.sentido = deHoy.sentido;
    const pct = numeros({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(deHoy.cambio));
    chip.textContent = deHoy.sentido === "igual" ? "=" : `${FLECHA_SENTIDO[deHoy.sentido]}${pct}`;
    chip.title = tr(deHoy.sentido === "igual" ? "historial.hoyIgual" : "historial.hoyTitulo", { cifra: hoyCifra, pct: textoCambioDia(deHoy) });
    botonCopiar.append(chip);
  }
  botonCopiar.append(cuando);
  // La campana sale con la ☆ y la ✕: que te avise si vuelve a la tasa de ese día.
  const avisar = deHoy && deHoy.sentido !== "igual" ? document.createElement("button") : null;
  if (avisar) {
    avisar.type = "button";
    avisar.className = "historial__fijar historial__avisar";
    avisar.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 8.6V5.4a3 3 0 0 1 6 0v3.2l.9.9H2.1z"/><path d="M5 10.6a1 1 0 0 0 2 0"/></svg>';
    avisar.title = tr("historial.avisar", { from: entrada.from, to: entrada.to, tasa: tasaDeAviso(entrada.resultado / entrada.cantidad) });
    avisar.setAttribute("aria-label", avisar.title);
    avisar.addEventListener("click", () => onAvisarHistorial(entrada, avisar));
  }
  botonCopiar.title = tr("historial.copiarTitulo");
  botonCopiar.setAttribute(
    "aria-label",
    tr("historial.fila", {
      cantidad: cifraConversion(entrada.cantidad), from: entrada.from,
      resultado: cifraConversion(entrada.resultado), to: entrada.to, cuando: cuando.textContent,
    }),
  );
  botonCopiar.addEventListener("click", async (event) => {
    const entera = event.shiftKey;
    const conSimbolo = event.altKey;
    const texto = conversionParaCopiar(entrada, { entera, conSimbolo });
    const bien = texto !== "" && await copiar(texto);
    cuando.textContent = tr(!bien ? "historial.fallo" : entera ? "historial.frase" : conSimbolo ? "historial.simbolo" : "historial.copiado");
    fila.classList.add(bien ? "is-copiada" : "is-fallo");
    fila.classList.toggle("is-frase", bien && (entera || conSimbolo));
    restartAnimation(cuando, "is-tic");
    setTimeout(() => {
      cuando.textContent = cuandoFue();
      fila.classList.remove("is-copiada", "is-fallo", "is-frase");
    }, 1300);
  });

  const fijar = document.createElement("button");
  fijar.type = "button";
  fijar.className = "historial__fijar";
  fijar.textContent = entrada.fija ? "★" : "☆";
  fijar.setAttribute("aria-pressed", String(Boolean(entrada.fija)));
  fijar.title = tr(entrada.fija ? "historial.soltar" : "historial.fijar");
  fijar.setAttribute("aria-label", fijar.title);
  fijar.addEventListener("click", () => onFijarConversion(entrada));
  if (entrada.fija) fila.classList.add("is-fija");
  if (entrada === fijadaNueva) fila.classList.add("is-recien-fijada");

  const usar = document.createElement("button");
  usar.type = "button";
  usar.className = "historial__usar";
  usar.title = tr("historial.usar");
  usar.setAttribute("aria-label", tr("historial.usarAria", { cantidad: cifraConversion(entrada.cantidad), from: entrada.from, to: entrada.to }));
  usar.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7a4.5 4.5 0 1 0 1.4-3.3"/><path d="M2 1.8v2.6h2.6"/></svg>';
  usar.addEventListener("click", () => onUsarHistorial(entrada));

  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "gastos__quitar historial__quitar";
  quitar.textContent = "✕";
  quitar.setAttribute("aria-label", tr("historial.quitar", { cantidad: cifraConversion(entrada.cantidad), from: entrada.from, to: entrada.to }));
  quitar.addEventListener("click", () => onQuitarConversion(entrada, fila));

  fila.append(botonCopiar, fijar, usar, quitar);
  if (avisar) fila.append(avisar);
  return fila;
}

let fijadaNueva = null;

// Como la tasa de arriba, con cuatro decimales; las muy pequeñas, con cinco cifras.
const tasaDeAviso = (n) => (n >= 0.01 ? tasaLarga(n) : numeros({ maximumSignificantDigits: 5 }).format(n));

function onAvisarHistorial(entrada, boton) {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const aviso = avisoDeConversion(entrada, tasasHistorial[entrada.to]?.[entrada.from], id);
  const repetido = aviso && avisos.some((a) => a.from === aviso.from && a.to === aviso.to && a.umbral === aviso.umbral);
  const problema = !aviso ? tr("historial.avisoYa") : repetido ? tr("historial.avisoRepetido")
    : avisos.length >= AVISOS_MAX ? tr("avisos.lleno", { max: AVISOS_MAX }) : null;
  if (problema) {
    restartAnimation(boton, "is-mal");
    mostrarFlash([problema], 2200);
    return;
  }
  ponerAviso(aviso);
  guardarAvisos();
  pintarAvisos();
  restartAnimation(boton, "is-sonando");
  restartAnimation(el.campana, "is-sonando");
  const tasa = tasaDeAviso(aviso.umbral);
  mostrarFlash([tr(aviso.sentido === "sube" ? "historial.avisadoSube" : "historial.avisadoBaja", { from: aviso.from, to: aviso.to, tasa })], 2600);
}

// Las tasas de hoy hacia cada divisa de destino del historial, para lo que
// daría hoy. Se piden al abrirlo, una vez por divisa.
const tasasHistorial = {};

async function cargarTasasHistorial() {
  const faltan = [...new Set(historial.map((e) => e.to))].filter((to) => !tasasHistorial[to]);
  if (faltan.length === 0) return;
  for (const to of faltan) {
    const tasas = await tasasHacia(to);
    if (tasas) tasasHistorial[to] = tasas;
  }
  if (!el.historial.hidden) {
    historialSinEntrada = true;
    pintarHistorial();
    historialSinEntrada = false;
  }
}

let historialSinEntrada = false;

function onFijarConversion(entrada) {
  const nuevo = fijarConversion(historial, entrada);
  if (nuevo === historial) {
    mostrarFlash([tr("historial.fijadasLlenas", { n: FIJADAS_MAX })], 2000);
    return;
  }
  historial = nuevo;
  fijadaNueva = historial.find((e) => e.fija && e.from === entrada.from && e.to === entrada.to && e.cantidad === entrada.cantidad) ?? null;
  pintarHistorial();
  fijadaNueva = null;
  const fila = [...el.historialLista.children].find((f) => f.querySelector(".historial__de")?.textContent === `${cifraConversion(entrada.cantidad)} ${entrada.from}`
    && f.querySelector(".historial__a")?.textContent.endsWith(entrada.to));
  fila?.querySelector(".historial__fijar")?.focus();
  try {
    chrome.storage.local.set({ [HISTORIAL_KEY]: historial });
  } catch (error) {
    console.warn("No se pudo guardar el historial", error);
  }
}

function pintarCuentaHistorial() {
  const hay = historial.length > 0;
  el.historialCuenta.hidden = !hay;
  el.historialCuenta.textContent = historial.length;
  el.abrirHistorial.setAttribute("aria-label", hay ? tr("historial.cuenta", { n: historial.length }) : tr("historial"));
}

function pintarHistorial() {
  const hay = historial.length > 0;
  pintarCuentaHistorial();
  if (el.historial.hidden) return;
  const conBuscador = historial.length >= HISTORIAL_BUSCAR_DESDE;
  if (!conBuscador) el.historialBuscarCampo.value = "";
  el.historialBuscar.hidden = !conBuscador;
  const q = el.historialBuscarCampo.value.trim();
  const vistas = filtrarHistorial(historial, q);
  let i = 0;
  el.historialLista.replaceChildren(...gruposHistorial(vistas).flatMap((grupo) => {
    const viejo = grupo.titulo && grupo.clave !== "fijas" && grupo.clave !== hoy();
    const filas = grupo.entradas.map((e) => crearFilaHistorial(e, i++, viejo));
    if (!grupo.titulo) return filas;
    const cabeza = document.createElement("li");
    cabeza.className = "historial__dia";
    cabeza.dataset.clave = grupo.clave;
    cabeza.style.setProperty("--i", i);
    cabeza.innerHTML = '<span class="historial__dia-nombre"></span><span class="historial__dia-n"></span>';
    cabeza.firstChild.textContent = grupo.titulo;
    cabeza.lastChild.textContent = grupo.entradas.length;
    return [cabeza, ...filas];
  }));
  el.historialHallados.textContent = q ? tr("historial.hallados", { n: vistas.length, total: historial.length }) : "";
  el.historialNada.hidden = !q || vistas.length > 0;
  if (!el.historialNada.hidden) el.historialNada.textContent = tr("historial.nada", { q, total: historial.length });
  el.historialLista.classList.toggle("is-sin-entrada", historialSinEntrada);
  el.historialVacio.hidden = hay;
  const fijas = historial.filter((e) => e.fija).length;
  el.historialBorrar.hidden = historial.length === fijas;
  if (fijas) el.historialBorrar.title = tr("historial.borrarFijas");
  else el.historialBorrar.removeAttribute("title");
  el.historialCsv.hidden = !hay;
}

// El panel sale del botón que lo abre y se vuelve a meter en él al cerrarse.
// Para la transición el nombre lo lleva el que se ve en cada momento: el botón
// antes de abrir y el panel después, así el navegador estira uno hasta el otro.
// Solo desde el botón, el Escape y el clic fuera: lo demás que abre o cierra
// el panel lo hace de paso y no tiene por qué hacer el viaje.
function viajeBandeja(boton, panel, cambio) {
  const raiz = document.documentElement;
  if (!document.startViewTransition || sinMovimiento.matches || raiz.classList.contains("is-viajando")) return cambio();
  const conNombre = (abierto) => {
    boton.style.viewTransitionName = abierto ? "" : "bandeja";
    panel.style.viewTransitionName = abierto ? "bandeja" : "";
  };
  const abre = panel.hidden;
  conNombre(!abre);
  raiz.classList.add("is-viajando");
  raiz.classList.toggle("is-cerrando-bandeja", !abre);
  const viaje = document.startViewTransition(() => {
    cambio();
    conNombre(!panel.hidden);
  });
  viaje.finished.finally(() => {
    boton.style.viewTransitionName = "";
    panel.style.viewTransitionName = "";
    raiz.classList.remove("is-viajando", "is-cerrando-bandeja");
  });
}

function abrirHistorial() {
  cerrarBurbuja();
  cerrarGastos();
  cerrarCuenta();
  cerrarComparar();
  el.historial.hidden = false;
  el.abrirHistorial.setAttribute("aria-expanded", "true");
  pintarHistorial();
  cargarTasasHistorial();
  (el.historialLista.querySelector("button") ?? el.abrirHistorial).focus();
}

function cerrarHistorial() {
  if (el.historial.hidden) return;
  el.historial.hidden = true;
  el.historialBuscarCampo.value = "";
  el.abrirHistorial.setAttribute("aria-expanded", "false");
  return el.abrirHistorial;
}

function onUsarHistorial({ from, to, cantidad }) {
  cerrarHistorial();
  buscadores.from.poner(from);
  buscadores.to.poner(to);
  el.amount.value = nf.format(cantidad);
  restartAnimation(el.from, "is-cambiado");
  restartAnimation(el.to, "is-cambiado");
  restartAnimation(el.amount, "is-cambiado");
  onAmountInput();
  onCurrencyChange();
  el.amount.focus();
}

function onQuitarConversion(entrada, fila) {
  // El foco a la de al lado, que si no se va al body y el teclado se pierde.
  const filas = [...el.historialLista.querySelectorAll(".historial__fila")];
  const donde = filas.indexOf(fila);
  const siguiente = (filas[donde + 1] ?? filas[donde - 1])?.querySelector(".gastos__quitar");
  const quitar = () => {
    historial = quitarConversion(historial, entrada);
    // Solo esa fila: repintar la lista entera haría saltar otra vez a todas.
    if (historial.length) {
      const antes = fila.previousElementSibling;
      const despues = fila.nextElementSibling;
      fila.remove();
      // Si era la última de su día, la cabecera se va con ella; si no, cuenta una menos.
      const esCabeza = (nodo) => nodo?.classList.contains("historial__dia");
      if (esCabeza(antes) && (!despues || esCabeza(despues))) antes.remove();
      else {
        let cabeza = antes;
        while (cabeza && !esCabeza(cabeza)) cabeza = cabeza.previousElementSibling;
        const n = cabeza?.querySelector(".historial__dia-n");
        if (n) n.textContent = Number(n.textContent) - 1;
      }
      pintarCuentaHistorial();
    } else {
      pintarHistorial();
    }
    (siguiente ?? el.abrirHistorial).focus();
    try {
      chrome.storage.local.set({ [HISTORIAL_KEY]: historial });
    } catch (error) {
      console.warn("No se pudo guardar el historial", error);
    }
  };
  if (sinMovimiento.matches) return quitar();
  fila.style.setProperty("--i", 0);
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", quitar, { once: true });
}

// Las filas se van en cascada y luego se vacía de verdad.
function onBorrarHistorial() {
  // Las fijadas se quedan: para eso las fijaste.
  const filas = [...el.historialLista.children].filter((f) => !f.classList.contains("is-fija") && f.dataset.clave !== "fijas");
  const vaciar = () => {
    historial = vaciarHistorial(historial);
    pintarHistorial();
    el.abrirHistorial.focus();
    try {
      chrome.storage.local.set({ [HISTORIAL_KEY]: historial });
    } catch (error) {
      console.warn("No se pudo borrar el historial", error);
    }
  };
  if (sinMovimiento.matches || filas.length === 0) return vaciar();
  filas.forEach((fila, i) => {
    fila.style.setProperty("--i", i);
    fila.classList.add("is-saliendo");
  });
  filas.at(-1).addEventListener("animationend", vaciar, { once: true });
}

// El BOM del principio es para Excel: sin él abre el archivo como Latin-1 y
// "Cena en el Rincón" sale con la ó rota.
// El .ics se abre con el calendario del sistema (o se importa en Google), que
// es quien pregunta dónde añadirlo.
function descargarCalendario() {
  const viaje = viajeActivo(viajes);
  bajarIcs(calendarioViaje(viaje), archivoCalendario(viaje.nombre), el.viajesCalendario);
}

function descargarCobros() {
  bajarIcs(calendarioSuscripciones(suscripciones, tasasSuscripciones), tr("calendario.archivoSuscripciones"), el.suscripcionesCalendario);
}

function bajarIcs(ics, nombre, boton) {
  if (!ics) return;
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `${nombre}.ics`;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho"), 1400);
  mostrarFlash([`📅 ${tr("calendario.descargado")}`], 2400);
}

function bajarCsv(texto, nombre) {
  const url = URL.createObjectURL(new Blob(["\uFEFF", texto], { type: "text/csv;charset=utf-8" }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `${nombre}-${hoy()}.csv`;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function descargarCsv(texto, nombre, boton) {
  bajarCsv(texto, nombre);
  boton.textContent = tr("csv.hecho");
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => {
    boton.textContent = tr("csv.boton");
    boton.classList.remove("is-hecho");
  }, 1400);
}

const textoTotales = (totales) => totales.map(({ to, total }) => `${nf.format(total)} ${to}`).join(" · ");

// Lo que se ve en los dos campos, como en el historial, más la comisión: en el
// extranjero eso es lo que te cuesta de verdad.
function gastoDePantalla() {
  if (tasaConvertir(el.from.value, el.to.value) === null) return null;
  const valor = conComision(leerImporte(el.result.value), comisionDelPago(pagoNuevo, comision));
  return alCambioDelCajero(crearGasto({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from: el.from.value,
    to: el.to.value,
    cantidad: leerImporte(el.amount.value),
    valor,
    concepto: el.gastosConcepto.value,
    categoria: categoriaNueva,
    pago: pagoNuevo,
    comision: comisionDelPago(pagoNuevo, comision),
    cuando: Date.now(),
    pagador: pagadorNuevo === BOTE || pagadorNuevo < viajeActivo(viajes).personas ? pagadorNuevo : 0,
  }), cajero);
}

function pintarCategoriaNueva(conSalto = false) {
  el.gastosCategoria.innerHTML = iconoCategoria(categoriaNueva);
  el.gastosCategoria.dataset.categoria = categoriaNueva;
  const nombre = nombreCategoria(categoriaNueva);
  el.gastosCategoria.title = nombre;
  el.gastosCategoria.setAttribute("aria-label", tr("cat.elegir", { nombre }));
  if (conSalto) restartAnimation(el.gastosCategoria, "is-cambiada");
  pintarNoches();
}

// Las noches en el alojamiento, y los días en lo que dura (el coche, el abono).
// Si deja de tocar vuelve a una, que si no un taxi se repartiría sin querer.
function pintarNoches() {
  const modo = repartoPorDias(categoriaNueva, el.gastosConcepto.value);
  if (!modo) nochesNuevas = 1;
  const estaba = !el.noches.hidden;
  el.noches.hidden = !modo;
  if (!modo) return;
  if (!estaba || el.noches.dataset.modo !== modo) restartAnimation(el.noches, "is-entra");
  if (el.noches.dataset.modo !== modo) el.nochesLunas.replaceChildren();
  el.noches.dataset.modo = modo;
  el.nochesNombre.textContent = tr(`${modo}.nombre`);
  el.noches.title = tr(`${modo}.titulo`);
  el.nochesMenos.setAttribute("aria-label", tr(`${modo}.menos`));
  el.nochesMas.setAttribute("aria-label", tr(`${modo}.mas`));
  el.nochesN.textContent = nochesNuevas;
  el.nochesMenos.disabled = nochesNuevas <= 1;
  el.nochesMas.disabled = nochesNuevas >= NOCHES_MAX;
  // Una luna por noche (o un sol por día) hasta siete; más ya no caben.
  const lunas = Math.min(nochesNuevas, 7);
  if (el.nochesLunas.childElementCount !== lunas) {
    el.nochesLunas.replaceChildren(...Array.from({ length: lunas }, (_, i) => {
      const luna = document.createElement("span");
      luna.className = "noches__luna";
      luna.textContent = modo === "noches" ? "☾" : "☀\uFE0E";
      luna.style.setProperty("--i", i);
      return luna;
    }));
  }
  const gasto = gastoDePantalla();
  el.nochesCada.textContent = gasto && nochesNuevas > 1
    ? tr(`${modo}.porNoche`, { valor: `${nf.format(repartirNoches(gasto, nochesNuevas)[0].valor)} ${gasto.to}` })
    : "";
}

function cambiarNoches(paso) {
  const n = Math.min(Math.max(nochesNuevas + paso, 1), NOCHES_MAX);
  if (n === nochesNuevas) return;
  nochesNuevas = n;
  raroAvisado = null;
  pintarNoches();
  pintarBotonGasto();
  restartAnimation(el.nochesN, paso > 0 ? "is-sube" : "is-baja");
}

// Lo de todos los viajes: el café de Lisboa también me vale en Japón.
function sugerenciaConcepto() {
  const todos = viajes.lista.flatMap((v) => (v.id === viajes.activo ? gastos : v.gastos));
  return completarConcepto(el.gastosConcepto.value, conceptosUsados(todos));
}

// El resto sale en gris detrás de lo escrito. El trozo escrito va invisible
// solo para empujar el resto justo hasta donde acaba el texto.
function pintarSugerencia(sugerencia) {
  const campo = el.gastosConcepto;
  // Si el texto ya no cabe, el campo se desplaza y la sugerencia caería encima.
  const cabe = campo.scrollWidth <= campo.clientWidth;
  const hay = Boolean(sugerencia) && cabe && campo.selectionStart === campo.value.length;
  const [escrito, resto] = el.gastosSugerencia.children;
  escrito.textContent = hay ? campo.value : "";
  if (hay && resto.textContent !== sugerencia.resto) restartAnimation(resto, "is-nueva");
  resto.textContent = hay ? sugerencia.resto : "";
  el.gastosSugerencia.classList.toggle("is-visible", hay);
  return hay;
}

function aceptarSugerencia() {
  const sugerencia = sugerenciaConcepto();
  if (!sugerencia || !pintarSugerencia(sugerencia)) return false;
  el.gastosConcepto.value = sugerencia.concepto;
  pintarSugerencia(null);
  restartAnimation(el.gastosConcepto, "is-completado");
  pintarBotonGasto();
  if (!categoriaAMano && sugerencia.categoria !== categoriaNueva) {
    categoriaNueva = sugerencia.categoria;
    pintarCategoriaNueva(true);
  }
  return true;
}

function onTeclaConcepto(event) {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  if ((event.key === "Tab" && !event.shiftKey) || event.key === "ArrowRight") {
    if (aceptarSugerencia()) event.preventDefault();
  } else if (event.key === "Escape" && el.gastosSugerencia.classList.contains("is-visible")) {
    // Solo me como el Escape si había algo que quitar; si no, que cierre el panel.
    event.preventDefault();
    event.stopPropagation();
    pintarSugerencia(null);
  }
}

// La tarjeta solo se nombra si hay de dónde elegir.
function tarjetaDelPago() {
  return pagoNuevo === "tarjeta" && tarjetas.length > 1 ? tarjetaActual(tarjetas, comision) : null;
}

function nombrePago() {
  const tarjeta = tarjetaDelPago();
  return tarjeta ? tr("pago.conTarjeta", { nombre: tarjeta.nombre, pct: tr("pct", { n: nfComision.format(tarjeta.comision) }) }) : tr(`pago.${pagoNuevo}`);
}

function pintarPago(conGiro = false) {
  el.gastosPago.innerHTML = ICONOS_PAGO[pagoNuevo];
  el.gastosPago.dataset.pago = pagoNuevo;
  const tarjeta = tarjetaDelPago();
  if (tarjeta) {
    const letra = document.createElement("span");
    letra.className = "gastos__pago-letra";
    letra.textContent = [...tarjeta.nombre][0].toUpperCase();
    el.gastosPago.append(letra);
  }
  const nombre = nombrePago();
  // Con Alt: cuando lo quieres cambiar sueles estar escribiendo el concepto.
  el.gastosPago.title = `${nombre} (${textoAtajo("KeyE", esMac)})`;
  el.gastosPago.setAttribute("aria-label", tr("pago.elegir", { nombre }));
  if (conGiro) restartAnimation(el.gastosPago, "is-girando");
}

// Lo dejo como lo pusiste: si pagas en efectivo, sueles hacerlo varias veces seguidas.
function onCambiarPago() {
  const siguiente = siguientePago({ pago: pagoNuevo, comision }, tarjetas);
  if (siguiente.comision !== comision) ponerComision(siguiente.comision);
  ponerPago(siguiente.pago);
}

function ponerPago(pago) {
  pagoNuevo = pago;
  pintarPago(true);
  pintarBotonGasto();
  pintarEfectivo();
  if (comision > 0) restartAnimation(el.gastosApuntar, "is-tic");
  guardarPago();
}

// Dictar el gasto. Rellena lo mismo que escribirías y le da a apuntar: así pasa
// por los mismos avisos (el cero de más, el repetido) que uno escrito a mano.
const Reconocimiento = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;
let escucha = null;
// Hay dos micros: el del concepto apunta un gasto y el de la cantidad convierte.
let escuchaPara = null;

function idiomaDeVoz() {
  const idioma = idiomaActual();
  return navigator.languages.find((l) => l.toLowerCase().startsWith(`${idioma}-`)) ?? (idioma === "en" ? "en-US" : "es-ES");
}

function pintarVoz() {
  const oyendo = Boolean(escucha) && escuchaPara === "gasto";
  el.gastosVoz.classList.toggle("is-escuchando", oyendo);
  el.gastosVoz.setAttribute("aria-pressed", String(oyendo));
  el.gastosVoz.title = tr(oyendo ? "voz.parar" : "voz.dictar");
  el.gastosVoz.setAttribute("aria-label", el.gastosVoz.title);
  el.gastosConcepto.placeholder = oyendo ? tr("voz.oyendo") : tr("gastos.conceptoCorto");
  const convirtiendo = Boolean(escucha) && escuchaPara === "cantidad";
  el.oir.classList.toggle("is-escuchando", convirtiendo);
  el.oir.setAttribute("aria-pressed", String(convirtiendo));
  el.oir.title = tr(convirtiendo ? "voz.parar" : "voz.convertir");
  el.oir.setAttribute("aria-label", el.oir.title);
}

function onDictar(para = "gasto") {
  // Con cualquiera de los dos abierto, pulsar cierra: dos a la vez se pisan.
  if (escucha) {
    escucha.stop();
    return;
  }
  escuchaPara = para;
  const r = new Reconocimiento();
  r.lang = idiomaDeVoz();
  r.interimResults = true;
  r.maxAlternatives = 1;
  let dicho = "";
  r.addEventListener("result", (event) => {
    dicho = [...event.results].map((x) => x[0].transcript).join(" ").trim();
    // Mientras hablas lo ves en gris, como una sugerencia: en el concepto, o
    // debajo de la cantidad al convertir.
    if (para === "gasto") el.gastosConcepto.placeholder = dicho;
    else mostrarFlash([`🎙 ${dicho}…`], 1500);
  });
  r.addEventListener("error", (event) => {
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      chrome.tabs.create({ url: "/paginas/permiso.html" });
    } else if (event.error !== "aborted" && event.error !== "no-speech") {
      mostrarFlash([`🎙 ${tr("voz.fallo")}`], 2600);
    }
    dicho = "";
  });
  r.addEventListener("end", () => {
    escucha = null;
    pintarVoz();
    if (dicho) (para === "gasto" ? aplicarDictado : aplicarConversionDicha)(dicho);
  });
  try {
    r.start();
    escucha = r;
  } catch (error) {
    console.warn("No se pudo empezar a escuchar", error);
  }
  pintarVoz();
}

async function aplicarConversionDicha(texto) {
  const leido = leerConversionDicha(texto, { from: el.from.value, to: el.to.value });
  if (!leido) {
    mostrarFlash([`🎙 «${texto}»: ${tr("voz.sinCantidad")}`], 3200);
    restartAnimation(el.oir, "is-mal");
    return;
  }
  // "Doce euros" sin decir a qué: tu divisa va abajo y se calcula la de arriba.
  const enLaTuya = !leido.conDestino && leido.from === el.to.value;
  const from = enLaTuya ? el.from.value : leido.from;
  const to = enLaTuya ? el.to.value : leido.conDestino ? leido.to : el.to.value;
  if (from !== el.from.value || to !== el.to.value) {
    if (from !== el.from.value) {
      buscadores.from.poner(from);
      restartAnimation(el.from, "is-cambiado");
    }
    if (to !== el.to.value) {
      buscadores.to.poner(to);
      restartAnimation(el.to, "is-cambiado");
    }
    savePair(el.from.value, el.to.value);
    apuntarPar();
    await refresh();
  }
  const cifra = Number.isInteger(leido.cantidad) ? nfEntero.format(leido.cantidad) : nf.format(leido.cantidad);
  ladoActivo = enLaTuya ? "result" : "amount";
  if (enLaTuya) {
    pararCuentaResultado();
    el.result.value = cifra;
    onResultInput();
  } else {
    el.amount.value = cifra;
    onAmountInput();
  }
  mostrarFlash([`🎙 ${cifra} ${leido.from} → ${enLaTuya ? el.from.value : el.to.value}`], 2600);
}

async function aplicarDictado(texto) {
  const leido = leerDictado(texto, { from: el.from.value, to: el.to.value });
  if (!leido) {
    mostrarFlash([`🎙 «${texto}»: ${tr("voz.sinCantidad")}`], 3200);
    restartAnimation(el.gastosVoz, "is-mal");
    return;
  }
  // Si dices tu divisa ("doce euros"), va abajo y se calcula la de arriba.
  const enLaTuya = leido.from === el.to.value;
  if (!enLaTuya && leido.from !== el.from.value) {
    buscadores.from.poner(leido.from);
    restartAnimation(el.from, "is-cambiado");
    savePair(el.from.value, el.to.value);
    apuntarPar();
    await refresh();
  }
  const cifra = Number.isInteger(leido.cantidad) ? nfEntero.format(leido.cantidad) : nf.format(leido.cantidad);
  ladoActivo = enLaTuya ? "result" : "amount";
  if (enLaTuya) {
    pararCuentaResultado();
    el.result.value = cifra;
    onResultInput();
  } else {
    el.amount.value = cifra;
    onAmountInput();
  }
  el.gastosConcepto.value = leido.concepto;
  onConceptoGasto();
  // "En efectivo" dicho vale para este gasto, no para los siguientes, como en la barra.
  const pagoAntes = pagoNuevo;
  // Miro la lista y no gastoNuevo, que pintarGastos lo deja a null al pintarlo.
  const ultimoAntes = gastos[0]?.id;
  if (leido.pago) pagoNuevo = leido.pago;
  mostrarFlash([`🎙 ${[leido.concepto, `${cifra} ${leido.from}`].filter(Boolean).join(" · ")}`], 2600);
  el.gastosForm.requestSubmit();
  // Si se ha quedado esperando por un aviso, el pago dicho sigue para cuando lo confirmes.
  if (gastos[0]?.id !== ultimoAntes) pagoNuevo = pagoAntes;
  pintarPago();
  pintarBotonGasto();
  pintarEfectivo();
}

// Solo con el campo vacío y el cursor dentro: en cuanto escribes, manda el autocompletado.
function pintarFrecuentes() {
  const caja = el.gastosFrecuentes;
  const toca = document.activeElement === el.gastosConcepto && el.gastosConcepto.value === "";
  const todos = viajes.lista.flatMap((v) => (v.id === viajes.activo ? gastos : v.gastos));
  const lista = toca ? conceptosFrecuentes(todos) : [];
  const estaba = !caja.hidden;
  caja.hidden = lista.length === 0;
  if (caja.hidden || (estaba && caja.children.length === lista.length)) return;
  caja.replaceChildren(...lista.map(({ concepto, categoria }, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "cada-dia__chip frecuentes__chip";
    boton.style.setProperty("--i", i);
    boton.textContent = `${emojiCategoria(categoria)} ${concepto}`;
    boton.title = tr("frecuentes.poner", { concepto });
    // Sin esto el campo pierde el foco al pulsar y las pastillas se van antes del clic.
    boton.addEventListener("mousedown", (event) => event.preventDefault());
    boton.addEventListener("click", () => ponerFrecuente(concepto, categoria));
    return boton;
  }));
}

function ponerFrecuente(concepto, categoria) {
  el.gastosConcepto.value = concepto;
  el.gastosConcepto.focus();
  restartAnimation(el.gastosConcepto, "is-completado");
  if (!categoriaAMano && categoria !== categoriaNueva) {
    categoriaNueva = categoria;
    pintarCategoriaNueva(true);
  }
  pintarFrecuentes();
  pintarBotonGasto();
}

// Con la lista vacía, tres ejemplos debajo del texto. Pulsar uno lo pone de
// concepto con su categoría, y la cantidad ya la tienes arriba.
function pintarEjemplos(vacia) {
  el.gastosEjemplos.hidden = !vacia;
  if (!vacia || el.gastosEjemplos.dataset.idioma === idiomaActual()) return;
  el.gastosEjemplos.dataset.idioma = idiomaActual();
  el.gastosEjemplos.replaceChildren(...ejemplosDeGasto(tr("gastos.ejemplos")).map(({ concepto, categoria }, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "vacio-ejemplos__chip";
    boton.style.setProperty("--i", i);
    boton.dataset.concepto = concepto;
    boton.dataset.categoria = categoria;
    boton.title = tr("gastos.ejemploTitulo", { concepto });
    const emoji = document.createElement("span");
    emoji.className = "vacio-ejemplos__emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = emojiCategoria(categoria);
    boton.append(emoji, concepto);
    return boton;
  }));
}

function onEjemploGasto(event) {
  const boton = event.target.closest(".vacio-ejemplos__chip");
  if (!boton) return;
  el.gastosConcepto.value = boton.dataset.concepto;
  categoriaAMano = false;
  onConceptoGasto();
  restartAnimation(el.gastosConcepto, "is-cambiado");
  restartAnimation(boton, "is-elegido");
  el.gastosConcepto.focus();
}

function onConceptoGasto() {
  pintarFrecuentes();
  pintarBotonGasto();
  const sugerencia = sugerenciaConcepto();
  const hay = pintarSugerencia(sugerencia);
  if (categoriaAMano) return;
  // Si ya lo apuntaste antes, mejor la categoría que le pusiste que la que yo adivine.
  const nueva = (hay ? sugerencia.categoria : null)
    ?? adivinarCategoria(el.gastosConcepto.value) ?? CATEGORIA_POR_DEFECTO;
  if (nueva === categoriaNueva) return;
  categoriaNueva = nueva;
  pintarCategoriaNueva(true);
  pintarBotonGasto();
}

function elegirCategoria(categoria) {
  categoriaNueva = categoria;
  categoriaAMano = true;
  pintarCategoriaNueva(true);
  pintarBotonGasto();
  cerrarCategorias();
  el.gastosConcepto.focus();
}

function abrirCategorias() {
  const opciones = todasCategorias().map((categoria, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "categorias__opcion";
    boton.style.setProperty("--i", i);
    boton.dataset.categoria = categoria;
    boton.innerHTML = iconoCategoria(categoria);
    boton.title = nombreCategoria(categoria);
    boton.setAttribute("aria-label", nombreCategoria(categoria));
    boton.setAttribute("aria-pressed", String(categoria === categoriaNueva));
    boton.addEventListener("click", () => elegirCategoria(categoria));
    if (CATEGORIAS.includes(categoria)) return boton;
    // Las tuyas llevan una ✕ en la esquina para quitarlas. Dos veces, como borrar un viaje.
    const caja = document.createElement("span");
    caja.className = "categorias__propia";
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "categorias__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("cat.quitar", { nombre: nombreCategoria(categoria) }));
    quitar.title = quitar.getAttribute("aria-label");
    quitar.addEventListener("click", () => onQuitarCategoria(categoria, quitar));
    caja.append(boton, quitar);
    return caja;
  });
  if (todasCategorias().length < CATEGORIAS.length + CATEGORIAS_PROPIAS_MAX) {
    const mas = document.createElement("button");
    mas.type = "button";
    mas.className = "categorias__opcion categorias__mas";
    mas.style.setProperty("--i", opciones.length);
    mas.textContent = "+";
    mas.setAttribute("aria-label", tr("cat.nueva"));
    mas.title = tr("cat.nueva");
    mas.addEventListener("click", empezarCategoria);
    opciones.push(mas);
  }
  el.categorias.replaceChildren(...opciones);
  el.categorias.hidden = false;
  el.gastosCategoria.setAttribute("aria-expanded", "true");
  el.categorias.querySelector('[aria-pressed="true"]')?.focus();
}

// En el mismo abanico: escribes el nombre y con Enter se crea y se elige.
function empezarCategoria() {
  const form = document.createElement("form");
  form.className = "categorias__nueva";
  form.noValidate = true;
  const campo = Object.assign(document.createElement("input"), {
    type: "text", autocomplete: "off", spellcheck: false, maxLength: NOMBRE_CATEGORIA_MAX,
    className: "gastos__concepto", placeholder: tr("cat.nuevaEjemplo"),
  });
  campo.setAttribute("aria-label", tr("cat.nueva"));
  const ok = Object.assign(document.createElement("button"), { type: "submit", className: "gastos__apuntar", textContent: "OK" });
  form.append(campo, ok);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const id = `p-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
    const nuevas = crearCategoriaPropia(categoriasGuardadas(), { id, nombre: campo.value });
    if (!nuevas.some((c) => c.id === id)) {
      restartAnimation(campo, "is-mal");
      campo.focus();
      return;
    }
    guardarCategorias(nuevas);
    elegirCategoria(id);
  });
  campo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    abrirCategorias();
  });
  campo.addEventListener("animationend", () => campo.classList.remove("is-mal"));
  el.categorias.replaceChildren(form);
  campo.focus();
}

const categoriasGuardadas = () => todasCategorias().filter((c) => !CATEGORIAS.includes(c))
  .map((id) => ({ id, nombre: nombreCategoria(id) }));

function guardarCategorias(lista) {
  ponerCategoriasPropias(lista);
  chrome.storage.local.set({ [CATEGORIAS_KEY]: lista }).catch((error) => console.warn("No se pudieron guardar las categorías", error));
}

// Lo suyo pasa a "otros" en todos los viajes: si no, esos gastos se quedarían
// con una categoría que ya no sale en ningún sitio.
function onQuitarCategoria(categoria, boton) {
  if (!boton.classList.contains("is-seguro")) {
    boton.classList.add("is-seguro");
    boton.textContent = "?";
    boton.setAttribute("aria-label", tr("cat.quitarSeguro", { nombre: nombreCategoria(categoria) }));
    boton.title = boton.getAttribute("aria-label");
    clearTimeout(boton.vuelta);
    boton.vuelta = setTimeout(() => abrirCategorias(), 3000);
    return;
  }
  clearTimeout(boton.vuelta);
  const nombre = nombreCategoria(categoria);
  viajes = sinCategoria(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }), categoria);
  ({ gastos, presupuesto, cajero } = viajeActivo(viajes));
  guardarCategorias(quitarCategoriaPropia(categoriasGuardadas(), categoria));
  if (categoriaNueva === categoria) categoriaNueva = CATEGORIA_POR_DEFECTO;
  if (filtroCategoria === categoria) filtroCategoria = null;
  guardarViajes();
  pintarCategoriaNueva();
  pintarGastos();
  abrirCategorias();
  mostrarFlash([tr("cat.quitada", { nombre })], 2200);
}

function cerrarCategorias() {
  if (el.categorias.hidden) return false;
  el.categorias.hidden = true;
  el.gastosCategoria.setAttribute("aria-expanded", "false");
  return true;
}

// El tono de cada tope la última vez, para que tiemble al pasarte y no cada
// vez que se repinta.
const tonosTope = new Map();

function pintarDesglose() {
  const trozos = desglose(gastos);
  const topes = estadoTopes(presupuesto, gastos);
  // Con una sola categoría el desglose no dice nada: un 100 % y ya. Salvo que
  // le hayas puesto tope, que entonces dice cómo vas.
  el.desglose.hidden = trozos.length < 2 && !trozos.some((t) => topes.has(t.categoria) && t.to === presupuesto.to);
  if (filtroCategoria && !trozos.some((t) => t.categoria === filtroCategoria)) filtroCategoria = null;
  if (el.desglose.hidden) {
    filtroCategoria = null;
    cerrarHoras();
    return;
  }
  const alDia = categoriasAlDia(gastos);
  el.desglose.replaceChildren(crearRosco(trozos), ...trozos.map(({ categoria, total, fraccion, to }, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "desglose__trozo";
    boton.dataset.categoria = categoria;
    boton.style.setProperty("--i", i);
    boton.style.setProperty("--parte", fraccion);
    const pct = porCientoEntero(fraccion);
    boton.innerHTML = `${iconoCategoria(categoria)}<span class="desglose__pct"></span>`;
    boton.querySelector(".desglose__pct").textContent = pct;
    const nombre = nombreCategoria(categoria);
    const datos = { nombre, total: `${nf.format(total)} ${to}`, pct };
    boton.title = alDia.has(categoria)
      ? tr("cat.filtrarDia", { ...datos, dia: nf.format(alDia.get(categoria)) })
      : tr("cat.filtrar", datos);
    const tope = to === presupuesto?.to ? topes.get(categoria) : null;
    if (tope) pintarTope(boton, tope);
    if (tope) pintarRachaTope(boton, categoria);
    boton.setAttribute("aria-label", boton.title);
    boton.setAttribute("aria-pressed", String(categoria === filtroCategoria));
    boton.addEventListener("click", () => {
      filtroCategoria = filtroCategoria === categoria ? null : categoria;
      cascadaGastos = true;
      pintarGastos();
      el.desglose.querySelector(`[data-categoria="${categoria}"]`)?.focus();
    });
    return boton;
  }));
  pintarBotonHoras(trozos.length);
}

// El rosco de las categorías, delante de las pastillas. Se abre en abanico al
// abrir el panel o cuando cambia el reparto, no en cada repintado.
const COLOR_CATEGORIA = { comida: "--viaje-coral", transporte: "--viaje-azul", alojamiento: "--viaje-lila", ocio: "--viaje-rosa", compras: "--viaje-jade" };
let repartoRosco = "";

function crearRosco(trozos) {
  const rosco = document.createElement("span");
  rosco.className = "desglose__rosco";
  rosco.setAttribute("aria-hidden", "true");
  const arcos = arcosRosco(trozos);
  const paradas = arcos.flatMap(({ categoria, desde, hasta }, i) => {
    const base = `var(${COLOR_CATEGORIA[categoria] ?? "--brass"})`;
    // Filtrando, la tuya entera y las demás apagadas.
    const color = filtroCategoria && filtroCategoria !== categoria ? `color-mix(in srgb, ${base} 22%, transparent)` : base;
    const siguiente = arcos[i + 1]?.desde ?? 1;
    return [`${color} ${desde}turn ${hasta}turn`, `transparent ${hasta}turn ${siguiente}turn`];
  });
  rosco.style.background = `conic-gradient(${paradas.join(", ")})`;
  const reparto = arcos.map((a) => `${a.categoria}:${a.hasta.toFixed(3)}`).join();
  if (cascadaGastos || reparto !== repartoRosco) rosco.classList.add("is-abriendo");
  repartoRosco = reparto;
  return rosco;
}

// Al final de las categorías, la franja que más se lleva. Abre el reparto por horas.
function pintarBotonHoras(despues) {
  const r = porFranja(gastos);
  if (!r) return cerrarHoras();
  const mas = r.franjas.find((f) => f.id === r.mas);
  const pct = porCientoEntero(mas.fraccion);
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "desglose__trozo desglose__horas";
  boton.id = "horas-abrir";
  boton.style.setProperty("--i", despues);
  boton.style.setProperty("--parte", mas.fraccion);
  boton.textContent = tr("horas.boton", { emoji: mas.emoji, pct });
  boton.title = tr("horas.botonTitulo", { franja: tr(`horas.${mas.id}El`), pct });
  boton.setAttribute("aria-label", boton.title);
  boton.setAttribute("aria-controls", "horas");
  boton.setAttribute("aria-expanded", String(!el.horas.hidden));
  boton.addEventListener("click", () => (el.horas.hidden ? abrirHoras() : cerrarHoras()));
  el.desglose.append(boton);
  if (!el.horas.hidden) pintarFranjas();
}

function pintarFranjas() {
  const r = porFranja(gastos);
  if (!r) return cerrarHoras();
  const mas = r.franjas.find((f) => f.id === r.mas);
  const pct = porCientoEntero(mas.fraccion);
  const franja = tr(`horas.${mas.id}El`);
  el.horasFrase.textContent = `${mas.emoji} ${mas.categoria
    ? tr("horas.frase", { franja, pct, cat: nombreCategoria(mas.categoria).toLocaleLowerCase(localeActual()) })
    : tr("horas.fraseSola", { franja, pct })}`;
  const maximo = Math.max(...r.franjas.map((f) => f.fraccion));
  const hora = (h) => `${String(h).padStart(2, "0")}:00`;
  el.horasBarras.replaceChildren(...r.franjas.map((f, i) => {
    const li = document.createElement("li");
    li.className = "horas__franja";
    li.classList.toggle("is-mas", f.id === r.mas);
    li.style.setProperty("--i", i);
    li.style.setProperty("--alto", maximo > 0 ? f.fraccion / maximo : 0);
    const siguiente = FRANJAS[i + 1]?.desde ?? 24;
    li.title = tr("horas.barra", {
      franja: tr(`horas.${f.id}`), desde: hora(f.desde), hasta: hora(siguiente),
      valor: `${nf.format(f.total)} ${r.to}`, n: f.n === 1 ? tr("gastos.uno") : tr("gastos.n", { n: f.n }),
    });
    li.setAttribute("aria-label", li.title);
    li.innerHTML = '<span class="horas__pct"></span><span class="horas__barra" aria-hidden="true"></span><span class="horas__emoji" aria-hidden="true"></span><span class="horas__nombre"></span>';
    li.querySelector(".horas__pct").textContent = f.n ? porCientoEntero(f.fraccion) : "";
    li.querySelector(".horas__emoji").textContent = f.emoji;
    li.querySelector(".horas__nombre").textContent = tr(`horas.${f.id}`);
    return li;
  }));
  el.horasNota.textContent = tr("horas.nota");
}

function abrirHoras() {
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const boton = document.getElementById("horas-abrir");
  // Debajo del total como los demás: pegado a la pastilla se salía por abajo.
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.horas.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.horas.hidden = false;
  boton?.setAttribute("aria-expanded", "true");
  pintarFranjas();
}

function cerrarHoras() {
  if (el.horas.hidden) return false;
  el.horas.hidden = true;
  document.getElementById("horas-abrir")?.setAttribute("aria-expanded", "false");
  return true;
}

function pintarTope(boton, { categoria, tope, gastado, queda, fraccion, tono, to }) {
  boton.dataset.tono = tono;
  boton.style.setProperty("--tope", Math.min(fraccion, 1));
  boton.title += `\n${tono === "pasado"
    ? tr("cat.topePasado", { pasado: `${nf.format(-queda)} ${to}`, tope: nf.format(tope) })
    : tr("cat.tope", { gastado: nf.format(gastado), tope: nf.format(tope), queda: `${nf.format(queda)} ${to}` })}`;
  const clave = `${viajes.activo}:${categoria}`;
  const antes = tonosTope.get(clave);
  tonosTope.set(clave, tono);
  if (antes && antes !== "pasado" && tono === "pasado") restartAnimation(boton, "is-alarma");
}

// Los días seguidos sin pasarte de tu parte del tope. Salta cuando sube.
const rachasTope = new Map();

function pintarRachaTope(boton, categoria) {
  const r = rachaTope(presupuesto, gastos, categoria);
  const texto = textoRachaTope(r, categoria);
  if (!texto) return;
  const marca = document.createElement("span");
  marca.className = "desglose__racha";
  marca.textContent = `🔥${r.racha}`;
  marca.classList.toggle("is-record", r.esRecord);
  boton.append(marca);
  boton.title += `\n${texto}`;
  const clave = `${viajes.activo}:${categoria}`;
  const antes = rachasTope.get(clave);
  rachasTope.set(clave, r.racha);
  if (antes !== undefined && r.racha > antes) restartAnimation(marca, "is-sube");
}

const porCientoEntero = (fraccion) => tr("pct", { n: Math.round(fraccion * 100) });

// Antes de apuntarlo ya ves cuánto se come: un trozo a rayas en la barra y los
// días de presupuesto que son.
function pintarLoQueSeLleva(gasto = gastoDePantalla()) {
  const r = loQueSeLleva(presupuesto, gastos, gasto, hoy(), viajeActivo(viajes).pendientes);
  const hay = Boolean(r) && (r.trozo > 0 || r.pasaria);
  el.presupuestoEsto.style.left = hay ? `${r.desde * 100}%` : "";
  el.presupuestoEsto.style.width = hay ? `${r.trozo * 100}%` : "0";
  el.presupuestoEsto.classList.toggle("is-pasa", hay && r.pasaria);

  const texto = !hay ? ""
    : r.pasaria ? tr("presupuesto.estoPasa")
    : r.dias === null ? ""
    : r.dias === 1 ? tr("presupuesto.estoUno")
    : tr("presupuesto.esto", { dias: nfDias.format(r.dias) });
  if (el.presupuestoEstoTexto.textContent === texto) return;
  el.presupuestoEstoTexto.textContent = texto;
  el.presupuestoEstoTexto.title = texto ? tr("presupuesto.estoTitulo") : "";
  el.presupuestoEstoTexto.classList.toggle("is-pasa", hay && r.pasaria);
  if (texto) restartAnimation(el.presupuestoEstoTexto, "is-tic");
}

const claveRaro = (g) => `${g.valor} ${g.to} ${g.categoria}`;
const claveRepetido = (g) => `${g.cantidad} ${g.from} ${g.concepto.toLowerCase()}`;

// Mientras escribes ya ves que es raro; al apuntar, el primer clic pregunta.
function pintarGastoRaro(gasto, entero = gasto) {
  const raro = gasto ? gastoRaro(gastos, gasto) : null;
  if (!raro || raroAvisado !== claveRaro(gasto)) raroAvisado = null;
  if (!entero || repetidoAvisado?.clave !== claveRepetido(entero)) repetidoAvisado = null;
  if (!raroAvisado && !repetidoAvisado) el.gastosRaro.classList.remove("is-insiste");
  const texto = repetidoAvisado ? tr("gastos.repetido", { hace: haceSegundos(repetidoAvisado.segundos) })
    : !raro ? ""
    : raro.categoria ? tr("gastos.raro", { veces: raro.veces, categoria: nombreCategoria(raro.categoria).toLowerCase() })
    : tr("gastos.raroTodo", { veces: raro.veces });
  if (el.gastosRaro.textContent !== texto) {
    el.gastosRaro.textContent = texto;
    el.gastosRaro.hidden = !texto;
    if (texto) restartAnimation(el.gastosRaro, "is-entra");
  }
  el.gastosRaro.title = raro && !repetidoAvisado ? tr("gastos.raroTitulo", { normal: `${nf.format(raro.normal)} ${raro.to}` }) : "";
  return Boolean(raro || repetidoAvisado);
}

function pintarBotonGasto() {
  pintarMejorTarjeta();
  const gasto = gastoDePantalla();
  pintarNoches();
  pintarLoQueSeLleva(gasto);
  el.gastosApuntar.disabled = !gasto;
  if (!gasto) {
    pintarGastoRaro(null);
    el.gastosApuntar.classList.remove("is-raro", "is-seguro");
    el.gastosApuntar.textContent = "+";
    el.gastosApuntar.title = tr("gastos.nada");
    el.gastosApuntar.setAttribute("aria-label", tr("gastos.nada"));
    return;
  }
  const valor = `${nf.format(gasto.valor)} ${gasto.to}`;
  const unaNoche = repartirNoches(gasto, nochesNuevas)[0];
  const raro = pintarGastoRaro(unaNoche, gasto);
  el.gastosApuntar.classList.toggle("is-raro", raro);
  if (!raroAvisado && !repetidoAvisado) el.gastosApuntar.classList.remove("is-seguro");
  const avisado = repetidoAvisado || (raro && raroAvisado === claveRaro(unaNoche));
  el.gastosApuntar.textContent = tr(avisado ? "gastos.raroSeguro" : "gastos.apuntar", { valor });
  el.gastosApuntar.title = comision === 0 ? ""
    : pagoNuevo === "efectivo" ? tr("pago.efectivoNota")
    : tr("gastos.comision", { pct: tr("pct", { n: nfComision.format(comision) }) });
  el.gastosApuntar.setAttribute(
    "aria-label",
    tr("gastos.apuntarAria", { cantidad: nf.format(gasto.cantidad), from: gasto.from, valor }),
  );
}

function crearHueco(hueco, d) {
  const { dias, desde, hasta } = hueco;
  // Todos marcados, ya no es un olvido: va liso y en verde. Con alguno a medias,
  // sigue a rayas, que los otros días aún pueden ser un olvido.
  const tranquilo = tranquilosDelHueco(hueco, viajeActivo(viajes).tranquilos) === dias;
  const fila = document.createElement("li");
  fila.className = "gastos__hueco";
  fila.classList.toggle("is-tranquilo", tranquilo);
  fila.dataset.desde = desde;
  fila.style.setProperty("--d", Math.min(d, 8));
  fila.tabIndex = 0;
  fila.setAttribute("role", "button");
  fila.setAttribute("aria-pressed", String(tranquilo));
  const zen = document.createElement("span");
  zen.className = "gastos__hueco-zen";
  zen.setAttribute("aria-hidden", "true");
  zen.textContent = "🧘";
  const texto = document.createElement("span");
  const clave = tranquilo ? "tranquilo" : "gastos";
  texto.textContent = dias === 1 ? tr(`${clave}.huecoUno`, { dia: nombreDia(desde) }) : tr(`${clave}.hueco`, { n: dias });
  fila.append(zen, texto);
  const fechas = dias > 1 ? `${tr("gastos.huecoTitulo", { desde: fechaCorta(desde), hasta: fechaCorta(hasta) })}. ` : "";
  fila.title = fechas + tr(tranquilo ? "tranquilo.quitar" : "tranquilo.marcar");
  const cambiar = () => onHuecoTranquilo(hueco, !tranquilo);
  // Sin foco al pulsarlo: el foco hacía scroll, el día de arriba (que se queda
  // pegado) le caía encima y el clic acababa en él.
  fila.addEventListener("mousedown", (event) => event.preventDefault());
  fila.addEventListener("click", cambiar);
  fila.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    cambiar();
  });
  return fila;
}

function onHuecoTranquilo(hueco, poner) {
  const viaje = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viaje.id, { tranquilos: cambiarTranquilos(viaje.tranquilos, diasDelHueco(hueco), poner) });
  guardarViajes();
  pintarGastos();
  const fila = el.gastosLista.querySelector(`.gastos__hueco[data-desde="${hueco.desde}"]`);
  if (fila) {
    fila.style.animationDelay = "0ms";
    restartAnimation(fila, poner ? "is-sellado" : "is-suelto");
    if (document.activeElement === document.body) fila.focus({ preventScroll: true });
  }
}

// Como la cabecera de un día, pero sin barra: no se comparan con los días.
function crearCabezaFijos(fijos) {
  const fila = document.createElement("li");
  fila.className = "gastos__dia gastos__dia--fijos";
  fila.title = tr("fijos.cabezaTitulo");
  const nombre = document.createElement("span");
  nombre.textContent = tr("fijos.cabeza");
  if (fijos.length > 1) {
    const n = document.createElement("span");
    n.className = "gastos__dia-n";
    n.textContent = fijos.length;
    nombre.append(n);
  }
  const suma = document.createElement("span");
  suma.className = "gastos__dia-suma";
  suma.textContent = textoTotales(sumarPorDivisa(fijos));
  fila.append(nombre, suma);
  return fila;
}

// Las semanas abiertas de cada viaje mientras el popup sigue abierto. Si no
// has tocado ninguna, solo la de ahora.
const semanasAbiertas = new Map();
let semanaDesplegada = null;
let desplegadas = 0;

function semanaAbierta(numero, ultima) {
  const abiertas = semanasAbiertas.get(viajes.activo);
  return abiertas ? abiertas.has(numero) : numero === ultima;
}

function abrirSemana(numero, ultima) {
  if (semanaAbierta(numero, ultima)) return;
  if (!semanasAbiertas.has(viajes.activo)) semanasAbiertas.set(viajes.activo, new Set([ultima]));
  semanasAbiertas.get(viajes.activo).add(numero);
}

function crearCabezaSemana(semana, abierta) {
  const fila = document.createElement("li");
  fila.className = "gastos__semana";
  fila.classList.toggle("is-plegada", !abierta);
  fila.dataset.semana = semana.numero;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "gastos__semana-boton";
  boton.setAttribute("aria-expanded", String(abierta));
  const nombre = document.createElement("span");
  nombre.className = "gastos__semana-nombre";
  nombre.textContent = tr("semana.nombre", { n: semana.numero });
  const cuando = document.createElement("span");
  cuando.className = "gastos__semana-cuando";
  cuando.textContent = `${fechaCorta(semana.desde)} – ${fechaCorta(semana.hasta)}`;
  const barras = document.createElement("span");
  barras.className = "gastos__semana-barras";
  barras.setAttribute("aria-hidden", "true");
  barras.append(...semana.barras.map((b, k) => {
    const barra = document.createElement("span");
    barra.style.setProperty("--alto", b);
    barra.style.setProperty("--k", k);
    return barra;
  }));
  const suma = document.createElement("span");
  suma.className = "gastos__semana-suma";
  suma.textContent = textoTotales(semana.totales);
  boton.append(nombre, cuando, barras, suma);
  boton.title = tr(abierta ? "semana.plegar" : "semana.desplegar", { n: semana.n });
  boton.addEventListener("click", () => onPlegarSemana(semana.numero, abierta));
  fila.append(boton);
  return fila;
}

function onPlegarSemana(numero, abierta) {
  // La primera vez que tocas una, apunto cuáles estaban abiertas hasta ahora.
  if (!semanasAbiertas.has(viajes.activo)) {
    const ultima = Number(el.gastosLista.querySelector(".gastos__semana")?.dataset.semana);
    semanasAbiertas.set(viajes.activo, new Set(Number.isFinite(ultima) ? [ultima] : []));
  }
  const abiertas = semanasAbiertas.get(viajes.activo);
  if (abierta) abiertas.delete(numero);
  else abiertas.add(numero);
  semanaDesplegada = abierta ? null : numero;
  desplegadas = 0;
  pintarGastos();
  el.gastosLista.querySelector(`.gastos__semana[data-semana="${numero}"] button`)?.focus({ preventScroll: true });
}

function crearDiaGastos({ dia, gastos: suyos, totales }, peso, d) {
  const fila = document.createElement("li");
  fila.className = "gastos__dia";
  fila.dataset.dia = dia;
  const nombre = document.createElement("span");
  nombre.textContent = nombreDia(dia);
  nombre.prepend(crearAnimoDia(dia));
  // Con uno solo sobra: ya lo ves debajo.
  if (suyos.length > 1) {
    const n = document.createElement("span");
    n.className = "gastos__dia-n";
    n.textContent = suyos.length;
    n.title = tr("gastos.diaN", { n: suyos.length });
    if (suyos.some((g) => g.id === gastoNuevo)) n.classList.add("is-nueva");
    nombre.append(n);
  }
  nombre.append(crearBotonRecibo(dia));
  const ultimo = dia === hoy() ? ultimoDeHoy(suyos) : null;
  if (ultimo) {
    const hace = document.createElement("span");
    hace.className = "gastos__ultimo";
    hace.textContent = ` · ${tr("gastos.ultimo", { hace: haceCuanto(ultimo) })}`;
    hace.title = tr("gastos.ultimoTitulo");
    nombre.append(hace);
  }
  const suma = document.createElement("span");
  suma.className = "gastos__dia-suma";
  suma.textContent = textoTotales(totales);
  const manda = categoriaDelDia(suyos);
  if (manda) {
    const emoji = document.createElement("span");
    emoji.className = "gastos__dia-cat";
    emoji.textContent = emojiCategoria(manda.categoria);
    emoji.title = tr("gastos.diaCategoria", { cat: nombreCategoria(manda.categoria).toLocaleLowerCase(), pct: tr("pct", { n: Math.round(manda.fraccion * 100) }) });
    suma.prepend(emoji);
  }
  const empieza = leerTramos(viajeActivo(viajes).tramos).find((t) => t.desde === dia);
  if (empieza) {
    const marca = document.createElement("span");
    marca.className = "gastos__dia-tramo";
    marca.textContent = `📍 ${empieza.nombre}`;
    marca.title = tr("tramos.empieza", { nombre: empieza.nombre });
    nombre.append(marca);
  }
  // La nota del día, debajo de su nombre. Sin ella, la pista solo sale al pasar.
  const escrita = leerNotasDia(viajeActivo(viajes).notasDia)[dia];
  const nota = document.createElement("button");
  nota.type = "button";
  nota.className = "gastos__dia-nota";
  nota.classList.toggle("is-vacia", !escrita);
  nota.textContent = escrita ?? tr("notaDia.poner");
  nota.title = tr(escrita ? "notaDia.cambiar" : "notaDia.titulo");
  nota.addEventListener("click", () => editarNotaDia(dia, nota));
  if (dia === notaDiaNueva) nota.classList.add("is-escrita");
  fila.append(nombre, suma, nota);

  if (peso > 0) {
    const barra = document.createElement("span");
    barra.className = "gastos__barra";
    barra.setAttribute("aria-hidden", "true");
    barra.style.setProperty("--peso", peso);
    barra.classList.toggle("is-maximo", peso === 1);
    // Partida por categorías, con el color de cada una, como las pastillas de arriba.
    barra.append(...trozosBarraDia(suyos).map(({ categoria, parte }, i) => {
      const trozo = document.createElement("span");
      trozo.className = "gastos__barra-trozo";
      trozo.dataset.categoria = categoria;
      trozo.style.setProperty("--parte", parte);
      trozo.style.setProperty("--t", i);
      return trozo;
    }));
    // Crece al abrir el panel o si el gasto nuevo es de ese día, no cada vez
    // que se pinta la lista: con cada borrado bailarían todas.
    if (cascadaGastos || suyos.some((g) => g.id === gastoNuevo)) {
      barra.classList.add("is-creciendo");
      barra.style.setProperty("--d", cascadaGastos ? Math.min(d, 8) : 0);
    }
    fila.append(barra);
  }
  return fila;
}

function montarEscena(id) {
  const icono = el.gastosLista.querySelector(`.gastos__fila[data-id="${CSS.escape(id)}"] .gastos__icono`);
  if (!icono) return;
  const escena = document.createElement("span");
  escena.className = "gastos__escena";
  escena.setAttribute("aria-hidden", "true");
  escena.append(...Array.from({ length: 3 }, () => document.createElement("i")));
  icono.append(escena);
  icono.classList.add("is-escena");
  setTimeout(() => {
    escena.remove();
    icono.classList.remove("is-escena");
  }, 1600);
}

function crearFilaGasto(gasto, i, peso, rey = false) {
  const fila = document.createElement("li");
  fila.className = "gastos__fila";
  // Ordenados por importe, una barra de fondo con lo que pesa al lado del más caro.
  if (peso !== undefined) {
    fila.classList.add("is-peso");
    fila.style.setProperty("--peso", peso);
  }
  fila.dataset.id = gasto.id;
  fila.classList.toggle("is-fijo", esFijo(gasto));
  fila.classList.toggle("is-devolucion", esDevolucion(gasto));
  if (gasto.mixto) fila.classList.add(gasto.mixto === gasto.id ? "is-mixto-arriba" : "is-mixto-abajo");
  else if (gasto.trozo) fila.classList.add(gasto.trozo === gasto.id ? "is-mixto-arriba" : "is-mixto-abajo", "is-trozo");
  if (gasto.vale) fila.dataset.vale = gasto.vale;
  if (cascadaGastos || gasto.id === gastoNuevo) {
    fila.classList.add("is-nueva");
    fila.style.setProperty("--i", cascadaGastos ? Math.min(i, 12) : 0);
  }
  const concepto = gasto.concepto || tr("gastos.sinConcepto");
  const valor = `${nf.format(gasto.valor)} ${gasto.to}`;

  const icono = document.createElement("span");
  icono.className = "gastos__icono";
  icono.dataset.categoria = gasto.categoria;
  icono.title = nombreCategoria(gasto.categoria);
  icono.innerHTML = iconoCategoria(gasto.categoria);
  if (gasto.id === gastoApuntado) {
    gastoApuntado = null;
    // La lista se pinta dos veces seguidas al apuntar: si la pongo ya, la
    // segunda se la come. Va a la fila que quede.
    setTimeout(() => montarEscena(gasto.id), 80);
  }
  const que = document.createElement("button");
  que.type = "button";
  que.className = "gastos__que";
  que.classList.toggle("is-sin", !gasto.concepto);
  if (busqueda && gasto.concepto) {
    que.replaceChildren(...trozosResaltados(concepto, busqueda).map(({ texto, resaltado }) => {
      if (!resaltado) return texto;
      const marca = document.createElement("mark");
      marca.className = "gastos__marca";
      marca.textContent = texto;
      return marca;
    }));
  } else {
    // Las etiquetas, como pastillas dentro del concepto.
    que.replaceChildren(...trozosEtiquetas(concepto).map(({ texto, etiqueta }) => {
      if (!etiqueta) return texto;
      const marca = document.createElement("span");
      marca.className = "gastos__etiqueta";
      marca.textContent = texto;
      return marca;
    }));
  }
  // Entero en el rótulo, por si en la fila no cabe.
  que.title = gasto.concepto ? `${gasto.concepto} · ${tr("gastos.editar")}` : tr("gastos.editar");
  que.setAttribute("aria-label", tr("gastos.editarDe", { concepto }));
  que.addEventListener("click", () => editarConcepto(gasto, que));
  const de = document.createElement("span");
  de.className = "gastos__de";
  // De mil para arriba, el ",00" solo le quita sitio al concepto.
  const sinCentimos = Math.abs(gasto.cantidad) >= 1000 && Number.isInteger(gasto.cantidad);
  de.textContent = `${(sinCentimos ? nfEntero : nf).format(gasto.cantidad)} ${gasto.from}`;
  // Sin los días como cabecera, el día va en la fila en vez de lo pagado, que
  // con los dos no le quedaba sitio al concepto.
  if (peso !== undefined) {
    de.title = de.textContent;
    de.textContent = nombreDia(isoLocal(new Date(gasto.cuando)));
  }
  const cuanto = document.createElement("span");
  cuanto.className = "gastos__valor";
  cuanto.textContent = valor;
  cuanto.title = tr("gastos.copiar");
  // Lo que puso el banco y no la cuenta con la tasa: un sello pequeño al lado.
  if (gasto.cobrado) {
    cuanto.classList.add("is-cobrado");
    cuanto.title = `${tr("cobrado.fila", { pct: numeros({ maximumFractionDigits: 2 }).format(gasto.comision) })} · ${cuanto.title}`;
  }
  cuanto.addEventListener("dblclick", () => onCopiarGasto(gasto, cuanto));
  // Buscando por importe, la cifra que lo cumple se marca como las palabras.
  const filtroImporte = busqueda ? leerImporteBusqueda(leerDiaBusqueda(busqueda).resto).importe : null;
  if (filtroImporte) (filtroImporte.code && peso === undefined ? de : cuanto).classList.add("is-en-rango");
  const texto = document.createElement("span");
  texto.className = "gastos__texto";
  texto.setAttribute("aria-label", tr("gastos.fila", { concepto, cantidad: nf.format(gasto.cantidad), from: gasto.from, valor })
    + (gasto.mixto ? `. ${tr("mixto.fila")}` : gasto.trozo ? `. ${tr("trozo.fila")}` : "") + (gasto.vale ? `. ${tr(`valio.${gasto.vale}`)}` : ""));
  // El efectivo va como un punto en el icono: en la fila no cabe nada más.
  if (gasto.pago === "efectivo") {
    icono.classList.add("is-efectivo");
    icono.title = `${nombreCategoria(gasto.categoria)} · ${tr("pago.efectivo")}`;
  }
  if (rey) {
    fila.classList.add("is-rey");
    icono.classList.add("is-rey");
    icono.title += ` · ${tr("gastos.rey")}`;
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${tr("gastos.rey")}`);
    if (cascadaGastos || !reyesAntes.has(gasto.id)) icono.classList.add("is-coronado");
  }
  const { personas, gente } = viajeActivo(viajes);
  const quien = leerPagador(gasto.pagador);
  const entreVarios = frasePusieron(gasto, personas, gente);
  if (esDelBote(gasto) && personas > 1) {
    const cara = document.createElement("span");
    cara.className = "gastos__quien is-bote";
    cara.textContent = tr("bote.inicial");
    cara.title = tr("bote.pagado");
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${cara.title}`);
    icono.classList.add("is-de-otro");
    icono.append(cara);
  } else if (!entreVarios && quien && quien < personas) {
    const cara = document.createElement("span");
    cara.className = "gastos__quien";
    cara.dataset.n = quien % 6;
    cara.textContent = inicialPersona(gente, quien);
    cara.title = tr("gente.pago", { nombre: nombrePersona(gente, quien) });
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${cara.title}`);
    // En la esquina del icono, como el punto del efectivo: en la fila el concepto se quedaba en "T…".
    icono.classList.add("is-de-otro");
    icono.append(cara);
  }
  texto.append(icono, que);
  if (conTique.has(gasto.id)) {
    const tique = document.createElement("button");
    tique.type = "button";
    tique.className = "gastos__tique";
    tique.textContent = "🧾";
    tique.title = tr("tique.ver");
    tique.setAttribute("aria-label", tr("tique.ver"));
    tique.addEventListener("click", () => abrirTique(gasto));
    texto.append(tique);
  }
  texto.append(de, cuanto);
  if (entreVarios) {
    const linea = document.createElement("span");
    linea.className = "gastos__nota gastos__pusieron";
    linea.textContent = entreVarios;
    texto.classList.add("con-nota");
    texto.append(linea);
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${entreVarios}`);
  }
  const entre = entreDe(gasto, personas);
  const partes = partesDe(gasto, personas);
  if (entre || partes) {
    const linea = document.createElement("span");
    linea.className = "gastos__nota gastos__entre";
    linea.textContent = fraseEntre(entre ?? [...Array(personas).keys()], gente, partes, !entre);
    texto.classList.add("con-nota");
    texto.append(linea);
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${linea.textContent}`);
  }
  if (gasto.nota) {
    const nota = document.createElement("span");
    nota.className = "gastos__nota";
    nota.title = gasto.nota;
    nota.replaceChildren(...(busqueda ? trozosResaltados(gasto.nota, busqueda) : [{ texto: gasto.nota }]).map(({ texto: trozo, resaltado }) => {
      if (!resaltado) return trozo;
      const marca = document.createElement("mark");
      marca.className = "gastos__marca";
      marca.textContent = trozo;
      return marca;
    }));
    texto.classList.add("con-nota");
    texto.append(nota);
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${tr("notas.aria", { nota: gasto.nota })}`);
  }

  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "gastos__quitar";
  quitar.textContent = "✕";
  quitar.setAttribute("aria-label", tr("gastos.quitar", { concepto, valor }));
  quitar.addEventListener("click", () => onQuitarGasto(gasto.id, fila));

  const repetir = document.createElement("button");
  repetir.type = "button";
  repetir.className = "gastos__repetir";
  repetir.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 5.5a3.5 3.5 0 0 1 6-2.4L9.5 4M9.5 1.8V4H7.3M9.5 6.5a3.5 3.5 0 0 1-6 2.4L2.5 8M2.5 10.2V8h2.2"/></svg>';
  repetir.title = tr("gastos.repetir");
  repetir.setAttribute("aria-label", tr("gastos.repetirDe", { concepto, cantidad: `${nf.format(gasto.cantidad)} ${gasto.from}` }));
  repetir.addEventListener("click", () => onRepetirGasto(gasto));
  // Volver a apuntar hoy una devolución no tiene sentido: te devuelven una vez.
  if (esDevolucion(gasto)) {
    repetir.disabled = true;
    repetir.classList.add("is-nada");
    texto.setAttribute("aria-label", `${texto.getAttribute("aria-label")}. ${tr("devolver.aria")}`);
  }

  fila.append(texto, repetir, quitar);
  fila.addEventListener("animationend", (event) => {
    if (event.target === fila) fila.classList.remove("is-nueva");
  });
  return fila;
}

// El total que se ve, para contar desde ahí la próxima vez, y la cuenta en marcha.
let sumaContada = null;
let contador = null;

function pararContador() {
  if (!contador) return;
  cancelAnimationFrame(contador.raf);
  el.gastosSuma.classList.remove("is-contando");
  el.gastosSuma.removeAttribute("aria-busy");
  contador = null;
}

// La cifra corre de lo que había a lo nuevo. Mientras cuenta, aria-busy, que si
// no el lector de pantalla leería cada número por el camino.
function contarSuma(desde, { to, total }, final) {
  pararContador();
  const nodo = el.gastosSuma;
  const empieza = performance.now();
  const yo = { final, va: desde };
  contador = yo;
  nodo.setAttribute("aria-busy", "true");
  nodo.classList.add("is-contando");
  const paso = (ahora) => {
    if (contador !== yo) return;
    // Si lo copias a medias, el "Copiado" manda y luego vuelve el total bueno.
    if (nodo.classList.contains("is-copiado") || nodo.classList.contains("is-fallo")) {
      nodo.dataset.antes = final;
      return pararContador();
    }
    const t = (ahora - empieza) / 650;
    if (t >= 1) {
      nodo.textContent = final;
      return pararContador();
    }
    yo.va = cifraEnMarcha(desde, total, t);
    nodo.textContent = `${nf.format(yo.va)} ${to}`;
    yo.raf = requestAnimationFrame(paso);
  };
  yo.raf = requestAnimationFrame(paso);
}

// La cifra dice "Copiado" un momento en su sitio y vuelve.
async function copiarEnSuSitio(cifra, texto) {
  // El doble clic ya ha seleccionado media cifra; queda feo con el "Copiado".
  getSelection()?.removeAllRanges();
  const bien = await copiar(texto);
  if (!cifra.classList.contains("is-copiado") && !cifra.classList.contains("is-fallo")) cifra.dataset.antes = cifra.textContent;
  cifra.textContent = tr(bien ? "copiado" : "copiar.fallo");
  cifra.classList.remove("is-copiado", "is-fallo");
  restartAnimation(cifra, bien ? "is-copiado" : "is-fallo");
  clearTimeout(cifra.vuelta);
  cifra.vuelta = setTimeout(() => {
    cifra.textContent = cifra.dataset.antes;
    cifra.classList.remove("is-copiado", "is-fallo");
  }, 1300);
}

const onCopiarGasto = (gasto, cuanto) => copiarEnSuSitio(cuanto, gastoParaCopiar(gasto));

function onCopiarTotal() {
  const texto = totalParaCopiar(viajeActivo(viajes));
  if (texto) copiarEnSuSitio(el.gastosSuma, texto);
}

// Con la J y la Q los gastos pueden estar cerrados, así que lo dice la tecla de abajo y no la cifra.
async function copiarTotalDesdeAtajo() {
  if (!(await copiar(totalParaCopiar(viajeActivo(viajes))))) avisar(tr("copiar.fallo"));
}

async function copiarHoyDesdeAtajo() {
  if (!(await copiar(hoyParaCopiar(viajeActivo(viajes))))) avisar(tr("copiar.fallo"));
}

async function copiarGastoDesdeAtajo() {
  if (!(await copiar(gastoParaCopiar(ultimoGasto(gastos))))) avisar(tr("copiar.fallo"));
}

async function copiarMasCaroDesdeAtajo() {
  if (!(await copiar(gastoParaCopiar(gastoMasCaro(gastos))))) avisar(tr("copiar.fallo"));
}

// Estas tres líneas van sin la divisa, como la media: con los botones de al
// lado no cabían y salía "en comisione". Con su divisa, en el title.
function pintarComisiones() {
  const pagadas = comisionesPagadas(gastos);
  const texto = pagadas ? tr("gastos.comisiones", { importe: nf.format(pagadas.total) }) : "";
  const habia = el.gastosComisiones.textContent;
  el.gastosComisiones.hidden = !pagadas;
  el.gastosComisiones.textContent = texto;
  el.gastosComisiones.title = pagadas
    ? `${tr("gastos.comisiones", { importe: `${nf.format(pagadas.total)} ${pagadas.to}` })}. ${tr("gastos.comisionesTitulo")}`
    : "";
  if (habia && texto && habia !== texto) restartAnimation(el.gastosComisiones, "is-tic");
  el.gastosComisiones.setAttribute("aria-label", `${el.gastosComisiones.title}. ${tr("porTarjeta.abrir")}`);
  // Sin comisiones puede quedar el saldo de la multidivisa: se cierra solo si no hay nada.
  if (!el.tarjetasViaje.hidden) pintarTarjetasViaje();
  pintarAhorro();
  pintarCambioViaje();
}

// Con la de hoy en el título: si hoy sale más barato, ya sabes que la divisa
// se ha movido a tu favor durante el viaje. Menos de un 1 % es lo mismo.
function pintarCambioViaje() {
  const c = cambioDelViaje(gastos);
  const nodo = el.gastosCambio;
  const habia = nodo.textContent;
  nodo.hidden = !c;
  if (!c) {
    nodo.textContent = "";
    nodo.title = "";
    return;
  }
  const { cifra, otra } = cifraCambio(c.tasa, c.from, c.to);
  const texto = tr("gastos.cambio", { cifra: `${cifra} ${otra}` });
  nodo.textContent = texto;
  nodo.title = tr("gastos.cambioTitulo", { n: c.n, tasa: textoCambio(c.tasa, c.from, c.to) });
  const tasa = tasaDeHoy(c.from, c.to);
  if (tasa) {
    const hoyCuesta = conComision(tasa, comision);
    const diferencia = hoyCuesta / c.tasa - 1;
    const datos = { tasa: textoCambio(hoyCuesta, c.from, c.to), pct: porCientoEntero(Math.abs(diferencia)) };
    nodo.title += `\n${tr(Math.abs(diferencia) < 0.01 ? "gastos.cambioIgual" : diferencia < 0 ? "gastos.cambioBarato" : "gastos.cambioCaro", datos)}`;
  }
  if (habia && habia !== texto) restartAnimation(nodo, "is-tic");
}

function pintarAhorro() {
  const ahorro = ahorroEnEfectivo(gastos, comision);
  // En negativo es que el cajero se ha llevado más de lo que habría cobrado la tarjeta.
  const pierdes = ahorro?.total < 0;
  const clave = pierdes ? "gastos.ahorroNo" : "gastos.ahorro";
  const importe = ahorro ? Math.abs(ahorro.total) : 0;
  const texto = ahorro ? tr(clave, { importe: nf.format(importe) }) : "";
  const habia = el.gastosAhorro.textContent;
  el.gastosAhorro.hidden = !ahorro;
  el.gastosAhorro.textContent = texto;
  el.gastosAhorro.classList.toggle("is-pierdes", pierdes);
  el.gastosAhorro.title = ahorro
    ? `${tr(clave, { importe: `${nf.format(importe)} ${ahorro.to}` })}. ${tr(pierdes ? "gastos.ahorroNoTitulo" : "gastos.ahorroTitulo", { pct: tr("pct", { n: nfComision.format(comision) }) })}`
    : "";
  if (habia && texto && habia !== texto) restartAnimation(el.gastosAhorro, "is-tic");
  pintarTaxFree();
  pintarPropinas();
  pintarTrabajo();
  pintarVacaciones();
  pintarHuella();
  pintarNube();
}

// Si sube, la mano da un saltito, como cuando te cae una moneda.
function pintarPropinas() {
  const nodo = el.gastosPropinas;
  const texto = nodo.querySelector(".gastos__propinas-texto");
  const p = propinasDelViaje(gastos);
  const habia = Number(nodo.dataset.total) || 0;
  nodo.hidden = !p;
  if (!p) {
    nodo.dataset.total = "";
    return;
  }
  // Sin la divisa, como el tax free: en la columna no cabe. Va en el title.
  texto.textContent = tr("propinas.linea", { importe: nf.format(p.total) });
  nodo.title = tr(p.n === 1 ? "propinas.tituloUna" : "propinas.titulo", { n: p.n, importe: `${nf.format(p.total)} ${p.to}`, pct: tr("pct", { n: nfComision.format(Math.round(p.peso * 1000) / 10) }) });
  nodo.dataset.total = String(p.total);
  if (habia && p.total > habia) restartAnimation(nodo, "is-tic");
}

// Con el sueldo puesto, lo que te ha costado el viaje en trabajo. Si sube, la
// arena vuelve a caer.
function pintarTrabajo() {
  const nodo = el.gastosTrabajo;
  const t = trabajoDelViaje(gastos, sueldo);
  const habia = Number(nodo.dataset.min) || 0;
  nodo.hidden = !t;
  nodo.dataset.min = t ? String(t.min) : "";
  if (!t) return;
  nodo.querySelector(".gastos__trabajo-texto").textContent = textoHoras(t.min);
  nodo.title = `${tr("trabajo.titulo", { total: `${nf.format(t.total)} ${t.to}` })}. ${tr("horas.cuenta", { precio: `${nf.format(sueldo.precio)} ${sueldo.divisa}` })}`;
  if (habia && t.min > habia) restartAnimation(nodo, "is-tic");
}

// Con la vuelta puesta, los días que tienes que pedir libres. Al cambiar las
// fechas el sol vuelve a salir.
function pintarVacaciones() {
  const nodo = el.gastosVacaciones;
  const v = vacacionesDelViaje(viajeActivo(viajes).presupuesto, gastos, { casa: miDivisa(), idiomas: navigator.languages });
  const habia = nodo.dataset.clave ?? "";
  nodo.hidden = !v;
  nodo.dataset.clave = v ? `${v.dias}:${v.laborables}` : "";
  if (!v) return;
  nodo.querySelector(".gastos__vacaciones-texto").textContent = v.laborables === 0 ? tr("vacaciones.ninguno")
    : tr(v.laborables === 1 ? "vacaciones.lineaUno" : "vacaciones.linea", { n: v.laborables });
  const cuales = v.festivos.map((f) => `${fechas({ day: "numeric", month: "short" }).format(new Date(`${f.fecha}T12:00`))} ${tr(`festivos.${f.clave}`)}`).join(", ");
  const festivos = v.festivos.length ? tr("vacaciones.festivos", { lista: tr(v.festivos.length === 1 ? "vacaciones.festivoUno" : "vacaciones.festivoVarios", { n: v.festivos.length, fechas: cuales }) }) : "";
  nodo.title = tr("vacaciones.titulo", { dias: v.dias, finde: v.finde, festivos, n: v.laborables }) + (v.conFestivos ? "" : tr("vacaciones.sinFestivos"));
  nodo.classList.toggle("is-libre", v.laborables === 0);
  if (habia && habia !== nodo.dataset.clave) restartAnimation(nodo, "is-tic");
}

// Sin from: si el viaje aún no dice adónde va, no me lo invento por la divisa
// que tengas arriba, que cambia cada vez que conviertes otra cosa.
function huellaDelViaje() {
  const casa = miDivisa();
  const alli = destinoDelViaje({ ...viajeActivo(viajes), gastos }, { aqui: casa, from: null });
  return huellaVuelo(casa, alli, Intl.DateTimeFormat().resolvedOptions().timeZone);
}

function pintarHuella() {
  const nodo = el.gastosVuelo;
  const h = huellaDelViaje();
  nodo.hidden = !h;
  if (!h) return;
  nodo.querySelector(".gastos__vuelo-texto").textContent = textoHuella(h);
  nodo.title = tituloHuella(h);
}

// Si el viaje cae en lluvias o tifones allí, una nube que llueve (y con rayo si
// es tormenta). El destino, como el de la huella: sin inventármelo.
function pintarNube() {
  const nodo = el.gastosNube;
  const casa = miDivisa();
  const alli = destinoDelViaje({ ...viajeActivo(viajes), gastos }, { aqui: casa, from: null });
  const nube = alli ? nubeDelViaje(alli, presupuesto, hoy()) : null;
  const habia = nodo.dataset.clave ?? "";
  nodo.hidden = !nube;
  nodo.dataset.clave = nube?.clave ?? "";
  if (!nube) return;
  nodo.classList.toggle("is-tormenta", nube.tormenta);
  nodo.querySelector(".gastos__nube-texto").textContent = tr(`temporada.cae.${nube.clave}`);
  nodo.title = textoTemporada(alli, presupuesto);
  // Al aparecer o cambiar, entra con un pequeño rebote.
  if (habia !== nube.clave) restartAnimation(nodo, "is-llega");
}

// Vuelve a pasar el avión de la ruta y, mientras cruza, el CO₂ va subiendo.
function onVueloViaje() {
  const h = huellaDelViaje();
  if (!h || sinMovimiento.matches) return;
  restartAnimation(el.gastosVuelo, "is-despega");
  volarRuta(miDivisa(), destinoDelViaje({ ...viajeActivo(viajes), gastos }, { aqui: miDivisa(), from: null }));
  const texto = el.gastosVuelo.querySelector(".gastos__vuelo-texto");
  const empieza = performance.now() + 280;
  const paso = (ahora) => {
    const t = Math.min(Math.max((ahora - empieza) / 1100, 0), 1);
    // Frena al final, como el avión al llegar.
    const k = 1 - (1 - t) ** 3;
    texto.textContent = textoHuella({ km: Math.round((h.km * k) / 10) * 10, co2: h.co2 * k });
    if (t < 1) requestAnimationFrame(paso);
    else texto.textContent = textoHuella(h);
  };
  requestAnimationFrame(paso);
}

// Solo el país que más da; si el viaje pasa por varios, los otros van en el title.
function pintarTaxFree() {
  const lista = taxFree(gastos);
  const nodo = el.gastosTaxFree;
  const habia = nodo.textContent;
  nodo.hidden = lista.length === 0;
  if (!lista.length) {
    nodo.textContent = "";
    nodo.title = "";
    return;
  }
  const minimo = (d) => `${nfComision.format(d.minimo)} ${d.divisa}`;
  const [primero] = lista;
  const texto = primero.tuya
    ? tr("taxfree.linea", { importe: nf.format(primero.tuya.valor) })
    : tr("taxfree.lineaNada", { minimo: minimo(primero) });
  nodo.textContent = texto;
  nodo.classList.toggle("is-nada", !primero.tuya);
  nodo.title = [
    ...lista.map((d) => {
      if (!d.pasan) return tr("taxfree.nada", { minimo: minimo(d) });
      const partes = [
        tr(d.pasan === 1 ? "taxfree.pasaUna" : "taxfree.pasan", { n: d.pasan, minimo: minimo(d) }),
        tr("taxfree.hasta", {
          valor: `${nf.format(d.devolucion)} ${d.divisa}${d.tuya ? ` (${nf.format(d.tuya.valor)} ${d.tuya.to})` : ""}`,
          iva: tr("pct", { n: nfComision.format(d.iva) }),
        }),
      ];
      if (d.cerca) partes.push(tr(d.cerca === 1 ? "taxfree.cercaUna" : "taxfree.cerca", { n: d.cerca }));
      return partes.join(" ");
    }),
    tr("taxfree.como"),
    ...(primero.tuya ? [tr("porCobrar.pedirTaxFree")] : []),
  ].join("\n");
  if (habia && habia !== texto) restartAnimation(nodo, "is-tic");
}

// Los yenes sin decimales, que "18.000,00 JPY" no lo dice nadie.
const cifraEfectivo = (n, divisa) => `${Number.isInteger(n) ? nfEntero.format(n) : nf.format(n)} ${divisa}`;

// Con los precios de todos los viajes, que en el último día de uno corto aún no
// has repetido casi nada.
function pintarGastarlo(sobra) {
  const lista = sobra ? preciosDeAlli(todosLosViajes(viajes).map((v) => (v.id === viajes.activo ? { ...v, gastos } : v)), sobra.divisa) : [];
  const r = sobra ? enQueGastarlo(sobra.queda, lista) : null;
  const texto = r ? textoGastarlo(r) : "";
  el.gastosGastarlo.hidden = !r;
  if (el.gastosGastarlo.textContent === texto) return;
  el.gastosGastarlo.textContent = texto;
  el.gastosGastarlo.title = r ? tr("cajero.gastarloTitulo", { resto: cifraEfectivo(r.resto, sobra.divisa) }) : "";
  if (r) restartAnimation(el.gastosGastarlo, "is-entra");
}

// Con algo sacado, lo que te queda; si no, lo pagado en efectivo como antes.
// Y si vas a pagar en efectivo y no hay nada, la invitación a apuntarlo.
function pintarEfectivo() {
  const [cuenta] = efectivoQueda(cajero, [...gastos, ...deEmpresa()]);
  const pagado = pagadoEnEfectivo(gastos);
  const habia = el.gastosEfectivo.textContent;
  let texto = "";
  let dura = null;
  const sobra = cuenta && presupuesto
    ? loQueSobra(presupuesto, gastos, cajero, tasaDeHoy(cuenta.divisa, presupuesto.to), hoy(), deEmpresa())
    : null;
  if (!sobra) pintarGastarlo(null);
  if (sobra) {
    const dice = tr(sobra.cuando === "ultimo" ? "cajero.sobraUltimo" : "cajero.sobra", { importe: cifraEfectivo(sobra.queda, sobra.divisa) });
    // Sin la divisa, como lo de cada uno: al lado del número de gastos no cabe.
    texto = sobra.valor === null ? dice : tr("cajero.sobraValor", { texto: dice, valor: nf.format(sobra.valor) });
    el.gastosEfectivo.dataset.tono = "sobra";
    el.gastosEfectivo.title = (sobra.valor === null ? "" : tr("cajero.sobraCambio", { valor: `${nf.format(sobra.valor)} ${sobra.to}` }))
      + tr(sobra.cuando === "ultimo" ? "cajero.sobraUltimoTitulo" : "cajero.sobraTitulo");
    pintarGastarlo(sobra);
  } else if (cuenta) {
    texto = cuenta.queda < 0
      ? tr("cajero.faltan", { importe: cifraEfectivo(-cuenta.queda, cuenta.divisa) })
      : tr("cajero.quedan", { importe: cifraEfectivo(cuenta.queda, cuenta.divisa) });
    el.gastosEfectivo.dataset.tono = tonoEfectivo(cuenta);
    el.gastosEfectivo.title = tr("cajero.titulo.quedan", {
      sacado: cifraEfectivo(cuenta.sacado, cuenta.divisa), gastado: cifraEfectivo(cuenta.gastado, cuenta.divisa),
    });
    dura = hastaCuandoEfectivo(cajero, [...gastos, ...deEmpresa()], cuenta.divisa, hoy(), presupuesto?.hasta);
    if (dura) {
      const ritmo = tr(dura.llega ? "cajero.ritmoLlega" : "cajero.ritmo", { alDia: cifraEfectivo(dura.alDia, dura.divisa) });
      el.gastosEfectivo.title = `${ritmo}${dura.llega ? "" : `: ${textoHastaCuando(dura)}`}. ${el.gastosEfectivo.title}`;
    }
  } else if (!pagado && efectivoParaTraer(viajes, el.from.value, el.to.value)) {
    const traer = efectivoParaTraer(viajes, el.from.value, el.to.value);
    texto = tr("cajero.traes", { importe: cifraEfectivo(traer.queda, traer.divisa), viaje: traer.desde.nombre });
    el.gastosEfectivo.dataset.tono = "bien";
    el.gastosEfectivo.title = tr("cajero.traesTitulo", { viaje: traer.desde.nombre });
  } else if (!pagado && puedeCambiarAntes()) {
    // Antes de salir aún no hay efectivo que contar, pero sí que cambiar.
    texto = tr("antes.boton");
    delete el.gastosEfectivo.dataset.tono;
    el.gastosEfectivo.title = tr("antes.ponerTitulo");
  } else {
    texto = pagado ? tr("gastos.efectivo", { importe: nf.format(pagado.total) })
      : pagoNuevo === "efectivo" ? tr("cajero.anadir") : "";
    delete el.gastosEfectivo.dataset.tono;
    el.gastosEfectivo.title = pagado
      ? `${tr("gastos.efectivo", { importe: `${nf.format(pagado.total)} ${pagado.to}` })}. ${tr("cajero.anadirTitulo")}`
      : tr("cajero.anadirTitulo");
  }
  el.gastosEfectivo.hidden = !texto;
  el.gastosEfectivo.textContent = texto;
  // Hasta cuándo te dura, con un reloj de arena que se vacía según se acerca.
  if (dura) {
    const reloj = document.createElement("span");
    reloj.className = "gastos__dura";
    reloj.dataset.prisa = dura.llega ? "no" : dura.dias <= 1 ? "ya" : dura.dias <= 3 ? "pronto" : "no";
    reloj.style.setProperty("--arena", dura.llega ? 1 : Math.min(dura.dias / 7, 1).toFixed(2));
    reloj.textContent = textoHastaCuando(dura, hoy(), true);
    el.gastosEfectivo.append(reloj);
  }
  el.gastosEfectivo.classList.toggle("con-dura", Boolean(dura));
  el.gastosEfectivo.classList.toggle("is-vacio", !cuenta && !pagado && el.gastosEfectivo.dataset.tono !== "bien");
  if (habia && texto && habia !== el.gastosEfectivo.textContent) restartAnimation(el.gastosEfectivo, "is-tic");
  if (!el.cajero.hidden) pintarCajero();
}

// Contar la cartera. No lo guardo: es lo que llevas ahora, y mañana será otra cosa.
let carteraContada = null;

function abrirCartera(divisa) {
  if (carteraContada?.divisa === divisa) return cerrarCartera();
  carteraContada = { divisa, conteo: {}, antes: null };
  el.carteraSuelto.value = "";
  el.cartera.hidden = false;
  restartAnimation(el.cartera, "is-abre");
  pintarCajero();
  el.carteraBilletes.querySelector("button")?.focus();
}

function cerrarCartera() {
  if (!carteraContada) return false;
  carteraContada = null;
  el.cartera.hidden = true;
  pintarCajero();
  return true;
}

// La divisa de los gastos del viaje, que es a la que va lo que falta.
function divisaDelViajeAbierto() {
  return presupuesto?.to ?? gastos.find((g) => g.to)?.to ?? el.to.value;
}

function tasaCartera(divisa) {
  const to = divisaDelViajeAbierto();
  if (divisa === to) return 1;
  return cambioDelCajero(cajero, divisa, to)?.tasa ?? tasaDeHoy(divisa, to);
}

function pintarCartera() {
  const c = carteraContada;
  const cuenta = c && efectivoQueda(cajero, [...gastos, ...deEmpresa()]).find((x) => x.divisa === c.divisa);
  if (!cuenta) {
    carteraContada = null;
    el.cartera.hidden = true;
    return;
  }
  el.cartera.hidden = false;
  el.carteraDivisa.textContent = c.divisa;
  const billetes = BILLETES[c.divisa] ?? [];
  if (el.carteraBilletes.dataset.divisa !== c.divisa) {
    el.carteraBilletes.dataset.divisa = c.divisa;
    el.carteraBilletes.replaceChildren(...billetes.map((b, i) => crearBilleteCartera(b, i)));
  }
  for (const boton of el.carteraBilletes.querySelectorAll(".cartera__billete")) {
    const b = Number(boton.dataset.billete);
    const n = c.conteo[b] ?? 0;
    const etiqueta = nfEntero.format(b);
    boton.querySelector(".cartera__n").textContent = n ? `×${n}` : "";
    boton.classList.toggle("con-n", n > 0);
    boton.setAttribute("aria-label", tr("cartera.billete", { billete: etiqueta, n }));
    boton.title = boton.getAttribute("aria-label");
    boton.nextElementSibling.hidden = n === 0;
  }

  const contado = contarCartera(c.conteo, leerImporte(el.carteraSuelto.value) ?? 0);
  const r = cuadrarCartera(contado, cuenta.queda, c.divisa);
  const llevas = tr("cartera.llevas", { contado: cifraEfectivo(contado, c.divisa) });
  if (el.carteraLlevas.textContent !== llevas) {
    el.carteraLlevas.textContent = llevas;
    restartAnimation(el.carteraLlevas, "is-tic");
  }
  // Sin nada contado aún, no digo que falta todo.
  const hay = contado > 0;
  const tipo = hay ? r.tipo : "";
  const dif = cifraEfectivo(r.diferencia, c.divisa);
  el.carteraEstado.textContent = hay ? tr(`cartera.${r.tipo}`, { dif }) : "";
  if (el.cartera.dataset.tipo !== tipo) {
    el.cartera.dataset.tipo = tipo;
    if (tipo) restartAnimation(el.carteraEstado, tipo === "cuadra" ? "is-cuadra" : "is-nuevo");
  }
  const tasa = tasaCartera(c.divisa);
  el.carteraApuntar.hidden = tipo !== "falta" || !tasa;
  el.carteraApuntar.textContent = tr("cartera.apuntar");
  el.carteraApuntar.title = tr("cartera.apuntarTitulo", { dif });
}

function crearBilleteCartera(billete, i) {
  const caja = document.createElement("span");
  caja.className = "cartera__caja";
  caja.style.setProperty("--i", i);
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "cartera__billete";
  boton.dataset.billete = billete;
  const valor = document.createElement("span");
  valor.className = "cartera__valor";
  valor.textContent = nfEntero.format(billete);
  const n = document.createElement("span");
  n.className = "cartera__n";
  boton.append(valor, n);
  boton.addEventListener("click", () => cambiarBillete(billete, 1, boton));
  // Con el botón derecho también se quita, para quien cuenta deprisa.
  boton.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    cambiarBillete(billete, -1, boton);
  });
  const menos = document.createElement("button");
  menos.type = "button";
  menos.className = "cartera__menos";
  menos.textContent = "−";
  menos.setAttribute("aria-label", tr("cartera.quitar", { billete: nfEntero.format(billete) }));
  menos.hidden = true;
  menos.addEventListener("click", () => cambiarBillete(billete, -1, boton));
  caja.append(boton, menos);
  return caja;
}

function cambiarBillete(billete, paso, boton) {
  if (!carteraContada) return;
  const n = Math.max((carteraContada.conteo[billete] ?? 0) + paso, 0);
  if (n === (carteraContada.conteo[billete] ?? 0)) return;
  carteraContada.conteo[billete] = n;
  restartAnimation(boton, paso > 0 ? "is-suma" : "is-resta");
  pintarCartera();
}

function onApuntarCartera() {
  const c = carteraContada;
  const cuenta = c && efectivoQueda(cajero, [...gastos, ...deEmpresa()]).find((x) => x.divisa === c.divisa);
  if (!cuenta) return;
  const r = cuadrarCartera(contarCartera(c.conteo, leerImporte(el.carteraSuelto.value) ?? 0), cuenta.queda, c.divisa);
  if (r.tipo !== "falta") return;
  const gasto = alCambioDelCajero(gastoSinApuntar({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    divisa: c.divisa,
    to: divisaDelViajeAbierto(),
    cantidad: r.diferencia,
    tasa: tasaCartera(c.divisa),
  }), cajero);
  if (!gasto) return;
  gastos = apuntarGasto(gastos, gasto);
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  sonar("moneda");
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  avisar(tr("cartera.apuntado", { dif: cifraEfectivo(r.diferencia, c.divisa) }), true);
  el.carteraCerrar.focus();
}

// Lo que daría el BCE por lo que has escrito, para que veas de un vistazo si el
// banco te ha cobrado de más.
function pintarPistaCoste() {
  const cantidad = leerImporte(el.cajeroCantidad.value);
  const tasa = tasaDeHoy(el.from.value, el.to.value);
  el.cajeroCoste.placeholder = Number.isFinite(cantidad) && cantidad > 0 && tasa
    ? `≈ ${nf.format(cantidad * tasa)}`
    : tr("cajero.coste");
}

// Con 10.000 € o más en la cartera, el sello de la aduana. Las tasas a euros
// las pido una vez; el sello solo cae la primera vez que aparece.
let tasasDeclarar = null;
let pidiendoDeclarar = false;

function pintarDeclarar() {
  const cuentas = efectivoQueda(cajero, [...gastos, ...deEmpresa()]);
  if (!cuentas.some((c) => c.queda > 0)) {
    el.cajeroDeclarar.hidden = true;
    return;
  }
  if (!tasasDeclarar && !pidiendoDeclarar) {
    pidiendoDeclarar = true;
    tasasHacia("EUR").then((tasas) => {
      tasasDeclarar = tasas && { ...tasas, EUR: 1 };
      if (tasasDeclarar) pintarDeclarar();
    }).finally(() => { pidiendoDeclarar = false; });
  }
  const r = efectivoADeclarar(cuentas, tasasDeclarar);
  const estaba = !el.cajeroDeclarar.hidden;
  el.cajeroDeclarar.hidden = !r;
  if (!r) return;
  const euros = numeros({ maximumFractionDigits: 0 }).format(r.euros);
  el.cajeroDeclarar.textContent = tr("cajero.declarar", { euros, limite: numeros({ maximumFractionDigits: 0 }).format(r.limite) });
  el.cajeroDeclarar.title = tr("cajero.declararTitulo");
  if (!estaba) restartAnimation(el.cajeroDeclarar, "is-sella");
}

function pintarCajero() {
  const divisa = el.from.value;
  el.cajeroDivisa.textContent = divisa;
  el.cajeroEn.textContent = el.to.value;
  el.cajeroCoste.title = tr("cajero.costeTitulo", { divisa: el.to.value });
  pintarPistaCoste();
  el.cajeroCuentas.replaceChildren(...efectivoQueda(cajero, [...gastos, ...deEmpresa()]).map((cuenta) => {
    const fila = document.createElement("li");
    fila.className = "cajero__cuenta";
    fila.dataset.tono = tonoEfectivo(cuenta);
    const cifra = document.createElement("span");
    cifra.className = "cajero__queda";
    cifra.textContent = cuenta.queda < 0 ? `−${cifraEfectivo(-cuenta.queda, cuenta.divisa)}` : cifraEfectivo(cuenta.queda, cuenta.divisa);
    const de = document.createElement("span");
    de.className = "cajero__de";
    de.textContent = cuenta.queda < 0
      ? tr("cajero.falta")
      : tr("cajero.de", { sacado: cifraEfectivo(cuenta.sacado, cuenta.divisa) });
    const barra = document.createElement("span");
    barra.className = "cajero__barra";
    barra.setAttribute("aria-hidden", "true");
    barra.style.setProperty("--queda", cuenta.fraccion);
    fila.append(cifra, de);
    if (BILLETES[cuenta.divisa]) {
      const contar = document.createElement("button");
      contar.type = "button";
      contar.className = "cajero__contar";
      contar.textContent = tr("cartera.abrir");
      contar.title = tr("cartera.abrirTitulo");
      contar.setAttribute("aria-expanded", String(carteraContada?.divisa === cuenta.divisa));
      contar.addEventListener("click", () => abrirCartera(cuenta.divisa));
      fila.append(contar);
    }
    fila.append(barra);
    if (retiradaNueva && cajero.some((r) => r.id === retiradaNueva && r.divisa === cuenta.divisa)) fila.classList.add("is-sube");
    return fila;
  }));
  pintarCartera();
  pintarDeclarar();
  el.cajeroLista.replaceChildren(...cajero.map((r, i) => {
    const fila = document.createElement("li");
    fila.className = "cajero__retirada";
    if (r.id === retiradaNueva) fila.classList.add("is-nueva");
    fila.style.setProperty("--i", i);
    const texto = document.createElement("span");
    texto.textContent = `${nombreDia(isoLocal(new Date(r.cuando)))} · ${cifraEfectivo(r.cantidad, r.divisa)}`;
    const otro = nombreDeOtroViaje(r.de ?? r.a);
    if (otro) texto.textContent += ` · ${tr(r.de ? "cajero.traido" : "cajero.llevado", { viaje: otro })}`;
    // Con una sola tarjeta no hace falta decir cuál.
    if (r.tarjeta && tarjetas.length > 1) texto.textContent += ` · ${r.tarjeta}`;
    if (r.coste) {
      const coste = `${nf.format(r.coste)} ${r.en}`;
      const sobre = sobreElBce(r);
      const cobro = document.createElement("span");
      cobro.className = "cajero__cobro";
      // Medio punto arriba o abajo es lo que se mueve la tasa en un día: lo doy por igual.
      if (sobre !== null && Math.abs(sobre) >= 0.005) {
        cobro.dataset.tono = sobre > 0 ? "caro" : "barato";
        cobro.textContent = ` · ${nf.format(r.coste)} (${sobre > 0 ? "+" : "−"}${tr("pct", { n: nfCajero.format(Math.abs(sobre) * 100) })})`;
      } else {
        cobro.textContent = ` · ${nf.format(r.coste)}`;
      }
      const pct = sobre === null ? "" : tr("pct", { n: nfCajero.format(Math.abs(sobre) * 100) });
      fila.title = sobre === null ? tr("cajero.sinBce", { coste })
        : Math.abs(sobre) < 0.005 ? tr("cajero.igualBce", { coste })
          : tr(sobre > 0 ? "cajero.sobreBce" : "cajero.bajoBce", { coste, pct });
      texto.append(cobro);
    }
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", otro
      ? tr(r.de ? "cajero.quitarEnlazado" : "cajero.quitarLlevado", { importe: cifraEfectivo(r.cantidad, r.divisa), viaje: otro })
      : tr("cajero.quitar", { importe: cifraEfectivo(r.cantidad, r.divisa) }));
    quitar.addEventListener("click", () => {
      viajes = quitarRetiradaDeViajes(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }), r.id);
      cajero = viajeActivo(viajes).cajero;
      guardarViajes();
      pintarEfectivo();
      (el.cajeroLista.querySelector(".gastos__quitar") ?? el.cajeroCantidad).focus();
    });
    fila.append(texto, quitar);
    return fila;
  }));
  retiradaNueva = null;
  pintarSugerenciaCajero();
  pintarCambioAntes();
  pintarTraer();
  pintarGratis();
  pintarDiario();
}

// La tarjeta con la que sacas es la elegida; sin ninguna puesta, "" y "tu tarjeta".
const tarjetaDelCajero = () => tarjetaActual(tarjetas, comision)?.nombre ?? "";

function pintarGratis() {
  const tarjeta = tarjetaDelCajero();
  const nombre = tarjeta || tr("cajero.tuTarjeta");
  const limite = cajeroGratis[tarjeta];
  const g = gratisDelMes(conPantalla(viajes), tarjeta, limite);
  const boton = el.cajeroGratisVer;
  const dinero = (n) => `${nf.format(n)} ${limite?.en}`;
  boton.classList.toggle("is-vacio", !g);
  if (!g) {
    boton.textContent = tr("cajero.gratisPoner", { tarjeta: nombre });
    boton.title = tr("cajero.gratisPonerTitulo");
    delete boton.dataset.tono;
  } else {
    // Del 1 se dice "este mes", que es como lo piensa todo el mundo; si no, desde qué día.
    const desde = g.dia === 1 ? "" : "Desde";
    const datos = { tarjeta: nombre, pasado: dinero(g.pasado), queda: dinero(g.queda), importe: dinero(g.importe), usado: dinero(g.usado), desde: fechaCorta(g.desde) };
    boton.textContent = tr(g.pasado > 0 ? `cajero.gratisPasado${desde}` : `cajero.gratisQueda${desde}`, datos);
    boton.title = tr(`cajero.gratisTitulo${desde}`, datos);
    boton.dataset.tono = g.pasado > 0 || g.queda === 0 ? "falta" : g.queda / g.importe < EFECTIVO_POCO ? "poco" : "bien";
  }
  // Lo que vas a sacar, a lo de hoy en la divisa del límite.
  const cantidad = leerImporte(el.cajeroCantidad.value);
  const tasa = g ? tasaDeHoy(el.from.value, g.en) : null;
  const pasa = g && tasa ? pasaDelGratis(g, cantidad * tasa) : 0;
  el.cajeroGratisAviso.hidden = !(pasa > 0);
  if (pasa > 0) el.cajeroGratisAviso.textContent = tr("cajero.gratisTePasas", { pasa: dinero(pasa) });
}

function abrirGratis() {
  const tarjeta = tarjetaDelCajero();
  const limite = cajeroGratis[tarjeta];
  el.cajeroGratisNombre.textContent = tr("cajero.gratisCampo", { tarjeta: tarjeta || tr("cajero.tuTarjeta") });
  el.cajeroGratisEn.textContent = limite?.en ?? el.to.value;
  el.cajeroGratisCampo.value = limite ? nf.format(limite.importe) : "";
  el.cajeroGratisDia.value = limite?.dia ? String(limite.dia) : "";
  el.cajeroGratisVer.hidden = true;
  el.cajeroGratisForm.hidden = false;
  el.cajeroGratisCampo.focus();
  el.cajeroGratisCampo.select();
}

function cerrarGratis() {
  if (el.cajeroGratisForm.hidden) return false;
  el.cajeroGratisForm.hidden = true;
  el.cajeroGratisVer.hidden = false;
  el.cajeroGratisVer.focus();
  return true;
}

// Vacío o cero lo quita, como el sueldo o el café.
async function onGuardarGratis(event) {
  event.preventDefault();
  const texto = el.cajeroGratisCampo.value.trim();
  const importe = texto === "" ? 0 : leerImporte(texto);
  if (texto !== "" && !(importe > 0)) {
    restartAnimation(el.cajeroGratisCampo, "is-mal");
    return;
  }
  const diaTexto = el.cajeroGratisDia.value.trim();
  const dia = diaTexto === "" ? 1 : Number(diaTexto);
  if (!Number.isInteger(dia) || dia < 1 || dia > 31) {
    restartAnimation(el.cajeroGratisDia, "is-mal");
    el.cajeroGratisDia.focus();
    return;
  }
  cajeroGratis = ponerCajeroGratis(cajeroGratis, tarjetaDelCajero(), importe, el.cajeroGratisEn.textContent, dia);
  cerrarGratis();
  pintarGratis();
  restartAnimation(el.cajeroGratisVer, "is-tic");
  try {
    if (Object.keys(cajeroGratis).length) await chrome.storage.local.set({ [CAJERO_GRATIS_KEY]: cajeroGratis });
    else await chrome.storage.local.remove(CAJERO_GRATIS_KEY);
  } catch (error) {
    console.warn("No se pudo guardar el límite del cajero", error);
  }
}

// Lo de hoy contra lo que te deja la tarjeta. Si lo que escribes pasa, aviso
// antes de que el cajero te lo rechace.
function pintarDiario() {
  const tarjeta = tarjetaDelCajero();
  const nombre = tarjeta || tr("cajero.tuTarjeta");
  const limite = cajeroDiario[tarjeta];
  const h = sacadoHoy(conPantalla(viajes), tarjeta, limite);
  const boton = el.cajeroDiarioVer;
  const dinero = (n) => `${nf.format(n)} ${limite?.en}`;
  boton.classList.toggle("is-vacio", !h);
  if (!h) {
    boton.textContent = tr("cajero.diarioPoner", { tarjeta: nombre });
    boton.title = tr("cajero.diarioPonerTitulo");
    delete boton.dataset.tono;
  } else {
    const datos = { tarjeta: nombre, queda: dinero(h.queda), importe: dinero(h.importe), usado: dinero(h.usado) };
    boton.textContent = tr(h.queda === 0 ? "cajero.diarioNada" : "cajero.diarioQueda", datos);
    boton.title = tr("cajero.diarioTitulo", datos);
    boton.dataset.tono = h.queda === 0 ? "falta" : h.queda / h.importe < EFECTIVO_POCO ? "poco" : "bien";
  }
  const cantidad = leerImporte(el.cajeroCantidad.value);
  const tasa = h ? tasaDeHoy(el.from.value, h.en) : null;
  const pasa = h && tasa ? pasaDelGratis(h, cantidad * tasa) : 0;
  el.cajeroDiarioAviso.hidden = !(pasa > 0);
  if (pasa > 0) el.cajeroDiarioAviso.textContent = tr("cajero.diarioTePasas", { queda: dinero(h.queda) });
}

function abrirDiario() {
  const tarjeta = tarjetaDelCajero();
  const limite = cajeroDiario[tarjeta];
  el.cajeroDiarioNombre.textContent = tr("cajero.diarioCampo", { tarjeta: tarjeta || tr("cajero.tuTarjeta") });
  el.cajeroDiarioEn.textContent = limite?.en ?? el.to.value;
  el.cajeroDiarioCampo.value = limite ? nf.format(limite.importe) : "";
  el.cajeroDiarioVer.hidden = true;
  el.cajeroDiarioForm.hidden = false;
  el.cajeroDiarioCampo.focus();
  el.cajeroDiarioCampo.select();
}

function cerrarDiario() {
  if (el.cajeroDiarioForm.hidden) return false;
  el.cajeroDiarioForm.hidden = true;
  el.cajeroDiarioVer.hidden = false;
  el.cajeroDiarioVer.focus();
  return true;
}

async function onGuardarDiario(event) {
  event.preventDefault();
  const texto = el.cajeroDiarioCampo.value.trim();
  const importe = texto === "" ? 0 : leerImporte(texto);
  if (texto !== "" && !(importe > 0)) {
    restartAnimation(el.cajeroDiarioCampo, "is-mal");
    return;
  }
  cajeroDiario = ponerCajeroDiario(cajeroDiario, tarjetaDelCajero(), importe, el.cajeroDiarioEn.textContent);
  cerrarDiario();
  pintarDiario();
  restartAnimation(el.cajeroDiarioVer, "is-tic");
  try {
    if (Object.keys(cajeroDiario).length) await chrome.storage.local.set({ [CAJERO_DIARIO_KEY]: cajeroDiario });
    else await chrome.storage.local.remove(CAJERO_DIARIO_KEY);
  } catch (error) {
    console.warn("No se pudo guardar el límite diario del cajero", error);
  }
}

const nombreDeOtroViaje = (id) => (id ? todosLosViajes(viajes).find((v) => v.id === id)?.nombre ?? null : null);

function pintarTraer() {
  const traer = efectivoParaTraer(viajes, el.from.value, el.to.value);
  el.cajeroTraer.hidden = !traer;
  if (!traer) return;
  el.cajeroTraer.textContent = tr("cajero.traer", { importe: cifraEfectivo(traer.queda, traer.divisa), viaje: traer.desde.nombre });
  el.cajeroTraer.title = tr("cajero.traerTitulo", { viaje: traer.desde.nombre });
}

function onTraer() {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  // Lo de la pantalla primero dentro de viajes, que traerEfectivo trabaja con todos.
  viajes = traerEfectivo(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }), el.from.value, el.to.value, id);
  cajero = viajeActivo(viajes).cajero;
  if (!cajero.some((r) => r.id === id)) return;
  retiradaNueva = id;
  guardarViajes();
  pintarEfectivo();
  el.cajeroCantidad.focus();
}

function pintarPersonas(conSalto = false) {
  const { personas, estancias } = viajeActivo(viajes);
  el.gastosPersonas.hidden = gastos.length === 0;
  el.gastosPersonas.dataset.varios = personas > 1;
  el.personasN.textContent = `${personas > 1 ? "👥" : "👤"} ${personas}`;
  el.personasN.title = personas > 1 ? tr("personas.titulo", { n: personas }) : tr("personas.solo");
  el.personasMenos.disabled = personas <= 1;
  el.personasMas.disabled = personas >= PERSONAS_MAX;
  const cabeza = porPersona(gastos, personas, estancias);
  // Sin la divisa, como la media: al lado de los botones no cabe y ya está en el total.
  // Corto: al lado de los botones "cada uno" no cabía y salía "cada un…". Por
  // encima de mil, sin céntimos, que tampoco cabían. Entero, en el title.
  const corto = cabeza && (cabeza.total >= 1000 ? numeros({ maximumFractionDigits: 0 }) : nf).format(cabeza.total);
  el.personasCabeza.textContent = cabeza ? tr(cabeza.tuyo ? "personas.tuyoCorto" : "personas.cadaCorto", { valor: corto }) : tr("personas.cuantos");
  const datos = cabeza && { valor: `${nf.format(cabeza.total)} ${cabeza.to}`, dia: cabeza.alDia ? `${nf.format(cabeza.alDia)} ${cabeza.to}` : null };
  el.personasCabeza.title = !cabeza ? ""
    : cabeza.tuyo ? tr(datos.dia ? "personas.tuyoAlDia" : "personas.tuyo", datos)
    : tr(datos.dia ? "personas.cadaAlDia" : "personas.cada", datos);
  if (cabeza) el.personasCabeza.title += `. ${tr("gente.abrir")}`;
  el.personasCabeza.disabled = !cabeza;
  if (conSalto) restartAnimation(cabeza ? el.personasCabeza : el.personasN, "is-tic");
}

function onPersonas(paso) {
  const personas = leerPersonas(viajeActivo(viajes).personas + paso);
  if (personas === viajeActivo(viajes).personas) return;
  viajes = cambiarViaje(viajes, viajes.activo, { personas });
  guardarViajes();
  pintarPersonas(true);
  // Las iniciales de la lista dependen de cuántos sois: el que se va deja de salir.
  pintarGastos();
}

function pintarPagador(conSalto = false) {
  const { personas, gente } = viajeActivo(viajes);
  if (pagadorNuevo === BOTE ? personas < 2 : pagadorNuevo >= personas) pagadorNuevo = 0;
  const boton = el.gastosPagador;
  boton.hidden = personas < 2;
  boton.classList.toggle("is-bote", pagadorNuevo === BOTE);
  if (pagadorNuevo === BOTE) {
    boton.textContent = tr("bote.inicial");
    boton.classList.remove("is-otro");
    boton.title = tr("bote.pagaTitulo");
    boton.setAttribute("aria-label", tr("bote.paga"));
    if (conSalto) restartAnimation(boton, "is-tic");
    return;
  }
  boton.textContent = inicialPersona(gente, pagadorNuevo);
  boton.dataset.n = pagadorNuevo % 6;
  boton.classList.toggle("is-otro", pagadorNuevo > 0);
  const nombre = nombrePersona(gente, pagadorNuevo);
  const tuyo = pagadorNuevo === 0;
  boton.title = tuyo ? tr("gente.pagasTitulo") : tr("gente.pagaTitulo", { nombre });
  boton.setAttribute("aria-label", tuyo ? tr("gente.pagas") : tr("gente.paga", { nombre }));
  if (conSalto) restartAnimation(boton, "is-tic");
}

// Después del último va el bote, y del bote otra vez a ti.
function onCambiarPagador() {
  const { personas } = viajeActivo(viajes);
  if (pagadorNuevo === BOTE) pagadorNuevo = 0;
  else pagadorNuevo = pagadorNuevo + 1 < personas ? pagadorNuevo + 1 : BOTE;
  pintarPagador(true);
}

// El dibujo va aparte de la lista, que es la que se lee y se pulsa: es para ver
// de un vistazo quién le pasa dinero a quién.
let deudasDibujadas = "";

function nodoSvg(tipo, atributos = {}) {
  const nodo = document.createElementNS(SVG_NS, tipo);
  for (const [clave, valor] of Object.entries(atributos)) nodo.setAttribute(clave, valor);
  return nodo;
}

function pintarDeudas(cuentas, gente) {
  const svg = el.genteDeudas;
  const dibujo = dibujoDeudas(cuentas.pagos);
  const par = (quien) => cuentas.parejas?.find((p) => p[0] === quien);
  const cara = (quien) => (quien === BOTE ? "🫙" : (par(quien) ?? [quien]).map((i) => inicialPersona(gente, i)).join(""));
  // Si no ha cambiado nada no lo rehago: las monedas volverían a empezar a cada tecla.
  const clave = dibujo ? JSON.stringify([cuentas.pagos, dibujo.nodos.map((n) => cara(n.quien))]) : "";
  // Un <svg> no tiene .hidden como los elementos HTML: va por el atributo.
  svg.toggleAttribute("hidden", !dibujo);
  if (clave === deudasDibujadas) return;
  deudasDibujadas = clave;
  if (!dibujo) return svg.replaceChildren();
  svg.setAttribute("viewBox", `0 0 ${dibujo.ancho} ${dibujo.alto}`);
  const defs = nodoSvg("defs");
  const punta = nodoSvg("marker", { id: "deudas-punta", viewBox: "0 0 6 6", refX: "1", refY: "3", markerWidth: "6", markerHeight: "6", markerUnits: "userSpaceOnUse", orient: "auto" });
  punta.append(nodoSvg("path", { d: "M0 0L6 3L0 6z", class: "deudas__punta" }));
  defs.append(punta);
  const flechas = dibujo.flechas.map((f) => {
    const g = nodoSvg("g", { class: "deudas__flecha", "data-i": f.i, style: `--i: ${f.i}` });
    g.append(nodoSvg("path", { d: f.d, class: "deudas__linea", "stroke-width": f.grosor, pathLength: "1", "marker-end": "url(#deudas-punta)" }));
    // Tres monedas por flecha, una detrás de otra, por el mismo camino.
    for (let k = 0; k < 3; k++) {
      g.append(nodoSvg("circle", { r: "2.4", class: "deudas__moneda", style: `offset-path: path("${f.d}"); --k: ${k}` }));
    }
    const texto = nf.format(f.importe);
    const ancho = texto.length * 5.2 + 8;
    const etiqueta = nodoSvg("g", { class: "deudas__cifra", transform: `translate(${f.etiqueta.x} ${f.etiqueta.y})` });
    etiqueta.append(nodoSvg("rect", { x: -ancho / 2, y: -6.5, width: ancho, height: 13, rx: 6.5 }));
    const t = nodoSvg("text", { y: "0.5" });
    t.textContent = texto;
    etiqueta.append(t);
    g.append(etiqueta);
    return g;
  });
  const caras = dibujo.nodos.map((n, k) => {
    const g = nodoSvg("g", { class: `deudas__cara${n.quien === BOTE ? " is-bote" : par(n.quien) ? " is-pareja" : ""}`, transform: `translate(${n.x} ${n.y})`, style: `--k: ${k}` });
    if (n.quien !== BOTE) g.dataset.n = n.quien % 6;
    g.dataset.lado = n.lado;
    g.append(nodoSvg("circle", { r: DEUDAS_CARA }));
    const t = nodoSvg("text", { y: "0.5" });
    t.textContent = cara(n.quien);
    g.append(t);
    return g;
  });
  svg.replaceChildren(defs, ...flechas, ...caras);
  svg.classList.add("is-entra");
}

// Al pasar por una deuda de la lista se enciende su flecha.
function onSenalarDeuda(event) {
  const objetivo = event.type === "focusout" ? event.relatedTarget : event.type === "mouseleave" ? null : event.target;
  const li = objetivo?.closest?.(".gente__pago:not(.is-saldado)");
  const i = li ? [...el.gentePagos.children].indexOf(li) : -1;
  for (const f of el.genteDeudas.querySelectorAll(".deudas__flecha")) f.classList.toggle("is-senalada", Number(f.dataset.i) === i);
  el.genteDeudas.classList.toggle("is-senalando", i >= 0);
}

// Los días entre los que se pueden poner las fechas de cada uno: los del
// presupuesto si los hay; si no, del primer gasto al último.
function diasParaEstancias() {
  const { presupuesto: p } = viajeActivo(viajes);
  const dias = gastos.map((g) => isoLocal(new Date(g.cuando))).sort();
  return { min: p?.desde ?? dias[0] ?? "", max: p?.hasta ?? dias.at(-1) ?? "" };
}

// Las fechas van en el title y no en el botón: con "13 dic→" al lado, el
// nombre se quedaba en una letra.
function textoEstancia(e) {
  const dia = (iso) => fechas({ day: "numeric", month: "short" }).format(new Date(`${iso}T12:00`));
  if (e?.desde && e?.hasta) return tr("gente.estanciaTitulo", { desde: dia(e.desde), hasta: dia(e.hasta) });
  if (e?.desde) return tr("gente.estanciaDesde", { desde: dia(e.desde) });
  if (e?.hasta) return tr("gente.estanciaHasta", { hasta: dia(e.hasta) });
  return null;
}

function onEstancia(i, fila) {
  const [llega, seVa] = fila.querySelectorAll(".gente__dia");
  if (llega.value && seVa.value && seVa.value < llega.value) {
    restartAnimation(seVa, "is-mal");
    return;
  }
  const { estancias } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { estancias: ponerEstancia(estancias, i, { desde: llega.value || null, hasta: seVa.value || null }) });
  guardarViajes();
  pintarCuentasGente();
  pintarPersonas();
}

// La primera cara que pulsas espera a la segunda; al tenerlas, se juntan.
let parejaPrimera = null;
let parejasPintadas = "";

function pintarParejas(nueva = null) {
  const { personas, gente, parejas } = viajeActivo(viajes);
  el.parejas.hidden = personas < 3;
  if (el.parejas.hidden) return;
  const juntas = parejasDe(parejas, personas);
  if (parejaPrimera >= personas || juntas.some((p) => p.includes(parejaPrimera))) parejaPrimera = null;
  // Al guardar se repinta todo: si es lo mismo no lo toco, que se perdería el foco.
  const clave = JSON.stringify([idiomaActual(), personas, gente, juntas, parejaPrimera]);
  if (clave === parejasPintadas) return;
  parejasPintadas = clave;
  const cara = (i) => {
    const c = document.createElement("span");
    c.className = "gastos__quien gastos__entre-cara";
    c.dataset.n = i % 6;
    c.textContent = inicialPersona(gente, i);
    return c;
  };
  const boton = (clase, titulo, alPulsar, ...caras) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = clase;
    b.title = titulo;
    b.setAttribute("aria-label", titulo);
    b.append(...caras);
    b.addEventListener("click", alPulsar);
    return b;
  };
  const pares = juntas.map((p) => {
    const b = boton("parejas__par", tr("parejas.separar", { nombres: nombresJuntos(gente, p) }), () => cambiarParejas(separarPareja(parejas, p[0])), ...p.map(cara));
    if (nueva?.includes(p[0])) b.classList.add("is-nueva");
    return b;
  });
  const sueltos = [...Array(personas).keys()].filter((i) => !juntas.some((p) => p.includes(i))).map((i) => {
    const nombre = nombrePersona(gente, i);
    const titulo = parejaPrimera === null || parejaPrimera === i ? tr("parejas.elegir", { nombre }) : tr("parejas.con", { nombre: nombrePersona(gente, parejaPrimera), otro: nombre });
    const b = boton("parejas__suelto", titulo, () => {
      if (parejaPrimera !== null && parejaPrimera !== i) {
        const par = [parejaPrimera, i];
        return cambiarParejas(juntarPareja(parejas, ...par), par);
      }
      parejaPrimera = parejaPrimera === i ? null : i;
      pintarParejas();
      el.parejasCaras.querySelector(`[data-quien="${i}"]`)?.focus();
    }, cara(i));
    b.dataset.quien = i;
    b.setAttribute("aria-pressed", String(parejaPrimera === i));
    return b;
  });
  el.parejasCaras.classList.toggle("is-eligiendo", parejaPrimera !== null);
  el.parejasCaras.replaceChildren(...pares, ...(sueltos.length > 1 ? sueltos : []));
}

function cambiarParejas(parejas, nueva = null) {
  parejaPrimera = null;
  viajes = cambiarViaje(viajes, viajes.activo, { parejas });
  guardarViajes();
  pintarParejas(nueva);
  pintarCuentasGente();
  el.parejasCaras.querySelector(nueva ? ".is-nueva" : "button")?.focus();
}

function pintarCuentasGente() {
  const { personas, gente, saldados, bote, estancias, parejas, divisasGente } = viajeActivo(viajes);
  const cuentas = cuentasViaje(gastos, personas, saldados, bote, estancias, parejas);
  if (!cuentas) return cerrarGente();
  if (leerDivisasGente(divisasGente).some(Boolean) && !tasasGente[cuentas.to]) cargarTasasGente(cuentas.to);
  pintarParejas();
  const consumo = consumoGente(gastos, personas, estancias);
  const limites = diasParaEstancias();
  const dinero = (n) => `${nf.format(n)} ${cuentas.to}`;
  // Los campos se quedan si ya están: si los rehiciera, al escribir un nombre perderías el foco.
  const filas = [...el.genteLista.children];
  while (filas.length > personas) filas.pop().remove();
  cuentas.gente.forEach((p, i) => {
    let fila = filas[i];
    if (!fila) {
      fila = document.createElement("li");
      fila.className = "gente__fila";
      fila.innerHTML = '<span class="gastos__quien"></span><input class="gente__nombre" type="text" autocomplete="off" spellcheck="false">'
        + '<button class="gente__fechas" type="button" aria-expanded="false"><svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.4" width="9" height="8.1" rx="1.4"/><path d="M1.5 5h9M4 1.2v2.2M8 1.2v2.2"/><path class="gente__fechasDia" d="M4 7.4h1.2"/></svg></button>'
        + '<span class="gente__pagado"><span class="gente__puso"></span><span class="gente__toca"></span></span><span class="gente__saldo"></span>'
        + '<span class="gente__estancia" hidden><label><span class="gente__llega"></span><input class="gente__dia" type="date"></label><label><span class="gente__seVa"></span><input class="gente__dia" type="date"></label>'
        + '<label class="gente__suya"><span class="gente__pagaEn"></span><select class="gente__divisa"></select></label></span>';
      const campo = fila.querySelector(".gente__nombre");
      const fechasBoton = fila.querySelector(".gente__fechas");
      const estancia = fila.querySelector(".gente__estancia");
      fechasBoton.addEventListener("click", () => {
        estancia.hidden = !estancia.hidden;
        fechasBoton.setAttribute("aria-expanded", String(!estancia.hidden));
        if (!estancia.hidden) estancia.querySelector("input").focus();
      });
      for (const dia of estancia.querySelectorAll("input")) {
        dia.addEventListener("change", () => onEstancia(i, fila));
        dia.addEventListener("animationend", () => dia.classList.remove("is-mal"));
      }
      const divisa = fila.querySelector(".gente__divisa");
      divisa.replaceChildren(new Option(tr("gente.divisaViaje"), ""), ...CURRENCIES.map((c) => new Option(`${banderaDivisa(c.code)} ${c.code}`, c.code)));
      divisa.addEventListener("change", () => onDivisaPersona(i, divisa.value));
      campo.maxLength = NOMBRE_PERSONA_MAX;
      campo.addEventListener("input", () => onNombrePersona(i, campo.value));
      campo.addEventListener("keydown", (event) => {
        if (event.key === "Enter") campo.blur();
      });
      el.genteLista.append(fila);
      cristalizar(divisa);
    }
    const cara = fila.querySelector(".gastos__quien");
    cara.dataset.n = i % 6;
    cara.textContent = inicialPersona(gente, i);
    const campo = fila.querySelector(".gente__nombre");
    campo.placeholder = nombrePersona([], i);
    // Cuándo estuvo: con fechas, el día del calendario en dorado; abierto, los dos días.
    const e = estancias?.[i];
    const texto = textoEstancia(e);
    const fechasBoton = fila.querySelector(".gente__fechas");
    fechasBoton.classList.toggle("is-puesta", Boolean(texto));
    fechasBoton.title = texto ? `${texto}. ${tr("gente.fechasCambiar")}` : tr("gente.fechas", { nombre: nombrePersona(gente, i) });
    // Si paga en otra divisa, su bandera en la esquina del calendario.
    const suya = leerDivisasGente(divisasGente)[i] || "";
    if (suya) fechasBoton.title += ` · ${tr("gente.pagaEnTitulo", { code: suya })}`;
    if ((fechasBoton.dataset.bandera ?? "") !== (suya && banderaDivisa(suya))) {
      if (suya) {
        fechasBoton.dataset.bandera = banderaDivisa(suya);
        restartAnimation(fechasBoton, "is-bandera");
      } else delete fechasBoton.dataset.bandera;
    }
    const divisa = fila.querySelector(".gente__divisa");
    fila.querySelector(".gente__pagaEn").textContent = tr("gente.pagaEn");
    divisa.setAttribute("aria-label", tr("gente.pagaEnAria", { nombre: nombrePersona(gente, i) }));
    if (divisa.value !== suya) divisa.value = suya;
    fechasBoton.setAttribute("aria-label", fechasBoton.title);
    const [llega, seVa] = fila.querySelectorAll(".gente__dia");
    fila.querySelector(".gente__llega").textContent = tr("gente.llega");
    fila.querySelector(".gente__seVa").textContent = tr("gente.seVa");
    for (const dia of [llega, seVa]) {
      dia.min = limites.min;
      dia.max = limites.max;
    }
    if (document.activeElement !== llega) llega.value = e?.desde ?? "";
    if (document.activeElement !== seVa) seVa.value = e?.hasta ?? "";
    campo.setAttribute("aria-label", tr("gente.nombre", { n: i + 1 }));
    if (document.activeElement !== campo) campo.value = gente?.[i] ?? "";
    fila.querySelector(".gente__puso").textContent = tr("gente.puso", { valor: dinero(p.pagado) });
    // Lo que le toca solo si no es igual para todos: si no, es el por cabeza repetido.
    const toca = fila.querySelector(".gente__toca");
    toca.hidden = !consumo || consumo.igual;
    if (!toca.hidden) toca.textContent = tr("gente.toca", { valor: dinero(consumo.gente[i].parte) });
    const saldo = fila.querySelector(".gente__saldo");
    const centimos = Math.round(p.saldo * 100);
    saldo.dataset.tono = centimos > 0 ? "cobra" : centimos < 0 ? "debe" : "";
    saldo.textContent = centimos === 0 ? "✓" : `${centimos > 0 ? "+" : "−"}${nf.format(Math.abs(p.saldo))}`;
  });
  const linea = (clase, texto, i) => {
    const li = document.createElement("li");
    li.className = clase;
    li.style.setProperty("--i", i);
    const frase = document.createElement("span");
    frase.textContent = texto;
    li.append(frase);
    return li;
  };
  const pendientes = cuentas.pagos.length
    ? cuentas.pagos.map((pago, i) => {
      const suya = enSuDivisa(pago.importe, cuentas.to, divisaDelPago(pago, divisasGente), tasasGente[cuentas.to]);
      const li = linea("gente__pago", frasePago(pago, gente, cuentas.to), i);
      if (suya) {
        const enLaSuya = document.createElement("span");
        enLaSuya.className = "gente__suyaCifra";
        enLaSuya.textContent = textoEnSuDivisa(suya).trim();
        enLaSuya.title = tr("gente.suyaTitulo", { code: suya.code });
        li.firstChild.append(" ", enLaSuya);
      }
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "gente__saldar";
      boton.textContent = tr("gente.saldar");
      boton.title = tr("gente.saldarTitulo");
      boton.addEventListener("click", () => onSaldar(pago, cuentas.to));
      // Solo a quien te debe a ti: lo que se deben entre ellos no lo cobras tú.
      if (pago.a === 0 && pago.de !== BOTE) {
        const nombre = pago.deJuntos ? nombresJuntos(gente, pago.deJuntos) : nombrePersona(gente, pago.de);
        const cobrar = document.createElement("button");
        cobrar.type = "button";
        cobrar.className = "gente__cobrar";
        cobrar.textContent = "💬";
        cobrar.title = tr("gente.cobrar", { nombre });
        cobrar.setAttribute("aria-label", tr("gente.cobrar", { nombre }));
        cobrar.addEventListener("click", () => onCobrar(pago.de, cobrar));
        li.append(cobrar);
        // Solo con un enlace: un Bizum escrito no se abre escaneándolo.
        if (enlaceDePago(comoPagar, pago.importe, cuentas.to)) {
          const qr = document.createElement("button");
          qr.type = "button";
          qr.className = "gente__cobrar gente__qr";
          qr.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.8 1.8h3v3h-3zM7.2 1.8h3v3h-3zM1.8 7.2h3v3h-3z"/><path d="M7.2 7.2h1.2v1.2M10.2 7.2v.01M8.4 10.2h1.8V9"/></svg>';
          qr.title = tr("cobro.qr", { nombre });
          qr.setAttribute("aria-label", qr.title);
          qr.addEventListener("click", () => abrirQrCobro(pago, cuentas.to, qr));
          li.append(qr);
        }
      }
      const parte = document.createElement("button");
      parte.type = "button";
      parte.className = "gente__cobrar gente__parte";
      parte.classList.toggle("is-detras", li.childElementCount > 1);
      parte.textContent = "½";
      parte.title = tr("gente.parte");
      parte.setAttribute("aria-label", tr("gente.parte"));
      parte.addEventListener("click", () => editarParte(pago, cuentas.to, li));
      li.append(parte, boton);
      const avance = avancePago(pago, cuentas.saldados);
      li.classList.toggle("is-a-medias", avance > 0);
      li.style.setProperty("--avance", avance.toFixed(3));
      return li;
    })
    : [linea("gente__pago", tr("gente.enPaz"), 0)];
  const hechos = cuentas.saldados.map((s, i) => {
    const li = linea("gente__pago is-saldado", `✓ ${fraseSaldado(s, gente, cuentas.to)}`, pendientes.length + i);
    if (s.id === saldadoNuevo) li.classList.add("is-nueva");
    // El sello de tinta: en la que acabas de saldar cae de golpe; en las demás ya está puesto.
    const sello = document.createElement("span");
    sello.className = "gente__sello";
    sello.setAttribute("aria-hidden", "true");
    // Si aún queda algo de esa deuda, lo que te dio fue una parte.
    const aCuenta = cuentas.pagos.some((p) => p.de === s.de && p.a === s.a);
    li.classList.toggle("is-a-cuenta", aCuenta);
    sello.textContent = tr(aCuenta ? "gente.selloParte" : "gente.sello");
    li.append(sello);
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.title = tr("gente.desaldar");
    quitar.setAttribute("aria-label", tr("gente.desaldar"));
    quitar.addEventListener("click", () => onDesaldar(s.id));
    li.append(quitar);
    return li;
  });
  pintarProxima(cuentas, gente);
  el.gentePagos.replaceChildren(...pendientes, ...hechos);
  pintarDeudas(cuentas, gente);
  el.genteDevuelto.hidden = cuentas.devuelto === 0;
  el.genteDevuelto.textContent = tr("gente.devuelto", { devuelto: dinero(cuentas.devuelto), queda: dinero(cuentas.queda) });
  pintarBote(cuentas);
}

// Las tasas de hoy hacia la divisa del viaje, para lo de cada uno en la suya.
const tasasGente = {};
let pidiendoTasasGente = null;

async function cargarTasasGente(to) {
  if (pidiendoTasasGente === to) return;
  pidiendoTasasGente = to;
  const tasas = await tasasHacia(to);
  pidiendoTasasGente = null;
  if (!tasas) return;
  tasasGente[to] = tasas;
  if (!el.gente.hidden) pintarCuentasGente();
}

function onDivisaPersona(i, code) {
  const { divisasGente } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { divisasGente: ponerDivisaPersona(divisasGente, i, code) });
  guardarViajes();
  pintarCuentasGente();
}

function pintarBote(cuentas) {
  const { personas, gente, bote } = viajeActivo(viajes);
  const dinero = (n) => `${nf.format(n)} ${cuentas.to}`;
  const estado = cuentas.bote;
  el.bote.classList.toggle("is-vacio", !estado);
  el.bote.classList.toggle("is-agotado", Boolean(estado && estado.queda < 0));
  el.bote.style.setProperty("--lleno", llenadoBote(estado).toFixed(3));
  el.boteQueda.textContent = estado ? tr("bote.queda", { queda: dinero(estado.queda) }) : tr("bote.titulo");
  if (!estado) el.boteDe.textContent = tr("bote.vacio");
  else if (estado.queda < 0) el.boteDe.textContent = tr("bote.agotado", { valor: dinero(-estado.queda) });
  else el.boteDe.textContent = tr("bote.de", { puesto: dinero(estado.puesto) });
  el.boteCantidad.placeholder = `${tr("bote.cantidad")} (${cuentas.to})`;
  const puesto = aportesPorPersona(bote, personas, cuentas.to);
  const importe = leerImporte(el.boteCantidad.value);
  const valor = importe > 0 ? dinero(importe) : "…";
  el.boteTodos.title = tr("bote.todosTitulo", { valor });
  const caras = [...el.boteCaras.children];
  while (caras.length > personas) caras.pop().remove();
  for (let i = 0; i < personas; i += 1) {
    let cara = caras[i];
    if (!cara) {
      cara = document.createElement("span");
      cara.className = "bote__persona";
      cara.innerHTML = '<button class="gastos__quien bote__cara" type="button"></button><button class="bote__quitar" type="button">✕</button>';
      cara.firstChild.addEventListener("click", () => onPonerBote(i));
      cara.lastChild.addEventListener("click", () => onQuitarBote(i));
      el.boteCaras.append(cara);
    }
    const nombre = nombrePersona(gente, i);
    const boton = cara.firstChild;
    boton.dataset.n = i % 6;
    boton.textContent = puesto[i] > 0 ? `${inicialPersona(gente, i)} ${numeros({ maximumFractionDigits: 0 }).format(puesto[i])}` : inicialPersona(gente, i);
    boton.title = tr("bote.ponerTitulo", { nombre, valor });
    boton.setAttribute("aria-label", boton.title);
    const quitar = cara.lastChild;
    quitar.hidden = !(puesto[i] > 0);
    quitar.title = tr("bote.quitar", { nombre });
    quitar.setAttribute("aria-label", quitar.title);
  }
}

// Una moneda cae en el tarro por cada uno que pone; con todos, una detrás de otra.
function echarMonedas(cuantas) {
  if (sinMovimiento.matches) return;
  for (let k = 0; k < Math.min(cuantas, 6); k += 1) {
    const moneda = document.createElement("span");
    moneda.className = "bote__moneda";
    moneda.style.setProperty("--k", k);
    moneda.addEventListener("animationend", () => moneda.remove());
    el.boteTarro.append(moneda);
  }
  restartAnimation(el.boteTarro, "is-meneo");
}

function onPonerBote(quien) {
  const { personas, bote } = viajeActivo(viajes);
  const to = sumarPorDivisa(gastos)[0]?.to;
  const importe = leerImporte(el.boteCantidad.value);
  if (!to || !(importe > 0)) {
    el.boteCantidad.focus();
    restartAnimation(el.boteCantidad, "is-error");
    return;
  }
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  viajes = cambiarViaje(viajes, viajes.activo, { bote: ponerEnBote(bote, { quien, importe, to, personas }, { id }) });
  guardarViajes();
  pintarCuentasGente();
  echarMonedas(quien === null ? personas : 1);
}

// Quita lo último que echó esa persona, por si se puso dos veces.
function onQuitarBote(quien) {
  const { bote, personas } = viajeActivo(viajes);
  const n = leerPersonas(personas);
  const suyo = leerBote(bote).filter((a) => (a.quien < n ? a.quien : 0) === quien).at(-1);
  if (!suyo) return;
  viajes = cambiarViaje(viajes, viajes.activo, { bote: quitarDelBote(bote, suyo.id) });
  guardarViajes();
  pintarCuentasGente();
}

let proximaDe = null;

function pintarProxima(cuentas, gente) {
  const toca = quienPagaLaProxima(cuentas);
  const boton = el.genteProxima;
  boton.hidden = !toca;
  if (!toca) {
    proximaDe = null;
    return;
  }
  const nombre = nombrePersona(gente, toca.i);
  const valor = `${nf.format(toca.falta)} ${cuentas.to}`;
  el.genteProximaTexto.textContent = toca.i === 0 ? tr("gente.proximaTu") : tr("gente.proxima", { nombre });
  boton.title = toca.i === 0 ? tr("gente.proximaTuTitulo", { valor }) : tr("gente.proximaTitulo", { nombre, valor });
  boton.dataset.n = toca.i % 6;
  // Brinda solo cuando cambia de persona, no cada vez que se repintan las cuentas.
  if (proximaDe !== toca.i) restartAnimation(boton, "is-brindis");
  proximaDe = toca.i;
}

function onProxima() {
  const { personas, saldados, bote, estancias, parejas } = viajeActivo(viajes);
  const toca = quienPagaLaProxima(cuentasViaje(gastos, personas, saldados, bote, estancias, parejas));
  if (!toca) return;
  pagadorNuevo = toca.i;
  cerrarGente();
  pintarPagador(true);
}

// Queda apuntado con su importe: si luego cambia un gasto, lo que falte sale solo.
function onSaldar(pago, to) {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const { saldados } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { saldados: saldarPago(saldados, pago, to, { id }) });
  // Dura lo que tarda en caer el sello: al guardar se repinta otra vez y si
  // lo borrase al pintar, la segunda vez ya no caería.
  saldadoNuevo = id;
  clearTimeout(onSaldar.espera);
  onSaldar.espera = setTimeout(() => { saldadoNuevo = null; }, 600);
  guardarViajes();
  pintarCuentasGente();
  (el.gentePagos.querySelector(".gente__saldar") ?? el.gentePagos.querySelector(".gastos__quitar"))?.focus();
}

// No es de un viaje, es tuyo: el mismo enlace vale para cobrar en todos.
let comoPagar = "";

function onComoPagar() {
  const habiaEnlace = Boolean(enlaceDePago(comoPagar, 1, "EUR"));
  comoPagar = leerComoPagar(el.comoPagar.value);
  // El botón del QR sale o se va según lo que escribes. Solo repinto en ese
  // momento: en cada letra, las deudas volverían a entrar con su animación.
  if (habiaEnlace !== Boolean(enlaceDePago(comoPagar, 1, "EUR"))) pintarCuentasGente();
  chrome.storage.local.set({ comoMePagan: comoPagar }).catch((error) => console.warn("No se pudo guardar cómo te pagan", error));
}

async function onCobrar(quien, boton) {
  const viaje = viajeActivo(viajes);
  const tasas = tasasGente[sumarPorDivisa(gastos)[0]?.to] ?? null;
  const texto = mensajeCobro({ ...viaje, nombre: viaje.nombre || tr("gastos"), gastos, comoPagar, tasas }, quien);
  if (!texto) return;
  const bien = await copiar(texto);
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  mostrarFlash([bien ? tr("gente.cobrado", { nombre: nombrePersona(viaje.gente, quien) }) : tr("compartir.fallo")], 2200);
}

// La fila se cambia por un campo con lo que ha dado; vacío o con Esc, vuelve.
function editarParte(pago, to, li) {
  const form = document.createElement("form");
  form.className = "gente__dado";
  form.noValidate = true;
  const campo = document.createElement("input");
  campo.className = "gente__nombre gente__dado-campo";
  campo.type = "text";
  campo.inputMode = "decimal";
  campo.autocomplete = "off";
  campo.placeholder = nf.format(pago.importe / 2);
  campo.setAttribute("aria-label", tr("gente.parteCuanto"));
  const de = document.createElement("span");
  de.className = "gente__dado-de";
  de.textContent = tr("gente.parteDe", { valor: `${nf.format(pago.importe)} ${to}` });
  const apuntar = document.createElement("button");
  apuntar.type = "submit";
  apuntar.className = "gente__saldar";
  apuntar.textContent = tr("gente.parteApuntar");
  const dejar = document.createElement("button");
  dejar.type = "button";
  dejar.className = "gastos__quitar historial__quitar";
  dejar.textContent = "✕";
  dejar.setAttribute("aria-label", tr("suscripciones.cancelar"));
  const volver = () => {
    const i = [...el.gentePagos.children].indexOf(li);
    pintarCuentasGente();
    el.gentePagos.children[i]?.querySelector(".gente__parte")?.focus();
  };
  dejar.addEventListener("click", volver);
  // Solo el campo: si no, el Esc cerraría también las cuentas.
  form.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    volver();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dado = pagoAMedias(pago, leerImporte(campo.value));
    if (dado) return onSaldar(dado, to);
    restartAnimation(campo, "is-mal");
    campo.focus();
  });
  form.append(campo, de, apuntar, dejar);
  li.classList.add("is-editando");
  li.replaceChildren(form);
  campo.focus();
}

function onDesaldar(id) {
  const { saldados } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { saldados: quitarSaldado(saldados, id) });
  guardarViajes();
  pintarCuentasGente();
  (el.gentePagos.querySelector(".gente__saldar") ?? el.genteLista.querySelector("input"))?.focus();
}

function onNombrePersona(i, nombre) {
  const { gente } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { gente: ponerNombre(gente, i, nombre) });
  guardarViajes();
  pintarCuentasGente();
  pintarPagador();
  pintarGastos();
}

// Lo de cada tarjeta, debajo de la línea roja: una barra partida con lo que
// pagaste con cada una y, por fila, lo que se quedó el banco.
// Sin gastos aún se abre igual si tienes tarjetas: el saldo se carga antes de salir.
function abrirTarjetasViaje() {
  if (!deCadaTarjeta(gastos, tarjetas) && !tarjetas.length) return;
  cerrarViajes();
  cerrarCajero();
  cerrarGente();
  cerrarCategorias();
  const desde = el.gastosComisiones.offsetParent ? el.gastosComisiones : el.gastosSuma;
  const arriba = desde.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.tarjetasViaje.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.tarjetasViajeLista.replaceChildren();
  el.tarjetasViajeBarra.replaceChildren();
  el.tarjetasViaje.hidden = false;
  el.gastosComisiones.setAttribute("aria-expanded", "true");
  pintarTarjetasViaje();
}

function cerrarTarjetasViaje() {
  if (el.tarjetasViaje.hidden) return false;
  el.tarjetasViaje.hidden = true;
  el.gastosComisiones.setAttribute("aria-expanded", "false");
  return true;
}

// El saldo va con la tarjeta que cargaste; sin él, con la que tienes puesta o
// la más barata, y en la divisa de arriba, que es la de allí.
function tarjetaDelSaldo() {
  const saldo = leerSaldo(viajeActivo(viajes).saldo);
  const suya = saldo && tarjetas.find((t) => t.nombre === saldo.tarjeta);
  if (suya) return { tarjeta: suya, divisa: saldo.divisa };
  const puesta = pagoNuevo === "tarjeta" ? tarjetaActual(tarjetas, comision) : null;
  const barata = tarjetas.length ? tarjetas.reduce((x, t) => (costeTarjeta(t.comision, t.devuelve) < costeTarjeta(x.comision, x.devuelve) ? t : x)) : null;
  const tarjeta = puesta ?? barata;
  return tarjeta ? { tarjeta, divisa: el.from.value } : null;
}

function pintarSaldo() {
  const elegida = tarjetaDelSaldo();
  el.saldo.hidden = !elegida;
  if (!elegida) return;
  const { tarjeta, divisa } = elegida;
  const c = cuentaSaldo(viajeActivo(viajes).saldo, gastos, tarjetas);
  const dinero = (n) => `${nf.format(n)} ${divisa}`;
  let texto = tr("saldo.invitar", { divisa });
  if (c && c.queda < 0) texto = tr("saldo.rojo", { tarjeta: c.tarjeta, falta: dinero(-c.queda) });
  else if (c) {
    texto = tr("saldo.linea", { tarjeta: c.tarjeta, queda: dinero(c.queda), cargado: nfEntero.format(c.cargado) });
    if (c.dias != null) texto += ` · ${c.dias === 0 ? tr("saldo.hoy") : c.dias === 1 ? tr("saldo.diaUno") : tr("saldo.dias", { n: c.dias })}`;
  }
  el.saldoLinea.textContent = texto;
  el.saldoLinea.title = c ? tr("saldo.titulo", { n: c.recargas, tarjeta: c.tarjeta, pct: tr("pct", { n: nfComision.format(tarjeta.comision) }), divisa }) : "";
  el.saldo.classList.toggle("is-rojo", Boolean(c && c.queda < 0));
  el.saldo.classList.toggle("is-poco", Boolean(c && c.queda >= 0 && (c.dias ?? Infinity) <= 1));
  el.saldoQuitar.hidden = !c;
  el.saldoQuitar.setAttribute("aria-label", tr("saldo.quitar", { tarjeta: tarjeta.nombre }));
  el.saldoBarra.hidden = !c;
  if (c) el.saldoBarra.style.setProperty("--lleno", `${Math.max(0, Math.min(1, c.queda / c.cargado)) * 100}%`);
  el.saldoDivisa.textContent = divisa;
  el.saldoCantidad.placeholder = tr(c ? "saldo.recargar" : "saldo.cargar", { tarjeta: tarjeta.nombre });
  el.saldoCantidad.setAttribute("aria-label", tr("saldo.cargarAria", { tarjeta: tarjeta.nombre, divisa }));
  el.saldoCargar.setAttribute("aria-label", el.saldoCantidad.placeholder);
}

function onCargarSaldo(event) {
  event.preventDefault();
  const elegida = tarjetaDelSaldo();
  const cantidad = leerImporte(el.saldoCantidad.value);
  const saldo = elegida && recargarSaldo(viajeActivo(viajes).saldo, { tarjeta: elegida.tarjeta.nombre, divisa: elegida.divisa, cantidad });
  if (!saldo) {
    restartAnimation(el.saldoCantidad, "is-mal");
    el.saldoCantidad.focus();
    return;
  }
  viajes = cambiarViaje(viajes, viajes.activo, { saldo });
  guardarViajes();
  el.saldoCantidad.value = "";
  pintarSaldo();
  restartAnimation(el.saldo, "is-cargado");
  mostrarFlash([tr("saldo.cargado", { cantidad: `${nfEntero.format(cantidad)} ${elegida.divisa}`, tarjeta: elegida.tarjeta.nombre })], 2000);
  el.saldoCantidad.focus();
}

function onQuitarSaldo() {
  viajes = cambiarViaje(viajes, viajes.activo, { saldo: undefined });
  guardarViajes();
  pintarSaldo();
  el.saldoCantidad.focus();
}

function pintarTarjetasViaje() {
  pintarSaldo();
  const r = deCadaTarjeta(gastos, tarjetas);
  for (const n of [el.tarjetasViajeBarra, el.tarjetasViajeLista]) n.hidden = !r;
  if (!r) el.tarjetasViajeBarata.hidden = true;
  if (!r) return tarjetas.length ? undefined : cerrarTarjetasViaje();
  const total = r.filas.reduce((suma, f) => suma + Math.max(f.total, 0), 0);
  const nombreDe = (f) => (f.efectivo ? tr("porTarjeta.efectivo")
    : f.nombre ?? tr("porTarjeta.sinNombre", { pct: tr("pct", { n: nfComision.format(f.pct) }) }));
  // Los trozos crecen desde cero la primera vez; luego solo cambian de ancho.
  const nuevos = el.tarjetasViajeBarra.children.length !== r.filas.length;
  el.tarjetasViajeBarra.replaceChildren(...r.filas.map((f, i) => {
    const trozo = document.createElement("span");
    trozo.className = "tarjetas-viaje__trozo";
    trozo.dataset.n = f.efectivo ? "efectivo" : i % 6;
    trozo.style.setProperty("--i", i);
    trozo.style.flexGrow = total > 0 ? Math.max(f.total, 0) / total : 0;
    if (nuevos) trozo.classList.add("is-nuevo");
    return trozo;
  }));
  el.tarjetasViajeLista.replaceChildren(...r.filas.map((f, i) => {
    const fila = document.createElement("li");
    fila.className = "tarjetas-viaje__fila";
    fila.style.setProperty("--i", i);
    const marca = document.createElement("span");
    marca.className = "tarjetas-viaje__marca";
    marca.dataset.n = f.efectivo ? "efectivo" : i % 6;
    marca.textContent = f.efectivo ? "💵" : (f.nombre ? [...f.nombre][0].toLocaleUpperCase(localeActual()) : "%");
    marca.setAttribute("aria-hidden", "true");
    const que = document.createElement("span");
    que.className = "tarjetas-viaje__que";
    const nombre = document.createElement("span");
    nombre.className = "tarjetas-viaje__nombre";
    nombre.textContent = nombreDe(f);
    const cuantos = document.createElement("span");
    cuantos.className = "tarjetas-viaje__n";
    cuantos.textContent = [
      f.n === 1 ? tr("porTarjeta.unGasto") : tr("porTarjeta.gastos", { n: f.n }),
      f.pct !== null && f.nombre ? tr("pct", { n: nfComision.format(f.pct) }) : null,
    ].filter(Boolean).join(" · ");
    que.append(nombre, cuantos);
    const cifras = document.createElement("span");
    cifras.className = "tarjetas-viaje__cifras";
    const cuanto = document.createElement("span");
    cuanto.className = "tarjetas-viaje__total";
    cuanto.textContent = `${nf.format(f.total)} ${r.to}`;
    const banco = document.createElement("span");
    banco.className = "tarjetas-viaje__banco";
    const hay = f.comision >= 0.005;
    banco.classList.toggle("is-nada", !hay);
    banco.textContent = !hay ? tr("porTarjeta.nada")
      : tr(f.efectivo ? "porTarjeta.cajero" : "porTarjeta.banco", { importe: nf.format(f.comision) });
    cifras.append(cuanto, banco);
    if (f.devuelto) {
      const vuelta = document.createElement("span");
      vuelta.className = "tarjetas-viaje__vuelta";
      vuelta.textContent = tr("porTarjeta.vuelta", { importe: nf.format(f.devuelto) });
      cifras.append(vuelta);
    }
    fila.append(marca, que, cifras);
    return fila;
  }));
  const barata = el.tarjetasViajeBarata;
  barata.hidden = !r.barata;
  if (r.barata) {
    const tarjeta = tarjetas.find((t) => t.nombre === r.barata.nombre);
    barata.textContent = tr("porTarjeta.barata", { nombre: r.barata.nombre, ahorro: `${nf.format(r.barata.ahorro)} ${r.to}` });
    const puesta = tarjeta && pagoNuevo === "tarjeta" && comision === tarjeta.comision;
    barata.disabled = Boolean(puesta);
    barata.title = puesta ? "" : tr("porTarjeta.barataTitulo", { nombre: r.barata.nombre });
    barata.onclick = tarjeta ? () => {
      elegirTarjeta(tarjeta);
      pintarTarjetasViaje();
      restartAnimation(barata, "is-hecho");
    } : null;
  }
}

function abrirGente() {
  if (!cuentasViaje(gastos, viajeActivo(viajes).personas)) return;
  cerrarViajes();
  cerrarCajero();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosPersonas.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.gente.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.genteLista.replaceChildren();
  el.gente.hidden = false;
  el.personasCabeza.setAttribute("aria-expanded", "true");
  pintarCuentasGente();
  el.genteLista.querySelector("input")?.focus();
}

function cerrarGente() {
  if (el.gente.hidden) return false;
  el.gente.hidden = true;
  el.personasCabeza.setAttribute("aria-expanded", "false");
  return true;
}

// La tasa de arriba solo vale si va a la divisa del presupuesto.
function pintarSugerenciaCajero() {
  const boton = el.cajeroSugerencia;
  // Con el plan de cambiar antes de salir, el que manda es ese: dos cifras distintas para lo mismo liaban.
  if (puedeCambiarAntes() && cambioDeAhora()) {
    boton.hidden = true;
    return;
  }
  const tasa = presupuesto && el.to.value === presupuesto.to ? rate : null;
  const s = presupuesto ? cuantoSacar(presupuesto, gastos, cajero, el.from.value, tasa, hoy(), deEmpresa()) : null;
  const habia = boton.textContent;
  boton.hidden = !s;
  if (!s) return;
  boton.disabled = s.sacar === 0;
  boton.dataset.sacar = s.sacar;
  boton.textContent = s.sacar === 0 ? tr("cajero.llega")
    : tr(s.dias === 1 ? "cajero.sacaHoy" : "cajero.saca", { importe: cifraEfectivo(s.sacar, s.divisa), dias: s.dias });
  const pct = numeros({ style: "percent", maximumFractionDigits: 0 }).format(s.parte);
  boton.title = s.sacar === 0 ? "" : s.parte < 1 ? tr("cajero.sacaParte", { pct }) : tr("cajero.sacaTodo");
  if (habia !== boton.textContent) restartAnimation(boton, "is-nueva");
}

// Cambiar en varias veces antes de salir. Solo antes del viaje y con la divisa
// de allí arriba: lo cambiado es lo que apuntas aquí, con lo que te costó.
const cambioDeAhora = () => {
  const guardado = viajeActivo(viajes).planCambio;
  return guardado?.divisa === el.from.value ? guardado : null;
};

const puedeCambiarAntes = () => Boolean(presupuesto?.desde) && hoy() < presupuesto.desde
  && el.from.value !== el.to.value && el.from.value !== presupuesto.to;

function pintarCambioAntes() {
  const puede = puedeCambiarAntes();
  el.cajeroAntes.hidden = !puede;
  if (!puede) return;
  const plan = planDeCambio(cambioDeAhora(), cajero, presupuesto, tasaDeHoy(el.from.value, el.to.value), el.to.value);
  const boton = el.antesVer;
  boton.classList.toggle("is-vacio", !plan);
  el.antesPlan.hidden = !plan;
  if (!plan) {
    boton.textContent = tr("antes.poner");
    boton.title = tr("antes.ponerTitulo");
    return;
  }
  const t = textoPlanCambio(plan, el.to.value);
  boton.textContent = t.linea;
  boton.title = tr("antes.campo");
  el.antesPlan.style.setProperty("--lleno", plan.fraccion.toFixed(3));
  el.antesPlan.classList.toggle("is-completo", plan.falta === 0);
  el.antesMedia.hidden = !t.media;
  el.antesMedia.textContent = t.media;
  el.antesMedia.title = tr("antes.mejorTitulo");
  el.antesMedia.dataset.tono = plan.mejor === null ? "" : plan.mejor >= 0 ? "bien" : "mal";
  const habia = el.antesProximo.textContent;
  el.antesProximo.textContent = t.proximo;
  el.antesProximo.disabled = plan.falta === 0;
  el.antesProximo.dataset.cantidad = plan.proximo;
  el.antesProximo.title = plan.falta === 0 ? "" : tr("antes.proximoTitulo");
  if (habia && habia !== t.proximo) restartAnimation(el.antesProximo, "is-nueva");
}

function abrirCambioAntes() {
  const guardado = cambioDeAhora();
  el.antesDivisa.textContent = el.from.value;
  el.antesCampo.value = guardado ? nfEntero.format(guardado.objetivo) : "";
  el.antesVer.hidden = true;
  el.antesForm.hidden = false;
  el.antesCampo.focus();
  el.antesCampo.select();
}

function cerrarCambioAntes() {
  if (el.antesForm.hidden) return false;
  el.antesForm.hidden = true;
  el.antesVer.hidden = false;
  el.antesVer.focus();
  return true;
}

// Vacío lo quita, como los límites del cajero.
function onGuardarCambioAntes(event) {
  event.preventDefault();
  const texto = el.antesCampo.value.trim();
  const objetivo = texto === "" ? 0 : leerImporte(texto);
  if (texto !== "" && !(objetivo > 0)) {
    restartAnimation(el.antesCampo, "is-mal");
    return;
  }
  viajes = cambiarViaje(viajes, viajes.activo, { planCambio: objetivo > 0 ? { objetivo, divisa: el.from.value } : undefined });
  guardarViajes();
  cerrarCambioAntes();
  pintarCambioAntes();
  restartAnimation(el.antesVer, "is-tic");
}

// Lo pone en lo que sacas y te deja en "Te costó", que es lo que da la media.
function onProximoCambio() {
  el.cajeroCantidad.value = nfEntero.format(Number(el.antesProximo.dataset.cantidad));
  restartAnimation(el.cajeroCantidad, "is-cambiado");
  el.cajeroCoste.focus();
}

function onSugerencia() {
  el.cajeroCantidad.value = nfEntero.format(Number(el.cajeroSugerencia.dataset.sacar));
  restartAnimation(el.cajeroCantidad, "is-cambiado");
  el.cajeroCantidad.focus();
}

// Donde estás hoy, con lo que llevas al día allí. Sin tramos, una invitación
// discreta, y solo cuando ya hay gastos: antes no hay nada que partir.
// El tramo al que acabas de poner tope: su barra se llena desde cero.
let tramoConTope = null;

function pintarTramo() {
  const { tramos } = viajeActivo(viajes);
  const boton = el.gastosTramo;
  boton.hidden = gastos.length === 0 && leerTramos(tramos).length === 0;
  if (boton.hidden) return;
  const hoyIso = hoy();
  const resumen = resumenTramos(gastos, tramos, { hoyIso, hasta: presupuesto?.hasta });
  const ahora = resumen.find((t) => t.actual) ?? resumen.filter((t) => t.id).at(-1);
  boton.classList.toggle("is-vacio", !ahora);
  if (ahora?.tono && ahora.alDia !== null) boton.dataset.tono = ahora.tono;
  else delete boton.dataset.tono;
  if (!ahora) {
    boton.textContent = tr("tramos.invitar");
    boton.title = tr("tramos.invitarTitulo");
  } else {
    boton.textContent = ahora.alDia === null ? tr("tramos.boton", { nombre: ahora.nombre })
      : ahora.tope ? tr("tramos.botonTope", { nombre: ahora.nombre, valor: nf.format(ahora.alDia), tope: nfEntero.format(ahora.tope) })
        : tr("tramos.botonDia", { nombre: ahora.nombre, valor: nf.format(ahora.alDia) });
    boton.title = tr("tramos.botonTitulo", { nombre: ahora.nombre, desde: nombreDia(ahora.desde, hoyIso).toLocaleLowerCase(localeActual()) });
  }
  if (!el.tramos.hidden) pintarTramos();
}

function pintarTramos() {
  const { tramos } = viajeActivo(viajes);
  const hoyIso = hoy();
  const resumen = resumenTramos(gastos, tramos, { hoyIso, hasta: presupuesto?.hasta });
  const maximo = Math.max(...resumen.map((t) => t.alDia ?? 0), 0);
  el.tramosLista.replaceChildren(...resumen.map((t, i) => {
    const fila = document.createElement("li");
    fila.className = "tramos__fila";
    if (t.id) fila.dataset.id = t.id;
    fila.style.setProperty("--i", i);
    fila.style.setProperty("--peso", maximo > 0 && t.alDia ? t.alDia / maximo : 0);
    fila.classList.toggle("is-actual", t.actual);
    fila.classList.toggle("is-antes", !t.id);
    if (t.id && t.id === tramoNuevo) fila.classList.add("is-nueva");
    // Lo que falta va sin pintar, y el tren está parado donde estás hoy.
    const porLlegar = Boolean(t.desde && t.desde > hoyIso);
    fila.classList.toggle("is-por-llegar", porLlegar);
    const via = document.createElement("span");
    via.className = "tramos__via";
    via.setAttribute("aria-hidden", "true");
    const parada = document.createElement("span");
    parada.className = t.actual ? "tramos__tren" : "tramos__parada";
    via.append(parada);
    if (t.actual) fila.setAttribute("aria-current", "location");
    const nombre = document.createElement("span");
    nombre.className = "tramos__nombre";
    const rotulo = document.createElement("span");
    rotulo.className = "tramos__rotulo";
    rotulo.textContent = t.id ? t.nombre : tr("tramos.antes");
    rotulo.title = rotulo.textContent;
    nombre.append(rotulo);
    const original = leerTramos(tramos).find((x) => x.id === t.id);
    if (original?.divisa) {
      const moneda = document.createElement("span");
      moneda.className = "tramos__moneda";
      moneda.textContent = original.divisa;
      moneda.title = tr("tramos.divisaDe", { nombre: t.nombre, divisa: nombreDe(original.divisa) });
      nombre.append(moneda);
    }
    if (t.caro) {
      const fuego = document.createElement("span");
      fuego.className = "tramos__caro";
      fuego.textContent = "🔥";
      fuego.title = tr("tramos.caro");
      nombre.append(fuego);
    }
    const cuando = document.createElement("span");
    cuando.className = "tramos__cuando";
    if (t.id) {
      const desde = nombreDia(t.desde, hoyIso).toLocaleLowerCase(localeActual());
      cuando.textContent = t.dias > 0
        ? tr("tramos.dias", { desde, dias: t.dias === 1 ? tr("tramos.dia1") : tr("tramos.diasN", { n: t.dias }) })
        : tr("tramos.aun", { desde });
    }
    const cifras = document.createElement("span");
    cifras.className = "tramos__cifras";
    const total = document.createElement("span");
    total.className = "tramos__total";
    total.textContent = t.to ? `${nf.format(t.total)} ${t.to}` : "";
    const dia = document.createElement(t.id ? "button" : "span");
    dia.className = "tramos__dia";
    dia.textContent = t.tope && t.alDia !== null ? tr("tramos.alDiaTope", { valor: nf.format(t.alDia), tope: nfEntero.format(t.tope) })
      : t.tope ? tr("tramos.soloTope", { tope: nfEntero.format(t.tope) })
        : t.alDia !== null ? tr("tramos.alDia", { valor: nf.format(t.alDia) }) : t.id ? tr("tramos.ponerTope") : "";
    if (t.id) {
      dia.type = "button";
      dia.classList.toggle("is-sin", !t.tope && t.alDia === null);
      dia.title = t.tope && t.alDia !== null ? textoTopeTramo(t) : tr("tramos.topeTitulo", { nombre: t.nombre, to: divisaDeTramos(t) });
      dia.addEventListener("click", () => editarTopeTramo(t, dia));
    }
    if (t.tono) {
      fila.dataset.tono = t.tono;
      fila.style.setProperty("--tope", Math.min(t.fraccion, 1));
      if (tramoConTope === t.id) fila.classList.add("is-con-tope");
    }
    cifras.append(total, dia);
    fila.append(via, nombre, cuando, cifras);
    if (t.id) {
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.className = "gastos__quitar historial__quitar";
      quitar.textContent = "✕";
      quitar.setAttribute("aria-label", tr("tramos.quitar", { nombre: t.nombre }));
      quitar.addEventListener("click", () => onQuitarTramo(t.id));
      fila.append(quitar);
    } else {
      fila.append(document.createElement("span"));
    }
    return fila;
  }));
  tramoNuevo = null;
  tramoConTope = null;
  el.tramosForm.title = tr("tramos.pista");
}

const divisaDeTramos = (t) => t.to ?? presupuesto?.to ?? el.to.value;

function textoTopeTramo(t) {
  const resto = nf.format(Math.abs(t.tope - t.alDia));
  return tr(t.alDia > t.tope ? "tramos.topePasas" : "tramos.topeSobra", { nombre: t.nombre, valor: nf.format(t.alDia), tope: nf.format(t.tope), resto, to: divisaDeTramos(t) });
}

// El tope se escribe ahí mismo, en el sitio de la cifra.
function editarTopeTramo(t, boton) {
  const campo = document.createElement("input");
  campo.type = "text";
  campo.inputMode = "decimal";
  campo.className = "tramos__tope";
  campo.value = t.tope ? nf.format(t.tope) : "";
  campo.placeholder = tr("tramos.topePista", { to: divisaDeTramos(t) });
  campo.setAttribute("aria-label", tr("tramos.topeAria", { nombre: t.nombre, to: divisaDeTramos(t) }));
  let hecho = false;
  const acabar = (guardar) => {
    if (hecho) return;
    hecho = true;
    const n = campo.value.trim() === "" ? null : evaluar(campo.value);
    if (guardar && (n === null || (Number.isFinite(n) && n >= 0))) onTopeTramo(t.id, n);
    else pintarTramos();
  };
  campo.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      acabar(true);
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      acabar(false);
    }
  });
  campo.addEventListener("blur", () => acabar(true));
  boton.replaceWith(campo);
  campo.focus();
  campo.select();
}

function onTopeTramo(id, tope) {
  const { tramos } = viajeActivo(viajes);
  const nuevos = topeTramo(tramos, id, tope);
  if (JSON.stringify(nuevos) === JSON.stringify(leerTramos(tramos))) return pintarTramos();
  viajes = cambiarViaje(viajes, viajes.activo, { tramos: nuevos });
  tramoConTope = id;
  guardarViajes();
  pintarGastos();
  el.tramosLista.querySelector(".is-con-tope .tramos__dia")?.focus();
}

// Con algo pendiente, cuánto suma. Si no hay nada, la invitación solo con
// presupuesto: es donde se nota.
const deEmpresa = () => viajeActivo(viajes).empresa ?? [];

function pintarEmpresa() {
  const lista = deEmpresa();
  el.gastosEmpresa.hidden = lista.length === 0;
  if (lista.length === 0) {
    cerrarEmpresa();
    return;
  }
  const reembolso = estadoReembolso(lista);
  const suma = (totales) => totales.map((t) => `${nf.format(t.total)} ${t.to}`).join(" + ");
  // En el botón, lo que aún te deben: lo ya pagado no es algo que esperes.
  const principal = (reembolso.debe.length ? reembolso.debe : sumarPorDivisa(lista))[0];
  el.gastosEmpresa.textContent = reembolso.todo ? tr("empresa.botonPagado") : tr("empresa.boton", { valor: nf.format(principal.total) });
  el.gastosEmpresa.title = tr(reembolso.todo ? "empresa.botonTituloPagado" : "empresa.botonTitulo", { n: lista.length });
  el.gastosEmpresa.classList.toggle("is-pagado", reembolso.todo);
  if (el.empresa.hidden) return;
  el.empresaTotal.textContent = reembolso.todo ? tr("empresa.saldada", { dia: fechaCorta(isoLocal(new Date(reembolso.cuando))) })
    : reembolso.pagado.length ? tr("empresa.debe", { debe: suma(reembolso.debe) })
    : suma(sumarPorDivisa(lista));
  el.empresaTotal.classList.toggle("is-pagado", reembolso.todo);
  el.empresaTodo.hidden = reembolso.todo;
  el.empresaTodo.title = tr("empresa.todoTitulo", { debe: suma(reembolso.debe) });
  // Al guardar, el popup vuelve a pintar la lista: que el foco siga en el mismo botón.
  const enFoco = document.activeElement?.closest?.("#empresa-lista [data-id]");
  const focoEn = enFoco && { id: enFoco.dataset.id, clase: document.activeElement.classList[0] };
  const dieta = cuentaDieta(lista, viajeActivo(viajes).dieta);
  const fueraDieta = new Set(dieta ? lista.filter((g) => g.categoria === "comida" && g.to === dieta.to && dieta.pasados.includes(isoLocal(new Date(g.cuando)))).map((g) => g.id) : []);
  el.empresaLista.replaceChildren(...lista.map((g, i) => {
    const concepto = g.concepto || tr("gastos.sinConcepto");
    const fila = document.createElement("li");
    fila.className = "pendientes__fila";
    fila.dataset.id = g.id;
    fila.classList.toggle("is-reembolsado", Boolean(g.reembolsado));
    fila.style.setProperty("--i", Math.min(i, 8));
    const que = document.createElement("span");
    que.className = "pendientes__que";
    que.textContent = `${emojiCategoria(g.categoria)} ${concepto}`;
    const cuanto = document.createElement("span");
    cuanto.className = "pendientes__cuanto";
    cuanto.textContent = `${fechaCorta(isoLocal(new Date(g.cuando)))} · ${nf.format(g.valor)} ${g.to}`;
    const pagado = document.createElement("button");
    pagado.type = "button";
    pagado.className = "empresa__pagado";
    pagado.textContent = "✓";
    pagado.setAttribute("aria-pressed", String(Boolean(g.reembolsado)));
    pagado.title = g.reembolsado ? tr("empresa.pagadoEl", { dia: fechaCorta(isoLocal(new Date(g.reembolsado))) }) : tr("empresa.marcar");
    pagado.setAttribute("aria-label", `${tr("empresa.marcar")}: ${concepto}`);
    pagado.addEventListener("click", () => onReembolsado([g.id], g.reembolsado ? null : Date.now()));
    const volver = document.createElement("button");
    volver.type = "button";
    volver.className = "gastos__quitar historial__quitar";
    volver.textContent = "↩";
    volver.title = tr("empresa.volverTitulo");
    volver.setAttribute("aria-label", tr("empresa.volver", { concepto }));
    volver.addEventListener("click", () => onSacarDeEmpresa(g.id));
    // Aquí es donde más falta hace: la empresa lo pide para pagarlo.
    const tique = document.createElement("button");
    tique.type = "button";
    tique.className = "gastos__quitar historial__quitar empresa__tique";
    tique.textContent = conTique.has(g.id) ? "🧾" : "📎";
    tique.title = tr(conTique.has(g.id) ? "tique.ver" : "tique.anadir");
    tique.setAttribute("aria-label", `${tique.title}: ${concepto}`);
    tique.addEventListener("click", () => (conTique.has(g.id) ? abrirTique(g) : elegirTique(g)));
    fila.append(que, cuanto, pagado, tique, volver);
    if (fueraDieta.has(g.id)) {
      fila.classList.add("is-pasa-dieta");
      cuanto.title = tr("dieta.fila");
    }
    return fila;
  }));
  pintarDieta();
  if (focoEn) el.empresaLista.querySelector(`[data-id="${CSS.escape(focoEn.id)}"] .${focoEn.clase}`)?.focus();
}

// La dieta: una columna por día con comidas de empresa, rellena hasta lo que
// gastaste y en rojo lo que pasa de la raya de la dieta.
function pintarDieta() {
  const dieta = cuentaDieta(deEmpresa(), viajeActivo(viajes).dieta);
  const editando = !el.dietaCampo.hidden;
  el.dietaLinea.hidden = editando;
  el.dietaPlatos.hidden = !dieta?.dias.length || editando;
  el.dietaLinea.classList.toggle("is-sin-tope", !dieta);
  el.dietaLinea.closest(".empresa__dieta").classList.toggle("is-sin-tope", !dieta);
  if (!dieta) {
    el.dietaTexto.textContent = tr("dieta.poner");
    el.dietaVeredicto.textContent = "";
    el.dietaLinea.title = tr("dieta.ponerTitulo");
    return;
  }
  const dinero = (n) => `${nf.format(n)} ${dieta.to}`;
  el.dietaTexto.textContent = tr("dieta.linea", { importe: dinero(dieta.importe) });
  el.dietaVeredicto.textContent = !dieta.dias.length ? tr("dieta.sinComidas")
    : dieta.exceso > 0 ? tr("dieta.fuera", { valor: nf.format(dieta.exceso) }) : tr("dieta.dentro");
  el.dietaVeredicto.dataset.tono = !dieta.dias.length ? "nada" : dieta.exceso > 0 ? "pasas" : "";
  const fechas = dieta.pasados.map((d) => fechaCorta(d)).join(", ");
  el.dietaLinea.title = [
    dieta.exceso > 0 ? tr(dieta.pasados.length === 1 ? "dieta.tituloPasasUno" : "dieta.tituloPasas", { n: dieta.pasados.length, fechas, valor: dinero(dieta.exceso) })
      : dieta.dias.length ? tr("dieta.tituloDentro") : "",
    dieta.sobra > 0 ? tr("dieta.tituloSobra", { valor: dinero(dieta.sobra) }) : "",
    tr("dieta.tituloSolo", { divisa: dieta.to }),
    tr("anual.cambiar"),
  ].filter(Boolean).join(". ");
  const escala = Math.max(dieta.importe, ...dieta.dias.map((d) => d.gastado));
  el.dietaPlatos.style.setProperty("--tope", (dieta.importe / escala).toFixed(4));
  el.dietaPlatos.replaceChildren(...dieta.dias.map((d, i) => {
    const dia = document.createElement("span");
    dia.className = "empresa__plato";
    dia.classList.toggle("is-pasa", d.exceso > 0);
    dia.style.setProperty("--lleno", (Math.max(0, d.gastado) / escala).toFixed(4));
    dia.style.setProperty("--corte", d.gastado > 0 ? Math.min(1, dieta.importe / d.gastado).toFixed(4) : 1);
    dia.style.setProperty("--i", Math.min(i, 20));
    dia.title = tr("dieta.dia", { dia: fechaCorta(d.dia), gastado: dinero(d.gastado), importe: dinero(dieta.importe) });
    return dia;
  }));
}

function editarDieta() {
  const dieta = leerDieta(viajeActivo(viajes).dieta);
  const divisa = dieta?.to ?? miDivisa();
  el.dietaCampo.hidden = false;
  el.dietaCampo.value = dieta ? nf.format(dieta.importe) : "";
  el.dietaCampo.placeholder = tr("dieta.pista", { divisa });
  el.dietaCampo.setAttribute("aria-label", tr("dieta.campo", { divisa }));
  pintarDieta();
  el.dietaCampo.focus();
  el.dietaCampo.select();
}

// Vacío la quita. Va con el viaje, que cada empresa y cada destino tiene la suya.
function guardarDieta() {
  if (el.dietaCampo.hidden) return;
  const texto = el.dietaCampo.value.trim();
  const habia = leerDieta(viajeActivo(viajes).dieta);
  const nueva = texto === "" ? null : leerDieta({ importe: leerImporte(texto), to: habia?.to ?? miDivisa() });
  if (texto !== "" && !nueva) {
    restartAnimation(el.dietaCampo, "is-mal");
    return;
  }
  el.dietaCampo.hidden = true;
  viajes = cambiarViaje(viajes, viajes.activo, { dieta: nueva ?? undefined });
  guardarViajes();
  pintarEmpresa();
  if (nueva && !habia) restartAnimation(el.dietaPlatos, "is-entra");
  el.dietaLinea.focus();
}

// Se marca y se desmarca con el mismo botón: si te equivocas, otro clic.
function onReembolsado(ids, cuando) {
  if (!ids.length) return;
  viajes = cambiarViaje(viajes, viajes.activo, { empresa: marcarReembolsado(deEmpresa(), ids, cuando) });
  guardarViajes();
  pintarEmpresa();
  if (cuando) restartAnimation(el.empresaTotal, "is-tic");
  // Con "Pagado" el botón se esconde: el foco, al de al lado.
  if (document.activeElement === document.body || el.empresaTodo.hidden) {
    const fila = ids.length === 1 && el.empresaLista.querySelector(`[data-id="${CSS.escape(ids[0])}"]`);
    (fila ? fila.querySelector(".empresa__pagado") : el.empresaCsv).focus();
  }
}

function abrirEmpresa() {
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.empresa.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.empresa.hidden = false;
  el.gastosEmpresa.setAttribute("aria-expanded", "true");
  pintarEmpresa();
  el.empresaCsv.focus();
}

function cerrarEmpresa() {
  if (el.empresa.hidden) return false;
  el.empresa.hidden = true;
  el.gastosEmpresa.setAttribute("aria-expanded", "false");
  return true;
}

function onPasarAEmpresa(id) {
  const indice = gastos.findIndex((g) => g.id === id);
  const r = pasarAEmpresa(gastos, deEmpresa(), id);
  if (!r) return;
  const gasto = gastos[indice];
  const fila = el.gastosLista.querySelector(`[data-id="${id}"]`);
  const pasar = () => {
    gastos = r.gastos;
    viajes = cambiarViaje(viajes, viajes.activo, { empresa: r.empresa });
    guardarViajes();
    pintarGastos();
    ofrecerDeshacer({ empresa: { gasto, indice } });
    (el.gastosLista.querySelector(".gastos__quitar") ?? el.gastosConcepto).focus();
  };
  if (sinMovimiento.matches || !fila) return pasar();
  fila.classList.remove("is-nueva");
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", pasar, { once: true });
}

function onSacarDeEmpresa(id) {
  const r = sacarDeEmpresa(gastos, deEmpresa(), id);
  if (!r) return;
  gastos = r.gastos;
  viajes = cambiarViaje(viajes, viajes.activo, { empresa: r.empresa });
  gastoNuevo = id;
  guardarViajes();
  pintarGastos();
  (el.empresaLista.querySelector(".gastos__quitar") ?? el.gastosEmpresa).focus();
}

function onCsvEmpresa() {
  descargarCsv(csvGastos(deEmpresa()), `${archivoGastos(viajeActivo(viajes).nombre)}-${tr("empresa.archivo")}`, el.empresaCsv);
}

function onImprimirEmpresa() {
  chrome.tabs.create({ url: `/paginas/nota.html?viaje=${encodeURIComponent(viajes.activo)}` });
}

function pintarBotonPendiente() {
  const { pendientes } = viajeActivo(viajes);
  const lista = leerPendientes(pendientes);
  const boton = el.gastosPendiente;
  boton.hidden = lista.length === 0 && !presupuesto;
  if (boton.hidden) return;
  const urgentes = tocaPagar(lista).length;
  boton.classList.toggle("is-vacio", lista.length === 0);
  boton.classList.toggle("is-urgente", urgentes > 0);
  if (lista.length === 0) {
    boton.textContent = tr("pendientes.invitar");
    boton.title = tr("pendientes.invitarTitulo");
  } else {
    const to = presupuesto?.to ?? sumarPorDivisa(lista)[0].to;
    boton.textContent = tr("pendientes.boton", { valor: nf.format(totalPendiente(lista, to)) });
    boton.title = urgentes ? tr("pendientes.botonUrgente", { urgentes, n: lista.length }) : tr("pendientes.botonTitulo", { n: lista.length });
  }
}

function pintarPendiente() {
  pintarBotonPendiente();
  if (!el.pendientes.hidden) pintarPendientes();
  pintarRetenido();
  pintarPorCobrarTodo();
}

// Vacío es solo el candado, y solo con el viaje en marcha: antes no hay fianza que valga.
function pintarBotonRetenido() {
  const lista = leerRetenciones(viajeActivo(viajes).retenciones);
  const boton = el.gastosRetenido;
  boton.hidden = lista.length === 0 && gastos.length === 0;
  if (boton.hidden) return;
  const atascadas = lista.filter((r) => retencionAtascada(r)).length;
  boton.classList.toggle("is-vacio", lista.length === 0);
  boton.classList.toggle("is-atascada", atascadas > 0);
  if (lista.length === 0) {
    boton.textContent = tr("retenciones.invitar");
    boton.title = tr("retenciones.invitarTitulo");
    return;
  }
  const to = presupuesto?.to ?? sumarPorDivisa(lista)[0].to;
  boton.textContent = tr("retenciones.boton", { valor: nf.format(totalRetenido(lista, to)) });
  boton.title = atascadas ? tr("retenciones.botonAtascada", { n: atascadas, dias: RETENCION_DIAS }) : tr("retenciones.botonTitulo", { n: lista.length });
}

function pintarRetenido() {
  pintarBotonRetenido();
  if (!el.retenciones.hidden) pintarRetenciones();
}

function textoDiasRetenida(r) {
  const dias = diasRetenida(r);
  if (retencionAtascada(r)) return tr("retenciones.reclamar", { n: dias });
  if (dias === 0) return tr("retenciones.hoy");
  return dias === 1 ? tr("retenciones.ayer") : tr("retenciones.dias", { n: dias });
}

function pintarRetenciones() {
  const lista = leerRetenciones(viajeActivo(viajes).retenciones);
  el.retencionesDivisa.textContent = el.from.value;
  el.retencionesNota.textContent = tr("retenciones.nota", { dias: RETENCION_DIAS });
  el.retencionesLista.replaceChildren(...lista.map((r, i) => {
    const fila = document.createElement("li");
    fila.className = "pendientes__fila retenciones__fila";
    fila.style.setProperty("--i", i);
    fila.dataset.id = r.id;
    if (r.id === retencionNueva) fila.classList.add("is-nueva");
    const nombre = r.concepto || tr("gastos.sinConcepto");
    const que = document.createElement("span");
    que.className = "pendientes__que";
    que.textContent = `🔒 ${nombre}`;
    const cuanto = document.createElement("span");
    cuanto.className = "pendientes__cuanto";
    cuanto.textContent = r.from === r.to ? `${nf.format(r.valor)} ${r.to}` : `${nf.format(r.cantidad)} ${r.from} ≈ ${nf.format(r.valor)} ${r.to}`;
    const dias = document.createElement("span");
    dias.className = "retenciones__dias";
    dias.classList.toggle("is-atascada", retencionAtascada(r));
    dias.textContent = textoDiasRetenida(r);
    const liberar = document.createElement("button");
    liberar.type = "button";
    liberar.className = "gente__saldar retenciones__liberar";
    liberar.textContent = tr("retenciones.liberar");
    liberar.title = tr("retenciones.liberarTitulo");
    liberar.addEventListener("click", () => onLiberarRetencion(r.id));
    const cobrar = document.createElement("button");
    cobrar.type = "button";
    cobrar.className = "gente__saldar retenciones__cobrar";
    cobrar.textContent = tr("retenciones.cobrar");
    cobrar.title = tr("retenciones.cobrarTitulo");
    cobrar.addEventListener("click", () => onCobrarRetencion(r.id));
    fila.append(que, cuanto, dias, liberar, cobrar);
    return fila;
  }));
  retencionNueva = null;
}

function abrirRetenciones() {
  cerrarViajes();
  cerrarPendientes();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarCajero();
  cerrarTramos();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.retenciones.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.retencionesConcepto.value = "";
  el.retencionesCantidad.value = "";
  el.retenciones.hidden = false;
  el.gastosRetenido.setAttribute("aria-expanded", "true");
  pintarRetenciones();
  el.retencionesConcepto.focus();
}

function cerrarRetenciones() {
  if (el.retenciones.hidden) return false;
  el.retenciones.hidden = true;
  el.gastosRetenido.setAttribute("aria-expanded", "false");
  return true;
}

// Como lo pendiente: en la divisa del presupuesto, y la cantidad en la de arriba.
function onApuntarRetencion(event) {
  event.preventDefault();
  const from = el.from.value;
  const to = presupuesto?.to ?? el.to.value;
  const cantidad = leerImporte(el.retencionesCantidad.value);
  if (!(cantidad > 0)) {
    restartAnimation(el.retencionesCantidad, "is-mal");
    el.retencionesCantidad.focus();
    return;
  }
  const tasa = from === to ? null : tasaDeHoy(from, to);
  if (!tasa) {
    el.retencionesCantidad.title = tr("retenciones.sinTasa", { from, to });
    restartAnimation(el.retencionesCantidad, "is-mal");
    return;
  }
  const retencion = crearRetencion({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from, to, cantidad, valor: cantidad * tasa, concepto: el.retencionesConcepto.value, cuando: Date.now(),
  });
  if (!retencion) return;
  viajes = cambiarViaje(viajes, viajes.activo, { retenciones: apuntarRetencion(viajeActivo(viajes).retenciones, retencion) });
  retencionNueva = retencion.id;
  el.retencionesConcepto.value = "";
  el.retencionesCantidad.value = "";
  el.retencionesCantidad.title = "";
  guardarViajes();
  pintarGastos();
  el.retencionesConcepto.focus();
}

function onLiberarRetencion(id) {
  const retenciones = leerRetenciones(viajeActivo(viajes).retenciones);
  const era = retenciones.find((r) => r.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { retenciones: quitarRetencion(retenciones, id) });
  guardarViajes();
  pintarGastos();
  if (era) {
    ofrecerSuelto(era.concepto || tr("gastos.sinConcepto"), el.retencionesLista,
      () => devolverAlViaje("retenciones", leerRetenciones, era, retenciones.indexOf(era), { max: RETENCIONES_MAX }, el.retencionesLista));
  }
  (el.retencionesLista.querySelector(".gente__saldar") ?? el.retencionesConcepto).focus();
}

function onCobrarRetencion(id) {
  const retenciones = leerRetenciones(viajeActivo(viajes).retenciones);
  const retencion = retenciones.find((r) => r.id === id);
  if (!retencion) return;
  const gasto = cobrarRetencion(retencion, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: tasaDeHoy(retencion.from, retencion.to),
    comision,
  });
  if (!gasto) return;
  viajes = cambiarViaje(viajes, viajes.activo, { retenciones: quitarRetencion(retenciones, id) });
  gastos = apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
  (el.retencionesLista.querySelector(".gente__saldar") ?? el.retencionesConcepto).focus();
}

function pintarVence(chip, vence) {
  chip.dataset.tono = vence ? tonoVence(vence) : "sin";
  chip.firstChild.textContent = `📅 ${vence ? textoVence(vence) : tr("pendientes.ponerFecha")}`;
}

function pintarPendientes() {
  const lista = pendientesPorFecha(viajeActivo(viajes).pendientes);
  el.pendientesDivisa.textContent = el.from.value;
  el.pendientesLista.replaceChildren(...lista.map((p, i) => {
    const fila = document.createElement("li");
    fila.className = "pendientes__fila";
    fila.style.setProperty("--i", i);
    fila.dataset.id = p.id;
    if (p.id === pendienteNuevo) fila.classList.add("is-nueva");
    const que = document.createElement("span");
    que.className = "pendientes__que";
    que.textContent = `${emojiCategoria(p.categoria)} ${p.concepto || tr("gastos.sinConcepto")}`;
    const cuanto = document.createElement("span");
    cuanto.className = "pendientes__cuanto";
    cuanto.textContent = p.from === p.to ? `${nf.format(p.valor)} ${p.to}` : `${nf.format(p.cantidad)} ${p.from} ≈ ${nf.format(p.valor)} ${p.to}`;
    const vence = document.createElement("label");
    vence.className = "pendientes__vence";
    vence.append(document.createElement("span"));
    const campo = document.createElement("input");
    campo.type = "date";
    campo.value = p.vence ?? "";
    campo.setAttribute("aria-label", tr("pendientes.cambiarFecha", { concepto: p.concepto || tr("gastos.sinConcepto") }));
    campo.addEventListener("change", () => onCambiarVence(p.id, campo.value, vence));
    vence.append(campo);
    pintarVence(vence, p.vence);
    const pagar = document.createElement("button");
    pagar.type = "button";
    pagar.className = "gente__saldar";
    pagar.textContent = tr("pendientes.pagar");
    pagar.title = tr("pendientes.pagarTitulo");
    pagar.addEventListener("click", () => onPagarPendiente(p.id));
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("pendientes.quitar", { concepto: p.concepto || tr("gastos.sinConcepto") }));
    quitar.addEventListener("click", () => onQuitarPendiente(p.id));
    fila.append(que, cuanto, vence, pagar, quitar);
    return fila;
  }));
  pendienteNuevo = null;
  pintarRiesgoPendientes();
}

// El ± sale de la franja del gráfico, si la hay y es de este par.
function pintarRiesgoPendientes() {
  const from = el.from.value;
  const to = el.to.value;
  const pct = abanico && parDeLaSerie === `${from}-${to}` ? abanico.pct : null;
  const r = textoExposicion(exposicionPendientes(viajeActivo(viajes).pendientes, { from, to, rate, pct }));
  el.pendientesRiesgo.hidden = !r;
  if (!r) return;
  el.pendientesHoy.textContent = r.hoy;
  el.pendientesBaila.textContent = r.baila;
  el.pendientesBaila.hidden = !r.baila;
}

function abrirPendientes() {
  cerrarViajes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarCajero();
  cerrarTramos();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.pendientes.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.pendientesConcepto.value = "";
  el.pendientesCantidad.value = "";
  el.pendientesVence.value = "";
  el.pendientesVence.min = hoy();
  el.pendientes.hidden = false;
  el.gastosPendiente.setAttribute("aria-expanded", "true");
  pintarPendientes();
  el.pendientesConcepto.focus();
}

function cerrarPendientes() {
  if (el.pendientes.hidden) return false;
  el.pendientes.hidden = true;
  el.gastosPendiente.setAttribute("aria-expanded", "false");
  return true;
}

// En la divisa del presupuesto, que es donde cuenta; sin él, en la de abajo.
// En la misma de arriba no, igual que un gasto: no hay nada que convertir.
function onApuntarPendiente(event) {
  event.preventDefault();
  const from = el.from.value;
  const to = presupuesto?.to ?? el.to.value;
  const cantidad = leerImporte(el.pendientesCantidad.value);
  if (!(cantidad > 0)) {
    restartAnimation(el.pendientesCantidad, "is-mal");
    el.pendientesCantidad.focus();
    return;
  }
  const tasa = from === to ? null : tasaDeHoy(from, to);
  if (!tasa) {
    el.pendientesCantidad.title = tr("pendientes.sinTasa", { from, to });
    restartAnimation(el.pendientesCantidad, "is-mal");
    return;
  }
  const pendiente = crearPendiente({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from, to, cantidad, valor: cantidad * tasa, concepto: el.pendientesConcepto.value, cuando: Date.now(), vence: el.pendientesVence.value,
  });
  if (!pendiente) return;
  const { pendientes } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { pendientes: apuntarPendiente(pendientes, pendiente) });
  pendienteNuevo = pendiente.id;
  el.pendientesConcepto.value = "";
  el.pendientesCantidad.value = "";
  el.pendientesVence.value = "";
  el.pendientesCantidad.title = "";
  guardarViajes();
  pintarGastos();
  el.pendientesConcepto.focus();
}

// Sin repintar la lista: al escribir la fecha a mano salta un change por cada
// número, y repintando perderías el campo a medias.
function onCambiarVence(id, valor, chip) {
  const { pendientes } = viajeActivo(viajes);
  viajes = cambiarViaje(viajes, viajes.activo, { pendientes: cambiarVence(pendientes, id, valor) });
  guardarViajes();
  pintarVence(chip, valor || null);
  pintarBotonPendiente();
}

function onQuitarPendiente(id) {
  const pendientes = leerPendientes(viajeActivo(viajes).pendientes);
  const era = pendientes.find((p) => p.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { pendientes: quitarPendiente(pendientes, id) });
  guardarViajes();
  pintarGastos();
  if (era) {
    ofrecerSuelto(era.concepto || tr("gastos.sinConcepto"), el.pendientesLista,
      () => devolverAlViaje("pendientes", leerPendientes, era, pendientes.indexOf(era), { max: PENDIENTES_MAX }, el.pendientesLista));
  }
  (el.pendientesLista.querySelector(".gente__saldar") ?? el.pendientesConcepto).focus();
}

// Pasa a la lista como uno recién apuntado, con la tasa y la comisión de ahora.
function onPagarPendiente(id) {
  const { pendientes } = viajeActivo(viajes);
  const pendiente = leerPendientes(pendientes).find((p) => p.id === id);
  if (!pendiente) return;
  const gasto = alCambioDelCajero(pagarPendiente(pendiente, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: tasaDeHoy(pendiente.from, pendiente.to),
    comision,
  }), cajero);
  if (!gasto) return;
  viajes = cambiarViaje(viajes, viajes.activo, { pendientes: quitarPendiente(pendientes, id) });
  gastos = apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
  (el.pendientesLista.querySelector(".gente__saldar") ?? el.pendientesConcepto).focus();
}

// Sin nada no sale: se llega desde el tax free o con Ctrl+K.
function pintarBotonPorCobrar() {
  const lista = leerPorCobrar(viajeActivo(viajes).porCobrar);
  const boton = el.gastosPorCobrar;
  boton.hidden = lista.length === 0;
  if (boton.hidden) return;
  const pasados = lista.filter((c) => c.vence && c.vence < hoy()).length;
  boton.classList.toggle("is-pasado", pasados > 0);
  const to = presupuesto?.to ?? sumarPorDivisa(lista)[0].to;
  boton.textContent = tr("porCobrar.boton", { valor: nf.format(totalPorCobrar(lista, to)) });
  boton.title = pasados ? tr("porCobrar.botonPasado", { n: pasados }) : tr("porCobrar.botonTitulo", { n: lista.length });
}

function pintarPorCobrarTodo() {
  pintarBotonPorCobrar();
  if (!el.porCobrar.hidden) pintarPorCobrar();
}

function pintarLlega(chip, vence) {
  chip.dataset.tono = vence ? tonoVence(vence) : "sin";
  chip.firstChild.textContent = `📅 ${vence ? textoVence(vence) : tr("porCobrar.ponerFecha")}`;
}

function pintarPorCobrar() {
  const lista = porCobrarPorFecha(viajeActivo(viajes).porCobrar);
  el.porCobrarDivisa.textContent = porCobrarPuesto?.from ?? el.from.value;
  el.porCobrarLista.replaceChildren(...lista.map((c, i) => {
    const nombre = c.concepto || tr("gastos.sinConcepto");
    const fila = document.createElement("li");
    fila.className = "pendientes__fila porcobrar__fila";
    fila.style.setProperty("--i", i);
    fila.dataset.id = c.id;
    if (c.id === porCobrarNuevo) fila.classList.add("is-nueva");
    const que = document.createElement("span");
    que.className = "pendientes__que";
    que.textContent = `💶 ${nombre}`;
    const cuanto = document.createElement("span");
    cuanto.className = "pendientes__cuanto";
    cuanto.textContent = c.from === c.to ? `${nf.format(c.valor)} ${c.to}` : `${nf.format(c.cantidad)} ${c.from} ≈ ${nf.format(c.valor)} ${c.to}`;
    const llega = document.createElement("label");
    llega.className = "pendientes__vence";
    llega.append(document.createElement("span"));
    const campo = document.createElement("input");
    campo.type = "date";
    campo.value = c.vence ?? "";
    campo.setAttribute("aria-label", tr("porCobrar.cambiarFecha", { concepto: nombre }));
    campo.addEventListener("change", () => onCambiarLlega(c.id, campo.value, llega));
    llega.append(campo);
    pintarLlega(llega, c.vence);
    const cobrar = document.createElement("button");
    cobrar.type = "button";
    cobrar.className = "gente__saldar";
    cobrar.textContent = tr("porCobrar.cobrar");
    cobrar.title = tr("porCobrar.cobrarTitulo");
    cobrar.addEventListener("click", () => onCobrarPorCobrar(c.id));
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("porCobrar.quitar", { concepto: nombre }));
    quitar.addEventListener("click", () => onQuitarPorCobrar(c.id));
    fila.append(que, cuanto, llega, cobrar, quitar);
    return fila;
  }));
  porCobrarNuevo = null;
}

function abrirPorCobrar(puesto = null) {
  cerrarViajes();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarCajero();
  cerrarTramos();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  porCobrarPuesto = puesto;
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.porCobrar.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.porCobrarConcepto.value = puesto?.concepto ?? "";
  el.porCobrarCantidad.value = puesto ? nf.format(puesto.cantidad) : "";
  el.porCobrarVence.value = "";
  el.porCobrarVence.min = hoy();
  el.porCobrar.hidden = false;
  el.gastosPorCobrar.setAttribute("aria-expanded", "true");
  pintarPorCobrar();
  (puesto ? el.porCobrarVence : el.porCobrarConcepto).focus();
}

function cerrarPorCobrar() {
  if (el.porCobrar.hidden) return false;
  el.porCobrar.hidden = true;
  porCobrarPuesto = null;
  el.gastosPorCobrar.setAttribute("aria-expanded", "false");
  return true;
}

// El tax free ya sabe lo que vale en tu divisa: si lo dejas como venía, uso esa
// tasa y no hace falta tener arriba la divisa de allí.
function onApuntarPorCobrar(event) {
  event.preventDefault();
  const from = porCobrarPuesto?.from ?? el.from.value;
  const to = presupuesto?.to ?? porCobrarPuesto?.to ?? el.to.value;
  const cantidad = leerImporte(el.porCobrarCantidad.value);
  if (!(cantidad > 0)) {
    restartAnimation(el.porCobrarCantidad, "is-mal");
    el.porCobrarCantidad.focus();
    return;
  }
  const puesta = porCobrarPuesto?.to === to && porCobrarPuesto.cantidad > 0 ? porCobrarPuesto.valor / porCobrarPuesto.cantidad : null;
  const tasa = from === to ? 1 : tasaDeHoy(from, to) ?? puesta;
  if (!tasa) {
    el.porCobrarCantidad.title = tr("porCobrar.sinTasa", { from, to });
    restartAnimation(el.porCobrarCantidad, "is-mal");
    return;
  }
  const cobro = crearPorCobrar({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from, to, cantidad, valor: cantidad * tasa, concepto: el.porCobrarConcepto.value, cuando: Date.now(), vence: el.porCobrarVence.value,
  });
  if (!cobro) return;
  viajes = cambiarViaje(viajes, viajes.activo, { porCobrar: apuntarPorCobrar(viajeActivo(viajes).porCobrar, cobro) });
  porCobrarNuevo = cobro.id;
  porCobrarPuesto = null;
  el.porCobrarConcepto.value = "";
  el.porCobrarCantidad.value = "";
  el.porCobrarVence.value = "";
  el.porCobrarCantidad.title = "";
  guardarViajes();
  pintarGastos();
  el.porCobrarConcepto.focus();
}

function onCambiarLlega(id, valor, chip) {
  const lista = leerPorCobrar(viajeActivo(viajes).porCobrar).map(({ vence, ...c }) => {
    const dia = c.id === id ? valor : vence;
    return dia ? { ...c, vence: dia } : c;
  });
  viajes = cambiarViaje(viajes, viajes.activo, { porCobrar: leerPorCobrar(lista) });
  guardarViajes();
  pintarLlega(chip, valor || null);
  pintarBotonPorCobrar();
}

function onQuitarPorCobrar(id) {
  const lista = leerPorCobrar(viajeActivo(viajes).porCobrar);
  const era = lista.find((c) => c.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { porCobrar: quitarPorCobrar(lista, id) });
  guardarViajes();
  pintarGastos();
  if (era) {
    ofrecerSuelto(era.concepto || tr("gastos.sinConcepto"), el.porCobrarLista,
      () => devolverAlViaje("porCobrar", leerPorCobrar, era, lista.indexOf(era), { max: POR_COBRAR_MAX }, el.porCobrarLista));
  }
  (el.porCobrarLista.querySelector(".gente__saldar") ?? el.porCobrarConcepto).focus();
}

function onCobrarPorCobrar(id) {
  const lista = leerPorCobrar(viajeActivo(viajes).porCobrar);
  const cobro = lista.find((c) => c.id === id);
  if (!cobro) return;
  const devolucion = cobrarPorCobrar(cobro, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: cobro.from === cobro.to ? 1 : tasaDeHoy(cobro.from, cobro.to),
  });
  if (!devolucion) return;
  viajes = cambiarViaje(viajes, viajes.activo, { porCobrar: quitarPorCobrar(lista, id) });
  gastos = apuntarGasto(gastos, devolucion);
  sonar("moneda");
  gastoNuevo = devolucion.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== devolucion.categoria) filtroCategoria = null;
  dejarVerGasto(devolucion);
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
  (el.porCobrarLista.querySelector(".gente__saldar") ?? el.porCobrarConcepto).focus();
}

// Desde la pastilla del tax free: el primero que llega al mínimo, ya puesto.
function onTaxFreeACobrar() {
  const d = taxFree(gastos).find((x) => x.tuya);
  if (!d) return;
  abrirPorCobrar({ concepto: tr("porCobrar.concepto").replace("…", ""), from: d.divisa, to: d.tuya.to, cantidad: d.devolucion, valor: d.tuya.valor });
}

// La lista de lo que quieres comprar. Lo de tu divisa sale con la tasa de
// cada momento: hasta que lo compras no hay nada fijo. Si arriba tienes otro
// par, tiro de las tasas de todas hacia tu divisa, una petición al día.
const tasasPlaneadas = new Map();
const tasaParaPlaneada = (from, to) => (from === to ? 1 : tasaDeHoy(from, to) ?? tasasPlaneadas.get(to)?.[from] ?? null);
const tasaPlaneada = (c) => tasaParaPlaneada(c.from, c.to);
const divisaPlaneadas = (lista) => presupuesto?.to ?? lista[0]?.to ?? el.to.value;

async function cargarTasasPlaneadas(lista) {
  const faltan = new Set([...lista.map((c) => c.to), divisaPlaneadas(lista)].filter((to) => !tasasPlaneadas.has(to)));
  if (faltan.size === 0) return;
  for (const to of faltan) tasasPlaneadas.set(to, null);
  for (const to of faltan) tasasPlaneadas.set(to, await tasasHacia(to));
  pintarPlaneada();
}

function pintarBotonPlaneadas() {
  const lista = leerPlaneadas(viajeActivo(viajes).planeadas);
  const regalos = cuentaRegalos(viajeActivo(viajes).regalos, gastos);
  const boton = el.gastosPlaneadas;
  boton.hidden = lista.length === 0 && !presupuesto && !regalos;
  if (boton.hidden) return;
  if (lista.length) cargarTasasPlaneadas(lista);
  boton.classList.toggle("is-vacio", lista.length === 0 && !regalos?.faltan.length);
  // Sin compras, lo que dice el botón son los regalos que faltan.
  if (lista.length === 0 && regalos?.faltan.length) {
    const n = regalos.faltan.length;
    boton.textContent = n === 1 ? tr("regalos.botonUno") : tr("regalos.boton", { n });
    boton.title = tr("regalos.botonTitulo", { resumen: resumenRegalos(regalos) });
    return;
  }
  if (lista.length === 0) {
    boton.textContent = tr("planeadas.invitar");
    boton.title = tr("planeadas.invitarTitulo");
    return;
  }
  const to = divisaPlaneadas(lista);
  const { total } = valorPlaneadas(lista.map((c) => ({ ...c, to })), tasaParaPlaneada);
  const valor = `${nfEntero.format(total)} ${to}`;
  boton.textContent = tr("planeadas.boton", { n: lista.length, valor });
  boton.title = tr("planeadas.botonTitulo", { n: lista.length, valor });
}

function pintarPlaneada() {
  pintarBotonPlaneadas();
  if (!el.planeadas.hidden) pintarPlaneadas();
}

function crearFilaPlaneada(c, i) {
  const concepto = c.concepto || tr("gastos.sinConcepto");
  const fila = document.createElement("li");
  fila.className = "pendientes__fila planeadas__fila";
  fila.dataset.id = c.id;
  fila.style.setProperty("--i", i);
  if (c.id === planeadaNueva) fila.classList.add("is-nueva");
  const que = document.createElement("span");
  que.className = "pendientes__que";
  que.textContent = `🛍️ ${concepto}`;
  const cuanto = document.createElement("span");
  cuanto.className = "pendientes__cuanto";
  const tasa = tasaPlaneada(c);
  const valor = tasa ? c.cantidad * tasa : null;
  cuanto.textContent = c.from === c.to || !valor
    ? `${nf.format(c.cantidad)} ${c.from}`
    : `${nf.format(c.cantidad)} ${c.from} ≈ ${nf.format(valor)} ${c.to}`;
  if (valor && c.from !== c.to) cuanto.title = tr("planeadas.hoy", { valor: `${nf.format(valor)} ${c.to}` });
  fila.append(que, cuanto);
  const tax = valor ? taxFreePlaneada(c, valor) : null;
  if (tax) {
    const chip = document.createElement("span");
    chip.className = "planeadas__tax";
    chip.classList.toggle("is-cerca", !tax.pasa);
    if (tax.pasa) chip.title = tr("planeadas.taxTitulo");
    chip.textContent = tax.pasa
      ? tr("planeadas.tax", { valor: `${nf.format(tax.devolucion)} ${tax.to}` })
      : tr("planeadas.taxFalta", { falta: `${nfEntero.format(Math.ceil(tax.falta))} ${tax.from}` });
    fila.append(chip);
  }
  const comprar = document.createElement("button");
  comprar.type = "button";
  comprar.className = "gente__saldar";
  comprar.textContent = tr("planeadas.comprar");
  comprar.title = tr("planeadas.comprarTitulo");
  comprar.addEventListener("click", () => onComprarPlaneada(c.id, fila));
  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "gastos__quitar historial__quitar";
  quitar.textContent = "✕";
  quitar.setAttribute("aria-label", tr("planeadas.quitar", { concepto }));
  quitar.addEventListener("click", () => onQuitarPlaneada(c.id));
  fila.append(comprar, quitar);
  return fila;
}

// Los regalos, debajo de las compras: a quién, hasta cuánto y lo que costó.
const listaY = (nombres) => new Intl.ListFormat(localeActual(), { type: "conjunction" }).format(nombres);

function resumenRegalos(c) {
  const partes = [c.faltan.length ? tr(c.faltan.length === 1 ? "regalos.faltaUno" : "regalos.faltan", { nombres: listaY(c.faltan) }) : tr("regalos.todos")];
  if (c.queda !== null && c.faltan.length) partes.push(tr("regalos.queda", { valor: `${nf.format(c.queda)} ${c.to}` }));
  return partes.join(" · ");
}

const divisaRegalos = () => presupuesto?.to ?? el.to.value;

function pintarRegalos() {
  const c = cuentaRegalos(viajeActivo(viajes).regalos, gastos);
  el.regalosDivisa.textContent = divisaRegalos();
  el.regalosResumen.textContent = c ? resumenRegalos(c) : "";
  el.regalosResumen.title = el.regalosResumen.textContent;
  el.regalosResumen.classList.toggle("is-todos", Boolean(c && !c.faltan.length));
  el.regalosLista.replaceChildren(...(c?.filas ?? []).map((r, i) => {
    const fila = document.createElement("li");
    fila.className = "pendientes__fila regalos__fila";
    fila.dataset.id = r.id;
    fila.style.setProperty("--i", Math.min(i, 8));
    fila.classList.toggle("is-comprado", r.comprado);
    fila.classList.toggle("is-pasa", r.pasa);
    if (r.id === regaloNuevo) fila.classList.add("is-nueva");
    const que = document.createElement("span");
    que.className = "pendientes__que";
    que.textContent = `🎁 ${r.para}`;
    const cuanto = document.createElement("span");
    cuanto.className = "pendientes__cuanto";
    const dinero = (n) => `${nf.format(n)} ${r.to}`;
    cuanto.textContent = r.comprado ? (r.tope ? tr("regalos.de", { gastado: nf.format(r.gastado), tope: dinero(r.tope) }) : dinero(r.gastado))
      : r.tope ? tr("regalos.hasta", { valor: dinero(r.tope) }) : tr("regalos.sinTope");
    if (r.pasa) cuanto.title = tr("regalos.pasa", { valor: dinero(r.gastado - r.tope) });
    fila.append(que, cuanto);
    if (r.comprado) {
      const hecho = document.createElement("span");
      hecho.className = "regalos__hecho";
      hecho.setAttribute("aria-hidden", "true");
      hecho.textContent = "✓";
      fila.append(hecho);
    } else {
      // Lo que costó, en la divisa de arriba, que es la de la tienda.
      const precio = document.createElement("input");
      precio.className = "gastos__concepto regalos__precio";
      precio.type = "text";
      precio.inputMode = "decimal";
      precio.autocomplete = "off";
      precio.spellcheck = false;
      precio.placeholder = tr("regalos.precio", { divisa: el.from.value });
      precio.setAttribute("aria-label", tr("regalos.precioAria", { para: r.para, divisa: el.from.value }));
      const comprar = document.createElement("button");
      comprar.type = "button";
      comprar.className = "gente__saldar regalos__comprar";
      comprar.textContent = "✓";
      comprar.title = tr("regalos.comprar");
      comprar.setAttribute("aria-label", `${tr("regalos.comprar")}: ${r.para}`);
      comprar.addEventListener("click", () => onComprarRegalo(r.id, precio));
      precio.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        onComprarRegalo(r.id, precio);
      });
      precio.addEventListener("animationend", () => precio.classList.remove("is-mal"));
      fila.append(precio, comprar);
    }
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "gastos__quitar historial__quitar";
    quitar.textContent = "✕";
    quitar.setAttribute("aria-label", tr("regalos.quitar", { para: r.para }));
    quitar.addEventListener("click", () => onQuitarRegalo(r.id));
    fila.append(quitar);
    return fila;
  }));
  regaloNuevo = null;
}

let regaloNuevo = null;

function onApuntarRegalo(event) {
  event.preventDefault();
  const texto = el.regalosTope.value.trim();
  const tope = texto === "" ? null : leerImporte(texto);
  if (texto !== "" && !(tope > 0)) {
    restartAnimation(el.regalosTope, "is-mal");
    el.regalosTope.focus();
    return;
  }
  const nuevo = { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, para: el.regalosPara.value, tope, to: divisaRegalos() };
  const lista = apuntarRegalo(viajeActivo(viajes).regalos, nuevo);
  if (!lista) {
    if (el.regalosPara.value.trim()) mostrarFlash([tr("regalos.repetido", { para: el.regalosPara.value.trim() })], 2000);
    restartAnimation(el.regalosPara, "is-mal");
    el.regalosPara.focus();
    return;
  }
  viajes = cambiarViaje(viajes, viajes.activo, { regalos: lista });
  regaloNuevo = nuevo.id;
  el.regalosPara.value = "";
  el.regalosTope.value = "";
  guardarViajes();
  pintarPlaneada();
  el.regalosPara.focus();
}

// Con la tasa de hoy y tu comisión, como al comprar algo de la lista de arriba.
function onComprarRegalo(id, campo) {
  const regalo = leerRegalos(viajeActivo(viajes).regalos).find((r) => r.id === id);
  const cantidad = leerImporte(campo.value);
  if (!regalo) return;
  if (!(cantidad > 0)) {
    restartAnimation(campo, "is-mal");
    campo.focus();
    return;
  }
  const planeada = crearPlaneada({ id: "regalo", from: el.from.value, to: regalo.to ?? divisaRegalos(), cantidad, concepto: tr("regalos.concepto", { para: regalo.para }), cuando: Date.now() });
  const gasto = planeada && comprarPlaneada(planeada, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: tasaPlaneada(planeada),
    comision,
  });
  if (!gasto) {
    mostrarFlash([tr("planeadas.sinTasa", { from: planeada?.from ?? el.from.value, to: planeada?.to ?? divisaRegalos() })], 2600);
    return;
  }
  gastos = apuntarGasto(gastos, gasto);
  viajes = cambiarViaje(viajes, viajes.activo, { regalos: regaloComprado(viajeActivo(viajes).regalos, id, gasto.id) });
  sonar("moneda");
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
  mostrarFlash([tr("regalos.comprado", { para: regalo.para })], 2200);
  const fila = el.regalosLista.querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (fila) restartAnimation(fila, "is-envuelto");
  (el.regalosLista.querySelector(".regalos__precio") ?? el.regalosPara).focus();
}

function onQuitarRegalo(id) {
  const regalos = leerRegalos(viajeActivo(viajes).regalos);
  const era = regalos.find((r) => r.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { regalos: quitarRegalo(regalos, id) });
  guardarViajes();
  pintarPlaneada();
  if (era) {
    ofrecerSuelto(era.para, el.regalosLista,
      () => devolverAlViaje("regalos", leerRegalos, era, regalos.indexOf(era), { max: REGALOS_MAX }, el.regalosLista));
  }
  (el.regalosLista.querySelector(".regalos__precio") ?? el.regalosPara).focus();
}

// Lo que pesan las compras contra la maleta facturada de vuelta.
const nfKg = formatoNumero({ maximumFractionDigits: 1 });

function pintarPeso() {
  const equipaje = viajeActivo(viajes).equipaje;
  const p = pesoMaleta(equipaje, gastos);
  const kg = (n) => nfKg.format(n);
  let texto = tr("peso.invitar");
  if (p && !p.limite) texto = tr("peso.solo", { compras: kg(p.compras) });
  else if (p && p.total == null) texto = tr("peso.sinIda", { nombre: p.nombre, limite: p.limite, compras: kg(p.compras) });
  else if (p) texto = `${tr("peso.linea", { nombre: p.nombre, limite: p.limite, ida: kg(p.ida), compras: kg(p.compras), total: kg(p.total) })} · ${tr(p.queda < 0 ? "peso.pasa" : "peso.queda", { kg: kg(Math.abs(p.queda)) })}`;
  el.pesoLinea.textContent = texto;
  el.pesoLinea.title = p?.n ? tr("peso.titulo", { n: p.n, sinSaber: p.sinSaber }) : tr("peso.tituloSin");
  el.pesoLinea.classList.toggle("is-pasa", p?.queda < 0);
  el.pesoLinea.classList.toggle("is-justo", p?.queda >= 0 && p.queda < 1);
  el.pesoLinea.setAttribute("aria-expanded", String(!el.pesoForm.hidden));
  el.pesoBarra.hidden = p?.total == null;
  if (p?.total != null) {
    // La escala llega al tope de lo que se factura, que es donde dejan de dejarte.
    const fondo = Math.max(p.limite, p.total) * 1.1;
    el.pesoBarra.style.setProperty("--ida", `${(p.ida / fondo) * 100}%`);
    el.pesoBarra.style.setProperty("--compras", `${(p.compras / fondo) * 100}%`);
    el.pesoBarra.style.setProperty("--limite", `${(p.limite / fondo) * 100}%`);
    // Lo de las compras que ya no cabe, en rojo: dónde empieza, sobre su propio ancho.
    el.pesoBarra.style.setProperty("--hasta-limite", `${p.compras ? (Math.max(0, p.limite - p.ida) / p.compras) * 100 : 0}%`);
    el.pesoBarra.classList.toggle("is-pasa", p.queda < 0);
  }
}

function onEditarPeso() {
  const abrir = el.pesoForm.hidden;
  el.pesoForm.hidden = !abrir;
  if (abrir) {
    const e = leerEquipaje(viajeActivo(viajes).equipaje);
    el.pesoCampo.value = e ? `${CABINAS[e.aerolinea][0]}${e.kg != null ? ` ${nfKg.format(e.kg)}` : ""}` : "";
    el.pesoCampo.focus();
  }
  pintarPeso();
}

function onGuardarPeso(event) {
  event.preventDefault();
  const texto = el.pesoCampo.value.trim();
  const equipaje = texto ? leerEquipajeEscrito(texto) : null;
  if (texto && !equipaje) {
    restartAnimation(el.pesoCampo, "is-mal");
    mostrarFlash([tr("peso.noSe", { lista: Object.keys(FACTURADAS).map((c) => CABINAS[c][0]).join(", ") })], 3200);
    el.pesoCampo.focus();
    return;
  }
  viajes = cambiarViaje(viajes, viajes.activo, { equipaje: equipaje ?? undefined });
  guardarViajes();
  el.pesoForm.hidden = true;
  pintarPeso();
  restartAnimation(el.pesoLinea, "is-tic");
  el.pesoLinea.focus();
}

function pintarPlaneadas() {
  pintarPeso();
  pintarRegalos();
  const lista = leerPlaneadas(viajeActivo(viajes).planeadas);
  el.planeadasDivisa.textContent = el.from.value;
  el.planeadasLista.replaceChildren(...lista.map(crearFilaPlaneada));
  planeadaNueva = null;
  el.planeadasTotal.hidden = lista.length < 2;
  if (lista.length < 2) return;
  const to = divisaPlaneadas(lista);
  const { total, sinTasa } = valorPlaneadas(lista.map((c) => ({ ...c, to })), tasaParaPlaneada);
  const valor = `${nf.format(total)} ${to}`;
  el.planeadasTotal.textContent = sinTasa ? tr("planeadas.totalSinTasa", { valor, n: sinTasa }) : tr("planeadas.total", { valor });
}

function abrirPlaneadas() {
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.planeadas.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.planeadasConcepto.value = "";
  el.planeadasCantidad.value = "";
  el.planeadas.hidden = false;
  el.gastosPlaneadas.setAttribute("aria-expanded", "true");
  pintarPlaneadas();
  el.planeadasConcepto.focus();
}

function cerrarPlaneadas() {
  if (el.planeadas.hidden) return false;
  el.planeadas.hidden = true;
  el.gastosPlaneadas.setAttribute("aria-expanded", "false");
  return true;
}

// La libreta del viaje. Se escribe a pelo, y al salir de escribir queda limpia.
let editandoLibreta = false;

function pintarBotonLibreta() {
  const n = lineasLibreta(viajeActivo(viajes).libreta).length;
  const boton = el.gastosLibreta;
  boton.hidden = false;
  boton.classList.toggle("is-vacio", n === 0);
  boton.textContent = n ? tr("libreta.boton", { n }) : tr("libreta.invitar");
  boton.title = tr("libreta.botonTitulo");
}

function pintarLibreta() {
  const lineas = lineasLibreta(viajeActivo(viajes).libreta);
  const escribir = editandoLibreta || lineas.length === 0;
  el.libreta.classList.toggle("is-escribiendo", escribir);
  el.libretaTexto.hidden = !escribir;
  el.libretaNota.hidden = !escribir;
  el.libretaLista.hidden = escribir;
  // Vacía, Listo no haría nada: sale en cuanto escribes algo.
  el.libretaEditar.hidden = lineas.length === 0 && !el.libretaTexto.value.trim();
  el.libretaEditar.textContent = tr(escribir ? "libreta.listo" : "libreta.editar");
  if (escribir) return;
  el.libretaLista.replaceChildren(...lineas.map((l, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", i);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "libreta__linea";
    if (l.etiqueta) {
      const etiqueta = document.createElement("span");
      etiqueta.className = "libreta__etiqueta";
      etiqueta.textContent = l.etiqueta;
      boton.append(etiqueta);
    }
    const valor = document.createElement("span");
    valor.className = "libreta__valor";
    valor.textContent = l.valor;
    const marca = document.createElement("span");
    marca.className = "libreta__copia";
    marca.setAttribute("aria-hidden", "true");
    boton.append(valor, marca);
    const wifi = wifiDeLibreta(l);
    const copia = wifi?.clave ? { ...l, valor: wifi.clave } : l;
    boton.title = tr("libreta.copiar", { que: copia.valor });
    boton.addEventListener("click", () => onCopiarLibreta(copia, boton));
    li.append(boton);
    if (wifi) li.append(crearBotonWifi(wifi));
    const abre = abrirDeLibreta(l);
    if (abre) li.append(crearBotonAbrir(abre, l));
    if (abre?.tipo === "mapa") li.append(crearBotonTaxista(l));
    return li;
  }));
}

function crearBotonAbrir({ tipo, url }, l) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = `libreta__wifi libreta__abrir is-${tipo}`;
  boton.title = tipo === "mapa" ? tr("libreta.mapa", { que: l.valor }) : tr("libreta.abrir", { web: new URL(url).hostname.replace(/^www\./, "") });
  boton.setAttribute("aria-label", boton.title);
  boton.innerHTML = tipo === "mapa"
    ? '<svg viewBox="0 0 14 14" aria-hidden="true"><ellipse class="libreta__sombra" cx="7" cy="12.7" rx="2.6" ry=".7"/><g><path d="M7 12S3 8.2 3 5.2a4 4 0 0 1 8 0C11 8.2 7 12 7 12z"/><circle cx="7" cy="5.2" r="1.1"/></g></svg>'
    : '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M6 3H3.2v7.8H11V8"/><g><path d="M6.4 7.6 11.6 2.4M8.2 2.2h3.6v3.6"/></g></svg>';
  boton.addEventListener("click", () => chrome.tabs.create({ url }));
  return boton;
}

function crearBotonTaxista(l) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "libreta__wifi libreta__taxista";
  boton.title = tr("libreta.taxista", { que: l.valor });
  boton.setAttribute("aria-label", boton.title);
  boton.setAttribute("aria-haspopup", "dialog");
  boton.innerHTML = '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M5.6 2.6h4.8M3.4 6.2l1.3-2.7h6.6l1.3 2.7"/><rect x="1.6" y="6.2" width="12.8" height="3" rx="1"/><circle cx="4.6" cy="9.8" r="1.1"/><circle cx="11.4" cy="9.8" r="1.1"/></svg>';
  boton.addEventListener("click", () => ensenarTaxista(l.valor));
  return boton;
}

function crearBotonWifi(wifi) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "libreta__wifi";
  boton.title = tr("libreta.wifi", { red: wifi.red });
  boton.setAttribute("aria-label", boton.title);
  boton.innerHTML = '<svg viewBox="0 0 16 13" aria-hidden="true"><circle cx="8" cy="11" r="1.3"/><path d="M5.4 8.4a3.7 3.7 0 0 1 5.2 0"/><path d="M3.2 6a6.8 6.8 0 0 1 9.6 0"/><path d="M1 3.6a9.9 9.9 0 0 1 14 0"/></svg>';
  boton.addEventListener("click", () => abrirQrWifi(wifi, boton));
  return boton;
}

function abrirLibreta() {
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.libreta.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  editandoLibreta = false;
  el.libretaTexto.value = leerLibreta(viajeActivo(viajes).libreta);
  el.libreta.hidden = false;
  el.gastosLibreta.setAttribute("aria-expanded", "true");
  pintarLibreta();
  (el.libretaTexto.hidden ? el.libretaLista.querySelector("button") : el.libretaTexto)?.focus();
}

function cerrarLibreta() {
  if (el.libreta.hidden) return false;
  guardarLibreta();
  el.libreta.hidden = true;
  el.gastosLibreta.setAttribute("aria-expanded", "false");
  return true;
}

function guardarLibreta() {
  const limpia = leerLibreta(el.libretaTexto.value);
  // Lo de memoria ya puede venir limpio (lo relee el aviso de cambios); lo guardado, aún no.
  if (limpia === (viajeActivo(viajes).libreta ?? "") && limpia === el.libretaTexto.value) return;
  viajes = cambiarViaje(viajes, viajes.activo, { libreta: limpia });
  guardarViajes();
  pintarBotonLibreta();
}

function onEditarLibreta() {
  if (editandoLibreta) {
    guardarLibreta();
    editandoLibreta = false;
  } else {
    editandoLibreta = true;
    el.libretaTexto.value = leerLibreta(viajeActivo(viajes).libreta);
  }
  pintarLibreta();
  if (editandoLibreta) {
    el.libretaTexto.focus();
    el.libretaTexto.setSelectionRange(el.libretaTexto.value.length, el.libretaTexto.value.length);
  } else el.libretaLista.querySelector("button")?.focus();
}

async function onCopiarLibreta(l, boton) {
  const bien = await copiar(l.valor);
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-copiada");
  mostrarFlash([bien ? tr("libreta.copiado", { que: l.etiqueta || l.valor }) : tr("compartir.fallo")], 1600);
}

// En la divisa de arriba, que es la de las tiendas de allí; lo tuyo, en la del
// presupuesto o en la de abajo.
function onApuntarPlaneada(event) {
  event.preventDefault();
  const cantidad = leerImporte(el.planeadasCantidad.value);
  if (!(cantidad > 0)) {
    restartAnimation(el.planeadasCantidad, "is-mal");
    el.planeadasCantidad.focus();
    return;
  }
  const planeada = crearPlaneada({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from: el.from.value, to: presupuesto?.to ?? el.to.value, cantidad, concepto: el.planeadasConcepto.value, cuando: Date.now(),
  });
  if (!planeada) return;
  viajes = cambiarViaje(viajes, viajes.activo, { planeadas: apuntarPlaneada(viajeActivo(viajes).planeadas, planeada) });
  planeadaNueva = planeada.id;
  el.planeadasConcepto.value = "";
  el.planeadasCantidad.value = "";
  guardarViajes();
  pintarPlaneada();
  restartAnimation(el.gastosPlaneadas, "is-tic");
  el.planeadasConcepto.focus();
}

function onQuitarPlaneada(id) {
  const planeadas = leerPlaneadas(viajeActivo(viajes).planeadas);
  const era = planeadas.find((c) => c.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { planeadas: quitarPlaneada(planeadas, id) });
  guardarViajes();
  pintarPlaneada();
  if (era) {
    ofrecerSuelto(era.concepto || tr("gastos.sinConcepto"), el.planeadasLista,
      () => devolverAlViaje("planeadas", leerPlaneadas, era, planeadas.indexOf(era), { max: PLANEADAS_MAX }, el.planeadasLista));
  }
  (el.planeadasLista.querySelector(".gente__saldar") ?? el.planeadasConcepto).focus();
}

// La fila se va hacia arriba, a la lista de gastos, antes de quitarse.
function onComprarPlaneada(id, fila) {
  const planeada = leerPlaneadas(viajeActivo(viajes).planeadas).find((c) => c.id === id);
  if (!planeada || fila.classList.contains("is-comprada")) return;
  const gasto = comprarPlaneada(planeada, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: tasaPlaneada(planeada),
    comision,
  });
  if (!gasto) {
    mostrarFlash([tr("planeadas.sinTasa", { from: planeada.from, to: planeada.to })], 2600);
    return;
  }
  const apuntar = () => {
    viajes = cambiarViaje(viajes, viajes.activo, { planeadas: quitarPlaneada(viajeActivo(viajes).planeadas, id) });
    gastos = apuntarGasto(gastos, gasto);
    sonar("moneda");
    gastoNuevo = gasto.id;
    gastoApuntado = gastoNuevo;
    if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
    dejarVerGasto(gasto);
    guardarViajes();
    pintarGastos();
    restartAnimation(el.abrirGastos, "is-apuntado");
    el.gastosLista.scrollTop = 0;
    mostrarFlash([tr("planeadas.comprado", { concepto: gasto.concepto || tr("gastos.sinConcepto") })], 2200);
    (el.planeadasLista.querySelector(".gente__saldar") ?? el.planeadasConcepto).focus();
  };
  if (sinMovimiento.matches) return apuntar();
  fila.classList.add("is-comprada");
  fila.addEventListener("animationend", apuntar, { once: true });
}

// El botón solo tiene sentido con un presupuesto de varios días.
// Antes de salir, cuánto apartar cada semana. Sin decimales: es para hacer una
// transferencia, y "58,34" no se lo pone nadie.
function pintarHucha() {
  const hucha = presupuesto ? huchaViaje(presupuesto, gastos) : null;
  el.presupuestoHucha.hidden = !hucha;
  if (!hucha) return;
  const valor = `${nfEntero.format(hucha.porSemana)} ${hucha.to}`;
  const texto = hucha.semanas ? tr("hucha.semana", { valor }) : tr("hucha.antes", { valor });
  if (el.presupuestoHucha.textContent && el.presupuestoHucha.textContent !== texto) restartAnimation(el.presupuestoHucha, "is-tic");
  el.presupuestoHucha.textContent = texto;
  el.presupuestoVer.title += `\n${tr(hucha.semanas ? "hucha.titulo" : "hucha.tituloAntes", {
    falta: `${nf.format(hucha.falta)} ${hucha.to}`, semanas: hucha.semanas, fecha: fechaLarga(presupuesto.desde),
  })}`;
}

// Si el cambio se ha movido desde que pusiste el presupuesto. Va con las tasas
// de la rejilla, así que se pinta también cuando llegan.
function pintarCambioMarca() {
  const marca = presupuesto?.marca;
  const tasa = marca && tasasBase ? (marca.divisa === tasasBase.de ? 1 : tasasBase.rates[marca.divisa]) : null;
  const tasaHoy = tasa ? (presupuesto.to === tasasBase.de ? 1 : tasasBase.rates[presupuesto.to]) / tasa : null;
  const cambio = cambioDesdeMarca(presupuesto, tasaHoy);
  el.presupuestoCambio.hidden = !cambio;
  el.presupuestoCambio.classList.toggle("is-gana", cambio?.pct > 0);
  if (!cambio) return;
  const texto = textoCambioMarca(cambio);
  if (el.presupuestoCambio.textContent && el.presupuestoCambio.textContent !== texto) restartAnimation(el.presupuestoCambio, "is-tic");
  el.presupuestoCambio.textContent = texto;
  el.presupuestoCambio.title = textoCambioMarca(cambio, { largo: true });
}

// La palmera va aparte para mecerla sola, y solo cuando cambia la cifra.
function pintarDiasDeMas(pendientes) {
  const r = diasDeMas(presupuesto, gastos, hoy(), pendientes);
  el.presupuestoDeMas.hidden = !r;
  if (!r) return;
  el.presupuestoVer.title += `\n${textoDiasDeMas(r, { largo: true })}`;
  const texto = textoDiasDeMas(r);
  const antes = el.presupuestoDeMas.textContent;
  if (antes === texto) return;
  const [palmera, ...resto] = texto.split(" ");
  const icono = document.createElement("span");
  icono.className = "presupuesto__palmera";
  icono.setAttribute("aria-hidden", "true");
  icono.textContent = palmera;
  el.presupuestoDeMas.replaceChildren(icono, ` ${resto.join(" ")}`);
  if (antes) restartAnimation(el.presupuestoDeMas, "is-tic");
}

function pintarEnsayo() {
  const { pendientes } = viajeActivo(viajes);
  const margen = margenEnsayo(presupuesto, gastos, hoy(), pendientes);
  el.ensayoAbrir.hidden = !margen;
  if (!margen) return cerrarEnsayo();
  if (el.ensayo.hidden) return;
  el.ensayoBarra.min = margen.min;
  el.ensayoBarra.max = margen.max;
  const n = Number(el.ensayoBarra.value);
  const r = ensayarVuelta(presupuesto, gastos, n, hoy(), pendientes);
  const clave = n === 0 ? "igual" : `${n > 0 ? "mas" : "menos"}${Math.abs(n) === 1 ? "Uno" : ""}`;
  el.ensayoTexto.textContent = tr(`ensayo.${clave}`, { n: Math.abs(n), fecha: fechaLarga(r.hasta) });
  el.ensayoBarra.setAttribute("aria-valuetext", el.ensayoTexto.textContent);
  // Dónde cae el cero, para teñir solo de ahí al tirador.
  const sitio = (v) => (v - margen.min) / (margen.max - margen.min);
  el.ensayoBarra.style.setProperty("--cero", sitio(0));
  el.ensayoBarra.style.setProperty("--va", sitio(n));
  const alDia = (v) => tr("presupuesto.alDia", { porDia: `${nf.format(v)} ${r.to}` });
  const cifra = alDia(r.porDia);
  if (el.ensayoCifra.textContent && el.ensayoCifra.textContent !== cifra) restartAnimation(el.ensayoCifra, "is-tic");
  el.ensayoCifra.textContent = cifra;
  el.ensayoAntes.textContent = n === 0 ? "" : tr("ensayo.ahora", { porDia: nf.format(r.antes) });
  el.ensayoRitmo.textContent = textoEnsayo(r, presupuesto.importe);
  el.ensayoRitmo.hidden = !el.ensayoRitmo.textContent;
  el.ensayo.dataset.tono = r.sobra === null || r.sobra >= -presupuesto.importe * PREVISION_JUSTA ? "bien" : "falta";
}

function abrirEnsayo() {
  if (el.ensayoAbrir.hidden) return;
  dejarDeEditarPresupuesto();
  el.ensayo.hidden = false;
  el.ensayoAbrir.setAttribute("aria-expanded", "true");
  el.ensayoBarra.value = 0;
  pintarEnsayo();
  el.ensayoBarra.focus();
}

function cerrarEnsayo() {
  if (el.ensayo.hidden) return false;
  el.ensayo.hidden = true;
  el.ensayoAbrir.setAttribute("aria-expanded", "false");
  return true;
}

function pintarCurvaBoton() {
  const curva = curvaPresupuesto(presupuesto, gastos, hoy(), viajeActivo(viajes).pendientes);
  el.curvaAbrir.hidden = !curva;
  if (!curva) cerrarCurva();
  else if (!el.curva.hidden) pintarCurva();
}

// Antes de salir, lo que queda por hacer. Solo con el día de salida puesto y
// mientras no hayas salido, que luego ya no hay nada que preparar.
function cosasMaleta() {
  return cosasDeLaMaleta(viajeActivo(viajes), { from: el.from.value, caduca: pasaporteCaduca });
}

function pintarMaletaBoton() {
  const maleta = cosasMaleta();
  el.maletaAbrir.hidden = !maleta;
  if (!maleta) {
    cerrarMaleta();
    return;
  }
  const { hechas, total } = progresoMaleta(maleta.cosas, viajeActivo(viajes).listo);
  const texto = hechas === total ? "✓" : `${hechas}/${total}`;
  el.maletaAbrir.classList.toggle("is-listo", hechas === total);
  if (el.maletaCuenta.textContent && el.maletaCuenta.textContent !== texto) restartAnimation(el.maletaCuenta, "is-tic");
  el.maletaCuenta.textContent = texto;
  el.maletaAbrir.setAttribute("aria-label", `${tr("maleta.abrir")}: ${tr("maleta.cuenta", { hechas, total })}`);
}

// Las patas de un tipo: en la clavija son metal y en la pared, agujeros.
const patasSvg = (tipo) => PATAS[tipo].map(([forma, x, y, a, b, giro]) => (forma === "o"
  ? `<circle cx="${x}" cy="${y}" r="${a}"/>`
  : `<rect x="${x - a / 2}" y="${y - b / 2}" width="${a}" height="${b}" rx="0.6" transform="rotate(${giro} ${x} ${y})"/>`)).join("");

// El tuyo prueba a entrar en el de allí. Con el adaptador ya marcado, va en medio.
function pintarEnchufe(destino) {
  const e = escenaEnchufe(destino, presupuesto?.to);
  el.maletaEnchufe.hidden = !e;
  if (!e) return;
  const conAdaptador = !e.entra && leerListo(viajeActivo(viajes).listo).includes("adaptador");
  const clave = `${destino}:${presupuesto.to}:${conAdaptador}:${idiomaActual()}`;
  if (el.maletaEnchufe.dataset.clave === clave) return;
  el.maletaEnchufe.dataset.clave = clave;
  el.maletaEnchufe.dataset.como = e.entra ? "entra" : conAdaptador ? "adaptador" : "rebota";
  const cara = (clase, x, tipo) => `<g class="${clase}"><g transform="translate(${x} 4)">`
    + `${clase === "toma__tuya" ? '<path class="toma__cable" d="M1 14H-100"/>' : ""}<rect class="toma__cara" x="1" y="1" width="26" height="26" rx="8"/><g class="toma__patas">${patasSvg(tipo)}</g></g></g>`;
  el.maletaEnchufe.innerHTML = `<svg class="toma__dibujo" viewBox="0 0 112 36" aria-hidden="true">${
    cara("toma__suya", 80, e.suyo)}${conAdaptador ? cara("toma__adaptador", 52, e.tuyo) : ""}${cara("toma__tuya", 14, e.tuyo)}</svg>`;
  const texto = document.createElement("span");
  texto.className = "toma__texto";
  const veredicto = document.createElement("strong");
  veredicto.textContent = tr(e.entra ? "enchufe.entra" : conAdaptador ? "enchufe.conAdaptador" : "enchufe.adaptador");
  const tipos = document.createElement("span");
  tipos.textContent = tr("enchufe.tipos", { tuyos: e.tuyos.join("/"), suyos: e.suyos.join("/"), voltios: e.voltios.join("/") });
  texto.append(veredicto, tipos);
  el.maletaEnchufe.append(texto);
  restartAnimation(el.maletaEnchufe, "is-probando");
}

function pintarMaleta({ destino, cosas }) {
  pintarEnchufe(destino);
  const listo = new Set(leerListo(viajeActivo(viajes).listo));
  const pais = nombreDeDestino(destino) || `${banderaDivisa(destino)} ${nombreDe(destino)}`;
  el.maletaTitulo.textContent = tr("maleta.titulo", { destino: pais });
  el.maletaForm.hidden = cosas.filter((c) => c.mia).length >= COSAS_MIAS_MAX;
  el.maletaLista.replaceChildren(...cosas.map(({ clave, texto, hecha, mia, sinMarcar, pasaporte }) => {
    const ya = hecha || (!sinMarcar && listo.has(clave));
    const li = document.createElement("li");
    li.className = "maleta__cosa";
    li.classList.toggle("is-hecha", ya);
    const label = document.createElement("label");
    const caja = document.createElement("input");
    caja.type = "checkbox";
    caja.checked = ya;
    caja.dataset.clave = clave;
    const frase = document.createElement("span");
    frase.textContent = texto;
    label.append(caja, frase);
    li.append(label);
    if (pasaporte) ponCaducidad(li, caja, pasaporte);
    if (mia) {
      li.classList.add("is-mia");
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.className = "gastos__quitar maleta__quitar";
      quitar.textContent = "✕";
      quitar.setAttribute("aria-label", tr("maleta.quitar", { cosa: texto }));
      quitar.addEventListener("click", () => onQuitarCosaMia(clave, li));
      li.append(quitar);
    }
    return li;
  }));
  pintarPieMaleta(cosas);
}

function pintarPieMaleta(cosas) {
  const { hechas, total } = progresoMaleta(cosas, viajeActivo(viajes).listo);
  el.maletaPie.textContent = hechas === total ? tr("maleta.listo") : tr("maleta.cuenta", { hechas, total });
  el.maletaPie.classList.toggle("is-listo", hechas === total);
  return hechas === total;
}

// Con la fecha puesta, la casilla la marca la fecha y no tú.
function ponCaducidad(li, caja, estado) {
  li.classList.add("is-pasaporte", `is-${estado}`);
  caja.disabled = estado !== "sin";
  const campo = document.createElement("input");
  campo.type = "text";
  campo.className = "maleta__caduca";
  campo.inputMode = "numeric";
  campo.autocomplete = "off";
  campo.spellcheck = false;
  campo.maxLength = 10;
  campo.placeholder = tr("maleta.pasaporte.pista");
  campo.setAttribute("aria-label", tr("maleta.pasaporte.campo"));
  campo.title = tr("maleta.pasaporte.campo");
  if (pasaporteCaduca) {
    const [a, m, d] = pasaporteCaduca.split("-");
    campo.value = `${d}/${m}/${a}`;
  }
  campo.addEventListener("change", () => guardarCaducidad(campo));
  campo.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    campo.blur();
  });
  li.append(campo);
  if (estado === "vale") {
    const sello = document.createElement("span");
    sello.className = "maleta__sello";
    sello.setAttribute("aria-hidden", "true");
    sello.textContent = "✓";
    li.append(sello);
  }
}

async function guardarCaducidad(campo) {
  const texto = campo.value.trim();
  const nueva = texto === "" ? null : leerCaducidad(texto);
  if (texto !== "" && !nueva) {
    restartAnimation(campo, "is-mal");
    return;
  }
  if (nueva === pasaporteCaduca) return;
  pasaporteCaduca = nueva;
  try {
    if (nueva) await chrome.storage.local.set({ [PASAPORTE_KEY]: nueva });
    else await chrome.storage.local.remove(PASAPORTE_KEY);
  } catch (error) {
    console.warn("No se pudo guardar la caducidad del pasaporte", error);
  }
  const maleta = cosasMaleta();
  if (!maleta) return;
  const antes = el.maletaLista.querySelector(".maleta__caduca") === document.activeElement;
  pintarMaleta(maleta);
  pintarMaletaBoton();
  const fila = el.maletaLista.querySelector(".is-pasaporte");
  if (!fila) return;
  for (const otra of el.maletaLista.children) otra.classList.add("is-quieta");
  fila.classList.remove("is-quieta");
  // Que valga cae como un sello; que no, tiembla.
  restartAnimation(fila, fila.classList.contains("is-vale") ? "is-sellado" : fila.classList.contains("is-caduca") ? "is-mal" : "is-marcada");
  if (antes) fila.querySelector(".maleta__caduca").focus();
}

// No repinto la lista: la casilla que acabas de pulsar se quedaría sin foco.
function onMarcarMaleta(event) {
  const caja = event.target;
  const clave = caja.dataset?.clave;
  const maleta = cosasMaleta();
  if (!clave || !maleta) return;
  const antes = progresoMaleta(maleta.cosas, viajeActivo(viajes).listo);
  const viaje = viajeActivo(viajes);
  const esMia = maleta.cosas.some((c) => c.mia && c.clave === clave);
  viajes = cambiarViaje(viajes, viajes.activo, esMia ? { cosasMias: marcarCosaMia(viaje.cosasMias, clave) } : { listo: marcarListo(viaje.listo, clave) });
  guardarViajes();
  const li = caja.closest(".maleta__cosa");
  li.classList.toggle("is-hecha", caja.checked);
  if (caja.checked) restartAnimation(li, "is-marcada");
  else li.classList.remove("is-marcada");
  pintarMaletaBoton();
  if (clave === "adaptador") pintarEnchufe(maleta.destino);
  // Las mías llevan la marca dentro, así que hay que volver a pedirlas.
  if (pintarPieMaleta(cosasMaleta().cosas) && antes.hechas < antes.total) restartAnimation(el.maletaPie, "is-fiesta");
}

// Cada una cae en la maleta y la maleta lo nota.
function onMeterEnMaleta(event) {
  event.preventDefault();
  const antes = leerCosasMias(viajeActivo(viajes).cosasMias);
  const cosasMias = apuntarCosasMias(antes, el.maletaCampo.value, `m${Date.now().toString(36)}`);
  if (cosasMias.length === antes.length) {
    restartAnimation(el.maletaCampo, "is-mal");
    return;
  }
  viajes = cambiarViaje(viajes, viajes.activo, { cosasMias });
  guardarViajes();
  el.maletaCampo.value = "";
  pintarMaletaBoton();
  pintarMaleta(cosasMaleta());
  const filas = [...el.maletaLista.children];
  filas.forEach((fila, i) => {
    const nueva = i - (filas.length - (cosasMias.length - antes.length));
    fila.classList.add(nueva >= 0 ? "is-cae" : "is-quieta");
    fila.style.setProperty("--i", Math.max(nueva, 0));
  });
  el.maletaLista.scrollTo({ top: el.maletaLista.scrollHeight, behavior: sinMovimiento.matches ? "auto" : "smooth" });
  restartAnimation(el.maletaAbrir, "is-traga");
  el.maletaCampo.focus();
}

function onQuitarCosaMia(id, fila) {
  viajes = cambiarViaje(viajes, viajes.activo, { cosasMias: quitarCosaMia(viajeActivo(viajes).cosasMias, id) });
  guardarViajes();
  pintarMaletaBoton();
  const { cosas } = cosasMaleta();
  el.maletaForm.hidden = false;
  pintarPieMaleta(cosas);
  el.maletaCampo.focus();
  if (sinMovimiento.matches) return fila.remove();
  fila.classList.add("is-saliendo");
  setTimeout(() => fila.remove(), 200);
}

function abrirMaleta() {
  const maleta = cosasMaleta();
  if (!maleta) return;
  // Que vuelva a probar cada vez que la abres.
  delete el.maletaEnchufe.dataset.clave;
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarHoras();
  cerrarCurva();
  cerrarCalor();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.maleta.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.maleta.hidden = false;
  el.maletaAbrir.setAttribute("aria-expanded", "true");
  pintarMaleta(maleta);
  el.maletaLista.querySelector("input")?.focus();
}

function cerrarMaleta() {
  if (el.maleta.hidden) return false;
  el.maleta.hidden = true;
  el.maletaAbrir.setAttribute("aria-expanded", "false");
  return true;
}

function abrirCurva() {
  cerrarMaleta();
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.curva.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.curva.hidden = false;
  el.curvaAbrir.setAttribute("aria-expanded", "true");
  pintarCurva(true);
  el.curvaSvg.focus();
}

function cerrarCurva() {
  if (el.curva.hidden) return false;
  el.curva.hidden = true;
  el.curvaAbrir.setAttribute("aria-expanded", "false");
  curvaMirando = null;
  return true;
}

// El calendario del viaje. Cada día con su color, y pulsándolo vas a él en la lista.
function abrirCalor() {
  cerrarCurva();
  cerrarMaleta();
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.calor.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.calor.hidden = false;
  el.calorAbrir.setAttribute("aria-expanded", "true");
  pintarCalor();
  (el.calorRejilla.querySelector(".is-hoy:not(:disabled)") ?? el.calorRejilla.querySelector(".calor__dia:not(:disabled)"))?.focus();
}

function cerrarCalor() {
  if (el.calor.hidden) return false;
  el.calor.hidden = true;
  el.calorAbrir.setAttribute("aria-expanded", "false");
  return true;
}

// Lo que tocaba al día con el presupuesto entero, no lo que queda: un día caro
// es caro aunque luego te hayas apretado.
function tocabaAlDia() {
  if (!presupuesto) return null;
  const dias = diasHasta(presupuesto.hasta, inicioDelViaje(presupuesto, gastos));
  return dias > 0 ? presupuesto.importe / dias : null;
}

function pintarCalor() {
  const toca = tocabaAlDia();
  const c = calendarioCalor(gastos, { desde: presupuesto?.desde, hasta: presupuesto?.hasta, porDia: presupuesto?.to === gastos[0]?.to ? toca : null });
  if (!c) return;
  const corto = fechas({ weekday: "narrow" });
  // El 5 de enero de 2026 fue lunes.
  el.calorSemana.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
    const letra = document.createElement("span");
    letra.textContent = corto.format(new Date(2026, 0, 5 + i));
    return letra;
  }));
  const largo = fechas({ weekday: "short", day: "numeric", month: "short" });
  el.calorRejilla.replaceChildren(...c.semanas.flatMap((semana, f) => semana.map((d, col) => {
    const celda = document.createElement("button");
    celda.type = "button";
    celda.className = "calor__dia";
    celda.dataset.nivel = d.nivel;
    celda.style.setProperty("--f", f);
    celda.style.setProperty("--c", col);
    celda.textContent = Number(d.dia.slice(8));
    celda.classList.toggle("is-fuera", d.fuera);
    celda.classList.toggle("is-hoy", d.hoy);
    celda.classList.toggle("is-futuro", d.futuro && !d.fuera);
    celda.classList.toggle("is-pasa", d.pasa);
    const [a, m, dd] = d.dia.split("-").map(Number);
    const cuando = largo.format(new Date(a, m - 1, dd));
    celda.title = d.total > 0 ? `${cuando}: ${nf.format(d.total)} ${c.to}${d.pasa ? ` · ${tr("calor.pasa")}` : ""}` : cuando;
    celda.setAttribute("aria-label", d.total > 0 ? celda.title : tr("calor.nada", { dia: cuando }));
    celda.disabled = d.total <= 0;
    if (d.total > 0) celda.addEventListener("click", () => saltarAlDia(d.dia));
    return celda;
  })));
  el.calorPie.textContent = tr("calor.pie", { dias: c.dias, max: `${nf.format(c.maximo)} ${c.to}` });
}

function saltarAlDia(dia) {
  cerrarCalor();
  // Si está en una semana plegada, la abro antes de ir.
  if (!el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"]`)) {
    const semanas = semanasDelViaje(gastosPorDia(delDiaADia(gastos)), presupuesto?.desde);
    const semana = semanas?.find((sem) => sem.dias.includes(dia));
    if (semana && !semanaAbierta(semana.numero, semanas[0].numero)) onPlegarSemana(semana.numero, false);
  }
  const cabeza = el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"]`);
  if (!cabeza) return;
  cabeza.scrollIntoView({ block: "start", behavior: sinMovimiento.matches ? "auto" : "smooth" });
  restartAnimation(cabeza, "is-senalado");
  cabeza.nextElementSibling?.querySelector(".gastos__que")?.focus({ preventScroll: true });
}

const SVG_NS = "http://www.w3.org/2000/svg";
const trazo = (tipo, atributos) => {
  const nodo = document.createElementNS(SVG_NS, tipo);
  for (const [k, v] of Object.entries(atributos)) nodo.setAttribute(k, v);
  return nodo;
};

// En píxeles de verdad y no con un viewBox estirado: así las líneas son de 2px
// y los puntos, redondos, mida lo que mida el panel.
function pintarCurva(entrando = false) {
  const curva = curvaPresupuesto(presupuesto, gastos, hoy(), viajeActivo(viajes).pendientes);
  if (!curva) return;
  const ancho = Math.max(el.curvaLienzo.clientWidth, 120);
  const alto = 96;
  const margen = { arriba: 8, abajo: 4, lados: 5 };
  const { puntos, importe, prevision } = curva;
  const n = puntos.length;
  const maximo = Math.max(importe, prevision ?? 0, ...puntos.map((p) => p.gastado ?? 0)) * 1.04;
  // De la salida (0) al final de cada día (1…n): todo arranca de cero.
  const x = (k) => margen.lados + (k / n) * (ancho - 2 * margen.lados);
  const y = (v) => alto - margen.abajo - (v / maximo) * (alto - margen.arriba - margen.abajo);
  const svg = el.curvaSvg;
  svg.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);
  svg.setAttribute("width", ancho);
  svg.setAttribute("height", alto);
  const linea = (lista) => lista.map(([i, v], k) => `${k ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const partes = [
    trazo("line", { class: "curva__base", x1: 0, x2: ancho, y1: y(0), y2: y(0) }),
    trazo("line", { class: "curva__tope", x1: 0, x2: ancho, y1: y(importe), y2: y(importe) }),
    trazo("path", { class: "curva__ideal", d: linea([[0, 0], ...puntos.map((p, i) => [i + 1, p.ideal])]) }),
  ];
  const hechos = puntos.map((p, i) => [i + 1, p.gastado]).filter(([, v]) => v !== null);
  const ultimo = hechos.at(-1);
  if (ultimo && prevision !== null && curva.hoy !== null && ultimo[0] < n) {
    partes.push(trazo("path", {
      class: `curva__prevision${prevision > importe ? " is-pasa" : ""}`,
      d: linea([ultimo, [n, prevision]]),
    }));
  }
  if (hechos.length) {
    const torcio = curva.torcio ? puntos.findIndex((p) => p.dia === curva.torcio) : -1;
    if (torcio >= 0) partes.push(trazo("line", { class: "curva__torcio", x1: x(torcio + 1), x2: x(torcio + 1), y1: margen.arriba, y2: y(0) }));
    partes.push(trazo("path", { class: `curva__gastado${entrando ? " is-dibujando" : ""}`, d: linea([[0, 0], ...hechos]), pathLength: 100 }));
    partes.push(trazo("circle", { class: "curva__punto", cx: x(ultimo[0]), cy: y(ultimo[1]), r: 4 }));
  }
  partes.push(trazo("line", { class: "curva__cruz", id: "curva-cruz", x1: 0, x2: 0, y1: margen.arriba, y2: y(0), visibility: "hidden" }));
  svg.replaceChildren(...partes);
  svg.dataset.n = n;
  svg.dataset.ancho = ancho;

  el.curvaClavePrevision.hidden = !(prevision !== null && curva.hoy !== null);
  el.curvaDesde.textContent = nombreDia(puntos[0].dia).toLocaleLowerCase(localeActual());
  el.curvaHasta.textContent = nombreDia(puntos[n - 1].dia).toLocaleLowerCase(localeActual());
  const dinero = (v) => `${nf.format(v)} ${curva.to}`;
  let texto = "";
  if (!ultimo) texto = tr("curva.antes");
  else if (curva.hoy === null) texto = tr("curva.acabado", { gastado: dinero(ultimo[1]), importe: dinero(importe) });
  else if (curva.torcio) {
    const hoyPunto = puntos[ultimo[0] - 1];
    // Con la fecha y no "ayer": "desde el ayer" no se dice.
    texto = tr("curva.torcio", { dia: fechaCorta(curva.torcio), sobra: dinero(hoyPunto.gastado - hoyPunto.ideal) });
  } else texto = tr("curva.debajo", { margen: dinero(puntos[ultimo[0] - 1].ideal - ultimo[1]) });
  el.curvaTexto.textContent = texto;
  svg.setAttribute("aria-label", tr("curva.aria", { texto }));
  if (curvaMirando !== null) mirarCurva(null, curvaMirando);
}

// El día más cerca del ratón (o de las flechas), con su raya y su cuenta.
function mirarCurva(fraccion, indice = null) {
  const curva = curvaPresupuesto(presupuesto, gastos, hoy(), viajeActivo(viajes).pendientes);
  const cruz = el.curvaSvg.querySelector("#curva-cruz");
  if (!curva || !cruz || (fraccion === null && indice === null)) {
    curvaMirando = null;
    el.curvaTip.hidden = true;
    cruz?.setAttribute("visibility", "hidden");
    return;
  }
  const n = curva.puntos.length;
  const i = indice ?? Math.min(Math.max(Math.round(fraccion * n) - 1, 0), n - 1);
  curvaMirando = i;
  const p = curva.puntos[i];
  const ancho = Number(el.curvaSvg.dataset.ancho);
  const cx = 5 + ((i + 1) / n) * (ancho - 10);
  cruz.setAttribute("x1", cx);
  cruz.setAttribute("x2", cx);
  cruz.setAttribute("visibility", "visible");
  const dinero = (v) => `${nf.format(v)} ${curva.to}`;
  const dia = nombreDia(p.dia);
  el.curvaTip.textContent = p.gastado === null
    ? tr("curva.tipFuturo", { dia, ideal: dinero(p.ideal) })
    : tr("curva.tip", { dia, gastado: dinero(p.gastado), ideal: dinero(p.ideal) });
  el.curvaTip.hidden = false;
  // Pegado a la raya, pero sin salirse del panel por ningún lado.
  const tip = el.curvaTip.offsetWidth;
  el.curvaTip.style.left = `${Math.min(Math.max(cx - tip / 2, 0), ancho - tip)}px`;
}

function onTeclaCurva(event) {
  const n = curvaPresupuesto(presupuesto, gastos, hoy(), viajeActivo(viajes).pendientes)?.puntos.length ?? 0;
  if (!n || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const ahora = curvaMirando ?? (event.key === "ArrowLeft" ? n : -1);
  const siguiente = event.key === "Home" ? 0 : event.key === "End" ? n - 1
    : Math.min(Math.max(ahora + (event.key === "ArrowRight" ? 1 : -1), 0), n - 1);
  mirarCurva(null, siguiente);
}

function abrirTramos() {
  cerrarViajes();
  cerrarCajero();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.tramos.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.tramosNombre.value = "";
  el.tramosDesde.value = hoy();
  pintarDivisasTramo();
  el.tramos.hidden = false;
  el.gastosTramo.setAttribute("aria-expanded", "true");
  pintarTramos();
  el.tramosNombre.focus();
}

function cerrarTramos() {
  if (el.tramos.hidden) return false;
  el.tramos.hidden = true;
  el.gastosTramo.setAttribute("aria-expanded", "false");
  return true;
}

function onPonerTramo(event) {
  event.preventDefault();
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const { tramos } = viajeActivo(viajes);
  const desde = el.tramosDesde.value || hoy();
  const nuevos = ponerTramo(tramos, { id, nombre: el.tramosNombre.value, desde, divisa: el.tramosDivisa.value || null });
  if (JSON.stringify(nuevos) === JSON.stringify(leerTramos(tramos))) {
    restartAnimation(el.tramosNombre, "is-mal");
    el.tramosNombre.focus();
    return;
  }
  tramoNuevo = nuevos.find((t) => t.desde === desde)?.id ?? null;
  viajes = cambiarViaje(viajes, viajes.activo, { tramos: nuevos });
  el.tramosNombre.value = "";
  guardarViajes();
  pintarGastos();
  // Si empieza hoy, ya estás allí: la divisa, ahora y no al volver a abrir.
  ponerDivisaDelTramo();
  el.tramosNombre.focus();
}

// Por defecto la de arriba, que al apuntar el tramo sueles estar mirando precios de allí.
function pintarDivisasTramo() {
  const sin = new Option(tr("tramos.sinDivisa"), "");
  const opciones = CURRENCIES.map((c) => new Option(`${banderaDivisa(c.code)} ${c.code}`, c.code));
  el.tramosDivisa.replaceChildren(sin, ...opciones);
  el.tramosDivisa.value = el.from.value;
}

async function ponerDivisaDelTramo() {
  let aplicado = null;
  try {
    aplicado = (await chrome.storage.local.get(TRAMO_APLICADO_KEY))[TRAMO_APLICADO_KEY] ?? null;
  } catch (error) {
    console.warn("No se pudo leer el último tramo", error);
  }
  const cambio = divisaDelTramo(viajeActivo(viajes), { from: el.from.value, to: el.to.value, aplicado });
  if (!cambio) return;
  try {
    await chrome.storage.local.set({ [TRAMO_APLICADO_KEY]: cambio.clave });
  } catch (error) {
    console.warn("No se pudo guardar el último tramo", error);
  }
  if (!cambio.divisa) return;
  buscadores.from.poner(cambio.divisa);
  restartAnimation(el.from, "is-cambiado");
  onCurrencyChange();
  const bandera = document.createElement("span");
  bandera.className = "tecla-flash__bandera";
  bandera.textContent = banderaDivisa(cambio.divisa) || "📍";
  const kbd = document.createElement("kbd");
  kbd.textContent = cambio.divisa;
  setTimeout(() => mostrarFlash([bandera, kbd, ` ${tr("tramos.llegas", { nombre: cambio.nombre })}`], 3200), 550);
}

function onQuitarTramo(id) {
  const tramos = leerTramos(viajeActivo(viajes).tramos);
  const era = tramos.find((t) => t.id === id);
  viajes = cambiarViaje(viajes, viajes.activo, { tramos: quitarTramo(tramos, id) });
  guardarViajes();
  pintarGastos();
  if (era) {
    ofrecerSuelto(era.nombre, el.tramosLista,
      () => devolverAlViaje("tramos", leerTramos, era, tramos.indexOf(era), { max: TRAMOS_MAX, choca: (t) => t.desde === era.desde }, el.tramosLista));
  }
  (el.tramosLista.querySelector(".gastos__quitar") ?? el.tramosNombre).focus();
}

function abrirCajero() {
  // Si lo cerraste a medio poner el límite, se abre como estaba antes.
  el.cajeroGratisForm.hidden = true;
  el.cajeroGratisVer.hidden = false;
  el.antesForm.hidden = true;
  el.antesVer.hidden = false;
  el.cajeroDiarioForm.hidden = true;
  el.cajeroDiarioVer.hidden = false;
  cerrarViajes();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.cajero.style.setProperty("--cajero-arriba", `${Math.round(arriba) + 4}px`);
  el.cajeroCantidad.value = "";
  el.cajero.hidden = false;
  el.gastosEfectivo.setAttribute("aria-expanded", "true");
  pintarCajero();
  el.cajeroCantidad.focus();
}

function cerrarCajero() {
  if (el.cajero.hidden) return false;
  carteraContada = null;
  el.cartera.hidden = true;
  el.cajero.hidden = true;
  el.gastosEfectivo.setAttribute("aria-expanded", "false");
  return true;
}

// Vale lo mismo que en la cantidad de arriba: "20k" son veinte mil.
function onSacar(event) {
  event.preventDefault();
  const retirada = crearRetirada({
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cantidad: leerImporte(el.cajeroCantidad.value),
    divisa: el.from.value,
    cuando: Date.now(),
    coste: leerImporte(el.cajeroCoste.value),
    en: el.to.value,
    bce: tasaDeHoy(el.from.value, el.to.value),
    tarjeta: tarjetaDelCajero(),
  });
  if (!retirada) {
    restartAnimation(el.cajeroCantidad, "is-mal");
    el.cajeroCantidad.focus();
    return;
  }
  cajero = apuntarRetirada(cajero, retirada);
  retiradaNueva = retirada.id;
  el.cajeroCantidad.value = "";
  el.cajeroCoste.value = "";
  guardarViajes();
  pintarEfectivo();
  el.cajeroCantidad.focus();
}

// El escudo del pie se enciende si hace un mes de la última copia y hay gastos
// que se perderían. Hasta saber cuándo fue la última no digo nada.
let ultimaCopia;

function pintarEscudo() {
  if (ultimaCopia === undefined) return;
  const estado = estadoCopia(viajes, ultimaCopia);
  const texto = estado.toca ? textoEstadoCopia(estado) : tr("copia.abrir");
  el.abrirCopia.classList.toggle("is-toca", estado.toca);
  el.abrirCopia.title = texto;
  el.abrirCopia.setAttribute("aria-label", estado.toca ? `${tr("copia.abrir")}. ${texto}` : texto);
}

function pintarGastos() {
  const n = gastos.length;
  pintarEscudo();
  el.gastosCuenta.hidden = n === 0;
  el.gastosCuenta.textContent = n;
  el.abrirGastos.setAttribute("aria-label", n ? tr("gastos.cuenta", { n }) : tr("gastos"));
  pintarBotonGasto();
  if (el.gastos.hidden) return;

  pintarTituloViaje();
  pintarCadaDia();
  const totales = n ? sumarPorDivisa(gastos) : [{ to: el.to.value, total: 0 }];
  const suma = textoTotales(totales);
  const una = totales.length === 1 ? totales[0] : null;
  // Si está diciendo "Copiado", el total nuevo espera a que acabe.
  if (el.gastosSuma.classList.contains("is-copiado") || el.gastosSuma.classList.contains("is-fallo")) {
    pararContador();
    el.gastosSuma.dataset.antes = suma;
  } else if (el.gastosSuma.textContent !== suma && contador?.final !== suma) {
    const habia = el.gastosSuma.textContent !== "";
    const desde = contador?.va ?? sumaContada?.total;
    // Al abrir o cambiar de viaje no cuento: solo cuando apuntas o quitas algo.
    if (habia && !cascadaGastos && una && sumaContada?.to === una.to && desde !== undefined && !sinMovimiento.matches) {
      contarSuma(desde, una, suma);
    } else {
      pararContador();
      el.gastosSuma.textContent = suma;
    }
    if (habia) restartAnimation(el.gastosSuma, "is-tic");
  }
  sumaContada = una;
  el.gastosN.textContent = n === 0 ? "" : n === 1 ? tr("gastos.uno") : tr("gastos.n", { n });
  const porGasto = mediaPorGasto(gastos);
  el.gastosN.title = porGasto ? tr("gastos.porGasto", { valor: `${nf.format(porGasto.media)} ${porGasto.to}` }) : "";
  const media = mediaPorDia(gastos);
  el.gastosMedia.hidden = !media;
  if (media) {
    // Hoy solo al lado de la media: solo, ya lo dice la lista; con ella ves si hoy vas por encima.
    // Sin la divisa, que ya está en el total y si no, al lado de los botones no cabe.
    const deHoy = gastadoHoy(gastos);
    el.gastosMedia.textContent = deHoy
      ? tr("gastos.hoyMedia", { hoy: nf.format(deHoy.total), media: nf.format(media.media) })
      : tr("gastos.media", { media: `${nf.format(media.media)} ${media.to}` });
    el.gastosMedia.title = tr("gastos.mediaTitulo", { dias: media.dias });
  }
  pintarCasa(media);
  pintarMismoDia();
  pintarComisiones();
  pintarEfectivo();
  pintarTramo();
  pintarPendiente();
  pintarPlaneada();
  pintarBotonLibreta();
  pintarEmpresa();
  pintarPersonas();
  pintarPagador();
  if (!el.gente.hidden) pintarCuentasGente();

  pintarDesglose();
  // Buscando, las categorías se esconden: busco en todos.
  const hayLupa = n > 1 || todosLosViajes(viajes).some((v) => v.id !== viajes.activo && v.gastos.length > 0);
  if (!hayLupa) cerrarBusqueda();
  if (!el.buscar.hidden) el.desglose.hidden = true;
  const visibles = buscarGastos(filtroCategoria ? gastos.filter((g) => g.categoria === filtroCategoria) : gastos, busqueda);
  pintarBusqueda(visibles);
  pintarOtrosViajes();
  if (n < 3) ordenado = false;
  el.gastosOrdenar.hidden = n < 3;
  el.gastosOrdenar.setAttribute("aria-pressed", String(Boolean(ordenado)));
  el.gastosOrdenar.dataset.orden = ordenado || "";
  el.gastosOrdenar.title = tr(ordenado === "caro" ? "ordenar.barato" : ordenado ? "ordenar.dias" : "ordenar");
  el.gastosOrdenar.setAttribute("aria-label", el.gastosOrdenar.title);
  if (ordenado && visibles.length > 0) {
    const lista = ordenarPorImporte(visibles, ordenado === "barato");
    const pesos = pesoDeLosGastos(lista);
    const cabeza = document.createElement("li");
    cabeza.className = "gastos__dia gastos__dia--orden";
    const nombre = document.createElement("span");
    nombre.textContent = tr(ordenado === "barato" ? "ordenar.cabezaBarato" : "ordenar.cabeza");
    const suma = document.createElement("span");
    suma.className = "gastos__dia-suma";
    suma.textContent = textoTotales(sumarPorDivisa(lista));
    cabeza.append(nombre, suma);
    el.gastosLista.replaceChildren(cabeza, ...lista.map((gasto, i) => crearFilaGasto(gasto, i, pesos[i])));
  } else {
    let i = 0;
    const fijos = visibles.filter(esFijo);
    const dias = gastosPorDia(delDiaADia(visibles));
    const pesos = pesoDeLosDias(dias);
    // Con todos los del día, no solo los que se ven: filtrando por comida, la
    // cena sigue sin ser lo más caro si ese día estuvo el hotel.
    const reyes = masCarosDelDia(gastos);
    // Filtrando o buscando, un día sin taxis no es un día sin gastos.
    const conHuecos = !filtroCategoria && !busqueda.trim();
    // Buscando o filtrando no pliego nada: lo que buscas podría quedar dentro.
    const semanas = conHuecos ? semanasDelViaje(dias, presupuesto?.desde) : null;
    const semanaDe = new Map(semanas?.flatMap((sem) => sem.dias.map((dia) => [dia, sem])) ?? []);
    // Lo que acabas de apuntar o mover a otro día no se queda escondido.
    const nuevo = gastoNuevo && gastos.find((g) => g.id === gastoNuevo);
    if (nuevo && semanaDe.has(isoLocal(new Date(nuevo.cuando)))) abrirSemana(semanaDe.get(isoLocal(new Date(nuevo.cuando))).numero, semanas[0].numero);
    const arriba = fijos.length ? [crearCabezaFijos(fijos), ...fijos.map((gasto) => crearFilaGasto(gasto, i++))] : [];
    el.gastosLista.replaceChildren(...arriba, ...dias.flatMap((dia, d) => {
      const semana = semanaDe.get(dia.dia);
      const primero = semana?.dias[0] === dia.dia;
      const abierta = !semana || semanaAbierta(semana.numero, semanas[0].numero);
      const cabeza = primero ? [crearCabezaSemana(semana, abierta)] : [];
      if (!abierta) return cabeza;
      const hueco = conHuecos && d > 0 && !primero ? huecoEntre(dias[d - 1].dia, dia.dia) : null;
      const filas = [
        ...(hueco ? [crearHueco(hueco, d)] : []),
        crearDiaGastos(dia, pesos[d], d),
        ...dia.gastos.map((gasto) => crearFilaGasto(gasto, i++, undefined, reyes.has(gasto.id))),
      ];
      // La semana que acabas de abrir cae en cascada, fila a fila.
      if (semana && semana.numero === semanaDesplegada) {
        for (const fila of filas) {
          fila.classList.add("is-despliega");
          fila.style.setProperty("--k", Math.min(desplegadas++, 14));
        }
      }
      return [...cabeza, ...filas];
    }));
    semanaDesplegada = null;
    reyesAntes = reyes;
  }
  cascadaGastos = false;
  gastoNuevo = null;
  pintarPresupuesto();
  const nada = visibles.length === 0 && (n > 0 || busqueda.trim() !== "");
  // Si está en otro viaje, ya lo dice la lista de abajo.
  el.gastosVacio.hidden = (n > 0 && !nada) || (nada && !el.otros.hidden);
  el.gastosVacio.textContent = nada ? tr("buscar.nada", { busqueda: busqueda.trim() }) : tr("gastos.vacio");
  el.gastosVacio.classList.toggle("is-busqueda", nada);
  pintarEjemplos(n === 0 && !nada);
  el.buscarAbrir.hidden = !hayLupa;
  const calor = calendarioCalor(gastos, { desde: presupuesto?.desde, hasta: presupuesto?.hasta });
  el.calorAbrir.hidden = !calor || calor.dias < 2;
  if (el.calorAbrir.hidden) cerrarCalor();
  else if (!el.calor.hidden) pintarCalor();
  pintarBotonGaleria();
  pintarBotonPapelera();
  el.gastosVaciar.hidden = n === 0;
  el.gastosCsv.hidden = n === 0;
  el.gastosTabla.hidden = n === 0;
  el.gastosCompartir.hidden = n === 0;
  el.elegirAbrir.hidden = n < 2 && gastosElegidos === null;
  marcarElegidos();
  pintarGemelos();
}

// Conceptos que son lo mismo escrito distinto. Pregunto por uno cada vez, el que
// más gastos junta, y si dices que no, no vuelve a salir.
const SEPARADOS_KEY = "conceptosSeparados";
const SEPARADOS_MAX = 60;
let conceptosSeparados = [];
let gemeloPuesto = null;

function pintarGemelos() {
  const [grupo] = gastosElegidos === null ? conceptosGemelos(gastos, conceptosSeparados) : [];
  const antes = gemeloPuesto?.clave;
  gemeloPuesto = grupo ?? null;
  el.gemelos.hidden = !grupo;
  if (!grupo) return;
  const otros = grupo.otros.map((c) => `«${c}»`);
  el.gemelosTexto.textContent = tr("gemelos.pregunta", {
    otros: otros.length > 1 ? `${otros.slice(0, -1).join(", ")}${tr("gemelos.y")}${otros.at(-1)}` : otros[0],
    principal: grupo.principal,
  });
  el.gemelosTexto.title = el.gemelosTexto.textContent;
  el.gemelosJuntar.title = tr("gemelos.juntarTitulo", { n: grupo.veces, principal: grupo.principal });
  if (antes !== grupo.clave) restartAnimation(el.gemelos, "is-nuevo");
}

function onJuntarGemelos() {
  if (!gemeloPuesto) return;
  const { principal, otros } = gemeloPuesto;
  const { lista, antes } = juntarConceptos(gastos, principal, otros);
  if (!antes.length) return;
  gastos = lista;
  guardarViajes();
  pintarGastos();
  for (const g of gastos) {
    if (g.concepto !== principal) continue;
    const fila = el.gastosLista.querySelector(`[data-id="${g.id}"]`);
    if (fila) restartAnimation(fila, "is-juntada");
  }
  const n = antes.length === 1 ? tr("gastos.uno") : tr("gastos.n", { n: antes.length });
  ofrecerDeshacer({ varios: { conceptos: antes, texto: tr("gemelos.hecho", { n, principal }) } });
}

function onGemelosNo() {
  if (!gemeloPuesto) return;
  conceptosSeparados = [...conceptosSeparados, gemeloPuesto.clave].slice(-SEPARADOS_MAX);
  chrome.storage.local.set({ [SEPARADOS_KEY]: conceptosSeparados }).catch((error) => console.warn("No se pudo guardar", error));
  pintarGemelos();
}

// Tus etiquetas debajo de la lupa: pulsando una, la buscas; otra vez, la sueltas.
function pintarEtiquetas() {
  const todas = el.buscar.hidden ? [] : etiquetasDelViaje(gastos);
  el.etiquetas.hidden = todas.length === 0;
  const buscada = normalizar(busqueda.trim());
  const antes = el.etiquetas.dataset.claves;
  el.etiquetas.dataset.claves = todas.map((e) => e.clave).join(" ");
  el.etiquetas.replaceChildren(...todas.map((e, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "etiqueta";
    boton.style.setProperty("--i", i);
    const elegida = buscada === `#${e.clave}`;
    boton.setAttribute("aria-pressed", String(elegida));
    const nombre = document.createElement("span");
    nombre.textContent = `#${e.nombre}`;
    const n = document.createElement("span");
    n.className = "etiqueta__n";
    n.textContent = e.n;
    boton.append(nombre, n);
    boton.title = tr("etiquetas.una", { nombre: e.nombre, n: e.n, valor: `${nf.format(e.total)} ${e.to}` });
    boton.addEventListener("click", () => {
      el.buscarCampo.value = elegida ? "" : `#${e.nombre}`;
      busqueda = el.buscarCampo.value;
      pintarGastos();
      el.etiquetas.querySelectorAll(".etiqueta")[i]?.focus();
    });
    return boton;
  }));
  // Solo entran en cascada al aparecer, no cada vez que se repinta la lista.
  el.etiquetas.classList.toggle("is-entrando", antes !== el.etiquetas.dataset.claves);
}

function pintarBusqueda(visibles) {
  pintarEtiquetas();
  // Con ">50" o "ayer" sale la pastilla con el filtro, que salta cuando cambia.
  const { dia, resto } = leerDiaBusqueda(el.buscar.hidden ? "" : busqueda);
  const { importe } = leerImporteBusqueda(resto);
  const filtro = [dia && textoFiltroDia(dia), importe && textoFiltroImporte(importe)].filter(Boolean).join(" · ");
  if (el.buscarImporte.textContent !== filtro) {
    el.buscarImporte.textContent = filtro;
    el.buscarImporte.hidden = !filtro;
    if (filtro) restartAnimation(el.buscarImporte, "is-nuevo");
  }
  const texto = el.buscar.hidden || !busqueda.trim() ? ""
    : visibles.length === 0 ? tr("buscar.ninguno")
      : tr(visibles.length === 1 ? "buscar.uno" : "buscar.total", { n: visibles.length, total: textoTotales(sumarPorDivisa(visibles)) });
  if (el.buscarTotal.textContent === texto) return;
  el.buscarTotal.textContent = texto;
  el.buscarTotal.classList.toggle("is-nada", visibles.length === 0);
  if (texto) restartAnimation(el.buscarTotal, "is-tic");
}

function abrirBusqueda() {
  cerrarCategorias();
  filtroCategoria = null;
  el.buscar.hidden = false;
  el.buscarAbrir.setAttribute("aria-expanded", "true");
  restartAnimation(el.buscar, "is-nuevo");
  pintarGastos();
  el.buscarCampo.focus();
}

const OTROS_A_LA_VISTA = 3;

function pintarOtrosViajes() {
  const hallados = el.buscar.hidden ? [] : buscarEnOtros(viajes, busqueda);
  const habia = !el.otros.hidden;
  el.otros.hidden = hallados.length === 0;
  const clave = JSON.stringify([idiomaActual(), busqueda, hallados.map((h) => [h.viaje.id, h.viaje.nombre, h.gastos])]);
  if (el.otrosLista.dataset.clave === clave) return;
  el.otrosLista.dataset.clave = clave;
  el.otros.classList.toggle("is-nuevo", !habia);
  el.otrosLista.scrollTop = 0;
  el.otrosLista.replaceChildren(...hallados.map(({ viaje, archivado, gastos: suyos }, i) => {
    const grupo = document.createElement("li");
    grupo.className = "otros__viaje";
    grupo.style.setProperty("--i", i);
    grupo.style.setProperty("--acento-fila", `var(--viaje-${viaje.color})`);
    const cabeza = document.createElement("p");
    cabeza.className = "otros__cabeza";
    const nombre = document.createElement("span");
    nombre.className = "otros__nombre";
    nombre.textContent = archivado ? `${nombreViaje(viaje)} · ${tr("otros.archivado")}` : nombreViaje(viaje);
    const total = document.createElement("span");
    total.className = "otros__total";
    total.textContent = tr(suyos.length === 1 ? "buscar.uno" : "buscar.total", { n: suyos.length, total: textoTotales(sumarPorDivisa(suyos)) });
    cabeza.append(nombre, total);
    const filas = suyos.map((gasto) => crearFilaOtro(gasto, viaje, archivado));
    grupo.append(cabeza, ...filas.slice(0, OTROS_A_LA_VISTA));
    if (filas.length > OTROS_A_LA_VISTA) {
      const mas = document.createElement("button");
      mas.type = "button";
      mas.className = "otros__mas";
      mas.textContent = tr("otros.mas", { n: filas.length - OTROS_A_LA_VISTA });
      mas.addEventListener("click", () => {
        mas.replaceWith(...filas.slice(OTROS_A_LA_VISTA));
        filas[OTROS_A_LA_VISTA].focus();
      });
      grupo.append(mas);
    }
    return grupo;
  }));
}

// En un viaje archivado no hay adónde ir hasta que lo saques: solo se lee.
function crearFilaOtro(gasto, viaje, archivado) {
  const fila = document.createElement(archivado ? "p" : "button");
  fila.className = "otros__gasto";
  if (archivado) fila.tabIndex = -1;
  const que = document.createElement("span");
  que.className = "otros__que";
  que.append(`${emojiCategoria(gasto.categoria)} `, ...trozosResaltados(gasto.concepto || tr("gastos.sinConcepto"), busqueda).map(({ texto, resaltado }) => (
    resaltado ? Object.assign(document.createElement("mark"), { className: "gastos__marca", textContent: texto }) : texto)));
  que.title = [gasto.concepto, gasto.nota].filter(Boolean).join(" · ");
  const dia = document.createElement("span");
  dia.className = "otros__dia";
  dia.textContent = nombreDia(isoLocal(new Date(gasto.cuando)), hoy());
  const valor = document.createElement("span");
  valor.className = "otros__valor";
  valor.textContent = `${nf.format(gasto.valor)} ${gasto.to}`;
  fila.append(que, dia, valor);
  if (!archivado) {
    fila.type = "button";
    fila.title = tr("otros.ir", { viaje: nombreViaje(viaje) });
    fila.addEventListener("click", () => irAlGasto(viaje.id, gasto.id));
  }
  return fila;
}

// Cambia de viaje sin soltar lo que buscabas, y señala el que has pulsado.
function irAlGasto(viajeId, gastoId) {
  const buscado = busqueda;
  ponerViaje(elegirViaje(viajes, viajeId));
  buscarEnGastos(buscado);
  const fila = el.gastosLista.querySelector(`[data-id="${CSS.escape(gastoId)}"]`);
  if (!fila) return;
  fila.scrollIntoView({ block: "center", behavior: sinMovimiento.matches ? "auto" : "smooth" });
  fila.classList.remove("is-nueva");
  restartAnimation(fila, "suelto-vuelve");
}

function buscarEnGastos(texto) {
  if (el.buscar.hidden) abrirBusqueda();
  el.buscarCampo.value = texto;
  busqueda = texto;
  pintarGastos();
}

// Sin pintar: quien la cierra ya pinta después.
function cerrarBusqueda() {
  if (el.buscar.hidden) return false;
  el.buscar.hidden = true;
  busqueda = "";
  el.buscarCampo.value = "";
  el.buscarTotal.textContent = "";
  el.buscarImporte.textContent = "";
  el.buscarImporte.hidden = true;
  el.buscarAbrir.setAttribute("aria-expanded", "false");
  return true;
}

// Si lo que apuntas no casa con lo que buscas, no lo verías: fuera la búsqueda.
function dejarVerGasto(gasto) {
  if (busqueda && buscarGastos([gasto], busqueda).length === 0) cerrarBusqueda();
}

function onTeclaBuscar(event) {
  if (event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  // El primer Escape borra lo escrito; el segundo, cierra.
  if (el.buscarCampo.value) {
    el.buscarCampo.value = "";
    busqueda = "";
  } else {
    cerrarBusqueda();
    el.buscarAbrir.focus();
  }
  pintarGastos();
}

// Lo que queda, en todas sus medidas, de la más larga a la más corta.
let frasesQueda = [];

function ajustarFraseQueda() {
  const nodo = el.presupuestoTexto;
  for (const frase of frasesQueda) {
    nodo.textContent = frase;
    if (nodo.scrollWidth <= nodo.clientWidth) break;
  }
  // Si va la corta, la entera al pasar el ratón.
  nodo.title = nodo.textContent === frasesQueda[0] ? "" : frasesQueda[0] ?? "";
}

function pintarPresupuesto() {
  const { pendientes } = viajeActivo(viajes);
  const estado = estadoPresupuesto(presupuesto, gastos, hoy(), pendientes);
  el.presupuestoAnadir.hidden = Boolean(estado);
  el.presupuestoVer.hidden = !estado;
  pintarCurvaBoton();
  pintarMaletaBoton();
  pintarEnsayo();
  if (!estado) {
    delete el.presupuestoVer.dataset.tono;
    el.presupuestoHucha.hidden = true;
    el.presupuestoDeMas.hidden = true;
    return;
  }
  const dinero = (n) => `${nf.format(n)} ${presupuesto.to}`;
  const dia = diaDelViaje(presupuesto, gastos);
  // Si a este ritmo no llegas, eso importa más que el "al día", que pasa al título.
  // Y "Quedan" a secas y sin divisa, que si no la fecha no cabe.
  const llega = hastaCuandoLlega(presupuesto, gastos, hoy(), pendientes);
  const alli = llega ? pintarAlDiaAlli(null) : pintarAlDiaAlli(estado.porDia);
  frasesQueda = frasesPresupuesto(estado, presupuesto.to, { llega: llega && fechaCorta(llega), alli: Boolean(alli) });
  // Antes de salir, el hueco del "Día 3/7" es para la cuenta atrás.
  const falta = dia ? null : cuentaAtras(presupuesto);
  el.presupuestoDia.hidden = !dia && falta === null;
  el.presupuestoDia.classList.toggle("is-cuenta", falta !== null);
  if (dia) el.presupuestoDia.textContent = tr("presupuesto.dia", dia);
  if (falta !== null) {
    const texto = textoCuentaAtras(falta);
    if (el.presupuestoDia.textContent !== texto) restartAnimation(el.presupuestoDia, "is-despega");
    el.presupuestoDia.textContent = texto;
  }
  // Después del "Día 3/7", que es quien le quita el sitio.
  ajustarFraseQueda();
  el.presupuestoVer.title = tr("presupuesto.titulo", {
    gastado: nf.format(estado.gastado), importe: dinero(presupuesto.importe), fecha: fechaLarga(presupuesto.hasta),
  });
  if (alli) el.presupuestoVer.title += `\n${tr("presupuesto.alliTitulo", { porDia: dinero(estado.porDia), importe: alli })}`;
  if (llega) el.presupuestoVer.title += `\n${tr("presupuesto.llegaTitulo", { fecha: fechaLarga(llega), porDia: dinero(estado.porDia) })}`;
  if (falta !== null) el.presupuestoVer.title += `\n${tr(falta === 1 ? "presupuesto.saleManana" : "presupuesto.saleEl", { fecha: fechaLarga(presupuesto.desde), n: falta })}`;
  pintarHucha();
  pintarCambioMarca();
  if (estado.pendiente > 0) {
    el.presupuestoVer.title += `\n${tr("pendientes.presupuesto", { pendiente: dinero(estado.pendiente), libre: dinero(estado.libre) })}`;
  }
  const prevision = previsionViaje(presupuesto, gastos, hoy(), pendientes);
  if (prevision) el.presupuestoVer.title += `\n${textoPrevision(prevision, presupuesto.importe)}`;
  pintarDiasDeMas(pendientes);
  // La marca es hasta dónde deberías llevar gastado al acabar hoy, si fueras
  // parejo. El último día no la pongo: estaría pegada al final y no dice nada.
  const marca = dia && dia.dia < dia.total;
  el.presupuestoHoy.hidden = !marca;
  if (marca) {
    el.presupuestoHoy.style.left = `${(dia.dia / dia.total) * 100}%`;
    el.presupuestoHoy.classList.toggle("is-adelantado", estado.fraccion > dia.dia / dia.total);
    el.presupuestoVer.title += `\n${tr("presupuesto.marca", dia)}`;
  }
  pintarLoDeHoy();
  const racha = pintarRacha();
  if (racha) el.presupuestoVer.title += `\n${racha}`;
  const leido = !el.presupuestoDia.hidden ? `${el.presupuestoDia.textContent}. ${frasesQueda[0]}` : frasesQueda[0];
  el.presupuestoVer.setAttribute("aria-label", `${leido}. ${el.presupuestoVer.title}`);
  el.presupuestoLleno.style.width = `${Math.min(estado.fraccion, 1) * 100}%`;
  // Detrás de lo gastado, una sombra hasta donde llegarías al acabar.
  const lleno = Math.min(estado.fraccion, 1);
  const hasta = prevision ? Math.min(prevision.fraccion, 1) : lleno;
  el.presupuestoRitmo.style.left = `${lleno * 100}%`;
  el.presupuestoRitmo.style.width = `${Math.max(hasta - lleno, 0) * 100}%`;
  // Lo pendiente, a rayas justo detrás de lo gastado: es dinero que ya tiene dueño.
  el.presupuestoPendiente.style.left = `${lleno * 100}%`;
  el.presupuestoPendiente.style.width = `${Math.max(Math.min(lleno + estado.fraccionPendiente, 1) - lleno, 0) * 100}%`;
  el.presupuestoRitmo.classList.toggle("is-pasa", Boolean(prevision) && prevision.fraccion > 1 + PREVISION_JUSTA);
  // El temblor solo al pasarte, no cada vez que abres el panel ya pasado.
  const antes = el.presupuestoVer.dataset.tono;
  el.presupuestoVer.dataset.tono = estado.tono;
  if (antes && antes !== "pasado" && estado.tono === "pasado") restartAnimation(el.presupuestoVer, "is-alarma");
  if (antes === "bien" && estado.tono === "justo") restartAnimation(el.presupuestoVer, "is-justo");
  pintarLoQueSeLleva();
}

// Detrás de lo de al día, lo mismo en la divisa de allí, como la sugerencia del
// cajero: solo si la de arriba va a la del presupuesto, que si no no tengo tasa.
function pintarAlDiaAlli(porDia) {
  const from = el.from.value;
  const cantidad = el.to.value === presupuesto.to && from !== presupuesto.to ? alDiaAlli(porDia, rate) : null;
  const nodo = el.presupuestoAlli;
  const habia = nodo.dataset.clave;
  nodo.hidden = cantidad === null;
  if (cantidad === null) {
    delete nodo.dataset.clave;
    return null;
  }
  const importe = `${nfEntero.format(cantidad)} ${from}`;
  nodo.dataset.clave = importe;
  nodo.replaceChildren(
    Object.assign(document.createElement("span"), { className: "presupuesto__alli-bandera", textContent: banderaDivisa(from) }),
    tr("presupuesto.alli", { importe }),
  );
  if (habia && habia !== importe) restartAnimation(nodo, "is-tic");
  return importe;
}

// La llama se aviva al aparecer y cuando cambia, no cada vez que se repinta.
// Solo el aro: la cifra ya sale en "Hoy", debajo del total. El respingo, al
// pasarte, no cada vez que lo pinto.
function pintarLoDeHoy() {
  const r = loDeHoy(presupuesto, gastos);
  const nodo = el.hoy;
  const antes = nodo.dataset.tono;
  nodo.hidden = !r;
  if (!r) {
    delete nodo.dataset.tono;
    return;
  }
  const lleno = Math.min(r.fraccion, 1) * 100;
  el.hoyLleno.style.strokeDasharray = `${lleno} 100`;
  const dinero = (n) => `${nf.format(n)} ${presupuesto.to}`;
  nodo.title = r.toca === 0 ? tr("presupuesto.hoyNada")
    : r.tono === "pasado" ? tr("presupuesto.hoyPasado", { pasado: dinero(r.gastado - r.toca), toca: dinero(r.toca) })
    : tr("presupuesto.hoyLlevas", { gastado: nf.format(r.gastado), toca: dinero(r.toca) });
  nodo.setAttribute("aria-label", nodo.title);
  nodo.dataset.tono = r.tono;
  if (antes && antes !== "pasado" && r.tono === "pasado") restartAnimation(nodo, "is-pasa");
}

function pintarRacha() {
  const racha = rachaPresupuesto(presupuesto, gastos);
  const nodo = el.presupuestoRacha;
  const antes = nodo.dataset.dias;
  nodo.hidden = !racha;
  nodo.dataset.dias = `${viajes.activo}:${racha?.dias ?? 0}`;
  if (!racha) return "";
  nodo.textContent = `🔥 ${racha.dias}`;
  nodo.title = tr("presupuesto.racha", { dias: racha.dias, toca: `${nf.format(racha.toca)} ${racha.to}` });
  if (antes !== nodo.dataset.dias) restartAnimation(nodo, "is-sube");
  return nodo.title;
}

function editarPresupuesto() {
  noVaciar();
  cerrarEnsayo();
  const to = presupuesto?.to ?? el.to.value;
  el.presupuestoCodigo.textContent = to;
  el.presupuestoImporte.value = presupuesto ? nf.format(presupuesto.importe) : "";
  el.presupuestoDesde.value = inicioDelViaje(presupuesto, gastos);
  ajustarHasta();
  // Una semana si no hay nada, que es lo que dura un viaje normal.
  const [a, m, d] = el.presupuestoHasta.min.split("-").map(Number);
  el.presupuestoHasta.value = presupuesto?.hasta ?? isoLocal(new Date(a, m - 1, d + 6));
  el.presupuestoQuitar.hidden = !presupuesto;
  pintarSugerido();
  pintarCamposTopes();
  el.presupuestoForm.hidden = false;
  el.presupuesto.hidden = true;
  el.gastosForm.hidden = true;
  restartAnimation(el.presupuestoForm, "is-nuevo");
  el.presupuestoImporte.focus();
  el.presupuestoImporte.select();
}

// Solo al crearlo: si ya tienes uno, esa cifra la decidiste tú.
function pintarSugerido() {
  const hasta = el.presupuestoHasta.value;
  const to = el.presupuestoCodigo.textContent;
  const sugerido = presupuesto || !hasta ? null
    : presupuestoSugerido(viajes, to, diasHasta(hasta, el.presupuestoDesde.value || hoy()), adondeVas(to));
  el.presupuestoSugerido.hidden = !sugerido;
  if (!sugerido) return;
  el.presupuestoSugerido.dataset.importe = sugerido.importe;
  const alli = sugerido.destino ? "Alli" : "";
  el.presupuestoSugerido.textContent = tr(`presupuesto.sugerido${alli}${sugerido.dias === 1 ? "Uno" : ""}`, {
    porDia: nfEntero.format(sugerido.porDia),
    dias: sugerido.dias,
    importe: `${nfEntero.format(sugerido.importe)} ${sugerido.to}`,
    pais: `${banderaDivisa(sugerido.destino ?? "")} ${nombrePais(sugerido.alli ?? null)}`.trim(),
  });
  el.presupuestoSugerido.title = tr(`presupuesto.sugerido${alli}Titulo${sugerido.viajes === 1 ? "Uno" : ""}`, { n: sugerido.viajes, anio: PPA_ANIO });
}

// Adónde va el viaje y a cuánto está hoy, con las tasas de la rejilla de otras
// divisas, que ya están pedidas. Si aún no han llegado, la sugerencia va sin ajustar.
function adondeVas(to) {
  const destino = destinoDelViaje(viajeActivo(viajes), { aqui: to, from: el.from.value });
  if (!destino || !tasasBase) return destino ? { destino } : {};
  const de = (code) => (code === tasasBase.de ? 1 : tasasBase.rates[code]);
  const tasa = de(to) / de(destino);
  return Number.isFinite(tasa) ? { destino, tasa, idiomas: navigator.languages } : {};
}

function onSugerido() {
  el.presupuestoImporte.value = nfEntero.format(Number(el.presupuestoSugerido.dataset.importe));
  pintarTopesSugeridos();
  restartAnimation(el.presupuestoImporte, "is-puesto");
  el.presupuestoImporte.focus();
}

function dejarDeEditarPresupuesto() {
  if (el.presupuestoForm.hidden) return false;
  el.presupuestoForm.hidden = true;
  el.presupuesto.hidden = false;
  el.gastosForm.hidden = false;
  return true;
}

function ponerPresupuesto(nuevo) {
  presupuesto = nuevo;
  dejarDeEditarPresupuesto();
  pintarPresupuesto();
  pintarDesglose();
  (presupuesto ? el.presupuestoVer : el.presupuestoAnadir).focus();
  if (presupuesto) restartAnimation(el.presupuestoVer, "is-nuevo");
  guardarViajes();
}

function pintarCamposTopes() {
  el.presupuestoTopes.replaceChildren(...todasCategorias().map((categoria) => {
    const caja = document.createElement("label");
    caja.className = "presupuesto__tope";
    caja.innerHTML = iconoCategoria(categoria);
    const campo = Object.assign(document.createElement("input"), {
      type: "text", inputMode: "decimal", autocomplete: "off", spellcheck: false, placeholder: "—",
      className: "presupuesto__tope-campo",
      value: presupuesto?.categorias?.[categoria] ? nf.format(presupuesto.categorias[categoria]) : "",
    });
    campo.dataset.categoria = categoria;
    campo.setAttribute("aria-label", tr("presupuesto.tope", { nombre: nombreCategoria(categoria).toLowerCase() }));
    caja.title = campo.getAttribute("aria-label");
    caja.append(campo);
    return caja;
  }));
  pintarTopesSugeridos();
}

// Lo que sueles gastar en cada categoría, como pista en su campo vacío ("≈ 420")
// y en un botón que los pone. Cambia con el importe, que es de donde sale.
function topesQueSugiero() {
  const reparto = repartoHabitual(viajes, el.presupuestoCodigo.textContent);
  return { reparto, topes: topesSugeridos(reparto, leerImporte(el.presupuestoImporte.value)) };
}

function pintarTopesSugeridos() {
  const { reparto, topes } = topesQueSugiero();
  const vacios = [];
  for (const campo of el.presupuestoTopes.querySelectorAll("input")) {
    const sugerido = topes[campo.dataset.categoria];
    campo.placeholder = sugerido ? `≈ ${nfEntero.format(sugerido)}` : "—";
    if (sugerido && !campo.value.trim()) vacios.push(campo.dataset.categoria);
  }
  const boton = el.presupuestoTopesSugeridos;
  const antes = boton.hidden;
  boton.hidden = vacios.length === 0;
  if (boton.hidden) return;
  // Los dos vacíos que más pesan, que los seis no caben en una línea.
  const lista = Object.entries(topes).filter(([c]) => vacios.includes(c)).sort((a, b) => b[1] - a[1]).slice(0, 2)
    .map(([c, n]) => `${emojiCategoria(c)} ${nfEntero.format(n)}`).join(" · ");
  boton.textContent = tr("topes.sugeridos", { lista });
  boton.title = tr(reparto.viajes === 1 ? "topes.sugeridosTituloUno" : "topes.sugeridosTitulo", { n: reparto.viajes });
  if (antes) restartAnimation(boton, "is-entra");
}

function onTopesSugeridos() {
  const { topes } = topesQueSugiero();
  let i = 0;
  for (const campo of el.presupuestoTopes.querySelectorAll("input")) {
    const sugerido = topes[campo.dataset.categoria];
    if (!sugerido || campo.value.trim()) continue;
    campo.value = nf.format(sugerido);
    campo.style.setProperty("--i", i++);
    restartAnimation(campo, "is-sugerido");
  }
  pintarTopesSugeridos();
  el.presupuestoTopes.querySelector("input")?.focus();
}

// Vacío es sin tope; lo que no sea un número de verdad, error, que un "2o" no
// se tiene que quedar en nada sin avisar.
function leerCamposTopes() {
  const topes = {};
  for (const campo of el.presupuestoTopes.querySelectorAll("input")) {
    if (!campo.value.trim()) continue;
    const n = leerImporte(campo.value);
    if (!(n > 0)) return { mal: campo };
    topes[campo.dataset.categoria] = n;
  }
  return { topes };
}

// La vuelta no puede ser antes de hoy ni antes de salir.
function ajustarHasta() {
  const desde = el.presupuestoDesde.value;
  el.presupuestoHasta.min = desde > hoy() ? desde : hoy();
}

function onGuardarPresupuesto(event) {
  event.preventDefault();
  const desde = el.presupuestoDesde.value;
  const hasta = el.presupuestoHasta.value;
  const { topes, mal: topeMal } = leerCamposTopes();
  if (topeMal) {
    restartAnimation(topeMal, "is-mal");
    topeMal.focus();
    return;
  }
  const nuevo = leerPresupuesto({
    importe: leerImporte(el.presupuestoImporte.value),
    to: el.presupuestoCodigo.textContent,
    hasta,
    desde: desde || null,
    categorias: topes,
  });
  if (!nuevo) {
    const mal = !(leerImporte(el.presupuestoImporte.value) > 0) ? el.presupuestoImporte
      : desde && hasta && desde > hasta ? el.presupuestoDesde : el.presupuestoHasta;
    restartAnimation(mal, "is-mal");
    mal.focus();
    return;
  }
  const { destino = null, tasa = null } = adondeVas(nuevo.to);
  ponerPresupuesto(marcarPresupuesto(nuevo, presupuesto, destino, tasa));
}

// Con más de diez muñecos ya no se cuentan de un vistazo: el resto va en número.
const GENTE_VISIBLE = 10;

function pintarGente() {
  const caben = Math.min(reparto.personas, GENTE_VISIBLE);
  const hay = el.cuentaGente.querySelectorAll(".cuenta__muneco").length;
  for (let i = hay; i < caben; i++) {
    const muneco = document.createElement("span");
    muneco.className = "cuenta__muneco";
    if (hay > 0) muneco.classList.add("is-nuevo");
    muneco.innerHTML = '<svg viewBox="0 0 10 12"><circle cx="5" cy="3" r="2.2"/><path d="M1 11.5a4 4 0 0 1 8 0z"/></svg>';
    const resto = el.cuentaGente.querySelector(".cuenta__mas-gente");
    if (resto) resto.before(muneco);
    else el.cuentaGente.append(muneco);
  }
  [...el.cuentaGente.querySelectorAll(".cuenta__muneco")].slice(caben).forEach((m) => m.remove());
  let resto = el.cuentaGente.querySelector(".cuenta__mas-gente");
  if (reparto.personas > GENTE_VISIBLE) {
    if (!resto) {
      resto = document.createElement("span");
      resto.className = "cuenta__mas-gente";
      el.cuentaGente.append(resto);
    }
    resto.textContent = `+${reparto.personas - GENTE_VISIBLE}`;
  } else {
    resto?.remove();
  }
}

function repartoDeLaCuenta() {
  const from = el.from.value;
  const tasa = from === el.to.value ? null : rate;
  if (!reparto.porPlatos) return repartirCuenta(cantidadOrigen(), tasa, reparto, comision);
  return repartirPorPlatos(cantidadOrigen(), tasa, reparto, platosCuenta.map((t) => evaluar(t ?? "")), comision);
}

function pintarCuenta() {
  if (el.cuenta.hidden) return;
  const from = el.from.value;
  const to = el.to.value;
  const calculado = repartoDeLaCuenta();
  // Si lo pedido pasa de la cuenta no hay reparto que enseñar, solo el aviso.
  const r = calculado?.pasa ? null : calculado;
  const solo = reparto.personas === 1;

  const porPlatos = reparto.porPlatos && !solo;
  el.cuentaEtiqueta.textContent = tr(solo ? "cuenta.conPropina" : porPlatos ? "cuenta.tuPagas" : "cuenta.cadaUno");
  const cifra = r ? `${nf.format(r.cadaUno)} ${from}` : "—";
  if (el.cuentaCifra.textContent !== cifra) {
    const habia = el.cuentaCifra.textContent !== "—";
    el.cuentaCifra.textContent = cifra;
    if (habia && r) restartAnimation(el.cuentaCifra, "is-tic");
  }
  el.cuentaCifra.title = r && !solo ? tr("cuenta.redondeo") : "";
  el.cuentaTuyo.textContent = r?.cadaUnoTuyo != null ? `≈ ${nf.format(r.cadaUnoTuyo)} ${to}` : "";
  el.cuentaTuyo.title = comision > 0 ? tr("gastos.comision", { pct: tr("pct", { n: nfComision.format(comision) }) }) : "";
  el.cuentaRedondear.setAttribute("aria-pressed", String(reparto.redondear));
  el.cuentaRedondear.textContent = reparto.redondear && r?.sobra >= 0.005
    ? tr("cuenta.redondeado", { sobra: nf.format(r.sobra) })
    : tr(reparto.redondear ? "cuenta.redondeadoYa" : "cuenta.redondear");

  pintarPropinaHabitual(from);
  el.cuentaN.textContent = reparto.personas;
  el.cuentaN.setAttribute("aria-label", solo ? tr("cuenta.una") : tr("cuenta.personas", { n: reparto.personas }));
  el.cuentaMenos.disabled = reparto.personas <= 1;
  el.cuentaMas.disabled = reparto.personas >= PERSONAS_MAX;
  pintarGente();
  pintarPlatosCuenta(calculado, from);
  pintarPagoJusto(r?.cadaUno ?? null, from);
  pintarPagoCon(r?.cadaUno ?? null, from);
  el.cuentaCompartir.disabled = !r;
  pintarApuntarCuenta();

  if (!r) {
    // Pasándose ya hay un aviso en rojo; la pista de escribir la cuenta confundiría.
    el.cuentaPie.textContent = calculado?.pasa ? "" : tr("cuenta.nada");
    el.cuentaPie.classList.add("is-pista");
    return;
  }
  el.cuentaPie.classList.remove("is-pista");
  const total = `${nf.format(r.total)} ${from}`;
  const texto = document.createElement("span");
  texto.textContent = reparto.propina > 0
    ? tr("cuenta.pie", { cuenta: nf.format(r.total - r.propina), propina: nf.format(r.propina), total })
    : tr("cuenta.total", { total });
  const tuyo = document.createElement("span");
  tuyo.className = "cuenta__pie-tuyo";
  if (r.totalTuyo !== null) tuyo.textContent = `${nf.format(r.totalTuyo)} ${to}`;
  el.cuentaPie.replaceChildren(texto, tuyo);
}

// Una fila por persona: lo que pidió y lo que le toca. Las filas se rehacen solo
// si cambia la gente, que si no el campo perdería el foco a cada tecla.
function pintarPlatosCuenta(calculado, from) {
  const porPlatos = reparto.porPlatos && reparto.personas > 1;
  el.cuentaModos.style.setProperty("--indice", reparto.porPlatos ? 1 : 0);
  for (const b of el.cuentaModos.querySelectorAll(".rango")) {
    const activo = (b.dataset.modo === "platos") === reparto.porPlatos;
    b.classList.toggle("is-activo", activo);
    b.setAttribute("aria-pressed", String(activo));
  }
  el.cuentaGente.hidden = porPlatos;
  el.cuentaPlatos.hidden = !porPlatos;
  el.cuentaComun.hidden = !porPlatos;
  if (!porPlatos) return;

  const gente = viajeActivo(viajes).gente;
  const nombres = Array.from({ length: reparto.personas }, (_, i) => nombrePersona(gente, i));
  const clave = nombres.join("|");
  if (el.cuentaPlatos.dataset.clave !== clave) {
    const nuevas = el.cuentaPlatos.dataset.clave !== undefined;
    el.cuentaPlatos.dataset.clave = clave;
    const habia = el.cuentaPlatos.children.length;
    el.cuentaPlatos.replaceChildren(...nombres.map((nombre, i) => {
      const fila = document.createElement("label");
      fila.className = "cuenta__plato";
      fila.style.setProperty("--i", i);
      if (nuevas && i >= habia) fila.classList.add("is-nueva");
      const cara = document.createElement("span");
      cara.className = "cuenta__plato-cara";
      cara.dataset.n = i % 6;
      cara.textContent = inicialPersona(gente, i);
      cara.setAttribute("aria-hidden", "true");
      const quien = document.createElement("span");
      quien.className = "cuenta__plato-nombre";
      quien.textContent = nombre;
      const campo = document.createElement("input");
      campo.className = "burbuja__campo cuenta__plato-campo";
      campo.inputMode = "decimal";
      campo.autocomplete = "off";
      campo.spellcheck = false;
      campo.placeholder = tr("cuenta.platoPista");
      campo.value = platosCuenta[i] ?? "";
      campo.setAttribute("aria-label", tr("cuenta.plato", { nombre }));
      campo.addEventListener("input", () => {
        platosCuenta[i] = campo.value;
        pintarCuenta();
      });
      campo.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const siguiente = el.cuentaPlatos.querySelectorAll(".cuenta__plato-campo")[i + 1];
        siguiente?.focus();
      });
      const paga = document.createElement("span");
      paga.className = "cuenta__plato-paga";
      fila.append(cara, quien, campo, paga);
      return fila;
    }));
  }

  const pasa = calculado?.pasa;
  const partes = pasa ? null : calculado?.partes;
  const mayor = Math.max(0, ...(partes ?? []).map((p) => p.paga));
  [...el.cuentaPlatos.children].forEach((fila, i) => {
    const parte = partes?.[i];
    const texto = parte ? nf.format(parte.paga) : "—";
    const paga = fila.querySelector(".cuenta__plato-paga");
    if (paga.textContent !== texto) {
      const antes = paga.textContent;
      paga.textContent = texto;
      if (antes && parte) restartAnimation(paga, "is-tic");
    }
    paga.setAttribute("aria-label", parte ? tr("cuenta.platoPaga", { importe: `${texto} ${from}` }) : "");
    // La barrita de fondo dice cuánto paga cada uno al lado del que más.
    fila.style.setProperty("--peso", parte && mayor > 0 ? (parte.paga / mayor).toFixed(3) : 0);
    const campo = fila.querySelector(".cuenta__plato-campo");
    const escrito = (platosCuenta[i] ?? "").trim();
    const mal = escrito !== "" && !(evaluar(escrito) >= 0);
    campo.toggleAttribute("aria-invalid", mal || Boolean(pasa && escrito));
  });

  const nodo = el.cuentaComun;
  const antes = nodo.dataset.estado;
  if (pasa) {
    nodo.textContent = tr("cuenta.pasa", { pasa: `${nf.format(pasa)} ${from}` });
    nodo.dataset.estado = "pasa";
    if (antes !== "pasa") restartAnimation(nodo, "is-mal");
  } else if (calculado) {
    nodo.textContent = calculado.comun >= 0.005
      ? tr("cuenta.comun", { comun: `${nf.format(calculado.comun)} ${from}`, cada: nf.format(calculado.comun / reparto.personas) })
      : tr("cuenta.comunNada");
    nodo.dataset.estado = "bien";
  } else {
    nodo.textContent = "";
    delete nodo.dataset.estado;
  }
}

function cambiarModoCuenta(modo) {
  const porPlatos = modo === "platos";
  if (porPlatos === reparto.porPlatos) return;
  reparto = { ...reparto, porPlatos };
  pintarCuenta();
  guardarReparto();
  if (porPlatos) el.cuentaPlatos.querySelector(".cuenta__plato-campo")?.focus();
}

// Si solo son monedas no lo enseño: para eso no hace falta ayuda.
function pintarPagoJusto(cantidad, from) {
  const justo = cantidad === null ? null : pagoJusto(cantidad, from);
  const caja = el.cuentaJustoBilletes;
  el.cuentaJusto.hidden = !justo?.billetes.length;
  if (el.cuentaJusto.hidden) {
    delete caja.dataset.clave;
    return;
  }
  const clave = `${from} ${justo.billetes.map((b) => `${b.valor}x${b.n}`).join(" ")} ${justo.monedas}`;
  if (caja.dataset.clave === clave) return;
  caja.dataset.clave = clave;
  const piezas = justo.billetes.map((b, i) => {
    const billete = document.createElement("span");
    billete.className = "billete";
    billete.style.setProperty("--i", i);
    billete.textContent = nfEntero.format(b.valor);
    if (b.n > 1) {
      const veces = document.createElement("span");
      veces.className = "billete__n";
      veces.textContent = `×${b.n}`;
      billete.append(veces);
    }
    return billete;
  });
  const lista = justo.billetes.map((b) => `${b.n} × ${nfEntero.format(b.valor)}`);
  if (justo.monedas > 0) {
    // En yenes las monedas son de 500 y de 100: "800", no "800,00".
    const importe = (Number.isInteger(justo.monedas) ? nfEntero : nf).format(justo.monedas);
    const monedas = document.createElement("span");
    monedas.className = "cuenta__monedas";
    monedas.style.setProperty("--i", piezas.length);
    monedas.textContent = `+ ${importe}`;
    monedas.title = tr("cuenta.monedas", { importe: `${importe} ${from}` });
    piezas.push(monedas);
    lista.push(tr("cuenta.monedas", { importe }));
  }
  caja.replaceChildren(...piezas);
  caja.setAttribute("aria-label", `${tr("cuenta.justoAria", { lista: lista.join(", ") })} (${from})`);
}

// Los billetes se rehacen solo si cambian, que si no la entrada de las
// pastillas saltaría con cada tecla.
function pintarPagoCon(cantidad, from) {
  const pagos = cantidad === null ? [] : pagosPosibles(cantidad, from);
  if (!pagos.includes(pagoCon)) pagoCon = null;
  el.cuentaPago.hidden = pagos.length === 0;
  const clave = `${from} ${pagos.join(" ")}`;
  if (el.cuentaBilletes.dataset.clave !== clave) {
    el.cuentaBilletes.dataset.clave = clave;
    el.cuentaBilletes.replaceChildren(...pagos.map((pago, i) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "burbuja__rapida";
      boton.style.setProperty("--i", i);
      boton.dataset.pago = pago;
      boton.textContent = nfEntero.format(pago);
      boton.setAttribute("aria-label", tr("cuenta.pagasConAria", { importe: `${nfEntero.format(pago)} ${from}` }));
      boton.addEventListener("click", () => {
        pagoCon = pagoCon === pago ? null : pago;
        pintarCuenta();
      });
      return boton;
    }));
  }
  for (const boton of el.cuentaBilletes.children) {
    boton.setAttribute("aria-pressed", String(Number(boton.dataset.pago) === pagoCon));
  }
  pintarVuelta(cantidad, from);
}

function pintarVuelta(cantidad, from) {
  const nodo = el.cuentaVuelta;
  const habia = nodo.hidden ? "" : nodo.textContent;
  nodo.hidden = pagoCon === null;
  if (pagoCon === null) return;
  const texto = tr("cuenta.vuelta", { importe: `${nf.format(vuelta(cantidad, pagoCon))} ${from}` });
  const billetes = vueltaEnBilletes(cantidad, pagoCon, from);
  if (`${texto}${billetes}` === habia) return;
  const frase = document.createElement("span");
  frase.textContent = texto;
  const como = document.createElement("span");
  como.className = "cuenta__vuelta-billetes";
  como.textContent = billetes;
  nodo.replaceChildren(frase, ...(billetes ? [como] : []));
  restartAnimation(nodo, habia ? "is-tic" : "is-entra");
}

async function onCompartirCuenta() {
  const from = el.from.value;
  const to = el.to.value;
  const calculado = repartoDeLaCuenta();
  const r = calculado?.pasa ? null : calculado;
  const texto = reparto.porPlatos && reparto.personas > 1
    ? platosParaCompartir(r, from, reparto, viajeActivo(viajes).gente)
    : cuentaParaCompartir(r, from, to, reparto);
  if (!texto) return;
  const bien = await copiar(texto);
  const boton = el.cuentaCompartir;
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  mostrarFlash([tr(bien ? "cuenta.copiada" : "compartir.fallo")], 2200);
}

function gastoDeCuenta() {
  const from = el.from.value;
  const to = el.to.value;
  const calculado = repartoDeLaCuenta();
  const r = calculado?.pasa ? null : calculado;
  const solo = reparto.personas === 1;
  return alCambioDelCajero(gastoDeLaCuenta(r, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    from, to, rate, comision,
    pago: pagoNuevo,
    cuando: Date.now(),
    concepto: tr(solo ? "cuenta.conceptoSolo" : "cuenta.concepto", { n: reparto.personas }),
  }), cajero);
}

const claveCuenta = (g) => `${viajes.activo} ${g.from} ${g.to} ${g.cantidad} ${g.valor} ${g.pago} ${g.concepto}`;

function pintarApuntarCuenta() {
  const gasto = gastoDeCuenta();
  const boton = el.cuentaApuntar;
  const hecho = gasto !== null && cuentaApuntada === claveCuenta(gasto);
  boton.disabled = !gasto;
  boton.classList.toggle("is-apuntado", hecho);
  boton.setAttribute("aria-disabled", String(hecho));
  const { nombre } = viajeActivo(viajes);
  const apuntado = nombre ? tr("cuenta.apuntado", { viaje: nombre }) : tr("cuenta.apuntadoGastos");
  const nota = comision === 0 ? ""
    : pagoNuevo === "efectivo" ? tr("pago.efectivoNota")
    : tr("gastos.comision", { pct: tr("pct", { n: nfComision.format(comision) }) });
  const que = tr(reparto.personas === 1 ? "cuenta.apuntarSolo" : "cuenta.apuntar");
  boton.title = hecho ? `${apuntado}. ${tr("cuenta.apuntadoTitulo")}` : [que, nota].filter(Boolean).join(". ");
  if (!gasto) {
    el.cuentaApuntarCifra.textContent = "+";
    boton.setAttribute("aria-label", que);
    return;
  }
  const valor = `${nf.format(gasto.valor)} ${gasto.to}`;
  el.cuentaApuntarCifra.textContent = hecho ? valor : `+ ${valor}`;
  boton.setAttribute("aria-label", hecho ? apuntado
    : tr("cuenta.apuntarAria", { cantidad: `${nf.format(gasto.cantidad)} ${gasto.from}`, valor }));
}

function onApuntarCuenta() {
  const gasto = gastoDeCuenta();
  if (!gasto || cuentaApuntada === claveCuenta(gasto)) return;
  gastos = apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  guardarViajes();
  cuentaApuntada = claveCuenta(gasto);
  pintarGastos();
  pintarApuntarCuenta();
  restartAnimation(el.cuentaApuntar, "is-hecho");
  restartAnimation(el.abrirGastos, "is-apuntado");
  monedaQueSube(`+${nf.format(gasto.valor)}`);
}

// La cartera queda tapada por el panel, así que la cifra sube desde la pastilla
// y se va, como cuando sumas puntos en un juego.
function monedaQueSube(texto) {
  const desde = el.cuentaApuntar.getBoundingClientRect();
  if (sinMovimiento.matches || !desde.width) return;
  const moneda = document.createElement("span");
  moneda.className = "moneda-vuela";
  moneda.setAttribute("aria-hidden", "true");
  moneda.textContent = texto;
  moneda.style.left = `${desde.left + desde.width / 2}px`;
  moneda.style.top = `${desde.top}px`;
  document.body.append(moneda);
  setTimeout(() => moneda.remove(), 900);
}

function guardarReparto() {
  try {
    chrome.storage.local.set({ [CUENTA_KEY]: reparto });
  } catch (error) {
    console.warn("No se pudo guardar la propina", error);
  }
}

// La de la divisa de la cuenta, que es la del sitio. Solo la sugiero: la que
// tengas guardada no la toco.
function pintarPropinaHabitual(from) {
  const pct = propinaHabitual(from);
  const boton = el.cuentaHabitual;
  boton.hidden = pct === null;
  if (pct === null) return;
  const texto = pct === 0 ? tr("cuenta.habitualNada") : tr("cuenta.habitual", { pct: tr("pct", { n: nfComision.format(pct) }) });
  const puesta = reparto.propina === pct;
  boton.classList.toggle("is-puesta", puesta);
  boton.title = puesta ? tr("cuenta.habitualPuesta")
    : pct === 0 ? tr("cuenta.habitualQuitar")
    : tr("cuenta.habitualPoner", { pct: tr("pct", { n: nfComision.format(pct) }) });
  boton.setAttribute("aria-label", `${texto}. ${boton.title}`);
  if (boton.dataset.code === from && boton.dataset.texto === texto) return;
  boton.dataset.code = from;
  boton.dataset.texto = texto;
  const bandera = document.createElement("span");
  bandera.className = "cuenta__habitual-bandera";
  bandera.textContent = banderaDivisa(from);
  const frase = document.createElement("span");
  frase.textContent = texto;
  boton.replaceChildren(bandera, frase);
  restartAnimation(boton, "is-entra");
}

function onPropinaHabitual() {
  const pct = propinaHabitual(el.from.value);
  if (pct === null || pct === reparto.propina) return;
  el.cuentaCampo.value = PROPINAS_RAPIDAS.includes(pct) ? "" : nfComision.format(pct);
  el.cuentaCampo.removeAttribute("aria-invalid");
  ponerPropina(pct);
  restartAnimation(el.cuentaHabitual, "is-salto");
}

function marcarPropina() {
  for (const boton of el.cuentaPropinas.children) {
    boton.setAttribute("aria-pressed", String(Number(boton.dataset.pct) === reparto.propina));
  }
}

function ponerPropina(pct) {
  reparto = { ...reparto, propina: pct };
  marcarPropina();
  pintarCuenta();
  guardarReparto();
}

function onRedondear() {
  reparto = { ...reparto, redondear: !reparto.redondear };
  pintarCuenta();
  guardarReparto();
}

function cambiarPersonas(paso) {
  const personas = Math.min(Math.max(reparto.personas + paso, 1), PERSONAS_MAX);
  if (personas === reparto.personas) return;
  reparto = { ...reparto, personas };
  pintarCuenta();
  restartAnimation(el.cuentaN, paso > 0 ? "is-sube" : "is-baja");
  guardarReparto();
}

function onCampoPropina() {
  const pct = leerPorcentaje(el.cuentaCampo.value, PROPINA_MAX);
  el.cuentaCampo.removeAttribute("aria-invalid");
  if (pct !== null) ponerPropina(pct);
}

function onTeclaCampoPropina(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (el.cuentaCampo.value.trim() !== "" && leerPorcentaje(el.cuentaCampo.value, PROPINA_MAX) === null) {
    el.cuentaCampo.setAttribute("aria-invalid", "true");
    restartAnimation(el.cuentaCampo, "is-mal");
  }
}

function abrirCuenta() {
  cerrarBurbuja();
  cerrarHistorial();
  cerrarGastos();
  cerrarComparar();
  el.cuenta.style.setProperty("--gastos-arriba", `${el.resultBox.offsetTop}px`);
  el.cuentaPropinas.replaceChildren(...PROPINAS_RAPIDAS.map((pct, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "burbuja__rapida";
    boton.style.setProperty("--i", i);
    boton.dataset.pct = pct;
    boton.textContent = pct === 0 ? tr("cuenta.sin") : tr("pct", { n: pct });
    boton.setAttribute("aria-label", pct === 0 ? tr("cuenta.sinAria") : tr("pct", { n: pct }));
    boton.addEventListener("click", () => {
      el.cuentaCampo.value = "";
      el.cuentaCampo.removeAttribute("aria-invalid");
      ponerPropina(pct);
    });
    return boton;
  }));
  marcarPropina();
  const rapida = PROPINAS_RAPIDAS.includes(reparto.propina);
  el.cuentaCampo.value = rapida ? "" : nfComision.format(reparto.propina);
  el.cuentaCampo.removeAttribute("aria-invalid");
  el.cuentaGente.replaceChildren();
  delete el.cuentaPlatos.dataset.clave;
  el.cuentaPlatos.replaceChildren();
  el.cuentaCifra.textContent = "—";
  el.cuenta.hidden = false;
  el.abrirCuenta.setAttribute("aria-expanded", "true");
  pintarCuenta();
  (el.cuentaPropinas.querySelector('[aria-pressed="true"]') ?? el.cuentaCampo).focus();
}

function pintarComparar() {
  if (el.comparar.hidden) return;
  const tamanos = compararModo === "tamano";
  el.compararSitios.hidden = tamanos;
  el.compararTamanos.hidden = !tamanos;
  el.compararModos.style.setProperty("--indice", tamanos ? 1 : 0);
  for (const b of el.compararModos.querySelectorAll(".rango")) {
    const activo = b.dataset.modo === compararModo;
    b.classList.toggle("is-activo", activo);
    b.setAttribute("aria-pressed", String(activo));
  }
  if (tamanos) return pintarTamanos();
  const to = el.to.value;
  if (compararDivisa !== to) {
    if (compararDivisa !== null) el.compararCampo.value = "";
    compararDivisa = to;
  }
  el.compararCodigo.textContent = to;
  el.compararCampo.setAttribute("aria-label", tr("comparar.aquiAria", { to }));
  const alli = el.from.value === to || rate === null ? null : loQuePagas(leerImporte(el.result.value), comision, impuesto);
  const aqui = leerImporte(el.compararCampo.value);
  const r = compararPrecios(alli, aqui);

  const cifra = alli === null ? "—" : `${nf.format(alli)} ${to}`;
  if (el.compararAlli.textContent !== cifra) {
    el.compararAlli.textContent = cifra;
    if (alli !== null) restartAnimation(el.compararAlli, "is-tic");
  }
  const con = comision > 0 && impuesto > 0 ? "comparar.conAmbos" : comision > 0 ? "comparar.conComision" : impuesto > 0 ? "comparar.conImpuesto" : null;
  el.compararAlliNota.textContent = alli === null ? ""
    : `${nf.format(cantidadOrigen() ?? 0)} ${el.from.value}${con ? ` · ${tr(con)}` : ""}`;

  moverBalanza(r);
  el.compararLadoAlli.classList.toggle("is-gana", r?.donde === "alli");
  el.compararLadoAqui.classList.toggle("is-gana", r?.donde === "aqui");

  let texto;
  if (alli === null) texto = tr("comparar.faltaAlli");
  else if (!r) texto = tr("comparar.falta");
  else if (r.donde === "igual") texto = tr("comparar.igual");
  else {
    texto = tr(r.donde === "alli" ? "comparar.ganaAlli" : "comparar.ganaAqui", {
      ahorro: `${nf.format(r.ahorro)} ${to}`, pct: porCientoEntero(r.fraccion),
    });
  }
  ponerVeredicto(texto, r?.donde ?? "");
}

// El de la izquierda va donde "allí" en la balanza, así inclinacion() vale igual.
function moverBalanza(r) {
  const grados = sinMovimiento.matches ? inclinacion(r) / 2 : inclinacion(r);
  // Los platos no giran con el brazo: suben y bajan colgados de sus puntas.
  const caida = Math.sin((grados * Math.PI) / 180) * 70;
  el.compararBrazo.style.transform = `rotate(${grados}deg)`;
  el.compararPlatoAlli.style.transform = `translateY(${-caida}px)`;
  el.compararPlatoAqui.style.transform = `translateY(${caida}px)`;
  el.compararPlatoAlli.classList.toggle("is-gana", r?.donde === "alli");
  el.compararPlatoAqui.classList.toggle("is-gana", r?.donde === "aqui");
}

function ponerVeredicto(texto, donde) {
  if (el.compararVeredicto.textContent !== texto) {
    el.compararVeredicto.textContent = texto;
    if (donde && el.compararVeredicto.dataset.donde !== donde) restartAnimation(el.compararVeredicto, "is-nuevo");
  }
  el.compararVeredicto.dataset.donde = donde;
}

// Los precios van en la divisa de arriba, la de la tienda; el kilo, también en la tuya.
function pintarTamanos() {
  const from = el.from.value;
  const to = el.to.value;
  for (const codigo of el.compararTamanos.querySelectorAll(".comparar__codigo-tamano")) codigo.textContent = from;
  el.compararPrecioA.setAttribute("aria-label", tr("comparar.precioAria", { lado: tr("comparar.a"), from }));
  el.compararPrecioB.setAttribute("aria-label", tr("comparar.precioAria", { lado: tr("comparar.b"), from }));
  const a = { precio: leerImporte(el.compararPrecioA.value), tamano: el.compararTamanoA.value };
  const b = { precio: leerImporte(el.compararPrecioB.value), tamano: el.compararTamanoB.value };
  const r = compararTamanos(a, b);
  const valido = r && r.donde !== "distinto";
  const unidad = valido ? (r.unidad === "ud" ? tr("comparar.unidad.ud") : r.unidad) : "";
  const convertir = from !== to && rate !== null;

  const lados = [[r?.porA, el.compararPorA, el.compararPorANota, el.compararLadoA, "a"], [r?.porB, el.compararPorB, el.compararPorBNota, el.compararLadoB, "b"]];
  for (const [por, cifra, nota, lado, cual] of lados) {
    const texto = valido ? `${nf.format(convertir ? por * rate : por)} ${convertir ? to : from}/${unidad}` : "—";
    if (cifra.textContent !== texto) {
      cifra.textContent = texto;
      if (valido) restartAnimation(cifra, "is-tic");
    }
    nota.textContent = valido && convertir ? `${nf.format(por)} ${from}/${unidad}` : "";
    lado.classList.toggle("is-gana", r?.donde === cual);
  }
  moverBalanza(valido && r.donde !== "igual" ? { donde: r.donde === "a" ? "alli" : "aqui", fraccion: r.fraccion } : null);

  let texto;
  if (!r) texto = tr("comparar.tamanoFalta");
  else if (r.donde === "distinto") texto = tr("comparar.tamanoDistinto");
  else if (r.donde === "igual") texto = tr("comparar.igual");
  else {
    const tamano = (r.donde === "a" ? el.compararTamanoA : el.compararTamanoB).value.trim();
    texto = tr("comparar.tamanoGana", { tamano, pct: porCientoEntero(r.fraccion) });
  }
  ponerVeredicto(texto, valido && r.donde !== "igual" ? "alli" : r?.donde === "igual" ? "igual" : "");
}

async function cambiarModoComparar(modo) {
  if (modo === compararModo) return;
  compararModo = modo;
  pintarComparar();
  enfocarComparar();
  try {
    await chrome.storage.local.set({ [COMPARAR_MODO_KEY]: modo });
  } catch (error) {
    console.warn("No se pudo guardar qué comparar", error);
  }
}

function enfocarComparar() {
  const campo = compararModo === "tamano"
    ? [el.compararPrecioA, el.compararTamanoA, el.compararPrecioB, el.compararTamanoB].find((c) => !c.value) ?? el.compararPrecioA
    : el.compararCampo;
  campo.focus();
  campo.select();
}

function abrirComparar() {
  cerrarBurbuja();
  cerrarHistorial();
  cerrarGastos();
  cerrarCuenta();
  el.comparar.style.setProperty("--gastos-arriba", `${el.resultBox.offsetTop}px`);
  el.comparar.hidden = false;
  el.abrirComparar.setAttribute("aria-expanded", "true");
  pintarComparar();
  enfocarComparar();
}

function cerrarComparar() {
  if (el.comparar.hidden) return;
  el.comparar.hidden = true;
  el.abrirComparar.setAttribute("aria-expanded", "false");
  return el.abrirComparar;
}

function cerrarCuenta() {
  if (el.cuenta.hidden) return;
  el.cuenta.hidden = true;
  el.abrirCuenta.setAttribute("aria-expanded", "false");
  return el.abrirCuenta;
}

// Con un solo viaje sin nombre, el título de siempre; en la lista, "Mi viaje".
const nombreViaje = (viaje) => viaje.nombre || tr("viajes.sinNombre");

function pintarTituloViaje() {
  const viaje = viajeActivo(viajes);
  el.gastosTitulo.textContent = viaje.nombre || tr(viajes.lista.length > 1 ? "viajes.sinNombre" : "gastos");
  el.gastos.dataset.color = viaje.color;
  // Un punto por viaje, con su color: se asoman al ir a pasar de uno a otro.
  const varios = viajes.lista.length > 1;
  el.viajePuntos.replaceChildren(...(varios ? viajes.lista : []).map((v) => {
    const punto = document.createElement("i");
    if (v.color) punto.style.setProperty("--tono", `var(--viaje-${v.color})`);
    punto.classList.toggle("is-activo", v.id === viajes.activo);
    return punto;
  }));
  el.viaje.title = tr(varios ? "viajes.cambiarVarios" : "viajes.cambiar");
}

function pasarDeViaje(paso) {
  const id = viajeDeAlLado(viajes, paso);
  el.viaje.style.setProperty("--lado", paso);
  if (!id) return restartAnimation(el.viaje, "is-tope");
  salirEligiendo();
  cerrarViajes();
  ponerViaje(elegirViaje(viajes, id));
  el.gastosTitulo.classList.remove("is-cambiado");
  restartAnimation(el.viaje, "is-pasando");
}

function onTeclaTitulo(event) {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!paso || event.altKey || event.ctrlKey || event.metaKey || viajes.lista.length < 2) return;
  event.preventDefault();
  pasarDeViaje(paso);
}

// Como el arrastre de los gastos, pero con el nombre del viaje.
function arrastrarTitulo(event) {
  if (event.button !== 0 || !event.isPrimary || viajes.lista.length < 2) return;
  const x0 = event.clientX;
  let dx = 0;
  let tirando = false;
  let ultimo = { x: x0, t: event.timeStamp };
  let velocidad = 0;
  const fin = new AbortController();
  addEventListener("pointermove", (e) => {
    if (e.pointerId !== event.pointerId) return;
    dx = e.clientX - x0;
    if (!tirando) {
      if (Math.abs(dx) < 8) return;
      tirando = true;
      el.viaje.setPointerCapture(e.pointerId);
      el.viaje.classList.add("is-tirando");
    }
    const dt = e.timeStamp - ultimo.t;
    if (dt > 0) velocidad = 0.6 * ((e.clientX - ultimo.x) / dt) + 0.4 * velocidad;
    ultimo = { x: e.clientX, t: e.timeStamp };
    // Hacia donde no hay más, cuesta.
    const freno = viajeDeAlLado(viajes, -Math.sign(dx)) ? 0.4 : 0.12;
    // Poco recorrido y apagándose, que si no el nombre se sale de la tarjeta.
    const x = Math.max(-18, Math.min(18, dx * freno));
    el.gastosTitulo.style.translate = `${x}px 0`;
    el.gastosTitulo.style.opacity = 1 - Math.abs(x) / 30;
  }, { signal: fin.signal });
  const soltar = (e) => {
    if (e.pointerId !== event.pointerId) return;
    fin.abort();
    if (!tirando) return;
    // El clic que viene detrás abriría la lista.
    addEventListener("click", tragarClic, { capture: true, once: true });
    setTimeout(() => removeEventListener("click", tragarClic, true), 0);
    el.viaje.classList.remove("is-tirando");
    el.gastosTitulo.style.removeProperty("translate");
    el.gastosTitulo.style.removeProperty("opacity");
    const paso = e.type === "pointerup" ? pasoAlSoltar(dx, velocidad) : 0;
    if (paso) pasarDeViaje(paso);
  };
  addEventListener("pointerup", soltar, { signal: fin.signal });
  addEventListener("pointercancel", soltar, { signal: fin.signal });
}

function onColorViaje(viaje) {
  viajes = siguienteColor(viajes, viaje.id);
  guardarViajes();
  pintarViajes();
  const boton = el.viajesLista.querySelector(`[data-id="${viaje.id}"] .viajes__color`);
  restartAnimation(boton, "is-nuevo");
  boton.focus();
  if (viaje.id === viajes.activo) {
    pintarTituloViaje();
    restartAnimation(el.gastos, "is-tinte");
  }
}

let borrarViajeId = null;

function crearFilaViaje(viaje, i) {
  const fila = document.createElement("li");
  fila.className = "viajes__fila";
  fila.dataset.id = viaje.id;
  fila.style.setProperty("--i", i);
  fila.style.setProperty("--acento-fila", `var(--viaje-${viaje.color})`);
  const activo = viaje.id === viajes.activo;
  fila.classList.toggle("is-activo", activo);

  const elegir = document.createElement("button");
  elegir.type = "button";
  elegir.className = "viajes__elegir";
  if (activo) elegir.setAttribute("aria-current", "true");
  const { n, total } = resumenViaje(viaje);
  const nombre = document.createElement("span");
  nombre.className = "viajes__nombre";
  nombre.textContent = nombreViaje(viaje);
  const meta = document.createElement("span");
  meta.className = "viajes__meta";
  meta.textContent = n === 0
    ? tr("viajes.vacio")
    : `${n === 1 ? tr("gastos.uno") : tr("gastos.n", { n })} · ${nf.format(total.total)} ${total.to}`;
  elegir.append(nombre, meta);
  const compara = comparacion.get(viaje.id);
  if (compara?.media != null) elegir.append(crearComparacion(compara));
  elegir.addEventListener("click", () => {
    if (!viajeSoltado) onElegirViaje(viaje.id);
  });

  const renombrar = document.createElement("button");
  renombrar.type = "button";
  renombrar.className = "viajes__accion";
  renombrar.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10l.6-2.4L8.2 2a1 1 0 0 1 1.4 0l.4.4a1 1 0 0 1 0 1.4L4.4 9.4z"/></svg>';
  renombrar.setAttribute("aria-label", tr("viajes.renombrar", { nombre: nombreViaje(viaje) }));
  renombrar.title = renombrar.getAttribute("aria-label");
  renombrar.addEventListener("click", () => empezarRenombrar(fila, viaje));

  const color = document.createElement("button");
  color.type = "button";
  color.className = "viajes__color";
  color.setAttribute("aria-label", tr("viajes.color", { nombre: nombreViaje(viaje), color: tr(`color.${viaje.color}`) }));
  color.title = color.getAttribute("aria-label");
  color.addEventListener("click", () => onColorViaje(viaje));

  fila.append(color, elegir, renombrar);
  if (viajes.lista.length > 1) {
    // Sale al ir a borrar, al lado de "Borrar": en la fila no cabe un botón más
    // sin cortar el nombre, y si vas a quitar un viaje es cuando te interesa.
    const archivar = document.createElement("button");
    archivar.type = "button";
    archivar.hidden = true;
    archivar.className = "viajes__accion viajes__archivar";
    archivar.innerHTML = ICONO_ARCHIVO;
    archivar.setAttribute("aria-label", tr("viajes.archivar", { nombre: nombreViaje(viaje) }));
    archivar.title = archivar.getAttribute("aria-label");
    archivar.addEventListener("click", () => onArchivarViaje(viaje, fila));
    fila.append(archivar);
    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.className = "viajes__accion viajes__borrar";
    borrar.textContent = "✕";
    borrar.setAttribute("aria-label", tr("viajes.borrar", { nombre: nombreViaje(viaje) }));
    borrar.addEventListener("click", () => onBorrarViaje(viaje, borrar));
    fila.append(borrar);
  }
  return fila;
}

// Debajo del nombre, lo de cada día y en qué se va, con una barra que se mide
// contra el viaje que más gasta al día.
function crearComparacion(f) {
  const linea = document.createElement("span");
  linea.className = "viajes__compara";
  if (f.extremo) linea.dataset.extremo = f.extremo;
  const media = document.createElement("span");
  media.className = "viajes__media";
  media.textContent = tr("viajes.alDia", { media: nf.format(f.media) });
  linea.append(media);
  if (f.extremo) {
    const marca = document.createElement("span");
    marca.className = "viajes__extremo";
    marca.textContent = tr(`viajes.${f.extremo}`);
    linea.append(marca);
  }
  if (f.categoria) {
    const cat = document.createElement("span");
    cat.className = "viajes__cat";
    cat.textContent = `${emojiCategoria(f.categoria.categoria)} ${tr("pct", { n: Math.round(f.categoria.fraccion * 100) })}`;
    cat.title = nombreCategoria(f.categoria.categoria);
    linea.append(cat);
  }
  if (f.peso !== null) {
    const barra = document.createElement("span");
    barra.className = "viajes__peso";
    barra.setAttribute("aria-hidden", "true");
    barra.style.setProperty("--peso", f.peso);
    linea.append(barra);
  }
  linea.title = tr("viajes.compararTitulo", { media: `${nf.format(f.media)} ${f.to}`, dias: f.dias });
  return linea;
}

const ICONO_ARCHIVO = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2" width="9" height="2.6" rx="0.7"/><path d="M2.4 4.6v4.6a1 1 0 0 0 1 1h5.2a1 1 0 0 0 1-1V4.6M4.8 6.6h2.4"/></svg>';

// Los archivados, sin el color ni el lápiz: están para mirarlos. Con la tarjeta,
// que es lo que se suele querer de un viaje viejo, y para sacarlo o borrarlo.
function crearFilaArchivado(viaje, i) {
  const fila = document.createElement("li");
  fila.className = "viajes__fila is-archivado";
  fila.dataset.id = viaje.id;
  fila.style.setProperty("--i", i);
  fila.style.setProperty("--acento-fila", `var(--viaje-${viaje.color})`);
  const lleno = viajes.lista.length >= VIAJES_MAX;

  const sacar = document.createElement("button");
  sacar.type = "button";
  sacar.className = "viajes__elegir";
  const { n, total } = resumenViaje(viaje);
  const nombre = document.createElement("span");
  nombre.className = "viajes__nombre";
  nombre.textContent = nombreViaje(viaje);
  const meta = document.createElement("span");
  meta.className = "viajes__meta";
  meta.textContent = n === 0
    ? tr("viajes.vacio")
    : `${n === 1 ? tr("gastos.uno") : tr("gastos.n", { n })} · ${nf.format(total.total)} ${total.to}`;
  sacar.append(nombre, meta);
  const compara = comparacion.get(viaje.id);
  if (compara?.media != null) sacar.append(crearComparacion(compara));
  const hoyViaje = textoViajeHoy(viajeConTasasDeHoy(viaje, tasasArchivo.get(total?.to)));
  if (hoyViaje) {
    const linea = document.createElement("span");
    linea.className = "viajes__hoy";
    linea.dataset.tono = hoyViaje.tono;
    linea.textContent = hoyViaje.texto;
    if (hoyViaje.titulo) linea.title = hoyViaje.titulo;
    sacar.append(linea);
  }
  const antes = textoCambioAntes(cambiosAntes.get(viaje.id));
  if (antes) {
    const linea = document.createElement("span");
    linea.className = "viajes__hoy viajes__antes";
    linea.dataset.tono = cambiosAntes.get(viaje.id).bien ? "barato" : "igual";
    linea.textContent = antes.texto;
    linea.title = antes.titulo;
    sacar.append(linea);
  }
  sacar.setAttribute("aria-label", tr(lleno ? "viajes.sacarLleno" : "viajes.sacar", { nombre: nombreViaje(viaje), n: VIAJES_MAX }));
  sacar.title = sacar.getAttribute("aria-label");
  sacar.addEventListener("click", () => onSacarArchivado(viaje, sacar));
  fila.append(sacar);

  if (n > 0) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "viajes__accion viajes__duplicar";
    tarjeta.innerHTML = el.viajesTarjeta.innerHTML;
    tarjeta.setAttribute("aria-label", tr("resumen.abrirDe", { nombre: nombreViaje(viaje) }));
    tarjeta.title = tarjeta.getAttribute("aria-label");
    tarjeta.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/resumen.html?viaje=${encodeURIComponent(viaje.id)}` }));
    fila.append(tarjeta);
  }
  const borrar = document.createElement("button");
  borrar.type = "button";
  borrar.className = "viajes__accion viajes__borrar";
  borrar.textContent = "✕";
  borrar.setAttribute("aria-label", tr("viajes.borrar", { nombre: nombreViaje(viaje) }));
  borrar.addEventListener("click", () => onBorrarArchivado(viaje, borrar));
  fila.append(borrar);
  return fila;
}

let comparacion = new Map();
let archivoAbierto = false;

function pintarArchivo() {
  const archivados = viajes.archivados ?? [];
  el.viajesArchivo.hidden = archivados.length === 0;
  if (!archivados.length) archivoAbierto = false;
  el.viajesAbrirArchivo.textContent = tr("viajes.archivados", { n: archivados.length });
  el.viajesAbrirArchivo.setAttribute("aria-expanded", String(archivoAbierto));
  el.viajesArchivados.hidden = !archivoAbierto;
  // Abierto ocupa el sitio de la lista: debajo no cabe y el popup no crece más de 600 px.
  el.viajes.classList.toggle("is-archivo", archivoAbierto);
  el.viajesArchivados.replaceChildren(...(archivoAbierto ? archivados.map(crearFilaArchivado) : []));
  if (archivoAbierto) {
    cargarTasasArchivo(archivados);
    cargarCambiosAntes(archivados);
  }
}

// Las tasas de hoy hacia la divisa de cada archivado, una vez por divisa. Sin red
// se queda en null y la fila sale sin la línea, sin volver a intentarlo.
const tasasArchivo = new Map();

async function cargarTasasArchivo(archivados) {
  const faltan = new Set(archivados.map((v) => sumarPorDivisa(v.gastos)[0]?.to).filter((to) => to && !tasasArchivo.has(to)));
  if (faltan.size === 0) return;
  for (const to of faltan) tasasArchivo.set(to, null);
  for (const to of faltan) tasasArchivo.set(to, await tasasHacia(to));
  if (archivoAbierto) pintarArchivo();
}

// La serie del mes antes de cada archivado. Es del pasado y no va a cambiar,
// así que en la caché no caduca: solo sale si la echan otras más nuevas.
const cambiosAntes = new Map();

async function serieEntre(from, to, desde, hasta) {
  const key = `serie:${from}:${to}:${desde}:${hasta}`;
  const cache = await loadCache();
  if (cache[key]?.puntos) return cache[key].puntos;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(urlSerie(from, to, desde, hasta), { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = aFormatoV1(await response.json(), true);
    const puntos = Object.keys(data.rates ?? {}).sort()
      .map((fecha) => ({ fecha, valor: data.rates[fecha]?.[to] }))
      .filter((p) => typeof p.valor === "number");
    if (puntos.length) saveCache({ [key]: { puntos, saved: Date.now() } });
    return puntos;
  } finally {
    clearTimeout(timer);
  }
}

async function cargarCambiosAntes(archivados) {
  const faltan = archivados.filter((v) => !cambiosAntes.has(v.id) && cambioAntes(v));
  if (faltan.length === 0) return;
  for (const v of faltan) cambiosAntes.set(v.id, null);
  for (const v of faltan) {
    const { from, to, desde, hasta } = cambioAntes(v);
    try {
      cambiosAntes.set(v.id, ahorroCambiandoAntes(v, await serieEntre(from, to, desde, hasta)));
    } catch (error) {
      console.warn("No se pudo mirar el mes antes del viaje", error);
    }
  }
  if (archivoAbierto) pintarArchivo();
}

let indiceAbierto = false;

function crearConceptoIndice(c, i) {
  const todos = todosLosViajes(viajes);
  const viajeDe = (id) => todos.find((v) => v.id === id);
  const item = document.createElement("li");
  item.className = "indice__concepto";
  item.style.setProperty("--i", i);
  const cabeza = document.createElement("p");
  cabeza.className = "indice__cabeza";
  const que = document.createElement("span");
  que.className = "indice__que";
  que.textContent = `${emojiCategoria(c.categoria)} ${c.concepto}`;
  cabeza.append(que);
  const caro = c.viajes.at(-1);
  const barato = c.viajes[0];
  if (c.veces) {
    const veces = document.createElement("span");
    veces.className = "indice__veces";
    veces.textContent = tr("indice.veces", { veces: nfDias.format(c.veces) });
    cabeza.append(veces);
    cabeza.title = tr("indice.titulo", {
      concepto: c.concepto, veces: nfDias.format(c.veces),
      caro: nombreViaje(viajeDe(caro.id)), barato: nombreViaje(viajeDe(barato.id)),
    });
  } else {
    cabeza.title = tr("indice.igual", { concepto: c.concepto });
  }
  const filas = document.createElement("ol");
  filas.className = "indice__viajes";
  for (const v of c.viajes) {
    const viaje = viajeDe(v.id);
    const fila = document.createElement("li");
    fila.className = "indice__viaje";
    fila.style.setProperty("--acento-fila", `var(--viaje-${viaje.color})`);
    fila.style.setProperty("--peso", v.peso);
    if (v.extremo) fila.dataset.extremo = v.extremo;
    const nombre = document.createElement("span");
    nombre.className = "indice__nombre";
    nombre.textContent = nombreViaje(viaje);
    const precio = document.createElement("span");
    precio.className = "indice__precio";
    precio.textContent = nf.format(v.precio);
    fila.append(nombre, precio);
    fila.title = tr(v.veces === 1 ? "indice.una" : "indice.precio", { precio: nf.format(v.precio), to: c.to, nombre: nombreViaje(viaje), n: v.veces });
    filas.append(fila);
  }
  item.append(cabeza, filas);
  return item;
}

// Como el archivo: abierto ocupa el sitio de la lista, que los dos no caben.
function pintarIndice() {
  const indice = indiceCafe(todosLosViajes(viajes));
  el.viajesIndice.hidden = indice.length === 0;
  if (!indice.length) indiceAbierto = false;
  el.viajesAbrirIndice.textContent = tr("indice.abrir", { n: indice.length });
  el.viajesAbrirIndice.setAttribute("aria-expanded", String(indiceAbierto));
  el.viajesIndiceLista.hidden = !indiceAbierto;
  el.viajes.classList.toggle("is-indice", indiceAbierto);
  el.viajesIndiceLista.replaceChildren(...(indiceAbierto ? indice.map(crearConceptoIndice) : []));
}

let cajonAbierto = false;

function crearFilaCajon(f, i, to) {
  const fila = document.createElement("li");
  fila.className = "cajon__fila";
  fila.style.setProperty("--i", i);
  fila.style.setProperty("--peso", f.peso);
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "cajon__elegir";
  const moneda = document.createElement("span");
  moneda.className = "cajon__moneda";
  moneda.setAttribute("aria-hidden", "true");
  moneda.textContent = banderaDivisa(f.divisa) || "🪙";
  const cuanto = document.createElement("span");
  cuanto.className = "cajon__cuanto";
  cuanto.textContent = cifraEfectivo(f.queda, f.divisa);
  const vale = document.createElement("span");
  vale.className = "cajon__vale";
  vale.textContent = f.valor === null ? "—" : tr("cajon.vale", { valor: `${nf.format(f.valor)} ${to}` });
  const de = document.createElement("span");
  de.className = "cajon__de";
  for (const v of f.viajes) {
    const punto = document.createElement("span");
    punto.className = "cajon__viaje";
    punto.style.setProperty("--acento-fila", `var(--viaje-${v.color})`);
    punto.textContent = v.nombre;
    de.append(punto);
  }
  boton.append(moneda, cuanto, vale, de);
  boton.title = `${tr("cajon.elegir", { importe: cifraEfectivo(f.queda, f.divisa) })}\n${tr("cajon.de", { viajes: f.viajes.map((v) => v.nombre).join(", ") })}`;
  boton.addEventListener("click", () => {
    cerrarViajes();
    cerrarGastos();
    onUsarHistorial({ from: f.divisa, to, cantidad: f.queda });
  });
  fila.append(boton);
  return fila;
}

// Como el índice: abierto ocupa el sitio de la lista. El total sale ya en el
// botón, que es lo que uno quiere saber sin abrir nada.
// Dos viajes cara a cara. Se abre con el que tienes puesto contra el anterior;
// si eliges el mismo en los dos lados, se cambian el sitio.
let frenteAbierto = false;
let frenteIds = [null, null];

const rivales = () => todosLosViajes(viajes).filter((v) => (comparacion.get(v.id)?.peso ?? null) !== null);

const cuandoAcabo = (v) => v.gastos.reduce((m, g) => Math.max(m, g.cuando), 0);

function crearFilaFrente(f, i, nombres) {
  const fila = document.createElement("li");
  fila.className = "frente__fila";
  fila.style.setProperty("--i", i);
  const trozo = (clase, texto = "") => {
    const nodo = document.createElement("span");
    nodo.className = clase;
    nodo.textContent = texto;
    return nodo;
  };
  const barra = (lado, peso) => {
    const nodo = trozo(`frente__barra frente__barra--${lado}`);
    nodo.style.setProperty("--peso", peso.toFixed(3));
    return nodo;
  };
  const cifra = (valor, otro) => {
    const nodo = trozo("frente__cifra", valor ? nf.format(valor) : "—");
    if (valor && valor < otro * 0.95) nodo.classList.add("is-menos");
    return nodo;
  };
  fila.append(cifra(f.a, f.b), barra("a", f.pesoA), trozo("frente__que", emojiCategoria(f.categoria)), barra("b", f.pesoB), cifra(f.b, f.a));
  fila.title = tr("frente.fila", { categoria: nombreCategoria(f.categoria), a: nf.format(f.a), b: nf.format(f.b), nombreA: nombres[0], nombreB: nombres[1] });
  return fila;
}

function pintarFrente() {
  const posibles = rivales();
  el.viajesFrente.hidden = posibles.length < 2;
  if (posibles.length < 2) frenteAbierto = false;
  el.viajesAbrirFrente.setAttribute("aria-expanded", String(frenteAbierto));
  el.viajesFrenteCuerpo.hidden = !frenteAbierto;
  el.viajes.classList.toggle("is-frente", frenteAbierto);
  if (!frenteAbierto) return;
  const hay = (id) => posibles.some((v) => v.id === id);
  if (!hay(frenteIds[0])) frenteIds[0] = hay(viajes.activo) ? viajes.activo : posibles[0].id;
  if (!hay(frenteIds[1]) || frenteIds[1] === frenteIds[0]) {
    frenteIds[1] = posibles.filter((v) => v.id !== frenteIds[0]).sort((x, y) => cuandoAcabo(y) - cuandoAcabo(x))[0].id;
  }
  const [a, b] = frenteIds.map((id) => posibles.find((v) => v.id === id));
  for (const [select, elegido] of [[el.frenteA, a], [el.frenteB, b]]) {
    select.replaceChildren(...posibles.map((v) => new Option(nombreViaje(v), v.id)));
    select.value = elegido.id;
  }
  const r = frenteAFrente(a, b);
  el.viajesFrenteCuerpo.style.setProperty("--color-a", `var(--viaje-${a.color})`);
  // Con el mismo color no se sabría de quién es cada barra.
  el.viajesFrenteCuerpo.style.setProperty("--color-b", a.color === b.color ? "var(--muted)" : `var(--viaje-${b.color})`);
  el.frenteMediaA.textContent = tr("frente.dia", { media: nf.format(r.a.media) });
  el.frenteMediaB.textContent = tr("frente.dia", { media: nf.format(r.b.media) });
  el.frenteMediaA.classList.toggle("is-menos", r.barato === "a");
  el.frenteMediaB.classList.toggle("is-menos", r.barato === "b");
  const enDias = (n) => (n === 1 ? tr("frente.dias1") : tr("frente.dias", { n }));
  el.frenteDiasA.textContent = enDias(r.a.dias);
  el.frenteDiasB.textContent = enDias(r.b.dias);
  const nombres = [nombreViaje(a), nombreViaje(b)];
  el.frenteFilas.replaceChildren(...r.filas.map((f, i) => crearFilaFrente(f, i, nombres)));
  el.frentePie.textContent = textoFrente(r, ...nombres);
}

function onElegirFrente(lado, id) {
  const otro = 1 - lado;
  if (frenteIds[otro] === id) frenteIds[otro] = frenteIds[lado];
  frenteIds[lado] = id;
  pintarFrente();
}

function pintarCajon() {
  const to = miDivisa();
  if (!tasasArchivo.has(to)) {
    tasasArchivo.set(to, null);
    tasasHacia(to).then((tasas) => {
      tasasArchivo.set(to, tasas);
      if (!el.viajes.hidden) pintarCajon();
    });
  }
  const cajon = cajonDeDivisas(viajes, tasasArchivo.get(to), to);
  el.viajesCajon.hidden = !cajon;
  if (!cajon) cajonAbierto = false;
  el.viajesAbrirCajon.textContent = cajon?.total > 0
    ? tr("cajon.abrir", { total: `${nf.format(cajon.total)} ${to}` })
    : tr("cajon.abrirSinTotal", { n: cajon?.filas.length ?? 0 });
  el.viajesAbrirCajon.setAttribute("aria-expanded", String(cajonAbierto));
  el.viajesCajonCuerpo.hidden = !cajonAbierto;
  el.viajes.classList.toggle("is-cajon", cajonAbierto);
  el.viajesCajonLista.replaceChildren(...(cajonAbierto ? cajon.filas.map((f, i) => crearFilaCajon(f, i, to)) : []));
  el.viajesCajonPie.textContent = cajon?.sinValor
    ? `${tr("cajon.pie")} ${tr("cajon.sinTasa", { n: cajon.sinValor })}.`
    : tr("cajon.pie");
}

// Lo que os debéis entre todos los viajes. El abierto va con sus gastos de ahora,
// que los de la lista se guardan al cerrar.
let deudasAbierto = false;
let deudaPorConfirmar = null;

const viajesConLosDeAhora = () => ({ ...viajes, lista: viajes.lista.map((v) => (v.id === viajes.activo ? { ...v, gastos } : v)) });

function crearFilaDeuda(p, i) {
  const fila = document.createElement("li");
  fila.className = `deudas__fila ${p.neto > 0 ? "is-cobras" : "is-pagas"}`;
  fila.style.setProperty("--i", i);
  const cara = document.createElement("span");
  cara.className = "deudas__cara";
  cara.setAttribute("aria-hidden", "true");
  cara.textContent = [...p.nombre][0].toLocaleUpperCase(localeActual());
  const valor = `${nf.format(Math.abs(p.neto))} ${p.to}`;
  const frase = document.createElement("span");
  frase.className = "deudas__frase";
  // La cifra en su color: parto la frase por donde va, que en inglés va en otro sitio.
  const [antes, despues] = tr(p.neto > 0 ? "deudas.teDebe" : "deudas.leDebes", { nombre: p.nombre, valor: "\u0000" }).split("\u0000");
  const cifra = document.createElement("b");
  cifra.className = "deudas__cifra";
  cifra.textContent = valor;
  frase.append(antes, cifra, despues);
  const de = document.createElement("span");
  de.className = "cajon__de deudas__de";
  for (const d of p.viajes) {
    const punto = document.createElement("span");
    punto.className = "cajon__viaje";
    punto.style.setProperty("--acento-fila", `var(--viaje-${d.color})`);
    punto.textContent = tr("deudas.de", { viaje: d.nombre || tr("gastos"), valor: `${d.importe > 0 ? "+" : "−"}${nf.format(Math.abs(d.importe))}` });
    de.append(punto);
  }
  const acciones = document.createElement("span");
  acciones.className = "deudas__acciones";
  if (p.neto > 0) {
    const cobrar = document.createElement("button");
    cobrar.type = "button";
    cobrar.className = "deudas__cobrar";
    cobrar.textContent = "💬";
    cobrar.title = tr("deudas.cobrar");
    cobrar.setAttribute("aria-label", `${tr("deudas.cobrar")}: ${p.nombre}`);
    cobrar.addEventListener("click", () => onCobrarTodo(p, cobrar));
    acciones.append(cobrar);
  }
  const pagado = document.createElement("button");
  pagado.type = "button";
  const clave = `${normalizar(p.nombre)}|${p.to}`;
  const seguro = deudaPorConfirmar === clave;
  pagado.className = `deudas__pagado${seguro ? " is-seguro" : ""}`;
  pagado.textContent = tr(seguro ? "deudas.seguro" : "deudas.pagado");
  pagado.title = tr("deudas.pagadoTitulo");
  pagado.addEventListener("click", () => onPagadoTodo(p, clave));
  acciones.append(pagado);
  fila.append(cara, frase, acciones, de);
  return fila;
}

async function onCobrarTodo(p, boton) {
  const bien = await copiar(mensajeDeudasTodas(p, comoPagar));
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  mostrarFlash([bien ? tr("gente.cobrado", { nombre: p.nombre }) : tr("compartir.fallo")], 2200);
}

// Dos veces, como al borrar un viaje: toca varios viajes de golpe.
function onPagadoTodo(p, clave) {
  if (deudaPorConfirmar !== clave) {
    deudaPorConfirmar = clave;
    clearTimeout(onPagadoTodo.espera);
    onPagadoTodo.espera = setTimeout(() => {
      deudaPorConfirmar = null;
      pintarDeudasTodas();
    }, 3000);
    pintarDeudasTodas();
    el.viajesDeudasLista.querySelector(".deudas__pagado.is-seguro")?.focus();
    return;
  }
  deudaPorConfirmar = null;
  clearTimeout(onPagadoTodo.espera);
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  viajes = saldarDeudasTodas(viajes, p, { id });
  guardarViajes();
  mostrarFlash([tr("deudas.saldado", { nombre: p.nombre, n: p.viajes.length })], 2200);
  pintarCuentasGente();
  pintarDeudasTodas();
}

function pintarDeudasTodas() {
  const deudas = deudasDeTodos(viajesConLosDeAhora());
  el.viajesDeudas.hidden = !deudas;
  if (!deudas) deudasAbierto = false;
  const total = (v) => `${nf.format(v)} ${deudas.to}`;
  el.viajesAbrirDeudas.textContent = !deudas ? ""
    : deudas.to && deudas.teDeben > 0 ? tr("deudas.abrir", { total: total(deudas.teDeben) })
      : deudas.to && deudas.debes > 0 ? tr("deudas.abrirDebes", { total: total(deudas.debes) })
        : tr("deudas.abrirN", { n: deudas.personas.length });
  el.viajesAbrirDeudas.setAttribute("aria-expanded", String(deudasAbierto));
  el.viajesDeudasCuerpo.hidden = !deudasAbierto;
  el.viajes.classList.toggle("is-deudas", deudasAbierto);
  el.viajesDeudasLista.replaceChildren(...(deudasAbierto ? deudas.personas.map(crearFilaDeuda) : []));
}

function pintarViajes() {
  // Con los archivados dentro: el más caro y el más barato, de todos tus viajes.
  comparacion = new Map(compararViajes(todosLosViajes(viajes)).map((f) => [f.id, f]));
  el.viajesLista.replaceChildren(...viajes.lista.map(crearFilaViaje));
  pintarArchivo();
  pintarIndice();
  pintarFrente();
  pintarCajon();
  pintarDeudasTodas();
  const lleno = viajes.lista.length >= VIAJES_MAX;
  el.viajesNuevo.hidden = lleno;
  el.viajesLleno.hidden = !lleno;
  el.viajesLleno.textContent = tr("viajes.lleno", { n: VIAJES_MAX });
  el.viajesDuplicar.title = tr("viajes.duplicar", { nombre: nombreViaje(viajeActivo(viajes)) });
  el.viajesDuplicar.setAttribute("aria-label", el.viajesDuplicar.title);
  // La tarjeta del viaje en el que estás, al lado de duplicarlo. En la fila de
  // cada viaje no cabía: el nombre se quedaba en puntos suspensivos.
  el.viajesTarjeta.hidden = viajeActivo(viajes).gastos.length === 0;
  // Solo si hay algo con fecha: un calendario vacío no sirve de nada.
  el.viajesCalendario.hidden = !calendarioViaje(viajeActivo(viajes));
  el.viajesCalendario.title = tr("calendario.boton", { nombre: nombreViaje(viajeActivo(viajes)) });
  el.viajesCalendario.setAttribute("aria-label", el.viajesCalendario.title);
  el.viajesTarjeta.title = tr("resumen.abrirDe", { nombre: nombreViaje(viajeActivo(viajes)) });
  el.viajesTarjeta.setAttribute("aria-label", el.viajesTarjeta.title);
  el.viajesDiario.hidden = !diarioDelViaje(viajeActivo(viajes));
  el.viajesDiario.title = tr("diario.abrir");
  el.viajesDiario.setAttribute("aria-label", el.viajesDiario.title);
  // Lo de arriba suele ser la divisa de allí: el nombre ya lo tengo.
  const sugerido = nombreDeDestino(el.from.value, viajes.lista);
  el.viajesNombre.placeholder = sugerido ? tr("viajes.nuevoDe", { nombre: sugerido }) : tr("viajes.nuevo");
  // Con un viaje solo el CSV es el de abajo otra vez; el año sí, que ya es tu año.
  const [anio] = aniosConGastos(todosLosViajes(viajes));
  el.viajesCsv.hidden = todosLosViajes(viajes).length < 2;
  el.viajesAnio.hidden = !anio;
  el.viajesPasaporte.hidden = sellosPasaporte(todosLosViajes(viajes)).length === 0;
  el.viajesPie.hidden = !anio && el.viajesPasaporte.hidden;
  pintarAnual();
  pintarVacas();
  if (anio) {
    el.viajesAnio.textContent = tr("anio.abrir", { anio });
    el.viajesAnio.title = tr("anio.abrirTitulo", { anio });
    el.viajesAnio.dataset.anio = anio;
  }
}

// El año para viajar: sin tope, un botón para ponerlo; con él, la barra con lo
// gastado, lo que falta de los viajes que vienen a rayas y una raya de dónde
// irías yendo parejo en el año.
function pintarAnual() {
  const hoyIso = hoy();
  const anio = Number(hoyIso.slice(0, 4));
  const c = cuentaDelAnio(todosLosViajes(viajes), topeAnio, anio, hoyIso);
  const editando = !el.anualCampo.hidden;
  el.viajesAnual.hidden = !c && !aniosConGastos(todosLosViajes(viajes)).length;
  el.anualLinea.hidden = editando;
  el.anualBarra.hidden = !c || editando;
  el.viajesAnual.classList.toggle("is-sin-tope", !c);
  if (!c) {
    el.anualTexto.textContent = tr("anual.poner", { anio });
    el.anualQueda.textContent = "";
    el.anualLinea.title = tr("anual.ponerTitulo");
    return;
  }
  const dinero = (n) => `${nfEntero.format(n)} ${c.to}`;
  el.anualTexto.textContent = tr("anual.linea", { anio, gastado: nfEntero.format(c.gastado), tope: dinero(c.tope) });
  el.anualQueda.textContent = c.queda >= 0 ? tr("anual.queda", { valor: nfEntero.format(c.queda) }) : tr("anual.pasas", { valor: nfEntero.format(-c.queda) });
  el.anualQueda.dataset.tono = c.queda < 0 ? "pasas" : c.queda < c.tope * 0.1 ? "justo" : "";
  const planes = c.planeados.map((v) => `${v.nombre || tr("viajes.sinNombre")} ${dinero(v.falta)}`).join(", ");
  el.anualLinea.title = [
    tr("anual.titulo", { gastado: dinero(c.gastado), tope: dinero(c.tope), anio }),
    c.planeado > 0 ? tr("anual.tituloPlaneado", { planeado: dinero(c.planeado), planes }) : "",
    tr(c.queda >= 0 ? "anual.tituloQueda" : "anual.tituloPasas", { valor: dinero(Math.abs(c.queda)) }),
    tr("anual.cambiar"),
  ].filter(Boolean).join(". ");
  const escala = Math.max(c.tope, c.gastado + c.planeado);
  const inicioAnio = new Date(anio, 0, 1);
  const parejo = (new Date(`${hoyIso}T12:00`) - inicioAnio) / (new Date(anio + 1, 0, 1) - inicioAnio);
  el.anualBarra.style.setProperty("--gastado", (c.gastado / escala).toFixed(4));
  el.anualBarra.style.setProperty("--planeado", (c.planeado / escala).toFixed(4));
  el.anualBarra.style.setProperty("--tope", (c.tope / escala).toFixed(4));
  el.anualBarra.style.setProperty("--parejo", ((parejo * c.tope) / escala).toFixed(4));
  el.anualBarra.classList.toggle("is-pasas", c.queda < 0);
}

function editarAnual() {
  el.anualCampo.hidden = false;
  el.anualCampo.value = topeAnio ? nf.format(topeAnio.importe) : "";
  el.anualCampo.placeholder = tr("anual.pista", { divisa: topeAnio?.to ?? miDivisa() });
  el.anualCampo.setAttribute("aria-label", tr("anual.campo", { divisa: topeAnio?.to ?? miDivisa() }));
  pintarAnual();
  el.anualCampo.focus();
  el.anualCampo.select();
}

// Vacío lo quita, como el sueldo o el café.
async function guardarAnual() {
  if (el.anualCampo.hidden) return;
  const texto = el.anualCampo.value.trim();
  const nuevo = texto === "" ? null : leerTopeAnio({ importe: leerImporte(texto), to: topeAnio?.to ?? miDivisa() });
  if (texto !== "" && !nuevo) {
    restartAnimation(el.anualCampo, "is-mal");
    return;
  }
  el.anualCampo.hidden = true;
  const habia = topeAnio;
  topeAnio = nuevo;
  pintarAnual();
  if (nuevo && !habia) restartAnimation(el.anualBarra, "is-entra");
  el.anualLinea.focus();
  try {
    if (nuevo) await chrome.storage.local.set({ [TOPE_ANIO_KEY]: nuevo });
    else await chrome.storage.local.remove(TOPE_ANIO_KEY);
  } catch (error) {
    console.warn("No se pudo guardar lo que te das al año para viajar", error);
  }
}

// Los días de vacaciones: un cuadrito por día, los gastados llenos, los de los
// viajes que vienen a rayas y, si no te llegan, los que faltan en rojo.
function pintarVacas() {
  const hoyIso = hoy();
  const anio = Number(hoyIso.slice(0, 4));
  const lista = todosLosViajes(viajes);
  const v = vacacionesDelAnio(lista, vacacionesAnio, anio, { casa: miDivisa(), idiomas: navigator.languages, hoyIso });
  const editando = !el.vacasCampo.hidden;
  el.viajesVacas.hidden = !v && !editando && !lista.some((x) => x.presupuesto?.hasta);
  el.vacasLinea.hidden = editando;
  el.vacasDias.hidden = !v || editando;
  el.viajesVacas.classList.toggle("is-sin-tope", !v);
  if (!v) {
    el.vacasTexto.textContent = tr("vacas.poner", { anio });
    el.vacasQueda.textContent = "";
    el.vacasLinea.title = tr("vacas.ponerTitulo");
    return;
  }
  el.vacasTexto.textContent = tr("vacas.linea", { anio, usados: v.usados, total: v.total });
  el.vacasQueda.textContent = v.queda < 0 ? tr("vacas.pasas", { n: -v.queda }) : tr(v.queda === 1 ? "vacas.quedaUno" : "vacas.queda", { n: v.queda });
  el.vacasQueda.dataset.tono = v.queda < 0 ? "pasas" : v.queda <= Math.max(1, Math.round(v.total * 0.1)) ? "justo" : "";
  const planes = v.planes.map((p) => tr("vacas.plan", { nombre: p.nombre || tr("viajes.sinNombre"), n: p.dias })).join(" · ");
  el.vacasLinea.title = [
    tr("vacas.titulo", { usados: v.usados, total: v.total, anio }),
    v.planeados > 0 ? tr("vacas.tituloPlaneado", { n: v.planeados, planes }) : "",
    v.queda < 0 ? tr("vacas.tituloPasas", { n: -v.queda }) : tr("vacas.tituloQueda", { n: v.queda }),
    v.conFestivos ? "" : tr("vacas.sinFestivos"),
    tr("anual.cambiar"),
  ].filter(Boolean).join(". ");
  const cuantos = Math.max(v.total, v.usados + v.planeados);
  const clave = `${v.usados}/${v.planeados}/${v.total}`;
  if (el.vacasDias.dataset.clave === clave) return;
  el.vacasDias.dataset.clave = clave;
  el.vacasDias.classList.toggle("is-muchos", cuantos > 40);
  el.vacasDias.replaceChildren(...Array.from({ length: cuantos }, (_, i) => {
    const dia = document.createElement("span");
    dia.className = "vacas__dia";
    dia.dataset.estado = i >= v.total ? "pasa" : i < v.usados ? "usado" : i < v.usados + v.planeados ? "planeado" : "libre";
    dia.style.setProperty("--i", i);
    return dia;
  }));
}

function editarVacas() {
  el.vacasCampo.hidden = false;
  el.vacasCampo.value = vacacionesAnio ?? "";
  el.vacasCampo.placeholder = tr("vacas.pista");
  el.vacasCampo.setAttribute("aria-label", tr("vacas.campo"));
  pintarVacas();
  el.vacasCampo.focus();
  el.vacasCampo.select();
}

// Vacío lo quita, como lo del año para viajar.
async function guardarVacas() {
  if (el.vacasCampo.hidden) return;
  const texto = el.vacasCampo.value.trim();
  const nuevo = texto === "" ? null : leerVacacionesAnio(/^\d+$/.test(texto) ? Number(texto) : NaN);
  if (texto !== "" && !nuevo) {
    restartAnimation(el.vacasCampo, "is-mal");
    return;
  }
  el.vacasCampo.hidden = true;
  const habia = vacacionesAnio;
  vacacionesAnio = nuevo;
  pintarVacas();
  if (nuevo && !habia) restartAnimation(el.vacasDias, "is-entra");
  el.vacasLinea.focus();
  try {
    if (nuevo) await chrome.storage.local.set({ [VACAS_KEY]: nuevo });
    else await chrome.storage.local.remove(VACAS_KEY);
  } catch (error) {
    console.warn("No se pudieron guardar tus días de vacaciones", error);
  }
}

function abrirViajes() {
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarCategorias();
  dejarDeEditarPresupuesto();
  noVaciar();
  pintarViajes();
  el.viajesNombre.value = "";
  // Justo debajo del total, que es lo que no quiero tapar.
  const arriba = el.gastosSuma.getBoundingClientRect().bottom - el.gastos.getBoundingClientRect().top;
  el.viajes.style.setProperty("--viajes-arriba", `${Math.round(arriba) + 4}px`);
  el.viajes.hidden = false;
  el.viaje.setAttribute("aria-expanded", "true");
  el.viajesLista.querySelector(".is-activo .viajes__elegir")?.focus();
}

function cerrarViajes() {
  if (el.viajes.hidden) return false;
  archivoAbierto = false;
  indiceAbierto = false;
  cajonAbierto = false;
  deudasAbierto = false;
  frenteAbierto = false;
  frenteIds = [null, null];
  el.viajes.hidden = true;
  el.viaje.setAttribute("aria-expanded", "false");
  noBorrarViaje();
  olvidarViajeQuitado();
  return true;
}

// Al cambiar de viaje, lo que estabas a medias del otro se queda allí: el
// deshacer, el filtro de categoría y el presupuesto que editabas.
function ponerViaje(nuevos) {
  viajes = nuevos;
  ({ gastos, presupuesto, cajero } = viajeActivo(viajes));
  quitado = null;
  el.deshacer.hidden = true;
  sueltoQuitado = null;
  el.sueltoDeshacer.hidden = true;
  filtroCategoria = null;
  ordenado = false;
  cerrarBusqueda();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  dejarDeEditarPresupuesto();
  delete el.presupuestoVer.dataset.tono;
  cascadaGastos = true;
  pintarGastos();
  restartAnimation(el.gastosTitulo, "is-cambiado");
  guardarViajes();
  celebrarViaje();
}

function onElegirViaje(id) {
  volarNombreViaje(id, () => {
    cerrarViajes();
    if (id !== viajes.activo) ponerViaje(elegirViaje(viajes, id));
    el.gastosConcepto.focus();
  });
}

// El nombre sale de su fila en la lista y vuela hasta el título del panel. Lo
// demás cambia en el sitio, como al dar la vuelta.
function volarNombreViaje(id, cambio) {
  const raiz = document.documentElement;
  const nombre = el.viajesLista.querySelector(`[data-id="${id}"] .viajes__nombre`);
  const otro = id !== viajes.activo;
  if (!otro || !document.startViewTransition || sinMovimiento.matches || !nombre || raiz.classList.contains("is-viajando")) return cambio();
  nombre.style.viewTransitionName = "viaje-nombre";
  raiz.classList.add("is-viajando");
  const vuelo = document.startViewTransition(() => {
    cambio();
    nombre.style.viewTransitionName = "";
    el.gastosTitulo.style.viewTransitionName = "viaje-nombre";
  });
  vuelo.finished.finally(() => {
    el.gastosTitulo.style.viewTransitionName = "";
    raiz.classList.remove("is-viajando");
  });
}

function onCrearViaje(event) {
  event.preventDefault();
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const nuevos = crearViaje(viajes, id, el.viajesNombre.value.trim() || nombreDeDestino(el.from.value, viajes.lista));
  if (nuevos === viajes) {
    restartAnimation(el.viajesNombre, "is-mal");
    el.viajesNombre.focus();
    return;
  }
  cerrarViajes();
  ponerViaje(nuevos);
  restartAnimation(el.viaje, "is-estreno");
  // El nombre sale de la divisa de arriba, así que esa es la de allí.
  if (!sinMovimiento.matches) volarRuta(el.to.value, el.from.value);
  el.gastosConcepto.focus();
}

// Se abre un hueco debajo del total, el avión cruza y se vuelve a cerrar. Lo
// quito al acabar: no pinta nada ahí parado.
function volarRuta(casa, alli) {
  el.gastos.querySelector(".ruta")?.remove();
  const total = el.gastos.querySelector(".gastos__total");
  const alto = 34;
  // Lo que queda entre las dos banderas, que miden 18 y tienen 8 de hueco.
  const ruta = rutaViaje(casa, alli, total.clientWidth - 2 * (18 + 8), alto);
  if (!ruta) return;

  const caja = document.createElement("div");
  caja.className = "ruta";
  caja.setAttribute("aria-hidden", "true");
  const bandera = (texto) => {
    const b = document.createElement("span");
    b.className = "ruta__bandera";
    b.textContent = texto;
    return b;
  };

  const cielo = document.createElement("div");
  cielo.className = "ruta__cielo";
  cielo.style.height = `${alto}px`;
  const arco = document.createElementNS(SVG_NS, "svg");
  arco.setAttribute("class", "ruta__arco");
  arco.setAttribute("viewBox", `0 0 ${total.clientWidth - 52} ${alto}`);
  // La línea es de puntos y los puntos no se pueden ir dibujando, así que va
  // tapada por una máscara que sí se dibuja.
  arco.innerHTML = `<mask id="ruta-mascara" maskUnits="userSpaceOnUse"><path class="ruta__trazo" pathLength="1"/></mask><path class="ruta__linea" mask="url(#ruta-mascara)"/>`;
  arco.querySelectorAll("path").forEach((p) => p.setAttribute("d", ruta.d));
  const avion = document.createElementNS(SVG_NS, "svg");
  avion.setAttribute("class", "ruta__avion");
  avion.setAttribute("viewBox", "0 0 16 16");
  avion.innerHTML = `<path d="M15 8c0-.6-.5-1-1.1-1H10L6.5 1.5H5L6.8 7H3.6L2.4 5.4H1.2L2 8l-.8 2.6h1.2L3.6 9h3.2L5 14.5h1.5L10 9h3.9c.6 0 1.1-.4 1.1-1z"/>`;
  avion.style.offsetPath = `path("${ruta.d}")`;
  cielo.append(arco, avion);

  caja.append(bandera(ruta.desde), cielo, bandera(ruta.hasta));
  caja.addEventListener("animationend", (event) => {
    if (event.target === caja) caja.remove();
  });
  total.after(caja);
}

// Uno como el abierto. Si has escrito un nombre, ese; si no, "Lisboa (2)".
function onDuplicarViaje() {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  // Con lo último del abierto dentro, que ponerViaje lee de la lista.
  const antes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
  const nuevos = duplicarViaje(antes, viajes.activo, id, { nombre: el.viajesNombre.value });
  if (nuevos === antes) {
    restartAnimation(el.viajesDuplicar, "is-mal");
    return;
  }
  cerrarViajes();
  ponerViaje(nuevos);
  restartAnimation(el.viaje, "is-estreno");
  mostrarFlash([tr("viajes.duplicado", { nombre: nombreViaje(viajeActivo(nuevos)) })], 2200);
  el.gastosConcepto.focus();
}

function empezarRenombrar(fila, viaje) {
  noBorrarViaje();
  const campo = document.createElement("input");
  campo.type = "text";
  campo.className = "gastos__concepto viajes__campo";
  campo.maxLength = NOMBRE_VIAJE_MAX;
  campo.value = viaje.nombre;
  campo.placeholder = tr("viajes.sinNombre");
  campo.setAttribute("aria-label", tr("viajes.nombre"));
  let hecho = false;
  const acabar = (guardar) => {
    if (hecho) return;
    hecho = true;
    if (guardar && campo.value.trim() && campo.value.trim() !== viaje.nombre) {
      viajes = renombrarViaje(viajes, viaje.id, campo.value);
      pintarTituloViaje();
      guardarViajes();
    }
    pintarViajes();
    const nueva = el.viajesLista.querySelector(`[data-id="${viaje.id}"]`);
    if (guardar) restartAnimation(nueva, "is-renombrado");
    nueva?.querySelector(".viajes__accion")?.focus();
  };
  campo.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      acabar(true);
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      acabar(false);
    }
  });
  campo.addEventListener("blur", () => acabar(true));
  fila.replaceChildren(campo);
  campo.focus();
  campo.select();
}

function noBorrarViaje() {
  clearTimeout(borrarViajeId);
  for (const boton of el.viajesLista.querySelectorAll(".viajes__archivar")) boton.hidden = true;
  for (const boton of el.viajes.querySelectorAll(".viajes__borrar.is-seguro")) {
    boton.classList.remove("is-seguro");
    boton.textContent = "✕";
  }
}

// Como "Vaciar": un viaje entero no se va de un clic sin querer.
function onBorrarViaje(viaje, boton) {
  if (!boton.classList.contains("is-seguro")) {
    noBorrarViaje();
    boton.classList.add("is-seguro");
    boton.textContent = tr("viajes.seguro");
    boton.setAttribute("aria-label", tr("viajes.seguroAria", { nombre: nombreViaje(viaje) }));
    const archivar = boton.closest(".viajes__fila").querySelector(".viajes__archivar");
    if (archivar) {
      archivar.hidden = false;
      restartAnimation(archivar, "is-entra");
    }
    borrarViajeId = setTimeout(noBorrarViaje, 4000);
    return;
  }
  noBorrarViaje();
  // Con lo de la pantalla dentro: si es el abierto, lo último apuntado aún no está en viajes.
  const conTodo = conPantalla(viajes);
  const guardado = {
    viaje: conTodo.lista.find((v) => v.id === viaje.id),
    indice: conTodo.lista.findIndex((v) => v.id === viaje.id),
    eraActivo: viaje.id === viajes.activo,
  };
  const nuevos = borrarViaje(viajes, viaje.id);
  const borrado = nuevos !== viajes;
  const fila = boton.closest(".viajes__fila");
  const acabar = () => {
    if (nuevos.activo !== viajes.activo) ponerViaje(nuevos);
    else {
      viajes = nuevos;
      pintarTituloViaje();
      guardarViajes();
    }
    pintarViajes();
    if (borrado && guardado.viaje) ofrecerDeshacerViaje(guardado);
    el.viajesLista.querySelector(".is-activo .viajes__elegir")?.focus();
  };
  if (sinMovimiento.matches) return acabar();
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", acabar, { once: true });
}

// Con lo último del abierto dentro, que si no se archivaría sin lo que acabas de apuntar.
function onArchivarViaje(viaje, fila) {
  noBorrarViaje();
  const nuevos = archivarViaje(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }), viaje.id);
  if (nuevos.lista.length === viajes.lista.length) {
    restartAnimation(fila.querySelector(".viajes__archivar"), "is-mal");
    mostrarFlash([tr("viajes.archivoLleno", { n: ARCHIVADOS_MAX })], 2200);
    return;
  }
  const acabar = () => {
    if (nuevos.activo !== viajes.activo) ponerViaje(nuevos);
    else {
      viajes = nuevos;
      guardarViajes();
    }
    pintarViajes();
    restartAnimation(el.viajesAbrirArchivo, "is-nuevo");
    mostrarFlash([tr("viajes.archivado", { nombre: nombreViaje(viaje) })], 2200);
    el.viajesLista.querySelector(".is-activo .viajes__elegir")?.focus();
  };
  if (sinMovimiento.matches) return acabar();
  // Le cae el sello, se dobla como una tarjeta de embarque y baja hasta
  // Archivados. Si aún no se ve ese botón (es el primero), baja un poco y ya.
  const desde = fila.getBoundingClientRect();
  const hasta = el.viajesAbrirArchivo.getBoundingClientRect();
  const bajar = hasta.height ? hasta.top + hasta.height / 2 - (desde.top + desde.height / 2) : 40;
  fila.style.setProperty("--archivo-y", `${Math.round(bajar)}px`);
  fila.dataset.sello = tr("viajes.sello");
  fila.classList.add("is-archivando");
  let hecho = false;
  const una = () => {
    if (hecho) return;
    hecho = true;
    acabar();
  };
  fila.addEventListener("animationend", (e) => e.target === fila && e.animationName === "archivar-baja" && una());
  setTimeout(una, 1400);
}

function onSacarArchivado(viaje, boton) {
  const antes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
  const nuevos = desarchivarViaje(antes, viaje.id);
  if (nuevos === antes) {
    restartAnimation(boton, "is-mal");
    mostrarFlash([tr("viajes.sacarLleno", { nombre: nombreViaje(viaje), n: VIAJES_MAX })], 2600);
    return;
  }
  cerrarViajes();
  ponerViaje(nuevos);
  restartAnimation(el.viaje, "is-estreno");
  mostrarFlash([tr("viajes.sacado", { nombre: nombreViaje(viaje) })], 2200);
  el.gastosConcepto.focus();
}

// Arrastrar un viaje por su nombre para cambiarlo de sitio, como las otras
// divisas. Las filas se mueven en la lista mientras arrastras y el orden se
// guarda al soltar: repintarla entera a cada paso la haría saltar.
let arrastreViaje = null;
let viajeSoltado = false;

const filasViajes = () => [...el.viajesLista.children];

function deslizarFilasViaje(antes, quieta) {
  if (sinMovimiento.matches) return;
  for (const fila of filasViajes()) {
    const dy = (antes.get(fila) ?? fila.offsetTop) - fila.offsetTop;
    if (fila === quieta || !dy) continue;
    fila.animate([{ translate: `0 ${dy}px` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  }
}

function agarrarViaje(event) {
  if (event.button > 0 || !event.target.closest(".viajes__elegir")) return;
  const fila = event.target.closest(".viajes__fila");
  if (!fila || viajes.lista.length < 2) return;
  arrastreViaje = { fila, y: event.clientY, puntero: event.pointerId, moviendo: false };
}

function arrastrarViaje(event) {
  const a = arrastreViaje;
  if (!a || event.pointerId !== a.puntero) return;
  if (!a.moviendo) {
    if (Math.abs(event.clientY - a.y) < ARRASTRE_UMBRAL) return;
    a.moviendo = true;
    a.arriba = a.fila.offsetTop;
    a.agarre = a.y - a.fila.getBoundingClientRect().top;
    noBorrarViaje();
    a.fila.classList.add("is-arrastrada");
    el.viajesLista.classList.add("is-ordenando");
    el.viajesLista.setPointerCapture(event.pointerId);
  }
  // Todo en offsetTop, que no ve los translate de las que van de camino.
  const quiere = a.arriba + event.clientY - a.y;
  const puntero = quiere + a.agarre;
  const debajo = filasViajes().find((f) => f !== a.fila && puntero >= f.offsetTop && puntero < f.offsetTop + f.offsetHeight);
  if (debajo) {
    const antes = new Map(filasViajes().map((f) => [f, f.offsetTop]));
    if (filasViajes().indexOf(debajo) > filasViajes().indexOf(a.fila)) debajo.after(a.fila);
    else debajo.before(a.fila);
    deslizarFilasViaje(antes, a.fila);
  }
  a.fila.style.translate = `0 ${quiere - a.fila.offsetTop}px`;
}

function soltarViaje(event) {
  const a = arrastreViaje;
  if (!a || event.pointerId !== a.puntero) return;
  arrastreViaje = null;
  if (!a.moviendo) return;
  // El clic que llega detrás de soltar no es para abrirlo.
  viajeSoltado = true;
  setTimeout(() => { viajeSoltado = false; }, 0);
  const desde = a.fila.style.translate;
  a.fila.style.translate = "";
  a.fila.classList.remove("is-arrastrada");
  el.viajesLista.classList.remove("is-ordenando");
  if (!sinMovimiento.matches && desde) {
    a.fila.animate([{ translate: desde }, { translate: "0 0" }], { duration: 360, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
  }
  restartAnimation(a.fila, "is-aterriza");
  guardarOrdenViajes(filasViajes().map((f) => f.dataset.id));
}

function guardarOrdenViajes(ids) {
  const nuevos = ordenarViajes(viajes, ids);
  if (nuevos === viajes) return;
  viajes = nuevos;
  guardarViajes();
}

// Alt y las flechas sobre el nombre: arriba o abajo de uno en uno.
function onTeclaViajes(event) {
  const paso = event.altKey ? { ArrowUp: -1, ArrowDown: 1 }[event.key] : null;
  const fila = event.target.closest?.(".viajes__fila");
  if (!paso || !fila || !event.target.closest(".viajes__elegir")) return;
  event.preventDefault();
  event.stopPropagation();
  const nuevos = moverViajePaso(viajes, fila.dataset.id, paso);
  if (nuevos === viajes) return;
  const antes = new Map(filasViajes().map((f) => [f, f.offsetTop]));
  if (paso < 0) fila.previousElementSibling.before(fila);
  else fila.nextElementSibling.after(fila);
  deslizarFilasViaje(antes, null);
  fila.querySelector(".viajes__elegir").focus();
  restartAnimation(fila, "is-aterriza");
  guardarOrdenViajes(filasViajes().map((f) => f.dataset.id));
}

// Se borra en el momento, como un gasto: si cierras con el aviso puesto, se
// queda borrado. El aviso va debajo de la lista de la que salió.
function ofrecerDeshacerViaje(guardado) {
  viajeQuitado = guardado;
  const caja = el.viajesDeshacer;
  (guardado.archivado && !el.viajesArchivados.hidden ? el.viajesArchivados : el.viajesLista).after(caja);
  el.viajesDeshacerTexto.textContent = fraseViajeBorrado(guardado.viaje, nombreViaje(guardado.viaje));
  caja.classList.remove("is-saliendo");
  const yaEstaba = !caja.hidden;
  caja.hidden = false;
  restartAnimation(caja, yaEstaba ? "is-otra" : "is-nuevo");
  restartAnimation(el.viajesDeshacerTiempo);
}

function olvidarViajeQuitado() {
  viajeQuitado = null;
  const caja = el.viajesDeshacer;
  if (caja.hidden || caja.classList.contains("is-saliendo")) return;
  if (sinMovimiento.matches || el.viajes.hidden) {
    caja.hidden = true;
    return;
  }
  caja.classList.add("is-saliendo");
}

function onDeshacerViaje() {
  if (!viajeQuitado) return;
  const era = viajeQuitado;
  const antes = conPantalla(viajes);
  devolverViajeQuitado();
  if (viajes.lista.length + (viajes.archivados?.length ?? 0) > antes.lista.length + (antes.archivados?.length ?? 0)) {
    deshecho = { antes, despues: conPantalla(viajes), ofrecer: () => ofrecerDeshacerViaje(era), panel: el.viajes };
  }
}

function devolverViajeQuitado() {
  const { viaje, indice, eraActivo, archivado } = viajeQuitado;
  const conTodo = conPantalla(viajes);
  const nuevos = archivado ? devolverArchivado(conTodo, viaje, indice) : devolverViaje(conTodo, viaje, indice, eraActivo);
  olvidarViajeQuitado();
  // No cabe: has llenado la lista en esos segundos. Que tiemble el botón y ya.
  if (nuevos === conTodo) {
    restartAnimation(el.viajesDeshacer, "is-mal");
    return;
  }
  if (archivado) archivoAbierto = true;
  if (eraActivo) {
    ponerViaje(nuevos);
    mostrarFlash([tr("viajes.vuelto", { nombre: nombreViaje(viaje) })], 2200);
  } else {
    viajes = nuevos;
    guardarViajes();
  }
  pintarViajes();
  const lista = archivado ? el.viajesArchivados : el.viajesLista;
  const fila = lista.querySelector(`.viajes__fila[data-id="${CSS.escape(viaje.id)}"]`);
  if (fila) {
    restartAnimation(fila, "is-vuelve");
    fila.scrollIntoView({ block: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
  }
  (fila?.querySelector(".viajes__elegir") ?? el.viajesLista.querySelector(".is-activo .viajes__elegir"))?.focus();
}

function onBorrarArchivado(viaje, boton) {
  if (!boton.classList.contains("is-seguro")) {
    noBorrarViaje();
    boton.classList.add("is-seguro");
    boton.textContent = tr("viajes.seguro");
    boton.setAttribute("aria-label", tr("viajes.seguroAria", { nombre: nombreViaje(viaje) }));
    borrarViajeId = setTimeout(noBorrarViaje, 3000);
    return;
  }
  noBorrarViaje();
  const fila = boton.closest(".viajes__fila");
  const acabar = () => {
    const indice = (viajes.archivados ?? []).findIndex((v) => v.id === viaje.id);
    viajes = borrarArchivado(viajes, viaje.id);
    guardarViajes();
    pintarViajes();
    if (indice !== -1) ofrecerDeshacerViaje({ viaje, indice, archivado: true });
    (el.viajesArchivados.querySelector(".viajes__elegir") ?? el.viajesLista.querySelector(".is-activo .viajes__elegir"))?.focus();
  };
  if (sinMovimiento.matches) return acabar();
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", acabar, { once: true });
}

// El viaje entero, aunque estés mirando una sola categoría: es lo que se manda.
function textoCompartir() {
  const viaje = viajeActivo(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }));
  return resumenParaCompartir({ ...viaje, nombre: viaje.nombre || tr("gastos") });
}

// Antes de copiarlo, cómo lo verá el otro: el resumen en una burbuja de chat,
// con las negritas puestas y sin asteriscos. Encima del botón si cabe.
let wasapEspera = 0;

function mostrarWasap() {
  const etiqueta = { negrita: "b", cursiva: "i", tachado: "s" };
  const partes = trozosWhatsapp(textoCompartir()).flatMap((trozos, i) => [
    ...(i > 0 ? ["\n"] : []),
    ...trozos.map((t) => {
      const marca = Object.keys(etiqueta).find((k) => t[k]);
      if (!marca) return t.texto;
      const nodo = document.createElement(etiqueta[marca]);
      nodo.textContent = t.texto;
      return nodo;
    }),
  ]);
  el.wasapTexto.replaceChildren(...partes);
  el.wasapHora.textContent = fechas({ hour: "2-digit", minute: "2-digit" }).format(new Date());
  el.wasap.classList.remove("is-leido");
  if (rotuloDe === el.gastosCompartir) rotulo.hidden = true;
  el.wasap.hidden = false;
  el.wasapTexto.classList.toggle("is-largo", el.wasapTexto.scrollHeight > el.wasapTexto.clientHeight + 1);
  const boton = el.gastosCompartir.getBoundingClientRect();
  const { offsetWidth: ancho, offsetHeight: alto } = el.wasap;
  const arriba = boton.top - alto - 8 >= 8;
  el.wasap.classList.toggle("is-abajo", !arriba);
  el.wasap.style.left = `${Math.max(8, Math.min(boton.right - ancho + 6, innerWidth - ancho - 8))}px`;
  el.wasap.style.top = `${arriba ? boton.top - alto - 8 : Math.min(boton.bottom + 8, innerHeight - alto - 8)}px`;
  el.wasap.style.setProperty("--cola", `${boton.left + boton.width / 2 - parseFloat(el.wasap.style.left)}px`);
}

function ocultarWasap() {
  clearTimeout(wasapEspera);
  el.wasap.hidden = true;
}

// Con el ratón, tras un momento, que si pasas de largo no salte; con el
// teclado, al llegar.
function onWasapEntra(event) {
  clearTimeout(wasapEspera);
  if (event.type === "focus" && !el.gastosCompartir.matches(":focus-visible")) return;
  wasapEspera = setTimeout(mostrarWasap, event.type === "focus" ? 0 : 450);
}

async function onCompartir() {
  const texto = textoCompartir();
  const bien = await copiar(texto);
  // Copiado: los dos checks se ponen azules, como un mensaje leído.
  if (bien && !el.wasap.hidden) restartAnimation(el.wasap, "is-leido");
  const boton = el.gastosCompartir;
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  mostrarFlash([tr(bien ? "compartir.flash" : "compartir.fallo")], 2200);
}

// Lo que ves en la lista: si estás buscando "taxi", solo los taxis.
async function onCopiarTabla() {
  const lista = buscarGastos(filtroCategoria ? gastos.filter((g) => g.categoria === filtroCategoria) : gastos, busqueda);
  const tabla = tablaGastos(lista);
  if (!tabla) return;
  let bien = false;
  try {
    await navigator.clipboard.write([new ClipboardItem({
      "text/plain": new Blob([tabla.texto], { type: "text/plain" }),
      "text/html": new Blob([tabla.html], { type: "text/html" }),
    })]);
    sonar("copiar");
    bien = true;
  } catch (error) {
    // Sin el HTML, que el truco viejo solo sabe de texto; Excel lo pega igual.
    bien = await copiar(tabla.texto);
  }
  const boton = el.gastosTabla;
  boton.classList.toggle("is-fallo", !bien);
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => boton.classList.remove("is-hecho", "is-fallo"), 1600);
  if (bien && !sinMovimiento.matches) {
    // Las filas se van una detrás de otra, como si se las llevara el portapapeles.
    [...el.gastosLista.querySelectorAll(".gastos__fila")].slice(0, 12).forEach((fila, i) => {
      fila.style.setProperty("--i", i);
      restartAnimation(fila, "is-a-tabla");
      setTimeout(() => fila.classList.remove("is-a-tabla"), 700 + i * 40);
    });
  }
  mostrarFlash([bien ? tr(tabla.n === 1 ? "tabla.copiadaUno" : "tabla.copiada", { n: tabla.n }) : tr("compartir.fallo")], 2400);
}

// Lo mismo que se copia para WhatsApp, pero para la cámara del móvil.
function abrirQr() {
  const viaje = viajeActivo(cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero }));
  const nombre = viaje.nombre || tr("gastos");
  const hecho = resumenParaQR({ ...viaje, nombre });
  el.qrTitulo.textContent = tr("qr.titulo", { viaje: nombre });
  el.qrCodigo.innerHTML = hecho ? svgQR(hecho.qr) : "";
  el.qrCodigo.hidden = !hecho;
  el.qrCodigo.setAttribute("aria-label", tr("qr.aria"));
  el.qrPista.textContent = !hecho ? tr("qr.noCabe") : hecho.sinDias ? `${tr("qr.pista")}. ${tr("qr.sinDias")}` : tr("qr.pista");
  el.qr.hidden = false;
  el.qr.focus();
}

// El mismo cuadro que el del resumen, con tu enlace de pago y lo que te debe ya
// puesto: para cobrar en la mesa, sin pasar por el chat.
let focoAntesDeQr = null;

function abrirQrCobro(pago, to, boton) {
  const enlace = enlaceDePago(comoPagar, pago.importe, to);
  if (!enlace) return;
  const codigo = codigoQR(enlace);
  focoAntesDeQr = boton;
  el.qrTitulo.textContent = frasePago(pago, viajeActivo(viajes).gente, to);
  el.qrCodigo.innerHTML = codigo ? svgQR(codigo) : "";
  el.qrCodigo.hidden = !codigo;
  el.qrCodigo.setAttribute("aria-label", tr("cobro.qrAria"));
  el.qrPista.textContent = codigo ? tr("cobro.qrPista", { enlace: enlace.replace(/^https?:\/\//, "") }) : tr("cobro.qrNoCabe");
  el.qr.hidden = false;
  el.qr.focus();
}

function abrirQrWifi(wifi, boton) {
  const codigo = codigoQR(textoQRWifi(wifi));
  if (!codigo) return;
  focoAntesDeQr = boton;
  el.qrTitulo.textContent = `📶 ${wifi.red}`;
  el.qrCodigo.innerHTML = svgQR(codigo);
  el.qrCodigo.hidden = false;
  el.qrCodigo.setAttribute("aria-label", tr("libreta.wifiAria"));
  el.qrPista.textContent = wifi.clave ? tr("libreta.wifiPista", { clave: wifi.clave }) : tr("libreta.wifiAbierta");
  el.qr.hidden = false;
  el.qr.focus();
}

// El tique del día. El papel es un canvas: lo que ves es lo que se copia.
let reciboAbierto = null;

function crearBotonRecibo(dia) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "gastos__dia-recibo";
  boton.innerHTML = '<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1.5 1h7v10l-1.4-1.1L5.7 11 4.3 9.9 2.9 11 1.5 9.9z"/><path d="M3.3 3.7h3.4M3.3 6h3.4"/></svg>';
  boton.title = tr("recibo.ver");
  boton.setAttribute("aria-label", tr("recibo.de", { dia: nombreDia(dia) }));
  boton.addEventListener("click", () => abrirRecibo(dia));
  return boton;
}

const RECIBO_ANCHO = 320;
const RECIBO_ESCALA = 3;
const RECIBO_PAPEL = "#FBF8F0";
const RECIBO_TINTA = "#2B2A27";
const RECIBO_FLOJA = "#7A766C";

function dibujarRecibo(r) {
  const lienzo = document.createElement("canvas");
  const ctx = lienzo.getContext("2d");
  const m = 24;
  const ancho = RECIBO_ANCHO - m * 2;
  const centro = RECIBO_ANCHO / 2;
  const letra = (peso, tam) => `${peso} ${tam}px ${FOTO_MONO}`;
  const cortar = (texto, hasta) => {
    if (ctx.measureText(texto).width <= hasta) return texto;
    const letras = [...texto];
    while (letras.length && ctx.measureText(`${letras.join("").trimEnd()}…`).width > hasta) letras.pop();
    return `${letras.join("").trimEnd()}…`;
  };
  const enLineas = (texto, hasta) => texto.split(/\s+/).reduce((lineas, palabra) => {
    const junta = lineas.length ? `${lineas.at(-1)} ${palabra}` : palabra;
    if (lineas.length && ctx.measureText(junta).width <= hasta) lineas[lineas.length - 1] = junta;
    else lineas.push(cortar(palabra, hasta));
    return lineas;
  }, []);

  // Dos pasadas: la primera mide, la segunda pinta con el alto ya sabido.
  const pintar = () => {
    let y = 34;
    const medio = (texto, fuente, color, salto) => {
      ctx.font = fuente;
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.fillText(cortar(texto, ancho), centro, y);
      y += salto;
    };
    const linea = (izq, der, fuente, color, salto) => {
      ctx.font = fuente;
      ctx.fillStyle = color;
      ctx.textAlign = "right";
      ctx.fillText(der, RECIBO_ANCHO - m, y);
      const queda = ancho - ctx.measureText(der).width - 12;
      ctx.textAlign = "left";
      ctx.fillText(cortar(izq, queda), m, y);
      y += salto;
    };
    const raya = () => {
      ctx.strokeStyle = RECIBO_FLOJA;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(m, y - 8);
      ctx.lineTo(RECIBO_ANCHO - m, y - 8);
      ctx.stroke();
      ctx.setLineDash([]);
      y += 12;
    };

    ctx.letterSpacing = "3px";
    medio("CONVERSORDIVISAS", letra(600, 10), RECIBO_FLOJA, 24);
    ctx.letterSpacing = "0px";
    medio(r.viaje, letra(700, 19), RECIBO_TINTA, 18);
    medio(r.fecha, letra(400, 11), RECIBO_FLOJA, 24);
    raya();
    for (const fila of r.filas) {
      linea(fila.concepto, fila.valor, letra(600, 13), RECIBO_TINTA, 14);
      linea(fila.alli, "", letra(400, 10.5), RECIBO_FLOJA, 19);
    }
    raya();
    y += 6;
    r.totales.forEach((total, i) => linea(i ? "" : tr("recibo.total"), total, letra(700, 18), RECIBO_TINTA, 24));
    r.pagos.forEach(([como, cuanto]) => linea(como, cuanto, letra(400, 11), RECIBO_FLOJA, 16));
    y += 4;
    if (r.nota) {
      raya();
      ctx.font = letra(400, 12);
      for (const trozo of enLineas(idiomaActual() === "en" ? `“${r.nota}”` : `«${r.nota}»`, ancho)) medio(trozo, letra(400, 12), RECIBO_TINTA, 16);
      y += 8;
    }
    // El código de barras, de orilla a orilla del texto.
    const barras = barrasRecibo(r.codigo);
    const paso = (ancho * 0.8) / barras.reduce((a, b) => a + b, 0);
    let x = centro - (ancho * 0.8) / 2;
    ctx.fillStyle = RECIBO_TINTA;
    barras.forEach((b, i) => {
      if (i % 2 === 0) ctx.fillRect(x, y - 4, b * paso, 34);
      x += b * paso;
    });
    y += 44;
    ctx.letterSpacing = "3px";
    medio(r.codigo, letra(400, 10), RECIBO_FLOJA, 22);
    ctx.letterSpacing = "0px";
    medio([tr("recibo.gracias"), r.animo].filter(Boolean).join(" "), letra(600, 11), RECIBO_TINTA, 24);
    return y;
  };

  const alto = Math.ceil(pintar());
  lienzo.width = RECIBO_ANCHO * RECIBO_ESCALA;
  lienzo.height = alto * RECIBO_ESCALA;
  ctx.scale(RECIBO_ESCALA, RECIBO_ESCALA);
  // El papel, cortado abajo a dientes, como lo deja la impresora.
  const dientes = 32;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(RECIBO_ANCHO, 0);
  for (let i = dientes * 2; i >= 0; i -= 1) ctx.lineTo((RECIBO_ANCHO / (dientes * 2)) * i, alto - (i % 2 ? 0 : 6));
  ctx.closePath();
  ctx.fillStyle = RECIBO_PAPEL;
  ctx.fill();
  pintar();
  return lienzo;
}

function abrirRecibo(dia) {
  const r = reciboDelDia({ ...viajeActivo(viajes), gastos }, dia);
  if (!r) return;
  const lienzo = dibujarRecibo(r);
  lienzo.className = "recibo__papel";
  lienzo.setAttribute("role", "img");
  lienzo.setAttribute("aria-label", [r.viaje, r.fecha, ...r.filas.map((f) => `${f.concepto}: ${f.valor}`), `${tr("recibo.total")}: ${r.totales.join(" · ")}`, r.nota].filter(Boolean).join(". "));
  reciboAbierto = { dia, lienzo };
  el.reciboTitulo.textContent = tr("recibo.de", { dia: nombreDia(dia) });
  el.reciboHueco.replaceChildren(lienzo);
  el.recibo.classList.toggle("is-discreto", discreto);
  el.reciboCopiar.textContent = tr("recibo.copiar");
  el.reciboBajar.textContent = tr("recibo.bajar");
  el.recibo.hidden = false;
  el.recibo.focus();
}

function cerrarRecibo() {
  if (el.recibo.hidden) return;
  const { dia } = reciboAbierto;
  el.recibo.hidden = true;
  el.reciboHueco.replaceChildren();
  reciboAbierto = null;
  (el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"] .gastos__dia-recibo`) ?? el.gastos).focus({ preventScroll: true });
}

async function onCopiarRecibo() {
  const { lienzo } = reciboAbierto;
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": fotoEnPng(lienzo) })]);
    el.reciboCopiar.textContent = `✓ ${tr("recibo.copiado")}`;
    restartAnimation(lienzo, "is-copiado");
  } catch (error) {
    console.warn("No se pudo copiar el tique", error);
    el.reciboCopiar.textContent = tr("compartir.fallo");
  }
}

async function onBajarRecibo() {
  const { dia, lienzo } = reciboAbierto;
  bajarFoto(await fotoEnPng(lienzo), `conversordivisas-${dia}`);
  el.reciboBajar.textContent = `✓ ${tr("recibo.bajado")}`;
}

// Desde Ctrl+K, el último día con algo apuntado, que casi siempre es hoy.
const diaDelRecibo = () => gastosPorDia(delDiaADia(gastos)).map((d) => d.dia).sort().at(-1) ?? null;

function cerrarQr() {
  if (el.qr.hidden) return;
  el.qr.hidden = true;
  // Al repintar las cuentas el botón puede ser otro: si ya no está, al del resumen.
  (focoAntesDeQr?.isConnected ? focoAntesDeQr : el.gastosQr).focus();
  focoAntesDeQr = null;
}

function abrirGastos() {
  cerrarBurbuja();
  cerrarHistorial();
  cerrarCuenta();
  cerrarComparar();
  el.gastos.style.setProperty("--gastos-arriba", `${el.resultBox.offsetTop}px`);
  el.gastos.hidden = false;
  el.abrirGastos.setAttribute("aria-expanded", "true");
  cascadaGastos = true;
  pararContador();
  el.gastosSuma.textContent = "";
  pintarGastos();
  el.gastosConcepto.focus();
  celebrarViaje();
}

// Los leo la primera vez que hacen falta y los tengo en memoria: si abres y
// cambias de viaje rápido, dos lecturas a la vez darían confeti doble.
let celebrados = null;

async function celebrarViaje() {
  if (celebrados === null) {
    try {
      celebrados = leerCelebrados((await chrome.storage.local.get(CELEBRADOS_KEY))[CELEBRADOS_KEY]);
    } catch (error) {
      console.warn("No se pudieron leer los viajes celebrados", error);
      celebrados = [];
    }
  }
  const viaje = viajeActivo(viajes);
  const fiesta = el.gastos.hidden ? null : viajeParaCelebrar(viaje, celebrados);
  if (!fiesta) return;
  celebrados = anadirCelebrado(celebrados, viaje.id);
  try {
    chrome.storage.local.set({ [CELEBRADOS_KEY]: celebrados });
  } catch (error) {
    console.warn("No se pudo guardar el viaje celebrado", error);
  }
  mostrarFlash([`🎉 ${textoCelebrar(fiesta)}`], 3600);
  if (!sinMovimiento.matches) lanzarConfeti(viaje.color);
}

// Sale del presupuesto hacia arriba y cae por el panel, con el color del viaje
// mezclado con el dorado y el verde.
const CONFETI = 42;

function lanzarConfeti(color) {
  const caja = document.createElement("div");
  caja.className = "confeti";
  caja.setAttribute("aria-hidden", "true");
  const colores = [`var(--viaje-${color})`, "var(--brass)", "var(--jade)", `var(--viaje-${color})`, `var(--viaje-${color === "rosa" ? "azul" : "rosa"})`];
  for (let i = 0; i < CONFETI; i += 1) {
    const trozo = document.createElement("span");
    trozo.className = "confeti__trozo";
    trozo.style.setProperty("--x", `${(Math.random() * 2 - 1) * 140}px`);
    trozo.style.setProperty("--alto", `${-25 - Math.random() * 45}px`);
    trozo.style.setProperty("--giro", `${(Math.random() * 2 - 1) * 720}deg`);
    trozo.style.setProperty("--espera", `${Math.random() * 180}ms`);
    trozo.style.setProperty("--dura", `${1100 + Math.random() * 700}ms`);
    trozo.style.background = colores[i % colores.length];
    if (i % 3 === 0) trozo.classList.add("is-tira");
    caja.append(trozo);
  }
  caja.style.setProperty("--origen", `${el.presupuesto.offsetTop + 8}px`);
  el.gastos.append(caja);
  setTimeout(() => caja.remove(), 2200);
}

function cerrarGastos() {
  cerrarGaleria();
  if (el.gastos.hidden) return;
  cerrarViajes();
  cerrarCajero();
  cerrarTramos();
  cerrarPendientes();
  cerrarRetenciones();
  cerrarPorCobrar();
  cerrarPlaneadas();
  cerrarLibreta();
  cerrarEmpresa();
  cerrarCurva();
  cerrarCalor();
  cerrarMaleta();
  cerrarHoras();
  cerrarGente();
  cerrarTarjetasViaje();
  dejarDeEditarPresupuesto();
  cerrarCategorias();
  cerrarBusqueda();
  salirEligiendo();
  el.gastos.hidden = true;
  el.abrirGastos.setAttribute("aria-expanded", "false");
  pintarSelloNuevo(null);
  noVaciar();
  quitado = null;
  el.deshacer.hidden = true;
  return el.abrirGastos;
}

function onApuntarGasto(event) {
  event.preventDefault();
  const gasto = gastoDePantalla();
  if (!gasto) {
    restartAnimation(el.gastosApuntar, "is-mal");
    return;
  }
  const noches = repartirNoches(gasto, nochesNuevas);
  if (gastoRaro(gastos, noches[0]) && raroAvisado !== claveRaro(noches[0])) {
    raroAvisado = claveRaro(noches[0]);
    pintarBotonGasto();
    restartAnimation(el.gastosRaro, "is-insiste");
    restartAnimation(el.gastosApuntar, "is-seguro");
    return;
  }
  const repetido = gastoRepetido(gastos, gasto);
  if (repetido && repetidoAvisado?.clave !== claveRepetido(gasto)) {
    repetidoAvisado = { clave: claveRepetido(gasto), segundos: repetido.segundos };
    pintarBotonGasto();
    restartAnimation(el.gastosRaro, "is-insiste");
    restartAnimation(el.gastosApuntar, "is-seguro");
    return;
  }
  raroAvisado = null;
  repetidoAvisado = null;
  const sellosAntes = todosLosViajes(cambiarViaje(viajes, viajes.activo, { gastos }));
  gastos = noches.length > 1 ? apuntarNoches(gastos, noches) : apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = noches[0].id;
  gastoApuntado = gastoNuevo;
  nochesNuevas = 1;
  el.gastosConcepto.value = "";
  pintarSugerencia(null);
  categoriaNueva = CATEGORIA_POR_DEFECTO;
  categoriaAMano = false;
  // Si estabas mirando otra categoría, el que acabas de apuntar no se vería.
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  pintarCategoriaNueva();
  guardarViajes();
  pintarGastos();
  pintarSelloNuevo(selloNuevo(sellosAntes, todosLosViajes(viajes)));
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
  monedaAlGasto(noches[0].id, `+${nf.format(gasto.valor)}`);
  el.gastosConcepto.focus();
  // Ya tenía el foco, así que no salta el evento: las pinto a mano para el siguiente.
  pintarFrecuentes();
}

// El primer gasto en una divisa nueva estampa un sello: sale un momento encima
// de la lista y, pulsándolo, abre el pasaporte por esa página.
const SELLO_NUEVO_MS = 6000;
let selloNuevoTiempo = null;

function pintarSelloNuevo(sello) {
  clearTimeout(selloNuevoTiempo);
  el.selloNuevo.hidden = !sello;
  if (!sello) return;
  el.selloNuevo.dataset.divisa = sello.divisa;
  el.selloNuevoBandera.textContent = sello.bandera || "🛂";
  el.selloNuevoTexto.textContent = tr("selloNuevo.texto", { nombre: sello.nombre });
  restartAnimation(el.selloNuevo, "is-estampa");
  selloNuevoTiempo = setTimeout(() => pintarSelloNuevo(null), SELLO_NUEVO_MS);
}

// Desde el botón de apuntar, la cifra vuela en arco hasta su gasto en la
// lista, y el importe da un salto al recibirla. Así se ve adónde ha ido a parar.
function monedaAlGasto(id, texto) {
  if (sinMovimiento.matches) return;
  const destino = el.gastosLista.querySelector(`[data-id="${id}"] .gastos__valor`);
  const desde = el.gastosApuntar.getBoundingClientRect();
  if (!destino || !desde.width) return;
  // La fila acaba de entrar y aún está creciendo: mido dónde quedará, con su
  // animación adelantada al final un momento, que si no caía a un lado.
  // Solo las de tiempo: la del scroll no tiene final que adelantar.
  const entradas = destino.closest(".gastos__fila").getAnimations({ subtree: true })
    .filter((a) => a.timeline instanceof DocumentTimeline && Number.isFinite(a.effect?.getComputedTiming().endTime));
  const tiempos = entradas.map((a) => a.currentTime);
  for (const a of entradas) a.currentTime = a.effect.getComputedTiming().endTime - 1;
  const hasta = destino.getBoundingClientRect();
  entradas.forEach((a, i) => (a.currentTime = tiempos[i]));
  const origen = { x: desde.left + desde.width / 2, y: desde.top + desde.height / 2 };
  const pasos = vueloMoneda(origen, { x: hasta.left + hasta.width / 2, y: hasta.top + hasta.height / 2 });
  if (!pasos) return;
  const moneda = document.createElement("span");
  moneda.className = "moneda-vuela is-al-gasto";
  // Va en el body, fuera del panel: le paso el color del viaje a mano.
  const panel = getComputedStyle(el.gastos);
  for (const v of ["--brass", "--brass-glow"]) moneda.style.setProperty(v, panel.getPropertyValue(v));
  moneda.setAttribute("aria-hidden", "true");
  moneda.textContent = texto;
  moneda.style.left = `${origen.x}px`;
  moneda.style.top = `${origen.y}px`;
  document.body.append(moneda);
  const vuelo = moneda.animate(pasos.map((p) => ({
    offset: p.offset,
    opacity: p.opacidad,
    transform: `translate(-50%, -50%) translate(${p.x}px, ${p.y}px) scale(${p.escala})`,
  })), { duration: 620, easing: "cubic-bezier(0.3, 0, 0.6, 1)" });
  vuelo.finished.then(() => {
    moneda.remove();
    // Para cuando llega, la lista puede haberse vuelto a pintar: lo busco otra vez.
    const ahora = el.gastosLista.querySelector(`[data-id="${id}"] .gastos__valor`);
    if (ahora) restartAnimation(ahora, "is-recibe");
  }, () => moneda.remove());
}

// La tasa de hoy solo si es de ese par: con la pantalla en otro, la que tengo
// a mano no sirve y se queda con la que tuvo.
function tasaDeHoy(from, to) {
  if (rate !== null && el.from.value === from && el.to.value === to) return rate;
  return tasasBase?.de === from ? tasasBase.rates[to] ?? null : null;
}

// Con el viaje acabado, el metro de allí ya no toca.
function pintarCadaDia() {
  const hoyIso = hoy();
  const acabado = presupuesto?.hasta && hoyIso > presupuesto.hasta;
  const fuera = cadaDiaHoyNo.dia === hoyIso ? cadaDiaHoyNo.claves : [];
  const lista = acabado ? [] : deCadaDia(gastos, hoyIso, fuera);
  el.cadaDia.hidden = lista.length === 0;
  const antes = new Set([...el.cadaDiaChips.children].map((b) => b.dataset.clave));
  el.cadaDiaChips.replaceChildren(...lista.map(({ clave, gasto }) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "cada-dia__chip";
    boton.dataset.clave = clave;
    if (!antes.has(clave)) boton.classList.add("is-nuevo");
    const cantidad = cifraEfectivo(gasto.cantidad, gasto.from);
    const concepto = document.createElement("span");
    concepto.className = "cada-dia__concepto";
    concepto.textContent = `${emojiCategoria(gasto.categoria)} ${gasto.concepto}`;
    const cifra = document.createElement("span");
    cifra.className = "cada-dia__cifra";
    cifra.textContent = cantidad;
    boton.append(concepto, cifra);
    boton.title = tr("cadaDia.apuntar", { concepto: gasto.concepto, cantidad });
    boton.addEventListener("click", () => onRepetirGasto(gasto));
    return boton;
  }));
}

async function onCadaDiaNo() {
  const hoyIso = hoy();
  const claves = [...el.cadaDiaChips.children].map((b) => b.dataset.clave);
  cadaDiaHoyNo = { dia: hoyIso, claves: [...(cadaDiaHoyNo.dia === hoyIso ? cadaDiaHoyNo.claves : []), ...claves] };
  pintarCadaDia();
  el.gastosConcepto.focus();
  try {
    await chrome.storage.local.set({ [CADA_DIA_KEY]: cadaDiaHoyNo });
  } catch (error) {
    console.warn("No se pudo guardar lo de hoy no", error);
  }
}

// En el popup el selector de archivos lo cierra al perder el foco y la foto se
// pierde: ahí va a su pestaña. En el panel no se cierra, así que vale tal cual.
function elegirTique(gasto) {
  if (!enPanel) {
    chrome.tabs.create({ url: `/paginas/tique.html?gasto=${encodeURIComponent(gasto.id)}` });
    return;
  }
  tiqueParaElegir = gasto;
  el.tiqueArchivo.value = "";
  el.tiqueArchivo.click();
}

async function guardarTique(gasto, archivo) {
  try {
    await fotos.guardar(gasto.id, await reducirFoto(archivo));
    conTique.add(gasto.id);
    pintarGastos();
    abrirTique(gasto);
  } catch (error) {
    console.warn("No se pudo guardar el tique", error);
    const fila = el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__texto`);
    if (fila) restartAnimation(fila, "is-mal");
    if (fila) fila.title = tr("tique.mal");
  }
}

async function abrirTique(gasto) {
  let foto = null;
  try {
    foto = await fotos.leer(gasto.id);
  } catch (error) {
    console.warn("No se pudo leer el tique", error);
  }
  if (!foto) {
    conTique.delete(gasto.id);
    pintarGastos();
    return;
  }
  if (el.tiqueImagen.src) URL.revokeObjectURL(el.tiqueImagen.src);
  el.tiqueImagen.src = URL.createObjectURL(foto);
  const concepto = gasto.concepto || tr("gastos.sinConcepto");
  el.tiqueTitulo.textContent = `${tr("tique.de", { concepto })} · ${nf.format(gasto.cantidad)} ${gasto.from}`;
  el.tiqueImagen.alt = el.tiqueTitulo.textContent;
  tiqueAbierto = gasto;
  el.tique.hidden = false;
  el.tique.focus();
}

function cerrarTique() {
  if (el.tique.hidden) return;
  el.tique.hidden = true;
  URL.revokeObjectURL(el.tiqueImagen.src);
  el.tiqueImagen.removeAttribute("src");
  const id = tiqueAbierto?.id;
  tiqueAbierto = null;
  // Si venías de la galería, vuelves a ella y a esa foto.
  if (!el.galeria.hidden) {
    (el.galeriaFotos.querySelector(`[data-id="${id}"] button`) ?? el.galeria).focus();
    return;
  }
  el.gastosLista.querySelector(`[data-id="${id}"] .gastos__que`)?.focus();
}

// La galería: todas las fotos del viaje en miniatura. Pulsando una se abre en el
// visor de siempre, que queda encima, y al cerrarlo vuelves aquí.
let galeriaUrls = [];

function pintarBotonGaleria() {
  const n = gastos.filter((g) => conTique.has(g.id)).length + deEmpresa().filter((g) => conTique.has(g.id)).length;
  el.galeriaAbrir.hidden = n === 0;
  el.galeriaCuantos.textContent = n;
  el.galeriaAbrir.title = tr("galeria.abrir", { n });
  el.galeriaAbrir.setAttribute("aria-label", el.galeriaAbrir.title);
  if (n === 0) cerrarGaleria();
}

async function abrirGaleria() {
  const galeria = galeriaTiques(gastos, deEmpresa(), conTique);
  if (!galeria) return;
  const total = galeria.totales.map((t) => `${nf.format(t.total)} ${t.to}`).join(" + ");
  el.galeriaTitulo.textContent = tr("galeria.titulo", { n: galeria.fotos.length, total });
  el.galeriaFalta.hidden = !galeria.faltanEmpresa;
  el.galeriaFalta.textContent = galeria.faltanEmpresa === 1 ? tr("galeria.faltaUno") : tr("galeria.falta", { n: galeria.faltanEmpresa });
  const items = await Promise.all(galeria.fotos.map(async ({ gasto, empresa }, i) => {
    const foto = await fotos.leer(gasto.id).catch(() => null);
    if (!foto) return null;
    const url = URL.createObjectURL(foto);
    galeriaUrls.push(url);
    const item = document.createElement("li");
    item.className = "galeria__item";
    item.dataset.id = gasto.id;
    item.style.setProperty("--i", i);
    item.style.setProperty("--giro", `${[-2.5, 1.5, -1, 2.2][i % 4]}deg`);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "galeria__foto";
    const img = document.createElement("img");
    img.src = url;
    img.alt = "";
    const concepto = gasto.concepto || tr("gastos.sinConcepto");
    const que = document.createElement("span");
    que.className = "galeria__que";
    que.textContent = `${empresa ? "💼 " : ""}${concepto}`;
    const cuanto = document.createElement("span");
    cuanto.className = "galeria__cuanto";
    cuanto.textContent = `${nf.format(gasto.cantidad)} ${gasto.from}`;
    const dia = isoLocal(new Date(gasto.cuando));
    const fecha = document.createElement("span");
    fecha.className = "galeria__fecha";
    fecha.textContent = fechaCorta(dia);
    boton.append(img, que, cuanto, fecha);
    boton.setAttribute("aria-label", tr("galeria.ver", { concepto, fecha: fechaCorta(dia), importe: cuanto.textContent }));
    boton.addEventListener("click", () => abrirTique(gasto));
    item.append(boton);
    return item;
  }));
  el.galeriaFotos.replaceChildren(...items.filter(Boolean));
  el.galeria.hidden = false;
  (el.galeriaFotos.querySelector("button") ?? el.galeria).focus();
}

function cerrarGaleria() {
  if (el.galeria.hidden) return;
  el.galeria.hidden = true;
  el.galeriaFotos.replaceChildren();
  for (const url of galeriaUrls) URL.revokeObjectURL(url);
  galeriaUrls = [];
  if (!el.galeriaAbrir.hidden) el.galeriaAbrir.focus();
}

// La papelera: lo que has quitado de este viaje en el último mes. El botón va
// debajo de la lista, que con el viaje vacío es cuando más falta hace.
let papeleraVaciarId = null;

const tirados = () => leerPapelera(viajeActivo(viajes).papelera);

function aLaPapelera(quitados) {
  viajes = conElActivo(viajes, (v) => tirarAPapelera(v, quitados));
  restartAnimation(el.papeleraAbrir, "is-traga");
}

function pintarBotonPapelera() {
  const n = tirados().length;
  el.papeleraAbrir.hidden = n === 0 || gastosElegidos !== null;
  el.papeleraCuantos.textContent = tr("papelera.abrir", { n });
  if (n === 0) cerrarPapelera();
}

function crearFilaPapelera(gasto, i) {
  const concepto = gasto.concepto || tr("gastos.sinConcepto");
  const valor = `${nf.format(gasto.valor)} ${gasto.to}`;
  const quedan = diasEnPapelera(gasto);
  const fila = document.createElement("li");
  fila.className = "papelera__fila";
  fila.dataset.id = gasto.id;
  fila.dataset.cat = gasto.categoria;
  fila.style.setProperty("--i", i);
  const aro = document.createElement("span");
  aro.className = "papelera__aro";
  aro.style.setProperty("--queda", (quedan / PAPELERA_DIAS).toFixed(3));
  aro.innerHTML = iconoCategoria(gasto.categoria);
  const que = document.createElement("span");
  que.className = "papelera__que";
  que.textContent = concepto;
  const cuando = document.createElement("span");
  cuando.className = "papelera__cuando";
  cuando.textContent = `${fechaCorta(isoLocal(new Date(gasto.cuando)))} · ⌛ ${quedan === 1 ? tr("papelera.queda1") : tr("papelera.quedan", { n: quedan })}`;
  cuando.title = tr("papelera.quedanTitulo", { fecha: fechaCorta(isoLocal(new Date(gasto.quitadoEl))) });
  if (quedan <= 3) cuando.classList.add("is-ya");
  const cifra = document.createElement("span");
  cifra.className = "papelera__valor";
  cifra.textContent = valor;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "papelera__recuperar";
  boton.textContent = "↩";
  boton.title = tr("papelera.recuperar");
  boton.setAttribute("aria-label", tr("papelera.recuperarUno", { concepto, valor }));
  boton.addEventListener("click", () => recuperarDePapelera([gasto.id]));
  fila.append(aro, que, cuando, cifra, boton);
  return fila;
}

function pintarPapelera() {
  const lista = tirados();
  el.papeleraTitulo.textContent = tr("papelera.abrir", { n: lista.length });
  el.papeleraNota.textContent = tr("papelera.nota");
  el.papeleraNota.classList.remove("is-mal");
  el.papeleraLista.replaceChildren(...lista.map(crearFilaPapelera));
  el.papeleraTodos.hidden = lista.length < 2;
}

function abrirPapelera() {
  if (!tirados().length) return;
  noVaciarPapelera();
  pintarPapelera();
  el.papelera.hidden = false;
  (el.papeleraLista.querySelector("button") ?? el.papelera).focus();
}

function cerrarPapelera() {
  if (el.papelera.hidden) return;
  el.papelera.hidden = true;
  el.papeleraLista.replaceChildren();
  noVaciarPapelera();
  (el.papeleraAbrir.hidden ? el.gastosConcepto : el.papeleraAbrir).focus();
}

function recuperarDePapelera(ids) {
  const antes = gastos.length;
  viajes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
  for (const id of ids) viajes = conElActivo(viajes, (v) => recuperarGasto(v, id));
  ({ gastos } = viajeActivo(viajes));
  const quedan = new Set(tirados().map((g) => g.id));
  if (gastos.length === antes) {
    el.papeleraNota.textContent = tr("papelera.lleno", { n: GASTOS_MAX });
    restartAnimation(el.papeleraNota, "is-mal");
    return;
  }
  olvidarDeshacer();
  guardarViajes();
  // Las filas salen volando hacia la lista antes de repintar lo que queda.
  const vuelven = [...el.papeleraLista.children].filter((fila) => !quedan.has(fila.dataset.id));
  const acabar = () => {
    if (ids.length === 1) gastoNuevo = ids[0];
    else cascadaGastos = true;
    filtroCategoria = null;
    pintarGastos();
    if (el.papelera.hidden) return;
    pintarPapelera();
    (el.papeleraLista.querySelector("button") ?? el.papelera).focus();
  };
  if (sinMovimiento.matches || !vuelven.length) return acabar();
  vuelven.forEach((fila, i) => {
    fila.style.setProperty("--i", Math.min(i, 8));
    fila.classList.add("is-vuelve");
  });
  vuelven.at(-1).addEventListener("animationend", acabar, { once: true });
}

function noVaciarPapelera() {
  clearTimeout(papeleraVaciarId);
  el.papeleraVaciar.classList.remove("is-seguro");
  el.papeleraVaciar.textContent = tr("papelera.vaciar");
}

// Esto ya no se deshace, así que pregunta antes.
function onVaciarPapelera() {
  if (!el.papeleraVaciar.classList.contains("is-seguro")) {
    el.papeleraVaciar.textContent = tr("papelera.seguro");
    restartAnimation(el.papeleraVaciar, "is-seguro");
    papeleraVaciarId = setTimeout(noVaciarPapelera, 3000);
    return;
  }
  viajes = conElActivo(viajes, (v) => conPapelera(v, []));
  olvidarDeshacer();
  guardarViajes();
  pintarGastos();
}

async function onQuitarTique() {
  const gasto = tiqueAbierto;
  if (!gasto) return;
  try {
    await fotos.quitar(gasto.id);
  } catch (error) {
    console.warn("No se pudo quitar el tique", error);
    return;
  }
  conTique.delete(gasto.id);
  cerrarTique();
  pintarGastos();
  // Desde la galería: esa foto ya no está, y la quito de ahí también.
  if (!el.galeria.hidden) {
    el.galeriaFotos.querySelector(`[data-id="${gasto.id}"]`)?.remove();
    const galeria = galeriaTiques(gastos, deEmpresa(), conTique);
    if (galeria) el.galeriaTitulo.textContent = tr("galeria.titulo", { n: galeria.fotos.length, total: galeria.totales.map((t) => `${nf.format(t.total)} ${t.to}`).join(" + ") });
  }
}

// Las de gastos que ya no están: se borraron, o se vació el viaje.
async function cargarTiques() {
  try {
    const claves = await fotos.claves();
    const sobran = fotosSinGasto(claves, conPantalla(viajes));
    await Promise.all(sobran.map((id) => fotos.quitar(id)));
    conTique = new Set(claves.filter((id) => !sobran.includes(id)));
    pintarGastos();
  } catch (error) {
    console.warn("No se pudieron leer los tiques", error);
  }
}

// Lo de la pantalla aún puede no estar en viajes: guardarViajes lo mete al guardar.
const conPantalla = (v) => cambiarViaje(v, v.activo, { gastos, presupuesto, cajero });

function onRepetirGasto(original) {
  const gasto = alCambioDelCajero(repetirGasto(original, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
    tasa: tasaDeHoy(original.from, original.to),
    comision,
  }), cajero);
  if (!gasto) return;
  gastos = apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = gasto.id;
  gastoApuntado = gastoNuevo;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  guardarViajes();
  pintarGastos();
  restartAnimation(el.abrirGastos, "is-apuntado");
  el.gastosLista.scrollTop = 0;
}

// Quién lo pagó y, si fue entre varios, cuánto puso cada uno. El que no tocas
// se queda con el resto, así siempre suma lo que costó.
function filaPusieron(gasto, personas, gente, alEnter) {
  const cifra = (v) => (Number.isInteger(v) ? nfEntero : nf).format(v);
  let total = gasto.cantidad;
  let pagan = new Map(Object.entries(pusieronDe(gasto, personas) ?? { [pagadoPor(gasto, personas)[0].i]: total }).map(([i, v]) => [Number(i), v]));
  let mal = false;
  const repartir = (pesos) => {
    const quienes = [...pagan.keys()];
    const partes = repartirPorPartes(Math.round(total * 100), pesos ?? quienes.map(() => 1));
    pagan = new Map(quienes.map((i, k) => [i, partes[k] / 100]));
  };
  if (pagan.size > 1) repartir([...pagan.values()]);

  const fila = document.createElement("li");
  fila.className = "gastos__entre-fila gastos__pago-fila";
  const nombre = document.createElement("span");
  nombre.className = "gastos__dias-nombre";
  nombre.textContent = tr("pusieron.titulo");
  const pista = document.createElement("span");
  pista.className = "gastos__entre-cada gastos__pago-pista";
  pista.textContent = tr("pusieron.pista");
  const cajas = document.createElement("span");
  cajas.className = "gastos__pago-cajas";
  const barra = document.createElement("span");
  barra.className = "gastos__pago-barra";
  barra.setAttribute("aria-hidden", "true");

  const pintarCifras = (menos) => {
    for (const [i, v] of pagan) {
      const campo = cajas.querySelector(`[data-quien="${i}"]`);
      if (campo && campo !== menos) campo.value = cifra(v);
      barra.querySelector(`[data-quien="${i}"]`)?.style.setProperty("flex-grow", v / total);
    }
  };
  const onCifra = (campo, i) => {
    const puesto = evaluar(campo.value);
    const resto = [...pagan.keys()].filter((k) => k !== i).at(-1);
    const otros = [...pagan].filter(([k]) => k !== i && k !== resto).reduce((suma, [, v]) => suma + v, 0);
    const queda = Math.round((total - otros - puesto) * 100) / 100;
    mal = !(puesto > 0 && queda > 0);
    campo.classList.toggle("is-mal", mal);
    if (mal) return;
    pagan.set(i, Math.round(puesto * 100) / 100);
    pagan.set(resto, queda);
    pintarCifras(campo);
  };
  const pintar = () => {
    mal = false;
    const varios = pagan.size > 1;
    pista.hidden = varios;
    cajas.hidden = !varios;
    barra.hidden = !varios;
    const orden = varios ? [...pagan.keys()] : [];
    cajas.replaceChildren(...orden.map((i) => {
      const caja = document.createElement("label");
      caja.className = "gastos__quien gastos__pago-caja";
      caja.dataset.n = i % 6;
      const campo = document.createElement("input");
      campo.type = "text";
      campo.inputMode = "decimal";
      campo.dataset.quien = i;
      campo.setAttribute("aria-label", tr("pusieron.cuanto", { nombre: nombrePersona(gente, i), divisa: gasto.from }));
      campo.addEventListener("input", () => onCifra(campo, i));
      campo.addEventListener("focus", () => campo.select());
      campo.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (mal) return restartAnimation(campo, "is-mal");
        alEnter();
      });
      caja.append(inicialPersona(gente, i), campo);
      return caja;
    }));
    barra.replaceChildren(...orden.map((i) => {
      const trozo = document.createElement("span");
      trozo.className = "gastos__quien gastos__pago-trozo";
      trozo.dataset.n = i % 6;
      trozo.dataset.quien = i;
      return trozo;
    }));
    pintarCifras();
  };
  const caras = [...Array(personas).keys()].map((i) => {
    const cara = document.createElement("button");
    cara.type = "button";
    cara.className = "gastos__quien gastos__entre-cara";
    cara.dataset.n = i % 6;
    cara.textContent = inicialPersona(gente, i);
    cara.title = nombrePersona(gente, i);
    cara.setAttribute("aria-label", tr("pusieron.cara", { nombre: nombrePersona(gente, i) }));
    cara.setAttribute("aria-pressed", String(pagan.has(i)));
    cara.addEventListener("click", () => {
      if (pagan.has(i) && pagan.size === 1) return restartAnimation(cara, "is-mal");
      if (pagan.has(i)) pagan.delete(i);
      else pagan.set(i, 0);
      repartir();
      cara.setAttribute("aria-pressed", String(pagan.has(i)));
      restartAnimation(cara, "is-tic");
      pintar();
    });
    return cara;
  });
  fila.append(nombre, ...caras, pista, cajas, barra);
  pintar();
  return {
    fila,
    pagan: () => (mal ? null : Object.fromEntries(pagan)),
    // Si corriges el importe de arriba, cada uno sigue poniendo su parte.
    alTotal: (nuevo) => {
      if (!(nuevo > 0)) return;
      const pesos = [...pagan.values()];
      total = nuevo;
      repartir(pesos);
      pintar();
    },
  };
}

function editarConcepto(gasto, que) {
  const campo = document.createElement("input");
  campo.type = "text";
  campo.className = "gastos__editar";
  campo.maxLength = CONCEPTO_MAX;
  campo.value = gasto.concepto;
  campo.placeholder = tr("gastos.sinConcepto");
  campo.setAttribute("aria-label", tr("gastos.concepto"));
  const fila = que.closest(".gastos__fila");
  // La cantidad de allí también se corrige ahí mismo, y lo de tu divisa se va
  // rehaciendo mientras escribes con la tasa que tuvo.
  const deAntes = fila.querySelector(".gastos__de");
  const valorFila = fila.querySelector(".gastos__valor");
  const importe = document.createElement("input");
  importe.type = "text";
  importe.inputMode = "decimal";
  importe.className = "gastos__editar gastos__editar-importe";
  importe.value = nf.format(Math.abs(gasto.cantidad));
  importe.setAttribute("aria-label", tr("gastos.importe", { divisa: gasto.from }));
  importe.title = importe.getAttribute("aria-label");
  importe.addEventListener("input", () => {
    const n = evaluar(importe.value);
    const vale = Number.isFinite(n) && n > 0;
    importe.classList.toggle("is-mal", !vale && importe.value.trim() !== "");
    if (!vale || !valorFila) return;
    const [previa] = cambiarImporte([gasto], gasto.id, n);
    valorFila.textContent = `${nf.format(previa.valor)} ${gasto.to}`;
    valorFila.classList.toggle("is-previa", previa !== gasto);
  });
  let hecho = false;
  const acabar = (guardar, dia, fijo) => {
    if (hecho) return;
    hecho = true;
    const conNota = guardar ? cambiarNota(gastos, gasto.id, notaCampo.value) : gastos;
    const conEntre = guardar && entreFila ? cambiarEntre(conNota, gasto.id, [...elegidos], personas, pesos) : conNota;
    const conImporte = guardar ? cambiarImporte(conEntre, gasto.id, evaluar(importe.value) ?? NaN) : conEntre;
    const conPago = guardar && pago?.pagan() ? cambiarPago(conImporte, gasto.id, pago.pagan()) : conImporte;
    const renombrados = guardar ? cambiarConcepto(conPago, gasto.id, campo.value) : gastos;
    const fechados = dia ? cambiarDia(renombrados, gasto.id, dia) : renombrados;
    const nuevos = fijo === undefined ? fechados : marcarFijo(fechados, gasto.id, fijo);
    // Pasar a fijos o volver de ahí también es moverse de sitio en la lista.
    const movido = nuevos !== renombrados;
    if (nuevos !== gastos) {
      gastos = nuevos;
      guardarViajes();
      const ahora = gastos.find((g) => g.id === gasto.id);
      if (ahora) ofrecerDeshacer({ editado: { antes: gasto, despues: ahora } });
    }
    // Como uno recién apuntado: rebota en su día y la barra del día crece.
    if (movido) gastoNuevo = gasto.id;
    pintarGastos();
    const otro = el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__que`);
    if (renombrados !== gastos && !movido) restartAnimation(otro, "is-cambiado");
    const valorNuevo = otro?.closest(".gastos__fila").querySelector(".gastos__valor");
    if (conImporte !== conEntre && valorNuevo) restartAnimation(valorNuevo, "is-corregido");
    if (movido) otro?.closest(".gastos__fila").scrollIntoView({ block: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
    otro?.focus();
  };
  const tira = tiraDeDias(gasto, (dia) => acabar(true, dia), () => acabar(true, undefined, !esFijo(gasto)));
  const notaFila = document.createElement("li");
  notaFila.className = "gastos__nota-fila";
  const notaCampo = document.createElement("input");
  notaCampo.type = "text";
  notaCampo.className = "gastos__nota-campo";
  notaCampo.maxLength = NOTA_MAX;
  notaCampo.value = gasto.nota ?? "";
  notaCampo.placeholder = tr("notas.pista");
  notaCampo.setAttribute("aria-label", tr("notas.campo"));
  notaFila.append(notaCampo);
  // Al lado de la nota y no en la tira de días, que ahí el calendario ya no cabía.
  if (!esDevolucion(gasto)) {
    const vuelta = document.createElement("button");
    vuelta.type = "button";
    vuelta.className = "gastos__devolver";
    vuelta.textContent = `↩ ${tr("devolver.corto")}`;
    vuelta.title = tr("devolver.titulo", { cantidad: `${nf.format(gasto.cantidad)} ${gasto.from}` });
    vuelta.setAttribute("aria-label", tr("devolver.boton"));
    vuelta.addEventListener("click", () => {
      acabar(true);
      onDevolverGasto(gastos.find((g) => g.id === gasto.id) ?? gasto);
    });
    notaFila.append(vuelta);
  }
  // ¿Mereció la pena? Un toque y se queda; otra vez el mismo, se quita.
  if (!esDevolucion(gasto)) {
    for (const [vale, emoji] of [["si", "👍"], ["no", "👎"]]) {
      const pulgar = document.createElement("button");
      pulgar.type = "button";
      pulgar.className = "gastos__devolver gastos__vale";
      pulgar.dataset.vale = vale;
      pulgar.textContent = emoji;
      pulgar.title = tr(`valio.${vale}`);
      pulgar.setAttribute("aria-label", pulgar.title);
      pulgar.setAttribute("aria-pressed", String(gasto.vale === vale));
      pulgar.addEventListener("click", () => {
        const desde = pulgar.getBoundingClientRect();
        gastos = valorarGasto(gastos, gasto.id, vale);
        guardarViajes();
        if (gastos.find((g) => g.id === gasto.id)?.vale === vale) pulgarQueSube(emoji, desde);
        acabar(true);
      });
      notaFila.append(pulgar);
    }
  }
  // Lo que pagaste con lo que te quedaba en la cartera y el resto con tarjeta.
  if (!esDevolucion(gasto) && !gasto.mixto) {
    const mixto = document.createElement("button");
    mixto.type = "button";
    mixto.className = "gastos__devolver gastos__mixto";
    mixto.textContent = "💵💳";
    mixto.title = tr("mixto.boton");
    mixto.setAttribute("aria-label", tr("mixto.boton"));
    mixto.addEventListener("click", () => {
      const parte = document.createElement("input");
      parte.type = "text";
      parte.inputMode = "decimal";
      parte.className = "gastos__nota-campo gastos__parte";
      parte.placeholder = tr("mixto.pista", { divisa: gasto.from });
      parte.setAttribute("aria-label", parte.placeholder);
      // Lo normal es pagar con lo que te queda y poner el resto con tarjeta.
      const queda = efectivoQueda(cajero, [...gastos, ...deEmpresa()]).find((c) => c.divisa === gasto.from)?.queda ?? 0;
      if (queda > 0 && queda < gasto.cantidad) parte.value = nf.format(queda);
      const resto = document.createElement("span");
      resto.className = "gastos__con-tarjeta";
      const pintarResto = () => {
        const n = evaluar(parte.value);
        const vale = Number.isFinite(n) && n > 0 && n < gasto.cantidad;
        resto.textContent = vale ? tr("mixto.resto", { resto: nf.format(gasto.cantidad - n) }) : "";
        parte.classList.toggle("is-mal", !vale && parte.value.trim() !== "");
      };
      parte.addEventListener("input", pintarResto);
      parte.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        const n = evaluar(parte.value);
        if (!(n > 0 && n < gasto.cantidad)) return restartAnimation(parte, "is-mal");
        acabar(true);
        onPartirPago(gasto.id, n);
      });
      notaCampo.replaceWith(parte, resto);
      pintarResto();
      // El foco antes de esconder los botones: si se va con ellos, se daría por acabado.
      // Escondidos, que mientras partes no pintan nada y no dejaban sitio a la cifra.
      parte.focus();
      parte.select();
      for (const otro of notaFila.querySelectorAll("button, select")) otro.hidden = true;
    });
    notaFila.append(mixto);
  }
  // El tique del súper con la cena y un imán: una parte se va a otra categoría.
  if (!esDevolucion(gasto) && !gasto.mixto && gastos.length < GASTOS_MAX) {
    const tijera = document.createElement("button");
    tijera.type = "button";
    tijera.className = "gastos__devolver gastos__mixto";
    tijera.textContent = "✂️";
    tijera.title = tr("trozo.boton");
    tijera.setAttribute("aria-label", tr("trozo.boton"));
    tijera.addEventListener("click", () => {
      const parte = document.createElement("input");
      parte.type = "text";
      parte.inputMode = "decimal";
      parte.className = "gastos__nota-campo gastos__parte";
      parte.placeholder = tr("trozo.pista", { divisa: gasto.from });
      parte.setAttribute("aria-label", parte.placeholder);
      const resto = document.createElement("span");
      resto.className = "gastos__con-tarjeta";
      const destinos = document.createElement("span");
      destinos.className = "trozo__destinos";
      const cuanto = () => {
        const n = evaluar(parte.value);
        return Number.isFinite(n) && n > 0 && n < gasto.cantidad ? n : null;
      };
      destinos.append(...todasCategorias().filter((c) => c !== gasto.categoria).map((c, i) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "elegir__opcion";
        boton.style.setProperty("--i", i);
        const icono = document.createElement("span");
        icono.className = "gastos__icono";
        icono.dataset.categoria = c;
        icono.innerHTML = iconoCategoria(c);
        boton.append(icono, nombreCategoria(c));
        boton.setAttribute("aria-label", tr("trozo.a", { categoria: nombreCategoria(c) }));
        boton.addEventListener("click", () => {
          const n = cuanto();
          if (n === null) {
            restartAnimation(parte, "is-mal");
            return parte.focus();
          }
          acabar(true);
          onPartirPorCategoria(gasto.id, n, c);
        });
        return boton;
      }));
      const pintarResto = () => {
        const n = cuanto();
        resto.textContent = n === null ? "" : tr("trozo.resto", { resto: nf.format(gasto.cantidad - n), categoria: nombreCategoria(gasto.categoria) });
        parte.classList.toggle("is-mal", n === null && parte.value.trim() !== "");
        destinos.classList.toggle("is-listo", n !== null);
      };
      parte.addEventListener("input", pintarResto);
      parte.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        if (cuanto() === null) return restartAnimation(parte, "is-mal");
        destinos.querySelector("button").focus();
      });
      notaCampo.replaceWith(parte, resto);
      parte.focus();
      for (const otro of notaFila.querySelectorAll("button, select")) otro.hidden = true;
      notaFila.append(destinos);
      destinos.scrollIntoView({ block: "nearest" });
    });
    notaFila.append(tijera);
  }
  // Lo que pone la app del banco, para que la comisión deje de ser a ojo.
  if (puedeCobrado(gasto)) {
    const banco = document.createElement("button");
    banco.type = "button";
    banco.className = "gastos__devolver gastos__mixto gastos__banco";
    banco.textContent = "🏦";
    banco.title = tr("cobrado.boton", { divisa: gasto.to });
    banco.setAttribute("aria-label", banco.title);
    banco.addEventListener("click", () => {
      const cifra = document.createElement("input");
      cifra.type = "text";
      cifra.inputMode = "decimal";
      cifra.className = "gastos__nota-campo gastos__parte gastos__cobrado";
      cifra.placeholder = `🏦 ${gasto.to}`;
      cifra.setAttribute("aria-label", tr("cobrado.pista", { divisa: gasto.to }));
      cifra.title = cifra.getAttribute("aria-label");
      if (gasto.cobrado) cifra.value = nf.format(gasto.valor);
      const margen = document.createElement("span");
      margen.className = "gastos__con-tarjeta";
      const pintarMargen = () => {
        const n = evaluar(cifra.value);
        const m = Number.isFinite(n) ? margenCobrado(gasto, n) : null;
        margen.textContent = m === null ? "" : tr(m > 0.0005 ? "cobrado.mas" : m < -0.0005 ? "cobrado.menos" : "cobrado.igual", {
          pct: numeros({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(m) * 100),
        });
        margen.classList.toggle("is-caro", m !== null && m > 0.02);
        cifra.classList.toggle("is-mal", m === null && cifra.value.trim() !== "");
      };
      cifra.addEventListener("input", pintarMargen);
      cifra.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        const n = evaluar(cifra.value);
        if (!Number.isFinite(n) || margenCobrado(gasto, n) === null) return restartAnimation(cifra, "is-mal");
        acabar(true);
        onCobradoDeVerdad(gasto.id, n);
      });
      notaCampo.replaceWith(cifra, margen);
      pintarMargen();
      cifra.focus();
      cifra.select();
      for (const otro of notaFila.querySelectorAll("button, select")) otro.hidden = true;
    });
    notaFila.append(banco);
  }
  if (puedeSerDeEmpresa(gasto)) {
    const trabajo = document.createElement("button");
    trabajo.type = "button";
    trabajo.className = "gastos__devolver gastos__a-empresa";
    trabajo.textContent = "💼";
    trabajo.title = tr("empresa.pasar");
    trabajo.setAttribute("aria-label", tr("empresa.pasar"));
    trabajo.addEventListener("click", () => {
      acabar(true);
      onPasarAEmpresa(gasto.id);
    });
    notaFila.append(trabajo);
  }
  const clip = document.createElement("button");
  clip.type = "button";
  clip.className = "gastos__devolver gastos__clip";
  clip.textContent = conTique.has(gasto.id) ? "🧾" : "📎";
  clip.title = tr(conTique.has(gasto.id) ? "tique.ver" : "tique.poner");
  clip.setAttribute("aria-label", clip.title);
  clip.addEventListener("click", () => {
    acabar(true);
    if (conTique.has(gasto.id)) abrirTique(gasto);
    else elegirTique(gasto);
  });
  notaFila.append(clip);
  const otros = viajes.lista.filter((v) => v.id !== viajes.activo);
  if (otros.length) {
    const mover = document.createElement("select");
    mover.className = "gastos__mover";
    mover.title = tr("mover.titulo");
    mover.setAttribute("aria-label", tr("mover.titulo"));
    const pista = new Option("⇄", "", true, true);
    pista.disabled = true;
    mover.append(pista, ...otros.map((v) => {
      const lleno = v.gastos.length >= GASTOS_MAX;
      const opcion = new Option(lleno ? tr("mover.lleno", { viaje: nombreViaje(v) }) : nombreViaje(v), v.id);
      opcion.disabled = lleno;
      return opcion;
    }));
    mover.addEventListener("change", () => {
      const destino = mover.value;
      acabar(true);
      onMoverGasto(gasto.id, destino);
    });
    notaFila.append(mover);
    cristalizar(mover);
  }
  const { personas, gente } = viajeActivo(viajes);
  const pago = personas > 1 && !esDevolucion(gasto) && !esDelBote(gasto) ? filaPusieron(gasto, personas, gente, () => acabar(true)) : null;
  importe.addEventListener("input", () => pago?.alTotal(evaluar(importe.value)));
  // Siendo varios, quién entra. Al menos uno: un gasto de nadie no cuadra.
  const elegidos = new Set(entreDe(gasto, personas) ?? [...Array(personas).keys()]);
  const pesos = { ...partesDe(gasto, personas) };
  let modoPartes = Object.keys(pesos).length > 0;
  let entreFila = null;
  if (personas > 1) {
    entreFila = document.createElement("li");
    entreFila.className = "gastos__entre-fila";
    const nombre = document.createElement("span");
    nombre.className = "gastos__dias-nombre";
    nombre.textContent = tr("entre.titulo");
    const cadaUno = document.createElement("span");
    cadaUno.className = "gastos__entre-cada";
    const pintarCada = () => {
      const cuentan = [...elegidos].map((i) => pesos[i] ?? 1);
      const valor = (v) => `${nf.format(v)} ${gasto.to}`;
      cadaUno.textContent = new Set(cuentan).size > 1
        ? tr("entre.porParte", { valor: valor(gasto.valor / cuentan.reduce((a, b) => a + b, 0)) })
        : elegidos.size < personas ? tr("entre.cadaUno", { valor: valor(gasto.valor / elegidos.size) }) : "";
    };
    const pintarCara = (cara, i) => {
      const parte = elegidos.has(i) ? pesos[i] : undefined;
      if (parte) cara.dataset.parte = `×${textoParte(parte)}`;
      else delete cara.dataset.parte;
      cara.setAttribute("aria-pressed", String(elegidos.has(i)));
      const nombre = nombrePersona(gente, i);
      cara.setAttribute("aria-label", parte ? tr("entre.personaPartes", { nombre, n: textoParte(parte) }) : tr("entre.persona", { nombre }));
    };
    const caras = [...Array(personas).keys()].map((i) => {
      const cara = document.createElement("button");
      cara.type = "button";
      cara.className = "gastos__quien gastos__entre-cara";
      cara.dataset.n = i % 6;
      cara.textContent = inicialPersona(gente, i);
      cara.title = nombrePersona(gente, i);
      pintarCara(cara, i);
      cara.addEventListener("click", () => {
        if (modoPartes && elegidos.has(i)) {
          const siguiente = PARTES_VALIDAS[(PARTES_VALIDAS.indexOf(pesos[i] ?? 1) + 1) % PARTES_VALIDAS.length];
          if (siguiente === 1) delete pesos[i];
          else pesos[i] = siguiente;
        } else if (elegidos.has(i)) {
          if (elegidos.size === 1) return restartAnimation(cara, "is-mal");
          elegidos.delete(i);
          delete pesos[i];
        } else {
          elegidos.add(i);
        }
        pintarCara(cara, i);
        restartAnimation(cara, "is-tic");
        pintarCada();
      });
      return cara;
    });
    const modo = document.createElement("button");
    modo.type = "button";
    modo.className = "gastos__entre-modo";
    modo.textContent = "⚖";
    modo.title = tr("entre.partes");
    modo.setAttribute("aria-label", tr("entre.partes"));
    modo.setAttribute("aria-pressed", String(modoPartes));
    modo.addEventListener("click", () => {
      modoPartes = !modoPartes;
      modo.setAttribute("aria-pressed", String(modoPartes));
      restartAnimation(modo, "is-tic");
    });
    pintarCada();
    entreFila.append(nombre, ...caras, modo, cadaUno);
  }
  // Pegar una imagen mientras lo editas es la forma de ponerle el tique sin salir del popup.
  for (const caja of [campo, notaCampo]) {
    caja.addEventListener("paste", (event) => {
      const imagen = [...(event.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
      if (!imagen) return;
      event.preventDefault();
      acabar(true);
      guardarTique(gasto, imagen);
    });
  }
  for (const caja of [campo, notaCampo, importe]) {
    caja.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        acabar(true);
      }
    });
  }
  // Pasar del concepto a los días o a la nota no es acabar; irse a otro sitio, sí.
  // La lista de mover flota en el body, pero es de esta fila.
  const fuera = (event) => {
    if (![fila, tira, notaFila, pago?.fila, entreFila, desplegable?.panel].some((parte) => parte?.contains(event.relatedTarget))) acabar(true);
  };
  for (const parte of [campo, importe, tira, notaFila, pago?.fila, entreFila].filter(Boolean)) {
    parte.addEventListener("focusout", fuera);
    parte.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      acabar(false);
    });
  }
  que.replaceWith(campo);
  const codigo = document.createElement("span");
  codigo.className = "gastos__editar-divisa";
  codigo.textContent = gasto.from;
  deAntes?.replaceWith(importe, codigo);
  fila.classList.add("is-editando");
  fila.after(tira, notaFila, ...[pago?.fila, entreFila].filter(Boolean));
  campo.focus();
  campo.select();
}

function onCobradoDeVerdad(id, cobrado) {
  const antes = gastos.find((g) => g.id === id);
  const nuevos = cobradoDeVerdad(gastos, id, cobrado);
  if (!antes || nuevos === gastos) return;
  gastos = nuevos;
  guardarViajes();
  pintarGastos();
  const despues = gastos.find((g) => g.id === id);
  ofrecerDeshacer({ editado: { antes, despues } });
  const valor = el.gastosLista.querySelector(`[data-id="${id}"] .gastos__valor`);
  if (valor) restartAnimation(valor, "is-sellado");
  valor?.closest(".gastos__fila").querySelector(".gastos__que")?.focus();
}

// El pulgar sube desde el botón y se desvanece, como un "me gusta".
function pulgarQueSube(emoji, desde) {
  if (sinMovimiento.matches || !desde.width) return;
  const vuela = document.createElement("span");
  vuela.className = "pulgar-sube";
  vuela.setAttribute("aria-hidden", "true");
  vuela.textContent = emoji;
  vuela.style.left = `${desde.left + desde.width / 2}px`;
  vuela.style.top = `${desde.top}px`;
  document.body.append(vuela);
  vuela.addEventListener("animationend", () => vuela.remove(), { once: true });
}

// La carita del día, delante de su nombre. Sin poner, solo se asoma al pasar.
let animoNuevo = null;

function crearAnimoDia(dia) {
  const animo = leerAnimosDia(viajeActivo(viajes).animosDia)[dia];
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "gastos__dia-animo";
  boton.classList.toggle("is-vacia", !animo);
  if (animo) boton.dataset.animo = animo;
  boton.textContent = animo ? EMOJI_ANIMO[animo] : "☺";
  boton.title = animo ? tr(`animo.${animo}`) : tr("animo.poner");
  boton.setAttribute("aria-label", `${boton.title}. ${tr("animo.pulsa")}`);
  if (dia === animoNuevo) boton.classList.add("is-nuevo");
  boton.addEventListener("click", () => onAnimoDia(dia));
  return boton;
}

function onAnimoDia(dia) {
  viajes = cambiarViaje(viajes, viajes.activo, { animosDia: siguienteAnimo(viajeActivo(viajes).animosDia, dia) });
  guardarViajes();
  animoNuevo = dia;
  pintarGastos();
  animoNuevo = null;
  el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"] .gastos__dia-animo`)?.focus({ preventScroll: true });
}

// La nota recién escrita sale como tinta fresca, igual que un gasto nuevo.
let notaDiaNueva = null;

function editarNotaDia(dia, nodo) {
  const campo = document.createElement("input");
  campo.type = "text";
  campo.className = "gastos__dia-campo";
  campo.maxLength = NOTA_DIA_MAX;
  campo.value = leerNotasDia(viajeActivo(viajes).notasDia)[dia] ?? "";
  campo.placeholder = tr("notaDia.pista");
  campo.setAttribute("aria-label", tr("notaDia.titulo"));
  let hecho = false;
  const acabar = (guardar) => {
    if (hecho) return;
    hecho = true;
    const antes = viajeActivo(viajes).notasDia;
    const notas = guardar ? ponerNotaDia(antes, dia, campo.value) : leerNotasDia(antes);
    if (guardar && notas[dia] !== leerNotasDia(antes)[dia]) {
      viajes = cambiarViaje(viajes, viajes.activo, { notasDia: notas });
      guardarViajes();
      notaDiaNueva = notas[dia] ? dia : null;
    }
    pintarGastos();
    notaDiaNueva = null;
    el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"] .gastos__dia-nota`)?.focus({ preventScroll: true });
  };
  campo.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      acabar(true);
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      acabar(false);
    }
  });
  campo.addEventListener("blur", () => acabar(true));
  nodo.replaceWith(campo);
  campo.focus();
  campo.select();
}

// Sale la parte en efectivo de debajo de la de tarjeta, como si se partiera.
function onPartirPorCategoria(id, aparte, categoria) {
  const gasto = gastos.find((g) => g.id === id);
  const nuevo = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const partes = gasto ? partirPorCategoria(gasto, aparte, { id: nuevo, categoria }) : null;
  if (!partes) return;
  gastos = apuntarPartido(gastos, partes);
  gastoNuevo = nuevo;
  // Con el filtro puesto en la de antes, el trozo se iría sin que lo vieras.
  filtroCategoria = null;
  sonar("moneda");
  guardarViajes();
  pintarGastos();
  const arriba = el.gastosLista.querySelector(`[data-id="${id}"]`);
  if (arriba) restartAnimation(arriba, "is-partido");
  ofrecerDeshacer({ varios: { trozo: { antes: gasto, id: nuevo }, texto: tr("trozo.hecho", {
    concepto: gasto.concepto || tr("gastos.sinConcepto"), cantidad: `${nf.format(partes[1].cantidad)} ${gasto.from}`, categoria: nombreCategoria(categoria),
  }) } });
}

function onPartirPago(id, efectivo) {
  const gasto = gastos.find((g) => g.id === id);
  const partes = gasto ? partirPago(gasto, efectivo, { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, comision }) : null;
  if (!partes) return;
  // Si venía de tarjeta, los billetes van a lo que te costaron en el cajero.
  if (gasto.pago !== "efectivo") partes[1] = alCambioDelCajero(partes[1], cajero);
  gastos = apuntarPartido(gastos, partes);
  gastoNuevo = partes[1].id;
  sonar("moneda");
  guardarViajes();
  pintarGastos();
  const arriba = el.gastosLista.querySelector(`[data-id="${id}"]`);
  if (arriba) restartAnimation(arriba, "is-partido");
}

// Se va como uno que quitas, y el deshacer de siempre lo trae de vuelta a su sitio.
function onMoverGasto(id, destino) {
  viajes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
  const indice = gastos.findIndex((g) => g.id === id);
  const nuevos = moverGasto(viajes, id, viajes.activo, destino);
  if (indice === -1 || nuevos === viajes) return;
  const gasto = gastos[indice];
  const fila = el.gastosLista.querySelector(`[data-id="${id}"]`);
  const mover = () => {
    viajes = nuevos;
    ({ gastos } = viajeActivo(viajes));
    guardarViajes();
    pintarGastos();
    ofrecerDeshacer({ movido: { gasto, indice, a: destino } });
    (el.gastosLista.querySelector(".gastos__quitar") ?? el.gastosConcepto).focus();
  };
  if (sinMovimiento.matches || !fila) return mover();
  fila.classList.remove("is-nueva");
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", mover, { once: true });
}

function filasQueSeVan(quedan) {
  const ids = new Set(quedan.map((g) => g.id));
  return [...el.gastosLista.querySelectorAll(".gastos__fila[data-id]")].filter((f) => !ids.has(f.dataset.id));
}

function onDevolverGasto(original) {
  const gasto = devolucionDe(original, {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    cuando: Date.now(),
  });
  if (!gasto) return;
  gastos = apuntarGasto(gastos, gasto);
  sonar("moneda");
  gastoNuevo = gasto.id;
  guardarViajes();
  pintarGastos();
  el.gastosLista.scrollTop = 0;
  el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__que`)?.focus();
}

function tiraDeDias(gasto, elegir, alternarFijo) {
  const tira = document.createElement("li");
  tira.className = "gastos__dias";
  const actual = isoLocal(new Date(gasto.cuando));
  const hoyIso = hoy();
  const [a, m, d] = hoyIso.split("-").map(Number);
  const ayer = isoLocal(new Date(a, m - 1, d - 1));

  const nombre = document.createElement("span");
  nombre.className = "gastos__dias-nombre";
  nombre.textContent = tr("gastos.dia");
  const rapidos = [[hoyIso, tr("dia.hoy")], [ayer, tr("dia.ayer")]].map(([dia, texto], i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "gastos__dia-rapido";
    boton.textContent = texto;
    boton.style.setProperty("--i", i);
    boton.classList.toggle("is-elegido", dia === actual);
    boton.setAttribute("aria-pressed", String(dia === actual));
    boton.addEventListener("click", () => elegir(dia));
    return boton;
  });
  const fecha = document.createElement("input");
  fecha.type = "date";
  fecha.className = "gastos__dia-fecha";
  fecha.value = actual;
  fecha.max = hoyIso;
  fecha.style.setProperty("--i", 2);
  fecha.classList.toggle("is-elegido", actual !== hoyIso && actual !== ayer);
  fecha.setAttribute("aria-label", tr("gastos.otroDia"));
  fecha.addEventListener("change", () => {
    if (fecha.value) elegir(fecha.value);
  });
  const fijo = document.createElement("button");
  fijo.type = "button";
  fijo.className = "gastos__dia-rapido gastos__fijo";
  // Solo el alfiler: con la palabra, el calendario de al lado se quedaba sin sitio.
  fijo.textContent = "📌";
  fijo.title = tr("fijos.titulo");
  fijo.setAttribute("aria-label", tr("fijos.boton"));
  fijo.style.setProperty("--i", 3);
  fijo.classList.toggle("is-elegido", esFijo(gasto));
  fijo.setAttribute("aria-pressed", String(esFijo(gasto)));
  fijo.addEventListener("click", alternarFijo);
  tira.append(nombre, ...rapidos, fecha, fijo);
  return tira;
}

// Elegir varios: la lista pasa a ser de casillas. Cada fila se marca al tocarla
// (con Shift, todo el tramo) y abajo sale una barra con lo que se les puede hacer.
function entrarEligiendo() {
  if (gastosElegidos !== null) return salirEligiendo();
  gastosElegidos = [];
  ultimoElegido = null;
  el.gastos.classList.add("is-eligiendo");
  el.elegirAbrir.setAttribute("aria-pressed", "true");
  el.elegir.hidden = false;
  restartAnimation(el.elegir, "is-entra");
  marcarElegidos();
}

function salirEligiendo() {
  if (gastosElegidos === null) return;
  gastosElegidos = null;
  ultimoElegido = null;
  el.gastos.classList.remove("is-eligiendo");
  el.elegirAbrir.setAttribute("aria-pressed", "false");
  el.elegir.hidden = true;
  cerrarMenuElegir();
  for (const fila of el.gastosLista.querySelectorAll(".gastos__fila.is-elegida")) fila.classList.remove("is-elegida");
  for (const fila of el.gastosLista.querySelectorAll(".gastos__fila[aria-selected]")) fila.removeAttribute("aria-selected");
}

const idsEnLista = () => [...el.gastosLista.querySelectorAll(".gastos__fila[data-id]")].map((f) => f.dataset.id);

function marcarElegidos() {
  if (gastosElegidos === null) return;
  // Los que ya no están (quitados, de otro viaje) dejan de contar.
  gastosElegidos = gastosElegidos.filter((id) => gastos.some((g) => g.id === id));
  for (const fila of el.gastosLista.querySelectorAll(".gastos__fila[data-id]")) {
    const si = gastosElegidos.includes(fila.dataset.id);
    fila.classList.toggle("is-elegida", si);
    fila.setAttribute("aria-selected", String(si));
  }
  const { n, total, to } = resumenVarios(gastos, gastosElegidos);
  const nombre = n === 1 ? tr("gastos.uno") : tr("gastos.n", { n });
  el.elegirCuenta.textContent = n === 0 ? tr("elegir.pista")
    : total === null ? nombre : tr("elegir.cuenta", { n, total: `${nf.format(total)} ${to}` });
  el.elegirCuenta.title = n === 0 ? "" : nombre;
  el.elegirCuenta.classList.toggle("is-pista", n === 0);
  const visibles = idsEnLista();
  const todos = visibles.length > 0 && visibles.every((id) => gastosElegidos.includes(id));
  el.elegirTodos.textContent = tr(todos ? "elegir.ninguno" : "elegir.todos");
  for (const boton of [el.elegirCategoria, el.elegirMover, el.elegirQuitar]) boton.disabled = n === 0;
  el.elegirMover.hidden = viajes.lista.length < 2;
  if (n === 0) cerrarMenuElegir();
}

function onElegirFila(event) {
  if (gastosElegidos === null) return;
  const fila = event.target.closest(".gastos__fila[data-id]");
  if (!fila) return;
  // Eligiendo, tocar la fila es marcarla: ni se edita el concepto ni se copia.
  event.preventDefault();
  event.stopPropagation();
  const id = fila.dataset.id;
  gastosElegidos = event.shiftKey && ultimoElegido
    ? rangoVarios(gastosElegidos, idsEnLista(), ultimoElegido, id)
    : alternarVarios(gastosElegidos, id);
  ultimoElegido = id;
  marcarElegidos();
  if (gastosElegidos.includes(id)) restartAnimation(fila, "is-marcada");
}

function onElegirTodos() {
  const visibles = idsEnLista();
  const todos = visibles.every((id) => gastosElegidos.includes(id));
  gastosElegidos = todos ? gastosElegidos.filter((id) => !visibles.includes(id)) : rangoVarios(gastosElegidos, visibles, visibles[0], visibles.at(-1));
  marcarElegidos();
}

function cerrarMenuElegir() {
  el.elegirMenu.hidden = true;
  delete el.elegirMenu.dataset.que;
  el.elegirCategoria.setAttribute("aria-expanded", "false");
  el.elegirMover.setAttribute("aria-expanded", "false");
}

// El mismo hueco para las categorías y los viajes: se abre encima de la barra.
function abrirMenuElegir(que) {
  if (el.elegirMenu.dataset.que === que) return cerrarMenuElegir();
  const opciones = que === "categoria"
    ? todasCategorias().map((c) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "elegir__opcion";
      const icono = document.createElement("span");
      icono.className = "gastos__icono";
      icono.dataset.categoria = c;
      icono.innerHTML = iconoCategoria(c);
      const nombre = document.createElement("span");
      nombre.textContent = nombreCategoria(c);
      boton.append(icono, nombre);
      boton.setAttribute("aria-label", tr("elegir.aCategoria", { categoria: nombreCategoria(c) }));
      boton.addEventListener("click", () => recategorizarElegidos(c));
      return boton;
    })
    : viajes.lista.filter((v) => v.id !== viajes.activo).map((v) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "elegir__opcion elegir__opcion--viaje";
      if (v.color) boton.style.setProperty("--tono", `var(--viaje-${v.color})`);
      boton.textContent = nombreViaje(v);
      boton.setAttribute("aria-label", tr("elegir.aViaje", { viaje: nombreViaje(v) }));
      boton.addEventListener("click", () => moverElegidos(v.id));
      return boton;
    });
  opciones.forEach((o, i) => o.style.setProperty("--i", i));
  el.elegirMenu.replaceChildren(...opciones);
  el.elegirMenu.dataset.que = que;
  el.elegirMenu.hidden = false;
  el.elegirCategoria.setAttribute("aria-expanded", String(que === "categoria"));
  el.elegirMover.setAttribute("aria-expanded", String(que === "mover"));
  restartAnimation(el.elegirMenu, "is-entra");
  opciones[0]?.focus();
}

function recategorizarElegidos(categoria) {
  const { lista, antes } = recategorizarVarios(gastos, gastosElegidos, categoria);
  cerrarMenuElegir();
  if (!antes.length) return;
  gastos = lista;
  guardarViajes();
  pintarGastos();
  for (const { id } of antes) {
    const fila = el.gastosLista.querySelector(`[data-id="${id}"]`);
    if (fila) restartAnimation(fila, "is-recategorizada");
  }
  const n = antes.length === 1 ? tr("gastos.uno") : tr("gastos.n", { n: antes.length });
  ofrecerDeshacer({ varios: { categorias: antes, texto: tr("elegir.recategorizados", { n, categoria: nombreCategoria(categoria) }) } });
}

// Se van como uno que quitas, todos a la vez pero un poco escalonados.
function despedirFilas(ids, hecho) {
  const filas = ids.map((id) => el.gastosLista.querySelector(`[data-id="${id}"]`)).filter(Boolean);
  if (sinMovimiento.matches || !filas.length) return hecho();
  filas.forEach((fila, i) => {
    fila.style.setProperty("--i", Math.min(i, 8));
    fila.classList.remove("is-nueva");
    fila.classList.add("is-saliendo");
  });
  filas.at(-1).addEventListener("animationend", hecho, { once: true });
}

function quitarElegidos() {
  const ids = [...gastosElegidos];
  if (!ids.length) return;
  cerrarMenuElegir();
  despedirFilas(ids, () => {
    const { lista, quitados } = quitarVarios(gastos, ids);
    gastos = lista;
    aLaPapelera(quitados.map((q) => q.gasto));
    guardarViajes();
    pintarGastos();
    const n = quitados.length === 1 ? tr("gastos.uno") : tr("gastos.n", { n: quitados.length });
    ofrecerDeshacer({ varios: { quitados, texto: tr("elegir.quitados", { n }) } });
  });
}

function moverElegidos(destino) {
  const ids = [...gastosElegidos];
  cerrarMenuElegir();
  viajes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
  const { viajes: nuevos, movidos } = moverVarios(viajes, ids, viajes.activo, destino);
  if (!movidos.length) {
    restartAnimation(el.elegirMover, "is-mal");
    return;
  }
  const otro = viajes.lista.find((v) => v.id === destino);
  despedirFilas(movidos.map((m) => m.gasto.id), () => {
    viajes = nuevos;
    ({ gastos } = viajeActivo(viajes));
    guardarViajes();
    pintarGastos();
    const n = movidos.length === 1 ? tr("gastos.uno") : tr("gastos.n", { n: movidos.length });
    const resto = ids.length - movidos.length;
    const texto = resto
      ? tr("elegir.noCaben", { n, viaje: nombreViaje(otro), resto })
      : tr("elegir.movidos", { n, viaje: nombreViaje(otro) });
    ofrecerDeshacer({ varios: { movidos, a: destino, texto } });
  });
}

// Tal día como hoy, encima del pie. Sale una vez al abrir; con la ✕, hasta mañana.
// La nieve de diciembre, en un canvas por encima de todo y sin coger clics. Los
// copos que dan con el borde de arriba de una tarjeta se quedan ahí posados un
// rato, y luego se funden todos a la vez.
// En primavera, por el mismo sitio, pétalos de cerezo: menos y más despacio.
const NIEVE_COPOS = 70;
const NIEVE_PETALOS = 34;
const NIEVE_CAE_MS = 4200;
const NIEVE_FUNDE_MS = 1400;
const PETALO_COLORES = ["#F6BCCD", "#F2A7BE", "#FAD3DF", "#EC97B1"];
const NIEVE_HOJAS = 26;
const HOJA_COLORES = ["#D9572B", "#E8892F", "#E8B75C", "#A8642A"];

// Una hoja de arce, de cinco puntas, con su rabillo. Se encoge al voltearse
// como el pétalo, que así parece que da vueltas al caer.
function pintarHoja(ctx, x, y, p, t) {
  const r = p.r * 1.6;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(p.giro);
  ctx.scale(p.posado ? 1 : 0.3 + 0.7 * Math.abs(Math.cos((t / 1000) * p.volteo + p.fase)), 1);
  ctx.fillStyle = HOJA_COLORES[p.tono];
  ctx.beginPath();
  // Las cinco puntas, de una en una, con un entrante entre cada dos.
  for (let i = 0; i < 5; i += 1) {
    const punta = -Math.PI / 2 + (i - 2) * 0.72;
    const hueco = punta + 0.36;
    const largo = i === 2 ? r : i === 1 || i === 3 ? r * 0.9 : r * 0.62;
    ctx.lineTo(Math.cos(punta) * largo, Math.sin(punta) * largo);
    if (i < 4) ctx.lineTo(Math.cos(hueco) * r * 0.38, Math.sin(hueco) * r * 0.38);
  }
  ctx.lineTo(0, r * 0.25);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = HOJA_COLORES[p.tono];
  ctx.lineWidth = Math.max(0.8, r * 0.12);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.2);
  ctx.lineTo(0, r * 0.75);
  ctx.stroke();
  ctx.restore();
}

// Un pétalo de cerezo: una gota con la muesca en la punta. Se encoge a lo
// ancho al voltearse, que es lo que hace que parezca que planea.
function pintarPetalo(ctx, x, y, p, t) {
  const largo = p.r * 2.6;
  const ancho = p.r * 1.9;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(p.giro);
  ctx.scale(p.posado ? 1 : 0.25 + 0.75 * Math.abs(Math.cos((t / 1000) * p.volteo + p.fase)), 1);
  ctx.fillStyle = PETALO_COLORES[p.tono];
  ctx.beginPath();
  ctx.moveTo(0, largo / 2);
  ctx.bezierCurveTo(ancho, largo / 4, ancho * 0.85, -largo / 2, ancho * 0.28, -largo / 2);
  ctx.lineTo(0, -largo * 0.34);
  ctx.lineTo(-ancho * 0.28, -largo / 2);
  ctx.bezierCurveTo(-ancho * 0.85, -largo / 2, -ancho, largo / 4, 0, largo / 2);
  ctx.fill();
  ctx.restore();
}

async function nevar() {
  if (sinMovimiento.matches || document.hidden) return;
  let petalos = false;
  let hojas = false;
  try {
    const vista = (await chrome.storage.local.get(NIEVE_KEY))[NIEVE_KEY];
    const fuegos = tocaFuegos(hoy(), vista);
    petalos = tocaPetalos(hoy(), vista);
    hojas = tocaHojas(hoy(), vista);
    const luciernagas = tocaLuciernagas(hoy(), vista);
    const vilanos = tocaVilanos(hoy(), vista);
    const mariposas = tocaMariposas(hoy(), vista);
    const farolillos = tocaFarolillos(hoy(), vista);
    const corazones = tocaCorazones(hoy(), vista);
    const treboles = tocaTreboles(hoy(), vista);
    const pascua = tocaPascua(hoy(), vista);
    const eid = tocaEid(hoy(), vista);
    const holi = tocaHoli(hoy(), vista);
    const songkran = tocaSongkran(hoy(), vista);
    const santJordi = tocaSantJordi(hoy(), vista);
    const nowruz = tocaNowruz(hoy(), vista);
    const sanJuan = tocaSanJuan(hoy(), vista);
    const tanabata = tocaTanabata(hoy(), vista);
    const orgullo = tocaOrgullo(hoy(), vista);
    const chuseok = tocaChuseok(hoy(), vista);
    const halloween = tocaHalloween(hoy(), vista);
    const carnaval = tocaCarnaval(hoy(), vista);
    const muertos = tocaMuertos(hoy(), vista);
    const diwali = tocaDiwali(hoy(), vista);
    const escarcha = tocaEscarcha(hoy(), vista);
    const lluvia = tocaLluvia(hoy(), vista);
    // La guirnalda va con la nieve, no en su lugar.
    if (tocaGuirnalda(hoy(), vista)) colgarGuirnalda();
    if (tocaReyes(hoy(), vista)) cruzarReyes();
    const januca = tocaJanuca(hoy(), vista);
    if (januca) encenderMenora(nocheJanuca(hoy()));
    if (!fuegos && !halloween && !carnaval && !muertos && !diwali && !petalos && !hojas && !luciernagas && !vilanos && !mariposas && !farolillos && !corazones && !treboles && !pascua && !eid && !holi && !januca && !songkran && !santJordi && !nowruz && !sanJuan && !tanabata && !orgullo && !chuseok && !escarcha && !lluvia && !tocaNieve(hoy(), vista)) return;
    await chrome.storage.local.set({ [NIEVE_KEY]: hoy() });
    if (fuegos) return lanzarFuegos();
    if (halloween) return soltarMurcielagos();
    if (muertos) return colgarPapelPicado();
    if (diwali) return encenderDiyas();
    // Esas noches hay luciérnagas: la cinta, en su lugar.
    if (orgullo) return ondearCinta();
    if (sanJuan) return encenderHoguera();
    if (tanabata) return colgarDeseos();
    if (luciernagas) return soltarLuciernagas();
    // Cae con los vilanos o las hojas de otoño: la luna, en su lugar.
    if (chuseok) return salirLunaLlena();
    if (vilanos) return soltarVilanos();
    if (mariposas) return soltarMariposas();
    // Caen en plena escarcha: esos días, los farolillos en su lugar.
    if (farolillos) return colgarFarolillos();
    if (corazones) return soltarCorazones();
    if (treboles) return soltarTreboles();
    // Holi cae a veces en Semana Santa: gana el que dura un día, como el Carnaval.
    if (holi) return tirarColores();
    // En 2028 cae en Semana Santa: gana el agua, que son tres días.
    if (songkran) return mojarSongkran();
    if (santJordi) return florecerSantJordi();
    if (nowruz) return ponerHaftSin();
    if (pascua) return esconderHuevos();
    if (eid) return celebrarEid();
    if (carnaval) return celebrarCarnaval();
    if (escarcha) return helarEsquinas();
    if (lluvia) return llover();
  } catch (error) {
    console.warn("No se pudo mirar la nieve", error);
    return;
  }
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const superficies = [...document.querySelectorAll(".field__caja, .buscador__boton, .result")]
    .map((n) => n.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.top > 0 && r.top < alto);
  const copos = hojas ? crearHojas(NIEVE_HOJAS, ancho) : petalos ? crearPetalos(NIEVE_PETALOS, ancho) : crearCopos(NIEVE_COPOS, ancho);
  // Pétalos y hojas van igual: dan vueltas y se tumban al posarse.
  const gira = petalos || hojas;
  const pintarGira = hojas ? pintarHoja : pintarPetalo;
  for (const c of copos) c.posa = dondeSePosa(c.x, c.y, superficies);
  const oscuro = matchMedia("(prefers-color-scheme: dark)").matches;
  // En claro el blanco no se ve sobre el fondo crema: un poco de azul y sombra.
  // Los pétalos, con una sombra rosa oscura, que en claro se pierden igual.
  ctx.fillStyle = oscuro ? "rgba(255, 255, 255, 0.85)" : "#ffffff";
  ctx.shadowColor = hojas ? (oscuro ? "rgba(232, 137, 47, 0.35)" : "rgba(110, 50, 15, 0.3)")
    : petalos ? (oscuro ? "rgba(236, 151, 177, 0.35)" : "rgba(150, 50, 90, 0.3)")
    : oscuro ? "rgba(255, 255, 255, 0.5)" : "rgba(70, 95, 140, 0.55)";
  ctx.shadowBlur = oscuro ? 4 : 3;
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = t < NIEVE_CAE_MS ? 1 : Math.max(0, 1 - (t - NIEVE_CAE_MS) / NIEVE_FUNDE_MS);
    for (const c of copos) {
      if (!c.posado) {
        // Pasada la mitad ya no salen más: los de arriba del todo se quedan sin caer.
        if (t > NIEVE_CAE_MS * 0.6 && c.y < 0) continue;
        c.y += c.v * dt;
        if (gira) c.giro += c.vgiro * dt;
        const x = c.x + Math.sin(t / 900 + c.fase) * c.deriva;
        if (c.posa !== null && c.y + c.r >= c.posa) {
          c.posado = true;
          c.y = c.posa - c.r * 0.6;
          c.x = x;
          // Un pétalo se queda tumbado, de lado, no de punta.
          if (gira) c.giro = Math.PI / 2 + (c.fase % 0.6) - 0.3;
        } else if (c.y - c.r > alto) {
          continue;
        } else if (gira) {
          pintarGira(ctx, x, c.y, c, t);
          continue;
        } else {
          ctx.beginPath();
          ctx.arc(x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
      }
      if (gira) {
        pintarGira(ctx, c.x, c.y, c, t);
        continue;
      }
      // Posado, se aplasta un poco: es nieve, no una bola.
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.r * 1.3, c.r * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (t < NIEVE_CAE_MS + NIEVE_FUNDE_MS && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

// La escarcha del invierno: crece en dos esquinas de cada caja y, pasando el
// ratón, se limpia como el cristal del coche por la mañana. Luego se derrite.
const ESCARCHA_MS = 7500;
const ESCARCHA_FUNDE_MS = 1800;
const ESCARCHA_TRAPO = 20;

function helarEsquinas() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // En claro, el blanco se pierde en el crema: un azul de hielo con algo de sombra.
  ctx.strokeStyle = oscuro ? "rgba(226, 240, 255, 0.7)" : "rgba(96, 134, 186, 0.6)";
  ctx.shadowColor = oscuro ? "rgba(170, 210, 255, 0.6)" : "rgba(255, 255, 255, 0.9)";
  ctx.shadowBlur = 3;
  ctx.lineCap = "round";
  const cajas = [...document.querySelectorAll(".field__caja, .result")]
    .map((n) => n.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.top >= 0 && r.bottom <= alto);
  // Una caja arriba a la izquierda y abajo a la derecha; la siguiente, al revés.
  const ramas = cajas.flatMap((r, i) => {
    const largo = Math.min(46, Math.min(r.width, r.height) * 0.42);
    const esquinas = i % 2
      ? [{ x: r.right, y: r.top, dx: -1, dy: 1 }, { x: r.left, y: r.bottom, dx: 1, dy: -1 }]
      : [{ x: r.left, y: r.top, dx: 1, dy: 1 }, { x: r.right, y: r.bottom, dx: -1, dy: -1 }];
    return esquinas.flatMap((e) => ramasEscarcha(e, largo));
  });
  const limpio = [];
  const trapo = (event) => {
    limpio.push({ x: event.clientX, y: event.clientY });
    if (limpio.length > 300) limpio.shift();
  };
  document.addEventListener("pointermove", trapo);
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = t < ESCARCHA_MS ? 1 : Math.max(0, 1 - (t - ESCARCHA_MS) / ESCARCHA_FUNDE_MS);
    // Por niveles: el tronco más grueso y las agujas cada vez más finas.
    for (let nivel = 0; nivel <= ESCARCHA_HONDO; nivel += 1) {
      ctx.lineWidth = 1.5 - nivel * 0.25;
      ctx.beginPath();
      for (const r of ramas) {
        if (r.nivel !== nivel || t < r.nace) continue;
        const p = Math.min(1, (t - r.nace) / r.dura);
        ctx.moveTo(r.x1, r.y1);
        ctx.lineTo(r.x1 + (r.x2 - r.x1) * p, r.y1 + (r.y2 - r.y1) * p);
      }
      ctx.stroke();
    }
    // Lo que ha pasado el ratón se queda limpio, con el borde suave.
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    for (const { x, y } of limpio) {
      const borde = ctx.createRadialGradient(x, y, ESCARCHA_TRAPO * 0.4, x, y, ESCARCHA_TRAPO);
      borde.addColorStop(0, "rgba(0, 0, 0, 1)");
      borde.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = borde;
      ctx.fillRect(x - ESCARCHA_TRAPO, y - ESCARCHA_TRAPO, ESCARCHA_TRAPO * 2, ESCARCHA_TRAPO * 2);
    }
    if (t < ESCARCHA_MS + ESCARCHA_FUNDE_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", trapo);
      lienzo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// La lluvia de noviembre: gotas en el cristal. Las gordas resbalan a tirones,
// se comen las pequeñas que encuentran y dejan un reguero de gotitas.
const LLUVIA_GOTAS = 70;
const LLUVIA_MS = 7000;
const LLUVIA_SECA_MS = 1500;
// El arcoíris sale un poco antes de que acabe de secarse, que es cuando escampa.
const ARCOIRIS_DESDE_MS = LLUVIA_MS - 800;
const LLUVIA_TODO_MS = Math.max(LLUVIA_MS + LLUVIA_SECA_MS, ARCOIRIS_DESDE_MS + ARCOIRIS_MS);

function llover() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // Una gota es una lente: borde oscuro abajo y un brillo arriba. En claro, más
  // azul en el borde, que si no sobre el crema no se ve.
  const borde = oscuro ? "rgba(190, 215, 240, 0.55)" : "rgba(45, 75, 120, 0.7)";
  const dentro = oscuro ? "rgba(190, 215, 240, 0.08)" : "rgba(110, 150, 200, 0.26)";
  const gotas = crearGotas(LLUVIA_GOTAS, ancho, alto);
  const reguero = [];
  const arco = arcoiris(ancho, alto);
  // Sobre el oscuro brilla más; sobre el crema, un poco más de color para que se vea.
  const fuerzaArco = oscuro ? 0.32 : 0.42;
  const pintarArcoiris = (t) => {
    const { luz, barrido } = momentoArcoiris(t - ARCOIRIS_DESDE_MS);
    if (luz <= 0) return;
    ctx.save();
    ctx.globalAlpha = luz * fuerzaArco;
    ctx.lineWidth = arco.grosor + 0.6;
    ctx.lineCap = "butt";
    for (const banda of arco.bandas) {
      ctx.strokeStyle = banda.color;
      ctx.beginPath();
      ctx.arc(arco.x, arco.y, banda.r, Math.PI, Math.PI + Math.PI * barrido);
      ctx.stroke();
    }
    ctx.restore();
  };
  const pintarGota = (x, y, r, estirada = 1) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, estirada);
    const lente = ctx.createRadialGradient(0, r * 0.35, r * 0.2, 0, 0, r);
    lente.addColorStop(0, dentro);
    lente.addColorStop(0.75, dentro);
    lente.addColorStop(1, borde);
    ctx.fillStyle = lente;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.beginPath();
    ctx.arc(-r * 0.3, -r * 0.35, Math.max(0.5, r * 0.22), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    pintarArcoiris(t);
    ctx.globalAlpha = t < LLUVIA_MS ? 1 : Math.max(0, 1 - (t - LLUVIA_MS) / LLUVIA_SECA_MS);
    for (const g of gotas) {
      if (g.comida || t < g.nace) continue;
      const vida = t - g.nace;
      // Aparece hinchándose, como cuando cae en el cristal.
      const crece = Math.min(1, vida / 220);
      if (vida > g.espera && g.y - g.r < alto) {
        // A tirones: se frena y se suelta, como una gota de verdad.
        const tiron = 0.25 + 0.75 * Math.abs(Math.sin(vida / 260 + g.fase));
        const baja = g.v * tiron * dt;
        g.y += baja;
        g.x += g.zigzag * baja;
        g.bajado = (g.bajado ?? 0) + baja;
        if (g.bajado > 7) {
          g.bajado = 0;
          reguero.push({ x: g.x, y: g.y - g.r, r: Math.max(0.6, g.r * 0.28), cuando: t });
          // Al ir dejando agua por el camino, adelgaza un poco.
          g.r = Math.max(2, g.r * 0.985);
        }
        for (const otra of gotas) {
          if (otra === g || otra.comida || t < otra.nace || Number.isFinite(otra.espera) && t - otra.nace > otra.espera) continue;
          if (Math.hypot(otra.x - g.x, otra.y - g.y) < g.r + otra.r) {
            otra.comida = true;
            g.r = Math.min(6, Math.hypot(g.r, otra.r));
          }
        }
        pintarGota(g.x, g.y, g.r, 1.18);
      } else {
        pintarGota(g.x, g.y, g.r * crece);
      }
    }
    for (const r of reguero) {
      const seca = Math.max(0, 1 - (t - r.cuando) / 2600);
      if (seca <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= seca;
      pintarGota(r.x, r.y, r.r);
      ctx.restore();
    }
    if (t < LLUVIA_TODO_MS && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

// Las luciérnagas del verano: suben despacio haciendo eses y se van encendiendo.
const LUCIERNAGAS = 24;
const LUCIERNAGAS_MS = 6500;

function soltarLuciernagas() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // En claro el amarillo se pierde sobre el crema: más verde y más oscuro.
  const halo = oscuro ? "214, 240, 92" : "138, 164, 0";
  const punto = oscuro ? "#F4FFC2" : "#7E9400";
  const bichos = crearLuciernagas(LUCIERNAGAS, ancho, alto);
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    // Entran y se van poco a poco.
    const vida = Math.max(0, Math.min(t / 700, 1, (LUCIERNAGAS_MS - t) / 1300));
    for (const l of bichos) {
      const x = l.x + Math.sin(s * l.ritmo + l.fase) * l.vaiven;
      const y = l.y - l.sube * s + Math.sin(s * l.ritmo * 1.7 + l.fase) * l.vaiven * 0.35;
      const brillo = brilloLuciernaga(l, s) * vida;
      const radio = l.r * 7;
      const luz = ctx.createRadialGradient(x, y, 0, x, y, radio);
      luz.addColorStop(0, `rgba(${halo}, ${0.6 * brillo})`);
      luz.addColorStop(1, `rgba(${halo}, 0)`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = luz;
      ctx.fillRect(x - radio, y - radio, radio * 2, radio * 2);
      ctx.globalAlpha = brillo;
      ctx.fillStyle = punto;
      ctx.beginPath();
      ctx.arc(x, y, l.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (t < LUCIERNAGAS_MS && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

// Los vilanos de septiembre: el aire los lleva de lado, cabeceando, y el ratón
// los sopla. Lo que les das se va frenando, como en el aire de verdad.
const VILANOS = 18;
const VILANOS_MS = 9000;
const VILANO_FRENO = 1.8;
// Los pelillos se abren casi en redondo, no en media luna, que si no parecen sombrillas.
const ABANICO_VILANO = Math.PI * 1.55;

// El manto de cada rey: el oro, el granate y el verde.
const MANTOS_REYES = ["#D4A23C", "#B3243F", "#2F8A72"];
const CARAVANA_SEGUNDOS = 11;

function cruzarReyes() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // Sombras chinescas en claro; en oscuro, color arena para que se vean.
  const silueta = oscuro ? "#D9C29A" : "#3A2E22";
  const suelo = alto - 6;
  // La estrella, de oro fuerte en claro, que el amarillo se pierde en el crema.
  const luz = oscuro ? "255, 214, 120" : "214, 150, 30";
  const v = (ancho + 80 + 2 * CARAVANA_SEPARA) / CARAVANA_SEGUNDOS;
  const dura = duraCaravana(ancho, v) * 1000;
  const pata = (x, y, giro) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(giro) * 18, y + Math.cos(giro) * 18);
    ctx.stroke();
  };
  const camello = (p, manto) => {
    const { x } = p;
    const y = suelo - p.bote;
    ctx.strokeStyle = silueta;
    ctx.fillStyle = silueta;
    ctx.lineCap = "round";
    // Primero las del otro lado, un poco más apagadas, que quedan detrás.
    ctx.globalAlpha *= 0.7;
    ctx.lineWidth = 2.2;
    pata(x - 9, y - 19, p.lejos);
    pata(x + 11, y - 19, p.lejos);
    ctx.globalAlpha /= 0.7;
    ctx.lineWidth = 2.6;
    pata(x - 11, y - 19, p.cerca);
    pata(x + 9, y - 19, p.cerca);
    ctx.beginPath();
    ctx.ellipse(x, y - 23, 15, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // La joroba.
    ctx.beginPath();
    ctx.ellipse(x - 2, y - 27, 8.5, 7.5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // El cuello hacia delante y arriba, y la cabeza un poco gacha.
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 11, y - 25);
    ctx.quadraticCurveTo(x + 17, y - 27, x + 20, y - 37);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x + 24, y - 37.5, 5, 2.6, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 15, y - 23);
    ctx.quadraticCurveTo(x - 19, y - 19, x - 18, y - 14);
    ctx.stroke();
    // El rey en lo alto: el manto, la cabeza y la corona.
    ctx.fillStyle = manto;
    ctx.beginPath();
    ctx.moveTo(x - 9, y - 32);
    ctx.lineTo(x + 3, y - 32);
    ctx.lineTo(x - 2.5, y - 46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = silueta;
    ctx.beginPath();
    ctx.arc(x - 2.5, y - 48, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#E8B75C";
    ctx.beginPath();
    ctx.moveTo(x - 5.2, y - 50);
    ctx.lineTo(x - 5.2, y - 54);
    ctx.lineTo(x - 3.8, y - 52);
    ctx.lineTo(x - 2.5, y - 55);
    ctx.lineTo(x - 1.2, y - 52);
    ctx.lineTo(x + 0.2, y - 54);
    ctx.lineTo(x + 0.2, y - 50);
    ctx.closePath();
    ctx.fill();
  };
  const estrella = (x, y, r, brillo) => {
    // La cola, hacia atrás, como la de los belenes.
    const cola = ctx.createLinearGradient(x, y, x - 90, y + 18);
    cola.addColorStop(0, `rgba(${luz}, ${0.75 * brillo})`);
    cola.addColorStop(1, `rgba(${luz}, 0)`);
    ctx.strokeStyle = cola;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 45, y + 2, x - 90, y + 18);
    ctx.stroke();
    ctx.save();
    ctx.shadowColor = `rgba(${luz}, 0.9)`;
    ctx.shadowBlur = 12 * brillo;
    ctx.fillStyle = oscuro ? "#FFD97A" : "#D99A1E";
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const d = i % 2 ? r * 0.42 : r;
      ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, t / 600, (dura - t) / 600));
    const delante = pasoCamello(s, 0, v);
    estrella(delante.x + 70, suelo - 92 + Math.sin(s * 1.3) * 3, 6.5, 0.75 + 0.25 * Math.sin(s * 5));
    // Del último al primero, que el de delante quede por encima.
    for (let i = MANTOS_REYES.length - 1; i >= 0; i -= 1) camello(pasoCamello(s, i, v), MANTOS_REYES[i]);
    if (t < dura && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

// [claro, oscuro] de cada uno: rojo, rosa, coral y uno granate.
const CORAZON_COLORES = [
  ["#E5394B", "#FF5A6E"],
  ["#F28AB0", "#FF9CC2"],
  ["#F2785C", "#FF8F73"],
  ["#B3243F", "#E0476A"],
];
const CORAZONES = 14;
const CORAZONES_MS = 11000;
const CORAZON_ROCE = 16;

// El corazón de siempre, con el centro en medio y "t" de medio ancho.
function trazarCorazon(ctx, t) {
  ctx.beginPath();
  ctx.moveTo(0, t * 0.9);
  ctx.bezierCurveTo(-t * 1.25, t * 0.05, -t * 1.05, -t * 1.05, 0, -t * 0.45);
  ctx.bezierCurveTo(t * 1.05, -t * 1.05, t * 1.25, t * 0.05, 0, t * 0.9);
  ctx.closePath();
}

function soltarCorazones() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // Un 30 % hacia el blanco, para el lado de la luz.
  const claro = (hex) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.7 + 255 * 0.3)).join(", ")})`;
  const bichos = crearCorazones(CORAZONES, ancho, alto);
  const trozos = [];
  let raton = null;
  const mover = (event) => {
    raton = { x: event.clientX, y: event.clientY };
  };
  document.addEventListener("pointermove", mover, { passive: true });
  const pintar = (x, y, t, giro, color, brillo) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(giro);
    trazarCorazon(ctx, t);
    const relleno = ctx.createLinearGradient(-t, -t, t, t);
    relleno.addColorStop(0, claro(color));
    relleno.addColorStop(1, color);
    ctx.fillStyle = relleno;
    ctx.shadowColor = oscuro ? color : "rgba(120, 20, 40, 0.25)";
    ctx.shadowBlur = oscuro ? 10 : 4;
    ctx.fill();
    if (brillo) {
      // El reflejo de arriba a la izquierda, como en un globo.
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.beginPath();
      ctx.ellipse(-t * 0.5, -t * 0.4, t * 0.22, t * 0.12, -0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, (CORAZONES_MS - t) / 1200));
    for (const c of bichos) {
      const s = (t - c.sale) / 1000;
      if (s < 0 || c.roto) continue;
      const x = c.x + Math.sin(s * c.ritmo + c.fase) * c.vaiven;
      const y = c.y0 - c.sube * s;
      if (y < -30) continue;
      const color = CORAZON_COLORES[c.tono][oscuro ? 1 : 0];
      if (raton && Math.hypot(raton.x - x, raton.y - y) < c.tam + CORAZON_ROCE) {
        c.roto = true;
        for (const p of estallidoCorazon(8)) trozos.push({ ...p, x, y, color, vida: 0 });
        continue;
      }
      pintar(x, y, c.tam * latidoCorazon(s, c.late), Math.cos(s * c.ritmo + c.fase) * 0.18, color, true);
    }
    for (const p of trozos) {
      p.vida += dt;
      p.vy += 160 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const queda = 1 - p.vida / 0.9;
      if (queda <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= queda;
      pintar(p.x, p.y, p.tam, p.giro * p.vida, p.color, false);
      ctx.restore();
    }
    if (t < CORAZONES_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", mover);
      lienzo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// [claro, oscuro]: el verde de siempre, uno más hierba y uno más botella.
const TREBOL_COLORES = [
  ["#2E9E4F", "#4CC56F"],
  ["#6BB536", "#8ED657"],
  ["#1F7A45", "#3DA868"],
];
const TREBOLES = 12;
const TREBOLES_MS = 15000;
const TREBOL_ROCE = 14;
const SUERTE_MS = 700;

// Cada hoja es un corazón con la punta en el centro; tres o cuatro alrededor y
// el tallo torcido hacia abajo.
function trazarTrebol(ctx, t, hojas, color, oscuro) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, t * 0.16);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, t * 0.2);
  ctx.quadraticCurveTo(t * 0.15, t * 1.1, t * 0.55, t * 1.55);
  ctx.stroke();
  for (let i = 0; i < hojas; i += 1) {
    ctx.save();
    ctx.rotate((i / hojas) * Math.PI * 2 + (hojas === 3 ? 0 : Math.PI / 4));
    ctx.translate(0, -t * 0.62);
    ctx.scale(0.62, 0.62);
    trazarCorazon(ctx, t);
    const relleno = ctx.createLinearGradient(0, -t, 0, t);
    relleno.addColorStop(0, `rgb(${[1, 3, 5].map((j) => Math.round(parseInt(color.slice(j, j + 2), 16) * 0.75 + 255 * 0.25)).join(", ")})`);
    relleno.addColorStop(1, color);
    ctx.fillStyle = relleno;
    ctx.fill();
    // La vena del medio, apenas.
    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, t * 0.75);
    ctx.lineTo(0, -t * 0.2);
    ctx.stroke();
    ctx.restore();
  }
}

function soltarTreboles() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const caen = crearTreboles(TREBOLES, ancho, alto).map((c) => ({ ...c, dx: 0, vx: 0 }));
  let raton = null;
  let suerte = null;
  const mover = (event) => {
    raton = { x: event.clientX, y: event.clientY };
  };
  document.addEventListener("pointermove", mover, { passive: true });
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, (TREBOLES_MS - t) / 1200));
    for (const c of caen) {
      const s = (t - c.sale) / 1000;
      if (s < 0) continue;
      // El de la suerte, una vez pillado, se queda donde estaba y crece brillando.
      const quieto = c === suerte?.trebol;
      const sQ = quieto ? suerte.s : s;
      const x = c.x + c.dx + Math.sin(sQ * c.ritmo + c.fase) * c.vaiven;
      const y = c.y0 + c.baja * sQ;
      if (y > alto + 30) continue;
      if (!quieto) {
        // Los de tres se apartan del ratón, como las hojas.
        if (c.hojas === 3) {
          const { fx } = soplido(x, y, raton, SOPLIDO_ALCANCE * 0.7);
          c.vx = (c.vx + fx * dt) * (1 - Math.min(1, 2.5 * dt));
          c.dx += c.vx * dt;
        } else if (!suerte && raton && Math.hypot(raton.x - x, raton.y - y) < c.tam + TREBOL_ROCE) {
          suerte = { trebol: c, s, desde: t };
          darSuerte();
        }
      }
      const color = TREBOL_COLORES[c.tono][oscuro ? 1 : 0];
      const crece = quieto ? 1 + Math.min(1, (t - suerte.desde) / SUERTE_MS) * 0.9 : 1;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(quieto ? 0 : Math.sin(sQ * c.giro) * 1.2);
      if (quieto) {
        ctx.shadowColor = "rgba(255, 196, 60, 0.95)";
        ctx.shadowBlur = 18 * (crece - 1);
      }
      trazarTrebol(ctx, c.tam * crece, c.hojas, color, oscuro);
      ctx.restore();
    }
    if (t < TREBOLES_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", mover);
      lienzo.remove();
      document.querySelector(".treboles__suerte")?.remove();
    }
  };
  requestAnimationFrame(paso);
}

function darSuerte() {
  const aviso = document.createElement("span");
  aviso.className = "treboles__suerte";
  aviso.setAttribute("role", "status");
  aviso.textContent = tr("treboles.suerte");
  document.body.append(aviso);
}

// Semana Santa: tres huevos asomando, uno por borde. Al pasarles el ratón (o
// tocarlos) se cascan y sale el pollito; a los veinte segundos se esconden.
const PASCUA_MS = 20000;

function esconderHuevos() {
  const caja = document.createElement("div");
  caja.className = "pascua";
  caja.setAttribute("aria-hidden", "true");
  const huevos = crearHuevos();
  const cuenta = document.createElement("span");
  cuenta.className = "pascua__cuenta";
  let cascados = 0;
  huevos.forEach((h, i) => {
    const huevo = document.createElement("span");
    huevo.className = `huevo is-${h.lado}`;
    huevo.dataset.tono = h.tono;
    huevo.dataset.dibujo = h.dibujo;
    huevo.style.setProperty("--pos", h.pos.toFixed(3));
    huevo.style.setProperty("--giro", `${h.giro.toFixed(1)}deg`);
    huevo.style.setProperty("--asoma", h.asoma.toFixed(2));
    huevo.style.setProperty("--espera", `${600 + i * 350}ms`);
    const pollito = document.createElement("span");
    pollito.className = "huevo__pollito";
    pollito.textContent = "🐥";
    const abajo = document.createElement("span");
    abajo.className = "huevo__abajo";
    const arriba = document.createElement("span");
    arriba.className = "huevo__arriba";
    huevo.append(pollito, abajo, arriba);
    const cascar = () => {
      if (huevo.classList.contains("is-cascado")) return;
      huevo.classList.add("is-cascado");
      cascados += 1;
      cuenta.textContent = cascados === huevos.length ? tr("pascua.todos") : tr("pascua.cuenta", { n: cascados, total: huevos.length });
      // Para que vuelva a saltar con cada uno.
      cuenta.classList.remove("is-sale");
      void cuenta.offsetWidth;
      cuenta.classList.add("is-sale");
    };
    huevo.addEventListener("pointerenter", cascar);
    huevo.addEventListener("click", cascar);
    caja.append(huevo);
  });
  caja.append(cuenta);
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-se-va");
    setTimeout(() => caja.remove(), 900);
  }, PASCUA_MS);
}

// El fin del Ramadán: el cielo se oscurece un poco por arriba, sale la media
// luna por la esquina, se encienden estrellas y bajan los faroles con su llama.
const FANOUS = 3;
const ESTRELLAS_EID = 9;
const EID_MS = 12000;

function celebrarEid() {
  const caja = document.createElement("div");
  caja.className = "eid";
  caja.setAttribute("aria-hidden", "true");
  const cielo = document.createElement("span");
  cielo.className = "eid__cielo";
  const luna = document.createElement("span");
  luna.className = "eid__luna";
  caja.append(cielo, luna);
  for (const e of crearEstrellasEid(ESTRELLAS_EID, innerWidth, innerHeight)) {
    const estrella = document.createElement("span");
    estrella.className = "eid__estrella";
    estrella.style.left = `${e.x.toFixed(1)}px`;
    estrella.style.top = `${e.y.toFixed(1)}px`;
    estrella.style.setProperty("--tam", `${e.tam.toFixed(1)}px`);
    estrella.style.setProperty("--ritmo", `${e.ritmo.toFixed(2)}s`);
    estrella.style.setProperty("--espera", `${e.espera.toFixed(0)}ms`);
    caja.append(estrella);
  }
  for (const f of crearFanous(FANOUS, innerWidth)) {
    const farol = document.createElement("span");
    farol.className = "fanous";
    farol.dataset.tono = f.tono;
    farol.style.left = `${f.x.toFixed(1)}px`;
    farol.style.setProperty("--cuerda", `${f.cuerda.toFixed(0)}px`);
    farol.style.setProperty("--tam", `${f.tam.toFixed(1)}px`);
    farol.style.setProperty("--periodo", `${f.periodo.toFixed(2)}s`);
    farol.style.setProperty("--amplitud", `${f.amplitud.toFixed(1)}deg`);
    farol.style.setProperty("--baja", `${f.baja.toFixed(0)}ms`);
    for (const parte of ["cupula", "cuerpo", "base"]) {
      const trozo = document.createElement("span");
      trozo.className = `fanous__${parte}`;
      farol.append(trozo);
    }
    farol.querySelector(".fanous__cuerpo").append(Object.assign(document.createElement("span"), { className: "fanous__llama" }));
    caja.append(farol);
  }
  const saludo = document.createElement("span");
  saludo.className = "eid__saludo";
  // El árabe aparte, en su <bdi>: si no, el "¡…!" de detrás se da la vuelta.
  const arabe = document.createElement("bdi");
  arabe.lang = "ar";
  arabe.textContent = "عيد مبارك";
  saludo.append(arabe, ` · ${tr("eid.saludo")}`);
  caja.append(saludo);
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-se-va");
    setTimeout(() => caja.remove(), 1000);
  }, EID_MS);
}

// [claro, oscuro]: el gulal de siempre, rosa, amarillo, verde, azul y naranja.
const HOLI_COLORES = [
  ["#E83E8C", "#FF5FA8"],
  ["#F2B705", "#FFCB2E"],
  ["#2BB673", "#3DDC8C"],
  ["#2D7FF9", "#5B9DFF"],
  ["#F2711C", "#FF8A3D"],
];
const HOLI_RAFAGAS = 6;
const HOLI_POLVO = 70;
const HOLI_MS = 12000;
// Los clics de después lanzan colores hasta un poco antes del final, para que se vean caer.
const HOLI_CLICS_MS = 9500;

function tirarColores() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const pendientes = crearRafagas(HOLI_RAFAGAS, ancho, alto);
  const nubes = [];
  const motas = [];
  let tono = pendientes.at(-1).tono;
  const reventar = (x, y, t, cual) => {
    const color = HOLI_COLORES[cual][oscuro ? 1 : 0];
    nubes.push({ x, y, desde: t, color });
    for (const p of crearPolvo(HOLI_POLVO)) motas.push({ ...p, x, y, edad: 0, color });
  };
  const empieza = performance.now();
  // No corta el clic: solo mira dónde ha sido.
  const pulsar = (event) => {
    const t = performance.now() - empieza;
    if (t > HOLI_CLICS_MS) return;
    tono = (tono + 1) % HOLI_TONOS;
    reventar(event.clientX, event.clientY, t, tono);
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "holi__saludo";
  saludo.setAttribute("aria-hidden", "true");
  saludo.textContent = tr("holi.saludo");
  document.body.append(saludo);
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    while (pendientes.length && pendientes[0].sale <= t) {
      const r = pendientes.shift();
      reventar(r.x, r.y, t, r.tono);
    }
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, (HOLI_MS - t) / 1500));
    const total = ctx.globalAlpha;
    // La nube del puñado: se abre deprisa y se va deshaciendo.
    for (const n of nubes) {
      const s = (t - n.desde) / 1000;
      if (s > 2.2) continue;
      const radio = 22 + 70 * (1 - Math.exp(-s * 3));
      const nube = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radio);
      nube.addColorStop(0, n.color);
      nube.addColorStop(1, "transparent");
      ctx.globalAlpha = total * 0.45 * Math.max(0, 1 - s / 2.2);
      ctx.fillStyle = nube;
      ctx.beginPath();
      ctx.arc(n.x, n.y, radio, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const m of motas) {
      m.edad += dt;
      if (m.edad > m.vida) continue;
      m.vx *= 1 - Math.min(1, 1.8 * dt);
      m.vy = m.vy * (1 - Math.min(1, 1.8 * dt)) + 28 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      ctx.globalAlpha = total * 0.8 * (1 - m.edad / m.vida);
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.tam * (1 + m.edad * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
    if (t < HOLI_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// La bandera de seis franjas, de arriba abajo. Son sus colores de siempre, en claro y en oscuro.
const ORGULLO_COLORES = ["#E40303", "#FF8C00", "#FFED00", "#008026", "#004DFF", "#750787"];
const ORGULLO_MS = 12000;
const CINTA_FRANJA = 4;
const CINTA_DESPLIEGA = 1400;
const CINTA_COLA = 14;

function ondearCinta() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  // En la raya entre la cabecera y la cantidad, que es donde no tapa nada que leer.
  const raya = document.querySelector(".header")?.getBoundingClientRect().bottom ?? 60;
  const base = Math.max(30, raya) - (CINTA_FRANJAS * CINTA_FRANJA) / 2;
  let raton = null;
  const mover = (event) => {
    raton = { x: event.clientX, y: event.clientY - base };
  };
  document.addEventListener("pointermove", mover, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "orgullo__saludo";
  saludo.setAttribute("aria-hidden", "true");
  saludo.textContent = tr("orgullo.saludo");
  document.body.append(saludo);
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, (ORGULLO_MS - t) / 1200));
    // Se despliega desde la izquierda, frenando al final, y la punta acaba dentro.
    const largo = (ancho - 6) * (1 - (1 - Math.min(1, t / CINTA_DESPLIEGA)) ** 3);
    const xs = [];
    for (let x = 0; x < largo; x += 3) xs.push(x);
    xs.push(largo);
    const onda = (x) => ondaCinta(x, s, ancho, { raton });
    const cinta = new Path2D();
    ORGULLO_COLORES.forEach((color, i) => {
      const arriba = i * CINTA_FRANJA;
      const franja = new Path2D();
      xs.forEach((x, k) => franja[k ? "lineTo" : "moveTo"](x, base + arriba + onda(x)));
      // La punta en cola de golondrina: las franjas del medio se cortan antes.
      const hueco = CINTA_COLA * (1 - Math.abs(i + 0.5 - CINTA_FRANJAS / 2) / (CINTA_FRANJAS / 2));
      const punta = Math.max(0, largo - hueco);
      franja.lineTo(punta, base + arriba + CINTA_FRANJA + onda(punta));
      for (let k = xs.length - 1; k >= 0; k -= 1) if (xs[k] <= punta) franja.lineTo(xs[k], base + arriba + CINTA_FRANJA + onda(xs[k]));
      franja.closePath();
      ctx.fillStyle = color;
      ctx.fill(franja);
      cinta.addPath(franja);
    });
    // Los pliegues: más claro donde sube y más oscuro donde baja. Recortado a la
    // cinta, que si no las columnas asoman en escalones por los bordes.
    ctx.save();
    ctx.clip(cinta);
    for (let k = 1; k < xs.length; k += 1) {
      const pendiente = (onda(xs[k]) - onda(xs[k - 1])) / Math.max(1, xs[k] - xs[k - 1]);
      ctx.fillStyle = pendiente < 0 ? `rgba(255, 255, 255, ${Math.min(0.35, -pendiente * 0.9)})` : `rgba(0, 0, 0, ${Math.min(0.3, pendiente * 0.9)})`;
      ctx.fillRect(xs[k - 1], base - 20, xs[k] - xs[k - 1] + 0.5, CINTA_FRANJAS * CINTA_FRANJA + 40);
    }
    ctx.restore();
    if (t < ORGULLO_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", mover);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// Chuseok: la luna llena sube por la derecha y, dentro, el conejo de la leyenda
// machaca arroz en su mortero. En cada golpe saltan unas migas.
const CHUSEOK_MS = 12000;
const LUNA_RADIO = 46;
const LUNA_SUBE = 1800;

function salirLunaLlena() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // En claro la silueta tiene que ser más oscura, que la luna se pierde en el crema.
  const sombra = oscuro ? "rgba(150, 112, 50, 0.5)" : "rgba(120, 84, 24, 0.55)";
  const cx = ancho * 0.74;
  const destino = LUNA_RADIO + 70;
  const craters = [[-18, -14, 9], [14, 18, 7], [20, -20, 5], [-8, 22, 6]];
  const migas = [];
  let antesMazo = 0;
  const saludo = document.createElement("span");
  saludo.className = "chuseok__saludo";
  saludo.setAttribute("aria-hidden", "true");
  saludo.textContent = tr("chuseok.saludo");
  document.body.append(saludo);
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = Math.max(0, Math.min(1, (CHUSEOK_MS - t) / 1200));
    const sube = 1 - (1 - Math.min(1, t / LUNA_SUBE)) ** 3;
    const cy = -LUNA_RADIO + (destino + LUNA_RADIO) * sube;
    ctx.save();
    ctx.translate(cx, cy);
    const luz = ctx.createRadialGradient(-10, -12, 4, 0, 0, LUNA_RADIO);
    luz.addColorStop(0, "#FFFBE6");
    luz.addColorStop(0.7, "#FBE7A6");
    luz.addColorStop(1, "#F0CC6A");
    ctx.shadowColor = "rgba(255, 214, 110, 0.85)";
    ctx.shadowBlur = oscuro ? 40 : 24;
    ctx.fillStyle = luz;
    ctx.beginPath();
    ctx.arc(0, 0, LUNA_RADIO, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(180, 140, 60, 0.12)";
    for (const [x, y, r] of craters) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // El conejo, de perfil mirando al mortero: cuerpo, cabeza, dos orejas largas.
    ctx.fillStyle = sombra;
    ctx.beginPath();
    ctx.ellipse(-14, 12, 11, 14, -0.2, 0, Math.PI * 2);
    ctx.ellipse(-8, -6, 8, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(-12, -20, 3, 10, -0.35, 0, Math.PI * 2);
    ctx.ellipse(-5, -21, 3, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // El mortero.
    ctx.beginPath();
    ctx.moveTo(8, 18);
    ctx.lineTo(28, 18);
    ctx.lineTo(25, 32);
    ctx.lineTo(11, 32);
    ctx.closePath();
    ctx.fill();
    // El mazo, que gira desde las patas del conejo.
    const angulo = mazoConejo(s);
    ctx.save();
    ctx.translate(-2, 6);
    ctx.rotate((-angulo * Math.PI) / 180);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = sombra;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, 6);
    ctx.stroke();
    ctx.fillRect(15, 1, 9, 9);
    ctx.restore();
    if (angulo === 0 && antesMazo > 0) {
      for (let i = 0; i < 6; i += 1) migas.push({ x: 18, y: 17, vx: (Math.random() - 0.5) * 50, vy: -30 - Math.random() * 30, vida: 0 });
    }
    antesMazo = angulo;
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    for (const m of migas) {
      m.vida += dt;
      if (m.vida > 0.6) continue;
      m.vy += 160 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (t < CHUSEOK_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// [claro, oscuro]: el agua y su brillo.
const SONGKRAN_AGUA = ["#2F9BD6", "#5CC4FF"];
const SONGKRAN_CHORROS = 6;
const SONGKRAN_GOTAS = 26;
const SONGKRAN_MS = 11000;
// Lo que tarda el agua en llegar de la pistola a donde cae.
const CHORRO_MS = 650;
const SONGKRAN_CLICS_MS = 9000;

function mojarSongkran() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const agua = SONGKRAN_AGUA[oscuro ? 1 : 0];
  const chorros = crearChorros(SONGKRAN_CHORROS, ancho, alto);
  const ondas = [];
  const gotas = [];
  const salpicar = (x, y, t) => {
    ondas.push({ x, y, desde: t });
    for (const g of crearSalpicadura(SONGKRAN_GOTAS)) gotas.push({ ...g, x, y, edad: 0 });
  };
  const empieza = performance.now();
  // Cada clic es un cubo de agua donde pulsas. No corta el clic.
  const pulsar = (event) => {
    const t = performance.now() - empieza;
    if (t <= SONGKRAN_CLICS_MS) salpicar(event.clientX, event.clientY, t);
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "songkran__saludo";
  saludo.setAttribute("aria-hidden", "true");
  // En tailandés va igual en los dos idiomas, debajo y en pequeño: junto no cabe.
  const thai = document.createElement("span");
  thai.className = "songkran__thai";
  thai.lang = "th";
  thai.textContent = "สุขสันต์วันสงกรานต์";
  saludo.append(tr("songkran.saludo"), thai);
  document.body.append(saludo);
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    ctx.clearRect(0, 0, ancho, alto);
    const total = Math.max(0, Math.min(1, (SONGKRAN_MS - t) / 1500));
    ctx.lineCap = "round";
    for (const c of chorros) {
      const s = (t - c.sale) / CHORRO_MS;
      if (s < 0 || s > 1.6) continue;
      // La cabeza va por delante y la cola la sigue: al final el chorro se corta.
      const cabeza = Math.min(1, s);
      const cola = Math.max(0, s - 0.6);
      if (s >= 1 && !c.cayo) {
        c.cayo = true;
        const fin = puntoChorro(c, 1, ancho);
        salpicar(fin.x, fin.y, t);
      }
      if (cabeza <= cola) continue;
      ctx.beginPath();
      for (let k = 0; k <= 16; k++) {
        const p = puntoChorro(c, cola + ((cabeza - cola) * k) / 16, ancho);
        if (k === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.globalAlpha = total * 0.75;
      ctx.strokeStyle = agua;
      ctx.lineWidth = 5;
      ctx.stroke();
      // El brillo de encima, que es lo que hace que parezca agua y no una cuerda.
      ctx.globalAlpha = total * 0.6;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    for (const o of ondas) {
      const s = (t - o.desde) / 1000;
      if (s > 0.9) continue;
      ctx.globalAlpha = total * 0.7 * (1 - s / 0.9);
      ctx.strokeStyle = agua;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(o.x, o.y, 6 + s * 46, 2 + s * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (const g of gotas) {
      g.edad += dt;
      if (g.edad > g.vida) continue;
      g.vy += 520 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      ctx.globalAlpha = total * 0.85 * (1 - g.edad / g.vida);
      ctx.fillStyle = agua;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.tam, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.beginPath();
      ctx.arc(g.x - g.tam * 0.35, g.y - g.tam * 0.35, g.tam * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    if (t < SONGKRAN_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

const HOGUERA_LENGUAS = 7;
const HOGUERA_MS = 13000;
const HOGUERA_CLICS_MS = 10500;
// Las que suelta sola cada segundo, y las que salen de golpe al echar leña.
const PAVESAS_SEGUNDO = 14;
const PAVESAS_LENA = 24;

function encenderHoguera() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const x0 = ancho / 2;
  const y0 = alto - 16;
  const lenguas = crearLenguas(HOGUERA_LENGUAS);
  const pavesas = [];
  // Cuánto aviva el fuego la leña: sube de golpe y se va calmando.
  let avivar = 0;
  const soltar = (n) => {
    for (const p of crearPavesas(n)) pavesas.push({ ...p, x: x0 + (Math.random() - 0.5) * 40, y: y0 - 20, edad: 0 });
  };
  const empieza = performance.now();
  // Cada clic echa leña: el fuego crece y salta un chorro de chispas. No corta el clic.
  const pulsar = () => {
    if (performance.now() - empieza > HOGUERA_CLICS_MS) return;
    avivar = 1;
    soltar(PAVESAS_LENA);
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "sanjuan__saludo";
  saludo.setAttribute("aria-hidden", "true");
  saludo.textContent = tr("sanJuan.saludo");
  document.body.append(saludo);
  let antes = empieza;
  let debe = 0;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    avivar = Math.max(0, avivar - dt * 0.8);
    // Prende en un segundo y se apaga en los dos últimos.
    const fuerza = Math.min(1, s) * Math.max(0, Math.min(1, (HOGUERA_MS - t) / 2000));
    debe += PAVESAS_SEGUNDO * dt * fuerza;
    if (debe >= 1) {
      soltar(Math.floor(debe));
      debe %= 1;
    }
    ctx.clearRect(0, 0, ancho, alto);
    const tamano = fuerza * (1 + avivar * 0.35);
    // El resplandor: lo que se ve aunque no mires el fuego, tiembla con él.
    const brillo = ctx.createRadialGradient(x0, y0, 0, x0, y0, 190 * (0.8 + tamano * 0.2));
    brillo.addColorStop(0, oscuro ? "rgba(255, 140, 40, 0.38)" : "rgba(255, 140, 40, 0.24)");
    brillo.addColorStop(1, "rgba(255, 140, 40, 0)");
    ctx.globalAlpha = fuerza * (0.85 + Math.sin(s * 11) * 0.08 + Math.sin(s * 17) * 0.07);
    ctx.fillStyle = brillo;
    ctx.fillRect(0, 0, ancho, alto);
    // Los troncos, cruzados.
    ctx.globalAlpha = Math.max(0, Math.min(1, (HOGUERA_MS - t) / 2000));
    ctx.fillStyle = oscuro ? "#5A3A22" : "#6E4527";
    for (const giro of [-0.32, 0.32]) {
      ctx.save();
      ctx.translate(x0, y0);
      ctx.rotate(giro);
      ctx.beginPath();
      ctx.roundRect(-34, -5, 68, 10, 5);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalCompositeOperation = oscuro ? "lighter" : "source-over";
    for (const l of lenguas) {
      const h = alturaLengua(l, s) * tamano;
      if (h < 2) continue;
      const base = x0 + l.dx;
      // La punta se mece un poco, que el fuego no sube recto.
      const punta = base + Math.sin(s * l.ritmo * 0.7 + l.fase) * 5;
      const llama = ctx.createLinearGradient(0, y0, 0, y0 - h);
      llama.addColorStop(0, "rgba(255, 236, 160, 0.95)");
      llama.addColorStop(0.35, "rgba(255, 170, 40, 0.9)");
      llama.addColorStop(0.75, "rgba(230, 70, 20, 0.7)");
      llama.addColorStop(1, "rgba(200, 40, 10, 0)");
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = llama;
      ctx.beginPath();
      ctx.moveTo(base - l.ancho, y0 - 2);
      ctx.quadraticCurveTo(base - l.ancho * 1.1, y0 - h * 0.45, punta, y0 - h);
      ctx.quadraticCurveTo(base + l.ancho * 1.1, y0 - h * 0.45, base + l.ancho, y0 - 2);
      ctx.closePath();
      ctx.fill();
    }
    for (const p of pavesas) {
      p.edad += dt;
      if (p.edad > p.vida) continue;
      p.vy *= 1 - Math.min(1, 0.6 * dt);
      p.x += (p.vx + Math.sin(p.edad * 4 + p.fase) * 18) * dt;
      p.y += p.vy * dt;
      const vida = 1 - p.edad / p.vida;
      ctx.globalAlpha = vida;
      ctx.fillStyle = vida > 0.5 ? "#FFD27A" : "#FF7A2A";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.tam, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    if (t < HOGUERA_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// [claro, oscuro]: los cinco colores de las tiras, azul, rojo, amarillo, blanco y morado.
const TANZAKU_COLORES = [
  ["#3B6FD8", "#6B9BFF"],
  ["#D64545", "#FF7070"],
  ["#E3B22B", "#FFD24D"],
  ["#F6F2E6", "#F2EEE2"],
  ["#7B4FB8", "#A97DFF"],
];
const TANZAKU = 9;
const RIO_ESTRELLAS = 140;
const TANABATA_MS = 13000;
// Lo que tardan las dos estrellas en cruzar hasta encontrarse.
const ENCUENTRO_S = 6.5;
const TANABATA_CLICS_MS = 10500;

function colgarDeseos() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const tiras = crearTanzaku(TANZAKU, ancho);
  const rio = crearViaLactea(RIO_ESTRELLAS, ancho, alto);
  const yRio = (x) => alto * 0.34 + (alto * 0.12 - alto * 0.34) * (x / ancho);
  // La rama de bambú, un poco caída por el peso de los deseos.
  const yRama = (x) => 30 + Math.sin((x / ancho) * Math.PI) * 10;
  let viento = 0;
  let saludo = null;
  const empieza = performance.now();
  // Cada clic es una ráfaga que agita las tiras. No corta el clic.
  const pulsar = () => {
    if (performance.now() - empieza <= TANABATA_CLICS_MS) viento = 1;
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const estrella = (x, y, r, color, brillo) => {
    const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
    halo.addColorStop(0, color);
    halo.addColorStop(1, "transparent");
    ctx.globalAlpha = brillo * 0.55;
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, r * 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = brillo;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    viento = Math.max(0, viento - dt * 0.7);
    const total = Math.min(1, s / 1.2) * Math.max(0, Math.min(1, (TANABATA_MS - t) / 1500));
    ctx.clearRect(0, 0, ancho, alto);
    // El río: una franja borrosa y sus estrellas, que titilan cada una a su aire.
    ctx.save();
    ctx.globalAlpha = total * (oscuro ? 0.22 : 0.14);
    ctx.strokeStyle = oscuro ? "#C9D4FF" : "#8C9EE0";
    ctx.lineWidth = alto * 0.09;
    ctx.lineCap = "round";
    ctx.filter = "blur(14px)";
    ctx.beginPath();
    ctx.moveTo(-20, yRio(-20));
    ctx.lineTo(ancho + 20, yRio(ancho + 20));
    ctx.stroke();
    ctx.restore();
    const tonoRio = oscuro ? "#E6ECFF" : "#5A6FC4";
    for (const e of rio) {
      ctx.globalAlpha = total * (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(s * 2.2 + e.fase)));
      ctx.fillStyle = tonoRio;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Orihime (Vega), blanca azulada, y Hikoboshi (Altair), dorada, cada una en
    // su orilla del río hasta que se juntan.
    const { orihime, hikoboshi, llega, juntas } = encuentroEstrellas(s - 0.8, ancho, ENCUENTRO_S);
    const late = 1 + Math.sin(s * 3) * 0.12;
    // Cada una a un lado del río, y al juntarse en medio, encima de él.
    const orilla = 22 * (1 - llega);
    if (juntas) estrella((orihime + hikoboshi) / 2, yRio((orihime + hikoboshi) / 2), 7 * late, oscuro ? "#FFF6D8" : "#E9B949", total * 0.6);
    estrella(orihime, yRio(orihime) + orilla, 3.2 * late, oscuro ? "#DDEBFF" : "#3F6FE6", total);
    estrella(hikoboshi, yRio(hikoboshi) - orilla, 3.2 * late, oscuro ? "#FFE2A0" : "#C98A0E", total);
    if (juntas && !saludo) {
      saludo = document.createElement("span");
      saludo.className = "tanabata__saludo";
      saludo.setAttribute("aria-hidden", "true");
      const kanji = document.createElement("span");
      kanji.className = "tanabata__kanji";
      kanji.lang = "ja";
      kanji.textContent = "七夕";
      saludo.append(tr("tanabata.saludo"), kanji);
      document.body.append(saludo);
    }
    // La rama, con sus nudos, y las hojas en las puntas.
    ctx.globalAlpha = total;
    ctx.strokeStyle = oscuro ? "#5FA35A" : "#4E8A3E";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let x = -10; x <= ancho + 10; x += 10) {
      if (x === -10) ctx.moveTo(x, yRama(x));
      else ctx.lineTo(x, yRama(x));
    }
    ctx.stroke();
    ctx.fillStyle = oscuro ? "#3E7A3A" : "#3B6E2F";
    for (let x = ancho / 6; x < ancho; x += ancho / 6) {
      ctx.fillRect(x - 1.5, yRama(x) - 3, 3, 6);
    }
    ctx.fillStyle = oscuro ? "#6FBF66" : "#5C9E48";
    for (const [x, giro] of [[ancho * 0.03, 0.9], [ancho * 0.05, 1.6], [ancho * 0.96, 2.3], [ancho * 0.94, 1.4]]) {
      ctx.save();
      ctx.translate(x, yRama(x));
      ctx.rotate(giro + Math.sin(s * 1.3 + giro) * (0.05 + viento * 0.2));
      ctx.beginPath();
      ctx.ellipse(0, 12, 3.5, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Las tiras: cuelgan de su hilo y se mecen desde el nudo de la rama.
    for (const tira of tiras) {
      const ang = anguloTanzaku(tira, s, viento);
      ctx.save();
      ctx.translate(tira.x, yRama(tira.x));
      ctx.rotate(ang);
      ctx.strokeStyle = oscuro ? "rgba(255, 255, 255, 0.5)" : "rgba(60, 60, 60, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, tira.cuerda);
      ctx.stroke();
      ctx.translate(0, tira.cuerda);
      // La tira se dobla un poco más que el hilo, que pesa menos.
      ctx.rotate(ang * 0.5);
      ctx.fillStyle = TANZAKU_COLORES[tira.tono][oscuro ? 1 : 0];
      ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
      ctx.shadowBlur = 3;
      ctx.fillRect(-5, 0, 10, tira.largo);
      ctx.shadowBlur = 0;
      // Lo escrito: unas rayitas, que el deseo no se lee.
      ctx.fillStyle = tira.tono === 3 ? "rgba(60, 60, 60, 0.35)" : "rgba(255, 255, 255, 0.45)";
      for (let k = 0; k < 4; k++) ctx.fillRect(-1, 5 + k * 6, 2, 4);
      ctx.restore();
    }
    if (t < TANABATA_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo?.remove();
    }
  };
  requestAnimationFrame(paso);
}

// [claro, oscuro]: los rojos de la rosa, del de fuera al del corazón.
const ROSA_ROJOS = [["#C8102E", "#E8384F"], ["#A50D25", "#C92A40"], ["#7E0A1C", "#A11E33"]];
const SANT_JORDI_MS = 13000;
const SANT_JORDI_PETALOS = 14;
const SANT_JORDI_CLICS_MS = 11000;

function florecerSantJordi() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const rojo = (i) => ROSA_ROJOS[i][oscuro ? 1 : 0];
  const suelo = alto - 12;
  const xRosa = ancho * 0.7;
  const largoTallo = Math.min(150, alto * 0.26);
  const xLibro = ancho * 0.36;
  // Los pétalos que caen: los de cerezo, pero en rojo y empezando más tarde.
  const petalos = crearPetalos(SANT_JORDI_PETALOS, ancho).map((p) => ({ ...p, y: p.y - 120 }));
  let pasando = null;
  let paginas = 0;
  const empieza = performance.now();
  // Cada clic pasa una página. No corta el clic.
  const pulsar = () => {
    const s = (performance.now() - empieza) / 1000;
    if (s * 1000 > SANT_JORDI_CLICS_MS || vueltaPagina(s, pasando) !== null) return;
    pasando = s;
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "santjordi__saludo";
  saludo.setAttribute("aria-hidden", "true");
  saludo.textContent = tr("santJordi.saludo");
  document.body.append(saludo);
  const hoja = (x, y, giro, tam) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(giro);
    ctx.scale(tam, tam);
    ctx.fillStyle = oscuro ? "#4FA34A" : "#3D7F33";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(9, -7, 20, 0);
    ctx.quadraticCurveTo(9, 7, 0, 0);
    ctx.fill();
    ctx.restore();
  };
  // Una página con sus renglones; "ancho" negativo es que está de espaldas.
  const pagina = (x, y, anchoPag, altoPag) => {
    ctx.fillStyle = oscuro ? "#EDE6D6" : "#FBF7EE";
    ctx.strokeStyle = oscuro ? "rgba(0, 0, 0, 0.35)" : "rgba(90, 70, 40, 0.3)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + anchoPag / 2, y - 6, x + anchoPag, y - 2);
    ctx.lineTo(x + anchoPag, y - 2 + altoPag);
    ctx.quadraticCurveTo(x + anchoPag / 2, y - 4 + altoPag, x, y + altoPag);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (Math.abs(anchoPag) < 8) return;
    ctx.fillStyle = "rgba(90, 70, 40, 0.28)";
    for (let k = 0; k < 6; k++) {
      const desde = x + anchoPag * 0.15;
      ctx.fillRect(Math.min(desde, desde + anchoPag * 0.7), y + 6 + k * 6, Math.abs(anchoPag * 0.7) * (k === 5 ? 0.5 : 1), 1.2);
    }
  };
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    const total = Math.max(0, Math.min(1, (SANT_JORDI_MS - t) / 1500));
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = total;
    // El libro: tapa granate, las dos páginas y, si toca, la que pasa.
    const altoPag = 44;
    const anchoPag = 46;
    const yLibro = suelo - altoPag - 4;
    const aparece = frenando(s / 0.8);
    ctx.save();
    ctx.translate(xLibro, suelo);
    ctx.scale(aparece, aparece);
    ctx.translate(-xLibro, -suelo);
    ctx.fillStyle = oscuro ? "#8C2333" : "#7A1B2A";
    ctx.beginPath();
    ctx.roundRect(xLibro - anchoPag - 5, yLibro - 3, anchoPag * 2 + 10, altoPag + 9, 3);
    ctx.fill();
    pagina(xLibro, yLibro, -anchoPag, altoPag);
    pagina(xLibro, yLibro, anchoPag, altoPag);
    const vuelta = vueltaPagina(s, pasando);
    if (vuelta === null && pasando !== null) {
      pasando = null;
      paginas++;
    }
    if (vuelta !== null) {
      // Se ve de lado a mitad de camino: el ancho pasa de + a − con el coseno.
      ctx.shadowColor = "rgba(0, 0, 0, 0.2)";
      ctx.shadowBlur = 4;
      pagina(xLibro, yLibro - Math.sin(vuelta * Math.PI) * 4, anchoPag * Math.cos(vuelta * Math.PI), altoPag);
      ctx.shadowBlur = 0;
    }
    ctx.restore();
    // La rosa: tallo, hojas y la flor que se abre arriba.
    const { tallo, hojas, abre } = crecerRosa(s - 0.3);
    if (tallo > 0) {
      const punta = { x: xRosa + Math.sin(tallo * 2) * 4, y: suelo - largoTallo * tallo };
      ctx.strokeStyle = oscuro ? "#4FA34A" : "#3D7F33";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(xRosa, suelo);
      ctx.quadraticCurveTo(xRosa - 8, suelo - largoTallo * tallo * 0.5, punta.x, punta.y);
      ctx.stroke();
      // Las espinas, pequeñas, que una rosa sin espinas no es de verdad.
      ctx.fillStyle = oscuro ? "#4FA34A" : "#3D7F33";
      for (const f of [0.3, 0.55]) {
        if (tallo < f + 0.1) continue;
        const y = suelo - largoTallo * f;
        ctx.beginPath();
        ctx.moveTo(xRosa - 6, y);
        ctx.lineTo(xRosa - 1, y - 2);
        ctx.lineTo(xRosa - 4, y + 3);
        ctx.fill();
      }
      if (hojas > 0) {
        hoja(xRosa - 5, suelo - largoTallo * 0.42, Math.PI + 0.5, hojas);
        hoja(xRosa - 3, suelo - largoTallo * 0.68, -0.5, hojas * 0.9);
      }
      // La flor, de lado: el capullo en punta y los pétalos que lo envuelven,
      // que se abren hacia fuera. Vista desde arriba parecía una amapola.
      const r = 9 + abre * 9;
      ctx.save();
      ctx.translate(punta.x, punta.y);
      ctx.rotate(Math.sin(s * 1.4) * 0.06);
      // Los sépalos, verdes, por debajo.
      ctx.fillStyle = oscuro ? "#4FA34A" : "#3D7F33";
      for (const lado of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(lado * r * 0.6, -r * 0.1, lado * r * (0.9 + abre * 0.3), r * 0.25);
        ctx.quadraticCurveTo(lado * r * 0.4, r * 0.1, 0, 0);
        ctx.fill();
      }
      // El capullo del centro, el más oscuro.
      ctx.fillStyle = rojo(2);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.2);
      ctx.bezierCurveTo(-r * 0.55, -r * 0.6, -r * 0.25, -r * 1.45, 0, -r * 1.5);
      ctx.bezierCurveTo(r * 0.25, -r * 1.45, r * 0.55, -r * 0.6, 0, -r * 0.2);
      ctx.fill();
      // Los de los lados: se van separando del capullo según se abre.
      ctx.fillStyle = rojo(1);
      for (const lado of [-1, 1]) {
        ctx.save();
        ctx.rotate(lado * (0.12 + abre * 0.35));
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.15);
        ctx.bezierCurveTo(lado * r * 0.95, -r * 0.3, lado * r * 0.85, -r * 1.25, lado * r * 0.15, -r * 1.35);
        ctx.bezierCurveTo(lado * r * 0.45, -r * 0.9, lado * r * 0.35, -r * 0.45, 0, -r * 0.15);
        ctx.fill();
        ctx.restore();
      }
      // El de delante, como una copa, con el borde un poco vuelto.
      ctx.fillStyle = rojo(0);
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, -r * 0.85);
      ctx.quadraticCurveTo(-r * 0.85, -r * 0.05, 0, 0);
      ctx.quadraticCurveTo(r * 0.85, -r * 0.05, r * 0.78, -r * 0.85);
      ctx.quadraticCurveTo(r * 0.4, -r * (0.55 + abre * 0.2), 0, -r * 0.72);
      ctx.quadraticCurveTo(-r * 0.4, -r * (0.55 + abre * 0.2), -r * 0.78, -r * 0.85);
      ctx.fill();
      // El brillo del borde, que le da volumen.
      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r * 0.8);
      ctx.quadraticCurveTo(0, -r * (0.55 + abre * 0.2), r * 0.6, -r * 0.8);
      ctx.stroke();
      ctx.restore();
    }
    // Y la bandera, en una cinta atada al tallo.
    if (hojas > 0.5) {
      const y = suelo - largoTallo * 0.2;
      ctx.globalAlpha = total * (hojas - 0.5) * 2;
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = k % 2 ? "#C8102E" : "#FCDD09";
        ctx.fillRect(xRosa - 8, y + k * 2, 16, 2);
      }
      ctx.globalAlpha = total;
    }
    for (const p of petalos) {
      p.y += p.v * dt;
      p.giro += p.vgiro * dt;
      if (p.y > suelo) continue;
      const x = p.x + Math.sin(s * 1.2 + p.fase) * p.deriva;
      ctx.save();
      ctx.translate(x, p.y);
      ctx.rotate(p.giro);
      ctx.scale(0.3 + 0.7 * Math.abs(Math.cos(s * p.volteo + p.fase)), 1);
      ctx.fillStyle = rojo(p.tono % 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.1, p.r * 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (t < SANT_JORDI_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

const NOWRUZ_MS = 14000;
const NOWRUZ_BROTES = 34;
const JACINTO_CAMPANITAS = 9;
const NOWRUZ_CLICS_MS = 11500;

function ponerHaftSin() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const suelo = alto - 12;
  const xSabzeh = ancho * 0.22;
  const xPecera = ancho * 0.52;
  const xJacinto = ancho * 0.8;
  const radioPecera = 28;
  const brotes = crearBrotes(NOWRUZ_BROTES, 40);
  const burbujas = [];
  let vuelta = Math.random() * Math.PI * 2;
  let susto = 0;
  const empieza = performance.now();
  // Cada clic asusta al pez: da un acelerón y suelta burbujas. No corta el clic.
  const pulsar = () => {
    if (performance.now() - empieza > NOWRUZ_CLICS_MS) return;
    susto = 1;
    for (let k = 0; k < 5; k++) burbujas.push({ x: 0, y: 0, edad: -k * 0.12, r: 1.2 + Math.random() * 1.8, deriva: (Math.random() - 0.5) * 6, sale: null });
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const saludo = document.createElement("span");
  saludo.className = "nowruz__saludo";
  saludo.setAttribute("aria-hidden", "true");
  const persa = document.createElement("span");
  persa.className = "nowruz__persa";
  persa.lang = "fa";
  persa.dir = "rtl";
  persa.textContent = "نوروز مبارک";
  saludo.append(tr("nowruz.saludo"), persa);
  document.body.append(saludo);
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    susto = Math.max(0, susto - dt * 0.9);
    vuelta += dt * (0.9 + susto * 4);
    const total = Math.min(1, s / 0.6) * Math.max(0, Math.min(1, (NOWRUZ_MS - t) / 1500));
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = total;
    // El sabzeh: el plato, los brotes y la cinta roja atada alrededor.
    ctx.lineCap = "round";
    for (const b of brotes) {
      const h = b.alto * crecerBrote(b, s);
      if (h < 1) continue;
      ctx.strokeStyle = b.dx > 0 ? (oscuro ? "#7BD16A" : "#5BAE45") : oscuro ? "#9BE27F" : "#74C255";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(xSabzeh + b.dx, suelo - 10);
      ctx.quadraticCurveTo(xSabzeh + b.dx, suelo - 10 - h * 0.6, xSabzeh + b.dx + b.curva * (h / b.alto) + Math.sin(s * 1.5 + b.dx) * 0.8, suelo - 10 - h);
      ctx.stroke();
    }
    ctx.fillStyle = oscuro ? "#D8CBB4" : "#F4EEE2";
    ctx.strokeStyle = oscuro ? "rgba(0, 0, 0, 0.3)" : "rgba(120, 95, 60, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(xSabzeh, suelo - 6, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C8102E";
    ctx.fillRect(xSabzeh - 24, suelo - 11, 48, 3);
    ctx.beginPath();
    ctx.moveTo(xSabzeh + 2, suelo - 10);
    ctx.lineTo(xSabzeh + 9, suelo - 2);
    ctx.lineTo(xSabzeh + 5, suelo - 1);
    ctx.lineTo(xSabzeh, suelo - 8);
    ctx.lineTo(xSabzeh - 5, suelo - 1);
    ctx.lineTo(xSabzeh - 9, suelo - 2);
    ctx.fill();
    // La pecera: el agua, el pez y el cristal con su brillo.
    const yPecera = suelo - radioPecera;
    ctx.save();
    ctx.beginPath();
    ctx.arc(xPecera, yPecera, radioPecera, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = oscuro ? "rgba(90, 160, 230, 0.28)" : "rgba(120, 180, 235, 0.3)";
    ctx.fillRect(xPecera - radioPecera, yPecera - radioPecera * 0.45, radioPecera * 2, radioPecera * 2);
    const pez = nadarPez(vuelta, radioPecera);
    ctx.save();
    ctx.translate(xPecera + pez.x, yPecera + 6 + pez.y);
    ctx.scale(pez.mira, 1);
    const cola = Math.sin(s * (8 + susto * 14)) * 3;
    ctx.fillStyle = "#F26A1B";
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(-13, -4 + cola);
    ctx.lineTo(-13, 4 + cola);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FF8A2A";
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#222";
    ctx.beginPath();
    ctx.arc(4.5, -1, 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    for (const b of burbujas) {
      b.edad += dt;
      if (b.edad < 0 || b.edad > 1.4) continue;
      // Salen de donde está el pez en ese momento, no de donde estaba al pulsar.
      b.sale ??= { x: xPecera + pez.x + pez.mira * 8, y: yPecera + 6 + pez.y };
      ctx.strokeStyle = oscuro ? "rgba(220, 240, 255, 0.8)" : "rgba(60, 120, 190, 0.7)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(b.sale.x + Math.sin(b.edad * 6) * 1.5 + b.deriva * b.edad, b.sale.y - b.edad * 24, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = oscuro ? "rgba(220, 235, 255, 0.55)" : "rgba(90, 130, 170, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(xPecera, yPecera, radioPecera, -Math.PI * 0.38, Math.PI * 1.38);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(xPecera, yPecera, radioPecera - 5, Math.PI * 1.1, Math.PI * 1.35);
    ctx.stroke();
    // El jacinto: las hojas, el tallo y las campanitas moradas de abajo arriba.
    ctx.fillStyle = oscuro ? "#4FA34A" : "#3D7F33";
    for (const lado of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(xJacinto, suelo);
      ctx.quadraticCurveTo(xJacinto + lado * 12, suelo - 18, xJacinto + lado * 6, suelo - 34);
      ctx.quadraticCurveTo(xJacinto + lado * 4, suelo - 16, xJacinto, suelo);
      ctx.fill();
    }
    const alzado = frenando(s / 1.2);
    const altoTallo = 30 * alzado;
    ctx.strokeStyle = oscuro ? "#4FA34A" : "#3D7F33";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xJacinto, suelo);
    ctx.lineTo(xJacinto, suelo - 14 - altoTallo);
    ctx.stroke();
    for (let i = 0; i < JACINTO_CAMPANITAS; i++) {
      const a = abreCampanita(i, s);
      if (a <= 0) continue;
      const y = suelo - 14 - (altoTallo * i) / (JACINTO_CAMPANITAS - 1);
      const lado = i % 2 ? 1 : -1;
      ctx.fillStyle = oscuro ? (i % 3 ? "#B38CFF" : "#9F70F5") : i % 3 ? "#8A5CD6" : "#7444C2";
      ctx.beginPath();
      ctx.ellipse(xJacinto + lado * 4 * a, y, 3.8 * a, 3 * a, lado * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (t < NOWRUZ_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo.remove();
    }
  };
  requestAnimationFrame(paso);
}

const MENORA_MS = 15000;
// Cuándo prende el shamash y lo que tarda en pasar de una vela a la siguiente.
const SHAMASH_S = 0.9;
const VELA_CADA_S = 0.55;
const MENORA_CLICS_MS = 12500;

function encenderMenora(noche) {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const oro = oscuro ? "#E8B75C" : "#B8862B";
  const x0 = ancho / 2;
  const suelo = alto - 14;
  const yBrazos = suelo - 46;
  // Cuatro a cada lado y el shamash en medio, más alto.
  const xVela = (k) => (k < 4 ? x0 - (4 - k) * 19 - 4 : x0 + (k - 3) * 19 + 4);
  const velas = velasJanuca(noche);
  let soplo = 0;
  let saludo = null;
  const empieza = performance.now();
  // Cada clic es un soplo: las llamas se tumban y tiemblan, pero no se apagan.
  const pulsar = () => {
    if (performance.now() - empieza <= MENORA_CLICS_MS) soplo = 1;
  };
  document.addEventListener("pointerdown", pulsar, { passive: true });
  const llama = (x, y, desde, s, k) => {
    const p = Math.min(1, (s - desde) / 0.35);
    if (p <= 0) return;
    const tiembla = 1 + Math.sin(s * 13 + k * 1.7) * 0.08 + Math.sin(s * 21 + k) * 0.05;
    const tumba = soplo * Math.sin(s * 9 + k) * 0.5 + soplo * 0.35;
    const h = 11 * p * tiembla * (1 - soplo * 0.25);
    const halo = ctx.createRadialGradient(x, y - h * 0.5, 0, x, y - h * 0.5, 16 * p);
    halo.addColorStop(0, oscuro ? "rgba(255, 200, 90, 0.55)" : "rgba(255, 180, 60, 0.4)");
    halo.addColorStop(1, "rgba(255, 180, 60, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y - h * 0.5, 16 * p, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tumba);
    const fuego = ctx.createLinearGradient(0, 0, 0, -h);
    fuego.addColorStop(0, "#FFF4C2");
    fuego.addColorStop(0.5, "#FFC23D");
    fuego.addColorStop(1, "#FF7A1A");
    ctx.fillStyle = fuego;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-4, -h * 0.3, -2, -h * 0.75, 0, -h);
    ctx.bezierCurveTo(2, -h * 0.75, 4, -h * 0.3, 0, 0);
    ctx.fill();
    ctx.restore();
  };
  const vela = (x, yTaza, altoVela, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x - 2.5, yTaza - altoVela, 5, altoVela);
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.fillRect(x - 2.5, yTaza - altoVela, 1.5, altoVela);
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, yTaza - altoVela);
    ctx.lineTo(x, yTaza - altoVela - 2);
    ctx.stroke();
    return yTaza - altoVela - 2;
  };
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const s = t / 1000;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    soplo = Math.max(0, soplo - dt * 1.1);
    const total = Math.min(1, s / 0.6) * Math.max(0, Math.min(1, (MENORA_MS - t) / 1500));
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = total;
    // La menorá: el pie, el tronco y los brazos en arco de cada pareja.
    ctx.strokeStyle = oro;
    ctx.fillStyle = oro;
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x0, suelo, 22, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x0, suelo);
    ctx.lineTo(x0, yBrazos - 14);
    ctx.stroke();
    // El de fuera baja hasta casi el pie y los de dentro, menos: la curva de
    // Bézier llega a tres cuartos de su control.
    const hondo = (suelo - 10 - yBrazos) / 0.75;
    for (let k = 0; k < 4; k++) {
      const izquierda = xVela(k);
      const derecha = xVela(7 - k);
      const baja = hondo * ((derecha - izquierda) / (xVela(7) - xVela(0)));
      ctx.beginPath();
      ctx.moveTo(izquierda, yBrazos);
      ctx.bezierCurveTo(izquierda, yBrazos + baja, derecha, yBrazos + baja, derecha, yBrazos);
      ctx.stroke();
    }
    // Las tazas, todas, aunque esa noche no lleven vela.
    for (let k = 0; k < 8; k++) ctx.fillRect(xVela(k) - 4, yBrazos - 3, 8, 3);
    ctx.fillRect(x0 - 4, yBrazos - 17, 8, 3);
    // El shamash, que enciende a las demás, y las velas de esa noche, blancas y azules.
    const mecha = vela(x0, yBrazos - 17, 18, oscuro ? "#F2F2F2" : "#FFFFFF");
    llama(x0, mecha, SHAMASH_S, s, 9);
    velas.forEach((k, i) => {
      const y = vela(xVela(k), yBrazos - 3, 16, k % 2 ? "#3B6FD8" : oscuro ? "#E6ECFF" : "#F4F6FF");
      llama(xVela(k), y, SHAMASH_S + 0.6 + i * VELA_CADA_S, s, k);
    });
    if (!saludo && s > SHAMASH_S + 0.6 + velas.length * VELA_CADA_S) {
      saludo = document.createElement("span");
      saludo.className = "januca__saludo";
      saludo.setAttribute("aria-hidden", "true");
      const hebreo = document.createElement("span");
      hebreo.className = "januca__hebreo";
      hebreo.lang = "he";
      hebreo.dir = "rtl";
      hebreo.textContent = "חג חנוכה שמח";
      saludo.append(tr("januca.saludo", { noche, total: JANUCA_NOCHES }), hebreo);
      document.body.append(saludo);
    }
    if (t < MENORA_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointerdown", pulsar);
      lienzo.remove();
      saludo?.remove();
    }
  };
  requestAnimationFrame(paso);
}

const FAROLILLOS = 6;
const FAROLILLOS_MS = 12000;

// Las serpentinas son SVG: así se desenrollan, con el trazo dibujándose de
// arriba abajo. El confeti cae por todo el popup mientras tanto.
// Diwali: las diyas abajo, de barro con su llama, y chispitas que suben de
// cada una. La llama tiembla a su ritmo; el saludo sale cuando ya arden todas.
const DIWALI_MS = 11000;
const CHISPAS_DIYA = 3;

function encenderDiyas() {
  const caja = document.createElement("div");
  caja.className = "diwali";
  caja.setAttribute("aria-hidden", "true");
  const diyas = crearDiyas(innerWidth);
  for (const d of diyas) {
    const diya = document.createElement("span");
    diya.className = "diya";
    diya.style.left = `${d.x.toFixed(1)}px`;
    diya.style.setProperty("--tam", `${d.tam.toFixed(1)}px`);
    diya.style.setProperty("--enciende", `${d.enciende.toFixed(0)}ms`);
    diya.style.setProperty("--tiembla", `${d.tiembla.toFixed(2)}s`);
    const llama = document.createElement("span");
    llama.className = "diya__llama";
    const barro = document.createElement("span");
    barro.className = "diya__barro";
    diya.append(llama, barro);
    for (let i = 0; i < CHISPAS_DIYA; i += 1) {
      const chispa = document.createElement("span");
      chispa.className = "diya__chispa";
      chispa.style.setProperty("--x", `${((Math.random() - 0.5) * 26).toFixed(0)}px`);
      chispa.style.setProperty("--espera", `${(d.enciende + 600 + Math.random() * 2400).toFixed(0)}ms`);
      chispa.style.setProperty("--sube", `${(1.6 + Math.random() * 1.4).toFixed(2)}s`);
      diya.append(chispa);
    }
    caja.append(diya);
  }
  const saludo = document.createElement("span");
  saludo.className = "diwali__saludo";
  saludo.textContent = `🪔 ${tr("diwali.feliz")}`;
  saludo.style.setProperty("--espera", `${Math.max(...diyas.map((d) => d.enciende)) + 700}ms`);
  caja.append(saludo);
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-va");
    setTimeout(() => caja.remove(), 900);
  }, DIWALI_MS);
}

// Día de Muertos: la tira de papel picado baja de arriba bandera a bandera y
// se mece; los pétalos de caléndula caen por detrás.
const CALENDULAS = 40;
const MUERTOS_MS = 11000;

function colgarPapelPicado() {
  const caja = document.createElement("div");
  caja.className = "muertos";
  caja.setAttribute("aria-hidden", "true");
  const svgNs = "http://www.w3.org/2000/svg";
  const ancho = innerWidth;
  const tira = crearPapelPicado(ancho);
  const cuerda = document.createElementNS(svgNs, "svg");
  cuerda.setAttribute("class", "muertos__cuerda");
  cuerda.setAttribute("viewBox", `0 0 ${ancho} 24`);
  const linea = document.createElementNS(svgNs, "path");
  linea.setAttribute("d", `M0 6Q${ancho / 2} 26 ${ancho} 6`);
  cuerda.append(linea);
  caja.append(cuerda);
  const lado = Math.min(34, ancho / tira.length - 4);
  for (const b of tira) {
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("class", "picado");
    svg.setAttribute("viewBox", "0 0 30 36");
    svg.style.left = `${(b.x - lado / 2).toFixed(1)}px`;
    svg.style.top = `${(6 + b.caida).toFixed(1)}px`;
    svg.style.width = `${lado.toFixed(1)}px`;
    svg.style.setProperty("--tono", `var(--viaje-${b.tono})`);
    svg.style.setProperty("--baja", `${b.baja.toFixed(0)}ms`);
    svg.style.setProperty("--periodo", `${b.periodo.toFixed(2)}s`);
    const papel = document.createElementNS(svgNs, "path");
    papel.setAttribute("d", banderaPicada(b.patron));
    papel.setAttribute("fill-rule", "evenodd");
    svg.append(papel);
    caja.append(svg);
  }
  for (const p of crearCalendulas(CALENDULAS, ancho)) {
    const petalo = document.createElement("span");
    petalo.className = `calendula is-${p.tono}`;
    petalo.style.left = `${p.x.toFixed(1)}px`;
    petalo.style.setProperty("--tam", `${p.tam.toFixed(1)}px`);
    petalo.style.setProperty("--cae", `${p.cae.toFixed(2)}s`);
    petalo.style.setProperty("--espera", `${p.espera.toFixed(2)}s`);
    petalo.style.setProperty("--vaiven", `${p.vaiven.toFixed(0)}px`);
    petalo.style.setProperty("--giro", `${p.giro.toFixed(0)}deg`);
    caja.append(petalo);
  }
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-va");
    setTimeout(() => caja.remove(), 900);
  }, MUERTOS_MS);
}

const SERPENTINAS = 7;
const CONFETI_CARNAVAL = 56;
const CARNAVAL_MS = 10000;

function celebrarCarnaval() {
  const caja = document.createElement("div");
  caja.className = "carnaval";
  caja.setAttribute("aria-hidden", "true");
  const svgNs = "http://www.w3.org/2000/svg";
  for (const s of crearSerpentinas(SERPENTINAS, innerWidth)) {
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("class", "serpentina");
    const holgura = s.radio * 2 + 4;
    svg.setAttribute("viewBox", `${-holgura} -2 ${holgura * 2} ${s.largo + holgura * 2}`);
    svg.style.left = `${(s.x - holgura).toFixed(1)}px`;
    svg.style.width = `${holgura * 2}px`;
    svg.style.height = `${(s.largo + holgura * 2).toFixed(0)}px`;
    svg.style.setProperty("--tono", `var(--viaje-${s.tono})`);
    svg.style.setProperty("--baja", `${s.baja.toFixed(0)}ms`);
    svg.style.setProperty("--periodo", `${s.periodo.toFixed(2)}s`);
    const camino = document.createElementNS(svgNs, "path");
    camino.setAttribute("d", rizoSerpentina(s.largo, { vueltas: s.vueltas, radio: s.radio }));
    camino.setAttribute("pathLength", "1");
    svg.append(camino);
    caja.append(svg);
  }
  for (const c of crearConfetiCarnaval(CONFETI_CARNAVAL, innerWidth)) {
    const trozo = document.createElement("span");
    trozo.className = c.tira ? "carnaval__confeti is-tira" : "carnaval__confeti";
    trozo.style.left = `${c.x.toFixed(1)}px`;
    trozo.style.setProperty("--tam", `${c.tam.toFixed(1)}px`);
    trozo.style.setProperty("--tono", `var(--viaje-${c.tono})`);
    trozo.style.setProperty("--cae", `${c.cae.toFixed(2)}s`);
    trozo.style.setProperty("--espera", `${c.espera.toFixed(2)}s`);
    trozo.style.setProperty("--vaiven", `${c.vaiven.toFixed(0)}px`);
    trozo.style.setProperty("--giro", `${c.giro.toFixed(0)}deg`);
    caja.append(trozo);
  }
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-va");
    setTimeout(() => caja.remove(), 900);
  }, CARNAVAL_MS);
}

function colgarFarolillos() {
  const caja = document.createElement("div");
  caja.className = "farolillos";
  caja.setAttribute("aria-hidden", "true");
  for (const f of crearFarolillos(FAROLILLOS, innerWidth)) {
    const farol = document.createElement("span");
    farol.className = "farolillo";
    farol.style.left = `${f.x.toFixed(1)}px`;
    farol.style.setProperty("--cuerda", `${f.cuerda.toFixed(0)}px`);
    farol.style.setProperty("--tam", `${f.tam.toFixed(1)}px`);
    farol.style.setProperty("--periodo", `${f.periodo.toFixed(2)}s`);
    farol.style.setProperty("--amplitud", `${f.amplitud.toFixed(1)}deg`);
    farol.style.setProperty("--baja", `${f.baja.toFixed(0)}ms`);
    const cuerpo = document.createElement("span");
    cuerpo.className = "farolillo__cuerpo";
    const borla = document.createElement("span");
    borla.className = "farolillo__borla";
    farol.append(cuerpo, borla);
    caja.append(farol);
  }
  const saludo = document.createElement("span");
  saludo.className = "farolillos__saludo";
  saludo.textContent = saludoChino(Number(hoy().slice(0, 4)));
  caja.append(saludo);
  document.body.append(caja);
  setTimeout(() => {
    caja.classList.add("is-sube");
    setTimeout(() => caja.remove(), 900);
  }, FAROLILLOS_MS);
}

// [delanteras, traseras, la punta y las venas]. La de la col es blanca, y en
// claro lleva un borde para que no se pierda en el crema.
const MARIPOSA_COLORES = [
  ["#E8892F", "#D9731E", "#2A2018"],
  ["#F2D04B", "#E6C23A", "#8A7420"],
  ["#6FA8E8", "#5A93D6", "#2D4A78"],
  ["#F4F0E4", "#E9E3D0", "#2A2A2A"],
];
const MARIPOSAS = 7;
const MARIPOSAS_POSADAS = 2;
const MARIPOSAS_MS = 12000;
// Si te acercas a una posada, se va.
const MARIPOSA_SUSTO = 55;

function soltarMariposas() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const tarjetas = [...document.querySelectorAll(".field__caja, .result, .pair")]
    .map((n) => n.getBoundingClientRect())
    .filter((r) => r.width > 80 && r.top > 40 && r.top < alto - 40);
  const bichos = crearMariposas(MARIPOSAS, ancho, alto);
  bichos.slice(0, MARIPOSAS_POSADAS).forEach((m, i) => {
    const r = tarjetas[i % Math.max(tarjetas.length, 1)];
    if (r) m.posa = { x: r.left + 30 + Math.random() * (r.width - 60), y: r.top - m.tam * 0.5 };
  });
  let raton = null;
  const mover = (event) => {
    raton = { x: event.clientX, y: event.clientY };
  };
  document.addEventListener("pointermove", mover, { passive: true });
  const pintar = (x, y, m, abre, giro) => {
    const t = m.tam;
    const [delante, detras, punta] = MARIPOSA_COLORES[m.tono];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(giro);
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = !oscuro && m.tono === 3 ? "rgba(60, 55, 45, 0.45)" : "rgba(0, 0, 0, 0.18)";
    for (const lado of [-1, 1]) {
      ctx.save();
      // De frente se ven enteras; al cerrarlas, de canto, se quedan en nada.
      ctx.scale(lado * (0.12 + 0.88 * abre), 1);
      ctx.fillStyle = detras;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(t * 0.7, 0, t * 0.95, t * 0.7, t * 0.5, t * 0.95);
      ctx.bezierCurveTo(t * 0.25, t * 1.02, 0, t * 0.6, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = delante;
      ctx.beginPath();
      ctx.moveTo(0, -t * 0.05);
      ctx.bezierCurveTo(t * 0.4, -t * 1.3, t * 1.35, -t * 1.2, t * 1.15, -t * 0.25);
      ctx.bezierCurveTo(t * 0.95, t * 0.08, t * 0.35, t * 0.1, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = punta;
      ctx.beginPath();
      ctx.arc(t * 0.98, -t * 0.72, t * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = oscuro ? "#1A1612" : "#2A231C";
    ctx.beginPath();
    ctx.ellipse(0, t * 0.15, t * 0.11, t * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle;
    ctx.beginPath();
    ctx.moveTo(-t * 0.05, -t * 0.4);
    ctx.quadraticCurveTo(-t * 0.15, -t * 0.85, -t * 0.32, -t * 1.0);
    ctx.moveTo(t * 0.05, -t * 0.4);
    ctx.quadraticCurveTo(t * 0.15, -t * 0.85, t * 0.32, -t * 1.0);
    ctx.stroke();
    ctx.restore();
  };
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    ctx.clearRect(0, 0, ancho, alto);
    const vida = Math.max(0, Math.min(1, (MARIPOSAS_MS - t) / 1200));
    ctx.globalAlpha = vida;
    for (const m of bichos) {
      const s = (t - m.sale) / 1000;
      if (s < 0) continue;
      const v = vueloMariposa(m, s);
      if (v.posada && raton && Math.hypot(raton.x - v.x, raton.y - v.y) < MARIPOSA_SUSTO) m.quieta = s - m.llega;
      // Volando va de lado según hacia dónde tira; posada, recta.
      const giro = v.posada ? 0 : v.rumbo * 0.35 + Math.sin(s * m.ritmo * 2 + m.fase) * 0.12;
      pintar(v.x, v.y, m, alasMariposa(s, m, v.posada), giro);
    }
    if (t < MARIPOSAS_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", mover);
      lienzo.remove();
    }
  };
  requestAnimationFrame(paso);
}

function soltarVilanos() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  // Blancos sobre el oscuro; en claro, de un gris tostado que se vea en el crema.
  const pelo = oscuro ? "rgba(245, 242, 232, 0.62)" : "rgba(110, 96, 72, 0.5)";
  const semilla = oscuro ? "#C9B48A" : "#7A6440";
  const vilanos = crearVilanos(VILANOS, ancho, alto).map((v) => ({ ...v, px: v.x, py: v.y, ex: 0, ey: 0 }));
  let raton = null;
  const mover = (event) => {
    raton = { x: event.clientX, y: event.clientY };
  };
  const salir = () => {
    raton = null;
  };
  document.addEventListener("pointermove", mover, { passive: true });
  document.addEventListener("pointerleave", salir);
  const empieza = performance.now();
  let antes = empieza;
  const paso = (ahora) => {
    const t = ahora - empieza;
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    const s = t / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    const vida = Math.max(0, Math.min(t / 900, 1, (VILANOS_MS - t) / 1500));
    for (const v of vilanos) {
      const { fx, fy } = soplido(v.px, v.py, raton);
      v.ex = (v.ex + fx * dt) * Math.exp(-VILANO_FRENO * dt);
      v.ey = (v.ey + fy * dt) * Math.exp(-VILANO_FRENO * dt);
      v.px += (v.v + v.ex) * dt;
      v.py += (v.sube + v.ey) * dt;
      const x = v.px;
      const y = v.py + Math.sin(s * v.ritmo + v.fase) * v.vaiven;
      // Se inclina hacia donde va: cuanto más deprisa, más.
      const giro = Math.sin(s * v.ritmo * 1.3 + v.fase) * v.cabeceo + Math.max(-0.6, Math.min(0.6, v.ex / 300));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(giro);
      ctx.globalAlpha = vida;
      ctx.strokeStyle = pelo;
      ctx.lineWidth = 0.5;
      // El paraguas: pelillos en abanico hacia arriba, cada uno con su puntita.
      ctx.beginPath();
      for (let i = 0; i < v.rayos; i += 1) {
        const a = ABANICO_VILANO * ((i + 0.5) / v.rayos - 0.5) - Math.PI / 2;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * v.r, Math.sin(a) * v.r);
      }
      ctx.moveTo(0, 0);
      ctx.lineTo(0, v.r * 2.6);
      ctx.stroke();
      ctx.fillStyle = pelo;
      for (let i = 0; i < v.rayos; i += 1) {
        const a = ABANICO_VILANO * ((i + 0.5) / v.rayos - 0.5) - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * v.r, Math.sin(a) * v.r, 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = semilla;
      ctx.beginPath();
      ctx.ellipse(0, v.r * 2.6 + 2, 0.8, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (t < VILANOS_MS && !document.hidden) requestAnimationFrame(paso);
    else {
      document.removeEventListener("pointermove", mover);
      document.removeEventListener("pointerleave", salir);
      lienzo.remove();
    }
  };
  requestAnimationFrame(paso);
}

// Las fugaces cruzan el cielo de noche mientras tienes el popup abierto. Se
// mira cada vez si sigue siendo de noche allí, que cambiar de divisa cambia el cielo.
function programarFugaz(primera = false) {
  const f = estrellaFugaz(innerWidth, innerHeight, primera);
  setTimeout(() => {
    lanzarFugaz(f);
    programarFugaz();
  }, f.espera);
}

function lanzarFugaz(f) {
  const { tema, cielo } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  if (cielo !== "noche" || !oscuro || sinMovimiento.matches || document.hidden) return;
  const estrella = document.createElement("span");
  estrella.className = "fugaz";
  estrella.setAttribute("aria-hidden", "true");
  for (const [clave, valor] of Object.entries({ x: `${f.x}px`, y: `${f.y}px`, angulo: `${f.angulo}deg`, largo: `${f.largo}px`, recorre: `${f.recorre}px`, dura: `${f.dura}ms` })) {
    estrella.style.setProperty(`--${clave}`, valor);
  }
  estrella.addEventListener("animationend", () => estrella.remove(), { once: true });
  document.body.append(estrella);
}

// Halloween: una luna naranja que sale en la esquina y murciélagos que la
// cruzan aleteando. La luna, medio transparente: está encima de la cabecera. En oscuro van negros con el borde morado, que si no se perderían.
const MURCIELAGOS = 8;
const MURCIELAGOS_MS = 7000;

// Cuelga de arriba, se enciende de izquierda a derecha, parpadea un rato y sube.
// Es SVG y no canvas: las bombillas parpadean solas con CSS.
const GUIRNALDA_MS = 11000;

function colgarGuirnalda() {
  const ns = "http://www.w3.org/2000/svg";
  const ancho = innerWidth;
  const { camino, bombillas } = guirnalda(ancho, { festones: ancho > 500 ? 4 : 3 });
  const svg = document.createElementNS(ns, "svg");
  svg.classList.add("guirnalda");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", `0 -2 ${ancho} 34`);
  svg.setAttribute("width", ancho);
  svg.setAttribute("height", 36);
  const cable = document.createElementNS(ns, "path");
  cable.classList.add("guirnalda__cable");
  cable.setAttribute("d", camino);
  svg.append(cable);
  for (const b of bombillas) {
    const g = document.createElementNS(ns, "g");
    g.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(b.giro / 2).toFixed(1)})`);
    const luz = document.createElementNS(ns, "g");
    luz.classList.add("guirnalda__luz");
    luz.style.setProperty("--tono", `var(--viaje-${b.tono})`);
    luz.style.setProperty("--enciende", `${b.enciende}ms`);
    luz.style.setProperty("--ritmo", `${b.ritmo}s`);
    const casquillo = document.createElementNS(ns, "rect");
    casquillo.classList.add("guirnalda__casquillo");
    Object.entries({ x: -2, y: 0, width: 4, height: 3.5, rx: 0.8 }).forEach(([k, v]) => casquillo.setAttribute(k, v));
    const bombilla = document.createElementNS(ns, "path");
    bombilla.classList.add("guirnalda__bombilla");
    // Una gota boca abajo, más gorda abajo, como las de toda la vida.
    bombilla.setAttribute("d", "M-2 3.5C-2.2 6-4 8-4 10.5a4 4 0 0 0 8 0C4 8 2.2 6 2 3.5z");
    luz.append(casquillo, bombilla);
    g.append(luz);
    svg.append(g);
  }
  document.body.append(svg);
  setTimeout(() => {
    svg.classList.add("is-sube");
    svg.addEventListener("animationend", () => svg.remove(), { once: true });
  }, GUIRNALDA_MS);
}

function soltarMurcielagos() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const { tema } = document.documentElement.dataset;
  const oscuro = tema === "oscuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  const cuerpo = oscuro ? "#0E0A14" : "#2A2230";
  const borde = oscuro ? "rgba(167, 139, 250, 0.55)" : "rgba(42, 34, 48, 0)";
  const luna = { x: ancho * 0.78, y: alto * 0.16, r: Math.min(ancho, alto) * 0.13 };
  const bichos = crearMurcielagos(MURCIELAGOS, ancho, alto);
  const pintarBicho = (x, y, m, ala) => {
    const t = m.tam;
    ctx.save();
    ctx.translate(x, y);
    // Mirando hacia donde vuela.
    if (m.v < 0) ctx.scale(-1, 1);
    ctx.fillStyle = cuerpo;
    ctx.strokeStyle = borde;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (const lado of [-1, 1]) {
      // El ala: de la espalda a la punta, y vuelta por abajo haciendo ondas.
      const punta = { x: lado * t * 1.7, y: -ala * t * 0.9 };
      ctx.moveTo(lado * t * 0.25, -t * 0.15);
      ctx.quadraticCurveTo(lado * t * 0.9, -t * 0.2 - ala * t * 0.9, punta.x, punta.y);
      const pasos = 3;
      for (let i = 1; i <= pasos; i += 1) {
        const k = 1 - i / pasos;
        const fin = { x: lado * t * (0.25 + 1.45 * k), y: punta.y * k + t * 0.15 * (1 - k) };
        const medio = { x: (fin.x + lado * t * (0.25 + 1.45 * (k + 1 / pasos))) / 2, y: fin.y - t * 0.12 };
        ctx.quadraticCurveTo(medio.x, medio.y + t * 0.32, fin.x, fin.y);
      }
    }
    ctx.fill();
    ctx.stroke();
    // El cuerpo y las orejas.
    ctx.beginPath();
    ctx.ellipse(0, 0, t * 0.28, t * 0.42, 0, 0, Math.PI * 2);
    ctx.moveTo(-t * 0.2, -t * 0.3);
    ctx.lineTo(-t * 0.14, -t * 0.62);
    ctx.lineTo(-t * 0.02, -t * 0.36);
    ctx.lineTo(t * 0.02, -t * 0.36);
    ctx.lineTo(t * 0.14, -t * 0.62);
    ctx.lineTo(t * 0.2, -t * 0.3);
    ctx.fill();
    ctx.restore();
  };
  const fin = Math.max(...bichos.map((m) => m.sale)) + (ancho + 60) / 60 * 1000;
  const dura = Math.min(Math.max(fin, MURCIELAGOS_MS), 12000);
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    ctx.clearRect(0, 0, ancho, alto);
    // La luna sale y se va despacio, con su halo.
    const vida = Math.max(0, Math.min(t / 1200, 1, (dura - t) / 1500));
    const halo = ctx.createRadialGradient(luna.x, luna.y, luna.r * 0.6, luna.x, luna.y, luna.r * 2.4);
    halo.addColorStop(0, `rgba(255, 170, 70, ${0.18 * vida})`);
    halo.addColorStop(1, "rgba(255, 170, 70, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(luna.x - luna.r * 2.4, luna.y - luna.r * 2.4, luna.r * 4.8, luna.r * 4.8);
    const disco = ctx.createRadialGradient(luna.x - luna.r * 0.3, luna.y - luna.r * 0.3, luna.r * 0.1, luna.x, luna.y, luna.r);
    disco.addColorStop(0, `rgba(255, 214, 140, ${0.42 * vida})`);
    disco.addColorStop(1, `rgba(240, 128, 60, ${0.34 * vida})`);
    ctx.fillStyle = disco;
    ctx.beginPath();
    ctx.arc(luna.x, luna.y, luna.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = vida;
    for (const m of bichos) {
      const s = (t - m.sale) / 1000;
      if (s < 0) continue;
      const x = m.x + m.v * s;
      if (x < -60 || x > ancho + 60) continue;
      const y = m.y + Math.sin(s * m.ritmo + m.fase) * m.ola;
      pintarBicho(x, y, m, alaMurcielago(m, s));
    }
    ctx.globalAlpha = 1;
    if (t < dura && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

// Nochevieja y Año Nuevo: cohetes de los colores de los viajes que suben,
// revientan en chispas que caen con su peso y, con el primero, el año que entra.
const FUEGOS_COHETES = 6;
const FUEGOS_CHISPA_MS = 1500;
const FUEGOS_GRAVEDAD = 70;

function lanzarFuegos() {
  const ancho = innerWidth;
  const alto = innerHeight;
  const escala = devicePixelRatio || 1;
  const lienzo = document.createElement("canvas");
  lienzo.className = "nieve";
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  document.body.append(lienzo);
  const ctx = lienzo.getContext("2d");
  ctx.scale(escala, escala);
  const estilo = getComputedStyle(document.documentElement);
  const colores = ["--brass", "--viaje-azul", "--viaje-coral", "--viaje-jade", "--viaje-lila", "--viaje-rosa"]
    .map((v) => estilo.getPropertyValue(v).trim()).filter(Boolean);
  const oscuro = matchMedia("(prefers-color-scheme: dark)").matches;
  const cohetes = crearCohetes(FUEGOS_COHETES, ancho, alto).map((c) => ({ ...c, tono: colores[c.color % colores.length], chispas: chispasDe(c) }));
  const fin = Math.max(...cohetes.map((c) => c.sale + c.sube)) + FUEGOS_CHISPA_MS;
  const primero = Math.min(...cohetes.map((c) => c.sale + c.sube));
  const anio = anioQueEntra(hoy());
  const empieza = performance.now();
  const paso = (ahora) => {
    const t = ahora - empieza;
    ctx.clearRect(0, 0, ancho, alto);
    // En oscuro las chispas se suman y brillan; en claro, con una sombra para que se vean.
    ctx.globalCompositeOperation = oscuro ? "lighter" : "source-over";
    ctx.shadowColor = oscuro ? "transparent" : "rgba(40, 30, 10, 0.35)";
    ctx.shadowBlur = oscuro ? 0 : 2;
    for (const c of cohetes) {
      const vuela = t - c.sale;
      if (vuela < 0) continue;
      ctx.fillStyle = c.tono;
      ctx.strokeStyle = c.tono;
      if (vuela < c.sube) {
        // Sube frenando, con una estela corta.
        const k = vuela / c.sube;
        const y = alto - (alto - c.hasta) * (1 - (1 - k) ** 3);
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.x, y);
        ctx.lineTo(c.x, y + 14);
        ctx.stroke();
        continue;
      }
      const s = (vuela - c.sube) / 1000;
      const vida = (vuela - c.sube) / FUEGOS_CHISPA_MS;
      if (vida >= 1) continue;
      ctx.globalAlpha = (1 - vida) ** 1.5;
      // El rozamiento frena la chispa; la gravedad la va bajando.
      const frena = (1 - Math.exp(-2.2 * s)) / 2.2;
      for (const ch of c.chispas) {
        const x = c.x + ch.vx * frena;
        const y = c.hasta + ch.vy * frena + 0.5 * FUEGOS_GRAVEDAD * s * s;
        ctx.beginPath();
        ctx.arc(x, y, vida < 0.15 ? 2.2 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (t > primero) {
      const k = Math.min((t - primero) / 500, 1, (fin - t) / 600);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = Math.max(k, 0);
      ctx.shadowColor = oscuro ? "rgba(0, 0, 0, 0.6)" : "rgba(255, 255, 255, 0.9)";
      ctx.shadowBlur = 8;
      ctx.fillStyle = colores[0] ?? "#E8B75C";
      ctx.font = `700 ${Math.round(ancho / 11)}px ${estilo.getPropertyValue("--font-ui").trim() || "system-ui"}`;
      ctx.textAlign = "center";
      ctx.fillText(tr("fuegos.feliz", { anio }), ancho / 2, alto * 0.5);
    }
    if (t < fin && !document.hidden) requestAnimationFrame(paso);
    else lienzo.remove();
  };
  requestAnimationFrame(paso);
}

async function pintarRecuerdo() {
  const r = recuerdoDeHoy(todosLosViajes(viajes));
  let visto = null;
  try {
    visto = (await chrome.storage.local.get(RECUERDO_KEY))[RECUERDO_KEY];
  } catch (error) {
    console.warn("No se pudo leer el recuerdo", error);
  }
  el.recuerdo.hidden = !r || visto === hoy();
  if (el.recuerdo.hidden) return;
  const { titulo, detalle } = textoRecuerdo(r);
  el.recuerdoTitulo.textContent = titulo;
  el.recuerdoDetalle.textContent = detalle;
  el.recuerdoDetalle.title = detalle;
  el.recuerdoBandera.textContent = banderaDivisa(r.from) || "🧳";
  const [a, m, d] = r.dia.split("-").map(Number);
  el.recuerdoFecha.textContent = new Date(a, m - 1, d).toLocaleDateString(localeActual(), { day: "numeric", month: "short", year: "2-digit" });
  el.recuerdoAbrir.dataset.viaje = r.viaje;
  el.recuerdoAbrir.setAttribute("aria-label", `${titulo}. ${detalle}. ${tr("recuerdo.abrir")}`);
  restartAnimation(el.recuerdo, "is-entra");
}

function cerrarRecuerdo() {
  try {
    chrome.storage.local.set({ [RECUERDO_KEY]: hoy() });
  } catch (error) {
    console.warn("No se pudo guardar el recuerdo", error);
  }
  if (sinMovimiento.matches) {
    el.recuerdo.hidden = true;
    return;
  }
  el.recuerdo.classList.add("is-saliendo");
  el.recuerdo.addEventListener("animationend", () => {
    el.recuerdo.hidden = true;
    el.recuerdo.classList.remove("is-saliendo");
  }, { once: true });
}

function onQuitarGasto(id, fila, yaFuera = false) {
  const quitar = () => {
    const indice = gastos.findIndex((g) => g.id === id);
    if (indice === -1) return;
    const gasto = gastos[indice];
    gastos = quitarGasto(gastos, id);
    aLaPapelera([gasto]);
    guardarViajes();
    pintarGastos();
    ofrecerDeshacer({ gasto, indice });
    (el.gastosLista.querySelector(".gastos__quitar") ?? el.gastosConcepto).focus();
  };
  if (yaFuera || sinMovimiento.matches) return quitar();
  fila.classList.remove("is-nueva");
  fila.classList.add("is-saliendo");
  fila.addEventListener("animationend", quitar, { once: true });
}

// Arrastrar un gasto: a la izquierda se quita, a la derecha se repite hoy. No empieza hasta que se ve
// claro que vas de lado, que la fila está llena de botones y la lista se
// desplaza en vertical.
const DESLIZAR_ARRANQUE = 8;

// Mantener pulsado un gasto lo levanta, y soltándolo en otro día pasa a ese
// día. A los lados sigue siendo deslizar; moverse antes de tiempo, desplazar.
const COGER_ESPERA = 350;
let gastoCogido = null;

const diaDeGasto = (id) => {
  const gasto = gastos.find((g) => g.id === id);
  return gasto ? isoLocal(new Date(gasto.cuando)) : null;
};

// El día que hay bajo el puntero: su cabecera o cualquiera de sus gastos.
function diaBajoPuntero(x, y) {
  const debajo = document.elementsFromPoint(x, y).find((e) => e.closest?.(".gastos__dia[data-dia], .gastos__fila[data-id]") && !e.closest(".is-cogido"));
  const cabecera = debajo?.closest(".gastos__dia[data-dia]");
  if (cabecera) return cabecera.dataset.dia;
  const fila = debajo?.closest(".gastos__fila[data-id]");
  return fila ? diaDeGasto(fila.dataset.id) : null;
}

function desplazable(nodo) {
  for (let n = nodo.parentElement; n; n = n.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight) return n;
  }
  return document.scrollingElement;
}

function cogerGasto(event) {
  if (event.button !== 0 || !event.isPrimary || gastosElegidos !== null || ordenado || busqueda) return;
  const fila = event.target.closest(".gastos__fila[data-id]");
  if (!fila || event.target.closest("input, textarea, select") || fila.querySelector(".gastos__editar")) return;
  const id = fila.dataset.id;
  const desde = diaDeGasto(id);
  if (!desde || !el.gastosLista.querySelector(".gastos__dia[data-dia]")) return;
  const x0 = event.clientX;
  const y0 = event.clientY;
  const fin = new AbortController();
  const opciones = { signal: fin.signal };
  let caja = null;
  let scroll0 = 0;
  let destino = null;
  let marcado = null;
  let ultimoY = y0;
  let rueda = 0;

  const marcar = (dia) => {
    if (dia === destino) return;
    destino = dia;
    marcado?.classList.remove("is-destino");
    marcado = dia && dia !== desde && dia <= hoy() ? el.gastosLista.querySelector(`.gastos__dia[data-dia="${dia}"]`) : null;
    marcado?.classList.add("is-destino");
  };
  const colocar = () => {
    fila.style.translate = `0 ${ultimoY - y0 + caja.scrollTop - scroll0}px`;
  };
  // Cerca del borde de la lista, la lista baja o sube sola.
  const rodar = () => {
    const r = caja === document.scrollingElement ? { top: 0, bottom: innerHeight } : caja.getBoundingClientRect();
    const borde = 36;
    const v = ultimoY < r.top + borde ? -(r.top + borde - ultimoY) / 3 : ultimoY > r.bottom - borde ? (ultimoY - r.bottom + borde) / 3 : 0;
    if (v) {
      caja.scrollTop += v;
      colocar();
    }
    rueda = requestAnimationFrame(rodar);
  };
  const acabar = (mover) => {
    fin.abort();
    clearTimeout(espera);
    if (!gastoCogido) return;
    cancelAnimationFrame(rueda);
    gastoCogido = null;
    marcado?.classList.remove("is-destino");
    el.gastosLista.classList.remove("is-cogiendo");
    const vuelta = fila.style.translate;
    fila.classList.remove("is-cogido");
    fila.style.removeProperty("translate");
    addEventListener("click", tragarClic, { capture: true, once: true });
    setTimeout(() => removeEventListener("click", tragarClic, true), 0);
    const nuevos = mover && destino ? cambiarDia(gastos, id, destino) : gastos;
    if (nuevos === gastos) {
      if (!sinMovimiento.matches && vuelta) fila.animate([{ translate: vuelta }, { translate: "0 0" }], { duration: 360, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
      return;
    }
    const antes = gastos.find((g) => g.id === id);
    gastos = nuevos;
    guardarViajes();
    pintarGastos();
    ofrecerDeshacer({ editado: { antes, despues: gastos.find((g) => g.id === id) } });
    const ahora = el.gastosLista.querySelector(`.gastos__fila[data-id="${id}"]`);
    if (ahora) restartAnimation(ahora, "is-aterriza");
    const cabecera = el.gastosLista.querySelector(`.gastos__dia[data-dia="${destino}"]`);
    if (cabecera) restartAnimation(cabecera, "is-recibe");
    ahora?.querySelector(".gastos__que")?.focus({ preventScroll: true });
  };

  const espera = setTimeout(() => {
    gastoCogido = id;
    caja = desplazable(fila);
    scroll0 = caja.scrollTop;
    getSelection()?.removeAllRanges();
    if (fila.contains(document.activeElement)) document.activeElement.blur();
    for (const onda of document.querySelectorAll(".onda")) onda.remove();
    fila.setPointerCapture(event.pointerId);
    fila.classList.add("is-cogido");
    el.gastosLista.classList.add("is-cogiendo");
    rueda = requestAnimationFrame(rodar);
  }, COGER_ESPERA);

  addEventListener("pointermove", (e) => {
    if (e.pointerId !== event.pointerId) return;
    if (!gastoCogido) {
      // Si te mueves antes de tiempo es que querías desplazar o deslizar.
      if (Math.hypot(e.clientX - x0, e.clientY - y0) > DESLIZAR_ARRANQUE) acabar(false);
      return;
    }
    ultimoY = e.clientY;
    colocar();
    marcar(diaBajoPuntero(e.clientX, e.clientY));
  }, opciones);
  addEventListener("pointerup", (e) => e.pointerId === event.pointerId && acabar(true), opciones);
  addEventListener("pointercancel", (e) => e.pointerId === event.pointerId && acabar(false), opciones);
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !gastoCogido) return;
    e.preventDefault();
    e.stopPropagation();
    acabar(false);
  }, { ...opciones, capture: true });
}

function empezarDeslizar(event) {
  if (event.button !== 0 || !event.isPrimary || gastosElegidos !== null) return;
  const fila = event.target.closest(".gastos__fila[data-id]");
  if (!fila || event.target.closest("input, textarea, select") || fila.querySelector(".gastos__editar")) return;
  if (!gastos.some((g) => g.id === fila.dataset.id)) return;
  const x0 = event.clientX;
  const y0 = event.clientY;
  const ancho = fila.offsetWidth;
  const repetible = Boolean(fila.querySelector(".gastos__repetir:not(.is-nada)"));
  let tirando = false;
  let dx = 0;
  let ultimo = { x: x0, t: event.timeStamp };
  let velocidad = 0;
  const fin = new AbortController();

  const mover = (e) => {
    if (e.pointerId !== event.pointerId) return;
    dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (!tirando) {
      if (gastoCogido) return fin.abort();
      if (Math.abs(dy) > DESLIZAR_ARRANQUE && Math.abs(dy) > Math.abs(dx)) return fin.abort();
      if (Math.abs(dx) < DESLIZAR_ARRANQUE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      tirando = true;
      fila.setPointerCapture(e.pointerId);
      getSelection()?.removeAllRanges();
      // La onda del clic iría detrás del botón, fuera de la lista.
      for (const onda of document.querySelectorAll(".onda")) onda.remove();
      fila.classList.remove("is-vuelve");
      fila.classList.add("is-tirando");
    }
    // La velocidad, de los últimos movimientos y no de todo el arrastre: es
    // el gesto del final lo que dice si lo has lanzado.
    const dt = e.timeStamp - ultimo.t;
    if (dt > 0) velocidad = 0.6 * ((e.clientX - ultimo.x) / dt) + 0.4 * velocidad;
    ultimo = { x: e.clientX, t: e.timeStamp };
    const { x, progreso } = tirarGasto(dx, ancho, repetible);
    fila.classList.toggle("is-a-repetir", x > 0);
    fila.style.translate = `${x}px 0`;
    fila.style.setProperty("--tirar", progreso.toFixed(3));
    fila.classList.toggle("is-listo", progreso >= 1);
  };

  const soltar = (e) => {
    if (e.pointerId !== event.pointerId) return;
    fin.abort();
    if (!tirando) return;
    // El clic que viene detrás de soltar no tiene que abrir el concepto.
    // Si no llega (has soltado fuera), se quita solo para no tragarse otro.
    addEventListener("click", tragarClic, { capture: true, once: true });
    setTimeout(() => removeEventListener("click", tragarClic, true), 0);
    fila.classList.remove("is-tirando");
    if (e.type === "pointerup" && quitarAlSoltar(dx, ancho, velocidad)) return barrerGasto(fila);
    const repite = repetible && e.type === "pointerup" && repetirAlSoltar(dx, ancho, velocidad);
    fila.classList.remove("is-listo");
    fila.classList.add("is-vuelve");
    fila.style.removeProperty("translate");
    fila.style.removeProperty("--tirar");
    // Fuera al acabar, que su fondo taparía la barra de lo que pesa.
    const volver = () => fila.classList.remove("is-vuelve", "is-a-repetir");
    fila.addEventListener("transitionend", (t) => t.propertyName === "translate" && volver(), { once: true });
    setTimeout(volver, 600);
    if (!repite) return;
    // Que se la vea volver antes de que arriba caiga la nueva.
    const gasto = gastos.find((g) => g.id === fila.dataset.id);
    setTimeout(() => gasto && onRepetirGasto(gasto), sinMovimiento.matches ? 0 : 180);
  };

  addEventListener("pointermove", mover, { signal: fin.signal });
  addEventListener("pointerup", soltar, { signal: fin.signal });
  addEventListener("pointercancel", soltar, { signal: fin.signal });
}

function tragarClic(event) {
  event.stopPropagation();
  event.preventDefault();
}

function barrerGasto(fila) {
  const id = fila.dataset.id;
  if (sinMovimiento.matches) return onQuitarGasto(id, fila, true);
  fila.classList.add("is-barrida");
  fila.style.translate = `${-fila.offsetWidth - 24}px 0`;
  let hecho = false;
  const acabar = () => {
    if (hecho) return;
    hecho = true;
    onQuitarGasto(id, fila, true);
  };
  fila.addEventListener("transitionend", (e) => e.propertyName === "translate" && acabar());
  setTimeout(acabar, 400);
}

// Se quita de verdad en el momento y deshacer lo vuelve a meter. Así, si
// cierras el popup con el aviso puesto, el gasto se queda quitado, que es lo
// que habías pedido. El tiempo lo lleva la barra del CSS, que se para al
// pasar el ratón por encima.
// El aviso va debajo de la lista de la que salió. `devolver` la mete otra vez y
// da su fila, o null si ya no cabe.
function ofrecerSuelto(que, lista, devolver) {
  sueltoQuitado = devolver;
  const caja = el.sueltoDeshacer;
  const yaEstaba = !caja.hidden && caja.previousElementSibling === lista;
  lista.after(caja);
  el.sueltoDeshacerTexto.textContent = tr("suelto.quitado", { que });
  caja.classList.remove("is-saliendo");
  caja.hidden = false;
  restartAnimation(caja, yaEstaba ? "is-otra" : "is-nuevo");
  restartAnimation(el.sueltoDeshacerTiempo);
}

function olvidarSuelto() {
  sueltoQuitado = null;
  const caja = el.sueltoDeshacer;
  if (caja.hidden || caja.classList.contains("is-saliendo")) return;
  // Con el panel cerrado la animación no corre y se quedaría ahí para siempre.
  if (sinMovimiento.matches || !caja.offsetParent) {
    caja.hidden = true;
    return;
  }
  caja.classList.add("is-saliendo");
}

// Solo mientras se ve: con el panel cerrado, la Z no puede traer algo a ciegas.
const haySuelto = () => sueltoQuitado !== null && el.sueltoDeshacer.offsetParent !== null;

function onDeshacerSuelto() {
  if (!sueltoQuitado) return;
  const fila = sueltoQuitado();
  if (!fila) {
    restartAnimation(el.sueltoDeshacer, "is-mal");
    return;
  }
  olvidarSuelto();
  // Rehacer iba con los viajes de antes de esto.
  deshecho = null;
  fila.classList.remove("is-nueva");
  restartAnimation(fila, "suelto-vuelve");
  fila.scrollIntoView({ block: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
  fila.querySelector("button")?.focus({ preventScroll: true });
}

function devolverAlViaje(campo, leer, cosa, indice, opciones, lista) {
  const actuales = leer(viajeActivo(viajes)[campo]);
  const nuevos = devolverSuelto(actuales, cosa, indice, opciones);
  if (nuevos === actuales) return null;
  viajes = cambiarViaje(viajes, viajes.activo, { [campo]: nuevos });
  guardarViajes();
  pintarGastos();
  return lista.querySelector(`[data-id="${CSS.escape(cosa.id)}"]`);
}

function ofrecerDeshacer(nuevo) {
  olvidarSuelto();
  quitado = nuevo;
  if (nuevo.empresa) {
    el.deshacerTexto.textContent = tr("empresa.pasado", { concepto: nuevo.empresa.gasto.concepto || tr("gastos.sinConcepto") });
  } else if (nuevo.movido) {
    const { gasto, a } = nuevo.movido;
    const destino = viajes.lista.find((v) => v.id === a);
    el.deshacerTexto.textContent = tr("mover.hecho", { concepto: gasto.concepto || tr("gastos.sinConcepto"), viaje: destino ? nombreViaje(destino) : "" });
  } else if (nuevo.editado) {
    el.deshacerTexto.textContent = fraseEdicion(nuevo.editado.antes, nuevo.editado.despues);
  } else if (nuevo.varios) {
    el.deshacerTexto.textContent = nuevo.varios.texto;
  } else if (nuevo.todos) {
    const n = nuevo.todos.length;
    el.deshacerTexto.textContent = tr("gastos.vaciados", { n: n === 1 ? tr("gastos.uno") : tr("gastos.n", { n }) });
  } else {
    const { gasto } = nuevo;
    const concepto = gasto.concepto || tr("gastos.sinConcepto");
    el.deshacerTexto.textContent = tr("gastos.quitado", { concepto, valor: `${nf.format(gasto.valor)} ${gasto.to}` });
  }
  el.deshacer.classList.remove("is-saliendo");
  const yaEstaba = !el.deshacer.hidden;
  el.deshacer.hidden = false;
  restartAnimation(el.deshacer, yaEstaba ? "is-otra" : "is-nuevo");
  restartAnimation(el.deshacerTiempo);
}

function olvidarDeshacer() {
  quitado = null;
  if (el.deshacer.hidden || el.deshacer.classList.contains("is-saliendo")) return;
  if (sinMovimiento.matches) {
    el.deshacer.hidden = true;
    return;
  }
  el.deshacer.classList.add("is-saliendo");
}

function onDeshacer() {
  if (!quitado) return;
  const era = quitado;
  const antes = conPantalla(viajes);
  devolverQuitado();
  deshecho = { antes, despues: conPantalla(viajes), ofrecer: () => ofrecerDeshacer(era), panel: el.gastos };
}

// Si entretanto has apuntado o cambiado algo, volver atrás se lo llevaría.
const sePuedeRehacer = () => deshecho !== null && !deshecho.panel.hidden && !cambioDeFuera(conPantalla(viajes), deshecho.despues);

function onRehacer() {
  if (!sePuedeRehacer()) return;
  const { antes, ofrecer, panel } = deshecho;
  deshecho = null;
  if (antes.activo !== viajes.activo) ponerViaje(antes);
  else {
    viajes = antes;
    ({ gastos, presupuesto, cajero } = viajeActivo(viajes));
    guardarViajes();
  }
  if (panel === el.viajes) {
    pintarTituloViaje();
    pintarViajes();
    ofrecer();
    el.viajesLista.querySelector(".is-activo .viajes__elegir")?.focus();
    return;
  }
  const acabar = () => {
    pintarGastos();
    ofrecer();
    (el.gastosLista.querySelector(".gastos__quitar") ?? el.gastosConcepto).focus();
    // Con el foco ya en Concepto no se repintan solas, y al irse moverían el Deshacer bajo el ratón.
    pintarFrecuentes();
  };
  // Se van igual que la primera vez.
  const seVan = filasQueSeVan(gastos);
  if (!seVan.length || sinMovimiento.matches) return acabar();
  for (const fila of seVan) {
    fila.classList.remove("is-nueva");
    fila.classList.add("is-saliendo");
  }
  setTimeout(acabar, 260);
}

function devolverQuitado() {
  if (quitado.empresa) {
    const { gasto, indice } = quitado.empresa;
    gastos = devolverGasto(gastos, gasto, indice);
    viajes = cambiarViaje(viajes, viajes.activo, { empresa: deEmpresa().filter((g) => g.id !== gasto.id) });
    gastoNuevo = gasto.id;
    if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
    dejarVerGasto(gasto);
    olvidarDeshacer();
    guardarViajes();
    pintarGastos();
    (el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__quitar`) ?? el.gastosConcepto).focus();
    return;
  }
  if (quitado.movido) {
    const { gasto, indice, a } = quitado.movido;
    viajes = moverGasto(viajes, gasto.id, a, viajes.activo, indice);
    ({ gastos } = viajeActivo(viajes));
    gastoNuevo = gasto.id;
    if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
    dejarVerGasto(gasto);
    olvidarDeshacer();
    guardarViajes();
    pintarGastos();
    (el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__que`) ?? el.gastosConcepto).focus();
    return;
  }
  if (quitado.editado) {
    const { antes, despues } = quitado.editado;
    gastos = deshacerEdicion(gastos, antes);
    olvidarDeshacer();
    guardarViajes();
    pintarGastos();
    const fila = el.gastosLista.querySelector(`[data-id="${antes.id}"]`);
    const que = fila?.querySelector(".gastos__que");
    const valor = fila?.querySelector(".gastos__valor");
    if (que && antes.concepto !== despues.concepto) restartAnimation(que, "is-cambiado");
    if (valor && antes.cantidad !== despues.cantidad) restartAnimation(valor, "is-corregido");
    if (antes.cuando !== despues.cuando) fila?.scrollIntoView({ block: "nearest", behavior: sinMovimiento.matches ? "auto" : "smooth" });
    (que ?? el.gastosConcepto).focus();
    return;
  }
  if (quitado.varios) {
    const { quitados, movidos, a: destino, categorias, conceptos, trozo } = quitado.varios;
    if (trozo) gastos = juntarTrozo(gastos, trozo.antes, trozo.id);
    if (quitados) gastos = devolverVarios(gastos, quitados);
    if (categorias) gastos = deshacerCategorias(gastos, categorias);
    if (conceptos) gastos = deshacerConceptos(gastos, conceptos);
    if (movidos) {
      viajes = cambiarViaje(viajes, viajes.activo, { gastos, presupuesto, cajero });
      // Al revés de como se fueron, para que cada uno caiga en su sitio.
      viajes = [...movidos].reverse()
        .reduce((v, { gasto, indice }) => moverGasto(v, gasto.id, destino, viajes.activo, indice), viajes);
      ({ gastos } = viajeActivo(viajes));
    }
    filtroCategoria = null;
    cascadaGastos = true;
    olvidarDeshacer();
    guardarViajes();
    pintarGastos();
    el.gastosConcepto.focus();
    return;
  }
  if (quitado.todos) {
    gastos = devolverTodos(gastos, quitado.todos);
    if (quitado.saldados?.length) viajes = cambiarViaje(viajes, viajes.activo, { saldados: quitado.saldados });
    filtroCategoria = null;
    cascadaGastos = true;
    olvidarDeshacer();
    guardarViajes();
    pintarGastos();
    el.gastosConcepto.focus();
    return;
  }
  const { gasto, indice } = quitado;
  gastos = devolverGasto(gastos, gasto, indice);
  gastoNuevo = gasto.id;
  if (filtroCategoria && filtroCategoria !== gasto.categoria) filtroCategoria = null;
  dejarVerGasto(gasto);
  olvidarDeshacer();
  guardarViajes();
  pintarGastos();
  (el.gastosLista.querySelector(`[data-id="${gasto.id}"] .gastos__quitar`) ?? el.gastosConcepto).focus();
}

function noVaciar() {
  clearTimeout(vaciarId);
  el.gastosVaciar.classList.remove("is-seguro");
  el.gastosVaciar.textContent = tr("gastos.vaciar");
}

// Un viaje entero no se borra de un clic sin querer: el primero pregunta y el
// segundo, si llega en tres segundos, vacía. Y aun así se puede deshacer.
function onVaciarGastos() {
  if (!el.gastosVaciar.classList.contains("is-seguro")) {
    el.gastosVaciar.classList.add("is-seguro");
    el.gastosVaciar.textContent = tr("gastos.seguro");
    restartAnimation(el.gastosVaciar, "is-seguro");
    clearTimeout(vaciarId);
    vaciarId = setTimeout(noVaciar, 3000);
    return;
  }
  noVaciar();
  const filas = [...el.gastosLista.children];
  const todos = gastos;
  const { saldados } = viajeActivo(viajes);
  const vaciar = () => {
    gastos = [];
    aLaPapelera(todos);
    // Sin gastos lo pagado no cuadra con nada; con deshacer vuelve.
    viajes = cambiarViaje(viajes, viajes.activo, { saldados: [] });
    guardarViajes();
    pintarGastos();
    if (todos.length) ofrecerDeshacer({ todos, saldados });
    el.gastosConcepto.focus();
  };
  if (sinMovimiento.matches || filas.length === 0) return vaciar();
  filas.forEach((fila, i) => {
    fila.style.setProperty("--i", Math.min(i, 12));
    fila.classList.remove("is-nueva");
    fila.classList.add("is-saliendo");
  });
  filas.at(-1).addEventListener("animationend", vaciar, { once: true });
}

async function guardarAvisos() {
  try {
    await chrome.storage.local.set({ [AVISOS_KEY]: avisos });
  } catch (error) {
    console.warn("No se pudieron guardar los avisos", error);
  }
}

async function crearMejorDesdeForm(from, to, id) {
  if (avisos.some((a) => a.sentido === "mejor" && a.from === from && a.to === to)) return decir(tr("avisos.mejorYa"), "error");
  if (avisos.length >= AVISOS_MAX) return decir(tr("avisos.lleno", { max: AVISOS_MAX }), "error");
  el.avisoBoton.disabled = true;
  try {
    const puntos = await fetchHistory(from, to, AVISO_MEJOR_DIAS);
    // Si has cambiado de par mientras llegaba, ese máximo ya no es de este.
    if (from !== el.from.value || to !== el.to.value) return;
    const techo = techoDeSerie(puntos.map((p) => p.valor));
    if (!techo) return decir(tr("avisos.mejorSinDatos"), "error");
    if (rate >= techo) return decir(tr("avisos.yaMejor"), "ok");
    ponerAviso(crearAvisoMejor(from, to, techo, rate, id));
    guardarAvisos();
    pintarAvisos();
    restartAnimation(el.campana, "is-sonando");
    decir(tr("avisos.mejorHecho", { umbral: `${nfRate.format(techo)} ${to}` }), "ok");
  } catch (error) {
    console.warn("No se pudo traer el histórico para el aviso", error);
    decir(tr("avisos.mejorSinDatos"), "error");
  } finally {
    pintarSentidoAviso();
  }
}

function pintarSentidoAviso() {
  const from = el.from.value;
  const to = el.to.value;
  el.avisoBoton.disabled = from === to || rate === null;
  el.avisoUmbral.hidden = modoMejor;
  el.avisoForm.classList.toggle("is-mejor", modoMejor);
  if (modoMejor) {
    el.avisoSentido.textContent = tr("avisos.mejorModo");
    el.avisoSentido.dataset.sentido = "mejor";
    el.avisoCodigo.textContent = "";
    return pintarNota();
  }
  if (modoCompra) return pintarCompra(from, to);
  const par = `${from}${to}`;
  if (par !== parDelUmbral && rate !== null && from !== to) {
    el.avisoUmbral.value = nfRate.format(rate);
    parDelUmbral = par;
  }

  const porcentaje = from === to ? null : leerPorcentajeAviso(el.avisoUmbral.value);
  el.avisoCodigo.textContent = porcentaje ? "" : to;
  if (porcentaje) {
    const sentido = porcentaje.signo > 0 ? "sube" : porcentaje.signo < 0 ? "baja" : "mueve";
    el.avisoSentido.textContent = tr(`avisos.${sentido}Un`, { from });
    el.avisoSentido.dataset.sentido = sentido;
  } else {
    const sentido = from === to ? null : sentidoAviso(leerImporte(el.avisoUmbral.value), rate);
    el.avisoSentido.textContent = tr(sentido === "sube" ? "avisos.sube" : sentido === "baja" ? "avisos.baja" : "avisos.llega", { from });
    el.avisoSentido.dataset.sentido = sentido ?? "";
  }
  pintarNota();
}

// Te propongo un 5 % menos de lo que cuesta ahora, que es lo que se suele
// esperar. Solo lo cambio si cambia el precio o el par, no lo que escribas.
function pintarCompra(from, to) {
  const precio = cantidadOrigen();
  const clave = `compra:${from}${to}${precio}`;
  if (clave !== parDelUmbral && precio && rate !== null && from !== to) {
    const coste = precio * rate;
    el.avisoUmbral.value = nf.format(coste >= 20 ? Math.floor(coste * 0.95) : Math.floor(coste * 95) / 100);
    parDelUmbral = clave;
  }
  const texto = precio ? `${nfComision.format(precio)} ${from}` : from;
  el.avisoSentido.textContent = tr("avisos.compra", { precio: texto });
  el.avisoSentido.title = tr("avisos.compraTitulo", { precio: texto });
  el.avisoSentido.dataset.sentido = "baja";
  el.avisoCodigo.textContent = to;
  pintarNota();
}

// Tasa → precio → mejor tasa → tasa. En la fila no cabe ni un botón más.
function onModoAviso() {
  const eraCompra = modoCompra;
  modoCompra = !modoCompra && !modoMejor;
  modoMejor = eraCompra;
  el.avisoModo.textContent = modoMejor ? "🏆" : "🛍";
  el.avisoModo.setAttribute("aria-pressed", String(modoCompra || modoMejor));
  const clave = modoCompra ? "avisos.mejor" : modoMejor ? "avisos.tasaModo" : "avisos.compraModo";
  el.avisoModo.title = tr(clave);
  el.avisoModo.setAttribute("aria-label", tr(clave));
  el.avisoSentido.title = "";
  el.avisoUmbral.title = "";
  parDelUmbral = null;
  pintarSentidoAviso();
  restartAnimation(el.avisoSentido, "is-cambiado");
  if (modoMejor) return el.avisoBoton.focus();
  el.avisoUmbral.focus();
  el.avisoUmbral.select();
}

// Con un porcentaje no se ve a qué tasa saltará, así que lo digo debajo. Con
// una compra, tampoco.
function previaAviso() {
  const to = el.to.value;
  if (modoMejor) return avisos.length ? null : tr("avisos.mejorTitulo");
  if (modoCompra) {
    const precio = cantidadOrigen();
    const maximo = leerImporte(el.avisoUmbral.value);
    const vale = precio && maximo > 0 && rate !== null && el.from.value !== to && maximo < precio * rate;
    const previa = vale ? tr("avisos.previa", { tasa: `${nfRate.format(maximo / precio)} ${to}` }) : null;
    el.avisoUmbral.title = previa ?? "";
    return avisos.length ? null : previa;
  }
  const p = el.from.value === to || rate === null ? null : leerPorcentajeAviso(el.avisoUmbral.value);
  if (!p) return null;
  const tasa = (signo) => nfRate.format(rate * (1 + (signo * p.pct) / 100));
  return p.signo
    ? tr("avisos.previa", { tasa: `${tasa(p.signo)} ${to}` })
    : tr("avisos.previaMueve", { baja: tasa(-1), sube: `${tasa(1)} ${to}` });
}

let notaAviso = null;

// Lo de abajo del panel: si no tienes avisos, una pista; si acabas de hacer
// algo, un mensaje que se va solo.
function pintarNota() {
  if (el.avisoNota.classList.contains("is-mensaje")) return;
  el.avisoNota.dataset.tipo = "pista";
  el.avisoNota.textContent = previaAviso() ?? (avisos.length ? "" : tr("avisos.nota"));
}

function decir(texto, tipo) {
  el.avisoNota.textContent = texto;
  el.avisoNota.dataset.tipo = tipo;
  restartAnimation(el.avisoNota, "is-mensaje");
  clearTimeout(notaAviso);
  notaAviso = setTimeout(() => {
    el.avisoNota.classList.remove("is-mensaje");
    pintarNota();
  }, 2600);
}

function ponerAviso(aviso) {
  avisos = [...avisos, conCaducidad(aviso, hastaAviso)];
  hastaAviso = null;
  pintarHasta();
}

// El calendario del campo: la primera vez abre el selector, ya en la vuelta del
// viaje si la tiene; con fecha puesta, pulsarlo la quita.
function onHastaAviso() {
  if (hastaAviso) {
    hastaAviso = null;
    pintarHasta();
    return;
  }
  const vuelta = viajeActivo(viajes)?.presupuesto?.hasta;
  el.avisoFecha.min = hoy();
  el.avisoFecha.value = vuelta && vuelta >= hoy() ? vuelta : "";
  abrirCalendario(el.avisoFecha, el.avisoHasta);
}

function onFechaAviso() {
  const dia = el.avisoFecha.value;
  if (!dia || dia < hoy()) return;
  hastaAviso = dia;
  pintarHasta();
  restartAnimation(el.avisoHasta, "is-puesta-ya");
  decir(`⏳ ${textoHasta(dia)}`, "ok");
}

function pintarHasta() {
  el.avisoHasta.classList.toggle("is-puesta", Boolean(hastaAviso));
  el.avisoHasta.title = hastaAviso ? tr("avisos.hastaQuitar", { dia: fechaCorta(hastaAviso) }) : tr("avisos.hastaPoner");
  el.avisoHasta.setAttribute("aria-label", el.avisoHasta.title);
  el.avisoHasta.setAttribute("aria-pressed", String(Boolean(hastaAviso)));
}

// Uno que ya saltó: en gris y con un ✓. Pulsándolo vas a ese par; con la ✕ se olvida.
function crearPastillaSaltado(s) {
  const pastilla = document.createElement("li");
  pastilla.className = "aviso aviso--saltado is-nueva";
  pastilla.dataset.saltado = `${s.id}-${s.cuando}`;
  const ir = document.createElement("button");
  ir.type = "button";
  ir.className = "aviso__ir";
  const frase = textoSaltado(s);
  ir.title = frase;
  ir.setAttribute("aria-label", `${tr("saltados.titulo")}: ${frase}`);
  const marca = document.createElement("span");
  marca.className = "aviso__flecha aviso__hecho";
  marca.textContent = "✓";
  const par = document.createElement("span");
  par.className = "aviso__par";
  par.textContent = s.precio ? `${nfComision.format(s.precio)} ${s.from}` : `${s.from}→${s.to}`;
  const cifra = document.createElement("span");
  cifra.className = "aviso__umbral";
  cifra.textContent = s.precio ? `${nfComision.format(s.precio * s.tasa)} ${s.to}` : nfRate.format(s.tasa);
  ir.append(marca, par, cifra);
  ir.addEventListener("click", () => onIrAviso(s));
  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "aviso__quitar";
  quitar.setAttribute("aria-label", tr("saltados.olvidarTitulo"));
  quitar.textContent = "✕";
  quitar.addEventListener("click", () => {
    // Por id y momento: la lista se vuelve a leer al cambiar y el objeto ya no es el mismo.
    saltados = saltados.filter((otro) => otro.id !== s.id || otro.cuando !== s.cuando);
    chrome.storage.local.set({ [SALTADOS_KEY]: saltados }).catch((error) => console.warn("No se pudo olvidar el aviso", error));
    pintarAvisos();
  });
  pastilla.append(ir, quitar);
  pastilla.addEventListener("animationend", (event) => {
    if (event.target === pastilla) pastilla.classList.remove("is-nueva");
  });
  return pastilla;
}

function crearPastillaAviso(aviso) {
  const pastilla = document.createElement("li");
  pastilla.className = "aviso is-nueva";
  pastilla.dataset.id = aviso.id;

  const ir = document.createElement("button");
  ir.type = "button";
  ir.className = "aviso__ir";
  const umbral = nfRate.format(aviso.umbral);
  const mueve = aviso.sentido === "mueve";
  const mejor = aviso.sentido === "mejor";
  const pct = mueve ? tr("pct", { n: nfComision.format(aviso.pct) }) : null;
  ir.setAttribute(
    "aria-label",
    mueve ? tr("avisos.pastillaMueve", { from: aviso.from, pct, umbral, to: aviso.to })
      : tr("avisos.pastilla", {
        from: aviso.from, sentido: tr(aviso.sentido === "sube" ? "avisos.subeDe" : "avisos.bajaDe"), umbral, to: aviso.to,
      }),
  );
  const par = document.createElement("span");
  par.className = "aviso__par";
  par.textContent = `${aviso.from}→${aviso.to}`;
  const flecha = document.createElement("span");
  flecha.className = "aviso__flecha";
  flecha.dataset.sentido = aviso.sentido;
  flecha.textContent = mejor ? "🏆" : mueve ? "⇕" : aviso.sentido === "sube" ? "▲" : "▼";
  if (mejor) ir.setAttribute("aria-label", tr("avisos.pastillaMejor", { from: aviso.from, umbral, to: aviso.to }));
  const cifra = document.createElement("span");
  cifra.className = "aviso__umbral";
  cifra.textContent = mueve ? `±${pct}` : umbral;
  if (mueve) cifra.title = umbral;
  if (aviso.precio) {
    const precio = `${nfComision.format(aviso.precio)} ${aviso.from}`;
    const maximo = `${nfComision.format(aviso.maximo)} ${aviso.to}`;
    ir.setAttribute("aria-label", tr("avisos.pastillaCompra", { precio, maximo }));
    ir.classList.add("is-compra");
    par.textContent = precio;
    cifra.textContent = maximo;
    cifra.title = umbral;
  }
  ir.append(par, flecha, cifra);
  // El título lo pone pintarFaltas, con lo que le falta y hasta cuándo vale.
  if (aviso.hasta) {
    pastilla.classList.add("caduca");
    ir.setAttribute("aria-label", `${ir.getAttribute("aria-label")} (${textoHasta(aviso.hasta)})`);
  }
  ir.addEventListener("click", () => onIrAviso(aviso));

  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "aviso__quitar";
  quitar.setAttribute("aria-label", tr("avisos.quitar"));
  quitar.textContent = "✕";
  quitar.addEventListener("click", () => onQuitarAviso(aviso.id));

  pastilla.append(ir, quitar);
  pastilla.addEventListener("animationend", (event) => {
    if (event.target === pastilla) pastilla.classList.remove("is-nueva");
  });
  return pastilla;
}

function pintarAvisos() {
  const pastillas = avisos.map((aviso, i) => {
    const pastilla = el.avisosLista.querySelector(`[data-id="${aviso.id}"]`) ?? crearPastillaAviso(aviso);
    pastilla.style.setProperty("--i", i);
    return pastilla;
  });
  // Solo en la fila de abajo: en la de arriba, sin avisos, va la pista.
  const huecos = Math.min(AVISOS_MAX - Math.max(avisos.length, 2), saltados.length);
  const fantasmas = saltados.slice(0, Math.max(huecos, 0)).map((s, i) => {
    const pastilla = el.avisosLista.querySelector(`[data-saltado="${s.id}-${s.cuando}"]`) ?? crearPastillaSaltado(s);
    pastilla.style.setProperty("--i", avisos.length + i);
    return pastilla;
  });
  const vacias = Math.max(0, 2 - avisos.length);
  const relleno = fantasmas.length ? Array.from({ length: vacias }, () => Object.assign(document.createElement("li"), { className: "aviso aviso--hueco" })) : [];
  const todas = [...pastillas, ...relleno, ...fantasmas];
  const clave = (p) => p.dataset.id ?? p.dataset.saltado ?? "_";
  const antes = [...el.avisosLista.children].map(clave).join();
  if (antes !== todas.map(clave).join()) el.avisosLista.replaceChildren(...todas);
  el.avisoNota.classList.toggle("is-corta", fantasmas.length > 0 && avisos.length === 0);
  el.avisos.classList.toggle("is-sin-nada", !avisos.length && !fantasmas.length);
  pintarFaltas();
  pintarAvisosGrafico();
  // Un punto en la campana para que se vea que hay avisos sin entrar a mirar.
  el.campana.classList.toggle("tiene-avisos", avisos.length > 0);
  pintarNota();
}

function pintarFaltas() {
  const par = { from: el.from.value, to: el.to.value };
  for (const pastilla of el.avisosLista.querySelectorAll("[data-id]")) {
    const aviso = avisos.find((a) => a.id === pastilla.dataset.id);
    const falta = aviso ? faltaParaAviso(aviso, par, rate) : null;
    const ir = pastilla.querySelector(".aviso__ir");
    ir.title = [falta === null ? "" : textoFalta(falta), aviso?.hasta ? textoHasta(aviso.hasta) : ""].filter(Boolean).join(" · ");
    if (falta === null) ir.style.removeProperty("--cerca");
    else ir.style.setProperty("--cerca", `${cercaniaAviso(falta) * 100}%`);
  }
}

function onCrearAviso(event) {
  event.preventDefault();
  const from = el.from.value;
  const to = el.to.value;
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  if (modoMejor) return crearMejorDesdeForm(from, to, id);
  if (modoCompra) return crearCompraDesdeForm(from, to, id);
  const porcentaje = leerPorcentajeAviso(el.avisoUmbral.value);
  const umbral = porcentaje ? null : leerImporte(el.avisoUmbral.value);

  let problema = null;
  if (!porcentaje && umbral === null) problema = tr("avisos.escribe", { ejemplo: nf.format(1.15) });
  else if (avisos.length >= AVISOS_MAX) problema = tr("avisos.lleno", { max: AVISOS_MAX });
  else if (!porcentaje && sentidoAviso(umbral, rate) === null) problema = tr("avisos.igual");

  const aviso = problema ? null
    : porcentaje ? crearAvisoPorcentaje(from, to, porcentaje, rate, id)
    : crearAviso(from, to, umbral, rate, id);
  if (!aviso) {
    decir(problema ?? tr("avisos.noSe"), "error");
    restartAnimation(el.avisoUmbral, "is-mal");
    return;
  }

  ponerAviso(aviso);
  guardarAvisos();
  pintarAvisos();
  // Con "+2 %" se queda la tasa a la que saltará; con "2 %", lo que escribiste.
  if (aviso.sentido !== "mueve") el.avisoUmbral.value = nfRate.format(aviso.umbral);
  pintarSentidoAviso();
  restartAnimation(el.campana, "is-sonando");
  decir(tr("avisos.hecho"), "ok");
}

function crearCompraDesdeForm(from, to, id) {
  const precio = cantidadOrigen();
  const maximo = leerImporte(el.avisoUmbral.value);
  let problema = null;
  if (!precio) problema = tr("avisos.compraSinPrecio");
  else if (!(maximo > 0)) problema = tr("avisos.compraEscribe", { to });
  else if (avisos.length >= AVISOS_MAX) problema = tr("avisos.lleno", { max: AVISOS_MAX });
  else if (maximo >= Math.round(precio * rate * 100) / 100) problema = tr("avisos.yaCuesta", { cuesta: `${nf.format(precio * rate)} ${to}` });

  const compra = problema ? null : crearCompra(from, to, precio, maximo, rate, id);
  if (!compra) {
    decir(problema ?? tr("avisos.noSe"), "error");
    restartAnimation(el.avisoUmbral, "is-mal");
    return;
  }
  ponerAviso(compra);
  guardarAvisos();
  pintarAvisos();
  restartAnimation(el.campana, "is-sonando");
  decir(tr("avisos.hecho"), "ok");
}

// Si es una compra, pongo también el precio: así ves lo que cuesta hoy.
function onIrAviso(aviso) {
  if (aviso.precio) {
    el.amount.value = nf.format(aviso.precio);
    ladoActivo = "amount";
    guardarCantidad();
  }
  buscadores.from.poner(aviso.from);
  buscadores.to.poner(aviso.to);
  restartAnimation(el.from, "is-cambiado");
  restartAnimation(el.to, "is-cambiado");
  onCurrencyChange();
}

function onQuitarAviso(id) {
  const pastilla = el.avisosLista.querySelector(`[data-id="${id}"]`);
  const quitar = () => {
    const indice = avisos.findIndex((a) => a.id === id);
    const era = avisos[indice];
    avisos = avisos.filter((a) => a.id !== id);
    guardarAvisos();
    pintarAvisos();
    if (!era) return;
    const que = [...(pastilla?.querySelectorAll(".aviso__ir > span") ?? [])].map((s) => s.textContent).join(" ");
    ofrecerSuelto(que || `${era.from}→${era.to}`, el.avisosLista, () => {
      const nuevos = devolverSuelto(avisos, era, indice, { max: AVISOS_MAX });
      if (nuevos === avisos) return null;
      avisos = nuevos;
      guardarAvisos();
      pintarAvisos();
      return el.avisosLista.querySelector(`[data-id="${CSS.escape(id)}"]`);
    });
  };
  if (!pastilla || sinMovimiento.matches) return quitar();
  pastilla.classList.remove("is-nueva");
  pastilla.classList.add("is-saliendo");
  pastilla.addEventListener("animationend", quitar, { once: true });
}

const esMac = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform ?? navigator.platform ?? "");
const enPanel = esPanel(location.search);
const puedePanel = !enPanel && typeof chrome.sidePanel?.open === "function";

// sidePanel.open solo vale dentro del clic, así que la ventana la pido antes:
// con un await por medio Chrome ya no lo cuenta como gesto tuyo.
let ventanaActual = null;
if (puedePanel) chrome.windows.getCurrent().then((v) => { ventanaActual = v.id; }).catch(() => {});

function abrirPanel() {
  if (ventanaActual === null) return;
  chrome.sidePanel.open({ windowId: ventanaActual })
    .then(() => window.close())
    .catch((error) => console.warn("No se pudo abrir el panel lateral", error));
}

const queHace = (accion) => tr(`atajo.${accion}`);

function buscarDesdeAtajo() {
  if (el.gastos.hidden) abrirGastos();
  // Sin nada que buscar no hay lupa: se quedan abiertos y ya.
  if (!el.buscarAbrir.hidden) (el.buscar.hidden ? abrirBusqueda() : el.buscarCampo.focus());
}

function viajesDesdeAtajo() {
  if (!el.viajes.hidden) {
    cerrarViajes();
    el.viaje.focus();
    return;
  }
  if (el.gastos.hidden) abrirGastos();
  abrirViajes();
}

// La lista de viajes con el nombre listo para escribir. Si ya hay ocho, la
// lista sin más, que abajo ya dice que no caben.
function nuevoViajeDesdeAtajo() {
  if (el.gastos.hidden) abrirGastos();
  if (el.viajes.hidden) abrirViajes();
  if (!el.viajesNuevo.hidden) el.viajesNombre.focus();
}

// Desde otra pestaña, la primera vez solo te lleva al gráfico: así ves en qué
// periodo está antes de cambiarlo.
function rangoDesdeAtajo() {
  if (vista !== "evolucion") cambiarVista("evolucion");
  else ponerRango(siguienteRango(dias));
}

// Como el botón de + 38,90 EUR. Con el presupuesto a medio editar el botón no
// se ve, así que tampoco apunto nada.
function apuntarDesdeAtajo() {
  if (el.gastos.hidden) abrirGastos();
  if (!el.gastosForm.hidden) el.gastosForm.requestSubmit();
}

// Se queda en efectivo, como con el botón: el siguiente suele ir igual.
function apuntarEnEfectivo() {
  if (pagoNuevo !== "efectivo") ponerPago("efectivo");
  apuntarDesdeAtajo();
}

// Te llevo a la chuleta para que veas qué se ha copiado.
function chuletaDesdeAtajo() {
  if (vista !== "chuleta") cambiarVista("chuleta");
  onCompartirChuleta();
}

// Sin ninguna elegida no hay nada que copiar, pero en la pestaña ves dónde se añaden.
function extrasDesdeAtajo() {
  if (vista !== "extras") cambiarVista("extras");
  onCompartirExtras();
}

// Con los gastos cerrados no verías nada: los abro, como con la lupa.
function discretoDesdeAtajo() {
  if (el.gastos.hidden) abrirGastos();
  onDiscreto();
}

// Copia la tasa como se ve arriba, al derecho o al revés, para compararla con
// la de la casa de cambio o mandarla.
// Con Shift, al revés de como está arriba, sin tener que girarla antes.
const tasaParaCopiar = (alReves = false) => lineaTasa(rate, el.from.value, el.to.value, tasaAlReves !== alReves);

async function copiarTasa(alReves = false) {
  if (!(await copiar(tasaParaCopiar(alReves)))) avisar(tr("copiar.fallo"));
}

// El par puesto siempre está en la lista, que se apunta al cambiarlo.
function fijarActual() {
  const datos = { de: el.from.value, a: el.to.value };
  const nuevos = fijarReciente(recientes, datos.de, datos.a);
  if (nuevos === recientes) return tr("reciente.lleno", { n: FIJOS_MAX });
  recientes = nuevos;
  guardarRecientes();
  pintarRecientes();
  const fijo = recientes.some((p) => p.fijo && p.from === datos.de && p.to === datos.a);
  return tr(fijo ? "reciente.fijado" : "reciente.soltado", datos);
}

let fijarDice = "";

function hacerAtajo(accion) {
  if (accion === "intercambiar" && !el.swap.disabled) onSwap();
  else if (accion === "copiar") onCopiar();
  else if (accion === "copiarFrase") onCopiar(true);
  else if (accion === "copiarSimbolo") onCopiar(false, true);
  else if (accion === "copiarLetra") copiarEnLetra();
  else if (accion === "copiarFraseSimbolo") onCopiar(true, true);
  else if (accion === "girarTasa") onDarLaVueltaATasa();
  else if (accion === "copiarTasa") copiarTasa();
  else if (accion === "copiarTasaAlReves") copiarTasa(true);
  else if (accion === "origen") el.from.click();
  else if (accion === "destino") el.to.click();
  else if (accion === "ayuda") abrirAyuda();
  else if (accion === "acento") cambiarDeAcento();
  else if (accion === "compacto") cambiarCompacto();
  else if (accion === "tamano") cambiarTamano();
  else if (accion === "daltonico") cambiarDaltonico();
  else if (accion === "gastos") viajeBandeja(el.abrirGastos, el.gastos, () => (el.gastos.hidden ? abrirGastos() : cerrarGastos()?.focus()));
  else if (accion === "cuenta") (el.cuenta.hidden ? abrirCuenta() : cerrarCuenta()?.focus());
  else if (accion === "comparar") (el.comparar.hidden ? abrirComparar() : cerrarComparar()?.focus());
  else if (accion === "historial") viajeBandeja(el.abrirHistorial, el.historial, () => (el.historial.hidden ? abrirHistorial() : cerrarHistorial()?.focus()));
  else if (accion === "buscar") buscarDesdeAtajo();
  else if (accion === "apuntar") apuntarDesdeAtajo();
  else if (accion === "apuntarEfectivo") apuntarEnEfectivo();
  else if (accion === "pago") onCambiarPago();
  else if (accion === "viajes") viajesDesdeAtajo();
  else if (accion === "nuevoViaje") nuevoViajeDesdeAtajo();
  else if (accion === "rango") rangoDesdeAtajo();
  else if (accion === "discreto") discretoDesdeAtajo();
  else if (accion === "csv") el.gastosCsv.click();
  else if (accion === "tabla") onCopiarTabla();
  else if (accion === "csvViajes") el.viajesCsv.click();
  else if (accion === "compartir") onCompartir();
  else if (accion === "copiarTotal") copiarTotalDesdeAtajo();
  else if (accion === "copiarHoy") copiarHoyDesdeAtajo();
  else if (accion === "copiarGasto") copiarGastoDesdeAtajo();
  else if (accion === "copiarMasCaro") copiarMasCaroDesdeAtajo();
  else if (accion === "chuleta") chuletaDesdeAtajo();
  else if (accion === "imprimirChuleta") onImprimirChuleta();
  else if (accion === "fondoChuleta") onFondoChuleta();
  else if (accion === "extras") extrasDesdeAtajo();
  else if (accion === "fijar") fijarDice = fijarActual();
  else if (accion === "cantidadUno") cantidadAUno();
  else if (accion === "deshacer") haySuelto() ? onDeshacerSuelto() : viajeQuitado ? onDeshacerViaje() : onDeshacer();
  else if (accion === "rehacer") onRehacer();
  else if (accion.startsWith("vista:")) cambiarVista(accion.slice(6));
  else if (accion === "funciones") abrirFunciones();
}

// El buscador de funciones. Las de los atajos usan su texto de la ayuda, sin
// lo de "(con Shift…)", que aquí no aplica; las demás, el suyo.
let funcionesHalladas = [];
let funcionElegida = 0;
let focoAntesDeFunciones = null;

function cambiarDaltonico() {
  const si = !document.documentElement.hasAttribute("data-daltonico");
  chrome.storage.local.set({ daltonico: si }).catch((error) => console.warn("No se pudo guardar el modo para daltónicos", error));
  avisar(tr(si ? "daltonico.si" : "daltonico.no"), true);
}

// Del buscador: el siguiente tamaño, y vuelta a empezar. Lo pone tema.js.
function cambiarTamano() {
  const tamano = siguienteTamanoTexto(document.documentElement.dataset.tamano);
  chrome.storage.local.set({ tamano }).catch((error) => console.warn("No se pudo guardar el tamaño del texto", error));
  avisar(tr(`tamano.${tamano}`), true);
}

function cambiarCompacto() {
  const si = !document.documentElement.hasAttribute("data-compacto");
  chrome.storage.local.set({ compacto: si }).catch((error) => console.warn("No se pudo guardar el modo compacto", error));
  avisar(tr(si ? "compacto.si" : "compacto.no"), true);
}

// Del buscador: el siguiente metal. Lo guardo y tema.js lo pone, aquí y en el
// panel lateral si lo tienes abierto.
function cambiarDeAcento() {
  const nuevo = siguienteAcento(document.documentElement.dataset.acento);
  chrome.storage.local.set({ acento: nuevo }).catch((error) => console.warn("No se pudo guardar el color", error));
  avisar(tr("acento.puesto", { nombre: tr(`acento.${nuevo}`) }), true);
}

const nombreFuncion = (accion) => (TEXTOS.es[`funcion.${accion}`] ? tr(`funcion.${accion}`) : queHace(accion).replace(/\s*\([^)]*\)$/, ""));

function teclaDeFuncion(accion) {
  const shift = Object.keys(CON_SHIFT).find((a) => CON_SHIFT[a] === accion);
  const code = Object.keys(ATAJOS).find((c) => ATAJOS[c] === (shift ?? accion));
  if (accion === "buscar") return "/";
  if (accion === "ayuda") return "?";
  if (!code) return "";
  return `${shift ? (esMac ? "⇧" : "Shift+") : ""}${code.replace(/^Key|^Digit/, "")}`;
}

// Lo que no se puede hacer ahora no sale: sin gastos no hay CSV que bajar.
function funcionPosible(accion) {
  const conGastos = ["csv", "tabla", "compartir", "copiarTotal", "copiarGasto", "tarjetaViaje", "curva"];
  if (conGastos.includes(accion)) return gastos.length > 0;
  if (accion === "deshacer") return Boolean(quitado || viajeQuitado || haySuelto());
  if (accion === "ensenar") return precioDeAlli()?.cantidad > 0;
  if (accion === "panel") return puedePanel;
  if (accion === "empresa") return deEmpresa().length > 0;
  if (accion === "gente") return Boolean(cuentasViaje(gastos, viajeActivo(viajes).personas));
  if (accion === "ensayo") return Boolean(margenEnsayo(presupuesto, gastos, hoy(), viajeActivo(viajes).pendientes));
  if (accion === "horas") return Boolean(porFranja(gastos));
  if (accion === "csvViajes") return viajes.lista.some((v) => v.gastos.length);
  if (accion === "anio") return aniosConGastos(todosLosViajes(viajes)).length > 0;
  if (accion === "calendario") return Boolean(calendarioViaje(viajeActivo(viajes)));
  if (accion === "diario") return Boolean(diarioDelViaje(viajeActivo(viajes)));
  if (accion === "recibo") return Boolean(diaDelRecibo());
  if (accion === "papelera") return tirados().length > 0;
  if (accion === "tiques") return Boolean(galeriaTiques(gastos, deEmpresa(), conTique));
  if (accion === "archivados") return (viajes.archivados ?? []).length > 0;
  if (accion === "indiceCafe") return indiceCafe(todosLosViajes(viajes)).length > 0;
  if (accion === "csvGrafico") return serieAlDia();
  if (accion === "frente") return compararViajes(todosLosViajes(viajes)).filter((f) => (f.peso ?? null) !== null).length > 1;
  if (accion === "cajon") return Boolean(cajonDeDivisas(viajes, null, miDivisa()));
  if (["copiarTasa", "chuleta", "imprimirChuleta", "fondoChuleta", "copiarSimbolo", "copiar"].includes(accion)) return rate !== null;
  if (accion === "copiarLetra") return rate !== null && Boolean(letraAhora());
  return true;
}

function abrirFunciones() {
  focoAntesDeFunciones = document.activeElement;
  cerrarAyuda();
  cerrarBandeja();
  cerrarBurbuja();
  el.funcionesBuscar.value = "";
  el.funciones.hidden = false;
  el.abrirFunciones.setAttribute("aria-expanded", "true");
  el.funcionesPie.textContent = tr("funciones.pie");
  pintarFunciones();
  el.funcionesBuscar.focus();
}

function cerrarFunciones(volver = true) {
  if (el.funciones.hidden) return;
  el.funciones.hidden = true;
  el.abrirFunciones.setAttribute("aria-expanded", "false");
  if (volver) focoAntesDeFunciones?.focus?.();
}

// "taxis en Kioto" también es una pregunta a los gastos: la respuesta va la
// primera. Si no hay ninguno así, solo lo digo cuando tampoco hay funciones.
function preguntaDeFunciones(consulta, halladas) {
  const r = preguntarGastos(consulta, { ...viajeActivo(viajes), gastos });
  if (!r || (r.n === 0 && halladas.length)) return null;
  return { accion: "pregunta", nombre: textoPregunta(r), pregunta: r };
}

// "20 usd a jpy" escrito en Ctrl+K: la conversión, la primera. Con la misma tasa
// que pondrá el popup al darle a Enter, y guardada igual, que así no la pide dos
// veces. La de la tabla de todas sale con más decimales y no cuadraba al céntimo.
const tasasPaleta = new Map();

async function pedirTasaPaleta(from, to) {
  const clave = `${from}${to}`;
  tasasPaleta.set(clave, null);
  try {
    const cache = await loadCache();
    if (isFresh(cache[clave])) {
      tasasPaleta.set(clave, cache[clave].rate);
    } else {
      const data = await fetchRate(from, to);
      tasasPaleta.set(clave, data.rate);
      saveCache({ [clave]: { rate: data.rate, date: data.date, day: hoy(), saved: Date.now() } });
    }
  } catch (error) {
    console.warn("No se pudo pedir la tasa para Ctrl+K", error);
    return;
  }
  if (!el.funciones.hidden) pintarFunciones();
}

function conversionDeFunciones(consulta) {
  const leido = conversionDePaleta(consulta, { from: el.from.value, to: el.to.value }, miDivisa());
  if (!leido) return null;
  const clave = `${leido.from}${leido.to}`;
  const puesto = leido.from === el.from.value && leido.to === el.to.value;
  if (!puesto && !tasasPaleta.has(clave)) pedirTasaPaleta(leido.from, leido.to);
  const tasa = puesto ? rate : tasasPaleta.get(clave);
  return { accion: "convertir", nombre: textoConversionPaleta(leido, tasa), conversion: leido };
}

function pintarFunciones() {
  const todas = FUNCIONES.filter((f) => funcionPosible(f.accion)).map((f) => ({ ...f, nombre: nombreFuncion(f.accion) }));
  funcionesHalladas = buscarFunciones(el.funcionesBuscar.value, todas);
  const pregunta = preguntaDeFunciones(el.funcionesBuscar.value, funcionesHalladas);
  if (pregunta) funcionesHalladas = [pregunta, ...funcionesHalladas].slice(0, FUNCIONES_MAX);
  const conversion = conversionDeFunciones(el.funcionesBuscar.value);
  if (conversion) funcionesHalladas = [conversion, ...funcionesHalladas].slice(0, FUNCIONES_MAX);
  funcionElegida = 0;
  el.funcionesLista.replaceChildren(...funcionesHalladas.map((f, i) => {
    const fila = document.createElement("li");
    fila.className = "funciones__fila";
    fila.id = `funcion-${i}`;
    fila.setAttribute("role", "option");
    fila.style.setProperty("--i", i);
    const nombre = document.createElement("span");
    nombre.className = "funciones__nombre";
    nombre.textContent = f.nombre;
    fila.append(nombre);
    if (f.pregunta) {
      fila.classList.add("funciones__respuesta");
      fila.classList.toggle("is-nada", f.pregunta.n === 0);
      fila.prepend(Object.assign(document.createElement("span"), { className: "funciones__icono", textContent: "🔎", ariaHidden: "true" }));
      if (f.pregunta.n > 0) fila.append(Object.assign(document.createElement("span"), { className: "funciones__ver", textContent: tr("pregunta.ver") }));
    }
    if (f.conversion) {
      fila.classList.add("funciones__respuesta", "funciones__conversion");
      fila.prepend(Object.assign(document.createElement("span"), { className: "funciones__icono", textContent: "💱", ariaHidden: "true" }));
      fila.append(Object.assign(document.createElement("span"), { className: "funciones__ver", textContent: tr("paleta.poner") }));
    }
    const tecla = teclaDeFuncion(f.accion);
    if (tecla) {
      const kbd = document.createElement("kbd");
      kbd.textContent = tecla;
      fila.append(kbd);
    }
    // mousedown y no click: si no, el campo pierde el foco antes y se cierra todo.
    fila.addEventListener("mousedown", (event) => {
      event.preventDefault();
      hacerFuncion(f.accion, f);
    });
    fila.addEventListener("mousemove", () => elegirFuncion(i));
    return fila;
  }));
  if (!funcionesHalladas.length) {
    const nada = document.createElement("li");
    nada.className = "funciones__nada";
    nada.textContent = tr("funciones.nada", { texto: el.funcionesBuscar.value.trim() });
    el.funcionesLista.append(nada);
  }
  elegirFuncion(0);
}

function elegirFuncion(i) {
  funcionElegida = i;
  for (const [j, fila] of [...el.funcionesLista.querySelectorAll(".funciones__fila")].entries()) {
    fila.classList.toggle("is-elegida", j === i);
    fila.setAttribute("aria-selected", String(j === i));
    if (j === i) fila.scrollIntoView({ block: "nearest" });
  }
  if (funcionesHalladas.length) el.funcionesBuscar.setAttribute("aria-activedescendant", `funcion-${i}`);
  else el.funcionesBuscar.removeAttribute("aria-activedescendant");
}

function onTeclaFunciones(event) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (!funcionesHalladas.length) return;
    const paso = event.key === "ArrowDown" ? 1 : -1;
    elegirFuncion((funcionElegida + paso + funcionesHalladas.length) % funcionesHalladas.length);
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (funcionesHalladas[funcionElegida]) hacerFuncion(funcionesHalladas[funcionElegida].accion, funcionesHalladas[funcionElegida]);
    else restartAnimation(el.funcionesBuscar, "is-mal");
  } else if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    cerrarFunciones();
  }
}

// Las de los atajos van por hacerAtajo, igual que con la tecla. Las demás abren
// su panel dentro de los gastos, que es donde viven.
function hacerFuncion(accion, funcion = null) {
  const enGastos = (abrir) => {
    if (el.gastos.hidden) abrirGastos();
    abrir();
  };
  if (accion === "convertir") {
    cerrarFunciones(false);
    return onUsarHistorial(funcion.conversion);
  }
  if (accion === "pregunta") {
    if (funcion.pregunta.n === 0) return restartAnimation(el.funcionesBuscar, "is-mal");
    cerrarFunciones(false);
    // La lupa no sabe de tramos ni de cómo pagaste: le paso lo demás, y si no
    // queda nada, el panel tal cual.
    return enGastos(() => {
      if (funcion.pregunta.busqueda) buscarEnGastos(funcion.pregunta.busqueda);
    });
  }
  cerrarFunciones(false);
  const abrirPestana = (url) => chrome.tabs.create({ url });
  if (accion === "csvGrafico") onCsvGrafico();
  else if (accion === "presupuesto") enGastos(() => (el.presupuestoAnadir.hidden ? el.presupuestoVer.click() : editarPresupuesto()));
  else if (accion === "tramos") enGastos(abrirTramos);
  else if (accion === "cajero") enGastos(abrirCajero);
  else if (accion === "pendientes") enGastos(abrirPendientes);
  else if (accion === "retenciones") enGastos(abrirRetenciones);
  else if (accion === "porCobrar") enGastos(() => abrirPorCobrar());
  else if (accion === "empresa") enGastos(abrirEmpresa);
  else if (accion === "gente") enGastos(abrirGente);
  else if (accion === "curva") enGastos(abrirCurva);
  else if (accion === "ensayo") enGastos(abrirEnsayo);
  else if (accion === "horas") enGastos(abrirHoras);
  else if (accion === "indiceCafe" || accion === "archivados" || accion === "cajon" || accion === "frente") {
    enGastos(abrirViajes);
    ({ indiceCafe: el.viajesAbrirIndice, cajon: el.viajesAbrirCajon, frente: el.viajesAbrirFrente }[accion] ?? el.viajesAbrirArchivo).click();
  } else if (accion === "tarjetaViaje") abrirPestana(`/paginas/resumen.html?viaje=${encodeURIComponent(viajes.activo)}`);
  else if (accion === "recibo") enGastos(() => abrirRecibo(diaDelRecibo()));
  else if (accion === "papelera") enGastos(abrirPapelera);
  else if (accion === "tiques") enGastos(abrirGaleria);
  else if (accion === "diario") abrirPestana(`/paginas/diario.html?viaje=${encodeURIComponent(viajes.activo)}`);
  else if (accion === "saldo") {
    enGastos(abrirTarjetasViaje);
    el.saldoCantidad.focus();
  } else if (accion === "vacaciones") {
    enGastos(abrirViajes);
    editarVacas();
  } else if (accion === "anio") abrirPestana(`/paginas/resumen.html?anio=${aniosConGastos(todosLosViajes(viajes))[0]}`);
  else if (accion === "ensenar") abrirEnsenar();
  else if (accion === "comision") abrirBurbuja();
  else if (accion === "copiaSeguridad") chrome.runtime.openOptionsPage();
  else if (accion === "bienvenida") abrirPestana("/paginas/bienvenida.html");
  else if (accion === "panel") abrirPanel();
  else if (accion === "alt") onAlt();
  else if (accion === "portapapeles") onPortapapeles();
  else if (accion === "calendario") descargarCalendario();
  else hacerAtajo(accion);
}

let teclaFlash = null;

// La tecla que acabas de pulsar sale un momento abajo, para que se note que
// ha hecho algo aunque el cambio sea pequeño (un copiar, por ejemplo).
function mostrarTecla(tecla, texto) {
  const kbd = document.createElement("kbd");
  kbd.textContent = tecla;
  mostrarFlash([kbd, ` ${texto}`]);
}

function mostrarFlash(contenido, ms = 1300) {
  el.teclaFlash.replaceChildren(...contenido);
  el.teclaFlash.style.setProperty("--dura", `${ms}ms`);
  restartAnimation(el.teclaFlash, "is-visible");
  clearTimeout(teclaFlash);
  teclaFlash = setTimeout(() => el.teclaFlash.classList.remove("is-visible"), ms);
}

const ULTIMA_VEZ_KEY = "ultimaVezVista";
// Solo te lo digo al abrir. Si luego cambias de par, apunto el nuevo y ya.
let ultimaVezMirada = false;

async function mirarUltimaVez() {
  const par = parDeLaSerie;
  const nuevo = ultimoVisto(serie, par);
  if (!nuevo) return;
  try {
    if (!ultimaVezMirada) {
      ultimaVezMirada = true;
      const { [ULTIMA_VEZ_KEY]: visto } = await chrome.storage.local.get(ULTIMA_VEZ_KEY);
      const c = desdeLaUltimaVez(visto, serie, par, tasaAlReves);
      if (c) avisarUltimaVez(c);
    }
    await chrome.storage.local.set({ [ULTIMA_VEZ_KEY]: nuevo });
  } catch (error) {
    console.warn("No se pudo guardar la última tasa vista", error);
  }
}

function avisarUltimaVez(c) {
  const cifra = document.createElement("span");
  cifra.className = "tecla-flash__cambio";
  cifra.dataset.sentido = c.sentido;
  cifra.textContent = textoCambioDia(c);
  setTimeout(() => mostrarFlash([cifra, ` ${tr("ultimaVez.desde", { fecha: fechaCorta(c.desde) })}`], 3600), 550);
}

// Solo sale la primera vez, que es cuando el par lo he elegido yo y no tú: que
// sepas de dónde viene y que se cambia como siempre.
function saludarPorIdioma({ from, idioma }) {
  const bandera = document.createElement("span");
  bandera.className = "tecla-flash__bandera";
  bandera.textContent = banderaDe(idioma) || "🌐";
  const kbd = document.createElement("kbd");
  kbd.textContent = from;
  restartAnimation(el.from, "is-cambiado");
  restartAnimation(el.to, "is-cambiado");
  // Espero a que acabe la entrada del popup, que si no se pierde entre todo.
  setTimeout(() => mostrarFlash([bandera, kbd, ` ${tr("idioma.puesta")}`], 3200), 550);
}

function onAtajo(event) {
  // Con el buscador abierto, las teclas son suyas; Ctrl+K otra vez lo cierra.
  if (!el.funciones.hidden) {
    if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
      event.preventDefault();
      cerrarFunciones();
    }
    return;
  }
  if (!el.novedades.hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      cerrarNovedades();
    }
    return;
  }
  if (!el.ayuda.hidden) {
    if (event.key === "Escape" || event.key === "?") {
      event.preventDefault();
      cerrarAyuda();
    } else if (!event.ctrlKey && !event.metaKey && !event.repeat && pulsarTeclaAyuda(event.key === "/" ? "Slash" : event.code)) {
      event.preventDefault();
    }
    return;
  }
  const t = event.target;
  // Al deshacer un vaciado el foco acaba en Concepto: vacío, ahí no hay texto que rehacer.
  const aRehacer = event.code === "KeyZ" && event.shiftKey && (event.metaKey || event.ctrlKey) && t === el.gastosConcepto && !t.value;
  const enCampo = !aRehacer && (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t.isContentEditable);
  const accion = atajoPara({
    code: event.code, key: event.key, altKey: event.altKey,
    ctrlKey: event.ctrlKey, metaKey: event.metaKey, shiftKey: event.shiftKey, enCampo,
  });
  // Sin nada que deshacer la Z no hace nada, ni siquiera el aviso de abajo. Sin gastos, la X igual.
  if (!accion || (accion === "deshacer" && !quitado && !viajeQuitado && !haySuelto()) || (accion === "rehacer" && !sePuedeRehacer()) || ((accion === "csv" || accion === "compartir" || accion === "copiarTotal") && !gastos.length)
    || (accion === "copiarGasto" && !ultimoGasto(gastos))
    || (accion === "copiarMasCaro" && !gastos.length)
    || (accion === "copiarHoy" && !hoyParaCopiar(viajeActivo(viajes)))
    || (accion === "csvViajes" && !viajes.lista.some((v) => v.gastos.length))
    || ((accion === "copiarTasa" || accion === "copiarTasaAlReves" || accion === "chuleta" || accion === "imprimirChuleta") && rate === null)
    || (accion === "copiarSimbolo" && (rate === null || leerImporte(el.result.value) === null))
    || (accion === "copiarFraseSimbolo" && !fraseSimboloAhora())) return;
  event.preventDefault();
  hacerAtajo(accion);
  // El resumen, la chuleta y las otras divisas ya avisan ellos al copiar, y si falla dicen que ha fallado.
  if (accion !== "funciones" && accion !== "ayuda" && accion !== "compartir" && accion !== "chuleta" && !(accion === "extras" && textoExtras())) {
    const conCmd = event.metaKey || event.ctrlKey;
    const tecla = conCmd ? (accion === "rehacer" ? (esMac ? "⇧⌘Z" : "Ctrl+Shift+Z") : esMac ? "⌘Z" : "Ctrl+Z")
      : accion === "buscar" ? "/"
      : event.altKey ? textoAtajo(event.code, esMac) : event.code.replace(/^Key|^Digit/, "");
    const prefijo = (accion === "rehacer" && !conCmd) || accion === "copiarFrase" || accion === "imprimirChuleta" || accion === "copiarTasaAlReves" || accion === "csvViajes" || accion === "apuntarEfectivo" || accion === "copiarHoy" || accion === "copiarMasCaro" || accion === "copiarFraseSimbolo" ? (esMac ? "⇧" : "Shift+") : "";
    // El de pagar, el discreto y la tasa dicen cómo han quedado, que "cambiar" no te dice a qué.
    const dice = accion === "pago" ? tr("pago.ahora", { nombre: nombrePago() })
      : accion === "discreto" ? tr(discreto ? "discreto.puesto" : "discreto.quitado")
      : accion === "girarTasa" ? el.rateLine.textContent || queHace(accion)
      : accion === "copiarTasa" || accion === "copiarTasaAlReves" ? tr("copiado.tasa", { tasa: tasaParaCopiar(accion === "copiarTasaAlReves") })
      : accion === "copiarSimbolo" ? tr("copiado.tasa", { tasa: textoConSimbolo(leerImporte(el.result.value), el.to.value) })
      : accion === "copiarFraseSimbolo" ? tr("copiado.tasa", { tasa: fraseSimboloAhora() })
      : accion === "copiarTotal" ? tr("copiado.tasa", { tasa: totalParaCopiar(viajeActivo(viajes)) })
      : accion === "copiarHoy" ? tr("copiado.tasa", { tasa: hoyParaCopiar(viajeActivo(viajes)) })
      : accion === "copiarGasto" ? tr("copiado.tasa", { tasa: gastoParaCopiar(ultimoGasto(gastos)) })
      : accion === "copiarMasCaro" ? tr("copiado.tasa", { tasa: gastoParaCopiar(gastoMasCaro(gastos)) })
      : accion === "fijar" ? fijarDice
      : accion === "rango" ? tr(`rango.${dias}.largo`)
      : accion === "extras" ? tr("extras.ninguna")
      : accion === "nuevoViaje" && el.viajesNuevo.hidden ? tr("viajes.lleno", { n: VIAJES_MAX })
      : queHace(accion);
    mostrarTecla(prefijo + tecla, dice);
  }
}

let focoAntesDeAyuda = null;

// Lo que trae la versión nueva. El botón solo sale si vienes de una anterior, y
// se va en cuanto lo has leído.
let novedades = [];

async function cargarNovedades() {
  try {
    const actual = chrome.runtime.getManifest().version;
    const { versionVista } = await chrome.storage.local.get("versionVista");
    novedades = novedadesDesde(versionVista, actual);
    // Sin nada que contar me pongo al día ya, para no arrastrar una versión vieja.
    if (!novedades.length && versionVista !== actual) chrome.storage.local.set({ versionVista: actual });
  } catch (error) {
    console.warn("No se pudieron leer las novedades", error);
  }
  el.abrirNovedades.hidden = !novedades.length;
  if (!novedades.length) return;
  el.abrirNovedades.title = tr("novedades.boton", { version: novedades[0].version });
  el.abrirNovedades.setAttribute("aria-label", el.abrirNovedades.title);
}

function abrirNovedades() {
  if (!novedades.length) return;
  focoAntesDeAyuda = document.activeElement;
  el.novedadesTitulo.textContent = tr("novedades.titulo", { version: novedades[0].version });
  el.novedadesLista.replaceChildren(...novedades.flatMap((n) => n.claves).map((clave, i) => {
    const fila = document.createElement("li");
    fila.className = "ayuda__fila novedades__fila";
    fila.style.setProperty("--i", i);
    fila.textContent = tr(clave);
    return fila;
  }));
  el.novedades.hidden = false;
  el.novedadesCerrar.focus();
}

// Cerrarlas es haberlas leído: el botón no vuelve hasta la siguiente versión.
function cerrarNovedades() {
  if (el.novedades.hidden) return;
  el.novedades.hidden = true;
  novedades = [];
  el.abrirNovedades.hidden = true;
  chrome.storage.local.set({ versionVista: chrome.runtime.getManifest().version });
  (focoAntesDeAyuda === el.abrirNovedades ? el.abrirAyuda : focoAntesDeAyuda)?.focus?.();
}

function pintarAyuda() {
  const alt = esMac ? "⌥" : "Alt+";
  // La / no está en ATAJOS porque va por la tecla y no por el código; sale detrás de la G.
  const atajos = Object.entries(ATAJOS).flatMap((par) => (par[1] === "gastos" ? [par, ["/", "buscar"]] : [par]));
  el.ayudaLista.replaceChildren(...atajos.map(([code, accion], i) => {
    const fila = document.createElement("li");
    fila.className = "ayuda__fila";
    fila.dataset.accion = accion;
    fila.style.setProperty("--i", i);
    const kbd = document.createElement("kbd");
    kbd.textContent = accion === "ayuda" ? "?" : code.replace(/^Key|^Digit/, "");
    const texto = document.createElement("span");
    texto.textContent = queHace(accion);
    fila.append(kbd, texto);
    return fila;
  }));
  pintarTecladoAyuda();
  el.ayudaNota.replaceChildren(
    tr("ayuda.nota", { alt }), document.createElement("br"),
    tr("ayuda.flechas"), document.createElement("br"),
    tr("ayuda.idioma"),
  );
  pintarAtajoSeleccion();
}

// El teclado de encima de la lista. Es un dibujo (aria-hidden): lo que lee el
// lector de pantalla es la lista, que dice lo mismo.
function pintarTecladoAyuda() {
  let n = 0;
  el.ayudaTeclado.replaceChildren(...filasTeclado().map((fila, f) => {
    const linea = document.createElement("div");
    linea.className = "teclado__fila";
    linea.style.setProperty("--f", f);
    linea.append(...fila.map((t) => {
      const tecla = document.createElement("span");
      tecla.className = "teclado__tecla";
      tecla.dataset.code = t.code;
      tecla.textContent = t.tecla;
      if (t.accion) {
        tecla.classList.add("is-atajo");
        // Se encienden una detrás de otra, en diagonal, como al probar un teclado.
        tecla.style.setProperty("--i", n++);
      }
      return tecla;
    }));
    return linea;
  }));
  contarTeclaAyuda(null);
}

function teclaDeAyuda(code) {
  return filasTeclado().flat().find((t) => t.code === code) ?? null;
}

// Lo que hace la tecla, debajo del teclado, y su fila de la lista encendida.
function contarTeclaAyuda(code) {
  const t = code ? teclaDeAyuda(code) : null;
  for (const tecla of el.ayudaTeclado.querySelectorAll(".is-mirada")) tecla.classList.remove("is-mirada");
  for (const fila of el.ayudaLista.querySelectorAll(".is-mirada")) fila.classList.remove("is-mirada");
  if (!t) {
    el.ayudaPie.replaceChildren(tr("ayuda.teclado"));
    el.ayudaPie.classList.remove("is-tecla");
    return;
  }
  el.ayudaTeclado.querySelector(`[data-code="${code}"]`)?.classList.add("is-mirada");
  const kbd = document.createElement("kbd");
  kbd.textContent = t.tecla;
  el.ayudaPie.classList.add("is-tecla");
  if (!t.accion) {
    el.ayudaPie.replaceChildren(kbd, " ", tr("ayuda.libre"));
    return;
  }
  const que = queHace(t.accion);
  el.ayudaPie.replaceChildren(kbd, " ", que);
  // Algunas ya lo dicen entre paréntesis: no lo repito.
  if (t.conShift && !/shift/i.test(que)) el.ayudaPie.append(document.createElement("br"), tr("ayuda.conShift", { que: queHace(t.conShift) }));
  restartAnimation(el.ayudaPie, "is-cambia");
  const fila = el.ayudaLista.querySelector(`[data-accion="${t.accion}"]`);
  if (!fila) return;
  fila.classList.add("is-mirada");
  // A mano y no con scrollIntoView, que movería también el popup de detrás. Lo
  // de arriba lo tapa el teclado pegado, así que cuento desde debajo de él.
  const capa = el.ayuda;
  const tapa = el.ayuda.querySelector(".teclado__caja").getBoundingClientRect().bottom;
  const { top, bottom } = fila.getBoundingClientRect();
  if (top < tapa || bottom > capa.clientHeight) {
    capa.scrollBy({ top: top - (tapa + capa.clientHeight) / 2, behavior: sinMovimiento.matches ? "auto" : "smooth" });
  }
}

// Pulsar de verdad una tecla con la ayuda abierta: se hunde y dice qué hace,
// pero no lo hace, que estás mirando.
function pulsarTeclaAyuda(code) {
  const tecla = el.ayudaTeclado.querySelector(`[data-code="${code}"]`);
  if (!tecla) return false;
  restartAnimation(tecla, "is-pulsada");
  contarTeclaAyuda(code);
  return true;
}

// El de convertir lo seleccionado es de Chrome y lo puedes cambiar: lo pido en
// vez de escribirlo a mano, que si no la ayuda diría uno que ya no vale.
async function pintarAtajoSeleccion() {
  let tecla = "";
  let deGastos = "";
  try {
    const comandos = await chrome.commands.getAll();
    tecla = comandos.find((c) => c.name === "convertir-seleccion")?.shortcut ?? "";
    deGastos = comandos.find((c) => c.name === "abrir-gastos")?.shortcut ?? "";
  } catch (error) {
    console.warn("No se pudieron leer los atajos de Chrome", error);
    return;
  }
  const kbd = document.createElement("kbd");
  kbd.textContent = tecla;
  const [antes, despues] = tr("ayuda.seleccion").split("{tecla}");
  el.ayudaNota.append(document.createElement("br"), ...(tecla ? [antes, kbd, despues] : [tr("ayuda.sinTecla")]));
  if (!deGastos) return;
  const otra = document.createElement("kbd");
  otra.textContent = deGastos;
  const [y, luego] = tr("ayuda.gastosTecla").split("{tecla}");
  el.ayudaNota.append(" ", y, otra, luego);
}

function abrirAyuda() {
  focoAntesDeAyuda = document.activeElement;
  cerrarBandeja();
  cerrarBurbuja();
  cerrarHistorial();
  cerrarGastos();
  cerrarCuenta();
  cerrarComparar();
  pintarAyuda();
  el.ayuda.hidden = false;
  el.abrirAyuda.setAttribute("aria-expanded", "true");
  el.ayudaCerrar.focus();
}

function cerrarAyuda() {
  if (el.ayuda.hidden) return;
  el.ayuda.hidden = true;
  el.abrirAyuda.setAttribute("aria-expanded", "false");
  focoAntesDeAyuda?.focus?.();
}

// Las pistas de los botones dicen su atajo, para ir aprendiéndolos sin abrir
// la ayuda.
function ponerPistasDeAtajos() {
  const pista = (accion) => {
    const code = Object.keys(ATAJOS).find((c) => ATAJOS[c] === accion);
    return code.replace(/^Key|^Digit/, "");
  };
  el.swap.title = tr("intercambiar.titulo", { tecla: pista("intercambiar") });
  el.copiar.title = tr("copiar.titulo", { tecla: pista("copiar") });
  el.abrirGastos.title = `${tr("gastos")} (${pista("gastos")})`;
  el.viaje.title = `${tr("viajes.cambiar")} (${pista("viajes")})`;
  el.abrirCuenta.title = `${tr("cuenta")} (${pista("cuenta")})`;
  el.abrirComparar.title = `${tr("comparar")} (${pista("comparar")})`;
  el.abrirHistorial.title = `${tr("historial")} (${pista("historial")})`;
  el.deshacerBoton.title = `${tr("gastos.deshacer")} (${pista("deshacer")})`;
  for (const boton of el.botonesVista) {
    boton.title = `${boton.title} (${pista(`vista:${boton.dataset.vista}`)})`;
  }
}

// Lo fijo del HTML lleva la clave en data-t (el texto) o data-t-title y
// compañía (los atributos). El español se queda escrito por si esto fallara.
function traducirPagina() {
  document.documentElement.lang = idiomaActual();
  for (const nodo of document.querySelectorAll("[data-t]")) nodo.textContent = tr(nodo.dataset.t);
  for (const atributo of ["title", "aria-label", "placeholder"]) {
    for (const nodo of document.querySelectorAll(`[data-t-${atributo}]`)) {
      nodo.setAttribute(atributo, tr(nodo.getAttribute(`data-t-${atributo}`)));
    }
  }
}

function renderRateLine(from, to) {
  pintarCambioDia();
  pintarFaltas();
  pintarTasaPropia();
  if (rate === null) {
    el.rateLine.textContent = "";
    return;
  }
  el.rateLine.textContent = lineaTasa(rate, from, to, tasaAlReves);
}

// Con la misma divisa a los dos lados no hay nada que cambiar, ni con tu tasa.
function tasaConvertir(from, to) {
  if (from === to) return rate;
  return tasaPropia(tasasPropias, from, to) ?? rate;
}

function pintarTasaPropia(animar = false) {
  const from = el.from.value;
  const to = el.to.value;
  const propia = from === to ? null : tasaPropia(tasasPropias, from, to);
  const nodo = el.tasaPropia;
  nodo.hidden = propia === null;
  if (propia === null) return;
  // El % en el sentido en que la pusiste: el blue es "+20 %" también con el par al revés.
  const puesta = tasasPropias.find((t) => esDelPar(t, from, to));
  const derecho = puesta?.from === from;
  const oficial = rate === null ? null : derecho ? rate : 1 / rate;
  const texto = textoTasaPropia(derecho ? propia : 1 / propia, oficial);
  nodo.textContent = texto;
  nodo.title = tr("propia.titulo", {
    tasa: lineaTasa(propia, from, to, tasaAlReves),
    oficial: rate === null ? "—" : lineaTasa(rate, from, to, tasaAlReves),
  });
  nodo.setAttribute("aria-label", `${texto}. ${nodo.title}`);
  if (animar) restartAnimation(nodo, "is-sellada");
}

function guardarTasasPropias() {
  chrome.storage.local.set({ [PROPIAS_KEY]: tasasPropias }).catch((error) => console.warn("No se pudo guardar tu tasa", error));
}

function onUsarTasaPropia() {
  const r = analisisTimo();
  if (!r) return;
  const from = el.from.value;
  const to = el.to.value;
  tasasPropias = ponerTasaPropia(tasasPropias, from, to, r.tasa);
  guardarTasasPropias();
  pintarTasaPropia(true);
  renderResult();
  pintarTimo();
  restartAnimation(el.timoUsar, "is-hecho");
}

function onQuitarTasaPropia() {
  tasasPropias = quitarTasaPropia(tasasPropias, el.from.value, el.to.value);
  guardarTasasPropias();
  pintarTasaPropia();
  renderResult();
  pintarTimo();
  restartAnimation(el.rateLine, "is-vuelta");
  avisar(tr("propia.quitada"));
}

// Sale de la serie del gráfico, así que solo vale si es de este par: mientras
// llega la del par nuevo, mejor nada que el cambio del anterior.
let parDeLaSerie = "";

function pintarCambioDia(animar = false) {
  const c = parDeLaSerie === `${el.from.value}-${el.to.value}` ? cambioDelDia(serie, tasaAlReves) : null;
  el.cambioDia.hidden = !c;
  pintarRachaTasa(c ? rachaTasa(serie, tasaAlReves) : null, animar);
  pintarMarcaTasa(animar);
  if (!c) return;
  el.cambioDia.textContent = textoCambioDia(c);
  el.cambioDia.dataset.sentido = c.sentido;
  el.cambioDia.title = tr("cambioDia.titulo", { fecha: fechaCorta(c.desde) });
  if (animar) restartAnimation(el.cambioDia, "is-nuevo");
}

// La serie de cinco años, aparte de la del gráfico, que esa va con el periodo
// que tengas puesto. Va a la misma caché que el gráfico de 5 años.
let serieLarga = { par: "", puntos: [] };

async function cargarSerieLarga(from, to, trend) {
  const par = `${from}-${to}`;
  if (serieLarga.par === par) return pintarMarcaTasa();
  const key = `hist:${from}${to}:${RANGOS.at(-1)}`;
  let puntos = dias === RANGOS.at(-1) ? serie : null;
  if (!puntos?.length) {
    const cached = (await loadCache())[key];
    puntos = isFresh(cached) && Array.isArray(cached.puntos) ? cached.puntos : null;
  }
  if (!puntos) {
    try {
      puntos = await fetchHistory(from, to, RANGOS.at(-1));
      saveCache({ [key]: { puntos, day: hoy(), saved: Date.now() } });
    } catch (error) {
      console.warn("No se pudo traer la serie de cinco años", error);
      return;
    }
  }
  if (trend !== trendId) return;
  serieLarga = { par, puntos };
  pintarMarcaTasa(true);
}

function pintarMarcaTasa(animar = false) {
  const m = serieLarga.par === `${el.from.value}-${el.to.value}` ? marcaTasa(serieLarga.puntos, tasaAlReves) : null;
  const antes = el.marcaTasa.hidden ? "" : el.marcaTasa.textContent;
  el.marcaTasa.hidden = !m;
  if (!m) return;
  el.marcaTasa.dataset.tipo = m.tipo;
  el.marcaTasa.textContent = textoMarcaTasa(m);
  el.marcaTasa.title = textoMarcaTasa(m, { largo: true });
  el.marcaTasa.setAttribute("aria-label", el.marcaTasa.title);
  if (animar || antes !== el.marcaTasa.textContent) restartAnimation(el.marcaTasa, "is-nueva");
}

// Una flechita por día, hasta cinco, que se encienden una detrás de otra.
function pintarRachaTasa(r, animar) {
  const antes = el.rachaTasa.hidden ? "" : `${el.rachaTasa.dataset.sentido}${el.rachaTasaFlechas.childElementCount}`;
  el.rachaTasa.hidden = !r;
  if (!r) return;
  el.rachaTasa.dataset.sentido = r.sentido;
  el.rachaTasaTexto.textContent = textoRachaTasa(r);
  el.rachaTasa.title = textoRachaTasa(r, { largo: true, fecha: fechaCorta(r.desde) });
  el.rachaTasa.setAttribute("aria-label", el.rachaTasa.title);
  const n = Math.min(r.dias, 5);
  if (animar || antes !== `${r.sentido}${n}`) {
    el.rachaTasaFlechas.replaceChildren(...Array.from({ length: n }, (_, i) => {
      const flecha = document.createElement("span");
      flecha.textContent = r.sentido === "sube" ? "▲" : "▼";
      flecha.style.setProperty("--i", i);
      return flecha;
    }));
  }
}

function onDarLaVueltaATasa() {
  tasaAlReves = !tasaAlReves;
  renderRateLine(el.from.value, el.to.value);
  pintarCambioDia(true);
  restartAnimation(el.rateLine, "is-vuelta");
  guardarTasaAlReves();
}

function renderUpdated() {
  // Lo del BCE (las 16:00, sus festivos) no vale para las que no publica él.
  if (parDeMercado(el.from.value, el.to.value)) {
    el.updated.textContent = rateDate ? tr("mercado.fecha", { fecha: fechaCorta(rateDate) }) : "";
    el.updated.classList.toggle("is-hoy", Boolean(rateDate) && rateDate >= hoy());
    el.updated.title = tr("mercado.titulo");
    el.tasaVieja.hidden = true;
    pintarAnilloTasa(null);
    return;
  }
  el.updated.textContent = textoActualizado(rateDate);
  pintarAnilloTasa(rateDate);
  // La de hoy lleva su puntito verde; la vieja ya sale en ámbar.
  el.updated.classList.toggle("is-hoy", rateDate === hoy());
  el.updated.title = rateDate
    ? [tr("bce.titulo", { fecha: fechaLarga(rateDate), hora: horaCorta(horaBce(rateDate)) }), textoProximaTasa(proximaTasa(rateDate))].filter(Boolean).join(". ")
    : "";
  pintarTasaVieja();
}

// El anillo del pie se va cerrando hasta la siguiente tasa del BCE. Con el
// popup abierto un rato, lo repaso cada minuto; más a menudo no se notaría.
let fechaDelAnillo = null;

function pintarAnilloTasa(fecha) {
  fechaDelAnillo = fecha;
  const avance = fecha ? avanceHastaProxima(fecha) : null;
  el.updated.classList.toggle("con-anillo", avance !== null);
  if (avance !== null) el.updated.style.setProperty("--avance", avance.toFixed(3));
}

setInterval(() => fechaDelAnillo && pintarAnilloTasa(fechaDelAnillo), 60000);

// Mientras pido la nueva no la saco: casi siempre llega y sería un parpadeo.
// Si ya estaba y la has pulsado, se queda dando vueltas hasta que responda.
function pintarTasaVieja() {
  const vieja = rate !== null && el.from.value !== el.to.value ? tasaVieja(rateDate) : null;
  const mostrar = Boolean(vieja) && (!pidiendoTasa || !el.tasaVieja.hidden);
  if (mostrar && el.tasaVieja.hidden) restartAnimation(el.tasaVieja, "is-nuevo");
  el.tasaVieja.hidden = !mostrar;
  el.tasaVieja.classList.toggle("is-girando", mostrar && pidiendoTasa);
  el.updated.classList.toggle("is-vieja", Boolean(vieja));
  if (!vieja) return;
  el.tasaViejaTexto.textContent = textoTasaVieja(vieja.fecha);
  el.tasaVieja.title = vieja.dias === 1
    ? tr("vieja.tituloUno", { fecha: fechaLarga(vieja.fecha) })
    : tr("vieja.titulo", { fecha: fechaLarga(vieja.fecha), n: vieja.dias });
  el.tasaVieja.setAttribute("aria-label", el.tasaVieja.title);
}

// Sin red sale un enchufe suelto en vez de la franja roja, y si la tasa
// guardada sigue en pantalla, en un tono tranquilo: se puede seguir convirtiendo.
function showError(message, tipo = null, conGuardada = false) {
  el.errorMessage.textContent = message;
  el.error.classList.toggle("is-sin-red", tipo === "sinRed");
  el.error.classList.toggle("is-guardada", conGuardada);
  el.error.classList.remove("is-enchufado");
  el.error.hidden = false;
}

function clearError() {
  el.error.hidden = true;
  el.errorMessage.textContent = "";
}

function setLoading(active) {
  el.resultBox.classList.toggle("is-loading", active);
  el.status.hidden = !active;
  el.status.textContent = active ? tr("cargando") : "";
  el.swap.disabled = active;
}

// El ancho de un input lo manda el atributo size, no el CSS. Lo ajusto a lo que
// hay escrito para que el código de divisa no se vaya al otro extremo, y si la
// cifra es muy larga encojo la letra: con un millón largo no cabía y se comía
// el último dígito por debajo del código.
function ajustarAncho() {
  const largo = String(el.result.value).length;
  el.result.size = Math.max(largo, 1);

  const tam = largo > 12 ? 22 : largo > 9 ? 27 : 34;
  el.resultBox.style.setProperty("--tam-cifra", `${tam}px`);
}

// La cifra grande gira hasta la nueva, como un cuentakilómetros. En el campo va
// siempre la buena desde el principio: el rodillo va encima y lo tapa mientras
// gira, y cualquier tecla o clic lo quita.
let cuentaResultado = null;

function pararCuentaResultado() {
  if (!cuentaResultado) return;
  cuentaResultado = null;
  el.resultBox.classList.remove("is-rodando");
  el.resultRodillo.replaceChildren();
}

function contarResultado(desde, hasta) {
  pararCuentaResultado();
  if (sinMovimiento.matches || desde === null || hasta === null || desde === hasta) return;
  const yo = {};
  cuentaResultado = yo;

  const baja = hasta < desde;
  const decimales = el.result.value.split(separadorDecimal())[1]?.length ?? 2;
  const columnas = rodillo(desde, hasta, el.result.value, decimales).map((columna) => {
    if (columna.signo && !columna.nuevo) return document.createTextNode(columna.signo);
    if (columna.signo) {
      const signo = document.createElement("span");
      signo.className = "rodillo__signo";
      signo.textContent = columna.signo;
      return signo;
    }
    const nodo = document.createElement("span");
    nodo.className = "rodillo__columna";
    const { cifras } = columna;
    const pasos = cifras.length - 1;
    if (pasos === 0) {
      nodo.textContent = cifras[0];
      return nodo;
    }
    // Una de más al final, que el golpe se pasa un poco y no quede un hueco.
    const tira = [...cifras.map((c) => c ?? " "), (cifras.at(-1) + (baja ? 9 : 1)) % 10];
    const cinta = document.createElement("span");
    cinta.className = "rodillo__cinta";
    cinta.textContent = (baja ? tira.reverse() : tira).join("\n");
    nodo.style.setProperty("--pasos", pasos);
    nodo.classList.add(baja ? "is-baja" : "is-sube");
    nodo.classList.toggle("is-rapida", pasos > 5);
    nodo.append(cinta);
    return nodo;
  });

  el.resultRodillo.style.left = `${el.result.offsetLeft}px`;
  el.resultRodillo.style.top = `${el.result.offsetTop}px`;
  el.resultRodillo.replaceChildren(...columnas);
  el.resultBox.classList.add("is-rodando");

  const giros = el.resultRodillo.getAnimations({ subtree: true });
  Promise.all(giros.map((g) => g.finished))
    .then(() => cuentaResultado === yo && pararCuentaResultado())
    .catch(() => {});
}

for (const tipo of ["pointerdown", "keydown", "focusin"]) {
  document.addEventListener(tipo, pararCuentaResultado, true);
}

function renderResult() {
  pararCuentaResultado();
  pintarColumnaPegada();
  const from = el.from.value;
  const to = el.to.value;

  el.resultCode.textContent = to;
  if (el.amountDivisa.textContent !== from) {
    el.amountDivisa.textContent = from;
    restartAnimation(el.amountDivisa, "is-nueva");
  }

  // El campo que estas tocando se queda como lo has dejado; relleno el otro.
  const escribiendoAbajo = ladoActivo === "result";
  const origen = escribiendoAbajo ? el.result : el.amount;
  const destino = escribiendoAbajo ? el.amount : el.result;
  const valor = leerImporte(origen.value);

  pintarExtras();
  pintarSentidoAviso();
  pintarChuleta();
  pintarFecha();
  pintarTimo();
  pintarCuenta();
  pintarNivel();
  pintarAbanicoDinero();
  pintarDecir();

  if (valor === null) {
    pintarBotonGasto();
    destino.value = "—";
    destino.title = "";
    origen.title = "";
    ajustarAncho();
    el.resultMeta.textContent = "";
    pintarComision();
    pintarCafes();
    pintarHoras();
    pintarPistas();
    pintarComparar();
    return;
  }

  const usada = tasaConvertir(from, to);
  if (usada === null) {
    pintarComision();
    pintarCafes();
    pintarHoras();
    pintarPistas();
    pintarComparar();
    return;
  }

  const convertido = escribiendoAbajo ? valor / usada : valor * usada;
  const antes = escribiendoAbajo ? null : leerImporte(el.result.value);
  destino.value = cifraConversion(convertido);
  pintarCifraCompleta(destino, convertido, escribiendoAbajo ? from : to);
  origen.title = "";
  ajustarAncho();

  const enviados = escribiendoAbajo ? convertido : valor;
  el.resultMeta.textContent = `${cifraConversion(enviados)} ${from}`;
  el.resultMeta.title = "";
  // Con "3,99/lb" arriba, aquí va lo que vale el kilo, que es lo que sabes comparar.
  const { unidad } = escribiendoAbajo ? { unidad: null } : quitarUnidad(el.amount.value);
  const metrica = porUnidadMetrica(convertido, unidad);
  el.resultMeta.classList.toggle("is-unidad", Boolean(metrica));
  if (metrica) {
    el.resultMeta.textContent = `≈ ${nf.format(metrica.valor)} ${to}/${metrica.unidad}`;
    el.resultMeta.title = `${nf.format(valor)} ${from}/${nombreUnidad(unidad)} = ${nf.format(convertido)} ${to}/${nombreUnidad(unidad)} ≈ ${nf.format(metrica.valor)} ${to}/${metrica.unidad}`;
  }
  pintarComision();
  pintarCafes();
  pintarHoras();
  pintarPistas();
  pintarComparar();
  pintarBotonGasto();

  // Solo cuando cambia la cifra grande, que si no parpadea al teclear.
  if (!escribiendoAbajo) contarResultado(antes, leerImporte(el.result.value));
}

function pintarCifraCompleta(campo, valor, divisa) {
  const completa = cifraCompleta(valor);
  campo.title = completa
    ? `${formatoNumero({ minimumFractionDigits: 2, maximumFractionDigits: completa.decimales }).format(completa.valor)} ${divisa}`
    : "";
}

async function refresh() {
  const from = el.from.value;
  const to = el.to.value;
  pintarHoraAlli();
  pintarBillete(to);
  pintarMicrotexto(from, to);
  // Sube también con la misma divisa en los dos lados: si no, la petición que
  // estuviera en vuelo llegaba después y me pisaba el 1 con la tasa vieja.
  const currentRequest = ++requestId;
  refreshExtras(from);
  refreshFecha();

  if (from === to) {
    rate = 1;
    rateDate = null;
    pidiendoTasa = false;
    setLoading(false);
    clearError();
    renderRateLine(from, to);
    renderUpdated();
    renderResult();
    refreshTrend(from, to);
    return;
  }

  clearError();

  const cache = await loadCache();
  if (currentRequest !== requestId) return;

  const cached = cache[`${from}${to}`];
  pidiendoTasa = !isFresh(cached);
  if (cached) {
    // Aunque esté caducada la pinto: ver la tasa de ayer un segundo es mejor
    // que ver un guion. Si sigue valiendo, ya no pido nada.
    rate = cached.rate;
    rateDate = cached.date;
    renderRateLine(from, to);
    renderUpdated();
    renderResult();
  }

  if (isFresh(cached)) {
    refreshTrend(from, to);
    return;
  }

  setLoading(!cached);

  try {
    const data = await fetchRate(from, to);
    if (currentRequest !== requestId) return;

    rate = data.rate;
    rateDate = data.date;
    pidiendoTasa = false;
    renderRateLine(from, to);
    renderUpdated();
    renderResult();
    refreshTrend(from, to);
    if (tasaRenovada(cached, data)) ondaDeTasa();

    saveCache({
      [`${from}${to}`]: { rate: data.rate, date: data.date, day: hoy(), saved: Date.now() },
    });
  } catch (error) {
    if (currentRequest !== requestId) return;
    pidiendoTasa = false;

    if (cached) {
      // Me quedo con lo viejo y aviso, que es más útil que dejarlo en blanco.
      const reintento = el.tasaVieja.classList.contains("is-girando");
      pintarTasaVieja();
      if (reintento) restartAnimation(el.tasaVieja, "is-mal");
      showError(errorMessageFor(error, true), tipoDeFallo(error), true);
      refreshTrend(from, to);
      return;
    }

    rate = null;
    rateDate = null;
    pararCuentaResultado();
    el.result.value = "—";
    el.result.title = "";
    el.resultCode.textContent = "";
    el.resultMeta.textContent = "";
    el.rateLine.textContent = "";
    el.updated.textContent = "";
    pintarAnilloTasa(null);
    pintarFaltas();
    pintarChuleta();
    pintarFecha();
    pintarTimo();
    pintarCuenta();
    pintarComparar();
    pintarComision();
    pintarCafes();
    pintarNivel();
    pintarHoras();
    pintarPistas();
    hideTrend();
    showError(errorMessageFor(error), tipoDeFallo(error));
  } finally {
    if (currentRequest === requestId) setLoading(false);
  }
}

// Llega la tasa de hoy encima de la guardada: una franja de luz baja por el
// popup y cada cifra se enciende justo cuando pasa por ella. Va a velocidad
// constante para que la espera de cada una salga de dónde está.
const ONDA_MS = 900;

function ondaDeTasa() {
  if (sinMovimiento.matches) return;
  const alto = document.documentElement.clientHeight;
  const franja = document.createElement("div");
  franja.className = "onda-tasa";
  franja.setAttribute("aria-hidden", "true");
  document.body.append(franja);
  const banda = franja.offsetHeight;
  franja.animate([{ transform: `translateY(${-banda}px)` }, { transform: `translateY(${alto}px)` }], ONDA_MS)
    .finished.finally(() => franja.remove());

  const cifras = [el.rateLine, el.cambioDia, el.updated, document.querySelector(".result__row"), el.resultMeta, el.trendChange];
  for (const nodo of cifras) {
    if (!nodo || nodo.hidden || !nodo.offsetParent) continue;
    const { top, height } = nodo.getBoundingClientRect();
    if (top > alto) continue;
    // Cuándo le llega el centro de la franja.
    const llega = ((top + height / 2 + banda / 2) / (alto + banda)) * ONDA_MS;
    nodo.style.setProperty("--espera", `${Math.round(llega - 120)}ms`);
    restartAnimation(nodo, "is-al-dia");
    // Otras animaciones van con su clase en el mismo nodo: si se quedara esta,
    // las taparía. animationend sube también desde dentro (el rodillo).
    const quitar = (event) => {
      if (event.animationName !== "al-dia" && event.animationName !== "al-dia-cifra") return;
      nodo.classList.remove("is-al-dia");
      nodo.removeEventListener("animationend", quitar);
    };
    nodo.addEventListener("animationend", quitar);
  }
}

// Las dos divisas se cruzan volando. Para la transición, la de arriba se llama
// "uno" antes y "dos" después, y al revés la otra: así el navegador cree que
// cada una se ha ido al otro lado, que es lo que ha pasado.
function onSwap() {
  if (!document.startViewTransition || sinMovimiento.matches) return darLaVuelta();
  // Ya se cruzan volando; si además giraran las letras no se vería ninguna de las dos.
  el.from.style.viewTransitionName = "divisa-uno";
  el.to.style.viewTransitionName = "divisa-dos";
  const vuelta = document.startViewTransition(() => {
    darLaVuelta(true);
    el.from.style.viewTransitionName = "divisa-dos";
    el.to.style.viewTransitionName = "divisa-uno";
  });
  vuelta.finished.finally(() => {
    el.from.style.viewTransitionName = "";
    el.to.style.viewTransitionName = "";
  });
}

function darLaVuelta(quieto = false) {
  const from = el.from.value;
  buscadores.from.poner(el.to.value, { quieto });
  buscadores.to.poner(from, { quieto });

  restartAnimation(el.swap, "is-swapping");

  // Al dar la vuelta mando yo desde arriba. Si se quedara el lado de abajo, la
  // cantidad que escribiste se recalcularía a partir del resultado y bailaría.
  ladoActivo = "amount";

  if (rate !== null && rate !== 0) {
    rate = 1 / rate;
    renderRateLine(el.from.value, el.to.value);
    renderResult();
  }

  hideTrend();

  savePair(el.from.value, el.to.value);
  apuntarPar();
  refresh();
  programarApunte();
}

// El "= 35,00" que sale dentro del campo mientras escribes una cuenta. Le dejo
// sitio al texto con padding para que lo que tecleas no se meta por debajo.
function pintarCalculo() {
  const texto = el.amount.value;
  const valor = esOperacion(texto) ? leerImporte(texto) : null;
  const hay = valor !== null;
  if (hay) el.calculo.textContent = `= ${nf.format(valor)}`;
  el.calculo.classList.toggle("is-visible", hay);
  el.amount.classList.toggle("is-calculando", hay);
  el.amount.style.setProperty("--hueco-calculo", hay ? `${el.calculo.offsetWidth + 20}px` : "");
}

// Con Enter o al salir del campo, la cuenta se queda en su resultado.
function resolverCalculo(campo) {
  if (!esOperacion(campo.value)) return;
  const valor = leerImporte(campo.value);
  if (valor === null) return;

  campo.value = nf.format(valor);
  if (campo === el.amount) {
    onAmountInput();
    // El fantasma se va hacia la izquierda como si se metiera en el número.
    restartAnimation(el.calculo, "is-resuelto");
  } else {
    onResultInput();
  }
  restartAnimation(campo, "is-resuelto");
}

// Pegar "1.299,00 £" pone el 1299 y las libras de una vez. Si no es un precio
// con su divisa, el navegador pega lo que sea como siempre.
function onPegar(event) {
  const campo = event.currentTarget;
  const lado = campo === el.result ? "result" : "amount";
  const antes = { from: el.from.value, to: el.to.value };
  const texto = event.clipboardData?.getData("text") ?? "";
  const pegado = (lado === "amount" && pegadoDeColumna(texto, antes)) || leerPegado(texto, lado, antes);
  if (!pegado) return;
  event.preventDefault();
  ponerPegado(campo, pegado);
}

// El correo de una reserva, pegado fuera de los campos o en un concepto: si se
// paga allí va a lo pendiente; si ya está pagada, al gasto con sus noches. No
// apunto nada solo: lo dejo relleno y lo confirmas tú.
function onPegarReserva(event) {
  const r = leerReserva(event.clipboardData?.getData("text") ?? "");
  if (!r) return false;
  event.preventDefault();
  if (el.gastos.hidden) abrirGastos();
  const concepto = r.nombre ?? tr("reserva.alojamiento");
  // En tu divisa (Booking en euros) va abajo, como al pegar un precio ahí: así
  // no le doy la vuelta al par.
  if (r.divisa === el.to.value) ponerPegado(el.result, { from: el.from.value, to: el.to.value, cantidad: r.cantidad });
  else ponerPegado(el.amount, { ...destinoPara(r.divisa, { from: el.from.value, to: el.to.value }), cantidad: r.cantidad });

  if (r.aPagar) {
    abrirPendientes();
    el.pendientesConcepto.value = concepto;
    const cantidad = cantidadOrigen();
    el.pendientesCantidad.value = cantidad ? nf.format(cantidad) : "";
    if (r.entrada && r.entrada >= hoy()) el.pendientesVence.value = r.entrada;
    for (const campo of [el.pendientesConcepto, el.pendientesCantidad, el.pendientesVence]) restartAnimation(campo, "is-cambiado");
    // El foco en el concepto, como al abrirlo: en la cantidad, con el cursor al
    // final, el campo estrecho enseñaba "4.000,00" de los 84.000.
    el.pendientesConcepto.focus();
    return true;
  }
  el.gastosConcepto.value = concepto;
  categoriaNueva = "alojamiento";
  categoriaAMano = true;
  pintarCategoriaNueva(true);
  onConceptoGasto();
  nochesNuevas = r.noches ?? 1;
  pintarNoches();
  restartAnimation(el.gastosConcepto, "is-cambiado");
  el.gastosConcepto.focus();
  return true;
}

// Cmd+V sin estar en ningún campo: a la cantidad, y te deja el cursor en ella.
function onPegarFuera(event) {
  const t = event.target;
  if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t.isContentEditable) return;
  if (onPegarReserva(event)) return;
  const texto = event.clipboardData?.getData("text") ?? "";
  const par = { from: el.from.value, to: el.to.value };
  const pegado = pegadoDeColumna(texto, par) || leerPegadoSuelto(texto, par);
  if (!pegado) return;
  event.preventDefault();
  ponerPegado(el.amount, pegado);
  el.amount.focus();
}

// Arrastrar un precio de una web y soltarlo en el panel lateral, sin copiar ni
// pegar. En el popup no se da: al pulsar en la página, Chrome lo cierra.
// Soltado en otro campo (el concepto, una nota), que el navegador meta el texto.
let soltandoId = 0;

const esSoltable = (event) => event.dataTransfer?.types.includes("text/plain")
  && !((event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) && event.target !== el.amount && event.target !== el.result);

function sobreSoltar(event) {
  if (!esSoltable(event)) return dejarDeSoltar();
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
  const caja = el.amount.closest(".field__caja");
  if (!document.body.classList.contains("is-soltando")) caja.dataset.soltar = tr("soltar.aqui");
  document.body.classList.add("is-soltando");
  // dragover llega sin parar mientras está encima; si deja de llegar, se ha ido
  // por fuera de la ventana sin soltar, y dragleave no es de fiar con los hijos.
  clearTimeout(soltandoId);
  soltandoId = setTimeout(dejarDeSoltar, 180);
}

function dejarDeSoltar() {
  clearTimeout(soltandoId);
  document.body.classList.remove("is-soltando");
}

function onSoltar(event) {
  if (!esSoltable(event)) return;
  event.preventDefault();
  dejarDeSoltar();
  const caja = el.amount.closest(".field__caja");
  const leido = leerSoltado(event.dataTransfer.getData("text/plain"), { from: el.from.value, to: el.to.value });
  if (!leido) {
    restartAnimation(caja, "is-mal-soltado");
    mostrarFlash([tr("soltar.nada")], 2200);
    return;
  }
  ponerPegado(el.amount, leido);
  restartAnimation(caja, "is-soltado");
  sonar("moneda");
  el.amount.focus();
}

// Los title, en un rótulo de cristal y no en el recuadro gris de Chrome, que era
// lo único del popup que aún parecía del sistema. Al entrar le quito el title
// (si no, Chrome saca el suyo encima) y al salir se lo devuelvo, salvo que
// mientras tanto alguien le haya puesto otro.
const ROTULO_ESPERA = 450;
const ROTULO_SEGUIDO = 300;
let rotulo = null;
let rotuloDe = null;
let rotuloTexto = "";
let rotuloId = 0;
let rotuloFuera = -Infinity;
let rotuloVigia = null;

function crearRotulo() {
  rotulo = document.createElement("div");
  rotulo.className = "rotulo";
  rotulo.id = "rotulo";
  rotulo.setAttribute("role", "tooltip");
  rotulo.hidden = true;
  document.body.append(rotulo);
  // Si el código le cambia el title mientras se ve (una cifra que se actualiza),
  // el rótulo lo coge y Chrome no saca el suyo.
  rotuloVigia = new MutationObserver(() => {
    if (!rotuloDe?.hasAttribute("title")) return;
    rotuloTexto = rotuloDe.title;
    // Se ha quedado sin nada que decir: fuera, que si no queda un globo vacío.
    if (!rotuloTexto.trim()) return soltarRotulo();
    rotuloDe.removeAttribute("title");
    if (!rotulo.hidden) rotulo.textContent = rotuloTexto;
  });
}

function cogerRotulo(nodo) {
  if (!nodo || nodo === rotuloDe || !nodo.title.trim()) return;
  soltarRotulo();
  rotuloDe = nodo;
  rotuloTexto = nodo.title;
  nodo.removeAttribute("title");
  rotuloVigia.observe(nodo, { attributes: true, attributeFilter: ["title"] });
  const seguido = performance.now() - rotuloFuera < ROTULO_SEGUIDO;
  rotuloId = setTimeout(() => ensenarRotulo(seguido), seguido ? 0 : ROTULO_ESPERA);
}

function ensenarRotulo(seguido) {
  if (!rotuloDe?.isConnected) return soltarRotulo();
  // Con la burbuja del resumen fuera, el rótulo le taparía la hora y los checks.
  if (rotuloDe === el.gastosCompartir && !el.wasap.hidden) return;
  rotulo.textContent = rotuloTexto;
  rotulo.classList.toggle("is-seguido", seguido);
  rotulo.hidden = false;
  const sitio = sitioRotulo(rotuloDe.getBoundingClientRect(), { ancho: rotulo.offsetWidth, alto: rotulo.offsetHeight }, { ancho: innerWidth, alto: innerHeight });
  if (!sitio) return soltarRotulo();
  rotulo.style.translate = `${sitio.x}px ${sitio.y}px`;
  rotulo.style.setProperty("--flecha", `${sitio.flecha}px`);
  rotulo.classList.toggle("is-abajo", sitio.abajo);
  restartAnimation(rotulo, "is-entra");
  if (!rotuloDe.hasAttribute("aria-describedby") && rotuloDe.getAttribute("aria-label") !== rotuloTexto) {
    rotuloDe.setAttribute("aria-describedby", "rotulo");
  }
  // Si lo que tiene el ratón encima desaparece (la lista se repinta), el rótulo se va con él.
  const mirar = () => {
    if (!rotuloDe || rotulo.hidden) return;
    if (!rotuloDe.isConnected) return soltarRotulo();
    requestAnimationFrame(mirar);
  };
  requestAnimationFrame(mirar);
}

function soltarRotulo() {
  clearTimeout(rotuloId);
  rotuloVigia?.disconnect();
  if (rotulo && !rotulo.hidden) {
    rotulo.hidden = true;
    rotuloFuera = performance.now();
  }
  if (rotuloDe) {
    if (!rotuloDe.hasAttribute("title")) rotuloDe.title = rotuloTexto;
    if (rotuloDe.getAttribute("aria-describedby") === "rotulo") rotuloDe.removeAttribute("aria-describedby");
  }
  rotuloDe = null;
}

function onRotuloEncima(event) {
  if (event.pointerType === "touch") return;
  // El que ya tiene el rótulo no tiene title ahora: si el ratón está dentro, me quedo.
  if (rotuloDe?.contains(event.target)) return;
  const nodo = event.target.closest?.("[title]");
  if (nodo) cogerRotulo(nodo);
  else soltarRotulo();
}

function onRotuloFuera(event) {
  if (rotuloDe && !rotuloDe.contains(event.relatedTarget)) soltarRotulo();
}

// Con el teclado también, que el title de Chrome con el foco no sale nunca.
function onRotuloFoco(event) {
  const nodo = event.target.closest?.("[title]");
  if (nodo === event.target && nodo.matches(":focus-visible")) cogerRotulo(nodo);
}

// La columna que acabas de pegar, para devolverla convertida línea a línea. Se
// olvida en cuanto tocas la cantidad, que ya no sería la misma.
let columnaPegada = null;

function pintarColumnaPegada() {
  const sigue = columnaPegada && columnaPegada.from === el.from.value && el.from.value !== el.to.value;
  el.columnaCopiar.hidden = !sigue;
  if (!sigue || el.columnaCopiar.classList.contains("is-hecho")) return;
  el.columnaCopiarTexto.textContent = tr("columna.copiar", { n: columnaPegada.cantidades.length, to: el.to.value });
  el.columnaCopiar.title = tr("columna.titulo");
}

function olvidarColumna() {
  if (!columnaPegada) return;
  columnaPegada = null;
  pintarColumnaPegada();
}

async function onCopiarColumna() {
  const texto = columnaPegada && columnaConvertida(columnaPegada.cantidades, rate);
  const bien = Boolean(texto) && await copiar(texto);
  const boton = el.columnaCopiar;
  boton.classList.toggle("is-fallo", !bien);
  el.columnaCopiarTexto.textContent = bien ? tr("columna.copiadas", { n: columnaPegada.cantidades.length }) : tr("columna.sinTasa");
  restartAnimation(boton, "is-hecho");
  clearTimeout(boton.vuelta);
  boton.vuelta = setTimeout(() => {
    boton.classList.remove("is-hecho", "is-fallo");
    pintarColumnaPegada();
  }, 1600);
}

// Varias líneas con precios: la cantidad se queda con la suma escrita como cuenta.
function pegadoDeColumna(texto, par) {
  const columna = leerColumna(texto, par);
  return columna && { ...columna, texto: cuentaDeColumna(columna.cantidades) };
}

function ponerPegado(campo, pegado) {
  const lado = campo === el.result ? "result" : "amount";
  const antes = { from: el.from.value, to: el.to.value };
  const cambia = pegado.from !== antes.from || pegado.to !== antes.to;
  const vuelta = pegado.from === antes.to && pegado.to === antes.from;
  // Con la vuelta la tasa vale al revés; con otra divisa no vale de nada y
  // prefiero no enseñar un resultado con la tasa vieja mientras llega la nueva.
  if (vuelta && rate) rate = 1 / rate;
  else if (cambia) rate = null;

  buscadores.from.poner(pegado.from);
  buscadores.to.poner(pegado.to);
  campo.value = pegado.texto ?? nf.format(pegado.cantidad);
  if (lado === "result") onResultInput();
  else onAmountInput();
  restartAnimation(campo, "is-cambiado");
  marcarTocado();

  const divisa = lado === "result" ? pegado.to : pegado.from;
  // Con una columna la etiqueta caería encima del total de la cuenta.
  if (!pegado.texto) soltarEtiqueta(campo, divisa);
  columnaPegada = pegado.cantidades ? { cantidades: pegado.cantidades, from: pegado.from } : null;
  pintarColumnaPegada();
  if (columnaPegada) restartAnimation(el.columnaCopiar, "is-entra");
  if (cambia) {
    restartAnimation(lado === "result" ? el.to : el.from, "is-cambiado");
    if (vuelta) restartAnimation(el.swap, "is-swapping");
    onCurrencyChange();
  }
}

// La etiqueta con la divisa que he leído, que sube y se va.
function soltarEtiqueta(campo, divisa) {
  campo.parentElement.querySelector(".pegado")?.remove();
  const etiqueta = document.createElement("span");
  etiqueta.className = "pegado";
  etiqueta.setAttribute("aria-hidden", "true");
  etiqueta.textContent = divisa;
  campo.parentElement.appendChild(etiqueta);
  etiqueta.addEventListener("animationend", () => etiqueta.remove());
}

function onFlechaCantidad(event) {
  if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
  if (event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  moverCantidad(event.key === "ArrowUp" ? 1 : -1, event.shiftKey, event.altKey);
}

// Escape cierra el popup, y con una cantidad escrita casi siempre querías
// borrarla. Con algo abierto encima manda eso, que tiene su propio Escape.
function onEscapeCantidad(event) {
  if (event.key !== "Escape" || el.amount.value === "") return;
  const abierto = [el.bandeja, el.burbuja, el.historial, el.cuenta, el.comparar, el.gastos].some((panel) => !panel.hidden);
  if (abierto) return;
  event.preventDefault();
  el.amount.value = "";
  restartAnimation(el.amount, "is-vaciada");
  onAmountInput();
  marcarTocado();
}

function cantidadAUno() {
  ladoActivo = "amount";
  el.amount.value = "1";
  restartAnimation(el.amount, "is-resuelto");
  onAmountInput();
  marcarTocado();
}

function moverCantidad(sentido, grande, porDiez = false) {
  const antes = leerImporte(el.amount.value);
  const valor = porDiez ? pasoPorDiez(antes, sentido) : pasoCantidad(antes, sentido, grande);
  el.amount.value = Number.isInteger(valor) ? nfEntero.format(valor) : nf.format(valor);
  el.amount.classList.remove(sentido > 0 ? "is-baja" : "is-sube");
  restartAnimation(el.amount, sentido > 0 ? "is-sube" : "is-baja");
  onAmountInput();
  marcarTocado();
}

// Solo con el foco puesto, como los campos numéricos de Chrome: si no, al bajar
// por el popup con el ratón encima te cambiaría la cantidad sin querer.
let ruedaAcumulada = 0;
function onRuedaCantidad(event) {
  if (document.activeElement !== el.amount || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  // Con Shift, el Mac convierte la rueda en horizontal.
  const delta = event.deltaY || event.deltaX;
  const { pasos, resto } = pasosRueda(ruedaAcumulada, event.deltaMode === 0 ? delta : delta * RUEDA_PASO);
  ruedaAcumulada = resto;
  for (let i = 0; i < Math.abs(pasos); i++) moverCantidad(Math.sign(pasos), event.shiftKey);
}

function onAmountInput() {
  ladoActivo = "amount";
  pintarCalculo();
  const amount = leerImporte(el.amount.value);
  const invalid = el.amount.value.trim() !== "" && amount === null;

  el.amount.setAttribute("aria-invalid", String(invalid));
  el.amountError.hidden = !invalid;
  el.amountError.textContent = invalid ? tr("cantidad.invalida") : "";

  renderResult();
  guardarCantidad();
}

function onResultInput() {
  ladoActivo = "result";
  ajustarAncho();
  const valor = leerImporte(el.result.value);
  const invalid = el.result.value.trim() !== "" && valor === null;

  el.result.setAttribute("aria-invalid", String(invalid));
  if (invalid) {
    el.amount.value = "—";
    el.resultMeta.textContent = "";
    return;
  }

  // Un valor invalido arriba deja de serlo en cuanto escribo aqui abajo.
  el.amount.setAttribute("aria-invalid", "false");
  el.amountError.hidden = true;
  el.amountError.textContent = "";

  renderResult();
  guardarCantidad();
}

let avisoCopiado = null;

const fraseSimboloAhora = () => (rate === null ? ""
  : fraseConSimbolo({ cantidad: leerImporte(el.amount.value), from: el.from.value, valor: leerImporte(el.result.value), to: el.to.value }));

// Con Shift la frase entera; con Alt, la cifra con su símbolo ("42,79 $"), que
// es como se escribe en un mensaje. Con los dos, la frase con símbolos.
async function onCopiar(entera = false, conSimbolo = false) {
  const valor = leerImporte(el.result.value);
  if (valor === null || rate === null) return;
  // Si lo copias es que era esa: la apunto ya, sin esperar.
  tocado = true;
  apuntarAhora();
  const par = { cantidad: leerImporte(el.amount.value), from: el.from.value, valor, to: el.to.value };
  const frase = !entera ? "" : conSimbolo ? fraseConSimbolo(par) : fraseParaCopiar(par);
  if (entera && !frase) return;
  const simbolo = !entera && conSimbolo ? textoConSimbolo(valor, el.to.value) : "";
  const bien = await copiar(frase || simbolo || textoParaCopiar(valor));
  avisar(tr(!bien ? "copiar.fallo" : frase ? "copiado.frase" : "copiado"), bien);
  if (bien && (frase || simbolo)) soltarFrase(frase || simbolo);
}

const letraAhora = () => cantidadEnLetra(leerImporte(el.result.value), el.to.value);

// En letra, como en un cheque. Solo desde Ctrl+K: las letras de los atajos
// están todas cogidas.
async function copiarEnLetra() {
  const texto = letraAhora();
  if (!texto) return;
  tocado = true;
  apuntarAhora();
  const bien = await copiar(texto);
  avisar(tr(bien ? "copiado" : "copiar.fallo"), bien);
  if (bien) soltarFrase(texto, true);
}

// Un clic es para escribir en él; con doble clic lo copias sin ir al botón. El
// doble clic también selecciona una palabra, y la cifra la quiero entera.
async function onCopiarCifra(event) {
  if (leerImporte(el.result.value) === null || rate === null) return;
  el.result.select();
  restartAnimation(el.result, "is-copiada");
  await onCopiar(event.shiftKey, event.altKey);
}

// La frase sube desde el botón para que veas qué se ha llevado el portapapeles.
function soltarFrase(frase, enLetra = false) {
  el.copiar.parentElement.querySelector(".copiar__frase")?.remove();
  const globo = document.createElement("span");
  globo.className = enLetra ? "copiar__frase copiar__frase--letra" : "copiar__frase";
  globo.setAttribute("aria-hidden", "true");
  globo.textContent = frase;
  el.copiar.parentElement.appendChild(globo);
  // En letra lleva dos animaciones: la que manda es la del globo, no la de escribir.
  globo.addEventListener("animationend", (event) => event.animationName === "globo-frase" && globo.remove());
}

// Con Shift o Alt pulsado el botón ya dice lo que va a copiar, antes de hacer clic.
let conShift = false;
let conAlt = false;
const etiquetaCopiar = () => (conShift ? tr("copiar.frase")
  : conAlt && isValidCode(el.to.value) ? tr("copiar.simbolo", { simbolo: simboloDe(el.to.value) })
  : tr("copiar"));

function onShift(event) {
  const shift = event.type === "blur" ? false : event.shiftKey;
  // Alt solo con el ratón encima: escribiendo, Alt es la tecla de los atajos y
  // Alt+C copia la cifra a secas.
  const alt = event.type === "blur" || event.type === "mouseleave" ? false : event.altKey && el.copiar.matches(":hover");
  // Las filas del reloj también copian así, y lo enseñan igual que el botón.
  el.historial.classList.toggle("is-frase", shift);
  el.historial.classList.toggle("is-simbolo", !shift && event.type !== "blur" && event.altKey === true);
  if (shift === conShift && alt === conAlt) return;
  const antes = etiquetaCopiar();
  conShift = shift;
  conAlt = alt;
  el.copiar.classList.toggle("is-frase", conShift);
  el.copiar.classList.toggle("is-simbolo", conAlt && !conShift);
  if (el.copiar.classList.contains("is-hecho") || antes === etiquetaCopiar()) return;
  el.copiarTexto.textContent = etiquetaCopiar();
  if (conAlt && !conShift) restartAnimation(el.copiarTexto, "is-simbolo-entra");
}

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    sonar("copiar");
    return true;
  } catch (error) {
    // El portapapeles moderno puede negarse según cómo esté el foco. El truco
    // del campo oculto es viejo pero no pide permisos y aquí siempre funciona.
    if (copiarALaAntigua(texto)) {
      sonar("copiar");
      return true;
    }
    console.warn("No se pudo copiar", error);
    return false;
  }
}

function copiarALaAntigua(texto) {
  const campo = document.createElement("textarea");
  campo.value = texto;
  campo.setAttribute("aria-hidden", "true");
  campo.style.cssText = "position:fixed;top:-100px;opacity:0";
  document.body.appendChild(campo);

  try {
    campo.select();
    return document.execCommand("copy");
  } catch (error) {
    return false;
  } finally {
    campo.remove();
    el.result.focus();
  }
}

function avisar(texto, bien = false) {
  el.copiarTexto.textContent = texto;
  el.copiar.classList.add("is-hecho");
  // El ✓ y las chispas, solo cuando de verdad se ha copiado.
  if (bien) restartAnimation(el.copiar, "is-bien");
  else el.copiar.classList.remove("is-bien");

  clearTimeout(avisoCopiado);
  avisoCopiado = setTimeout(() => {
    el.copiarTexto.textContent = etiquetaCopiar();
    el.copiar.classList.remove("is-hecho", "is-bien");
  }, 1400);
}

const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

function banderaPastilla(code) {
  const bandera = document.createElement("span");
  bandera.className = "reciente__bandera";
  bandera.setAttribute("aria-hidden", "true");
  bandera.textContent = banderaDivisa(code);
  return bandera;
}

// La chincheta va fuera del botón y no dentro: un botón no puede llevar otro.
function crearPastilla(par) {
  const caja = document.createElement("span");
  caja.className = "reciente-caja";
  caja.dataset.par = `${par.from}${par.to}`;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "reciente is-nueva";
  boton.setAttribute("aria-label", tr("reciente.aria", { de: nombreDe(par.from), a: nombreDe(par.to) }));

  const de = document.createElement("span");
  de.textContent = par.from;
  const flecha = document.createElement("span");
  flecha.className = "reciente__flecha";
  flecha.setAttribute("aria-hidden", "true");
  flecha.textContent = "→";
  const a = document.createElement("span");
  a.textContent = par.to;

  // Solo la de destino: con las dos, tres pastillas ya no cabían en una fila.
  boton.append(de, flecha, banderaPastilla(par.to), a);
  boton.addEventListener("click", () => onReciente(par));
  // Si no la quito, al reordenar vuelve a entrar con rebote: sacar un nodo del
  // DOM y meterlo otra vez reinicia sus animaciones.
  boton.addEventListener("animationend", () => boton.classList.remove("is-nueva"));

  const fijar = document.createElement("button");
  fijar.type = "button";
  fijar.className = "reciente__fijar";
  fijar.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 1.5h3M5 1.5v3L3 7h6L7 4.5v-3M6 7v3.5"/></svg>';
  fijar.addEventListener("click", () => onFijar(par.from, par.to));
  caja.append(boton, fijar);
  return caja;
}

function pintarFijo(caja, par) {
  caja.classList.toggle("is-fija", Boolean(par.fijo));
  const fijar = caja.querySelector(".reciente__fijar");
  const datos = { de: par.from, a: par.to };
  fijar.title = tr(par.fijo ? "reciente.soltar" : "reciente.fijar", datos);
  fijar.setAttribute("aria-label", fijar.title);
  fijar.setAttribute("aria-pressed", String(Boolean(par.fijo)));
}

function onFijar(from, to) {
  const nuevos = fijarReciente(recientes, from, to);
  const caja = () => el.recientes.querySelector(`[data-par="${from}${to}"]`);
  if (nuevos === recientes) {
    restartAnimation(caja(), "is-mal");
    mostrarFlash([tr("reciente.lleno", { n: FIJOS_MAX })], 2200);
    return;
  }
  recientes = nuevos;
  guardarRecientes();
  pintarRecientes();
  const fijar = caja()?.querySelector(".reciente__fijar");
  fijar?.focus();
  if (caja()?.classList.contains("is-fija")) restartAnimation(fijar, "is-clavada");
}

function pintarRecientes() {
  const visibles = recientesVisibles(recientes, el.from.value, el.to.value);

  const antes = new Map();
  for (const p of el.recientes.children) antes.set(p.dataset.par, p.getBoundingClientRect());

  const pastillas = visibles.map((par, i) => {
    const vieja = el.recientes.querySelector(`[data-par="${par.from}${par.to}"]`);
    const pastilla = vieja ?? crearPastilla(par);
    pastilla.style.setProperty("--i", i);
    pintarFijo(pastilla, par);
    return pastilla;
  });
  el.recientes.replaceChildren(...pastillas);
  el.recientes.hidden = pastillas.length === 0;

  if (sinMovimiento.matches) return;

  // Las que ya estaban se deslizan desde donde estaban hasta su sitio nuevo, en
  // vez de saltar de golpe.
  for (const pastilla of pastillas) {
    const donde = antes.get(pastilla.dataset.par);
    if (!donde) continue;
    const ahora = pastilla.getBoundingClientRect();
    const dx = donde.left - ahora.left;
    const dy = donde.top - ahora.top;
    if (dx === 0 && dy === 0) continue;
    pastilla.animate(
      [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
      { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }
}

function apuntarPar() {
  recientes = apuntarReciente(recientes, el.from.value, el.to.value);
  guardarRecientes();
  pintarRecientes();
}

function onReciente(par) {
  buscadores.from.poner(par.from);
  buscadores.to.poner(par.to);
  restartAnimation(el.from, "is-cambiado");
  restartAnimation(el.to, "is-cambiado");
  onCurrencyChange();
}

async function cargarRango() {
  try {
    const guardado = await chrome.storage.local.get(RANGO_KEY);
    return leerRango(guardado[RANGO_KEY]);
  } catch (error) {
    console.warn("No se pudo leer el rango", error);
  }
  return RANGO_POR_DEFECTO;
}

async function guardarRango(valor) {
  try {
    await chrome.storage.local.set({ [RANGO_KEY]: valor });
  } catch (error) {
    console.warn("No se pudo guardar el rango", error);
  }
}

function marcarRango() {
  el.grupoRangos.style.setProperty("--indice", RANGOS.indexOf(dias));
  for (const boton of el.rangos) {
    const suyo = Number(boton.dataset.dias) === dias;
    boton.classList.toggle("is-activo", suyo);
    boton.setAttribute("aria-pressed", String(suyo));
  }
}

function onRango(event) {
  ponerRango(Number(event.currentTarget.dataset.dias));
}

function ponerRango(nuevos) {
  if (nuevos === dias) return;

  dias = nuevos;
  marcarRango();
  guardarRango(dias);
  refreshTrend(el.from.value, el.to.value);
}

function onCurrencyChange() {
  savePair(el.from.value, el.to.value);
  apuntarPar();
  refresh();
  programarApunte();
}

function bindEvents() {
  el.form.addEventListener("submit", (event) => event.preventDefault());
  el.amount.addEventListener("input", onAmountInput);
  el.result.addEventListener("input", onResultInput);
  el.amount.addEventListener("input", marcarTocado);
  el.amount.addEventListener("input", olvidarColumna);
  el.columnaCopiar.addEventListener("click", onCopiarColumna);
  el.gastosEjemplos.addEventListener("click", onEjemploGasto);
  el.result.addEventListener("input", marcarTocado);
  el.amount.addEventListener("paste", onPegar);
  el.amount.addEventListener("keydown", onFlechaCantidad);
  el.amount.addEventListener("keydown", onEscapeCantidad);
  el.amount.addEventListener("wheel", onRuedaCantidad, { passive: false });
  document.addEventListener("paste", onPegarFuera);
  document.addEventListener("dragover", sobreSoltar);
  crearRotulo();
  for (const select of [el.compararCon, el.suscripcionesDivisa, el.tramosDivisa, el.frenteA, el.frenteB]) cristalizar(select);
  document.addEventListener("pointerover", onRotuloEncima);
  document.addEventListener("pointerout", onRotuloFuera);
  document.addEventListener("focusin", onRotuloFoco);
  document.addEventListener("focusout", (event) => event.target === rotuloDe && soltarRotulo());
  // Pulsar o mover la página casi siempre cambia lo que hay debajo.
  for (const tipo of ["pointerdown", "wheel", "keydown"]) document.addEventListener(tipo, soltarRotulo, { capture: true, passive: true });
  addEventListener("scroll", soltarRotulo, { capture: true, passive: true });
  addEventListener("blur", soltarRotulo);
  document.addEventListener("drop", onSoltar);
  el.amount.addEventListener("animationend", () => el.amount.classList.remove("is-sube", "is-baja", "is-recuperada"));
  el.result.addEventListener("paste", onPegar);
  el.result.addEventListener("focus", () => el.result.select());
  for (const campo of [el.amount, el.result]) {
    campo.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        resolverCalculo(campo);
        apuntarAhora();
      }
    });
    campo.addEventListener("blur", () => resolverCalculo(campo));
    campo.addEventListener("animationend", () => campo.classList.remove("is-resuelto"));
  }
  el.calculo.addEventListener("animationend", () => el.calculo.classList.remove("is-resuelto"));
  el.swap.addEventListener("click", onSwap);
  el.retry.addEventListener("click", refresh);
  el.copiar.addEventListener("click", (event) => onCopiar(event.shiftKey, event.altKey));
  el.result.addEventListener("dblclick", onCopiarCifra);
  el.result.addEventListener("animationend", (event) => {
    if (event.animationName === "copiada") el.result.classList.remove("is-copiada");
  });
  document.addEventListener("keydown", onShift);
  document.addEventListener("keyup", onShift);
  window.addEventListener("blur", onShift);
  el.copiar.addEventListener("mouseenter", onShift);
  el.copiar.addEventListener("mouseleave", onShift);
  for (const boton of el.rangos) boton.addEventListener("click", onRango);
  el.rejilla.addEventListener("pointerdown", agarrarCelda);
  el.rejilla.addEventListener("pointermove", arrastrarCelda);
  el.rejilla.addEventListener("pointerup", soltarCelda);
  el.rejilla.addEventListener("pointercancel", soltarCelda);
  el.rejilla.addEventListener("keydown", onTeclaRejilla);
  el.rejilla.addEventListener("click", (event) => {
    if (!celdaSoltada) return;
    event.stopPropagation();
    event.preventDefault();
  }, true);
  el.compararCon.addEventListener("change", () => ponerComparar(el.compararCon.value));
  el.compararQuitar.addEventListener("click", () => ponerComparar(null));
  el.trendFoto.addEventListener("click", onFotoGrafico);
  el.trendCsv.addEventListener("click", onCsvGrafico);
  el.lienzo.addEventListener("pointermove", onPunteroGrafico);
  el.lienzo.addEventListener("pointerdown", empezarMedida);
  el.lienzo.addEventListener("pointerup", soltarMedida);
  el.lienzo.addEventListener("pointercancel", soltarMedida);
  el.lienzo.addEventListener("pointerleave", () => {
    dejarDeMirar();
    if (!midiendo) quitarMedida();
  });
  el.lienzo.addEventListener("keydown", onTeclaGrafico);
  el.lienzo.addEventListener("click", () => {
    // Si venías de arrastrar, el clic de soltar no es para ir al día.
    if (yaMedido) {
      yaMedido = false;
      return;
    }
    irAlDia(false);
  });
  el.punto.addEventListener("animationend", () => el.punto.classList.remove("is-pulsado"));
  el.lienzo.addEventListener("focus", () => {
    if (serie.length >= 2 && mirando === null) mirar(serie.length - 1);
  });
  el.lienzo.addEventListener("blur", dejarDeMirar);
  el.cuadritosRejilla.addEventListener("pointerover", (event) => {
    const celda = event.target.closest(".cuadrito[data-i]");
    if (celda) mirarCuadrito(celda);
  });
  el.cuadritosRejilla.addEventListener("pointerleave", () => {
    if (cuadritos) mirarCuadrito(null);
    dejarDeMirar();
  });
  el.cuadritosRejilla.addEventListener("click", (event) => {
    if (event.target.closest(".cuadrito[data-i]")) irAlDia(false);
  });
  for (const boton of el.botonesVista) {
    boton.addEventListener("click", () => cambiarVista(boton.dataset.vista));
  }
  el.vistas.addEventListener("keydown", onTeclaVistas);
  el.suscripcionesForm.addEventListener("submit", onAnadirSuscripcion);
  el.suscripcionesAbrir.addEventListener("click", abrirFormSuscripcion);
  el.suscripcionesCalendario.addEventListener("click", descargarCobros);
  el.cobrosAnioAbrir.addEventListener("click", onCobrosAnio);
  el.suscripcionesCerrar.addEventListener("click", cerrarFormSuscripcion);
  el.suscripcionesForm.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarFormSuscripcion();
  });
  for (const campo of [el.suscripcionesNombre, el.suscripcionesImporte, el.suscripcionesDivisa]) {
    campo.addEventListener(campo === el.suscripcionesDivisa ? "change" : "input", () => {
      campo.classList.remove("is-mal");
      notaSuscripcion(null);
    });
  }
  el.suscripcionesPeriodo.addEventListener("click", () => {
    periodoNuevo = periodoNuevo === "mes" ? "anio" : "mes";
    // El otro precio es ahora el de antes: lo cambio de sitio, que no se pierda.
    if (conAnual && leerImporte(el.suscripcionesAnualPrecio.value) > 0) {
      [el.suscripcionesImporte.value, el.suscripcionesAnualPrecio.value] = [el.suscripcionesAnualPrecio.value, el.suscripcionesImporte.value];
    }
    pintarPeriodo();
    pintarAnualSuscripcion();
    restartAnimation(el.suscripcionesPeriodo, "is-cambiado");
  });
  // Con Shift, hacia atrás: con ocho de tope, dar la vuelta entera cansa.
  el.suscripcionesEntre.addEventListener("click", (event) => {
    const paso = event.shiftKey ? -1 : 1;
    entreNuevo = ((entreNuevo - 1 + paso + SUSCRIPCION_ENTRE_MAX) % SUSCRIPCION_ENTRE_MAX) + 1;
    pintarEntreSuscripcion();
    restartAnimation(el.suscripcionesEntre, "is-cambiado");
  });
  el.suscripcionesBalanza.addEventListener("click", () => {
    conAnual = !conAnual;
    pintarAnualSuscripcion();
    restartAnimation(el.suscripcionesBalanza, "is-pesa");
    if (conAnual) el.suscripcionesAnualPrecio.focus();
  });
  for (const campo of [el.suscripcionesImporte, el.suscripcionesAnualPrecio]) campo.addEventListener("input", pintarAnualSuscripcion);
  el.suscripcionesDivisa.addEventListener("change", pintarAnualSuscripcion);
  // Enter en el otro precio no apunta: ese no es el que pagas.
  el.suscripcionesAnualPrecio.addEventListener("keydown", (event) => {
    if (event.key === "Enter") event.preventDefault();
  });
  el.suscripcionesViaje.addEventListener("click", () => {
    hastaViaje = hastaViaje ? null : vueltaDelViaje();
    pintarViajeSuscripcion();
    restartAnimation(el.suscripcionesViaje, "is-despega");
  });
  el.suscripcionesRegalo.addEventListener("click", () => {
    conPrueba = !conPrueba;
    pintarRegalo();
    restartAnimation(el.suscripcionesRegalo, "is-abierto");
    if (conPrueba) el.suscripcionesPrueba.focus();
  });
  el.bandejaCerrar.addEventListener("click", () => cerrarBandeja()?.focus());
  el.bandeja.addEventListener("keydown", onTeclaBandeja);
  document.addEventListener("keydown", onAtajo);
  el.abrirAyuda.addEventListener("click", abrirAyuda);
  el.abrirCopia.addEventListener("click", () => chrome.runtime.openOptionsPage());
  document.getElementById("sonido").addEventListener("click", onSonido);
  document.getElementById("alt").addEventListener("click", onAlt);
  document.getElementById("portapapeles").addEventListener("click", onPortapapeles);
  el.copiado.addEventListener("click", onCopiado);
  // Si escribes otra cantidad, ya no hace falta.
  el.amount.addEventListener("input", () => copiado && quitarCopiado());
  document.getElementById("alt-tecla").textContent = esMac ? "⌥" : "Alt";
  pintarAlt();
  el.abrirPanel.hidden = !puedePanel;
  el.abrirPanel.addEventListener("click", abrirPanel);
  el.abrirFunciones.addEventListener("click", abrirFunciones);
  // Sin texto, que en el pie no cabía: el atajo va en el título.
  el.abrirFunciones.title = tr("funciones.botonTitulo", { tecla: esMac ? "⌘K" : "Ctrl+K" });
  el.abrirFunciones.setAttribute("aria-label", el.abrirFunciones.title);
  el.funcionesBuscar.addEventListener("input", pintarFunciones);
  el.funcionesBuscar.addEventListener("keydown", onTeclaFunciones);
  // Pulsar fuera del panel, en lo borroso, lo cierra.
  el.funciones.addEventListener("mousedown", (event) => {
    if (event.target === el.funciones) cerrarFunciones();
  });
  el.abrirNovedades.addEventListener("click", abrirNovedades);
  el.novedadesCerrar.addEventListener("click", cerrarNovedades);
  el.novedades.addEventListener("mousedown", (event) => {
    if (event.target !== el.novedades) return;
    event.preventDefault();
    cerrarNovedades();
  });
  el.novedades.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      el.novedadesCerrar.focus();
    }
  });
  el.ayudaCerrar.addEventListener("click", cerrarAyuda);
  el.ayudaTeclado.addEventListener("mouseover", (event) => {
    const tecla = event.target.closest(".teclado__tecla");
    if (tecla && !tecla.classList.contains("is-mirada")) contarTeclaAyuda(tecla.dataset.code);
  });
  el.ayudaTeclado.addEventListener("mouseleave", () => contarTeclaAyuda(null));
  el.ayudaTeclado.addEventListener("click", (event) => {
    const tecla = event.target.closest(".teclado__tecla");
    if (tecla) pulsarTeclaAyuda(tecla.dataset.code);
  });
  el.ayuda.addEventListener("mousedown", (event) => {
    if (event.target !== el.ayuda) return;
    // Sin esto, el propio clic se lleva el foco al body justo después de
    // devolverlo al botón.
    event.preventDefault();
    cerrarAyuda();
  });
  // Dentro de la ayuda solo hay un botón: el Tabulador no tiene adónde ir fuera.
  el.ayuda.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      el.ayudaCerrar.focus();
    }
  });
  el.abrirHistorial.addEventListener("click", () => viajeBandeja(el.abrirHistorial, el.historial, () => (el.historial.hidden ? abrirHistorial() : cerrarHistorial())));
  el.abrirHistorial.addEventListener("animationend", () => el.abrirHistorial.classList.remove("is-apuntado"));
  el.historialBorrar.addEventListener("click", onBorrarHistorial);
  el.historialCsv.addEventListener("click", () => descargarCsv(csvHistorial(historial), tr("csv.archivoHistorial"), el.historialCsv));
  el.gastosCompartir.addEventListener("click", onCompartir);
  el.gastosCompartir.addEventListener("mouseenter", onWasapEntra);
  el.gastosCompartir.addEventListener("focus", onWasapEntra);
  el.gastosCompartir.addEventListener("mouseleave", ocultarWasap);
  el.gastosCompartir.addEventListener("blur", ocultarWasap);
  el.gastosCompartir.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !el.wasap.hidden) {
      event.stopPropagation();
      ocultarWasap();
    }
  });
  addEventListener("scroll", ocultarWasap, { capture: true, passive: true });
  el.gastosQr.addEventListener("click", abrirQr);
  el.reciboCopiar.addEventListener("click", onCopiarRecibo);
  el.reciboBajar.addEventListener("click", onBajarRecibo);
  el.reciboCerrar.addEventListener("click", cerrarRecibo);
  el.recibo.addEventListener("click", (event) => {
    if (event.target === el.recibo) cerrarRecibo();
  });
  el.recibo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarRecibo();
  });
  el.qrCerrar.addEventListener("click", cerrarQr);
  el.qr.addEventListener("click", (event) => {
    if (event.target === el.qr) cerrarQr();
  });
  el.qr.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarQr();
  });
  el.chuletaCompartir.addEventListener("click", onCompartirChuleta);
  el.extrasCompartir.addEventListener("click", onCompartirExtras);
  el.chuletaImprimir.addEventListener("click", onImprimirChuleta);
  el.chuletaFondo.addEventListener("click", onFondoChuleta);
  el.chuletaTruco.addEventListener("click", () => entrenarOjo(el.ojo.hidden));
  el.ojo.addEventListener("submit", onOjo);
  el.ojoCampo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    // Si no, el Esc cerraría el popup entero.
    event.preventDefault();
    entrenarOjo(false);
    el.chuletaTruco.focus();
  });
  el.gastosTabla.addEventListener("click", onCopiarTabla);
  el.gastosCsv.addEventListener("click", () => descargarCsv(csvGastos(gastos), archivoGastos(viajeActivo(viajes).nombre), el.gastosCsv));
  el.viajesCsv.addEventListener("click", () => descargarCsv(csvViajes(todosLosViajes(viajes)), tr("csv.archivoViajes"), el.viajesCsv));
  el.viajesCalendario.addEventListener("click", descargarCalendario);
  el.anualLinea.addEventListener("click", editarAnual);
  el.anualCampo.addEventListener("keydown", (event) => {
    // Sin el preventDefault, el mismo Enter pulsa el botón al que vuelve el foco y se reabre.
    if (event.key === "Enter") {
      event.preventDefault();
      guardarAnual();
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      el.anualCampo.hidden = true;
      pintarAnual();
      el.anualLinea.focus();
    }
  });
  el.anualCampo.addEventListener("blur", guardarAnual);
  el.anualCampo.addEventListener("animationend", () => el.anualCampo.classList.remove("is-mal"));
  el.vacasLinea.addEventListener("click", editarVacas);
  el.vacasCampo.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      guardarVacas();
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      el.vacasCampo.hidden = true;
      pintarVacas();
      el.vacasLinea.focus();
    }
  });
  el.vacasCampo.addEventListener("blur", guardarVacas);
  el.vacasCampo.addEventListener("animationend", () => el.vacasCampo.classList.remove("is-mal"));
  el.viajesAnio.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/resumen.html?anio=${el.viajesAnio.dataset.anio}` }));
  el.viajesPasaporte.addEventListener("click", () => chrome.tabs.create({ url: "/paginas/pasaporte.html" }));
  el.selloNuevoBoton.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/pasaporte.html?sello=${encodeURIComponent(el.selloNuevo.dataset.divisa)}` }));
  el.viajesAbrirArchivo.addEventListener("click", () => {
    archivoAbierto = !archivoAbierto;
    indiceAbierto = false;
    cajonAbierto = false;
    frenteAbierto = false;
    deudasAbierto = false;
    noBorrarViaje();
    pintarArchivo();
    pintarIndice();
    pintarFrente();
    pintarCajon();
    pintarDeudasTodas();
  });
  el.viajesAbrirIndice.addEventListener("click", () => {
    indiceAbierto = !indiceAbierto;
    archivoAbierto = false;
    cajonAbierto = false;
    frenteAbierto = false;
    deudasAbierto = false;
    noBorrarViaje();
    pintarArchivo();
    pintarIndice();
    pintarFrente();
    pintarCajon();
    pintarDeudasTodas();
  });
  el.viajesAbrirFrente.addEventListener("click", () => {
    frenteAbierto = !frenteAbierto;
    archivoAbierto = false;
    indiceAbierto = false;
    cajonAbierto = false;
    deudasAbierto = false;
    noBorrarViaje();
    pintarArchivo();
    pintarIndice();
    pintarFrente();
    pintarCajon();
    pintarDeudasTodas();
  });
  el.frenteA.addEventListener("change", () => onElegirFrente(0, el.frenteA.value));
  el.frenteB.addEventListener("change", () => onElegirFrente(1, el.frenteB.value));
  el.viajesAbrirCajon.addEventListener("click", () => {
    cajonAbierto = !cajonAbierto;
    archivoAbierto = false;
    indiceAbierto = false;
    frenteAbierto = false;
    deudasAbierto = false;
    noBorrarViaje();
    pintarArchivo();
    pintarIndice();
    pintarFrente();
    pintarCajon();
    pintarDeudasTodas();
  });
  el.viajesAbrirDeudas.addEventListener("click", () => {
    deudasAbierto = !deudasAbierto;
    archivoAbierto = false;
    indiceAbierto = false;
    frenteAbierto = false;
    cajonAbierto = false;
    noBorrarViaje();
    pintarArchivo();
    pintarIndice();
    pintarFrente();
    pintarCajon();
    pintarDeudasTodas();
  });
  el.viajesAbrirArchivo.addEventListener("animationend", () => el.viajesAbrirArchivo.classList.remove("is-nuevo"));
  el.abrirGastos.addEventListener("click", () => viajeBandeja(el.abrirGastos, el.gastos, () => (el.gastos.hidden ? abrirGastos() : cerrarGastos())));
  el.abrirGastos.addEventListener("animationend", () => el.abrirGastos.classList.remove("is-apuntado"));
  el.gastosForm.addEventListener("submit", onApuntarGasto);
  el.gastosConcepto.addEventListener("input", onConceptoGasto);
  el.gastosVoz.hidden = !Reconocimiento;
  el.oir.hidden = !Reconocimiento;
  if (Reconocimiento) {
    pintarVoz();
    el.gastosVoz.addEventListener("click", () => onDictar("gasto"));
    el.oir.addEventListener("click", () => onDictar("cantidad"));
  }
  el.gastosConcepto.addEventListener("keydown", onTeclaConcepto);
  el.gastosConcepto.addEventListener("focus", pintarFrecuentes);
  // Si el foco se va porque estás pulsando otra cosa, espero a que sueltes: al
  // esconderse suben las filas y el clic en la ✕ caía en la de al lado.
  let pulsando = false;
  document.addEventListener("pointerdown", () => { pulsando = true; }, true);
  for (const fin of ["pointerup", "pointercancel"]) {
    document.addEventListener(fin, () => {
      pulsando = false;
      // El clic llega después del pointerup.
      setTimeout(pintarFrecuentes);
    }, true);
  }
  el.gastosConcepto.addEventListener("blur", () => { if (!pulsando) pintarFrecuentes(); });
  // Mover el cursor no lanza input, y la sugerencia solo vale con él al final.
  el.gastosConcepto.addEventListener("keyup", (event) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) pintarSugerencia(sugerenciaConcepto());
  });
  el.gastosConcepto.addEventListener("click", () => pintarSugerencia(sugerenciaConcepto()));
  el.gastosCategoria.addEventListener("click", () => (el.categorias.hidden ? abrirCategorias() : cerrarCategorias()));
  el.gastosPago.addEventListener("click", onCambiarPago);
  el.tarjetasForm.addEventListener("submit", onAnadirTarjeta);
  el.gastosCategoria.addEventListener("animationend", () => el.gastosCategoria.classList.remove("is-cambiada"));
  el.gastosVaciar.addEventListener("click", onVaciarGastos);
  el.deshacerBoton.addEventListener("click", onDeshacer);
  el.sueltoDeshacerBoton.addEventListener("click", onDeshacerSuelto);
  // Al estirar el panel lateral cabe la larga.
  new ResizeObserver(ajustarFraseQueda).observe(el.presupuestoVer);
  el.sueltoDeshacerTiempo.addEventListener("animationend", olvidarSuelto);
  el.sueltoDeshacer.addEventListener("animationend", (event) => {
    if (event.target === el.sueltoDeshacer && el.sueltoDeshacer.classList.contains("is-saliendo")) {
      el.sueltoDeshacer.classList.remove("is-saliendo");
      el.sueltoDeshacer.hidden = true;
    }
  });
  el.viajesDeshacerBoton.addEventListener("click", onDeshacerViaje);
  el.viajesLista.addEventListener("pointerdown", agarrarViaje);
  el.viajesLista.addEventListener("pointermove", arrastrarViaje);
  el.viajesLista.addEventListener("pointerup", soltarViaje);
  el.viajesLista.addEventListener("pointercancel", soltarViaje);
  el.viajesLista.addEventListener("keydown", onTeclaViajes);
  el.viajesDeshacerTiempo.addEventListener("animationend", olvidarViajeQuitado);
  el.viajesDeshacer.addEventListener("animationend", (event) => {
    if (event.target === el.viajesDeshacer && el.viajesDeshacer.classList.contains("is-saliendo")) {
      el.viajesDeshacer.classList.remove("is-saliendo");
      el.viajesDeshacer.hidden = true;
    }
  });
  el.deshacerTiempo.addEventListener("animationend", olvidarDeshacer);
  el.deshacer.addEventListener("animationend", (event) => {
    if (event.target === el.deshacer && el.deshacer.classList.contains("is-saliendo")) {
      el.deshacer.classList.remove("is-saliendo");
      el.deshacer.hidden = true;
    }
  });
  el.gastosSuma.addEventListener("animationend", () => el.gastosSuma.classList.remove("is-tic"));
  el.gastosSuma.addEventListener("dblclick", onCopiarTotal);
  el.gastosApuntar.addEventListener("animationend", () => el.gastosApuntar.classList.remove("is-mal"));
  el.gastosCerrar.addEventListener("click", () => viajeBandeja(el.abrirGastos, el.gastos, () => cerrarGastos()?.focus()));
  el.viaje.addEventListener("click", () => (el.viajes.hidden ? abrirViajes() : cerrarViajes()));
  el.gastosEfectivo.addEventListener("click", () => (el.cajero.hidden ? abrirCajero() : cerrarCajero()));
  el.gastosTramo.addEventListener("click", () => (el.tramos.hidden ? abrirTramos() : cerrarTramos()));
  el.tramosForm.addEventListener("submit", onPonerTramo);
  el.ensayoAbrir.addEventListener("click", () => (el.ensayo.hidden ? abrirEnsayo() : cerrarEnsayo()));
  el.ensayoBarra.addEventListener("input", pintarEnsayo);
  el.curvaAbrir.addEventListener("click", () => (el.curva.hidden ? abrirCurva() : cerrarCurva()));
  el.calorAbrir.addEventListener("click", () => (el.calor.hidden ? abrirCalor() : cerrarCalor()));
  el.gastosCasa.addEventListener("click", editarCasa);
  el.gastosVuelo.addEventListener("click", onVueloViaje);
  el.gastosCasaCampo.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === "Escape") {
      event.preventDefault();
      // Que el Escape no cierre también el panel de los gastos.
      event.stopPropagation();
      dejarCasa(event.key === "Enter");
    }
  });
  el.gastosCasaCampo.addEventListener("blur", () => dejarCasa(true));
  el.maletaAbrir.addEventListener("click", () => (el.maleta.hidden ? abrirMaleta() : cerrarMaleta()));
  el.maletaLista.addEventListener("change", onMarcarMaleta);
  el.maletaEnchufe.addEventListener("click", () => restartAnimation(el.maletaEnchufe, "is-probando"));
  el.maletaForm.addEventListener("submit", onMeterEnMaleta);
  el.curvaSvg.addEventListener("pointermove", (event) => {
    const caja = el.curvaSvg.getBoundingClientRect();
    mirarCurva((event.clientX - caja.left) / caja.width);
  });
  el.curvaSvg.addEventListener("pointerleave", () => mirarCurva(null));
  el.curvaSvg.addEventListener("blur", () => mirarCurva(null));
  el.curvaSvg.addEventListener("keydown", onTeclaCurva);
  el.gastosPendiente.addEventListener("click", () => (el.pendientes.hidden ? abrirPendientes() : cerrarPendientes()));
  el.gastosRetenido.addEventListener("click", () => (el.retenciones.hidden ? abrirRetenciones() : cerrarRetenciones()));
  el.retencionesForm.addEventListener("submit", onApuntarRetencion);
  el.gastosPorCobrar.addEventListener("click", () => (el.porCobrar.hidden ? abrirPorCobrar() : cerrarPorCobrar()));
  el.porCobrarForm.addEventListener("submit", onApuntarPorCobrar);
  el.gastosTaxFree.addEventListener("click", onTaxFreeACobrar);
  el.gastosEmpresa.addEventListener("click", () => (el.empresa.hidden ? abrirEmpresa() : cerrarEmpresa()));
  el.empresaCsv.addEventListener("click", onCsvEmpresa);
  el.empresaTodo.addEventListener("click", () => onReembolsado(estadoReembolso(deEmpresa()).pendientes, Date.now()));
  el.dietaLinea.addEventListener("click", editarDieta);
  el.dietaCampo.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      guardarDieta();
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      el.dietaCampo.hidden = true;
      pintarDieta();
      el.dietaLinea.focus();
    }
  });
  el.dietaCampo.addEventListener("blur", guardarDieta);
  el.dietaCampo.addEventListener("animationend", () => el.dietaCampo.classList.remove("is-mal"));
  el.empresaImprimir.addEventListener("click", onImprimirEmpresa);
  el.pendientesForm.addEventListener("submit", onApuntarPendiente);
  el.gastosPlaneadas.addEventListener("click", () => (el.planeadas.hidden ? abrirPlaneadas() : cerrarPlaneadas()));
  el.gastosLibreta.addEventListener("click", () => (el.libreta.hidden ? abrirLibreta() : cerrarLibreta()));
  el.libretaEditar.addEventListener("click", onEditarLibreta);
  el.libretaTexto.maxLength = LIBRETA_MAX;
  // Guardo mientras escribes, tal cual: limpiarla ahora te comería el salto de línea.
  el.libretaTexto.addEventListener("input", () => {
    viajes = cambiarViaje(viajes, viajes.activo, { libreta: el.libretaTexto.value });
    guardarViajes();
    pintarBotonLibreta();
    if (!editandoLibreta) {
      editandoLibreta = true;
      pintarLibreta();
    }
  });
  el.planeadasForm.addEventListener("submit", onApuntarPlaneada);
  el.maletaImprimir.addEventListener("click", () => chrome.tabs.create({
    url: `/paginas/maleta.html?viaje=${encodeURIComponent(viajes.activo)}&from=${el.from.value}`,
  }));
  el.regalosForm.addEventListener("submit", onApuntarRegalo);
  el.pesoLinea.addEventListener("click", onEditarPeso);
  el.pesoForm.addEventListener("submit", onGuardarPeso);
  el.pesoCampo.addEventListener("animationend", () => el.pesoCampo.classList.remove("is-mal"));
  for (const campo of [el.regalosPara, el.regalosTope]) campo.addEventListener("animationend", () => campo.classList.remove("is-mal"));
  el.decir.addEventListener("click", onDecir);
  el.ensenarAbrir.addEventListener("click", abrirEnsenar);
  el.ensenar.addEventListener("click", cerrarEnsenar);
  el.ensenar.addEventListener("keydown", (event) => {
    // Cualquier tecla lo cierra, y que no siga hasta los atajos de debajo.
    event.preventDefault();
    event.stopPropagation();
    cerrarEnsenar();
  });
  // Chrome carga las voces tarde: la primera vez getVoices() viene vacío.
  globalThis.speechSynthesis?.addEventListener("voiceschanged", cargarVoces);
  cargarVoces();
  el.pendientesConcepto.addEventListener("paste", onPegarReserva);
  el.gastosConcepto.addEventListener("paste", onPegarReserva);
  for (const campo of [el.pendientesConcepto, el.pendientesCantidad]) {
    campo.addEventListener("animationend", () => campo.classList.remove("is-mal"));
  }
  el.tramosNombre.addEventListener("animationend", () => el.tramosNombre.classList.remove("is-mal"));
  el.gastosEfectivo.addEventListener("animationend", () => el.gastosEfectivo.classList.remove("is-tic"));
  el.cajeroForm.addEventListener("submit", onSacar);
  el.carteraSuelto.addEventListener("input", pintarCartera);
  el.carteraSuelto.addEventListener("keydown", (event) => event.key === "Enter" && el.carteraSuelto.blur());
  el.carteraApuntar.addEventListener("click", onApuntarCartera);
  el.carteraCerrar.addEventListener("click", () => {
    cerrarCartera();
    el.cajeroCuentas.querySelector(".cajero__contar")?.focus();
  });
  el.cajeroCantidad.addEventListener("input", () => {
    pintarPistaCoste();
    pintarGratis();
    pintarDiario();
  });
  el.cajeroCantidad.addEventListener("animationend", () => el.cajeroCantidad.classList.remove("is-mal", "is-cambiado"));
  el.cajeroSugerencia.addEventListener("click", onSugerencia);
  el.cajeroTraer.addEventListener("click", onTraer);
  el.cadaDiaCerrar.addEventListener("click", onCadaDiaNo);
  el.gemelosJuntar.addEventListener("click", onJuntarGemelos);
  el.historialBuscarCampo.addEventListener("input", pintarHistorial);
  // Con algo escrito, Escape lo borra; vacío, cierra el panel como siempre.
  el.historialBuscarCampo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !el.historialBuscarCampo.value) return;
    event.preventDefault();
    event.stopPropagation();
    el.historialBuscarCampo.value = "";
    pintarHistorial();
  });
  el.trendMovilBoton.addEventListener("click", onMediaMovil);
  el.trendPasadoBoton.addEventListener("click", onAnioPasado);
  el.gemelosNo.addEventListener("click", onGemelosNo);
  el.gemelos.addEventListener("animationend", () => el.gemelos.classList.remove("is-nuevo"));
  // Sin robar el foco: al salir del campo se pliegan los frecuentes de arriba,
  // el botón sube y el clic caía en otro sitio.
  el.gemelos.addEventListener("mousedown", (event) => event.target.closest("button") && event.preventDefault());
  el.antesVer.addEventListener("click", abrirCambioAntes);
  el.antesForm.addEventListener("submit", onGuardarCambioAntes);
  el.antesProximo.addEventListener("click", onProximoCambio);
  el.antesCampo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarCambioAntes();
  });
  el.antesCampo.addEventListener("animationend", () => el.antesCampo.classList.remove("is-mal"));
  el.cajeroDiarioVer.addEventListener("click", abrirDiario);
  el.cajeroDiarioForm.addEventListener("submit", onGuardarDiario);
  el.cajeroDiarioCampo.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarDiario();
  });
  el.cajeroDiarioCampo.addEventListener("animationend", () => el.cajeroDiarioCampo.classList.remove("is-mal"));
  el.cajeroGratisVer.addEventListener("click", abrirGratis);
  el.cajeroGratisForm.addEventListener("submit", onGuardarGratis);
  for (const campo of [el.cajeroGratisCampo, el.cajeroGratisDia]) {
    campo.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      cerrarGratis();
    });
  }
  el.tiqueCerrar.addEventListener("click", cerrarTique);
  el.papeleraAbrir.addEventListener("click", abrirPapelera);
  el.papeleraCerrar.addEventListener("click", cerrarPapelera);
  el.papeleraVaciar.addEventListener("click", onVaciarPapelera);
  el.papeleraTodos.addEventListener("click", () => recuperarDePapelera(tirados().map((g) => g.id)));
  el.papelera.addEventListener("click", (event) => {
    if (event.target === el.papelera) cerrarPapelera();
  });
  el.papelera.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarPapelera();
  });
  el.galeriaAbrir.addEventListener("click", abrirGaleria);
  el.galeriaCerrar.addEventListener("click", cerrarGaleria);
  el.galeria.addEventListener("click", (event) => {
    if (event.target === el.galeria) cerrarGaleria();
  });
  el.galeria.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarGaleria();
  });
  el.tiqueQuitar.addEventListener("click", onQuitarTique);
  el.tiqueCambiar.addEventListener("click", () => {
    const gasto = tiqueAbierto;
    cerrarTique();
    if (gasto) elegirTique(gasto);
  });
  el.tique.addEventListener("click", (event) => {
    if (event.target === el.tique) cerrarTique();
  });
  el.tique.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cerrarTique();
  });
  el.tiqueArchivo.addEventListener("change", () => {
    const [archivo] = el.tiqueArchivo.files;
    if (archivo && tiqueParaElegir) guardarTique(tiqueParaElegir, archivo);
    tiqueParaElegir = null;
  });
  el.personasMenos.addEventListener("click", () => onPersonas(-1));
  el.personasMas.addEventListener("click", () => onPersonas(1));
  el.personasCabeza.addEventListener("click", () => (el.gente.hidden ? abrirGente() : cerrarGente()));
  el.gastosPagador.addEventListener("click", onCambiarPagador);
  el.gentePagos.addEventListener("mouseover", onSenalarDeuda);
  el.gentePagos.addEventListener("focusin", onSenalarDeuda);
  el.gentePagos.addEventListener("mouseleave", onSenalarDeuda);
  el.gentePagos.addEventListener("focusout", onSenalarDeuda);
  el.genteProxima.addEventListener("click", onProxima);
  el.viaje.addEventListener("animationend", () => el.viaje.classList.remove("is-estreno", "is-pasando", "is-tope"));
  el.viaje.addEventListener("keydown", onTeclaTitulo);
  el.viaje.addEventListener("pointerdown", arrastrarTitulo);
  el.gastosTitulo.addEventListener("animationend", () => el.gastosTitulo.classList.remove("is-cambiado"));
  el.viajesNuevo.addEventListener("submit", onCrearViaje);
  el.viajesDuplicar.addEventListener("click", onDuplicarViaje);
  el.viajesTarjeta.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/resumen.html?viaje=${encodeURIComponent(viajes.activo)}` }));
  el.viajesDiario.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/diario.html?viaje=${encodeURIComponent(viajes.activo)}` }));
  el.viajesNombre.addEventListener("animationend", () => el.viajesNombre.classList.remove("is-mal"));
  el.viajesLista.addEventListener("animationend", (event) => event.target.classList.remove("is-renombrado"));
  el.abrirCuenta.addEventListener("click", () => (el.cuenta.hidden ? abrirCuenta() : cerrarCuenta()));
  el.cuentaApuntar.addEventListener("click", onApuntarCuenta);
  el.cuentaCerrar.addEventListener("click", () => cerrarCuenta()?.focus());
  el.tasaVieja.addEventListener("click", () => {
    if (pidiendoTasa) return;
    refresh();
  });
  el.tasaVieja.addEventListener("animationend", (event) => {
    if (event.target === el.tasaVieja) el.tasaVieja.classList.remove("is-nuevo", "is-mal");
  });
  el.abrirComparar.addEventListener("click", () => (el.comparar.hidden ? abrirComparar() : cerrarComparar()));
  el.compararCerrar.addEventListener("click", () => cerrarComparar()?.focus());
  el.compararCampo.addEventListener("input", pintarComparar);
  for (const campo of [el.compararPrecioA, el.compararPrecioB, el.compararTamanoA, el.compararTamanoB]) campo.addEventListener("input", pintarComparar);
  el.compararModos.addEventListener("click", (e) => {
    const boton = e.target.closest(".rango");
    if (boton) cambiarModoComparar(boton.dataset.modo);
  });
  el.compararAlli.addEventListener("animationend", () => el.compararAlli.classList.remove("is-tic"));
  el.compararVeredicto.addEventListener("animationend", () => el.compararVeredicto.classList.remove("is-nuevo"));
  el.cuentaCompartir.addEventListener("click", onCompartirCuenta);
  el.cuentaModos.addEventListener("click", (e) => {
    const boton = e.target.closest(".rango");
    if (boton) cambiarModoCuenta(boton.dataset.modo);
  });
  el.cuentaComun.addEventListener("animationend", () => el.cuentaComun.classList.remove("is-mal"));
  el.cuentaCampo.addEventListener("input", onCampoPropina);
  el.cuentaHabitual.addEventListener("click", onPropinaHabitual);
  el.cuentaCampo.addEventListener("keydown", onTeclaCampoPropina);
  el.cuentaCampo.addEventListener("animationend", () => el.cuentaCampo.classList.remove("is-mal"));
  el.cuentaMenos.addEventListener("click", () => cambiarPersonas(-1));
  el.cuentaRedondear.addEventListener("click", onRedondear);
  el.cuentaMas.addEventListener("click", () => cambiarPersonas(1));
  el.cuentaCifra.addEventListener("animationend", () => el.cuentaCifra.classList.remove("is-tic"));
  el.cuentaN.addEventListener("animationend", () => el.cuentaN.classList.remove("is-sube", "is-baja"));
  el.cuentaGente.addEventListener("animationend", (event) => event.target.classList.remove("is-nuevo"));
  el.rateLine.addEventListener("click", onDarLaVueltaATasa);
  el.tasaPropia.addEventListener("click", onQuitarTasaPropia);
  el.timoUsar.addEventListener("click", onUsarTasaPropia);
  el.presupuestoAnadir.addEventListener("click", editarPresupuesto);
  el.presupuestoVer.addEventListener("click", editarPresupuesto);
  el.presupuestoForm.addEventListener("submit", onGuardarPresupuesto);
  el.presupuestoDesde.addEventListener("input", ajustarHasta);
  el.presupuestoDesde.addEventListener("input", pintarSugerido);
  el.presupuestoHasta.addEventListener("input", pintarSugerido);
  el.presupuestoSugerido.addEventListener("click", onSugerido);
  el.presupuestoTopesSugeridos.addEventListener("click", onTopesSugeridos);
  el.presupuestoImporte.addEventListener("input", pintarTopesSugeridos);
  el.presupuestoTopes.addEventListener("input", pintarTopesSugeridos);
  el.presupuestoTopes.addEventListener("animationend", (e) => e.target.classList.remove("is-sugerido"));
  el.presupuestoQuitar.addEventListener("click", () => ponerPresupuesto(null));
  el.presupuestoVer.addEventListener("animationend", () => el.presupuestoVer.classList.remove("is-nuevo", "is-alarma"));
  el.presupuestoForm.addEventListener("animationend", (event) => {
    event.target.classList.remove("is-nuevo", "is-mal", "is-puesto");
  });
  // Si cierras el popup antes de los dos segundos, que no se pierda.
  window.addEventListener("pagehide", apuntarAhora);
  el.momento.addEventListener("animationend", () => el.momento.classList.remove("is-nuevo"));
  el.cambioDia.addEventListener("animationend", () => el.cambioDia.classList.remove("is-nuevo"));
  el.gastosComisiones.addEventListener("animationend", () => el.gastosComisiones.classList.remove("is-tic"));
  el.gastosComisiones.addEventListener("click", () => (el.tarjetasViaje.hidden ? abrirTarjetasViaje() : cerrarTarjetasViaje()));
  el.saldoForm.addEventListener("submit", onCargarSaldo);
  el.saldoQuitar.addEventListener("click", onQuitarSaldo);
  el.saldoCantidad.addEventListener("animationend", () => el.saldoCantidad.classList.remove("is-mal"));
  // Letra a letra: si cierras el popup sin pulsar Intro, no se pierde.
  el.fechaNota.addEventListener("input", guardarNotaGrafico);
  el.fechaNota.addEventListener("change", () => notasGrafico[fecha] && restartAnimation(el.fechaNota, "is-guardada"));
  el.fechaNota.addEventListener("keydown", (event) => event.key === "Enter" && el.fechaNota.blur());
  el.fechaCampo.addEventListener("input", onCampoFecha);
  el.fechaCampo.addEventListener("blur", onSalirCampoFecha);
  el.fechaCampo.addEventListener("animationend", () => {
    el.fechaCampo.classList.remove("is-mal");
    el.fechaCampo.removeAttribute("aria-invalid");
  });
  el.fechaValor.addEventListener("animationend", () => el.fechaValor.classList.remove("is-tic"));
  el.fechaCambio.addEventListener("animationend", () => el.fechaCambio.classList.remove("is-nueva"));
  el.ventanilla.addEventListener("submit", onGuardarVentanilla);
  el.timoCampo.addEventListener("input", pintarTimo);
  el.timoFija.addEventListener("input", pintarTimo);
  el.avisoHasta.addEventListener("click", onHastaAviso);
  el.avisoFecha.addEventListener("change", onFechaAviso);
  pintarHasta();
  el.timoOferta.addEventListener("animationend", () => el.timoOferta.classList.remove("is-girada"));
  el.timoVeredicto.addEventListener("animationend", () => el.timoVeredicto.classList.remove("is-nuevo", "is-alarma"));
  el.timoPerdida.addEventListener("animationend", () => el.timoPerdida.classList.remove("is-tic"));
  el.comision.addEventListener("click", () => (el.burbuja.hidden ? abrirBurbuja() : cerrarBurbuja()));
  el.comision.addEventListener("animationend", () => el.comision.classList.remove("is-estrenada"));
  el.comisionTotal.addEventListener("animationend", () => el.comisionTotal.classList.remove("is-tic"));
  el.comisionCampo.addEventListener("input", onCampoComision);
  el.comisionCampo.addEventListener("keydown", onTeclaCampoComision);
  el.comisionCampo.addEventListener("animationend", () => el.comisionCampo.classList.remove("is-mal"));
  el.impuestoCampo.addEventListener("input", onCampoImpuesto);
  el.cafeCampo.addEventListener("input", onCampoCafe);
  el.cafeCampo.addEventListener("keydown", onTeclaCampoCafe);
  el.cafeCampo.addEventListener("animationend", () => el.cafeCampo.classList.remove("is-mal"));
  el.resultCafes.addEventListener("click", () => (el.burbuja.hidden ? abrirBurbuja() : cerrarBurbuja()));
  el.sueldoCampo.addEventListener("input", onCampoSueldo);
  el.sueldoCampo.addEventListener("keydown", onTeclaCampoSueldo);
  el.sueldoCampo.addEventListener("animationend", () => el.sueldoCampo.classList.remove("is-mal"));
  el.resultHoras.addEventListener("click", () => (el.burbuja.hidden ? abrirBurbuja() : cerrarBurbuja()));
  el.nochesMenos.addEventListener("click", () => cambiarNoches(-1));
  el.nochesMas.addEventListener("click", () => cambiarNoches(1));
  setInterval(turnarPistas, TURNO_PISTAS);
  setInterval(pintarHoraAlli, 30000);
  el.buscarAbrir.addEventListener("click", () => {
    if (el.buscar.hidden) return abrirBusqueda();
    cerrarBusqueda();
    pintarGastos();
  });
  el.buscarCampo.addEventListener("input", () => {
    busqueda = el.buscarCampo.value;
    pintarGastos();
  });
  el.buscarCampo.addEventListener("keydown", onTeclaBuscar);
  // Las filas vuelven a entrar en cascada: así se ve que se han recolocado.
  el.gastosDiscreto.addEventListener("click", onDiscreto);
  el.gastosMas.addEventListener("click", onMasDatos);
  // Cada dato se pinta por su lado (el vuelo, la nube, lo de casa), así que
  // miro cuáles aparecen en vez de avisar desde todos.
  new MutationObserver(pintarMasDatos).observe(el.gastosDatos, { subtree: true, attributeFilter: ["hidden"] });
  el.gastosOrdenar.addEventListener("click", () => {
    ordenado = ordenado === "caro" ? "barato" : ordenado ? false : "caro";
    cascadaGastos = true;
    pintarGastos();
    el.gastosLista.scrollTop = 0;
  });
  el.buscarTotal.addEventListener("animationend", () => el.buscarTotal.classList.remove("is-tic"));
  el.impuestoCampo.addEventListener("keydown", onTeclaCampoImpuesto);
  el.impuestoCampo.addEventListener("animationend", () => el.impuestoCampo.classList.remove("is-mal"));
  el.comisionImp.addEventListener("animationend", () => el.comisionImp.classList.remove("is-tic"));
  el.avisoForm.addEventListener("submit", onCrearAviso);
  el.avisoModo.addEventListener("click", onModoAviso);
  el.avisoSentido.addEventListener("animationend", () => el.avisoSentido.classList.remove("is-cambiado"));
  el.avisoUmbral.addEventListener("input", pintarSentidoAviso);
  el.avisoUmbral.addEventListener("animationend", () => el.avisoUmbral.classList.remove("is-mal"));
  // Solo al acabar el vaivén: el punto verde tiene su propia animación, más
  // corta, y su animationend también llega aquí y cortaba la campana a medias.
  el.campana.addEventListener("animationend", (event) => {
    if (event.animationName === "campana") el.campana.classList.remove("is-sonando");
  });
  // Cuando salta un aviso lo borra el service worker; si tienes el popup
  // abierto, que la pastilla desaparezca también.
  chrome.storage.onChanged.addListener((cambios, zona) => {
    if (zona !== "local") return;
    if (cambios.divisaCasa) divisaCasa = leerDivisaCasa(cambios.divisaCasa.newValue);
    if (cambios[TOPE_ANIO_KEY]) {
      topeAnio = leerTopeAnio(cambios[TOPE_ANIO_KEY].newValue);
      if (!el.viajes.hidden) pintarAnual();
    }
    if (cambios[VACAS_KEY] && (cambios[VACAS_KEY].newValue ?? null) !== vacacionesAnio) {
      vacacionesAnio = leerVacacionesAnio(cambios[VACAS_KEY].newValue);
      if (!el.viajes.hidden) pintarVacas();
    }
    // Lo que llega de otro ordenador; lo que escribes aquí ya está pintado.
    if (cambios[PASAPORTE_KEY] && (cambios[PASAPORTE_KEY].newValue ?? null) !== pasaporteCaduca) {
      pasaporteCaduca = esIso(cambios[PASAPORTE_KEY].newValue) ? cambios[PASAPORTE_KEY].newValue : null;
      pintarMaletaBoton();
      if (!el.maleta.hidden && cosasMaleta()) pintarMaleta(cosasMaleta());
    }
    if (cambios[AVISOS_KEY]) {
      avisos = leerAvisos(cambios[AVISOS_KEY].newValue);
      pintarAvisos();
    }
    if (cambios[NOTAS_GRAFICO_KEY]) {
      notasGrafico = leerNotasGrafico(cambios[NOTAS_GRAFICO_KEY].newValue);
      pintarNotasGrafico();
      pintarFecha();
    }
    if (cambios[SALTADOS_KEY]) {
      saltados = leerSaltados(cambios[SALTADOS_KEY].newValue);
      pintarAvisos();
    }
    if (cambios.ultimaCopia) {
      ultimaCopia = cambios.ultimaCopia.newValue ?? null;
      pintarEscudo();
    }
    if (cambios[VIAJES_KEY] && cambioDeFuera(cambios[VIAJES_KEY].newValue, viajes)) {
      const antes = viajes.activo;
      viajes = leerViajes(cambios[VIAJES_KEY].newValue);
      ({ gastos, presupuesto, cajero } = viajeActivo(viajes));
      // El "Deshacer" de la notificación de cd +: con el panel lateral abierto,
      // que se vea irse la fila y no un salto.
      const seVan = viajes.activo === antes ? filasQueSeVan(gastos) : [];
      if (!seVan.length || sinMovimiento.matches) return pintarGastos();
      seVan.forEach((fila) => fila.classList.replace("is-nueva", "is-saliendo") || fila.classList.add("is-saliendo"));
      setTimeout(pintarGastos, 260);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !el.bandeja.hidden) {
      // Que el Escape cierre la bandeja y no el popup entero.
      event.preventDefault();
      cerrarBandeja()?.focus();
    }
    if (event.key === "Escape" && !el.burbuja.hidden) {
      event.preventDefault();
      cerrarBurbuja()?.focus();
    }
    if (event.key === "Escape" && !el.historial.hidden) {
      event.preventDefault();
      viajeBandeja(el.abrirHistorial, el.historial, () => cerrarHistorial()?.focus());
    }
    if (event.key === "Escape" && !el.cuenta.hidden) {
      event.preventDefault();
      cerrarCuenta()?.focus();
    }
    if (event.key === "Escape" && !el.comparar.hidden) {
      event.preventDefault();
      cerrarComparar()?.focus();
    }
    if (event.key === "Escape" && !el.gastos.hidden) {
      event.preventDefault();
      // Primero se cierra lo de dentro (categorías, presupuesto), y con otro Escape el panel.
      if (cerrarViajes()) el.viaje.focus();
      else if (cerrarCartera()) el.cajeroCuentas.querySelector(".cajero__contar")?.focus();
      else if (cerrarCajero()) el.gastosEfectivo.focus();
      else if (cerrarTramos()) el.gastosTramo.focus();
      else if (cerrarPendientes()) el.gastosPendiente.focus();
      else if (cerrarRetenciones()) el.gastosRetenido.focus();
      else if (cerrarPorCobrar()) el.gastosPorCobrar.focus();
      else if (cerrarPlaneadas()) el.gastosPlaneadas.focus();
      else if (cerrarLibreta()) el.gastosLibreta.focus();
      else if (cerrarEmpresa()) el.gastosEmpresa.focus();
      else if (cerrarCurva()) el.curvaAbrir.focus();
      else if (cerrarEnsayo()) el.ensayoAbrir.focus();
      else if (cerrarCalor()) el.calorAbrir.focus();
      else if (cerrarMaleta()) el.maletaAbrir.focus();
      else if (cerrarHoras()) document.getElementById("horas-abrir")?.focus();
      else if (cerrarGente()) el.personasCabeza.focus();
      else if (cerrarTarjetasViaje()) el.gastosComisiones.focus();
      else if (cerrarCategorias()) el.gastosCategoria.focus();
      else if (dejarDeEditarPresupuesto()) el.presupuestoVer.hidden ? el.presupuestoAnadir.focus() : el.presupuestoVer.focus();
      else viajeBandeja(el.abrirGastos, el.gastos, () => cerrarGastos()?.focus());
    }
  });
  document.addEventListener("mousedown", (event) => {
    // El tique va por encima de todo: lo que se toca ahí no es tocar fuera de los paneles.
    if (el.tique.contains(event.target) || el.qr.contains(event.target) || el.recibo.contains(event.target) || el.galeria.contains(event.target) || el.papelera.contains(event.target)) return;
    if (!el.bandeja.hidden && !el.bandeja.contains(event.target)) cerrarBandeja();
    // La pastilla se cierra a sí misma con su clic; si la cerrara aquí, el clic
    // la volvería a abrir.
    if (!el.burbuja.hidden && !el.burbuja.contains(event.target) && !el.comision.contains(event.target)) {
      cerrarBurbuja();
    }
    if (!el.historial.hidden && !el.historial.contains(event.target) && !el.abrirHistorial.contains(event.target)) {
      viajeBandeja(el.abrirHistorial, el.historial, cerrarHistorial);
    }
    if (!el.gastos.hidden && !el.gastos.contains(event.target) && !el.abrirGastos.contains(event.target)) {
      viajeBandeja(el.abrirGastos, el.gastos, cerrarGastos);
    }
    // Arriba se puede tocar la cantidad sin que se cierre: es la cuenta que reparto.
    // Como en la cuenta, arriba se puede cambiar el precio de allí sin cerrarlo.
    if (!el.comparar.hidden && !el.comparar.contains(event.target) && !el.abrirComparar.contains(event.target)
      && !el.form.contains(event.target)) {
      cerrarComparar();
    }
    if (!el.cuenta.hidden && !el.cuenta.contains(event.target) && !el.abrirCuenta.contains(event.target)
      && !el.form.contains(event.target)) {
      cerrarCuenta();
    }
    if (!el.viajes.hidden && !el.viajes.contains(event.target) && !el.viaje.contains(event.target)) {
      cerrarViajes();
    }
    if (!el.cajero.hidden && !el.cajero.contains(event.target) && !el.gastosEfectivo.contains(event.target)) {
      cerrarCajero();
    }
    if (!el.horas.hidden && !el.horas.contains(event.target) && !document.getElementById("horas-abrir")?.contains(event.target)) {
      cerrarHoras();
    }
    if (!el.curva.hidden && !el.curva.contains(event.target) && !el.curvaAbrir.contains(event.target)) {
      cerrarCurva();
    }
    if (!el.calor.hidden && !el.calor.contains(event.target) && !el.calorAbrir.contains(event.target)) {
      cerrarCalor();
    }
    if (!el.maleta.hidden && !el.maleta.contains(event.target) && !el.maletaAbrir.contains(event.target)) {
      cerrarMaleta();
    }
    if (!el.empresa.hidden && !el.empresa.contains(event.target) && !el.gastosEmpresa.contains(event.target)) {
      cerrarEmpresa();
    }
    if (!el.pendientes.hidden && !el.pendientes.contains(event.target) && !el.gastosPendiente.contains(event.target)) {
      cerrarPendientes();
    }
    if (!el.retenciones.hidden && !el.retenciones.contains(event.target) && !el.gastosRetenido.contains(event.target)) {
      cerrarRetenciones();
    }
    if (!el.porCobrar.hidden && !el.porCobrar.contains(event.target) && !el.gastosPorCobrar.contains(event.target) && !el.gastosTaxFree.contains(event.target)) {
      cerrarPorCobrar();
    }
    if (!el.planeadas.hidden && !el.planeadas.contains(event.target) && !el.gastosPlaneadas.contains(event.target)) {
      cerrarPlaneadas();
    }
    if (!el.libreta.hidden && !el.libreta.contains(event.target) && !el.gastosLibreta.contains(event.target)) {
      cerrarLibreta();
    }
    if (!el.tramos.hidden && !el.tramos.contains(event.target) && !el.gastosTramo.contains(event.target)) {
      cerrarTramos();
    }
    if (!el.gente.hidden && !el.gente.contains(event.target) && !el.personasCabeza.contains(event.target)) {
      cerrarGente();
    }
    if (!el.tarjetasViaje.hidden && !el.tarjetasViaje.contains(event.target) && !el.gastosComisiones.contains(event.target)) {
      cerrarTarjetasViaje();
    }
    if (!el.categorias.hidden && !el.categorias.contains(event.target) && !el.gastosCategoria.contains(event.target)) {
      cerrarCategorias();
    }
  });
  // Con la tasa guardada antes no se pedía nada al volver la red, y el aviso
  // de sin conexión se quedaba ahí. Ahora el enchufe se enchufa y pido la buena.
  window.addEventListener("online", () => {
    const enchufar = !el.error.hidden && el.error.classList.contains("is-sin-red");
    if (rate !== null && !enchufar) return;
    if (!enchufar || sinMovimiento.matches) return refresh();
    el.error.classList.add("is-enchufado");
    el.errorMessage.textContent = tr("error.vuelve");
    setTimeout(refresh, 700);
  });
}

async function cargarIdioma() {
  try {
    const guardado = await chrome.storage.local.get(["idioma", "avisarIdioma"]);
    ponerIdioma(idiomaElegido(guardado.idioma, idiomaDeChrome));
    if (guardado.avisarIdioma) {
      chrome.storage.local.remove("avisarIdioma");
      return true;
    }
  } catch (error) {
    console.warn("No se pudo leer el idioma", error);
  }
  return false;
}

// Después de cambiarlo en el menú del icono, la primera vez que abres te dice
// en qué idioma está, en ese idioma.
function saludarIdioma() {
  const globo = document.createElement("span");
  globo.className = "tecla-flash__bandera";
  globo.textContent = "🌐";
  setTimeout(() => mostrarFlash([globo, ` ${tr("idioma.cambiado")}`], 2600), 550);
}

async function init() {
  document.documentElement.classList.toggle("es-panel", enPanel);
  const idiomaCambiado = await cargarIdioma();
  traducirPagina();
  if (idiomaCambiado) saludarIdioma();
  cargarNovedades();
  try {
    const guardado = await chrome.storage.local.get(["divisaCasa", PROPIAS_KEY, TOPE_ANIO_KEY, PASAPORTE_KEY, VACAS_KEY]);
    divisaCasa = leerDivisaCasa(guardado.divisaCasa);
    topeAnio = leerTopeAnio(guardado[TOPE_ANIO_KEY]);
    vacacionesAnio = leerVacacionesAnio(guardado[VACAS_KEY]);
    pasaporteCaduca = esIso(guardado[PASAPORTE_KEY]) ? guardado[PASAPORTE_KEY] : null;
    tasasPropias = leerTasasPropias(guardado[PROPIAS_KEY]);
  } catch (error) {
    console.warn("No se pudo leer tu divisa", error);
  }
  // Antes que el gráfico, para que la primera vez ya salga con la otra encima.
  chrome.storage.local.get(MOVIL_KEY).then((guardado) => {
    conMediaMovil = guardado[MOVIL_KEY] !== false;
    if (hayGrafico) pintarMovil(false);
  }).catch((error) => console.warn("No se pudo leer la media", error));
  chrome.storage.local.get(PASADO_KEY).then((guardado) => {
    conAnioPasado = guardado[PASADO_KEY] === true;
    if (conAnioPasado && hayGrafico) cargarAnioPasado(trendId);
  }).catch((error) => console.warn("No se pudo leer lo de hace un año", error));
  chrome.storage.local.get(COMPARAR_KEY).then((guardado) => {
    compararCon = isValidCode(guardado[COMPARAR_KEY]) ? guardado[COMPARAR_KEY] : null;
    if (compararCon && hayGrafico) cargarComparacion(trendId);
  }).catch((error) => console.warn("No se pudo leer con qué comparar", error));
  const [pair, rango, guardados, pendiente, guardadas, vistaGuardada, avisosGuardados, comisionGuardada, fechaGuardada, historialGuardado, viajesGuardados, repartoGuardado, alRevesGuardado, pagoGuardado, cantidadGuardada, impuestoGuardado, cafeGuardado, sueldoGuardado, discretoGuardado, tarjetasGuardadas] = await Promise.all([
    loadPair(), cargarRango(), cargarRecientes(), tomarPendiente(), cargarExtras(), cargarVista(), cargarAvisos(),
    cargarComision(), cargarFecha(), cargarHistorial(), cargarViajes(), cargarReparto(), cargarTasaAlReves(), cargarPago(),
    cargarCantidad(), cargarImpuesto(), cargarCafe(), cargarSueldo(), cargarDiscreto(), cargarTarjetas(),
  ]);
  chrome.storage.local.get(NOTAS_GRAFICO_KEY).then((guardado) => {
    notasGrafico = leerNotasGrafico(guardado[NOTAS_GRAFICO_KEY]);
    pintarNotasGrafico();
    pintarFecha();
  }).catch((error) => console.warn("No se pudieron leer las notas de la gráfica", error));
  discreto = discretoGuardado;
  pintarDiscreto();
  chrome.storage.local.get(DATOS_KEY).then((guardado) => {
    datosAbiertos = guardado[DATOS_KEY] === true;
    pintarMasDatos();
  }).catch((error) => console.warn("No se pudo leer si quieres ver todos los datos", error));
  cargarSonido().then((guardado) => {
    sonido = guardado;
    pintarSonido();
  });
  chrome.storage.local.get(SALTADOS_KEY).then((guardado) => {
    saltados = leerSaltados(guardado[SALTADOS_KEY]);
    pintarAvisos();
  }).catch((error) => console.warn("No se pudieron leer los avisos que saltaron", error));
  chrome.storage.local.get("comoMePagan").then(({ comoMePagan }) => {
    comoPagar = leerComoPagar(comoMePagan);
    el.comoPagar.value = comoPagar;
  }).catch((error) => console.warn("No se pudo leer cómo te pagan", error));
  el.comoPagar.maxLength = COMO_PAGAR_MAX;
  el.comoPagar.addEventListener("input", onComoPagar);
  el.boteCantidad.addEventListener("input", () => {
    const { personas, saldados, bote, estancias } = viajeActivo(viajes);
    const cuentas = cuentasViaje(gastos, personas, saldados, bote, estancias);
    if (cuentas) pintarBote(cuentas);
  });
  el.boteCantidad.addEventListener("keydown", (event) => {
    if (event.key === "Enter") onPonerBote(null);
  });
  el.boteTodos.addEventListener("click", () => onPonerBote(null));
  el.comoPagar.addEventListener("keydown", (event) => {
    if (event.key === "Enter") el.comoPagar.blur();
  });
  cargarCasa().then((guardado) => {
    casa = guardado;
    pintarCasa(mediaPorDia(gastos));
  });
  chrome.storage.local.get(CAJERO_GRATIS_KEY).then((guardado) => {
    cajeroGratis = leerCajeroGratis(guardado[CAJERO_GRATIS_KEY]);
  }).catch((error) => console.warn("No se pudo leer el límite del cajero", error));
  chrome.storage.local.get(CAJERO_DIARIO_KEY).then((guardado) => {
    cajeroDiario = leerCajeroDiario(guardado[CAJERO_DIARIO_KEY]);
  }).catch((error) => console.warn("No se pudo leer el límite diario del cajero", error));
  chrome.storage.local.get(SEPARADOS_KEY).then((guardado) => {
    const lista = guardado[SEPARADOS_KEY];
    if (Array.isArray(lista)) conceptosSeparados = lista.filter((c) => typeof c === "string").slice(-SEPARADOS_MAX);
    pintarGemelos();
  }).catch((error) => console.warn("No se pudo leer los conceptos separados", error));
  chrome.storage.local.get(CADA_DIA_KEY).then((guardado) => {
    const { dia, claves } = guardado[CADA_DIA_KEY] ?? {};
    if (typeof dia === "string" && Array.isArray(claves)) cadaDiaHoyNo = { dia, claves: claves.filter((c) => typeof c === "string") };
    pintarCadaDia();
  }).catch((error) => console.warn("No se pudo leer lo de hoy no", error));
  chrome.storage.local.get(COMPARAR_MODO_KEY).then((guardado) => {
    if (guardado[COMPARAR_MODO_KEY] === "tamano") compararModo = "tamano";
  }).catch((error) => console.warn("No se pudo leer qué comparar", error));
  pagoNuevo = pagoGuardado;
  tarjetas = tarjetasGuardadas;
  pintarTarjetas();
  tasaAlReves = alRevesGuardado;
  reparto = repartoGuardado;
  historial = historialGuardado;
  pintarHistorial();
  viajes = viajesGuardados;
  ({ gastos, presupuesto, cajero } = viajeActivo(viajes));
  pintarCategoriaNueva();
  pintarGastos();
  chrome.storage.local.get("ultimaCopia").then((guardado) => {
    ultimaCopia = guardado.ultimaCopia ?? null;
    pintarEscudo();
  }).catch((error) => console.warn("No se pudo leer cuándo fue la última copia", error));
  pintarRecuerdo();
  // Cuando ya se ha colocado todo, que si no se posarían donde no hay nada.
  setTimeout(nevar, 700);
  programarFugaz(true);
  cargarTiques();
  comision = comisionGuardada;
  pintarPago();
  pintarTarjetas();
  impuesto = impuestoGuardado;
  cafe = cafeGuardado;
  sueldo = sueldoGuardado;
  fecha = fechaGuardada;
  crearFechasRapidas();
  dias = rango;
  marcarRango();
  extras = guardadas;
  // Los caducados los quita el service worker; aquí ya no salen aunque aún no haya pasado.
  avisos = quitarCaducados(avisosGuardados).siguen;
  pintarAvisos();
  vista = vistaGuardada;
  pintarVista();
  if (vista === "suscripciones") abrirSuscripciones();
  populateSelects(pendiente ?? pair);
  // El par de ahora entra en la lista, pero no lo guardo hasta que cambies:
  // abrir el popup no es elegir nada.
  recientes = apuntarReciente(guardados, pair.from, pair.to);

  if (pair.idioma && !pendiente) {
    // Lo guardo ya: así el icono de la barra enseña el mismo par y el aviso no
    // vuelve a salir cada vez que abres.
    savePair(pair.from, pair.to);
    saludarPorIdioma(pair);
  }

  if (pendiente) {
    // Esto sí es elegir: viene de lo que has seleccionado en la página.
    tocado = true;
    // "cd 3,50 usd/gal" llega con su unidad, y así sale también el precio por litro.
    const unidad = UNIDADES[pendiente.unidad] ? `/${nombreUnidad(pendiente.unidad)}` : "";
    el.amount.value = nf.format(pendiente.cantidad) + unidad;
    savePair(pendiente.from, pendiente.to);
    apuntarPar();
    restartAnimation(el.amount, "is-cambiado");
  } else {
    pintarRecientes();
    if (cantidadGuardada !== null) {
      el.amount.value = Number.isInteger(cantidadGuardada) ? nfEntero.format(cantidadGuardada) : nf.format(cantidadGuardada);
      el.amount.classList.add("is-recuperada");
    }
  }
  ponerPistasDeAtajos();
  bindEvents();
  onAmountInput();
  refresh();
  // Lo del clic derecho manda: eso es elegir divisa, y el tramo no.
  if (!pendiente) ponerDivisaDelTramo();
  // Lo que viene del clic derecho también es una conversión tuya.
  programarApunte();

  el.amount.focus();
  el.amount.select();
  // Lo de la selección o el clic derecho ya es lo que querías convertir.
  pintarPortapapeles().then(() => !pendiente && ofrecerCopiado());
  const abrir = await tomarAbrirGastos();
  if (abrir) abrirGastos();
  if (abrir === "gente") recordarCuentas();
  if (abrir === "libreta") abrirLibreta();
  if (abrir === "maleta") abrirMaleta();
  if (abrir === "retenciones") abrirRetenciones();
  if (typeof abrir === "string" && abrir.startsWith("tope:")) recordarTope(abrir.slice(5));
  if (typeof abrir === "string" && abrir.startsWith("buscar:")) {
    buscarEnGastos(abrir.slice(7));
    restartAnimation(el.buscar, "is-traido");
  }
}

// Del aviso del tope: los gastos de esa categoría, con su pastilla temblando.
function recordarTope(categoria) {
  if (!esCategoria(categoria) || !gastos.some((g) => g.categoria === categoria)) return;
  filtroCategoria = categoria;
  cascadaGastos = true;
  pintarGastos();
  const boton = el.desglose.querySelector(`[data-categoria="${categoria}"]`);
  if (boton) restartAnimation(boton, "is-alarma");
}

// Viene de pulsar el recordatorio de la noche, o el de las cuentas al volver
// ("gente"), que además abre las cuentas.
async function tomarAbrirGastos() {
  try {
    const { abrirGastos: abrir, cartelAlergia } = await chrome.storage.session.get(["abrirGastos", "cartelAlergia"]);
    if (cartelAlergia) {
      await chrome.storage.session.remove("cartelAlergia");
      ensenarAlergia(cartelAlergia);
    }
    if (abrir) await chrome.storage.session.remove("abrirGastos");
    return abrir || false;
  } catch (error) {
    console.warn("No se pudo leer si abrir los gastos", error);
    return false;
  }
}

function recordarCuentas() {
  abrirGente();
  if (el.gente.hidden) return;
  restartAnimation(el.gente, "is-recordado");
  // Si no, cada vez que se repintan las cuentas volverían a latir.
  setTimeout(() => el.gente.classList.remove("is-recordado"), 3000);
}

// La luz del cristal: solo guardo dónde está el ratón, lo demás es CSS.
function seguirLuz(event) {
  if (event.pointerType !== "mouse" || sinMovimiento.matches) return;
  const caja = event.currentTarget;
  const r = caja.getBoundingClientRect();
  caja.style.setProperty("--luz-x", `${event.clientX - r.left}px`);
  caja.style.setProperty("--luz-y", `${event.clientY - r.top}px`);
  caja.style.setProperty("--holo", `${tonoHolograma(event.clientX - r.left, r.width)}deg`);
  const sombra = sombraDeLuz(event.clientX - r.left, event.clientY - r.top, r.width, r.height);
  if (sombra) {
    caja.style.setProperty("--luz-sombra-x", `${sombra.x}px`);
    caja.style.setProperty("--luz-sombra-y", `${sombra.y}px`);
  }
  caja.classList.add("is-luz");
}

// Los colores se funden solos desde el CSS; esto es solo para que las manchas
// del fondo, que no se pueden fundir, bajen un momento y no se note el salto.
let fundidoTema = null;
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (sinMovimiento.matches) return;
  document.documentElement.classList.add("is-cambiando-tema");
  clearTimeout(fundidoTema);
  fundidoTema = setTimeout(() => document.documentElement.classList.remove("is-cambiando-tema"), 700);
});

const cabecera = document.querySelector(".header");
const pegarCabecera = () => cabecera.classList.toggle("is-pegada", scrollY > 4);
addEventListener("scroll", pegarCabecera, { passive: true });
pegarCabecera();

// El botón de dar la vuelta se acerca un poco al ratón cuando pasas cerca.
const IMAN_ALCANCE = 56;
const IMAN_FUERZA = 5;

function atraerSwap(event) {
  if (event.pointerType !== "mouse" || sinMovimiento.matches || el.swap.disabled) return soltarSwap();
  const r = el.swap.getBoundingClientRect();
  const dx = event.clientX - (r.left + r.width / 2);
  const dy = event.clientY - (r.top + r.height / 2);
  const distancia = Math.hypot(dx, dy);
  if (distancia > IMAN_ALCANCE) return soltarSwap();
  // Tira más cuanto más cerca, pero sin pasar de unos píxeles. Con la raíz ya
  // se nota desde lejos; en línea recta solo se movía al tenerlo encima.
  const tiron = Math.sqrt(1 - distancia / IMAN_ALCANCE) * IMAN_FUERZA / Math.max(distancia, 1);
  el.swap.style.setProperty("--iman-x", `${(dx * tiron).toFixed(1)}px`);
  el.swap.style.setProperty("--iman-y", `${(dy * tiron).toFixed(1)}px`);
}

function soltarSwap() {
  el.swap.style.removeProperty("--iman-x");
  el.swap.style.removeProperty("--iman-y");
}

document.addEventListener("pointermove", atraerSwap);
document.documentElement.addEventListener("pointerleave", soltarSwap);

// La onda va encima del botón y no dentro: meterla dentro obligaba a poner
// position y overflow a todos, y más de uno lleva cosas que se salen.
function soltarOnda(event) {
  if (event.button !== 0 || sinMovimiento.matches) return;
  const boton = event.target.closest("button");
  if (!boton || boton.disabled) return;
  const r = boton.getBoundingClientRect();
  const x = event.clientX - r.left;
  const y = event.clientY - r.top;
  const radio = radioOnda(r.width, r.height, x, y);
  if (!radio) return;
  const estilo = getComputedStyle(boton);
  const capa = document.createElement("span");
  capa.className = "onda";
  capa.setAttribute("aria-hidden", "true");
  Object.assign(capa.style, { borderRadius: estilo.borderRadius, color: estilo.color });
  // Al pulsar el botón encoge (y el de la vuelta se va con el imán): la capa
  // lo sigue en cada fotograma para no asomar por fuera.
  const seguir = () => {
    if (!capa.isConnected) return;
    const b = boton.getBoundingClientRect();
    Object.assign(capa.style, { left: `${b.left + scrollX}px`, top: `${b.top + scrollY}px`, width: `${b.width}px`, height: `${b.height}px` });
    requestAnimationFrame(seguir);
  };
  const circulo = document.createElement("span");
  circulo.className = "onda__circulo";
  Object.assign(circulo.style, { left: `${x - radio}px`, top: `${y - radio}px`, width: `${radio * 2}px`, height: `${radio * 2}px` });
  capa.append(circulo);
  document.body.append(capa);
  seguir();
  circulo.addEventListener("animationend", () => capa.remove());
  // Por si la animación no llega a acabar (la pestaña se va a segundo plano).
  setTimeout(() => capa.remove(), 1000);
}

document.addEventListener("pointerdown", soltarOnda);
el.gastosLista.addEventListener("pointerdown", empezarDeslizar);
el.gastosLista.addEventListener("pointerdown", cogerGasto);
el.gastosLista.addEventListener("click", onElegirFila, true);
el.gastosLista.addEventListener("dblclick", (e) => gastosElegidos !== null && e.stopPropagation(), true);
el.elegirAbrir.addEventListener("click", entrarEligiendo);
el.recuerdoAbrir.addEventListener("click", () => chrome.tabs.create({ url: `/paginas/resumen.html?viaje=${encodeURIComponent(el.recuerdoAbrir.dataset.viaje)}` }));
el.recuerdoCerrar.addEventListener("click", cerrarRecuerdo);
el.elegirSalir.addEventListener("click", () => {
  salirEligiendo();
  el.elegirAbrir.focus();
});
el.elegirTodos.addEventListener("click", onElegirTodos);
el.elegirCategoria.addEventListener("click", () => abrirMenuElegir("categoria"));
el.elegirMover.addEventListener("click", () => abrirMenuElegir("mover"));
el.elegirQuitar.addEventListener("click", quitarElegidos);
el.elegirMover.addEventListener("animationend", () => el.elegirMover.classList.remove("is-mal"));
// Antes que el Escape de siempre, que cerraría los gastos enteros.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || gastosElegidos === null || el.gastos.hidden) return;
  event.preventDefault();
  event.stopPropagation();
  if (!el.elegirMenu.hidden) return cerrarMenuElegir();
  salirEligiendo();
  el.elegirAbrir.focus();
}, true);

const SIN_APLASTAR = ".field__select, .header__tasa, .gastos__cabeza, .tramos__desde";

// Casi todos traen su :active que encoge; ese se lo quito mientras dura, que
// sumado al aplaste se encogían el doble. Los que se mueven de otra forma
// (girar, subir) se quedan como estaban.
function aplastarBoton(event) {
  if (event.button !== 0 || sinMovimiento.matches) return;
  const boton = event.target.closest("button");
  if (!boton || boton.disabled || boton.matches(SIN_APLASTAR)) return;
  // Sin la transición, para leer adónde va y no por dónde va.
  // El none va también sin transición, o el encoger que ya había empezado
  // tardaba en deshacerse y se sumaba un rato.
  boton.classList.add("is-aplastado");
  boton.style.transition = "none";
  const suyo = getComputedStyle(boton).transform;
  const soloEncoge = /^matrix\(([\d.]+), 0, 0, \1, 0, 0\)$/.test(suyo);
  if (soloEncoge) {
    boton.style.transform = "none";
    getComputedStyle(boton).transform;
  }
  boton.style.transition = "";
  if (suyo !== "none" && !soloEncoge) return boton.classList.remove("is-aplastado");
  const a = aplaste(boton.offsetWidth, boton.offsetHeight);
  if (!a) return boton.classList.remove("is-aplastado");
  boton.style.setProperty("--aplaste-x", a.x);
  boton.style.setProperty("--aplaste-y", a.y);
  boton.classList.remove("is-rebota");
  const fin = new AbortController();
  const soltar = () => {
    fin.abort();
    boton.classList.remove("is-aplastado");
    boton.style.removeProperty("transform");
    void boton.offsetWidth;
    boton.classList.add("is-rebota");
  };
  addEventListener("pointerup", soltar, { signal: fin.signal });
  addEventListener("pointercancel", soltar, { signal: fin.signal });
}

document.addEventListener("pointerdown", aplastarBoton);

// El pulso: solo en los botones que hacen algo de verdad (copiar, girar,
// apuntar), que en todos sería un mareo. Va dentro de un span que recorta con
// la forma del botón, y no con overflow en el botón, que las chispas de
// copiar salen por fuera.
const CON_PULSO = ".copiar, .swap, .gastos__apuntar, .cuenta__apuntar";

function pulsarBoton(event) {
  if (sinMovimiento.matches) return;
  if (event.type === "pointerdown" && event.button !== 0) return;
  if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return;
  const boton = event.target.closest?.(CON_PULSO);
  if (!boton || boton.disabled || event.repeat) return;
  const caja = boton.getBoundingClientRect();
  // El aplaste ya lo ha encogido: paso a medidas suyas, sin la escala.
  const escala = caja.width / (boton.offsetWidth || caja.width);
  const raton = event.type === "pointerdown" ? [(event.clientX - caja.left) / escala, (event.clientY - caja.top) / escala] : [];
  const p = pulsoDesde(boton.offsetWidth, boton.offsetHeight, ...raton);
  const marco = document.createElement("span");
  marco.className = "pulso";
  marco.setAttribute("aria-hidden", "true");
  const circulo = document.createElement("i");
  circulo.style.cssText = `left:${p.x - p.r}px;top:${p.y - p.r}px;width:${p.r * 2}px;height:${p.r * 2}px`;
  marco.append(circulo);
  boton.append(marco);
  circulo.animate([
    { transform: `scale(${PULSO_MIN})`, opacity: 0.5 },
    { transform: "scale(1)", opacity: 0.24, offset: 0.55 },
    { transform: "scale(1)", opacity: 0 },
  ], { duration: PULSO_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }).finished.then(() => marco.remove(), () => marco.remove());
}

document.addEventListener("pointerdown", pulsarBoton);
document.addEventListener("keydown", pulsarBoton);
document.addEventListener("animationend", (event) => {
  if (event.animationName === "rebotar") event.target.classList.remove("is-rebota");
});

// El código Konami: llueven billetes de tu divisa. Las flechas por el camino
// han movido la cantidad, así que al acabar la dejo como estaba. La B y la A,
// ya con las ocho flechas puestas, me las quedo: si no, abrirían la balanza y
// el selector, o se escribirían en la cantidad.
let konami = 0;
let cantidadAntesKonami = null;

function onKonami(event) {
  if (event.repeat) return;
  const antes = konami;
  konami = pasoKonami(konami, event.key);
  if (antes === 0 && konami > 0) cantidadAntesKonami = el.amount.value;
  if (konami > 8) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  if (konami < KONAMI.length) return;
  konami = 0;
  if (cantidadAntesKonami !== null && el.amount.value !== cantidadAntesKonami) {
    el.amount.value = cantidadAntesKonami;
    onAmountInput();
  }
  lloverBilletes(el.to.value);
}

const BILLETES_LLUVIA = 26;

function lloverBilletes(code) {
  if (sinMovimiento.matches) {
    mostrarFlash([`💸 ${simboloDe(code)} ${simboloDe(code)} ${simboloDe(code)}`], 1600);
    return;
  }
  document.querySelector(".lluvia")?.remove();
  const lluvia = document.createElement("div");
  lluvia.className = "lluvia";
  lluvia.setAttribute("aria-hidden", "true");
  const bandera = banderaDivisa(code);
  for (let i = 0; i < BILLETES_LLUVIA; i++) {
    const billete = document.createElement("span");
    billete.className = "lluvia__billete";
    billete.textContent = simboloDe(code);
    if (bandera && i % 4 === 0) billete.dataset.bandera = bandera;
    billete.style.setProperty("--x", `${Math.random() * 100}%`);
    billete.style.setProperty("--espera", `${Math.random() * 1400}ms`);
    billete.style.setProperty("--dura", `${1800 + Math.random() * 1200}ms`);
    billete.style.setProperty("--giro", `${(Math.random() * 2 - 1) * 50}deg`);
    billete.style.setProperty("--vaiven", `${(Math.random() * 2 - 1) * 40}px`);
    billete.style.setProperty("--tam", (0.8 + Math.random() * 0.5).toFixed(2));
    lluvia.append(billete);
  }
  document.body.append(lluvia);
  setTimeout(() => lluvia.remove(), 4400);
}

document.addEventListener("keydown", onKonami, true);

const filaResultado = document.querySelector(".result__row");
filaResultado.addEventListener("pointermove", moverLupa);
filaResultado.addEventListener("pointerleave", () => document.getElementById("micro").classList.remove("is-lupa"));

for (const caja of [el.resultBox, el.from, el.to]) {
  caja.addEventListener("pointermove", seguirLuz);
  caja.addEventListener("pointerleave", () => caja.classList.remove("is-luz"));
}

init();
