export type PaymentMethodId = 'ventanilla' | 'spei' | 'oxxo';

export interface PaymentConceptItem {
  id: string;
  concept: string;
  amount: number;
  referencePrefix: string;
}

export interface PaymentMethodInfo {
  id: PaymentMethodId;
  label: string;
  title: string;
  applicationTime: string;
  instructions: string[];
  bankDetails?: { label: string; value: string }[];
}

export const PAYMENT_METHODS: Record<PaymentMethodId, PaymentMethodInfo> = {
  ventanilla: {
    id: 'ventanilla',
    label: 'Ventanilla',
    title: 'Pago en Ventanilla Bancaria (BBVA)',
    applicationTime: 'De 2 a 3 días hábiles.',
    instructions: [
      'Selecciona el concepto que deseas pagar para generar tu ficha con línea de captura.',
      'Imprime la ficha o guarda el número de convenio y referencia bancaria.',
      'Acude a cualquier sucursal BBVA y realiza el pago en ventanilla o practicaja antes de la fecha límite.',
      'Conserva tu comprobante físico y verifica su reflejo en el apartado de Recibos.',
    ],
    bankDetails: [
      { label: 'Institución Bancaria', value: 'BBVA México' },
      { label: 'Convenio CIE', value: '1849302' },
      { label: 'Moneda', value: 'MXN (Pesos Mexicanos)' },
    ],
  },
  spei: {
    id: 'spei',
    label: 'SPEI',
    title: 'Transferencia Electrónica Interbancaria (SPEI)',
    applicationTime: 'De 2 a 3 días hábiles.',
    instructions: [
      'Selecciona el concepto requerido para obtener tu referencia numérica única.',
      'Ingresa a la banca en línea o aplicación móvil de tu banco.',
      'Registra la cuenta CLABE interbancaria institucional e ingresa el monto exacto.',
      'Coloca tu número de referencia en el campo Concepto / Referencia numérica para agilizar la conciliación.',
    ],
    bankDetails: [
      { label: 'Banco Receptor', value: 'BBVA México' },
      { label: 'Beneficiario', value: 'Universidad Politécnica de Chiapas' },
      { label: 'CLABE Interbancaria', value: '012100001849302418' },
    ],
  },
  oxxo: {
    id: 'oxxo',
    label: 'OXXO',
    title: 'Pago en Tiendas OXXO (OXXO PAY)',
    applicationTime: 'Aplicación inmediata cuando el servicio se encuentre disponible.',
    instructions: [
      'Selecciona el concepto que necesitas cubrir para generar tu referencia OXXO PAY de 14 dígitos.',
      'Acude a cualquier tienda OXXO y solicita realizar un pago de servicio OXXO PAY.',
      'Dicta o muestra el código de barras / referencia al cajero (aplica comisión propia de la tienda).',
      'Conserva tu ticket y valida tu pago directamente en la sección de Recibos.',
    ],
    bankDetails: [
      { label: 'Servicio', value: 'OXXO PAY - UP Chiapas' },
      { label: 'Vigencia de referencia', value: '72 horas a partir de su emisión' },
    ],
  },
};

export const PAYMENT_CONCEPTS: PaymentConceptItem[] = [
  {
    id: 'reinscripcion',
    concept: 'Reinscripción Cuatrimestral',
    amount: 1600,
    referencePrefix: '26363401',
  },
  {
    id: 'constancia',
    concept: 'Constancia de Estudios',
    amount: 95,
    referencePrefix: '26363402',
  },
  {
    id: 'kardex',
    concept: 'Kárdex Académico Certificado',
    amount: 120,
    referencePrefix: '26363403',
  },
  {
    id: 'credencial',
    concept: 'Reposición de Credencial Universitaria',
    amount: 180,
    referencePrefix: '26363404',
  },
  {
    id: 'regularizacion',
    concept: 'Evaluación de Regularización (por materia)',
    amount: 250,
    referencePrefix: '26363405',
  },
  {
    id: 'boleta',
    concept: 'Boleta de Calificaciones Sellada',
    amount: 85,
    referencePrefix: '26363406',
  },
];

export interface ReceiptRecord {
  index: number;
  id: string;
  bank: string;
  date: string;
  concept: string;
  transaction: string;
  amount: number;
}

