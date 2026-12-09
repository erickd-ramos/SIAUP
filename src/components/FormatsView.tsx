import React, { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Info,
  Link2,
  List,
} from 'lucide-react';
import {
  COMPANY_DIRECTORY_ROWS,
  COMPANY_PRACTITIONER_ROWS,
  ESTADIA_CATALOGS,
  ESTANCIA_1_CATALOGS,
  ESTANCIA_2_CATALOGS,
  FormatItem,
  INTERNSHIP_FORMATS,
  SCHOOL_SERVICES_FORMATS,
} from '../data/paymentsAndFormats';

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function downloadExcelCsv(
  filenameBase: string,
  rows: Record<string, string | number>[],
) {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => headers.map((h) => escapeCsvCell(row[h])).join(',')),
  ];
  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
    2,
    '0',
  )}${String(now.getDate()).padStart(2, '0')}`;

  const a = document.createElement('a');
  a.href = url;
  a.download = `${filenameBase}_${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const FormatsView: React.FC = () => {
  const [estancia1Value, setEstancia1Value] = useState('0');
  const [estadiaValue, setEstadiaValue] = useState('0');
  const [estancia2Value, setEstancia2Value] = useState('0');

  const renderIcon = (iconType: FormatItem['iconType']) => {
    switch (iconType) {
      case 'excel':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />;
      case 'link':
        return <Link2 className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />;
      case 'word':
      case 'pdf':
      default:
        return <FileText className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />;
    }
  };

  const renderFormatRow = (item: FormatItem) => {
    const rowClasses =
      'w-full flex items-center justify-between gap-2 px-3 py-2 border border-[#dee2e6] rounded-[3px] bg-[#f8f9fa] hover:bg-[#e9ecef] text-[#212529] text-[12px] text-left transition-colors cursor-pointer';

    if (item.actionType === 'local-pdf') {
      return (
        <a
          key={item.id}
          href={item.href}
          download={item.downloadName || true}
          className={rowClasses}
        >
          <span className="flex items-center gap-2 min-w-0">
            {renderIcon(item.iconType)}
            <span className="leading-snug">{item.label}</span>
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />
        </a>
      );
    }

    return (
      <a
        key={item.id}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClasses}
      >
        <span className="flex items-center gap-2 min-w-0">
          {renderIcon(item.iconType)}
          <span className="leading-snug">{item.label}</span>
        </span>
        <ExternalLink className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />
      </a>
    );
  };

  const handleCatalogSelect = (
    url: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (!url || url === '0') return;
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setter('0');
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Page Title & Right Tag */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <h1 className="text-[24px] font-normal text-[#212529] leading-tight">
          Formatos
        </h1>
        <span className="inline-block rounded-[3px] bg-[#6c757d] text-white text-[11px] font-bold px-2 py-[2px]">
          Alumnos
        </span>
      </div>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Column 1: Servicios Escolares y Biblioteca (card-info card-outline) */}
        <section className="lg:col-span-4 bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
            <List className="w-4 h-4 text-[#212529] shrink-0" />
            <h2 className="text-[14.5px] font-normal text-[#212529]">
              Servicios Escolares y Biblioteca
            </h2>
          </div>

          <div className="p-3.5 space-y-2">
            {SCHOOL_SERVICES_FORMATS.map(renderFormatRow)}
          </div>
        </section>

        {/* Column 2: Estancias y Estadías (card-primary card-outline) */}
        <section className="lg:col-span-4 bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#212529] shrink-0" />
            <h2 className="text-[14.5px] font-normal text-[#212529]">
              Estancias y Estadías
            </h2>
          </div>

          <div className="p-3.5 space-y-2">
            {INTERNSHIP_FORMATS.map(renderFormatRow)}
          </div>
        </section>

        {/* Column 3: Aviso de Privacidad & Directorios */}
        <div className="lg:col-span-4 space-y-4">
          {/* Card: Aviso de Privacidad (callout-danger) */}
          <section className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#dc3545] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-4 py-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <AlertTriangle className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14px] font-normal text-[#212529]">
                Aviso de Privacidad
              </h2>
            </div>
            <p className="text-[12px] font-bold text-[#212529] leading-snug">
              Esta información es de uso exclusivo interno de la Universidad sin fines de lucro o uso indebido.
            </p>
          </section>

          {/* Card: Directorio de Empresas (card-success card-outline) */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#28a745] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14.5px] font-normal text-[#212529]">
                Directorio de Empresas
              </h2>
            </div>

            <div className="p-3.5 space-y-3">
              {/* Info Callout */}
              <div className="border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] px-3 py-2.5 bg-white">
                <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#212529]">
                  <Info className="w-3.5 h-3.5 text-[#212529] shrink-0" />
                  <span>Catálogo de empresas</span>
                </p>
                <p className="text-[11.5px] text-[#6c757d] mt-1">
                  Selecciona tu carrera para abrir el archivo en una nueva pestaña.
                </p>
              </div>

              {/* Select: Estancia I */}
              <div>
                <label
                  htmlFor="select-estancia-1"
                  className="block text-[12px] font-bold text-[#212529] mb-1"
                >
                  Catálogo: Estancia I
                </label>
                <select
                  id="select-estancia-1"
                  value={estancia1Value}
                  onChange={(e) => {
                    setEstancia1Value(e.target.value);
                    handleCatalogSelect(e.target.value, setEstancia1Value);
                  }}
                  className="w-full h-[34px] px-2.5 bg-white border border-[#ced4da] rounded-[4px] text-[12.5px] text-[#495057] focus:outline-none focus:border-[#80bdff]"
                >
                  <option value="0">Elige una opción</option>
                  {ESTANCIA_1_CATALOGS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select: Estadía */}
              <div>
                <label
                  htmlFor="select-estadia"
                  className="block text-[12px] font-bold text-[#212529] mb-1"
                >
                  Catálogo: Estadía
                </label>
                <select
                  id="select-estadia"
                  value={estadiaValue}
                  onChange={(e) => {
                    setEstadiaValue(e.target.value);
                    handleCatalogSelect(e.target.value, setEstadiaValue);
                  }}
                  className="w-full h-[34px] px-2.5 bg-white border border-[#ced4da] rounded-[4px] text-[12.5px] text-[#495057] focus:outline-none focus:border-[#80bdff]"
                >
                  <option value="0">Elige una opción</option>
                  {ESTADIA_CATALOGS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select: Estancia II */}
              <div>
                <label
                  htmlFor="select-estancia-2"
                  className="block text-[12px] font-bold text-[#212529] mb-1"
                >
                  Catálogo: Estancia II
                </label>
                <select
                  id="select-estancia-2"
                  value={estancia2Value}
                  onChange={(e) => {
                    setEstancia2Value(e.target.value);
                    handleCatalogSelect(e.target.value, setEstancia2Value);
                  }}
                  className="w-full h-[34px] px-2.5 bg-white border border-[#ced4da] rounded-[4px] text-[12.5px] text-[#495057] focus:outline-none focus:border-[#80bdff]"
                >
                  <option value="0">Elige una opción</option>
                  {ESTANCIA_2_CATALOGS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Card: Catálogo de empresas que solicitan practicantes (callout-info) */}
          <section className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-4 py-3">
            <div className="flex items-center gap-1.5 mb-2.5">
              <AlertTriangle className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[13px] font-normal text-[#212529]">
                Catálogo de empresas que solicitan practicantes
              </h2>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() =>
                  downloadExcelCsv(
                    'empresa_actividad_carrera',
                    COMPANY_PRACTITIONER_ROWS,
                  )
                }
                className="inline-flex items-center gap-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white text-[12.5px] font-normal px-3 py-1.5 rounded-[4px] cursor-pointer transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                <span>Descargar Excel</span>
              </button>
            </div>
          </section>

          {/* Card: Catálogo de empresas (callout-success) */}
          <section className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#28a745] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-4 py-3">
            <div className="flex items-center gap-1.5 mb-2.5">
              <AlertTriangle className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[13px] font-normal text-[#212529]">
                Catálogo de empresas
              </h2>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() =>
                  downloadExcelCsv('empresa_carrera', COMPANY_DIRECTORY_ROWS)
                }
                className="inline-flex items-center gap-1.5 bg-[#28a745] hover:bg-[#218838] text-white text-[12.5px] font-normal px-3 py-1.5 rounded-[4px] cursor-pointer transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                <span>Descargar Excel</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
