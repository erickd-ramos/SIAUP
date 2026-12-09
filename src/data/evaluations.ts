export interface EvalQuestionSection {
  id: string;
  title: string;
  questions: string[];
}

export const TEACHER_EVAL_OPTIONS = [
  'Siempre',
  'La mayoría de las veces',
  'A veces',
  'Rara vez',
  'Nunca',
] as const;

export const TEACHER_EVAL_SECTIONS: EvalQuestionSection[] = [
  {
    id: 'ensenanza',
    title: 'Proceso de enseñanza-aprendizaje',
    questions: [
      'A inicio del curso, el profesor habla sobre la aplicación de la asignatura en la carrera, explica el contenido, presenta los temas futuros y retroalimenta',
      '¿El profesor explica el contenido de la materia de forma clara y fácil de entender?',
      '¿El profesor utiliza recursos (videos, presentaciones, plataformas digitales, entre otros) y estrategias que facilitan el aprendizaje?',
      '¿El profesor fomenta la colaboración y el trabajo en equipo entre los estudiantes durante las actividades y proyectos en clase?',
      '¿El profesor evalúa de manera objetiva los conocimientos en exámenes, trabajos y actividades, con base en las políticas de la clase?',
      '¿El profesor brinda retroalimentación clara y útil después de las evaluaciones, prácticas o actividades en clase?',
      '¿El profesor está disponible para brindar asesoría cuando los estudiantes lo requieren?',
    ],
  },
  {
    id: 'asistencia',
    title: 'Asistencia y puntualidad',
    questions: [
      '¿El profesor asiste a clase e inicia la sesión a la hora acordada?',
      '¿El profesor falta a clases sin previo aviso y/o justificación?',
      '¿Consideras que el profesor procura cumplir con el tiempo de su clase?',
    ],
  },
  {
    id: 'dominio',
    title: 'Dominio de la asignatura',
    questions: [
      '¿El profesor utiliza ejemplos prácticos y casos reales para ilustrar y aplicar los conocimientos en situaciones concretas?',
      '¿El profesor demuestra dominio del tema?',
      '¿Consideras que el profesor está actualizado en el campo de estudio, y los incorpora en su enseñanza?',
      '¿El profesor muestra habilidades prácticas y destrezas técnicas durante las clases o en actividades teórico-prácticas relacionadas con la materia?',
    ],
  },
  {
    id: 'politicas',
    title: 'Cumplimiento de políticas',
    questions: [
      '¿El profesor comunica y explica claramente las políticas y normas de clase al inicio del curso?',
      '¿El profesor cumple con las políticas establecidas en el curso?',
      '¿El profesor muestra disposición para adaptar o ajustar las políticas de clase cuando surgen situaciones excepcionales?',
    ],
  },
  {
    id: 'ambiente',
    title: 'Ambiente de trabajo',
    questions: [
      '¿El profesor crea un ambiente de trabajo en el que prevalece la comprensión, diálogo y respeto?',
      '¿El profesor mantiene una conducta ética durante la clase y en su relación con los estudiantes?',
      '¿El profesor maneja los conflictos o desacuerdos en el aula de manera justa y constructiva?',
    ],
  },
];

export const TEACHER_ASPECTS_CHECKBOXES: string[] = [
  'Incluir ejemplos prácticos o casos reales que conecten la teoría con la práctica.',
  'Utilizar recursos didácticos variados para atender distintos estilos de aprendizaje.',
  'Brindar retroalimentación oportuna y útil en actividades y evaluaciones.',
  'Iniciar y concluir las clases puntualmente para optimizar el tiempo de aprendizaje.',
  'Mantenerse actualizado en el área académica y compartir avances relevantes con el grupo.',
  'Comunicar desde el inicio los criterios de evaluación y aplicarlos de manera uniforme.',
  'Promover un ambiente de respeto, confianza y participación en el aula.',
  'Motivar a los estudiantes reconociendo sus logros y avances.',
  'Integrar estrategias de evaluación formativa para monitorear continuamente el aprendizaje.',
  'Planificar actividades que desarrollen pensamiento crítico, análisis y resolución de problemas.',
];

export const SELF_EVAL_OPTIONS = [
  'Muy bien',
  'Bien',
  'Aceptable',
  'Mal',
  'Pesimo',
] as const;

