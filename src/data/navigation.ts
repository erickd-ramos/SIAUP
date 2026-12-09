export type SectionId =
  | 'inicio'
  | 'calificaciones-actuales'
  | 'calificaciones-historial'
  | 'plan-estudios'
  | 'horario'
  | 'evaluaciones'
  | 'pagos-referenciados'
  | 'recibos'
  | 'formatos'
  | 'reglamentos'
  | 'tramites-linea'
  | 'foto-perfil'
  | 'mi-credencial'
  | 'libros-digitales'
  | 'preguntas-frecuentes'
  | 'procedimientos-escolares'
  | 'atencion-integral'
  | 'codigo-qr'
  | 'calendario-escolar'
  | 'ver-perfil'
  | 'cambio-contrasena';

export interface SubMenuItem {
  id: SectionId;
  label: string;
}

export interface SidebarMenuItem {
  id: string;
  targetSection?: SectionId;
  label: string;
  iconKey:
    | 'graduation-cap'
    | 'plan'
    | 'horario'
    | 'evaluaciones'
    | 'pagos'
    | 'recibos'
    | 'formatos'
    | 'reglamentos'
    | 'tramites'
    | 'foto'
    | 'credencial'
    | 'libros'
    | 'preguntas'
    | 'procedimientos'
    | 'atencion'
    | 'qr'
    | 'calendario';
  badge?: {
    type: 'icon' | 'text';
    text?: string;
    colorClass: string;
  };
  children?: SubMenuItem[];
}

export interface StudentProfile {
  fullName: string;
  status: string;
  program: string;
  term: string;
  matricula: string;
  curp: string;
  email: string;
  creditsProgress: string;
}

export const STUDENT_PROFILE: StudentProfile = {
  fullName: 'ALEX ALAN NUCAMENDI CERVANTES',
  status: 'Inscrito',
  program: 'Licenciatura en Ingeniería Petrolera',
  term: 'Cuatrimestre: 1',
  matricula: '263634',
  curp: 'NUCA050704HCSCRLA0',
  email: '263634@ip.upchiapas.edu.mx',
  creditsProgress: 'Creditos: 0.00%',
};

export const SIDEBAR_MENU_ITEMS: SidebarMenuItem[] = [
  {
    id: 'calificaciones',
    label: 'Calificaciones',
    iconKey: 'graduation-cap',
    children: [
      { id: 'calificaciones-actuales', label: 'Calificación actual' },
      { id: 'calificaciones-historial', label: 'Hist de Calificaciones' },
    ],
  },
  {
    id: 'plan-estudios',
    targetSection: 'plan-estudios',
    label: 'Plan de estudios',
    iconKey: 'plan',
  },
  {
    id: 'horario',
    targetSection: 'horario',
    label: 'Horario',
    iconKey: 'horario',
  },
  {
    id: 'evaluaciones',
    targetSection: 'evaluaciones',
    label: 'Evaluaciones',
    iconKey: 'evaluaciones',
    badge: {
      type: 'icon',
      colorClass: 'bg-[#28a745] text-white',
    },
  },
  {
    id: 'pagos-referenciados',
    targetSection: 'pagos-referenciados',
    label: 'Pagos Referenciados',
    iconKey: 'pagos',
  },
  {
    id: 'recibos',
    targetSection: 'recibos',
    label: 'Recibos',
    iconKey: 'recibos',
  },
  {
    id: 'formatos',
    targetSection: 'formatos',
    label: 'Formatos',
    iconKey: 'formatos',
  },
  {
    id: 'reglamentos',
    targetSection: 'reglamentos',
    label: 'Reglamentos',
    iconKey: 'reglamentos',
  },
  {
    id: 'tramites-linea',
    targetSection: 'tramites-linea',
    label: 'Trámites en Línea',
    iconKey: 'tramites',
  },
  {
    id: 'foto-perfil',
    targetSection: 'foto-perfil',
    label: 'Foto Perfil',
    iconKey: 'foto',
  },
  {
    id: 'mi-credencial',
    targetSection: 'mi-credencial',
    label: 'Mi Credencial',
    iconKey: 'credencial',
  },
  {
    id: 'libros-digitales',
    targetSection: 'libros-digitales',
    label: 'Libros Digitales',
    iconKey: 'libros',
  },
  {
    id: 'preguntas-frecuentes',
    targetSection: 'preguntas-frecuentes',
    label: 'Preguntas Frecuentes',
    iconKey: 'preguntas',
  },
  {
    id: 'procedimientos-escolares',
    targetSection: 'procedimientos-escolares',
    label: 'Procedimientos de Servicios Escolares',
    iconKey: 'procedimientos',
  },
  {
    id: 'atencion-integral',
    targetSection: 'atencion-integral',
    label: 'Atención Integral',
    iconKey: 'atencion',
  },
  {
    id: 'codigo-qr',
    targetSection: 'codigo-qr',
    label: 'Código QR',
    iconKey: 'qr',
    badge: {
      type: 'text',
      text: 'QR',
      colorClass: 'bg-[#28a745] text-white',
    },
  },
  {
    id: 'calendario-escolar',
    targetSection: 'calendario-escolar',
    label: 'Calendario Escolar',
    iconKey: 'calendario',
  },
];

