import React from 'react';
import {
  AlertTriangle,
  Download,
  ExternalLink,
  QrCode,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

export const QrCodeView: React.FC = () => {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <div className="max-w-[880px] mx-auto">
        <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Card Header */}
          <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
            <QrCode className="w-4 h-4 text-[#212529] shrink-0" />
            <h1 className="text-[15px] font-normal text-[#212529]">QR de Acceso</h1>
          </div>

          {/* Card Body */}
          <div className="p-5">
            <div className="text-center mb-4">
              <h2 className="text-[17px] font-bold text-[#212529] mb-2">
                Universidad Politécnica de Chiapas
              </h2>

              <p className="text-[13.5px] text-[#6c757d] max-w-[720px] mx-auto leading-relaxed">
                El Código QR de acceso ya se encuentra disponible. Deberás presentarlo impreso o en formato digital para ingresar a las instalaciones de la Universidad durante el periodo{' '}
                <strong className="font-bold text-[#495057]">Mayo - Agosto 2026</strong>.
              </p>

              <div className="mt-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#ffc107] text-[#212529] text-[12px] font-bold px-2.5 py-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>Obligatorio a partir del inicio de clases</span>
                </span>
              </div>

              <div className="mt-3 text-[13.5px] text-[#6c757d]">
                Para cualquier duda o asistencia, contacta al área de soporte:{' '}
                <strong className="font-bold text-[#dc3545]">
                  soporte@upchiapas.edu.mx
                </strong>
              </div>
            </div>

            <hr className="border-[#dee2e6] my-4" />

            <div className="text-center">
              <div className="inline-block p-3 bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px]">
                <img
                  src="/assets/aistudio/img_19_09539b49.png"
                  alt={`Código QR de Acceso de ${STUDENT_PROFILE.fullName}`}
                  className="w-[280px] max-w-full h-auto block"
                />
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
                <a
                  href="/assets/aistudio/img_19_09539b49.png"
                  download={`QR_Acceso_${STUDENT_PROFILE.matricula}.png`}
                  className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[13.5px] px-3.5 py-2 rounded-[4px] transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Descargar QR</span>
                </a>

                <a
                  href="/assets/aistudio/img_19_09539b49.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#6c757d] text-[#6c757d] hover:bg-[#6c757d] hover:text-white text-[13.5px] px-3.5 py-2 rounded-[4px] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>Abrir imagen</span>
                </a>
              </div>

              <p className="text-[12px] text-[#6c757d] mt-2.5">
                Nota: Puedes mostrarlo desde tu celular o imprimirlo.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
