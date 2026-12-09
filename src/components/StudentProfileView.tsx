import React, { useState } from 'react';
import {
  ArrowUpDown,
  Battery,
  BookOpen,
  Cake,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Glasses,
  IdCard,
  Layers,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { SectionId, STUDENT_PROFILE } from '../data/navigation';

interface StudentProfileViewProps {
  onSelectSection: (section: SectionId) => void;
}

export const StudentProfileView: React.FC<StudentProfileViewProps> = ({
  onSelectSection,
}) => {
  const [cardFlipped, setCardFlipped] = useState(false);

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
          <IdCard className="w-4 h-4 text-[#212529] shrink-0" />
          <h1 className="text-[15px] font-normal text-[#212529]">
            Ficha Informativa del Alumno
          </h1>
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-5">
          {/* Student Header Summary */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-4 border-b border-[#dee2e6]">
            <div className="flex flex-col items-center shrink-0 sm:pl-6">
              <div className="w-[78px] h-[78px] rounded-full overflow-hidden border border-[#dee2e6] shadow-sm bg-[#f8f9fa]">
                <img
                  src="/assets/aistudio/Foto_perfil_7f0ee35f.jpeg"
                  alt={`Foto de ${STUDENT_PROFILE.fullName}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <button
                type="button"
                onClick={() => onSelectSection('foto-perfil')}
                className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] text-[#007bff] hover:underline cursor-pointer"
              >
                <ExternalLink className="w-2.5 h-2.5" />
                <span>ver foto</span>
              </button>
              <span className="mt-1 inline-block rounded-[3px] bg-[#28a745] text-white text-[10px] font-bold px-2 py-[1px]">
                {STUDENT_PROFILE.status}
              </span>
            </div>

            <div className="text-center sm:text-left space-y-0.5 pt-1">
              <h2 className="text-[19px] font-normal text-[#212529]">
                Nucamendi Cervantes Alex Alan
              </h2>
              <p className="text-[12.5px] text-[#495057]">
                Matrícula:{' '}
                <strong className="font-bold text-[#212529] font-mono-tabular">
                  {STUDENT_PROFILE.matricula}
                </strong>
              </p>
              <p className="text-[12.5px] text-[#495057]">
                Correo institucional:{' '}
                <strong className="font-bold text-[#212529]">
                  [ {STUDENT_PROFILE.email} ]
                </strong>
              </p>
              <p className="text-[12.5px] text-[#495057]">
                Carrera:{' '}
                <strong className="font-bold text-[#212529]">
                  {STUDENT_PROFILE.program}
                </strong>
              </p>
              <div className="pt-1">
                <span className="inline-block rounded-[3px] bg-[#007bff] text-white text-[10px] font-bold px-2 py-[2px] font-mono-tabular">
                  0.00 Promedio general
                </span>
              </div>
            </div>
          </div>

          {/* Datos Académicos */}
          <div>
            <h3 className="flex items-center gap-1.5 text-[13.5px] font-medium text-[#007bff] mb-2.5">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Datos Académicos</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Plan de estudios */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#17a2b8] text-white flex items-center justify-center shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Plan de estudios</p>
                  <p className="text-[14px] font-bold text-[#212529]">NME LIP 2024</p>
                </div>
              </div>

              {/* Periodo actual */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#28a745] text-white flex items-center justify-center shrink-0">
                  <ArrowUpDown className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Periodo actual</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">1</p>
                </div>
              </div>

              {/* Creditos generales */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#007bff] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">
                    Creditos generales de la carrera:
                  </p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">
                    337.48
                  </p>
                </div>
              </div>

              {/* Creditos actuales */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#dc3545] text-white flex items-center justify-center shrink-0">
                  <Battery className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Creditos actuales:</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">
                    0.00 <span className="font-normal text-[#495057]">[0.00%]</span>
                  </p>
                </div>
              </div>

              {/* Total Materias */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#007bff] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Total Materias</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">58</p>
                </div>
              </div>

              {/* Materias Aprobadas */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#28a745] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Materias Aprobadas</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">0</p>
                </div>
              </div>

              {/* Materias Reprobadas */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#dc3545] text-white flex items-center justify-center shrink-0">
                  <XCircle className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Materias Reprobadas</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">0</p>
                </div>
              </div>

              {/* Materias Pendientes */}
              <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-2 flex items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-[4px] bg-[#ffc107] text-[#212529] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-[#495057] truncate">Materias Pendientes</p>
                  <p className="text-[14px] font-bold text-[#212529] font-mono-tabular">58</p>
                </div>
              </div>
            </div>
          </div>

          {/* Datos Personales */}
          <div className="pt-3 border-t border-[#dee2e6]">
            <h3 className="flex items-center gap-1.5 text-[13.5px] font-medium text-[#007bff] mb-3">
              <IdCard className="w-3.5 h-3.5 shrink-0" />
              <span>Datos Personales</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2.5 text-[12.5px] pb-3.5">
              {/* Col 1 */}
              <div className="space-y-2">
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Mail className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                    <span>Correo</span>
                  </span>
                  <span className="text-[#495057] break-all">
                    nucamendicervantesalex15@gmail.com
                  </span>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Users className="w-3.5 h-3.5 text-[#343a40] shrink-0" />
                    <span>Sexo</span>
                  </span>
                  <span className="text-[#495057]">Hombre</span>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Glasses className="w-3.5 h-3.5 text-[#dc3545] shrink-0" />
                    <span>Edad</span>
                  </span>
                  <span className="text-[#495057]">21 Años</span>
                </div>
              </div>

              {/* Col 2 */}
              <div className="space-y-2">
                <div className="grid grid-cols-[100px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Phone className="w-3.5 h-3.5 text-[#28a745] shrink-0" />
                    <span>Teléfono</span>
                  </span>
                  <span className="text-[#495057] font-mono-tabular">9611983016</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Cake className="w-3.5 h-3.5 text-[#ffc107] shrink-0" />
                    <span>Fecha Nac.</span>
                  </span>
                  <span className="text-[#495057] font-mono-tabular">2005-07-04</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <IdCard className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                    <span>CURP</span>
                  </span>
                  <span className="text-[#495057] font-mono-tabular">
                    {STUDENT_PROFILE.curp}
                  </span>
                </div>
              </div>

              {/* Col 3 */}
              <div className="space-y-2">
                <div className="grid grid-cols-[115px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Users className="w-3.5 h-3.5 text-[#28a745] shrink-0" />
                    <span>Tutor Familiar</span>
                  </span>
                  <span className="text-[#495057]">Alexis Nucamendi Pérez</span>
                </div>
                <div className="grid grid-cols-[115px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Phone className="w-3.5 h-3.5 text-[#ffc107] shrink-0" />
                    <span>Telefono.</span>
                  </span>
                  <span className="text-[#495057] font-mono-tabular">9612715600</span>
                </div>
                <div className="grid grid-cols-[115px_1fr] items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#212529]">
                    <Mail className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                    <span>Correo tutor</span>
                  </span>
                  <span className="text-[#495057] break-all">
                    cervantesalansito@gmail.com
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Tutor Strip */}
            <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]">
              <p className="flex items-center gap-1.5 text-[#495057]">
                <UserCheck className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                <strong className="font-bold text-[#212529]">Tutor académico:</strong>
                <span>CARLOS ANTONIO MARQUEZ LEON</span>
              </p>
              <p className="flex items-center gap-1.5 text-[#495057]">
                <Mail className="w-3.5 h-3.5 text-[#007bff] shrink-0" />
                <strong className="font-bold text-[#212529]">Correo tutor académico:</strong>
                <span>cmarquez@itm.upchiapas.edu.mx</span>
              </p>
            </div>
          </div>

          {/* Credencial Virtual */}
          <div className="pt-4 border-t border-[#dee2e6]">
            <div className="max-w-[540px] mx-auto flex items-start justify-between gap-3 mb-4">
              <div className="flex-1 text-center sm:text-left sm:pl-14">
                <h3 className="inline-flex items-center gap-1.5 text-[16px] font-bold text-[#007bff]">
                  <IdCard className="w-4 h-4 shrink-0" />
                  <span>Credencial Virtual</span>
                </h3>
                <p className="text-[10.5px] text-[#6c757d]">
                  Presenta esta credencial en accesos o trámites internos.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCardFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1 border border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white text-[12px] px-2.5 py-1 rounded-[4px] cursor-pointer transition-colors shrink-0"
              >
                <RefreshCw className="w-3 h-3 shrink-0" />
                <span>Voltear</span>
              </button>
            </div>

            {/* Virtual ID Card */}
            <div className="max-w-[340px] mx-auto">
              {!cardFlipped ? (
                <div className="bg-white border border-[#dee2e6] rounded-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.09)] p-4">
                  {/* Card Top Bar */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#f0f0f0]">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-[#343a40] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                        UP
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold text-[#212529] leading-tight truncate">
                          Universidad Politécnica de Chiapas
                        </p>
                        <p className="text-[8.5px] text-[#6c757d]">
                          Credencial Virtual · SIAUP
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-[#eaf7ee] text-[#28a745] text-[9.5px] font-semibold px-2 py-[2px] rounded-full shrink-0">
                      <UserCheck className="w-2.5 h-2.5" />
                      <span>Activa</span>
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="grid grid-cols-12 gap-2.5 pt-3 items-start">
                    {/* Left Photo */}
                    <div className="col-span-3 flex flex-col items-center">
                      <div className="w-[54px] h-[54px] rounded-full overflow-hidden border border-[#dee2e6]">
                        <img
                          src="/assets/aistudio/Foto_perfil_7f0ee35f.jpeg"
                          alt={STUDENT_PROFILE.fullName}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <span className="mt-2.5 inline-block bg-[#28a745] text-white text-[8px] font-bold px-2 py-[2px] rounded-full uppercase">
                        INSCRITO
                      </span>
                    </div>

                    {/* Middle Fields */}
                    <div className="col-span-5 space-y-1.5 min-w-0">
                      <div>
                        <p className="text-[10.5px] font-bold text-[#212529] leading-tight">
                          Nucamendi Cervantes Alex Alan
                        </p>
                        <p className="text-[9px] text-[#6c757d] font-mono-tabular">
                          Matrícula:{' '}
                          <strong className="text-[#212529]">
                            {STUDENT_PROFILE.matricula}
                          </strong>
                        </p>
                      </div>

                      <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1">
                        <p className="text-[7.5px] text-[#6c757d]">Carrera</p>
                        <p className="text-[9px] font-bold text-[#212529] leading-tight">
                          {STUDENT_PROFILE.program}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1">
                          <p className="text-[7.5px] text-[#6c757d]">Periodo actual</p>
                          <p className="text-[9.5px] font-bold text-[#212529] font-mono-tabular">
                            1
                          </p>
                        </div>
                        <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1">
                          <p className="text-[7.5px] text-[#6c757d]">Tipo</p>
                          <p className="text-[9.5px] font-bold text-[#212529]">
                            Alumno
                          </p>
                        </div>
                      </div>

                      <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1 w-2/3">
                        <p className="text-[7.5px] text-[#6c757d]">Vigencia</p>
                        <p className="text-[9.5px] font-bold text-[#212529] font-mono-tabular">
                          2029-12-31
                        </p>
                      </div>
                    </div>

                    {/* Right QR */}
                    <div className="col-span-4 flex flex-col items-center text-center">
                      <div className="p-1 border border-[#dee2e6] rounded-[4px] bg-white">
                        <img
                          src="/assets/aistudio/img_19_09539b49.png"
                          alt="QR Credencial Virtual"
                          className="w-full max-w-[78px] aspect-square block"
                        />
                      </div>
                      <p className="text-[8px] text-[#6c757d] mt-1 leading-tight">
                        Escanea para verificar validez en sistema
                      </p>
                      <p className="text-[7.5px] text-[#6c757d] mt-1 inline-flex items-start gap-0.5 leading-tight">
                        <ShieldCheck className="w-2.5 h-2.5 text-[#6c757d] shrink-0 mt-0.5" />
                        <span>Credencial digital verificable mediante QR.</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-[#dee2e6] rounded-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.09)] p-4 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-2">
                    <p className="text-[11px] font-bold text-[#007bff]">
                      Reverso · Credencial Institucional
                    </p>
                    <img
                      src="/assets/aistudio/img_22_edc11bf9.png"
                      alt="Escudo UP Chiapas"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[9.5px]">
                    <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1.5">
                      <p className="text-[#6c757d]">CURP</p>
                      <p className="font-bold text-[#212529] font-mono-tabular">
                        {STUDENT_PROFILE.curp}
                      </p>
                    </div>
                    <div className="border border-[#eef0f2] rounded-[4px] px-2 py-1.5">
                      <p className="text-[#6c757d]">Tipo de Sangre</p>
                      <p className="font-bold text-[#dc3545]">AB-</p>
                    </div>
                    <div className="col-span-2 border border-[#eef0f2] rounded-[4px] px-2 py-1.5">
                      <p className="text-[#6c757d]">Contacto de Emergencia</p>
                      <p className="font-bold text-[#212529]">
                        Ana Yiber Cervantes Toalá · 9611290728
                      </p>
                    </div>
                  </div>
                  <p className="text-[8.5px] text-[#6c757d] text-center pt-1 leading-snug">
                    Carretera Tuxtla Gutiérrez - Portillo Zaragoza km 21+500, Colonia Las Brisas, Suchiapa, Chiapas, C.P. 29150.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
