import React from 'react';
import { ArrowLeft, Construction, FileText, QrCode, ShieldCheck } from 'lucide-react';
import {
  OFFICIAL_PROCEDURES,
  SECTION_METADATA,
  STUDENT_PROFILE,
  SectionId,
} from '../data/navigation';

interface SectionPlaceholderViewProps {
  sectionId: SectionId;
  onBackToHome: () => void;
}

export const SectionPlaceholderView: React.FC<SectionPlaceholderViewProps> = ({
  sectionId,
  onBackToHome,
}) => {
  const meta = SECTION_METADATA[sectionId];
  const filteredProcedures =
    sectionId === 'procedimientos-escolares' || sectionId === 'atencion-integral'
      ? OFFICIAL_PROCEDURES.filter((item) => item.category === sectionId)
      : [];

  return (
    <div>
      {/* Section Header */}
      <section className="bg-white border-b border-[#dee2e6] shadow-[0_1px_2px_rgba(0,0,0,0.03)] px-4 sm:px-6 py-4">
        <div className="max-w-[990px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-bold text-[#212529] leading-snug">
              {meta.title}
            </h1>
            <p className="text-[12.5px] text-[#6c757d] mt-0.5">{meta.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#ced4da] bg-white text-[12.5px] font-semibold text-[#495057] hover:bg-[#f8f9fa] hover:text-[#212529] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a Inicio</span>
          </button>
        </div>
      </section>

      <div className="max-w-[990px] mx-auto px-4 sm:px-6 pt-5 pb-8 space-y-5">
        {/* Specialized asset views for Código QR, Mi Credencial, Foto Perfil, Procedimientos, Atención Integral */}
        {sectionId === 'codigo-qr' ? (
          <div className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#28a745] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6 text-center">
            <div className="inline-flex items-center gap-2 text-[#28a745] font-bold text-[15px] mb-3">
              <QrCode className="w-5 h-5" />
              <span>Código QR Institucional del Alumno</span>
            </div>
            <div className="flex justify-center my-4">
              <div className="p-4 border border-[#dee2e6] rounded-[4px] bg-white shadow-xs">
                <img
                  src="/assets/aistudio/img_19_09539b49.png"
                  alt="Código QR de verificación estudiantil"
                  referrerPolicy="no-referrer"
                  className="w-[164px] h-[164px] object-contain"
                />
              </div>
            </div>
            <p className="text-[13px] font-bold text-[#212529]">
              {STUDENT_PROFILE.fullName}
            </p>
            <p className="text-[12.5px] text-[#6c757d] font-mono-tabular mt-0.5">
              Matrícula: {STUDENT_PROFILE.matricula} · {STUDENT_PROFILE.program}
            </p>
            <p className="text-[12.5px] text-[#6c757d] mt-3 max-w-md mx-auto">
              {meta.description}
            </p>
          </div>
        ) : sectionId === 'mi-credencial' ? (
          <div className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6">
            <h2 className="text-[15px] font-bold text-[#212529] mb-4 text-center">
              Credencial Digital Universitaria
            </h2>
            <div className="max-w-[380px] mx-auto border border-[#ced4da] rounded-[6px] overflow-hidden shadow-sm bg-white">
              <div className="bg-[#343a40] px-4 py-3 flex items-center justify-between">
                <img
                  src="/assets/aistudio/img_1_a6fa84a7.png"
                  alt="Universidad Politécnica de Chiapas"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
                <img
                  src="/assets/aistudio/img_22_edc11bf9.png"
                  alt="Escudo UP Chiapas"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 object-contain bg-white rounded-full p-0.5"
                />
              </div>
              <div className="p-4 flex items-center gap-4">
                <div className="w-20 h-24 rounded-[4px] border border-[#dee2e6] bg-[#f8f9fa] flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/assets/aistudio/img_5_7e181561.jpg"
                    alt="Fotografía del estudiante"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#212529] leading-tight">
                    {STUDENT_PROFILE.fullName}
                  </p>
                  <p className="text-[12px] text-[#495057] mt-1">
                    {STUDENT_PROFILE.program}
                  </p>
                  <p className="text-[11.5px] text-[#6c757d] font-mono-tabular mt-1">
                    Matrícula: {STUDENT_PROFILE.matricula}
                  </p>
                  <p className="text-[11px] text-[#6c757d] font-mono-tabular">
                    CURP: {STUDENT_PROFILE.curp}
                  </p>
                  <span className="mt-1.5 inline-block px-2 py-0.5 rounded-[3px] bg-[#28a745] text-white text-[10px] font-bold">
                    {STUDENT_PROFILE.status}
                  </span>
                </div>
              </div>
              <div className="bg-[#f8f9fa] border-t border-[#dee2e6] px-4 py-2 flex items-center justify-between">
                <span className="text-[11px] text-[#6c757d] inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#28a745]" />
                  Vigencia Cuatrimestral
                </span>
                <img
                  src="/assets/aistudio/img_19_09539b49.png"
                  alt="QR Credencial"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 object-contain"
                />
              </div>
            </div>
          </div>
        ) : sectionId === 'foto-perfil' ? (
          <div className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6 text-center">
            <h2 className="text-[15px] font-bold text-[#212529] mb-3">
              Fotografía Institucional del Alumno
            </h2>
            <div className="w-32 h-32 mx-auto rounded-full border-2 border-[#dee2e6] bg-[#f8f9fa] flex items-center justify-center overflow-hidden mb-3">
              <img
                src="/assets/aistudio/img_5_7e181561.jpg"
                alt="Foto de perfil actual"
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-[13px] font-semibold text-[#212529]">
              {STUDENT_PROFILE.fullName}
            </p>
            <p className="text-[12.5px] text-[#6c757d] mt-1 max-w-md mx-auto">
              {meta.description}
            </p>
          </div>
        ) : filteredProcedures.length > 0 ? (
          <div className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5">
            <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-[#f0f0f0]">
              <FileText className="w-4 h-4 text-[#007bff]" />
              <h2 className="text-[14.5px] font-bold text-[#212529]">
                Fichas Informativas Disponibles ({filteredProcedures.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProcedures.map((doc) => (
                <div
                  key={doc.title}
                  className="border border-[#dee2e6] rounded-[4px] p-3 bg-[#fcfcfd] flex items-start gap-3"
                >
                  <img
                    src={doc.image}
                    alt={doc.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-20 object-cover rounded-[2px] border border-[#ced4da] shrink-0 bg-white"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-bold text-[#212529] leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-[11.5px] text-[#6c757d] mt-1">{doc.area}</p>
                    <p className="text-[11px] text-[#007bff] mt-2 font-medium">
                      Documento informativo oficial
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[4px] bg-[#e7f1ff] text-[#007bff] flex items-center justify-center shrink-0">
                <Construction className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-[15px] font-bold text-[#212529]">
                  Vista temporal · {meta.title}
                </h2>
                <p className="text-[13px] text-[#495057] mt-1.5 leading-relaxed">
                  {meta.description}
                </p>
                <div className="mt-4 pt-3 border-t border-[#f0f0f0] text-[12px] text-[#6c757d] font-mono-tabular">
                  Alumno: {STUDENT_PROFILE.fullName} · Matrícula: {STUDENT_PROFILE.matricula} · {STUDENT_PROFILE.program}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
