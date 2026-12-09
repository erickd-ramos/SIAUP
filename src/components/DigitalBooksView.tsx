import React from 'react';
import { ExternalLink, FolderOpen } from 'lucide-react';

const DRIVE_EMBED_URL =
  'https://drive.google.com/embeddedfolderview?id=1P-fmjlgQwioaOGyY5GfWjmQcDvpVQCMj#grid';
const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1P-fmjlgQwioaOGyY5GfWjmQcDvpVQCMj';

export const DigitalBooksView: React.FC = () => {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-[#212529] shrink-0" />
            <h1 className="text-[15px] font-normal text-[#212529]">
              Repositorio de documentos
            </h1>
          </div>

          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] text-[#007bff] hover:underline"
          >
            <span>Abrir en Google Drive</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Embedded Google Drive Grid */}
        <div className="bg-white">
          <iframe
            src={DRIVE_EMBED_URL}
            title="Repositorio de documentos - Libros Digitales"
            className="w-full h-[1000px] border-0 block"
          />
        </div>
      </section>
    </div>
  );
};
