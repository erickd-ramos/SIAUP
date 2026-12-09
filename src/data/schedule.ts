export interface ScheduleSlotEntry {
  subject: string;
  room: string;
  teacher: string;
}

export type DayKey = 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'sabado';

export interface ScheduleRow {
  hour: string;
  slots: Record<DayKey, ScheduleSlotEntry | null>;
}

export interface EnrolledSubjectRow {
  grupo: number;
  clave: string;
  materia: string;
  creditos: string;
  docente: string;
}

export const SCHEDULE_TERM_LABEL = 'SEPTIEMBRE-DICIEMBRE 2026';
export const SCHEDULE_GROUP_LABEL = 'Grupo 1';
export const SCHEDULE_TOTAL_CREDITS = '32.78 créditos';

const ROOM = 'A3 UD3';

export const WEEKLY_SCHEDULE_ROWS: ScheduleRow[] = [
  {
    hour: '07:00 - 08:00',
    slots: { lunes: null, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null },
  },
  {
    hour: '08:00 - 09:00',
    slots: {
      lunes: null,
      martes: { subject: 'Geologia de Exploracion', room: ROOM, teacher: 'MIRANDA COSS MA DE LOURDES' },
      miercoles: { subject: 'Geologia de Exploracion', room: ROOM, teacher: 'MIRANDA COSS MA DE LOURDES' },
      jueves: { subject: 'Ingles I', room: ROOM, teacher: 'RAMOS ESPINOSA JOSE GUSTAVO' },
      viernes: { subject: 'Geologia de Exploracion', room: ROOM, teacher: 'MIRANDA COSS MA DE LOURDES' },
      sabado: null,
    },
  },
  {
    hour: '09:00 - 10:00',
    slots: {
      lunes: { subject: 'Ingles I', room: ROOM, teacher: 'RAMOS ESPINOSA JOSE GUSTAVO' },
      martes: { subject: 'Geologia de Exploracion', room: ROOM, teacher: 'MIRANDA COSS MA DE LOURDES' },
      miercoles: { subject: 'Geologia de Exploracion', room: ROOM, teacher: 'MIRANDA COSS MA DE LOURDES' },
      jueves: { subject: 'Ingles I', room: ROOM, teacher: 'RAMOS ESPINOSA JOSE GUSTAVO' },
      viernes: null,
      sabado: null,
    },
  },
  {
    hour: '10:00 - 11:00',
    slots: {
      lunes: { subject: 'Ingles I', room: ROOM, teacher: 'RAMOS ESPINOSA JOSE GUSTAVO' },
      martes: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      miercoles: { subject: 'Introduccion a Ingenieria Petrolera', room: ROOM, teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
      jueves: null,
      viernes: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      sabado: null,
    },
  },
  {
    hour: '11:00 - 12:00',
    slots: {
      lunes: { subject: 'Introduccion a Ingenieria Petrolera', room: ROOM, teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
      martes: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      miercoles: { subject: 'Introduccion a Ingenieria Petrolera', room: ROOM, teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
      jueves: null,
      viernes: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      sabado: null,
    },
  },
  {
    hour: '12:00 - 13:00',
    slots: {
      lunes: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      martes: { subject: 'Quimica Basica', room: ROOM, teacher: 'BLANCO GONZALEZ CRISTINA' },
      miercoles: { subject: 'Comunicacion y Habilidades Digitales', room: ROOM, teacher: 'ORANTES FLORES HARVEY DE JESUS' },
      jueves: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      viernes: { subject: 'Comunicacion y Habilidades Digitales', room: ROOM, teacher: 'ORANTES FLORES HARVEY DE JESUS' },
      sabado: null,
    },
  },
  {
    hour: '13:00 - 14:00',
    slots: {
      lunes: { subject: 'Desarrollo Humano y Valores', room: ROOM, teacher: 'LOPEZ GALVEZ JAQUELINE' },
      martes: { subject: 'Quimica Basica', room: ROOM, teacher: 'BLANCO GONZALEZ CRISTINA' },
      miercoles: { subject: 'Desarrollo Humano y Valores', room: ROOM, teacher: 'LOPEZ GALVEZ JAQUELINE' },
      jueves: { subject: 'Fundamentos Matematicos', room: ROOM, teacher: 'MENDEZ MORENO JERONIMO' },
      viernes: { subject: 'Comunicacion y Habilidades Digitales', room: ROOM, teacher: 'ORANTES FLORES HARVEY DE JESUS' },
      sabado: null,
    },
  },
  {
    hour: '14:00 - 15:00',
    slots: {
      lunes: { subject: 'Desarrollo Humano y Valores', room: ROOM, teacher: 'LOPEZ GALVEZ JAQUELINE' },
      martes: { subject: 'Introduccion a Ingenieria Petrolera', room: ROOM, teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
      miercoles: { subject: 'Desarrollo Humano y Valores', room: ROOM, teacher: 'LOPEZ GALVEZ JAQUELINE' },
      jueves: { subject: 'Comunicacion y Habilidades Digitales', room: ROOM, teacher: 'ORANTES FLORES HARVEY DE JESUS' },
      viernes: { subject: 'Quimica Basica', room: ROOM, teacher: 'BLANCO GONZALEZ CRISTINA' },
      sabado: null,
    },
  },
  {
    hour: '15:00 - 16:00',
    slots: {
      lunes: null,
      martes: { subject: 'Introduccion a Ingenieria Petrolera', room: ROOM, teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
      miercoles: { subject: 'Ingles I', room: ROOM, teacher: 'RAMOS ESPINOSA JOSE GUSTAVO' },
      jueves: { subject: 'Comunicacion y Habilidades Digitales', room: ROOM, teacher: 'ORANTES FLORES HARVEY DE JESUS' },
      viernes: { subject: 'Quimica Basica', room: ROOM, teacher: 'BLANCO GONZALEZ CRISTINA' },
      sabado: null,
    },
  },
  {
    hour: '16:00 - 17:00',
    slots: { lunes: null, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null },
  },
  {
    hour: '17:00 - 18:00',
    slots: { lunes: null, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null },
  },
  {
    hour: '18:00 - 19:00',
    slots: { lunes: null, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null },
  },
  {
    hour: '19:00 - 20:00',
    slots: { lunes: null, martes: null, miercoles: null, jueves: null, viernes: null, sabado: null },
  },
];

export const ENROLLED_SUBJECTS: EnrolledSubjectRow[] = [
  { grupo: 1, clave: 'B-ING1-1', materia: 'Ingles I', creditos: '4.68', docente: 'RAMOS ESPINOSA JOSE GUSTAVO' },
  { grupo: 1, clave: 'T-DH-1', materia: 'Desarrollo Humano y Valores', creditos: '3.75', docente: 'LOPEZ GALVEZ JAQUELINE' },
  { grupo: 1, clave: 'B-FMA-1', materia: 'Fundamentos Matematicos', creditos: '6.56', docente: 'MENDEZ MORENO JERONIMO' },
  { grupo: 1, clave: 'B-QBA-F', materia: 'Quimica Basica', creditos: '4.68', docente: 'BLANCO GONZALEZ CRISTINA' },
  { grupo: 1, clave: 'E-GEX-1', materia: 'Geologia de Exploracion', creditos: '4.68', docente: 'MIRANDA COSS MA DE LOURDES' },
  { grupo: 1, clave: 'E-IIP-1', materia: 'Introduccion a Ingenieria Petrolera', creditos: '3.75', docente: 'PENAGOS MACÍAS CINTHYA MONSERRAT' },
  { grupo: 1, clave: 'B-CHD-1', materia: 'Comunicacion y Habilidades Digitales', creditos: '4.68', docente: 'ORANTES FLORES HARVEY DE JESUS' },
];
