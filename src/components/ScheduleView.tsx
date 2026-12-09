import React from 'react';
import {
  Award,
  Calendar,
  CalendarDays,
  Clock,
  List,
  MapPin,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  DayKey,
  ENROLLED_SUBJECTS,
  SCHEDULE_GROUP_LABEL,
  SCHEDULE_TERM_LABEL,
  SCHEDULE_TOTAL_CREDITS,
  WEEKLY_SCHEDULE_ROWS,
} from '../data/schedule';

const DAYS: { key: DayKey; label: string }[] = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábado' },
];

export const ScheduleView: React.FC = () => {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#212529] shrink-0" />
            <h1 className="text-[14.5px] font-normal text-[#212529]">
              Horario del Alumno
            </h1>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#17a2b8] text-white text-[10.5px] font-bold px-2 py-[3px] whitespace-nowrap">
              <Calendar className="w-3 h-3 shrink-0" />
              <span>{SCHEDULE_TERM_LABEL}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[10.5px] font-bold px-2 py-[3px] whitespace-nowrap">
              <Users className="w-3 h-3 shrink-0" />
              <span>{SCHEDULE_GROUP_LABEL}</span>
            </span>
          </div>
        </div>

        {/* Weekly Grid Table */}
        <div className="p-3.5 space-y-5">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-[#dee2e6] text-left min-w-[960px]">
              <thead>
                <tr className="bg-[#f4f6f9] border-b border-[#dee2e6] text-[12px] font-bold text-[#212529]">
                  <th className="py-2 px-2.5 border-r border-[#dee2e6] text-center w-[108px]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#495057]" />
                      <span>Hora</span>
                    </span>
                  </th>
                  {DAYS.map((day) => (
                    <th
                      key={day.key}
                      className="py-2 px-3 border-r border-[#dee2e6] last:border-r-0 text-center"
                    >
                      {day.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEEKLY_SCHEDULE_ROWS.map((row) => (
                  <tr
                    key={row.hour}
                    className="border-b border-[#dee2e6] last:border-b-0 hover:bg-[#fafbfc]"
                  >
                    <td className="py-2 px-2 border-r border-[#dee2e6] text-center align-middle text-[11px] font-bold text-[#212529] font-mono-tabular whitespace-nowrap bg-[#fcfcfd]">
                      {row.hour}
                    </td>
                    {DAYS.map((day) => {
                      const cell = row.slots[day.key];
                      return (
                        <td
                          key={`${row.hour}-${day.key}`}
                          className="py-2 px-2.5 border-r border-[#dee2e6] last:border-r-0 align-top"
                        >
                          {cell ? (
                            <div className="space-y-0.5 leading-tight">
                              <div className="text-[11.5px] font-bold text-[#212529]">
                                {cell.subject}
                              </div>
                              <div className="flex items-center gap-1 text-[10px] text-[#6c757d]">
                                <MapPin className="w-2.5 h-2.5 text-[#495057] shrink-0" />
                                <span>{cell.room}</span>
                              </div>
                              <div className="flex items-center gap-1 text-[9.5px] text-[#6c757d] uppercase">
                                <UserCheck className="w-2.5 h-2.5 text-[#007bff] shrink-0" />
                                <span className="truncate max-w-[170px]" title={cell.teacher}>
                                  {cell.teacher}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11.5px] text-[#adb5bd]">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Enrolled Subjects Section */}
          <div>
            <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
              <h2 className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#007bff]">
                <List className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                <span>Materias inscritas</span>
              </h2>
              <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#343a40] text-white text-[10.5px] font-bold px-2 py-[2px] font-mono-tabular">
                <Award className="w-3 h-3 shrink-0" />
                <span>{SCHEDULE_TOTAL_CREDITS}</span>
              </span>
            </div>

            <div className="overflow-x-auto border border-[#dee2e6] rounded-[4px]">
              <table className="w-full border-collapse text-left min-w-[720px]">
                <thead>
                  <tr className="bg-[#f4f6f9] border-b border-[#dee2e6] text-[11.5px] font-bold text-[#212529]">
                    <th className="py-2 px-3 text-center w-[70px]">Grupo</th>
                    <th className="py-2 px-3 text-center w-[110px]">Clave</th>
                    <th className="py-2 px-3">Materia</th>
                    <th className="py-2 px-3 text-center w-[95px]">Créditos</th>
                    <th className="py-2 px-3">Docente</th>
                  </tr>
                </thead>
                <tbody>
                  {ENROLLED_SUBJECTS.map((item, index) => (
                    <tr
                      key={item.clave}
                      className={`border-b border-[#eceff1] last:border-b-0 text-[12px] ${
                        index % 2 === 1 ? 'bg-[#f8f9fa]' : 'bg-white'
                      } hover:bg-[#eef5ff]/50 transition-colors`}
                    >
                      <td className="py-2 px-3 text-center align-middle">
                        <span className="inline-block rounded-[3px] bg-[#28a745] text-white text-[10px] font-bold px-1.5 py-[1px] font-mono-tabular">
                          {item.grupo}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center align-middle">
                        <span className="inline-block rounded-[3px] bg-[#17a2b8] text-white text-[10px] font-bold px-2 py-[2px] font-mono-tabular whitespace-nowrap">
                          {item.clave}
                        </span>
                      </td>
                      <td className="py-2 px-3 align-middle text-[#212529]">
                        {item.materia}
                      </td>
                      <td className="py-2 px-3 text-center align-middle font-bold text-[#212529] font-mono-tabular">
                        {item.creditos}
                      </td>
                      <td className="py-2 px-3 align-middle text-[11px] text-[#495057] uppercase">
                        <span className="inline-flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                          <span>{item.docente}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
