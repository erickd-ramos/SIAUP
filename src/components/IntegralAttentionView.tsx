import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Brain,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Handshake,
  Info,
  Scale,
  Send,
  Stethoscope,
  X,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

type ServiceModalId =
  | 'solicitar-tutoria'
  | 'cambio-tutor'
  | 'psicologia'
  | 'igualdad-genero'
  | 'servicio-medico';

const SERVICE_META: Record<
  ServiceModalId,
  { title: string; subtitle: string; accentColor: string }
> = {
  'solicitar-tutoria': {
    title: 'Solicitar tutoría individual',
    subtitle: 'Registra tu solicitud de acompañamiento con tu tutor académico asignado.',
    accentColor: '#007bff',
  },
  'cambio-tutor': {
    title: 'Solicitud de cambio de tutor',
    subtitle: 'Indica el motivo académico por el cual solicitas la reasignación de tutor.',
    accentColor: '#17a2b8',
  },
  psicologia: {
    title: 'Atención Psicológica · Citas',
    subtitle: 'Solicita o programa una sesión confidencial con el área de Psicología.',
    accentColor: '#28a745',
  },
  'igualdad-genero': {
    title: 'Unidad de Igualdad de Género',
    subtitle: 'Envía una solicitud confidencial de atención u orientación institucional.',
    accentColor: '#ffc107',
  },
  'servicio-medico': {
    title: 'Servicio Médico Universitario',
    subtitle: 'Registra una solicitud de consulta o seguimiento médico universitario.',
    accentColor: '#dc3545',
  },
};

