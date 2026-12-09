import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FilePenLine,
  FileText,
  GraduationCap,
  Info,
  Lock,
  Printer,
  UserCheck,
  X,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

type RegulationId = 'academico' | 'estudios' | 'biblioteca';

interface RegulationDetail {
  id: RegulationId;
  title: string;
  requiresAcceptance: boolean;
  sections: { heading: string; text: string }[];
}

const REGULATIONS_CONTENT: Record<RegulationId, RegulationDetail> = {
  academico: {
    id: 'academico',
    title: 'Reglamento Académico para Alumnos',
    requiresAcceptance: true,
    sections: [
      {
        heading: 'Capítulo I · Disposiciones Generales',
        text: 'El presente reglamento establece las normas académicas, derechos, obligaciones y lineamientos de permanencia aplicables a todos los estudiantes inscritos en la Universidad Politécnica de Chiapas.',
      },
      {
        heading: 'Capítulo II · Inscripción, Reinscripción y Asistencia',
        text: 'El estudiante deberá cubrir oportunamente los requisitos administrativos de reinscripción, mantener un mínimo del 80% de asistencia en cada asignatura y respetar los calendarios oficiales establecidos por la Secretaría Académica.',
      },
      {
        heading: 'Capítulo III · Evaluación y Recuperación',
        text: 'La evaluación del aprendizaje es continua y basada en competencias. La calificación mínima aprobatoria por unidad y asignatura es de 70 (setenta) puntos en escala de 0 a 100, con derecho a evaluación de recuperación conforme a las políticas de cada curso.',
      },
      {
        heading: 'Capítulo IV · Disciplina e Integridad Académica',
        text: 'Los alumnos deberán conducirse con respeto hacia la comunidad universitaria, hacer uso responsable de laboratorios, instalaciones y sistemas institucionales, y abstenerse de cualquier práctica de plagio o deshonestidad académica.',
      },
    ],
  },
  estudios: {
    id: 'estudios',
    title: 'Reglamento de Estudios de Técnico Superior Universitario y Licenciatura',
    requiresAcceptance: true,
    sections: [
      {
        heading: 'Título I · Planes y Programas de Estudio',
        text: 'Regula la estructura cuatrimestral por competencias de los programas educativos de Técnico Superior Universitario y Licenciatura impartidos por la Universidad Politécnica de Chiapas.',
      },
      {
        heading: 'Título II · Trayectoria Escolar y Seriación',
        text: 'La carga académica ordinaria se cursará respetando la seriación de asignaturas y el límite máximo de créditos permitidos por cuatrimestre, así como los periodos máximos de permanencia previstos en el modelo educativo.',
      },
      {
        heading: 'Título III · Estancias, Estadías y Titulación',
        text: 'El alumno deberá acreditar las Estancias I y II, así como la Estadía profesional en el sector productivo o social, cumpliendo los requisitos documentales y de dominio de idioma para acceder a la obtención del título profesional.',
      },
    ],
  },
  biblioteca: {
    id: 'biblioteca',
    title: 'Reglamento de la Biblioteca',
    requiresAcceptance: false,
    sections: [
      {
        heading: 'Acceso y Servicios',
        text: 'La biblioteca brinda servicio de consulta en sala, préstamo a domicilio y acceso a recursos digitales a estudiantes vigentes mediante la presentación de su credencial universitaria o código QR institucional.',
      },
      {
        heading: 'Préstamo de Acervo Bibliográfico',
        text: 'El préstamo externo tiene una vigencia estándar de 3 días hábiles renovables siempre que no existan solicitudes pendientes sobre el mismo ejemplar. La devolución extemporánea o daño al material genera las sanciones establecidas en el reglamento.',
      },
      {
        heading: 'Comportamiento en Sala',
        text: 'Se requiere guardar silencio en las áreas de estudio, cuidar el mobiliario y equipos de cómputo, y abstenerse de ingresar alimentos o bebidas.',
      },
    ],
  },
};

