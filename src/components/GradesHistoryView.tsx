import React, { useState } from 'react';
import { BookOpen, Calendar, Layers, List, RotateCw } from 'lucide-react';
import {
  CURRENT_GRADES_TABLE,
  HISTORY_TERM_LABEL,
} from '../data/grades';

function getGradeBadgeColor(score: number): string {
  if (score === 0) return 'bg-[#6c757d]';
  if (score >= 70) return 'bg-[#28a745]';
  return 'bg-[#dc3545]';
}

export const GradesHistoryView: React.FC = () => {
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAllRows = () => {
    const allOpen = CURRENT_GRADES_TABLE.every((s) => Boolean(expandedRows[s.id]));
    const nextState: Record<string, boolean> = {};
    CURRENT_GRADES_TABLE.forEach((s) => {
      nextState[s.id] = !allOpen;
    });
    setExpandedRows(nextState);
  };

  return (
    <div className="pb-8">
      {/* Page Title Strip */}
      <div className="bg-white border-b border-[#dee2e6] px-4 sm:px-5 py-3 flex items-center gap-2">
        <BookOpen className="w-[17px] h-[17px] text-[#212529] shrink-0" />
        <h1 className="text-[18px] font-normal text-[#212529] leading-snug">
          Historial de calificaciones
        </h1>
      </div>

      {/* Main Content Container */}
      <div className="px-3 sm:px-4 pt-3">
        <section className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Desktop Blue Term Header + Table */}
          <div className="hidden md:block">
            <div className="bg-[#007bff] text-white px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar className="w-[15px] h-[15px] shrink-0" />
                <h2 className="text-[14.5px] font-bold tracking-[-0.01em]">
                  {HISTORY_TERM_LABEL}
                </h2>
              </div>
              <button
                type="button"
                onClick={toggleAllRows}
                className="text-[12px] text-white/95 hover:text-white hover:underline font-medium cursor-pointer"
              >
                Toca &ldquo;Detalle&rdquo; para ver U/RU
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left min-w-[740px]">
                <thead>
                  <tr className="bg-[#f8f9fa] border-b border-[#dee2e6] text-[12px] font-bold text-[#212529]">
                    <th className="py-2.5 px-3.5 w-[130px]">Clave</th>
                    <th className="py-2.5 px-3">Materia</th>
                    <th className="py-2.5 px-3 text-center w-[100px]">Créditos</th>
                    <th className="py-2.5 px-3 text-center w-[90px]">Final</th>
                    <th className="py-2.5 px-3 text-center w-[90px]">Extra</th>
                    <th className="py-2.5 px-3 text-center w-[110px]">Estatus</th>
                    <th className="py-2.5 px-3 text-center w-[105px]">Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {CURRENT_GRADES_TABLE.map((subject) => {
                    const isExpanded = Boolean(expandedRows[subject.id]);
                    return (
                      <React.Fragment key={subject.id}>
                        <tr className="border-b border-[#eceff1] hover:bg-[#f8f9fa]/70 transition-colors">
                          <td className="py-2.5 px-3.5 align-middle text-[12px] font-bold text-[#212529] font-mono-tabular whitespace-nowrap">
                            {subject.clave}
                          </td>
                          <td className="py-2.5 px-3 align-middle">
                            <div className="text-[12.5px] font-bold text-[#212529] leading-tight">
                              {subject.name}
                            </div>
                            <div className="text-[11px] text-[#6c757d] mt-0.5 font-mono-tabular">
                              [ {subject.unidadesCount} U ]
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-center align-middle text-[12px] font-bold text-[#212529] font-mono-tabular">
                            {subject.creditos}
                          </td>
                          <td className="py-2.5 px-3 text-center align-middle">
                            <span
                              className={`inline-block min-w-[34px] rounded-full px-2.5 py-[2px] text-[11px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                                subject.finalGrade
                              )}`}
                            >
                              {subject.finalGrade}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center align-middle">
                            <span className="inline-block min-w-[34px] rounded-full px-2.5 py-[2px] text-[11px] font-bold text-white bg-[#6c757d] font-mono-tabular">
                              {subject.extraGrade}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center align-middle">
                            <span className="inline-block rounded-full bg-[#6c757d] text-white text-[10.5px] font-bold px-3 py-[2px] whitespace-nowrap">
                              {subject.estatus}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center align-middle">
                            <button
                              type="button"
                              onClick={() => toggleRow(subject.id)}
                              aria-expanded={isExpanded}
                              className={`inline-flex items-center gap-1 rounded-[3px] border border-[#007bff] px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                isExpanded
                                  ? 'bg-[#007bff] text-white'
                                  : 'bg-white text-[#007bff] hover:bg-[#007bff] hover:text-white'
                              }`}
                            >
                              <List className="w-3.5 h-3.5 shrink-0" />
                              <span>Detalle</span>
                            </button>
                          </td>
                        </tr>

                        {/* Expandable U / RU Grade Breakdown Drawer */}
                        {isExpanded && (
                          <tr className="bg-[#f8f9fa] border-b border-[#dee2e6]">
                            <td colSpan={7} className="p-3 sm:px-4 sm:py-3">
                              <div className="bg-white border border-[#dee2e6] rounded-[4px] p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                                  {/* Unidades (U) */}
                                  <div>
                                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#212529] mb-2">
                                      <Layers className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                                      <span>Unidades (U)</span>
                                    </div>
                                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                      {subject.unitsU.map((score, idx) => (
                                        <div
                                          key={`hist-u-${subject.id}-${idx + 1}`}
                                          className="border border-[#dee2e6] rounded-[4px] bg-white py-1.5 px-2 text-center"
                                        >
                                          <div className="text-[10.5px] font-bold text-[#495057] mb-1">
                                            U{idx + 1}
                                          </div>
                                          <span
                                            className={`inline-block min-w-[38px] rounded-full px-2.5 py-[1px] text-[11px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                                              score
                                            )}`}
                                          >
                                            {score}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Recuperación (RU) */}
                                  <div>
                                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#212529] mb-2">
                                      <RotateCw className="w-3.5 h-3.5 text-[#dc3545] shrink-0" />
                                      <span>Recuperación (RU)</span>
                                    </div>
                                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                      {subject.unitsRU.map((score, idx) => (
                                        <div
                                          key={`hist-ru-${subject.id}-${idx + 1}`}
                                          className="border border-[#dee2e6] rounded-[4px] bg-white py-1.5 px-2 text-center"
                                        >
                                          <div className="text-[10.5px] font-bold text-[#495057] mb-1">
                                            RU{idx + 1}
                                          </div>
                                          <span
                                            className={`inline-block min-w-[38px] rounded-full px-2.5 py-[1px] text-[11px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                                              score
                                            )}`}
                                          >
                                            {score}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Cards (< md) */}
          <div className="md:hidden p-3 space-y-3 bg-white">
            {/* Rounded Blue Banner */}
            <div className="bg-gradient-to-r from-[#007bff] to-[#0d6efd] text-white px-3.5 py-2.5 rounded-[8px] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Calendar className="w-4 h-4 shrink-0" />
                <h2 className="text-[14px] font-bold truncate">
                  {HISTORY_TERM_LABEL}
                </h2>
              </div>
              <button
                type="button"
                onClick={toggleAllRows}
                className="text-[11.5px] text-white/95 hover:underline font-medium cursor-pointer shrink-0"
              >
                Toca &ldquo;Detalle&rdquo; para ver U/RU
              </button>
            </div>

            {CURRENT_GRADES_TABLE.map((subject) => {
              const isExpanded = Boolean(expandedRows[subject.id]);
              return (
                <div key={`mob-hist-${subject.id}`} className="space-y-2.5">
                  <div className="border border-[#dee2e6] rounded-[10px] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#6c757d]">Clave</span>
                      <span className="font-bold text-[#212529] font-mono-tabular">
                        {subject.clave}
                      </span>
                    </div>

                    <div className="py-0.5">
                      <p className="text-[11.5px] font-semibold text-[#6c757d]">
                        Materia
                      </p>
                      <p className="text-[13.5px] font-bold text-[#212529] leading-snug mt-0.5">
                        {subject.name}
                      </p>
                      <p className="text-[11px] text-[#6c757d] mt-1 font-mono-tabular">
                        [ {subject.unidadesCount} U ]
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#6c757d]">Créditos</span>
                      <span className="font-bold text-[#212529] font-mono-tabular">
                        {subject.creditos}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#6c757d]">Final</span>
                      <span
                        className={`inline-block min-w-[44px] text-center rounded-full px-3 py-[2px] text-[11.5px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                          subject.finalGrade
                        )}`}
                      >
                        {subject.finalGrade}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#6c757d]">Extra</span>
                      <span className="inline-block min-w-[44px] text-center rounded-full px-3 py-[2px] text-[11.5px] font-bold text-white bg-[#6c757d] font-mono-tabular">
                        {subject.extraGrade}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#6c757d]">Estatus</span>
                      <span className="inline-block rounded-full bg-[#6c757d] text-white text-[11px] font-bold px-3 py-[2px]">
                        {subject.estatus}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px] pt-0.5">
                      <span className="font-semibold text-[#6c757d]">Detalle</span>
                      <button
                        type="button"
                        onClick={() => toggleRow(subject.id)}
                        aria-expanded={isExpanded}
                        className={`inline-flex items-center gap-1.5 rounded-[4px] border border-[#007bff] px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                          isExpanded
                            ? 'bg-[#007bff] text-white'
                            : 'bg-white text-[#007bff] hover:bg-[#007bff] hover:text-white'
                        }`}
                      >
                        <List className="w-3.5 h-3.5 shrink-0" />
                        <span>Detalle</span>
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border border-[#dee2e6] rounded-[10px] bg-white p-3 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                      <div>
                        <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] mb-2">
                          <Layers className="w-4 h-4 text-[#007bff] shrink-0" />
                          <span>Unidades (U)</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {subject.unitsU.map((score, idx) => (
                            <div
                              key={`mob-hist-u-${subject.id}-${idx + 1}`}
                              className="border border-[#eceff1] rounded-[6px] bg-white py-2 px-1.5 text-center"
                            >
                              <div className="text-[11px] font-bold text-[#495057] mb-1">
                                U{idx + 1}
                              </div>
                              <span
                                className={`inline-block min-w-[44px] rounded-full px-2.5 py-[2px] text-[11.5px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                                  score
                                )}`}
                              >
                                {score}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] mb-2">
                          <RotateCw className="w-4 h-4 text-[#dc3545] shrink-0" />
                          <span>Recuperación (RU)</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {subject.unitsRU.map((score, idx) => (
                            <div
                              key={`mob-hist-ru-${subject.id}-${idx + 1}`}
                              className="border border-[#eceff1] rounded-[6px] bg-white py-2 px-1.5 text-center"
                            >
                              <div className="text-[11px] font-bold text-[#495057] mb-1">
                                RU{idx + 1}
                              </div>
                              <span
                                className={`inline-block min-w-[44px] rounded-full px-2.5 py-[2px] text-[11.5px] font-bold text-white font-mono-tabular ${getGradeBadgeColor(
                                  score
                                )}`}
                              >
                                {score}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