export const RECEIPT_RECORDS: ReceiptRecord[] = [
  {
    index: 1,
    id: '103396',
    bank: 'OXXO PAY',
    date: '2026-06-24 02:52:46',
    concept: 'Curso de nivelación al primer cuatrimestre y ubicación inglés',
    transaction: '103396',
    amount: 1100,
  },
  {
    index: 2,
    id: '103395',
    bank: 'OXXO PAY',
    date: '2026-06-24 02:51:44',
    concept: 'Inscripción al Primer Cuatrimestre',
    transaction: '103395',
    amount: 1600,
  },
  {
    index: 3,
    id: '89091',
    bank: 'OXXO PAY',
    date: '2026-02-11 17:39:52',
    concept: 'Ficha',
    transaction: '89091',
    amount: 700,
  },
];

export interface FormatItem {
  id: string;
  label: string;
  iconType: 'excel' | 'word' | 'pdf' | 'link';
  actionType: 'local-pdf' | 'external';
  href: string;
  downloadName?: string;
}

export const SCHOOL_SERVICES_FORMATS: FormatItem[] = [
  {
    id: 'convalidacion',
    label: 'Formato de solicitud de examen de convalidación',
    iconType: 'excel',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/formato-examen-convalidacion.xls',
  },
  {
    id: 'regularizacion',
    label: 'Formato de solicitud de materias de regularización',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/FORMATO_SOLIC_MAT_REGUL.docx',
  },
  {
    id: 'servicios',
    label: 'Formato de solicitud de servicios',
    iconType: 'pdf',
    actionType: 'local-pdf',
    href: '/assets/aistudio/SOLICITUD_DE_SERVICIOS_d3aaeea7.pdf',
    downloadName: 'SOLICITUD_DE_SERVICIOS.pdf',
  },
  {
    id: 'reinscripcion',
    label: 'Formato de Solicitud de Reinscripción',
    iconType: 'excel',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/SOLIC_REINSCRIPCION.xls',
  },
  {
    id: 'baja-materias',
    label: 'Formato de baja de materias',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/SOLIC_DE_BAJA_DE_MATERIAS.docx',
  },
  {
    id: 'baja-extemporanea',
    label: 'Formato de baja de Materias Extemporáneas (REPETIDOR)',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/SOLIC_DE_BAJA_DE_MAT_EXTEMP.docx',
  },
  {
    id: 'guia-egreso',
    label: 'Guía de Egreso',
    iconType: 'link',
    actionType: 'external',
    href: 'https://docs.google.com/document/d/1riIC1czFW2nelyDLyQ7iyXcJl5UsRAGz',
  },
  {
    id: 'acceso-laboratorios',
    label: 'Formato acceso a laboratorios',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/SOLIC_ACCESO_LAB.doc',
  },
  {
    id: 'reglamento-biblioteca',
    label: 'Reglamento para la Biblioteca de la UPCH',
    iconType: 'pdf',
    actionType: 'external',
    href: 'https://www.upchiapas.edu.mx/media/270/files/reglamento-biblioteca.pdf',
  },
  {
    id: 'cambio-tutor',
    label: 'FORMATO CAMBIO DE TUTOR',
    iconType: 'link',
    actionType: 'external',
    href: 'https://docs.google.com/document/d/15xzto1h0ANyCj5aSCKG4pfboXVLsF5rc/edit?usp=sharing&ouid=106468712445662988768&rtpof=true&sd=true',
  },
  {
    id: 'reinscripcion-extemporanea',
    label: 'FORMATO REINSCRIPCIÓN EXTEMPÓRANEA',
    iconType: 'link',
    actionType: 'external',
    href: 'https://drive.google.com/file/d/1X-QkBLvIE2yuqj2_KobimhiekwnhXZlL/view?usp=sharing',
  },
  {
    id: 'cambio-carrera',
    label: 'SOLICITUD CAMBIO DE CARRERA',
    iconType: 'link',
    actionType: 'external',
    href: 'https://drive.google.com/file/d/1lvRw42rqOAQVTKy9tHsRFNiUozRx1obb/view?usp=sharing',
  },
  {
    id: 'devolucion-documentacion',
    label: 'SOLICITUD DEVOLUCIÓN DOCUMENTACIÓN',
    iconType: 'link',
    actionType: 'external',
    href: 'https://drive.google.com/file/d/1Vb2c_tmlzdgx-RTY-uriOSMBqx6zQuE6/view?usp=sharing',
  },
  {
    id: 'prestamo-certificado',
    label: 'SOLICITUD PRÉSTAMO CERTIFICADO DE ESTUDIOS',
    iconType: 'link',
    actionType: 'external',
    href: 'https://drive.google.com/file/d/1cH73Ej8_kcZGh17_HQ81hjNWHUnZo9qn/view?usp=sharing',
  },
];