export const RegulationsView: React.FC = () => {
  const [acceptedMap, setAcceptedMap] = useState<{ academico: boolean; estudios: boolean }>({
    academico: false,
    estudios: false,
  });
  const [activeModal, setActiveModal] = useState<RegulationId | null>(null);
  const [checkedInModal, setCheckedInModal] = useState(false);
  const [showCartaModal, setShowCartaModal] = useState(false);

  const bothAccepted = acceptedMap.academico && acceptedMap.estudios;

  const openRegulationModal = (id: RegulationId) => {
    setActiveModal(id);
    if (id === 'academico') {
      setCheckedInModal(acceptedMap.academico);
    } else if (id === 'estudios') {
      setCheckedInModal(acceptedMap.estudios);
    } else {
      setCheckedInModal(true);
    }
  };

  const handleConfirmRegulation = () => {
    if (activeModal === 'academico') {
      setAcceptedMap((prev) => ({ ...prev, academico: true }));
    } else if (activeModal === 'estudios') {
      setAcceptedMap((prev) => ({ ...prev, estudios: true }));
    }
    setActiveModal(null);
  };

  const currentReg = activeModal ? REGULATIONS_CONTENT[activeModal] : null;

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Page Title */}
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-[21px] h-[21px] text-[#212529] shrink-0" />
        <h1 className="text-[22px] font-normal text-[#212529] leading-tight">
          Reglamentos
        </h1>
      </div>

      {/* Top Info Banner */}
      <div className="bg-[#17a2b8] text-white rounded-[4px] px-4 py-3 flex items-center gap-2 text-[12.5px] mb-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <Info className="w-4 h-4 text-white shrink-0" />
        <span>
          Para descargar la carta compromiso deberás leer y aceptar los dos reglamentos académicos. Posteriormente deberás imprimir, firmar y entregar la carta.
        </span>
      </div>

      {/* 3 Regulation Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Card 1: Reglamento Académico para Alumnos */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-6 flex flex-col items-center text-center">
          <UserCheck className="w-[26px] h-[26px] text-[#007bff] shrink-0" />
          <h2 className="text-[15px] font-bold text-[#212529] mt-2 leading-snug">
            Reglamento Académico para Alumnos
          </h2>

          <div className="mt-3">
            {acceptedMap.academico ? (
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[10.5px] font-bold px-2 py-[2px]">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Leído y aceptado</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#ffc107] text-[#212529] text-[10.5px] font-bold px-2 py-[2px]">
                <Clock className="w-3 h-3 shrink-0" />
                <span>Pendiente de lectura</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => openRegulationModal('academico')}
            className="mt-3 inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[13.5px] font-normal px-4 py-2 rounded-[4px] cursor-pointer transition-colors"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Leer reglamento</span>
          </button>

          <p className="mt-2.5 text-[11px] text-[#6c757d]">
            Consulta la normativa académica para alumnos.
          </p>
        </article>

        {/* Card 2: Reglamento de Estudios de TSU y Licenciatura */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-6 flex flex-col items-center text-center">
          <GraduationCap className="w-[28px] h-[28px] text-[#17a2b8] shrink-0" />
          <h2 className="text-[15px] font-bold text-[#212529] mt-2 leading-snug">
            Reglamento de Estudios de Técnico Superior Universitario y Licenciatura
          </h2>

          <div className="mt-3">
            {acceptedMap.estudios ? (
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[10.5px] font-bold px-2 py-[2px]">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Leído y aceptado</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#ffc107] text-[#212529] text-[10.5px] font-bold px-2 py-[2px]">
                <Clock className="w-3 h-3 shrink-0" />
                <span>Pendiente de lectura</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => openRegulationModal('estudios')}
            className="mt-3 inline-flex items-center gap-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white text-[13.5px] font-normal px-4 py-2 rounded-[4px] cursor-pointer transition-colors"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Leer reglamento</span>
          </button>

          <p className="mt-2.5 text-[11px] text-[#6c757d]">
            Normativa aplicable a estudios de TSU y Licenciatura.
          </p>
        </article>

        {/* Card 3: Reglamento de la Biblioteca */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#20c997] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-6 flex flex-col items-center text-center">
          <BookOpen className="w-[26px] h-[26px] text-[#20c997] shrink-0" />
          <h2 className="text-[15px] font-bold text-[#212529] mt-2 leading-snug">
            Reglamento de la Biblioteca
          </h2>

          <button
            type="button"
            onClick={() => openRegulationModal('biblioteca')}
            className="mt-5 inline-flex items-center gap-1.5 bg-[#20c997] hover:bg-[#1aa179] text-white text-[13.5px] font-normal px-4 py-2 rounded-[4px] cursor-pointer transition-colors"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Ver reglamento</span>
          </button>

          <p className="mt-2.5 text-[11px] text-[#6c757d]">
            Normas de préstamo y uso de biblioteca.
          </p>
        </article>
      </div>

      {/* Bottom Full-Width Card: Carta compromiso de reglamentos */}
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#28a745] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-6 flex flex-col items-center text-center">
        <FilePenLine className="w-[32px] h-[32px] text-[#28a745] shrink-0" />
        <h2 className="text-[16px] font-bold text-[#212529] mt-2">
          Carta compromiso de reglamentos
        </h2>
        <p className="text-[12px] text-[#6c757d] mt-1 max-w-[700px]">
          Una vez aceptados ambos reglamentos, descarga la carta compromiso, imprímela, fírmala y entrégala donde corresponda.
        </p>

        <div className="mt-3">
          {bothAccepted ? (
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[10.5px] font-bold px-2.5 py-[2px]">
              <CheckCircle2 className="w-3 h-3 shrink-0" />
              <span>Ambos reglamentos aceptados · Lista para descargar</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#ffc107] text-[#212529] text-[10.5px] font-bold px-2.5 py-[2px]">
              <Lock className="w-3 h-3 shrink-0" />
              <span>Debes aceptar ambos reglamentos</span>
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={!bothAccepted}
          onClick={() => {
            if (bothAccepted) setShowCartaModal(true);
          }}
          className={`mt-3 inline-flex items-center gap-1.5 text-white text-[13.5px] font-normal px-4 py-2 rounded-[4px] transition-colors ${
            bothAccepted
              ? 'bg-[#28a745] hover:bg-[#218838] cursor-pointer'
              : 'bg-[#28a745]/60 cursor-not-allowed'
          }`}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Descargar carta compromiso</span>
        </button>
      </section>

      {/* Regulation Reader Modal */}
      {currentReg && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="regulation-modal-title"
        >
          <div className="bg-white w-full max-w-[680px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#007bff]" />
                <h3 id="regulation-modal-title" className="text-[14.5px] font-bold text-[#212529]">
                  {currentReg.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Cerrar reglamento"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-[13px] text-[#212529]">
              {currentReg.sections.map((sec) => (
                <div key={sec.heading} className="border-b border-[#f0f0f0] last:border-b-0 pb-3 last:pb-0">
                  <h4 className="font-bold text-[#007bff] mb-1">{sec.heading}</h4>
                  <p className="text-[#495057] leading-relaxed">{sec.text}</p>
                </div>
              ))}

              {currentReg.requiresAcceptance && (
                <label className="flex items-start gap-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkedInModal}
                    onChange={(e) => setCheckedInModal(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#28a745] cursor-pointer"
                  />
                  <span className="text-[12.5px] font-semibold text-[#212529]">
                    Manifiesto haber leído íntegramente el {currentReg.title} y acepto cumplir con sus disposiciones durante mi estancia en la Universidad Politécnica de Chiapas.
                  </span>
                </label>
              )}
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="bg-[#6c757d] hover:bg-[#5a6268] text-white text-[12.5px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer"
              >
                Cerrar
              </button>
              {currentReg.requiresAcceptance && (
                <button
                  type="button"
                  disabled={!checkedInModal}
                  onClick={handleConfirmRegulation}
                  className={`inline-flex items-center gap-1.5 text-white text-[12.5px] font-semibold px-4 py-1.5 rounded-[3px] ${
                    checkedInModal
                      ? 'bg-[#28a745] hover:bg-[#218838] cursor-pointer'
                      : 'bg-[#28a745]/50 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Aceptar reglamento</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Printable Carta Compromiso Modal */}
      {showCartaModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="carta-compromiso-title"
        >
          <div className="bg-white w-full max-w-[600px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#28a745] shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <h3 id="carta-compromiso-title" className="text-[14.5px] font-bold text-[#212529]">
                Carta Compromiso de Reglamentos Institucionales
              </h3>
              <button
                type="button"
                onClick={() => setShowCartaModal(false)}
                aria-label="Cerrar carta"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-[12.5px] text-[#212529] leading-relaxed">
              <div className="text-center border-b border-[#dee2e6] pb-3">
                <p className="font-bold text-[14px]">UNIVERSIDAD POLITÉCNICA DE CHIAPAS</p>
                <p className="text-[11.5px] text-[#6c757d]">
                  Carta Compromiso de Cumplimiento de Reglamentos Académicos
                </p>
              </div>

              <p>
                Por medio de la presente, el(la) estudiante{' '}
                <strong className="font-bold">{STUDENT_PROFILE.fullName}</strong>, con número de matrícula{' '}
                <strong className="font-bold font-mono-tabular">{STUDENT_PROFILE.matricula}</strong>, inscrito(a) en el programa educativo{' '}
                <strong className="font-bold">{STUDENT_PROFILE.program}</strong>, hace constar que ha leído, comprendido y aceptado el{' '}
                <em>Reglamento Académico para Alumnos</em> y el{' '}
                <em>Reglamento de Estudios de Técnico Superior Universitario y Licenciatura</em>.
              </p>

              <p>
                Me comprometo a observar cabalmente sus lineamientos durante toda mi trayectoria académica en la institución.
              </p>

              <div className="pt-8 text-center">
                <div className="w-64 mx-auto border-t border-[#212529] pt-1 text-[11.5px] font-semibold">
                  {STUDENT_PROFILE.fullName} · Firma del Alumno
                </div>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 bg-[#28a745] hover:bg-[#218838] text-white text-[12.5px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Guardar PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCartaModal(false)}
                className="bg-[#6c757d] hover:bg-[#5a6268] text-white text-[12.5px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