export const SELF_EVAL_QUESTIONS: string[] = [
  'Asistí puntualmente a mis sesiones y reposiciones de clase',
  'Cumplí con todas las actividades planeadas para esta asignatura',
  'Mi comportamiento en esta asignatura fue ético y respetuoso hacia el docente y mis compañeros',
  'Colaboré en formar un ambiente de trabajo que facilitara mi aprendizaje y el de mis compañeros',
  'En general, estoy satisfecho con mi esfuerzo y dedicación en esta asignatura',
];

export const SERVICES_EVAL_OPTIONS = [
  'Muy Bien',
  'Bien',
  'Aceptable',
  'Mal',
  'Pesimo',
] as const;

export const SERVICES_EVAL_SECTIONS: EvalQuestionSection[] = [
  {
    id: 'culturales',
    title: 'Actividades Culturales',
    questions: [
      'Las opciones que me ofrece la Universidad en cuanto a talleres artísticos son:',
      'El desempeño del profesor asignado al taller artístico es:',
      'El horario asignado a la actividad artística que practico me parece:',
    ],
  },
  {
    id: 'medico',
    title: 'Servicio Médico',
    questions: [
      'La atención que recibo en el servicio médico la califico como:',
      'El horario de atención del consultorio lo califico como:',
      'La limpieza e higiene del servicio médico me parece:',
      'Cuando voy a consulta médica el material de curación o medicamentos que se me proporciona son:',
      'El tiempo que espero para recibir atención médica es:',
      'La oportunidad con que recibo la información sobre el trámite de inscripción al IMSS:',
    ],
  },
  {
    id: 'deportes',
    title: 'Deportes',
    questions: [
      'En general, el desempeño de los entrenadores deportivos me parece:',
      'Las instalaciones deportivas en donde se ofrecen las actividades me parecen:',
      'El material deportivo con que cuenta el departamento de deportes lo califico como:',
    ],
  },
  {
    id: 'tutorias',
    title: 'Tutorías',
    questions: [
      '¿Cómo considera la cordialidad y capacidad del tutor para lograr crear un clima de confianza para que usted pueda exponer su problemática?',
      '¿Como considera la capacidad que tiene el tutor para orientarlo en metodología y técnicas de estudio, la considera?',
      '¿La capacidad del tutor para diagnosticar las dificultades y realizar las acciones pertinentes para',
      'El dominio que tiene el tutor de métodos pedagógicos para la atención individualizada o grupal, lo considera que está',
      'He sido atendido de manera ética y respetuosa:',
    ],
  },
  {
    id: 'asesoria',
    title: 'Asesoría Académica',
    questions: [
      '¿La capacidad que tiene el asesor para resolver dudas académicas, la considera?',
      'Cuando requiero una asesoría académica, la disposición de parte del profesor es:',
      'El tiempo que me asignan para la asesoría académica es:',
      'La asesoría académica aclara mis dudas:',
    ],
  },
  {
    id: 'cafeteria',
    title: 'Cafetería',
    questions: [
      'La atención que recibo en la cafetería, es:',
      'El tiempo que espero para recibir el servicio es:',
      'Los precios que se manejan en la cafetería son accesibles para mí:',
      'Las instalaciones estan limpias y en buen estado:',
      'El horario de atención es adecuado a mi horario de clases:',
    ],
  },
  {
    id: 'extraclase',
    title: 'Actividades Extraclase para el Desarrollo Humano',
    questions: [
      'Los temas que se manejan en estas actividades, me parecen:',
      'Las experiencias obtenidas en estas actividades las he aplicado en mi vida cotidiana:',
    ],
  },
  {
    id: 'biblioteca',
    title: 'Biblioteca',
    questions: [
      'El servicio y la actitud del personal que me atiende es:',
      'El número de títulos de libros y ejemplares disponibles en la biblioteca, satisface las necesidades de mi carrera:',
      'La distribución, ordenamiento y clasificación de los títulos de libros ejemplares de la biblioteca los califico como:',
      'El material de consulta (periódicos, revistas, enciclopedias, manuales, etc.) disponible responde a las necesidades de mi carrera:',
      'El material electromagnético (CD-R, Videos, DVD´s, etc.) responde a mis necesidades:',
      'El horario de atención de la biblioteca responde a mis necesidades de consulta:',
      'Los servicios tales como: préstamos de libros, fotocopiado y otros que ofrece la biblioteca satisfacen mis necesidades:',
      'El número de computadoras conectadas a Internet, disponibles en la biblioteca, es suficiente para satisfacer mis necesidades:',
    ],
  },
  {
    id: 'infraestructura',
    title: 'Infraestructura',
    questions: [
      'El número de computadoras disponibles en la UT satisface la demanda de los estudiantes:',
      'El software instalado en los laboratorios satisface mis necesidades:',
      'El servicio de impresión para los alumnos es:',
      'El servicio de escáner para los alumnos es:',
      'El horario del los laboratorios responde a mis necesidades:',
      'El número de aulas y laboratorios existentes en la universidad lo considero:',
      'Considero el equipo y mobiliario de las aulas y laboratorios como:',
      'Los cubículos destinados a los profesores, para recibir la tutoría o la asesoría académica los considero:',
      '¿La conectividad es suficiente y satisface tus necesidades?',
    ],
  },
  {
    id: 'transporte',
    title: 'Transporte',
    questions: [
      'Las rutas actuales son suficientes para trasladarme a la institución:',
      'El transporte público cuenta con rutas accesibles a las zonas donde los estudiantes lo necesitamos:',
      'Los conductores de transporte público respetan las tarifas de descuento para estudiantes:',
      'El desempeño en general de los conductores es:',
    ],
  },
  {
    id: 'becas',
    title: 'Becas',
    questions: [
      'Las convocatorias para becas se publican en tiempo y forma:',
      'La difusión en cuanto al tipo de beca es:',
      'La orientación que me han dado respecto al tipo de beca que más me conviene es:',
      'Las solicitudes son fáciles de llenar:',
      'El horario de atención es:',
      'El trato que he recibido en los trámites de beca es :',
    ],
  },
  {
    id: 'bolsa',
    title: 'Bolsa de Trabajo',
    questions: [
      'Los puestos que se ofrecen en la bolsa de trabajo son acordes a la formación académica:',
      'El desempeño del personal de la bolsa de trabajo lo considera:',
      'El servicio de la bolsa de trabajo de la universidad es:',
    ],
  },
  {
    id: 'director',
    title: 'Director de Carrera',
    questions: [
      'Es accesible de acuerdo a su horario publicado:',
      'He sido atendido de manera ética y respetuosa:',
      'En general tu director de programa académico es:',
    ],
  },
  {
    id: 'escolares',
    title: 'Servicios Escolares',
    questions: ['He sido atendido de manera ética y respetuosa:'],
  },
  {
    id: 'vinculacion',
    title: 'Vinculación',
    questions: [
      'Recibo información oportuna por parte de esta área sobre las fechas y tramites para la realización de Estancias y Estadías:',
      'He recibido información por parte de esta área, sobre las actividades de incubación de empresas y como incorporarme al proceso:',
      'He sido atendido de manera ética y respetuosa:',
      'Estoy satisfecho con el Directorio de Empresas que mantiene esta área:',
    ],
  },
  {
    id: 'laboratorios',
    title: 'Laboratorios y Talleres',
    questions: [
      'El espacio y la condición de laboratorio y talleres son:',
      'El equipamiento de laboratorios y/o talleres es suficiente es adecuado:',
      'La atención que me prestó el encargado de laboratorios y/o talleres fue adecuada:',
    ],
  },
  {
    id: 'computo',
    title: 'Centros de Computo',
    questions: [
      'El espacio y la condición de centros de computo son:',
      'El equipamiento de centros de computo es suficiente y adecuado:',
      'La atención que me prestó el encargado de centros de computo fue adecuada:',
    ],
  },
  {
    id: 'cti',
    title: 'Coordinación de Tecnologías de la Información',
    questions: [
      '¿Cómo consideras que es la conectividad del Internet en las instalaciones de la universidad en relación a las necesidades de investigación y tareas que tu carrera demanda?',
      '¿Cómo calificarías la atención y el servicio de soporte que se da a tu cuenta de Platinum Alumnos a través del correo soporte@upchiapas.edu.mx?',
    ],
  },
];

export function getTeacherInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
  }
  return fullName.slice(0, 2).toUpperCase();
}