export interface SectionMetadata {
  title: string;
  parentTitle?: string;
  subtitle: string;
  description: string;
}

export const SECTION_METADATA: Record<SectionId, SectionMetadata> = {
  inicio: {
    title: 'Inicio',
    subtitle: 'Plataforma institucional de gestión académica',
    description: 'Vista principal del Sistema de Información Académica Universitaria Platinum.',
  },
  'calificaciones-actuales': {
    title: 'Calificaciones actuales',
    parentTitle: 'Calificaciones',
    subtitle: 'Período Mayo - Agosto 2026',
    description: 'Consulta de calificaciones por unidad, recuperación y detalle de unidades académicas.',
  },
  'calificaciones-historial': {
    title: 'Hist de Calificaciones',
    parentTitle: 'Calificaciones',
    subtitle: 'Historial académico de calificaciones por período lectivo',
    description: 'Espacio reservado para consultar el histórico de calificaciones y boletas de cuatrimestres anteriores.',
  },
  'plan-estudios': {
    title: 'Plan de estudios',
    subtitle: 'Mapa curricular de Licenciatura en Ingeniería Petrolera',
    description: 'Vista temporal para consultar la retícula de asignaturas, seriación, horas semanales y créditos por cuatrimestre.',
  },
  horario: {
    title: 'Horario',
    subtitle: 'Carga académica asignada para el cuatrimestre vigente',
    description: 'Aquí se mostrará la distribución semanal de clases, aulas, laboratorios y docentes asignados.',
  },
  evaluaciones: {
    title: 'Evaluaciones',
    subtitle: 'Evaluación docente y encuestas institucionales',
    description: 'Módulo temporal para responder evaluaciones de desempeño docente y encuestas de seguimiento académico.',
  },
  'pagos-referenciados': {
    title: 'Pagos Referenciados',
    subtitle: 'Generación de fichas de pago bancario y referencias SPEI',
    description: 'En este apartado podrás generar tus líneas de captura para colegiaturas, reinscripciones, constancias y trámites escolares.',
  },
  recibos: {
    title: 'Recibos',
    subtitle: 'Comprobantes de pagos registrados en el SIAUP',
    description: 'Consulta aquí tus pagos validados y descarga los recibos institucionales correspondientes.',
  },
  formatos: {
    title: 'Formatos',
    subtitle: 'Descarga de solicitudes y formatos oficiales',
    description: 'Repositorio temporal de formatos institucionales requeridos para trámites administrativos y escolares.',
  },
  reglamentos: {
    title: 'Reglamentos',
    subtitle: 'Normatividad académica y disciplinaria vigente',
    description: 'Consulta los reglamentos de alumnos, laboratorios, titulación y lineamientos internos de la Universidad Politécnica de Chiapas.',
  },
  'tramites-linea': {
    title: 'Trámites en Línea',
    subtitle: 'Gestión digital de constancias, bajas y solicitudes escolares',
    description: 'Módulo temporal para iniciar y dar seguimiento a solicitudes administrativas ante Servicios Escolares.',
  },
  'foto-perfil': {
    title: 'Foto Perfil',
    subtitle: 'Actualización de fotografía oficial del estudiante',
    description: 'Espacio para cargar y validar tu fotografía institucional conforme a las especificaciones de credencialización.',
  },
  'mi-credencial': {
    title: 'Mi Credencial',
    subtitle: 'Identificación universitaria digital',
    description: 'Vista previa de tu credencial institucional como estudiante activo de la Universidad Politécnica de Chiapas.',
  },
  'libros-digitales': {
    title: 'Libros Digitales',
    subtitle: 'Acceso a biblioteca virtual y acervos electrónicos',
    description: 'Catálogo temporal de bases de datos científicas, bibliografía básica y recursos digitales universitarios.',
  },
  'preguntas-frecuentes': {
    title: 'Preguntas Frecuentes',
    subtitle: 'Guía rápida sobre el uso del SIAUP y trámites escolares',
    description: 'Respuestas a dudas comunes sobre pagos, reinscripciones, acceso al correo institucional y seguimiento escolar.',
  },
  'procedimientos-escolares': {
    title: 'Procedimientos de Servicios Escolares',
    subtitle: 'Guías oficiales de trámites y atención al estudiante',
    description: 'Documentos informativos emitidos por Servicios Escolares y la Dirección de Servicios Académicos.',
  },
  'atencion-integral': {
    title: 'Atención Integral',
    subtitle: 'Tutorías, orientación psicológica y acompañamiento estudiantil',
    description: 'Información sobre citas psicológicas, cambio de tutor académico y servicios de apoyo universitario.',
  },
  'codigo-qr': {
    title: 'Código QR',
    subtitle: 'Código de verificación rápida del alumno',
    description: 'Código QR institucional vinculado a tu matrícula para validación en accesos y trámites universitarios.',
  },
  'calendario-escolar': {
    title: 'Calendario Escolar',
    subtitle: 'Fechas oficiales del ciclo cuatrimestral',
    description: 'Consulta el calendario de inicio y fin de cuatrimestre, períodos de evaluación, días inhábiles y reinscripciones.',
  },
  'ver-perfil': {
    title: 'Ver Perfil',
    subtitle: 'Ficha informativa del alumno y credencial virtual',
    description: 'Consulta tus datos académicos, información personal y credencial digital universitaria.',
  },
  'cambio-contrasena': {
    title: 'Cambio de contraseña',
    subtitle: 'Actualización de contraseña de acceso al SIAUP',
    description: 'Modifica tu contraseña de acceso ingresando tu contraseña actual.',
  },
};

