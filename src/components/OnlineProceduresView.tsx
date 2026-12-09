import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FileText,
  HelpCircle,
  Layers,
  Plus,
  UserMinus,
  X,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

type ProcedureId = 'baja-definitiva' | 'baja-temporal';

interface ProcedureInfo {
  id: ProcedureId;
  title: string;
  description: string;
  steps: string[];
  areas: string[];
}

const PROCEDURES: Record<ProcedureId, ProcedureInfo> = {
  'baja-definitiva': {
    id: 'baja-definitiva',
    title: 'Baja Definitiva',
    description:
      'Inicia la recaudación de firmas (tutor, director de carrera, responsables de talleres, laboratorios y áreas) para generar la constancia de baja definitiva.',
    steps: [
      'Genera tu solicitud digital en este módulo indicando el motivo de baja definitiva.',
      'Acude con tu Tutor Académico y Director de Carrera para recabar su visto bueno.',
      'Obtén la liberación de no adeudo en Biblioteca, Laboratorios, Talleres y Finanzas.',
      'Entrega el expediente completo en Servicios Escolares para emitir tu constancia.',
    ],
    areas: [
      'Tutor Académico',
      'Dirección de Carrera',
      'Biblioteca y Laboratorios',
      'Servicios Escolares',
    ],
  },
  'baja-temporal': {
    id: 'baja-temporal',
    title: 'Baja Temporal',
    description:
      'Recolección de firmas del tutor, director de carrera y DAICU para generar la constancia de baja temporal.',
    steps: [
      'Registra tu solicitud especificando el cuatrimestre o motivo de la suspensión temporal.',
      'Agenda entrevista con tu Tutor Académico para validación y firma.',
      'Recaba firma de autorización del Director de Carrera y de Atención Integral (DAICU).',
      'Presenta el formato en Servicios Escolares para resguardar tu matrícula vigente.',
    ],
    areas: ['Tutor Académico', 'Dirección de Carrera', 'DAICU'],
  },
};

