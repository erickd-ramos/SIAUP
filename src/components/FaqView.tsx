import React, { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  renderAnswer: () => React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'c1',
    question: '¿Cuándo puedo perder la calidad de alumno y causar baja?',
    renderAnswer: () => (
      <ol className="list-[upper-roman] pl-5 space-y-2 text-[13.5px] text-[#212529]">
        <li>
          Por no reinscribirse durante tres cuatrimestres seguidos, sin que haya baja temporal autorizada por Servicios Escolares.
        </li>
        <li>Por vencimiento del plazo máximo para cursar el plan de estudios.</li>
        <li>
          Por resolución definitiva dictada por el órgano colegiado competente mediante la cual se imponga como sanción.
        </li>
        <li>Por reprobar una misma asignatura habiéndola cursado en dos oportunidades.</li>
      </ol>
    ),
  },
  {
    id: 'c2',
    question: '¿Cuándo se anulan y/o cancelan las inscripciones?',
    renderAnswer: () => (
      <ul className="list-disc pl-5 space-y-2 text-[13.5px] text-[#212529]">
        <li>Cuando se entregue documentación falsa.</li>
        <li>
          Cuando no se entregue la documentación original requerida en el proceso de inscripción en un plazo máximo de 180 días naturales a partir de su inscripción.
        </li>
      </ul>
    ),
  },
  {
    id: 'c3',
    question: 'Plazos para concluir los estudios',
    renderAnswer: () => (
      <div className="bg-[#fff3cd] border border-[#ffeeba] text-[#856404] rounded-[4px] px-4 py-3 text-[13.5px]">
        El alumno tiene como plazo para concluir en su totalidad su plan de estudios{' '}
        <strong className="font-bold">10 cuatrimestres</strong> y hasta{' '}
        <strong className="font-bold">15 cuatrimestres</strong> como máximo. De lo contrario, perderá la calidad de alumno y se le dará de baja académica automáticamente.
      </div>
    ),
  },
  {
    id: 'c4',
    question: '¿Qué es una revalidación de estudios?',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Es el procedimiento mediante el cual se otorga validez oficial a estudios realizados en instituciones que no forman parte del Sistema Educativo Nacional.
      </p>
    ),
  },
  {
    id: 'c5',
    question: '¿Qué es una equivalencia de estudios?',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Es el procedimiento mediante el cual se otorga validez oficial a estudios realizados en instituciones diferentes de la Universidad Politécnica, que forman parte del Sistema Educativo Nacional.
      </p>
    ),
  },
  {
    id: 'c6',
    question: '¿Qué es una acreditación?',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Es el reconocimiento, a través de los instrumentos de evaluación establecidos, de capacidades adquiridas respecto de una asignatura del plan de estudios. Para acreditar capacidades adquiridas correspondientes a una asignatura, el estudiante hará la solicitud ante la dirección del programa académico respectivo y se apegará al procedimiento emitido para el efecto.
      </p>
    ),
  },
  {
    id: 'c7',
    question: '¿Puedo realizar cambio de carrera?',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Sí, siempre y cuando el cupo de la carrera solicitada lo permita; sólo será por una ocasión. Para programas educativos de diferente División le serán reconocidas al alumno las asignaturas de columna vertebral y transversales similares entre ambos programas educativos, debiendo cursar las asignaturas específicas faltantes para el programa solicitado. El trámite se realiza en la Dirección de Servicios Académicos y la autorización queda sujeta al director de carrera.
      </p>
    ),
  },
  {
    id: 'c8',
    question: '¿Qué es una convalidación?',
    renderAnswer: () => (
      <div className="space-y-2 text-[13.5px] text-[#212529]">
        <p>
          Opción para que el estudiante curse una materia que fue reprobada de forma ordinaria. El director y tutor autorizan la materia a convalidar luego de determinar el procedimiento a seguir.
        </p>
        <p>
          El formato de examen de convalidación se encuentra en el sistema Platinum de cada alumno, en el módulo formatos. Una vez requisitado, firmado y sellado, y haber realizado el examen, se anexa la documentación y el pago correspondiente para entregarlo en original y copia a Servicios Escolares para realizar el trámite.
        </p>
      </div>
    ),
  },
  {
    id: 'c9',
    question: 'Baja de materia',
    renderAnswer: () => (
      <ol className="list-[upper-roman] pl-5 space-y-2 text-[13.5px] text-[#212529]">
        <li>Bajar el formato del Platinum.</li>
        <li>Llenar el formato.</li>
        <li>Validar y firmar la solicitud con tu docente y tutor.</li>
        <li>Entregar en Servicios Escolares para el trámite correspondiente.</li>
      </ol>
    ),
  },
  {
    id: 'c10',
    question: 'Baja temporal y/o definitiva',
    renderAnswer: () => (
      <ol className="list-[upper-roman] pl-5 space-y-2 text-[13.5px] text-[#212529]">
        <li>Bajar el formato del Platinum.</li>
        <li>Llenar el formato.</li>
        <li>Validar y firmar la solicitud con tu docente, tutor y director de carrera.</li>
        <li>Entregar en Servicios Escolares para el trámite correspondiente.</li>
      </ol>
    ),
  },
  {
    id: 'c11',
    question: '¿Dónde tramito mi alta o baja del Seguro Social?',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Solicitar información al correo:{' '}
        <a
          href="mailto:saluduniversitaria@upchiapas.edu.mx"
          className="text-[#007bff] hover:underline"
        >
          saluduniversitaria@upchiapas.edu.mx
        </a>
        .
        <br />
        Proporciona:{' '}
        <strong className="font-bold">
          nombre completo, matrícula, carrera y especificar el problema
        </strong>
        .
      </p>
    ),
  },
  {
    id: 'c12',
    question: 'Requisitos para realizar la Estadía',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">No tener adeudos de materias.</p>
    ),
  },
  {
    id: 'c13',
    question: 'Problemas con el correo institucional',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        El área de soporte atiende en:{' '}
        <a
          href="mailto:soporte@upchiapas.edu.mx"
          className="text-[#007bff] hover:underline"
        >
          soporte@upchiapas.edu.mx
        </a>
        .
        <br />
        Proporciona:{' '}
        <strong className="font-bold">
          nombre completo, matrícula, carrera y especificar el problema
        </strong>
        .
      </p>
    ),
  },
  {
    id: 'c14',
    question: 'Constancias de estudios, Kardex y boleta de calificaciones',
    renderAnswer: () => (
      <ol className="list-decimal pl-5 space-y-2 text-[13.5px] text-[#212529]">
        <li>Bajar el formato del sistema Platinum.</li>
        <li>Realizar el pago correspondiente.</li>
        <li>
          Mandar solicitud a:{' '}
          <a
            href="mailto:tramites@upchiapas.edu.mx"
            className="text-[#007bff] hover:underline"
          >
            tramites@upchiapas.edu.mx
          </a>
          , anexando:{' '}
          <strong className="font-bold">nombre completo, matrícula, carrera</strong>, formato de pago referenciado y comprobante de pago.
        </li>
      </ol>
    ),
  },
  {
    id: 'c15',
    question: 'Dudas sobre becas y actualización SUBES',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Servicios Escolares atiende en:{' '}
        <a
          href="mailto:becas@upchiapas.edu.mx"
          className="text-[#007bff] hover:underline"
        >
          becas@upchiapas.edu.mx
        </a>
        .
        <br />
        Proporciona:{' '}
        <strong className="font-bold">
          nombre completo, matrícula, carrera y especificar el problema
        </strong>
        .
      </p>
    ),
  },
  {
    id: 'c16',
    question: 'Problemas con cargas de materias, calificaciones y pagos no reflejados',
    renderAnswer: () => (
      <p className="text-[13.5px] text-[#212529]">
        Mandar correo a:{' '}
        <a
          href="mailto:escolares@upchiapas.edu.mx"
          className="text-[#007bff] hover:underline"
        >
          escolares@upchiapas.edu.mx
        </a>{' '}
        y/o{' '}
        <a
          href="mailto:serviciosacademicos@upchiapas.edu.mx"
          className="text-[#007bff] hover:underline"
        >
          serviciosacademicos@upchiapas.edu.mx
        </a>
        .
        <br />
        Proporciona:{' '}
        <strong className="font-bold">
          nombre completo, matrícula, carrera y especificar el problema
        </strong>
        .
      </p>
    ),
  },
];

export const FaqView: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('c1');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Top Info Callout */}
      <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] px-4 py-3.5 mb-4">
        <h1 className="flex items-center gap-1.5 text-[17.5px] font-bold text-[#212529]">
          <HelpCircle className="w-[18px] h-[18px] text-[#212529] shrink-0" />
          <span>Preguntas Frecuentes</span>
        </h1>
        <p className="text-[13px] text-[#6c757d] mt-0.5">
          Información general para trámites y situaciones comunes.
        </p>
      </div>

      {/* Main Accordion Card */}
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-1.5">
          <Info className="w-4 h-4 text-[#212529] shrink-0" />
          <h2 className="text-[15px] font-normal text-[#212529]">Guía rápida</h2>
        </div>

        <div className="p-4">
          <div className="border border-[#dee2e6] rounded-[4px] overflow-hidden divide-y divide-[#dee2e6]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="bg-white">
                  <div className="bg-[#f8f9fa]">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 text-left text-[14.5px] text-[#007bff] hover:underline cursor-pointer"
                    >
                      {item.question}
                    </button>
                  </div>
                  {isOpen && (
                    <div className="px-4 py-3.5 border-t border-[#dee2e6] bg-white">
                      {item.renderAnswer()}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
