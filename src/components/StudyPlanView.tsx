import React, { useState } from 'react';
import { AlignJustify, HelpCircle, Layers } from 'lucide-react';
import { STUDY_PLAN_TERMS } from '../data/studyPlan';

export const StudyPlanView: React.FC = () => {
  const [openTerm, setOpenTerm] = useState<number | null>(1);

  const toggleTerm = (termNumber: number) => {
    setOpenTerm((prev) => (prev === termNumber ? null : termNumber));
  };

  return (
    <div className="pb-8">
      {/* Page Title Strip */}
      <section className="mx-3 mt-3 rounded-[4px] border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] sm:mx-0 sm:mt-0 sm:rounded-none sm:border-x-0 sm:border-t-0 sm:border-l-0 bg-white sm:border-b sm:border-[#dee2e6] px-4 sm:px-5 py-3.5">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-[17px] h-[17px] text-[#212529] shrink-0" />
          <h1 className="text-[17px] font-bold text-[#212529] leading-snug">
            Plan de estudios
          </h1>
        </div>
        <p className="text-[12.5px] text-[#6c757d] mt-0.5">
          Selecciona un cuatrimestre para ver tu avance académico, calificaciones y estatus de materias.
        </p>
      </section>

      {/* Main Card: Tira del Plan de Estudios */}
      <div className="px-3 sm:px-4 pt-3">
        <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Card Header */}
          <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <AlignJustify className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14.5px] font-normal text-[#212529]">
                Tira del Plan de Estudios
              </h2>
            </div>
            <span className="text-[11px] text-[#6c757d]">
              Accordion por cuatrimestre · avance por materia (sin penalizar recursadas)
            </span>
          </div>

          {/* 10 Cuatrimestres Accordion List */}
          <div className="p-3.5 sm:p-4 space-y-2.5">
            {STUDY_PLAN_TERMS.map((term) => {
              const isOpen = openTerm === term.termNumber;
              const totalSubjects = term.subjects.length;

              return (
                <article
                  key={term.termNumber}
                  className="border border-[#dee2e6] rounded-[4px] bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                >
                  {/* Accordion Toggle Header */}
                  <button
                    type="button"
                    onClick={() => toggleTerm(term.termNumber)}
                    aria-expanded={isOpen}
                    className="w-full px-3.5 py-2.5 text-left hover:bg-[#f8f9fa] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                        <span className="text-[13px] font-bold text-[#007bff]">
                          {term.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-block rounded-[3px] bg-[#28a745] text-white text-[10px] font-bold px-1.5 py-[2px] font-mono-tabular">
                          Aprob: {term.approvedCount}
                        </span>
                        <span className="inline-block rounded-[3px] bg-[#dc3545] text-white text-[10px] font-bold px-1.5 py-[2px] font-mono-tabular">
                          Repro: {term.failedCount}
                        </span>
                        <span className="inline-block rounded-[3px] bg-[#343a40] text-white text-[10px] font-bold px-1.5 py-[2px] font-mono-tabular">
                          Pend: {term.pendingCount}
                        </span>
                        <span className="text-[11px] text-[#6c757d] font-mono-tabular ml-1">
                          Avance: {term.progressPercent}% ({term.approvedCount}/{totalSubjects})
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2 h-[5px] w-full rounded-full bg-[#e9ecef] overflow-hidden">
                      <div
                        className="h-full bg-[#28a745] transition-all duration-200"
                        style={{ width: `${term.progressPercent}%` }}
                      />
                    </div>
                  </button>

                  {/* Expanded Subjects Table */}
                  {isOpen && (
                    <div className="border-t border-[#dee2e6]">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left min-w-[460px] md:min-w-[680px]">
                          <thead>
                            <tr className="bg-[#e9ecef]/75 border-b border-[#dee2e6] text-[11px] sm:text-[11.5px] font-bold text-[#212529]">
                              <th className="py-2 px-2.5 sm:px-3.5">Materia</th>
                              <th className="py-2 px-2 sm:px-3 text-center w-[85px] sm:w-[110px]">Clave</th>
                              <th className="py-2 px-2 sm:px-3 text-center w-[70px] sm:w-[95px]">Créditos</th>
                              <th className="py-2 px-1.5 sm:px-3 text-center w-[55px] sm:w-[80px]">Final</th>
                              <th className="py-2 px-1.5 sm:px-3 text-center w-[55px] sm:w-[80px]">Extra</th>
                              <th className="py-2 px-2 sm:px-3 text-center w-[85px] sm:w-[105px]">Estado</th>
                            </tr>
                          </thead>
                          <tbody>
                            {term.subjects.map((subj, idx) => (
                              <tr
                                key={`${term.termNumber}-${subj.clave}-${idx}`}
                                className="border-b border-[#eceff1] hover:bg-[#f8f9fa] transition-colors text-[11.5px] sm:text-[12px]"
                              >
                                <td className="py-2 px-2.5 sm:px-3.5 font-bold text-[#212529]">
                                  {subj.name}
                                </td>
                                <td className="py-2 px-2 sm:px-3 text-center text-[#495057] font-mono-tabular">
                                  {subj.clave}
                                </td>
                                <td className="py-2 px-2 sm:px-3 text-center text-[#495057] font-mono-tabular">
                                  {subj.creditos}
                                </td>
                                <td className="py-2 px-1.5 sm:px-3 text-center text-[#6c757d] font-mono-tabular">
                                  {subj.final}
                                </td>
                                <td className="py-2 px-1.5 sm:px-3 text-center text-[#6c757d] font-mono-tabular">
                                  {subj.extra}
                                </td>
                                <td className="py-2 px-2 sm:px-3 text-center">
                                  <span className="inline-block rounded-[3px] bg-[#6c757d] text-white text-[10px] font-bold px-2 py-[2px] whitespace-nowrap">
                                    {subj.estado}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="px-3.5 py-2 bg-white text-[10.5px] text-[#6c757d]">
                        * El avance y contadores se calculan por{' '}
                        <strong className="font-bold text-[#495057]">materia única</strong>. Si una materia fue recursada y luego aprobada, cuenta como aprobada.
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
