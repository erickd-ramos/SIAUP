export interface StudyPlanSubject {
  name: string;
  clave: string;
  creditos: string;
  final: string;
  extra: string;
  estado: 'Pendiente' | 'Aprobada' | 'Reprobada';
}

export interface StudyPlanTerm {
  termNumber: number;
  label: string;
  approvedCount: number;
  failedCount: number;
  pendingCount: number;
  progressPercent: number;
  subjects: StudyPlanSubject[];
}

export const STUDY_PLAN_TERMS: StudyPlanTerm[] = [
  {
    termNumber: 1,
    label: 'Cuatrimestre 1',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'Comunicacion y Habilidades Digitales', clave: 'B-CHD-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Desarrollo Humano y Valores', clave: 'T-DH-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Fundamentos Matematicos', clave: 'B-FMA-1', creditos: '6.56', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Geologia de Exploracion', clave: 'E-GEX-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Ingles I', clave: 'B-ING1-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Introduccion a Ingenieria Petrolera', clave: 'E-IIP-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'Quimica Basica', clave: 'B-QBA-F', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 2,
    label: 'Cuatrimestre 2',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'CALCULO DIFERENCIAL', clave: 'B-CDI-1', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'FISICA', clave: 'B-FIS-1', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'GEOLOGIA DE EXPLOTACION', clave: 'E-GEX-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'HABILIDADES SOCIOEMOCIONALES Y MANEJO DE CONFLICTOS', clave: 'T-HSMC-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLES II', clave: 'B-ING2-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PROBABILIDAD Y ESTADISTICA', clave: 'B-PES-F', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'SEGURIDAD INDUSTRIAL Y MEDIO AMBIENTE', clave: 'E-SIM-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 3,
    label: 'Cuatrimestre 3',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'CÁLCULO INTEGRAL', clave: 'B-CIN-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'DESARROLLO DEL PENSAMIENTO Y TOMA DE DECISIONES', clave: 'T-DPTD-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS III', clave: 'B-ING3-1', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'MECÁNICA DE FLUIDOS', clave: 'E-MFL-1', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PROYECTO INTEGRADOR I', clave: 'E-PIN1-1', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'REGISTROS GEOFÍSICOS', clave: 'E-RGE-1', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'TERMODINÁMICA', clave: 'B-TER-F', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 4,
    label: 'Cuatrimestre 4',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'CÁLCULO DE VARIAS VARIABLES', clave: 'B-CVV-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'ÉTICA PROFESIONAL', clave: 'T-EPR-2', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'FLUIDOS DE PERFORACIÓN', clave: 'E-FPE-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGENIERÍA EN PERFORACIÓN DE POZOS', clave: 'E-IPP-2', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS IV', clave: 'B-ING4-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PRINCIPIOS DE YACIMIENTO Y PRODUCCIÓN', clave: 'E-PYP-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PROPIEDADES DE LOS FLUIDOS PETROLEROS', clave: 'E-PFP-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 5,
    label: 'Cuatrimestre 5',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'Caracterización Estática de Yacimiento', clave: 'E-CEY-2', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'CONTROL DE POZOS', clave: 'E-CPO-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'ECUACIONES DIFERENCIALES', clave: 'B-EDI-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS V', clave: 'B-ING5-2', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'LIDERAZGO DE EQUIPOS DE ALTO DESEMPEÑO', clave: 'T-LEAD-2', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PROYECTO INTEGRADOR II', clave: 'E-PIN2-2', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'TERMINACIÓN, REPARACIÓN Y ESTIMULACIÓN DE POZOS', clave: 'E-TREP-2', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 6,
    label: 'Cuatrimestre 6',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 1,
    progressPercent: 0,
    subjects: [
      { name: 'ESTADÍA', clave: 'EST-ES', creditos: '37.50', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 7,
    label: 'Cuatrimestre 7',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'CARACTERIZACIÓN DINÁMICA DE YACIMIENTOS', clave: 'E-CDY-3', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'GEOMECÁNICA', clave: 'E-GEO-3', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'HABILIDADES GERENCIALES', clave: 'T-HGE-3', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGENIERÍA DE PRODUCCIÓN', clave: 'E-IPR-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS VI', clave: 'B-ING6-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'SISTEMAS DE BOMBEO Y COMPRESIÓN', clave: 'E-SBC-3', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'YACIMIENTOS DE GAS Y CONDENSADO', clave: 'E-YGC-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 8,
    label: 'Cuatrimestre 8',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'AUTOMATIZACIÓN Y CONTROL', clave: 'E-ACO-3', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS VII', clave: 'B-ING7-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'NORMATIVIDAD DE LA INDUSTRIA PETROLERA', clave: 'E-NIP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'RECUPERACIÓN SECUNDARIA Y MEJORADA', clave: 'E-RSM-3', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'SISTEMAS ARTIFICIALES DE PRODUCCIÓN', clave: 'E-SAP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'SOFTWARE DE INGENIERÍA PETROLERA', clave: 'E-SIP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'TRANSPORTE Y MANEJO DE LA PRODUCCIÓN', clave: 'E-TMP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 9,
    label: 'Cuatrimestre 9',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 7,
    progressPercent: 0,
    subjects: [
      { name: 'ADMINISTRACIÓN INTEGRAL DE UN YACIMIENTO', clave: 'E-AIY-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'ARQUITECTURA SUBMARINA EN AGUAS PROFUNDAS', clave: 'E-ASAP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'ECONOMÍA ENERGÉTICA', clave: 'E-ENE-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'INGLÉS VIII', clave: 'B-ING8-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PERFORACIÓN Y TERMINACIÓN EN AGUAS PROFUNDAS', clave: 'E-PTAP-3', creditos: '4.68', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'PROYECTO INTEGRADOR III', clave: 'E-PIN3-3', creditos: '3.75', final: '—', extra: '—', estado: 'Pendiente' },
      { name: 'SIMULACIÓN NUMÉRICA DE YACIMIENTOS', clave: 'E-SYA-3', creditos: '5.62', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
  {
    termNumber: 10,
    label: 'Cuatrimestre 10',
    approvedCount: 0,
    failedCount: 0,
    pendingCount: 1,
    progressPercent: 0,
    subjects: [
      { name: 'ESTADÍA', clave: 'EST-ES', creditos: '37.50', final: '—', extra: '—', estado: 'Pendiente' },
    ],
  },
];