export const INTERNSHIP_FORMATS: FormatItem[] = [
  {
    id: 'org-receptora',
    label: 'Formato de Información de la Organización Receptora',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/Formato_inf_org_receptora.doc',
  },
  {
    id: 'eval-estancias',
    label: 'Evaluación de Estancias y/o Estadías',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/evaluacion_estancias_estadias.doc',
  },
  {
    id: 'autoeval-estancia-1',
    label: 'Formulario de Autoevaluación Estancia 1',
    iconType: 'link',
    actionType: 'external',
    href: 'https://docs.google.com/forms/d/1DkF_kl6x4P9s6SY9HcGlp2jYCMAvKd7qig4NjPWP6CM',
  },
  {
    id: 'autoeval-estancia-2',
    label: 'Formulario de Autoevaluación Estancia 2',
    iconType: 'link',
    actionType: 'external',
    href: 'https://docs.google.com/forms/d/1-iiqoT3JPvt51c4Il3MmJYmTdY83_IzYwM78ZUtFw68',
  },
  {
    id: 'autoeval-estadia',
    label: 'Formulario de Autoevaluación Estadía',
    iconType: 'link',
    actionType: 'external',
    href: 'https://docs.google.com/a/upchiapas.edu.mx/forms/d/1IQ-AtpZYgk-5miOmKSWOqA7etnvPRzhKL-yU_yYQjmE/edit?ts=588bbb23',
  },
  {
    id: 'carta-aceptacion-estadia',
    label: 'Carta de Aceptación Estadía (Ejemplo de llenado)',
    iconType: 'pdf',
    actionType: 'local-pdf',
    href: '/assets/aistudio/CartadeaceptacionEjemploEstadia_5668f2ec.pdf',
    downloadName: 'Carta_de_Aceptacion_Ejemplo_Estadia.pdf',
  },
  {
    id: 'carta-aceptacion-estancias',
    label: 'Carta de Aceptación Estancias (Ejemplo de llenado)',
    iconType: 'pdf',
    actionType: 'local-pdf',
    href: '/assets/aistudio/CartaaceptacionejemploEyE_9c423a5c.pdf',
    downloadName: 'Carta_de_Aceptacion_Ejemplo_Estancias.pdf',
  },
  {
    id: 'carta-liberacion-estadia',
    label: 'Carta de Liberación Estadía (Ejemplo de llenado)',
    iconType: 'pdf',
    actionType: 'local-pdf',
    href: '/assets/aistudio/CartadeliberacionEjemploEstadia_f19cf633.pdf',
    downloadName: 'Carta_de_Liberacion_Ejemplo_Estadia.pdf',
  },
  {
    id: 'carta-liberacion-estancias',
    label: 'Carta de Liberación Estancias (Ejemplo de llenado)',
    iconType: 'pdf',
    actionType: 'local-pdf',
    href: '/assets/aistudio/CartaliberacionejemploEyE_ea24cf3e.pdf',
    downloadName: 'Carta_de_Liberacion_Ejemplo_Estancias.pdf',
  },
  {
    id: 'asesor-laboral-petrolera',
    label: 'Formato de Asesor Laboral TSU Lic. Petrolera',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/ALaboralTSUPETROLERA.docx',
  },
  {
    id: 'asesor-academico-petrolera',
    label: 'Formato de Asesor Académico TSU Lic. Petrolera',
    iconType: 'word',
    actionType: 'external',
    href: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/AAcadémicoTSUPETROLERA.docx',
  },
];

export interface CareerCatalogOption {
  label: string;
  url: string;
}

export const ESTANCIA_1_CATALOGS: CareerCatalogOption[] = [
  {
    label: 'Ing. Agroindustrial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Agroindustrial.xlsx',
  },
  {
    label: 'Ing. Biomédica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Biomedica.xlsx',
  },
  {
    label: 'Ing. Desarrollo de Software',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Software.xlsx',
  },
  {
    label: 'Ing. Energía',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Energia.xlsx',
  },
  {
    label: 'Ing. Mecatrónica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Mecatronica.xlsx',
  },
  {
    label: 'Ing. Ambiental',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Ambiental.xlsx',
  },
  {
    label: 'Ing. Petrolera',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Petrolera.xlsx',
  },
  {
    label: 'Ing. Tecnologías en Manufactura',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Manufactura.xlsx',
  },
  {
    label: 'Lic. Administración y Gestión Empresarial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Lage.xlsx',
  },
  {
    label: 'Ing. Nanotecnología',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia1/Nanotecnologia.xlsx',
  },
];

