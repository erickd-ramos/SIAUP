import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  HelpCircle,
  Home,
  List,
  Save,
  UserCheck,
} from 'lucide-react';
import {
  SELF_EVAL_OPTIONS,
  SELF_EVAL_QUESTIONS,
  SERVICES_EVAL_OPTIONS,
  SERVICES_EVAL_SECTIONS,
  TEACHER_ASPECTS_CHECKBOXES,
  TEACHER_EVAL_OPTIONS,
  TEACHER_EVAL_SECTIONS,
  getTeacherInitials,
} from '../data/evaluations';

interface TeacherEvalItem {
  id: string;
  teacher: string;
  subject: string;
  grupo: number;
  completed: boolean;
}

interface SelfEvalItem {
  id: string;
  subject: string;
  teacher: string;
  grupo: number;
  completed: boolean;
}

type PendingTarget =
  | { kind: 'docente'; item: TeacherEvalItem }
  | { kind: 'autoevaluacion'; item: SelfEvalItem }
  | { kind: 'servicios' };

type ActiveScreen =
  | { mode: 'dashboard' }
  | { mode: 'docente'; item: TeacherEvalItem }
  | { mode: 'autoevaluacion'; item: SelfEvalItem }
  | { mode: 'servicios' };

type SwalAlertState =
  | { type: 'already_done' }
  | { type: 'confirm_start'; target: PendingTarget }
  | { type: 'missing_questions' }
  | { type: 'saved_success'; message: string };

const INITIAL_TEACHER_EVALS: TeacherEvalItem[] = [
  {
    id: 'doc-chd',
    teacher: 'ORANTES FLORES HARVEY DE JESUS',
    subject: 'Comunicacion y Habilidades Digitales',
    grupo: 1,
    completed: true,
  },
  {
    id: 'doc-dhv',
    teacher: 'LOPEZ GALVEZ JAQUELINE',
    subject: 'Desarrollo Humano y Valores',
    grupo: 1,
    completed: false,
  },
  {
    id: 'doc-fma',
    teacher: 'MENDEZ MORENO JERONIMO',
    subject: 'Fundamentos Matematicos',
    grupo: 1,
    completed: false,
  },
  {
    id: 'doc-gex',
    teacher: 'MIRANDA COSS MA DE LOURDES',
    subject: 'Geologia de Exploracion',
    grupo: 1,
    completed: false,
  },
  {
    id: 'doc-ing1',
    teacher: 'RAMOS ESPINOSA JOSE GUSTAVO',
    subject: 'Ingles I',
    grupo: 1,
    completed: false,
  },
  {
    id: 'doc-iip',
    teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT',
    subject: 'Introduccion a Ingenieria Petrolera',
    grupo: 1,
    completed: false,
  },
  {
    id: 'doc-qba',
    teacher: 'BLANCO GONZALEZ CRISTINA',
    subject: 'Quimica Basica',
    grupo: 1,
    completed: false,
  },
];

const INITIAL_SELF_EVALS: SelfEvalItem[] = [
  {
    id: 'auto-chd',
    subject: 'Comunicacion y Habilidades Digitales',
    teacher: 'ORANTES FLORES HARVEY DE JESUS',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-dhv',
    subject: 'Desarrollo Humano y Valores',
    teacher: 'LOPEZ GALVEZ JAQUELINE',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-fma',
    subject: 'Fundamentos Matematicos',
    teacher: 'MENDEZ MORENO JERONIMO',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-gex',
    subject: 'Geologia de Exploracion',
    teacher: 'MIRANDA COSS MA DE LOURDES',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-ing1',
    subject: 'Ingles I',
    teacher: 'RAMOS ESPINOSA JOSE GUSTAVO',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-iip',
    subject: 'Introduccion a Ingenieria Petrolera',
    teacher: 'PENAGOS MACÍAS CINTHYA MONSERRAT',
    grupo: 1,
    completed: false,
  },
  {
    id: 'auto-qba',
    subject: 'Quimica Basica',
    teacher: 'BLANCO GONZALEZ CRISTINA',
    grupo: 1,
    completed: false,
  },
];