export const OFFICIAL_PROCEDURES = [
  {
    title: 'Solicitud de boleta de calificaciones',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_7_ae958df4.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Constancia de Estudios',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_9_9ee99427.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Kárdex Académico',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_12_c5822c8b.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Reposición de credencial',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_15_e56596ab.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Cambio de Carrera',
    area: 'Servicios Académicos',
    image: '/assets/aistudio/img_18_587fd41b.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Titulación Licenciatura',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_17_600c3bd5.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Titulación Posgrado',
    area: 'Servicios Escolares',
    image: '/assets/aistudio/img_16_b8b6b64e.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Correo electrónico institucional',
    area: 'Servicios Académicos',
    image: '/assets/aistudio/img_11_1836c2ff.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Manual de Inducción',
    area: 'Secretaría Académica',
    image: '/assets/aistudio/img_13_48ac7bab.png',
    category: 'procedimientos-escolares',
  },
  {
    title: 'Cambio tutor/a académico',
    area: 'Atención Integral (DAICU)',
    image: '/assets/aistudio/img_8_758d7f5e.png',
    category: 'atencion-integral',
  },
  {
    title: 'Consulta psicológica',
    area: 'Atención Psicológica',
    image: '/assets/aistudio/img_10_a4cebcd1.png',
    category: 'atencion-integral',
  },
  {
    title: 'Orientación psicológica',
    area: 'Psicología',
    image: '/assets/aistudio/img_14_36299e3b.png',
    category: 'atencion-integral',
  },
];