export const OnlineProceduresView: React.FC = () => {
  const [guideModal, setGuideModal] = useState<ProcedureId | null>(null);
  const [startModal, setStartModal] = useState<ProcedureId | null>(null);
  const [reason, setReason] = useState('');
  const [requestedIds, setRequestedIds] = useState<Record<ProcedureId, boolean>>({
    'baja-definitiva': false,
    'baja-temporal': false,
  });

  const handleSubmitProcedure = (id: ProcedureId) => {
    setRequestedIds((prev) => ({ ...prev, [id]: true }));
    setStartModal(null);
    setReason('');
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Header Banner Card */}
      <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-4 py-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-3">
          <Layers className="w-[26px] h-[26px] text-[#212529] shrink-0" />
          <div>
            <h1 className="text-[18px] font-normal text-[#212529] leading-tight">
              Trámites en Línea
            </h1>
            <p className="text-[11.5px] text-[#6c757d]">
              Selecciona el trámite que deseas realizar o dar seguimiento.
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto inline-block rounded-[3px] bg-[#343a40] text-white text-[10.5px] font-bold px-2 py-[2px]">
          2 disponibles
        </span>
      </div>

      {/* Cards Grid (2 cards occupying first 2 of 3 columns on xl, matching screenshot) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
        {/* Card 1: Baja Definitiva */}
        <article className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
          <div className="bg-[#dc3545] text-white px-4 py-2.5 flex items-center gap-2">
            <UserMinus className="w-4 h-4 shrink-0" />
            <h2 className="text-[14.5px] font-normal">Baja Definitiva</h2>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <p className="text-[12.5px] text-[#495057] leading-[1.45]">
              {PROCEDURES['baja-definitiva'].description}
            </p>

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2 text-[11.5px] mb-3">
                <button
                  type="button"
                  onClick={() => setGuideModal('baja-definitiva')}
                  className="inline-flex items-center gap-1 text-[#007bff] hover:underline cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Guía del trámite</span>
                </button>

                {requestedIds['baja-definitiva'] ? (
                  <span className="inline-flex items-center gap-1 text-[#28a745] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>En seguimiento</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[#212529] font-bold">
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                    <span>Sin solicitud</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setStartModal('baja-definitiva')}
                className="w-full bg-[#dc3545] hover:bg-[#c82333] text-white text-[13px] font-normal py-1.5 px-3 rounded-[4px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {requestedIds['baja-definitiva'] ? 'Ver seguimiento' : 'Iniciar trámite'}
                </span>
              </button>
            </div>
          </div>
        </article>

        {/* Card 2: Baja Temporal */}
        <article className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
          <div className="bg-[#ffc107] text-[#212529] px-4 py-2.5 flex items-center gap-2">
            <FileText className="w-4 h-4 shrink-0" />
            <h2 className="text-[14.5px] font-normal">Baja Temporal</h2>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <p className="text-[12.5px] text-[#495057] leading-[1.45]">
              {PROCEDURES['baja-temporal'].description}
            </p>

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2 text-[11.5px] mb-3">
                <button
                  type="button"
                  onClick={() => setGuideModal('baja-temporal')}
                  className="inline-flex items-center gap-1 text-[#007bff] hover:underline cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Guía del trámite</span>
                </button>

                {requestedIds['baja-temporal'] ? (
                  <span className="inline-flex items-center gap-1 text-[#28a745] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>En seguimiento</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[#212529] font-bold">
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                    <span>Sin solicitud</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setStartModal('baja-temporal')}
                className="w-full bg-[#ffc107] hover:bg-[#e0a800] text-[#212529] text-[13px] font-normal py-1.5 px-3 rounded-[4px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {requestedIds['baja-temporal'] ? 'Ver seguimiento' : 'Iniciar trámite'}
                </span>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Guía del trámite Modal */}
      {guideModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div className="bg-white w-full max-w-[520px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#007bff]" />
                <h3 id="guide-modal-title" className="text-[14.5px] font-bold text-[#212529]">
                  Guía del trámite · {PROCEDURES[guideModal].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGuideModal(null)}
                aria-label="Cerrar guía"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-[12.5px] text-[#212529]">
              <p className="text-[#495057]">{PROCEDURES[guideModal].description}</p>
              <div>
                <p className="font-bold mb-1.5">Pasos a seguir:</p>
                <ol className="list-decimal pl-5 space-y-1 text-[#495057]">
                  {PROCEDURES[guideModal].steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex justify-end">
              <button
                type="button"
                onClick={() => setGuideModal(null)}
                className="bg-[#007bff] hover:bg-[#0069d9] text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Iniciar / Seguimiento Modal */}
      {startModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="start-procedure-title"
        >
          <div className="bg-white w-full max-w-[540px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <h3 id="start-procedure-title" className="text-[14.5px] font-bold text-[#212529]">
                {PROCEDURES[startModal].title} · {STUDENT_PROFILE.matricula}
              </h3>
              <button
                type="button"
                onClick={() => setStartModal(null)}
                aria-label="Cerrar trámite"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-[12.5px]">
              <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3 space-y-1">
                <p>
                  <strong className="font-bold">Alumno:</strong> {STUDENT_PROFILE.fullName}
                </p>
                <p>
                  <strong className="font-bold">Programa:</strong> {STUDENT_PROFILE.program}
                </p>
              </div>

              {requestedIds[startModal] ? (
                <div className="space-y-2">
                  <p className="font-bold text-[#28a745]">
                    Solicitud registrada en recolección de firmas:
                  </p>
                  <div className="border border-[#dee2e6] rounded-[4px] divide-y divide-[#eceff1]">
                    {PROCEDURES[startModal].areas.map((area) => (
                      <div key={area} className="px-3 py-2 flex items-center justify-between">
                        <span>{area}</span>
                        <span className="inline-block bg-[#ffc107] text-[#212529] text-[10.5px] font-bold px-2 py-[1px] rounded-[3px]">
                          Pendiente de firma
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="procedure-reason"
                    className="block font-bold text-[#212529] mb-1"
                  >
                    Motivo de la solicitud (opcional):
                  </label>
                  <textarea
                    id="procedure-reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Describe brevemente el motivo de tu trámite..."
                    className="w-full p-2.5 border border-[#ced4da] rounded-[4px] text-[12.5px] focus:outline-none focus:border-[#80bdff]"
                  />
                </div>
              )}
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setStartModal(null)}
                className="bg-[#6c757d] hover:bg-[#5a6268] text-white text-[12px] font-semibold px-3 py-1.5 rounded-[3px] cursor-pointer"
              >
                Cerrar
              </button>
              {!requestedIds[startModal] && (
                <button
                  type="button"
                  onClick={() => handleSubmitProcedure(startModal)}
                  className={`text-[12px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer ${
                    startModal === 'baja-definitiva'
                      ? 'bg-[#dc3545] hover:bg-[#c82333] text-white'
                      : 'bg-[#ffc107] hover:bg-[#e0a800] text-[#212529]'
                  }`}
                >
                  Confirmar solicitud
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
