import React, { useState } from 'react';
import { CalendarDays, ExternalLink, Printer } from 'lucide-react';

const CALENDAR_IMAGE_URL =
  'https://api.upchiapas.edu.mx/images/5970/Calendario%20RESUMEN%20SEP%202026-%20AGOSTO%202027.png';

export const SchoolCalendarView: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-center relative">
          <h1 className="inline-flex items-center gap-1.5 text-[16px] font-normal text-[#212529]">
            <CalendarDays className="w-4 h-4 text-[#212529] shrink-0" />
            <span>Calendario Escolar</span>
          </h1>
        </div>

        {/* Card Body */}
        <div className="p-4 text-center">
          {!imageError ? (
            <img
              src={CALENDAR_IMAGE_URL}
              alt="Calendario Escolar SEP 2026 - AGOSTO 2027"
              onError={() => setImageError(true)}
              className="max-w-[900px] w-full h-auto mx-auto block"
            />
          ) : (
            <div className="max-w-[680px] mx-auto bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-6 space-y-3">
              <p className="text-[14px] font-bold text-[#212529]">
                Calendario Escolar SEP 2026 - AGOSTO 2027
              </p>
              <p className="text-[12.5px] text-[#6c757d]">
                No fue posible previsualizar la imagen directamente desde el servidor externo en esta red. Puedes abrirla directamente en una nueva pestaña.
              </p>
              <a
                href={CALENDAR_IMAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[13px] px-3.5 py-2 rounded-[4px]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir Calendario Escolar</span>
              </a>
            </div>
          )}

          {!imageError && (
            <div className="mt-4 flex items-center justify-center gap-2">
              <a
                href={CALENDAR_IMAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white text-[12px] px-3 py-1.5 rounded-[4px] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir imagen completa</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 border border-[#6c757d] text-[#6c757d] hover:bg-[#6c757d] hover:text-white text-[12px] px-3 py-1.5 rounded-[4px] cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
