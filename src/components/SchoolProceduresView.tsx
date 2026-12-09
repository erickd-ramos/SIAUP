import React from 'react';
import { ExternalLink, FolderOpen, HardDrive } from 'lucide-react';

const PROCEDURES_EMBED_URL =
  'https://drive.google.com/embeddedfolderview?id=1tnk466bjK4cV2a2g8hNlSlSD-nPCYnxu#list';
const PROCEDURES_FOLDER_URL =
  'https://drive.google.com/drive/folders/1tnk466bjK4cV2a2g8hNlSlSD-nPCYnxu';

export const SchoolProceduresView: React.FC = () => {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Header */}
      <div className="mb-3">
        <h1 className="flex items-center gap-2 text-[24px] font-normal text-[#212529] leading-tight">
          <FolderOpen className="w-6 h-6 text-[#212529] shrink-0" />
          <span>Procedimientos de Servicios Escolares</span>
        </h1>
        <p className="text-[13px] text-[#6c757d] mt-0.5">
          Consulta y descarga los procedimientos oficiales desde el repositorio institucional
        </p>
      </div>

      {/* Card */}
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 text-[#212529] shrink-0" />
            <h2 className="text-[15px] font-normal text-[#212529]">
              Repositorio institucional
            </h2>
          </div>

          <a
            href={PROCEDURES_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] text-[#007bff] hover:underline"
          >
            <span>Abrir en Google Drive</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="bg-white">
          <iframe
            src={PROCEDURES_EMBED_URL}
            title="Repositorio institucional - Procedimientos de Servicios Escolares"
            className="w-full h-[900px] border-0 block"
          />
        </div>
      </section>
    </div>
  );
};