export const IntegralAttentionView: React.FC = () => {
  const [activeService, setActiveService] = useState<ServiceModalId | null>(null);
  const [message, setMessage] = useState('');
  const [sentAlert, setSentAlert] = useState<string | null>(null);

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;
    const title = SERVICE_META[activeService].title;
    setActiveService(null);
    setMessage('');
    setSentAlert(`Tu solicitud para "${title}" fue enviada correctamente.`);
    window.setTimeout(() => setSentAlert(null), 4000);
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Top Banner Card */}
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-4 py-3.5 mb-4">
        <div className="flex items-center gap-3.5">
          <Handshake className="w-[42px] h-[42px] text-[#007bff] shrink-0" />
          <div>
            <h1 className="text-[20px] font-normal text-[#212529] leading-tight">
              Atención Integral
            </h1>
            <p className="text-[13px] text-[#6c757d] mt-0.5">
              Accede a los servicios de acompañamiento y atención disponibles para la comunidad estudiantil.
            </p>
          </div>
        </div>
      </section>

      {sentAlert && (
        <div className="bg-[#d4edda] border border-[#c3e6cb] text-[#155724] rounded-[4px] px-4 py-2.5 mb-4 flex items-center gap-2 text-[13px]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{sentAlert}</span>
        </div>
      )}

      {/* 2x2 Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Tutorías */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
          <div className="p-6 text-center flex-1">
            <div className="mb-3 flex justify-center">
              <GraduationCap className="w-[52px] h-[52px] text-[#007bff]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#212529] mb-1.5">Tutorías</h2>
            <p className="text-[13.5px] text-[#6c757d]">
              Solicita una tutoría individual o realiza una solicitud de cambio de tutor académico.
            </p>
          </div>

          <div className="bg-white border-t border-[#dee2e6] px-4 py-2.5 flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveService('solicitar-tutoria')}
              className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[12.5px] px-3 py-1.5 rounded-[3px] cursor-pointer transition-colors"
            >
              <CalendarDays className="w-3.5 h-3.5 shrink-0" />
              <span>Solicitar tutoría</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveService('cambio-tutor')}
              className="inline-flex items-center gap-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white text-[12.5px] px-3 py-1.5 rounded-[3px] cursor-pointer transition-colors"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
              <span>Cambio de tutor</span>
            </button>
          </div>
        </article>

        {/* Card 2: Atención Psicológica */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#28a745] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
          <div className="p-6 text-center flex-1">
            <div className="mb-3 flex justify-center">
              <Brain className="w-[52px] h-[52px] text-[#28a745]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#212529] mb-1.5">
              Atención Psicológica
            </h2>
            <p className="text-[13.5px] text-[#6c757d]">
              Accede al servicio de atención psicológica y administra tus solicitudes o citas.
            </p>
          </div>

          <div className="bg-white border-t border-[#dee2e6] px-4 py-2.5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setActiveService('psicologia')}
              className="inline-flex items-center gap-1.5 bg-[#28a745] hover:bg-[#218838] text-white text-[12.5px] px-4 py-1.5 rounded-[3px] cursor-pointer transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Ir a Psicología</span>
            </button>
          </div>
        </article>

        {/* Card 3: Unidad de Igualdad de Género */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#ffc107] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
          <div className="p-6 text-center flex-1">
            <div className="mb-3 flex justify-center">
              <Scale className="w-[52px] h-[52px] text-[#ffc107]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#212529] mb-1.5">
              Unidad de Igualdad de Género
            </h2>
            <p className="text-[13.5px] text-[#6c757d]">
              Envía una solicitud de atención u orientación a la Unidad de Igualdad de Género.
            </p>
          </div>

          <div className="bg-white border-t border-[#dee2e6] px-4 py-2.5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setActiveService('igualdad-genero')}
              className="inline-flex items-center gap-1.5 bg-[#ffc107] hover:bg-[#e0a800] text-[#212529] text-[12.5px] px-4 py-1.5 rounded-[3px] cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Solicitar atención</span>
            </button>
          </div>
        </article>

        {/* Card 4: Servicio Médico Universitario */}
        <article className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#dc3545] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
          <div className="p-6 text-center flex-1">
            <div className="mb-3 flex justify-center">
              <Stethoscope className="w-[52px] h-[52px] text-[#dc3545]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#212529] mb-1.5">
              Servicio Médico Universitario
            </h2>
            <p className="text-[13.5px] text-[#6c757d]">
              Envía una solicitud de atención al Servicio Médico Universitario.
            </p>
          </div>

          <div className="bg-white border-t border-[#dee2e6] px-4 py-2.5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setActiveService('servicio-medico')}
              className="inline-flex items-center gap-1.5 bg-[#dc3545] hover:bg-[#c82333] text-white text-[12.5px] px-4 py-1.5 rounded-[3px] cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Solicitar atención</span>
            </button>
          </div>
        </article>
      </div>

      {/* Bottom Callout */}
      <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] px-4 py-3 mt-4">
        <h3 className="flex items-center gap-1.5 text-[14px] font-bold text-[#212529]">
          <Info className="w-4 h-4 text-[#212529] shrink-0" />
          <span>Servicios de Atención Integral</span>
        </h3>
        <p className="text-[13px] text-[#212529] mt-0.5">
          Selecciona el servicio que requieras. El proceso de atención puede variar de acuerdo con el área seleccionada.
        </p>
      </div>

      {/* Request Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="attention-modal-title"
        >
          <form
            onSubmit={handleSendRequest}
            className="bg-white w-full max-w-[500px] rounded-[4px] border border-[#dee2e6] shadow-xl overflow-hidden"
            style={{ borderTop: `3px solid ${SERVICE_META[activeService].accentColor}` }}
          >
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <h3 id="attention-modal-title" className="text-[14.5px] font-bold text-[#212529]">
                {SERVICE_META[activeService].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Cerrar solicitud"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-[12.5px]">
              <p className="text-[#6c757d]">{SERVICE_META[activeService].subtitle}</p>
              <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3 space-y-0.5">
                <p>
                  <strong className="font-bold">Alumno:</strong> {STUDENT_PROFILE.fullName}
                </p>
                <p>
                  <strong className="font-bold">Matrícula:</strong> {STUDENT_PROFILE.matricula}
                </p>
                <p>
                  <strong className="font-bold">Carrera:</strong> {STUDENT_PROFILE.program}
                </p>
              </div>
              <div>
                <label
                  htmlFor="attention-details"
                  className="block font-bold text-[#212529] mb-1"
                >
                  Detalles de la solicitud:
                </label>
                <textarea
                  id="attention-details"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe brevemente tu solicitud o disponibilidad..."
                  className="w-full p-2.5 border border-[#ced4da] rounded-[4px] text-[12.5px] focus:outline-none focus:border-[#80bdff]"
                />
              </div>
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="bg-[#6c757d] hover:bg-[#5a6268] text-white text-[12px] font-semibold px-3 py-1.5 rounded-[3px] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#007bff] hover:bg-[#0069d9] text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-[3px] cursor-pointer"
              >
                Enviar solicitud
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