export const EvaluationsView: React.FC = () => {
  const [teacherEvals, setTeacherEvals] = useState<TeacherEvalItem[]>(INITIAL_TEACHER_EVALS);
  const [selfEvals, setSelfEvals] = useState<SelfEvalItem[]>(INITIAL_SELF_EVALS);
  const [servicesCompleted, setServicesCompleted] = useState<boolean>(false);

  const [screen, setScreen] = useState<ActiveScreen>({ mode: 'dashboard' });
  const [swalState, setSwalState] = useState<SwalAlertState | null>(null);

  // Teacher Evaluation form state
  const [teacherAnswers, setTeacherAnswers] = useState<Record<string, string>>({});
  const [teacherComment, setTeacherComment] = useState<string>('');
  const [teacherAspects, setTeacherAspects] = useState<Record<number, boolean>>({});

  // Self Evaluation form state
  const [selfAnswers, setSelfAnswers] = useState<Record<number, string>>({});

  // Services Evaluation form state
  const [servicesAnswers, setServicesAnswers] = useState<Record<string, string>>({});

  const teacherDoneCount = teacherEvals.filter((e) => e.completed).length;
  const selfDoneCount = selfEvals.filter((e) => e.completed).length;
  const servicesDoneCount = servicesCompleted ? 1 : 0;

  const totalCount = teacherEvals.length + selfEvals.length + 1;
  const completedTotal = teacherDoneCount + selfDoneCount + servicesDoneCount;
  const progressPct = Math.round((completedTotal / totalCount) * 100);

  const resetForms = () => {
    setTeacherAnswers({});
    setTeacherComment('');
    setTeacherAspects({});
    setSelfAnswers({});
    setServicesAnswers({});
  };

  const handleStartConfirmed = (target: PendingTarget) => {
    resetForms();
    setSwalState(null);
    if (target.kind === 'docente') {
      setScreen({ mode: 'docente', item: target.item });
    } else if (target.kind === 'autoevaluacion') {
      setScreen({ mode: 'autoevaluacion', item: target.item });
    } else {
      setScreen({ mode: 'servicios' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToDashboard = () => {
    setScreen({ mode: 'dashboard' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveTeacherEval = (e: React.FormEvent, item: TeacherEvalItem) => {
    e.preventDefault();
    const totalRequired = TEACHER_EVAL_SECTIONS.reduce(
      (sum, sec) => sum + sec.questions.length,
      0
    );
    const answeredCount = Object.keys(teacherAnswers).length;
    if (answeredCount < totalRequired) {
      setSwalState({ type: 'missing_questions' });
      return;
    }

    setTeacherEvals((prev) =>
      prev.map((t) => (t.id === item.id ? { ...t, completed: true } : t))
    );
    setScreen({ mode: 'dashboard' });
    setSwalState({
      type: 'saved_success',
      message: `La evaluación docente para ${item.teacher} fue guardada correctamente.`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveSelfEval = (e: React.FormEvent, item: SelfEvalItem) => {
    e.preventDefault();
    if (Object.keys(selfAnswers).length < SELF_EVAL_QUESTIONS.length) {
      setSwalState({ type: 'missing_questions' });
      return;
    }

    setSelfEvals((prev) =>
      prev.map((s) => (s.id === item.id ? { ...s, completed: true } : s))
    );
    setScreen({ mode: 'dashboard' });
    setSwalState({
      type: 'saved_success',
      message: `La autoevaluación de ${item.subject} fue guardada correctamente.`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveServicesEval = (e: React.FormEvent) => {
    e.preventDefault();
    const totalRequired = SERVICES_EVAL_SECTIONS.reduce(
      (sum, sec) => sum + sec.questions.length,
      0
    );
    if (Object.keys(servicesAnswers).length < totalRequired) {
      setSwalState({ type: 'missing_questions' });
      return;
    }

    setServicesCompleted(true);
    setScreen({ mode: 'dashboard' });
    setSwalState({
      type: 'saved_success',
      message: 'La evaluación de servicios fue guardada correctamente.',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8 space-y-4">
      {screen.mode === 'dashboard' && (
        <>
          {/* Section 1: Avance de evaluaciones */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <List className="w-4 h-4 text-[#212529] shrink-0" />
              <h1 className="text-[14px] font-normal text-[#212529]">
                Avance de evaluaciones periodo:{' '}
                <strong className="font-bold">[ Septiembre - Diciembre 2026 ]</strong>
              </h1>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between text-[12px] text-[#212529] mb-1.5">
                <span>
                  Has completado <strong className="font-bold">{completedTotal}</strong> de{' '}
                  <strong className="font-bold">{totalCount}</strong> evaluaciones
                </span>
                <strong className="font-bold font-mono-tabular">{progressPct}%</strong>
              </div>

              <div className="h-[13px] w-full rounded-[3px] bg-[#e9ecef] overflow-hidden mb-4">
                <div
                  className="h-full bg-[#28a745] flex items-center justify-center text-[9.5px] font-bold text-white transition-all duration-300 font-mono-tabular"
                  style={{ width: `${Math.max(progressPct, 4)}%` }}
                >
                  {progressPct}%
                </div>
              </div>

              {/* 3 Summary KPI Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="relative rounded-[4px] bg-[#007bff] text-white py-6 px-4 md:p-4 overflow-hidden shadow-xs text-center md:text-left">
                  <div className="relative z-10">
                    <div className="text-[30px] font-bold leading-none font-mono-tabular">
                      {teacherDoneCount}
                    </div>
                    <div className="text-[12.5px] mt-2.5 font-medium">
                      Evaluaciones docentes
                    </div>
                  </div>
                  <UserCheck
                    className="hidden md:block w-14 h-14 text-black/15 absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative rounded-[4px] bg-[#17a2b8] text-white py-6 px-4 md:p-4 overflow-hidden shadow-xs text-center md:text-left">
                  <div className="relative z-10">
                    <div className="text-[30px] font-bold leading-none font-mono-tabular">
                      {selfDoneCount}
                    </div>
                    <div className="text-[12.5px] mt-2.5 font-medium">
                      Autoevaluaciones
                    </div>
                  </div>
                  <GraduationCap
                    className="hidden md:block w-14 h-14 text-black/15 absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative rounded-[4px] bg-[#6c757d] text-white py-6 px-4 md:p-4 overflow-hidden shadow-xs text-center md:text-left">
                  <div className="relative z-10">
                    <div className="text-[30px] font-bold leading-none font-mono-tabular">
                      {servicesDoneCount}
                    </div>
                    <div className="text-[12.5px] mt-2.5 font-medium">
                      Evaluación de servicios
                    </div>
                  </div>
                  <ClipboardCheck
                    className="hidden md:block w-14 h-14 text-black/15 absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Evaluación Docente */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2 flex-wrap">
              <UserCheck className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14.5px] font-normal text-[#212529]">
                Evaluación Docente
              </h2>
              <span className="text-[11.5px] text-[#6c757d]">
                Haz click sobre un elemento para iniciar la evaluación
              </span>
            </div>

            <div className="p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3">
              {teacherEvals.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.completed
                      ? setSwalState({ type: 'already_done' })
                      : setSwalState({
                          type: 'confirm_start',
                          target: { kind: 'docente', item },
                        })
                  }
                  className={`border border-[#dee2e6] rounded-[4px] px-2 sm:px-3 py-3.5 sm:py-4 flex flex-col items-center text-center transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-[#f4f6f9] hover:bg-[#eceff4]'
                      : 'bg-white hover:border-[#007bff] hover:shadow-sm'
                  }`}
                >
                  <UserCheck
                    className={`w-5 h-5 ${
                      item.completed ? 'text-[#6c757d]' : 'text-[#dc3545]'
                    }`}
                  />
                  <span className="mt-2 text-[10.5px] font-semibold text-[#007bff] uppercase leading-tight">
                    {item.teacher}
                  </span>
                  <span className="mt-0.5 text-[10.5px] text-[#495057] leading-tight">
                    [ {item.subject} ]
                  </span>
                  <span className="mt-1.5 inline-block rounded-[3px] bg-[#17a2b8] text-white text-[9.5px] font-bold px-1.5 py-[1px]">
                    Grupo {item.grupo}
                  </span>

                  {item.completed ? (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[9.5px] font-bold px-2 py-[2px]">
                      <span>Evaluación realizada</span>
                      <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                    </span>
                  ) : (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-[3px] bg-[#ffc107] text-[#212529] text-[9.5px] font-bold px-2 py-[2px]">
                      <span>Pendiente de evaluar</span>
                      <HelpCircle className="w-2.5 h-2.5 shrink-0" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Section 3: Autoevaluación por materia */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2 flex-wrap">
              <GraduationCap className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14.5px] font-normal text-[#212529]">
                Autoevaluación por materia
              </h2>
              <span className="text-[11.5px] text-[#6c757d]">
                Haz click sobre un elemento para iniciar la evaluación
              </span>
            </div>

            <div className="p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3">
              {selfEvals.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.completed
                      ? setSwalState({ type: 'already_done' })
                      : setSwalState({
                          type: 'confirm_start',
                          target: { kind: 'autoevaluacion', item },
                        })
                  }
                  className={`border border-[#dee2e6] rounded-[4px] px-2 sm:px-3 py-3.5 sm:py-4 flex flex-col items-center text-center transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-[#f4f6f9] hover:bg-[#eceff4]'
                      : 'bg-white hover:border-[#007bff] hover:shadow-sm'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-white ${
                      item.completed ? 'bg-[#6c757d]' : 'bg-[#007bff]'
                    }`}
                  >
                    <UserCheck className="w-3 h-3" />
                  </div>
                  <span className="mt-2 text-[11px] font-semibold text-[#007bff] leading-tight">
                    {item.subject}
                  </span>
                  <span className="mt-1.5 inline-block rounded-[3px] bg-[#17a2b8] text-white text-[9.5px] font-bold px-1.5 py-[1px]">
                    Grupo {item.grupo}
                  </span>

                  {item.completed ? (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[9.5px] font-bold px-2 py-[2px]">
                      <span>Evaluación realizada</span>
                      <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                    </span>
                  ) : (
                    <span className="mt-1.5 inline-block rounded-[3px] bg-[#ffc107] text-[#212529] text-[9.5px] font-bold px-2 py-[2px]">
                      Pendiente
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Section 4: Otras Evaluaciones */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#6c757d] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2 flex-wrap">
              <ClipboardList className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14.5px] font-normal text-[#212529]">
                Otras Evaluaciones
              </h2>
              <span className="text-[11.5px] text-[#6c757d]">
                Haz click sobre una evaluación para iniciarla
              </span>
            </div>

            <div className="p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() =>
                  servicesCompleted
                    ? setSwalState({ type: 'already_done' })
                    : setSwalState({
                        type: 'confirm_start',
                        target: { kind: 'servicios' },
                      })
                }
                className={`border border-[#dee2e6] rounded-[4px] px-2 sm:px-3 py-3.5 sm:py-4 flex flex-col items-center text-center transition-all cursor-pointer ${
                  servicesCompleted
                    ? 'bg-[#f4f6f9] hover:bg-[#eceff4]'
                    : 'bg-white hover:border-[#007bff] hover:shadow-sm'
                }`}
              >
                <ClipboardCheck className="w-5 h-5 text-[#6c757d]" />
                <span className="mt-2 text-[11px] font-semibold text-[#007bff] leading-tight">
                  Evaluación de Servicios
                </span>
                {servicesCompleted ? (
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-[3px] bg-[#28a745] text-white text-[9.5px] font-bold px-2 py-[2px]">
                    <span>Evaluación realizada</span>
                    <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                  </span>
                ) : (
                  <span className="mt-1.5 inline-block rounded-[3px] bg-[#ffc107] text-[#212529] text-[9.5px] font-bold px-2 py-[2px]">
                    Pendiente
                  </span>
                )}
              </button>
            </div>
          </section>
        </>
      )}

      {/* FORM 1: Evaluación Docente */}
      {screen.mode === 'docente' && (
        <form
          onSubmit={(e) => handleSaveTeacherEval(e, screen.item)}
          noValidate
          className="space-y-4"
        >
          {/* Header Info Card */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#212529] shrink-0" />
              <h1 className="text-[14px] font-normal text-[#212529]">
                Evaluación Docente
              </h1>
            </div>
            <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-12 items-center gap-3">
              <div className="md:col-span-2 flex items-center">
                <div className="w-[50px] h-[50px] rounded-full bg-[#17a2b8] text-white font-bold text-[18px] flex items-center justify-center shadow-xs">
                  {getTeacherInitials(screen.item.teacher)}
                </div>
              </div>
              <div className="md:col-span-4">
                <p className="text-[12px] font-bold text-[#212529]">Materia:</p>
                <p className="text-[12.5px] text-[#007bff] mt-0.5">
                  {screen.item.subject}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[12px] font-bold text-[#212529]">Grupo:</p>
                <span className="mt-0.5 inline-block rounded-[3px] bg-[#17a2b8] text-white text-[10.5px] font-bold px-1.5 py-[1px]">
                  {screen.item.grupo}
                </span>
              </div>
              <div className="md:col-span-4">
                <p className="text-[12px] font-bold text-[#212529]">Docente:</p>
                <p className="text-[12px] text-[#007bff] uppercase mt-0.5">
                  {screen.item.teacher}
                </p>
              </div>
            </div>
          </section>

          {/* 5 Category Radio Sections */}
          {TEACHER_EVAL_SECTIONS.map((section) => (
            <section
              key={section.id}
              className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
                <List className="w-4 h-4 text-[#212529] shrink-0" />
                <h2 className="text-[14px] font-normal text-[#212529]">
                  {section.title}
                </h2>
              </div>
              <div className="p-3.5 space-y-2.5">
                {section.questions.map((question, qIdx) => {
                  const qKey = `${section.id}-${qIdx}`;
                  return (
                    <div
                      key={qKey}
                      className="border border-[#dee2e6] rounded-[4px] px-3.5 py-2.5 bg-white"
                    >
                      <p className="text-[12.5px] font-bold text-[#212529] mb-2">
                        {qIdx + 1}. {question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                        {TEACHER_EVAL_OPTIONS.map((opt) => (
                          <label
                            key={`${qKey}-${opt}`}
                            className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#212529] cursor-pointer select-none"
                          >
                            <input
                              type="radio"
                              name={qKey}
                              value={opt}
                              checked={teacherAnswers[qKey] === opt}
                              onChange={() =>
                                setTeacherAnswers((prev) => ({
                                  ...prev,
                                  [qKey]: opt,
                                }))
                              }
                              className="w-3.5 h-3.5 accent-[#007bff] cursor-pointer"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Opinion General Card */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <List className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14px] font-normal text-[#212529]">
                Opinion general
              </h2>
            </div>
            <div className="p-3.5">
              <div className="border border-[#dee2e6] rounded-[4px] px-3.5 py-2.5 bg-white">
                <label
                  htmlFor="docente-opinion-general"
                  className="block text-[12.5px] font-bold text-[#212529] mb-2"
                >
                  1. Escribe los comentarios que favorezcan la mejora en el desempeño del docente.
                </label>
                <textarea
                  id="docente-opinion-general"
                  rows={3}
                  value={teacherComment}
                  onChange={(e) => setTeacherComment(e.target.value)}
                  placeholder="Escribe aquí tus comentarios..."
                  className="w-full rounded-[4px] border border-[#ced4da] px-3 py-2 text-[12.5px] text-[#212529] placeholder:text-[#adb5bd] focus:outline-none focus:border-[#80bdff]"
                />
              </div>
            </div>
          </section>

          {/* Aspectos Generales Checkboxes Card */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#ffc107] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2 flex-wrap">
              <Home className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14px] font-normal text-[#212529]">
                Aspectos Generales que Pueden Favorecer el Proceso de Enseñanza{' '}
                <span className="text-[11.5px] text-[#6c757d]">
                  (selecciona las que desees)
                </span>
              </h2>
            </div>
            <div className="p-3.5 space-y-1.5">
              {TEACHER_ASPECTS_CHECKBOXES.map((aspect, idx) => (
                <label
                  key={aspect}
                  className="flex items-center gap-2.5 border border-[#dee2e6] rounded-[3px] px-3 py-2 bg-white hover:bg-[#f8f9fa] text-[12px] text-[#212529] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(teacherAspects[idx])}
                    onChange={() =>
                      setTeacherAspects((prev) => ({
                        ...prev,
                        [idx]: !prev[idx],
                      }))
                    }
                    className="w-3.5 h-3.5 accent-[#007bff] rounded cursor-pointer shrink-0"
                  />
                  <span>{aspect}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Bottom Buttons */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleReturnToDashboard}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6c757d] hover:bg-[#5a6268] text-white px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Regresar</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#007bff] hover:bg-[#0069d9] text-white px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Guardar evaluación</span>
            </button>
          </div>
        </form>
      )}

      {/* FORM 2: Autoevaluación por materia */}
      {screen.mode === 'autoevaluacion' && (
        <form
          onSubmit={(e) => handleSaveSelfEval(e, screen.item)}
          noValidate
          className="space-y-4"
        >
          {/* Header Info Card */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#212529] shrink-0" />
              <h1 className="text-[14px] font-normal text-[#212529]">
                Autoevaluación por materia
              </h1>
            </div>
            <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-12 items-center gap-3">
              <div className="md:col-span-2 flex items-center">
                <div className="w-[50px] h-[50px] rounded-full bg-[#17a2b8] text-white font-bold text-[18px] flex items-center justify-center shadow-xs">
                  {getTeacherInitials(screen.item.teacher)}
                </div>
              </div>
              <div className="md:col-span-4">
                <p className="text-[12px] font-bold text-[#212529]">Materia:</p>
                <p className="text-[12.5px] text-[#007bff] mt-0.5">
                  {screen.item.subject}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[12px] font-bold text-[#212529]">Grupo:</p>
                <span className="mt-0.5 inline-block rounded-[3px] bg-[#17a2b8] text-white text-[10.5px] font-bold px-1.5 py-[1px]">
                  {screen.item.grupo}
                </span>
              </div>
              <div className="md:col-span-4">
                <p className="text-[12px] font-bold text-[#212529]">Docente:</p>
                <p className="text-[12px] text-[#007bff] uppercase mt-0.5">
                  {screen.item.teacher}
                </p>
              </div>
            </div>
          </section>

          {/* Main Questions Card */}
          <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#212529] shrink-0" />
              <h2 className="text-[14px] font-normal text-[#212529]">
                Autoevaluación
              </h2>
            </div>

            <div className="p-3.5 space-y-2.5">
              <div className="rounded-[4px] bg-[#17a2b8] text-white px-4 py-2.5 text-[12.5px]">
                Responde las siguientes preguntas de autoevaluación seleccionando un valor del{' '}
                <strong className="font-bold">5 al 1</strong>, donde{' '}
                <strong className="font-bold">5</strong> es la calificación más alta y{' '}
                <strong className="font-bold">1</strong> la más baja.
              </div>

              {SELF_EVAL_QUESTIONS.map((question, qIdx) => (
                <div
                  key={question}
                  className="border border-[#dee2e6] rounded-[4px] px-3.5 py-2.5 bg-white"
                >
                  <p className="text-[12.5px] font-bold text-[#212529] mb-2">
                    {qIdx + 1}. {question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                    {SELF_EVAL_OPTIONS.map((opt) => (
                      <label
                        key={`self-${qIdx}-${opt}`}
                        className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#212529] cursor-pointer select-none"
                      >
                        <input
                          type="radio"
                          name={`self-${qIdx}`}
                          value={opt}
                          checked={selfAnswers[qIdx] === opt}
                          onChange={() =>
                            setSelfAnswers((prev) => ({
                              ...prev,
                              [qIdx]: opt,
                            }))
                          }
                          className="w-3.5 h-3.5 accent-[#007bff] cursor-pointer"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Buttons */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleReturnToDashboard}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6c757d] hover:bg-[#5a6268] text-white px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Regresar</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#28a745] hover:bg-[#218838] text-white px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Guardar autoevaluación</span>
            </button>
          </div>
        </form>
      )}

      {/* FORM 3: Otras Evaluaciones (Evaluación de Servicios) */}
      {screen.mode === 'servicios' && (
        <form onSubmit={handleSaveServicesEval} noValidate className="space-y-4">
          {SERVICES_EVAL_SECTIONS.map((section) => (
            <section
              key={section.id}
              className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2">
                <List className="w-4 h-4 text-[#212529] shrink-0" />
                <h2 className="text-[14.5px] font-normal text-[#212529]">
                  {section.title}
                </h2>
              </div>
              <div className="p-4 space-y-4">
                {section.questions.map((question, qIdx) => {
                  const qKey = `${section.id}-${qIdx}`;
                  return (
                    <div key={qKey}>
                      <p className="text-[12.5px] font-bold text-[#212529] mb-2">
                        {qIdx + 1}. {question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                        {SERVICES_EVAL_OPTIONS.map((opt) => (
                          <label
                            key={`${qKey}-${opt}`}
                            className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] cursor-pointer select-none"
                          >
                            <input
                              type="radio"
                              name={qKey}
                              value={opt}
                              checked={servicesAnswers[qKey] === opt}
                              onChange={() =>
                                setServicesAnswers((prev) => ({
                                  ...prev,
                                  [qKey]: opt,
                                }))
                              }
                              className="w-3.5 h-3.5 accent-[#007bff] cursor-pointer"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      <hr className="mt-3 border-[#dee2e6]" />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Bottom Card with Regresar + Guardar evaluación */}
          <div className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleReturnToDashboard}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6c757d] hover:bg-[#5a6268] text-white px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Regresar</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#007bff] hover:bg-[#0069d9] text-white px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Guardar evaluación</span>
            </button>
          </div>
        </form>
      )}

      {/* SweetAlert2-style Dialogs */}
      {swalState && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[440px] rounded-[5px] bg-white px-6 py-7 text-center shadow-2xl">
            {swalState.type === 'already_done' && (
              <>
                <div className="mx-auto w-[72px] h-[72px] rounded-full border-[3px] border-[#3fc3ee] text-[#3fc3ee] flex items-center justify-center text-[36px] font-serif select-none">
                  i
                </div>
                <h3 className="mt-4 text-[24px] font-semibold text-[#545454]">
                  Evaluación realizada
                </h3>
                <p className="mt-2 text-[15px] text-[#545454]">
                  Esta evaluación ya fue contestada.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSwalState(null)}
                    className="px-5 py-2 rounded-[4px] bg-[#7066e0] hover:bg-[#5f55d6] text-white text-[14px] font-medium cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </>
            )}

            {swalState.type === 'confirm_start' && (
              <>
                <div className="mx-auto w-[72px] h-[72px] rounded-full border-[3px] border-[#87adbd] text-[#87adbd] flex items-center justify-center text-[36px] font-semibold select-none">
                  ?
                </div>
                <h3 className="mt-4 text-[24px] font-semibold text-[#545454] leading-snug">
                  ¿Deseas iniciar esta evaluación?
                </h3>
                <p className="mt-2 text-[15px] text-[#545454]">
                  Una vez iniciada, deberás completarla.
                </p>
                <div className="mt-6 flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStartConfirmed(swalState.target)}
                    className="px-4 py-2 rounded-[4px] bg-[#7066e0] hover:bg-[#5f55d6] text-white text-[14px] font-medium cursor-pointer"
                  >
                    Sí, iniciar
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwalState(null)}
                    className="px-4 py-2 rounded-[4px] bg-[#6e7881] hover:bg-[#5c656d] text-white text-[14px] font-medium cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </>
            )}

            {swalState.type === 'missing_questions' && (
              <>
                <div className="mx-auto w-[72px] h-[72px] rounded-full border-[3px] border-[#f8bb86] text-[#f8bb86] flex items-center justify-center text-[36px] font-semibold select-none">
                  !
                </div>
                <h3 className="mt-4 text-[22px] font-semibold text-[#545454] leading-snug">
                  Faltan preguntas por responder
                </h3>
                <p className="mt-2 text-[14.5px] text-[#545454]">
                  Debes contestar todas las preguntas antes de guardar.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSwalState(null)}
                    className="px-5 py-2 rounded-[4px] bg-[#7066e0] hover:bg-[#5f55d6] text-white text-[14px] font-medium cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </>
            )}

            {swalState.type === 'saved_success' && (
              <>
                <div className="mx-auto w-[72px] h-[72px] rounded-full border-[3px] border-[#a5dc86] text-[#a5dc86] flex items-center justify-center text-[34px] select-none">
                  ✓
                </div>
                <h3 className="mt-4 text-[22px] font-semibold text-[#545454]">
                  Evaluación guardada
                </h3>
                <p className="mt-2 text-[14.5px] text-[#545454]">
                  {swalState.message}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSwalState(null)}
                    className="px-5 py-2 rounded-[4px] bg-[#7066e0] hover:bg-[#5f55d6] text-white text-[14px] font-medium cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
