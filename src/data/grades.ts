export interface SubjectUnitDetail {
  code: string;
  title: string;
  percentage: string;
  activitiesCount: string;
}

export interface SubjectGradeRecord {
  id: string;
  name: string;
  clave: string;
  creditos: string;
  docente: string;
  unidadesCount: number;
  grupo: number;
  nivel: number;
  estatus: 'Ordinario';
  /** Passing grades (>= 70) for U1..UN, 0 for remaining unused U slots up to U6 */
  unitsU: [number, number, number, number, number, number];
  /** Recovery grades RU1..RU6 (0 when passed in ordinary) */
  unitsRU: [number, number, number, number, number, number];
  finalGrade: number;
  extraGrade: number;
  unitTopics: SubjectUnitDetail[];
}

export const CURRENT_TERM_LABEL = 'Mayo - Agosto 2026';
export const HISTORY_TERM_LABEL = 'Cuatrimestre: SEP-DIC 2026';

/** Order matching the summary table in the SIAUP screenshot */
export const CURRENT_GRADES_TABLE: SubjectGradeRecord[] = [
  {
    id: 'chd',
    name: 'Comunicacion y Habilidades Digitales',
    clave: 'B-CHD-1',
    creditos: '4.68',
    docente: 'ORANTES FLORES HARVEY DE JESUS',
    unidadesCount: 4,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [84, 88, 79, 85, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 84,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Fundamentos de la Información', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Comunicación efectiva', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Herramientas digitales de comunicación', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u4', title: 'Ética y responsabilidad digital', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'dhv',
    name: 'Desarrollo Humano y Valores',
    clave: 'T-DH-1',
    creditos: '3.75',
    docente: 'LOPEZ GALVEZ JAQUELINE',
    unidadesCount: 3,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [86, 80, 89, 0, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 85,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Desarrollo Humano', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Axiología', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Derechos Humanos', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'fma',
    name: 'Fundamentos Matematicos',
    clave: 'B-FMA-1',
    creditos: '6.56',
    docente: 'MENDEZ MORENO JERONIMO',
    unidadesCount: 4,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [78, 84, 81, 87, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 83,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Álgebra', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Ecuaciones e inecuaciones', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Solución de ecuaciones con matrices', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u4', title: 'Trigonometría y geometría analítica', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'gex',
    name: 'Geologia de Exploracion',
    clave: 'E-GEX-1',
    creditos: '4.68',
    docente: 'MIRANDA COSS MA DE LOURDES',
    unidadesCount: 3,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [82, 88, 79, 0, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 83,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Conceptos Básicos de Geología', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Propiedades de las Rocas', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Geocronología', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'ing1',
    name: 'Ingles I',
    clave: 'B-ING1-1',
    creditos: '4.68',
    docente: 'RAMOS ESPINOSA JOSE GUSTAVO',
    unidadesCount: 2,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [85, 90, 0, 0, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 88,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Presentación', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Actividades', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'iip',
    name: 'Introduccion a Ingenieria Petrolera',
    clave: 'E-IIP-1',
    creditos: '3.75',
    docente: 'PENAGOS MACÍAS CINTHYA MONSERRAT',
    unidadesCount: 3,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [81, 87, 84, 0, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 84,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Exploración', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Explotación', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Producción y Refinación', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
  {
    id: 'qba',
    name: 'Quimica Basica',
    clave: 'B-QBA-F',
    creditos: '4.68',
    docente: 'BLANCO GONZALEZ CRISTINA',
    unidadesCount: 3,
    grupo: 1,
    nivel: 1,
    estatus: 'Ordinario',
    unitsU: [78, 83, 80, 0, 0, 0],
    unitsRU: [0, 0, 0, 0, 0, 0],
    finalGrade: 80,
    extraGrade: 0,
    unitTopics: [
      { code: 'u1', title: 'Principios básicos de Química', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u2', title: 'Nomenclatura de compuestos químicos y estequiometría', percentage: '100%', activitiesCount: '3 act.' },
      { code: 'u3', title: 'Soluciones y cinética química', percentage: '100%', activitiesCount: '3 act.' },
    ],
  },
];

/** Order of detailed subject cards below the summary table matching the screenshots */
export const SUBJECT_CARDS_ORDER: string[] = [
  'ing1',
  'dhv',
  'fma',
  'qba',
  'gex',
  'iip',
  'chd',
];