export const ESTADIA_CATALOGS: CareerCatalogOption[] = [
  {
    label: 'Ing. Agroindustrial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Agroindustrial.xlsx',
  },
  {
    label: 'Ing. Biomédica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Biomedica.xlsx',
  },
  {
    label: 'Ing. Desarrollo de Software',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Software.xlsx',
  },
  {
    label: 'Ing. Energía',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Energia.xlsx',
  },
  {
    label: 'Ing. Mecatrónica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Mecatronica.xlsx',
  },
  {
    label: 'Ing. Ambiental',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Ambiental.xlsx',
  },
  {
    label: 'Ing. Petrolera',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Petrolera.xlsx',
  },
  {
    label: 'Ing. Tecnologías en Manufactura',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Manufactura.xlsx',
  },
  {
    label: 'Lic. Administración y Gestión Empresarial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estadia/Lage.xlsx',
  },
];

export const ESTANCIA_2_CATALOGS: CareerCatalogOption[] = [
  {
    label: 'Ing. Agroindustrial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Agroindustrial.xlsx',
  },
  {
    label: 'Ing. Biomédica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Biomedica.xlsx',
  },
  {
    label: 'Ing. Desarrollo de Software',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Software.xlsx',
  },
  {
    label: 'Ing. Energía',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Energia.xlsx',
  },
  {
    label: 'Ing. Mecatrónica',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Mecatronica.xlsx',
  },
  {
    label: 'Ing. Ambiental',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Ambiental.xlsx',
  },
  {
    label: 'Ing. Petrolera',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Petrolera.xlsx',
  },
  {
    label: 'Ing. Tecnologías en Manufactura',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Manufactura.xlsx',
  },
  {
    label: 'Lic. Administración y Gestión Empresarial',
    url: 'https://platinum.upchiapas.edu.mx/alumnos/media/formatos/empresas23/Estancia2/Lage.xlsx',
  },
];

export const COMPANY_PRACTITIONER_ROWS = [
  {
    Empresa: 'PEMEX Exploración y Producción · Activo Integral Bellota-Jujo',
    Contacto: 'Ing. Roberto Morales Vázquez',
    'Número contacto': '9333341200',
    'Correo contacto': 'vinculacion.sur@pemex.com',
    Sector: 'Energía e Hidrocarburos',
    RFC: 'PEP9207167XA',
    'Alumnos requeridos en estancia': 4,
    'Alumnos requeridos en estadía': 2,
    Actividades: 'Apoyo en ingeniería de yacimientos, análisis de registros geofísicos y control de producción.',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
  {
    Empresa: 'Servicios Petroleros del Sureste S.A. de C.V.',
    Contacto: 'Lic. Mariana Gutiérrez López',
    'Número contacto': '9933154480',
    'Correo contacto': 'rh@serviciospetrolerossureste.mx',
    Sector: 'Servicios a la Industria Petrolera',
    RFC: 'SPS110422K91',
    'Alumnos requeridos en estancia': 3,
    'Alumnos requeridos en estadía': 3,
    Actividades: 'Seguimiento a fluidos de perforación, pruebas de laboratorio y seguridad industrial.',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
  {
    Empresa: 'Geociencias y Perforación Chiapas S. de R.L.',
    Contacto: 'Mtro. Carlos Eduardo Hernández',
    'Número contacto': '9616148892',
    'Correo contacto': 'contacto@geocienciaschiapas.com',
    Sector: 'Geología y Exploración',
    RFC: 'GPC160908M12',
    'Alumnos requeridos en estancia': 2,
    'Alumnos requeridos en estadía': 2,
    Actividades: 'Interpretación estratigráfica, caracterización de muestras de núcleo y mapeo de campo.',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
];

export const COMPANY_DIRECTORY_ROWS = [
  {
    Empresa: 'PEMEX Exploración y Producción',
    RFC: 'PEP9207167XA',
    Domicilio: 'Av. Campo Sitio Grande 2000, Fracc. Carrizal, Villahermosa, Tabasco',
    'Pagina Web': 'https://www.pemex.com',
    Telefono: '9933106262',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
  {
    Empresa: 'Servicios Petroleros del Sureste S.A. de C.V.',
    RFC: 'SPS110422K91',
    Domicilio: 'Carretera Reforma - Boca Limón Km 4.5, Reforma, Chiapas',
    'Pagina Web': 'https://www.serviciospetrolerossureste.mx',
    Telefono: '9933154480',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
  {
    Empresa: 'Geociencias y Perforación Chiapas S. de R.L.',
    RFC: 'GPC160908M12',
    Domicilio: 'Blvd. Belisario Domínguez 2450, Tuxtla Gutiérrez, Chiapas',
    'Pagina Web': 'https://www.geocienciaschiapas.com',
    Telefono: '9616148892',
    Carrera: 'Licenciatura en Ingeniería Petrolera',
  },
];
