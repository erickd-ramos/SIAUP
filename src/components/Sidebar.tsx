import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CalendarCheck,
  CalendarDays,
  Camera,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Folder,
  GraduationCap,
  Handshake,
  HelpCircle,
  IdCard,
  QrCode,
  Scale,
  SquarePen,
} from 'lucide-react';
import {
  SIDEBAR_MENU_ITEMS,
  STUDENT_PROFILE,
  SectionId,
  SidebarMenuItem,
} from '../data/navigation';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function renderMenuIcon(iconKey: SidebarMenuItem['iconKey']) {
  const iconClass = 'w-[16px] h-[16px] shrink-0';
  switch (iconKey) {
    case 'graduation-cap':
      return <GraduationCap className={iconClass} />;
    case 'plan':
      return <FileText className={iconClass} />;
    case 'horario':
      return <CalendarDays className={iconClass} />;
    case 'evaluaciones':
      return <CheckSquare className={iconClass} />;
    case 'pagos':
      return <FileSpreadsheet className={iconClass} />;
    case 'recibos':
      return <ClipboardList className={iconClass} />;
    case 'formatos':
      return <Folder className={iconClass} />;
    case 'reglamentos':
      return <Scale className={iconClass} />;
    case 'tramites':
      return <SquarePen className={iconClass} />;
    case 'foto':
      return <Camera className={iconClass} />;
    case 'credencial':
      return <IdCard className={iconClass} />;
    case 'libros':
      return <BookOpen className={iconClass} />;
    case 'preguntas':
      return <HelpCircle className={iconClass} />;
    case 'procedimientos':
      return <ClipboardList className={iconClass} />;
    case 'atencion':
      return <Handshake className={iconClass} />;
    case 'qr':
      return <QrCode className={iconClass} />;
    case 'calendario':
      return <Calendar className={iconClass} />;
  }
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  collapsed,
  mobileOpen,
  onCloseMobile,
}) => {
  const [calificacionesOpen, setCalificacionesOpen] = useState<boolean>(false);

  const handleItemClick = (item: SidebarMenuItem) => {
    if (item.children && item.children.length > 0) {
      setCalificacionesOpen((prev) => !prev);
      return;
    }
    if (item.targetSection) {
      onSelectSection(item.targetSection);
      onCloseMobile();
    }
  };

  const handleSubItemClick = (sectionId: SectionId) => {
    onSelectSection(sectionId);
    onCloseMobile();
  };

  const isCompact = collapsed && !mobileOpen;

  return (
    <>
      {/* Backdrop for mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden transition-opacity"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Menú lateral SIAUP"
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-[#343a40] text-[#c2c7d0] shadow-[0_14px_28px_rgba(0,0,0,0.25),0_10px_10px_rgba(0,0,0,0.22)] transition-[width,transform] duration-200 ease-out overflow-y-auto overflow-x-hidden sidebar-scroll ${
          mobileOpen
            ? 'translate-x-0 w-[250px]'
            : '-translate-x-full lg:translate-x-0'
        } ${isCompact ? 'lg:w-[74px]' : 'lg:w-[250px]'}`}
      >
        {/* Brand Header */}
        <div className="relative border-b border-[#4b545c] px-3 pt-3 pb-2.5 shrink-0">

          <button
            type="button"
            onClick={() => {
              onSelectSection('inicio');
              onCloseMobile();
            }}
            title="Ir a Inicio"
            className="w-full flex flex-col items-center text-center focus:outline-none group cursor-pointer"
          >
            {isCompact ? (
              <div className="w-10 h-10 flex items-center justify-center rounded bg-white/10 text-white font-bold text-sm tracking-tight">
                UP
              </div>
            ) : (
              <>
                <img
                  src="/assets/aistudio/img_1_a6fa84a7.png"
                  alt="Universidad Politécnica de Chiapas"
                  referrerPolicy="no-referrer"
                  className="w-[154px] h-auto object-contain mb-1.5 select-none"
                />
                <span className="text-[17px] font-light tracking-wide text-[#d0d4db] group-hover:text-white transition-colors leading-tight">
                  SIAUP
                </span>
                <span className="mt-0.5 text-[11px] leading-[1.3] text-[#c2c7d0] px-1">
                  Sistema de Información Académica Universitaria Platinum
                </span>
              </>
            )}
          </button>
        </div>

        {/* User Profile Card */}
        <div className="border-b border-[#4f5962] px-3 py-3 shrink-0">
          {isCompact ? (
            <div className="flex flex-col items-center gap-1.5" title={`${STUDENT_PROFILE.fullName} · ${STUDENT_PROFILE.status}`}>
              <div className="w-9 h-9 rounded-full bg-[#e9ecef] flex items-center justify-center overflow-hidden shadow-sm ring-1 ring-white/20">
                <img
                  src="/assets/aistudio/Foto_perfil_7f0ee35f.jpeg"
                  alt={`Foto de ${STUDENT_PROFILE.fullName}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#28a745]" />
            </div>
          ) : (
            <div className="flex items-start gap-2.5">
              {/* Circular Avatar */}
              <div className="pt-2 shrink-0">
                <div className="w-[38px] h-[38px] rounded-full bg-[#e2e6ea] flex items-center justify-center overflow-hidden shadow-sm ring-1 ring-white/20">
                  <img
                    src="/assets/aistudio/Foto_perfil_7f0ee35f.jpeg"
                    alt={`Foto de ${STUDENT_PROFILE.fullName}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Student Details */}
              <div className="flex-1 min-w-0 flex flex-col items-center text-center">
                <p className="text-[12px] font-semibold leading-[1.25] text-[#e9ecef] uppercase tracking-[0.01em] break-words">
                  {STUDENT_PROFILE.fullName}
                </p>

                <span className="mt-1 inline-flex items-center px-1.5 py-[1px] rounded-[3px] bg-[#28a745] text-white text-[10px] font-bold leading-tight">
                  Estatus: {STUDENT_PROFILE.status}
                </span>

                <p className="mt-1.5 text-[11px] font-medium text-[#d8dde3] leading-tight">
                  {STUDENT_PROFILE.program}
                </p>

                <span className="mt-1.5 inline-flex items-center px-1.5 py-[1px] rounded-[3px] bg-[#ffc107] text-[#1f2d3d] text-[10px] font-bold leading-tight">
                  {STUDENT_PROFILE.term}
                </span>

                {/* Correo institucional */}
                <p className="mt-1.5 text-[10px] font-bold text-[#f8f9fa] font-mono-tabular leading-tight truncate w-full">
                  {STUDENT_PROFILE.email}
                </p>

                <span className="mt-1.5 inline-flex items-center px-2 py-[1px] rounded-[3px] bg-white text-[#1f2d3d] text-[10px] font-bold leading-tight font-mono-tabular">
                  {STUDENT_PROFILE.creditsProgress}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Menu (18 Items) */}
        <nav className="px-2 py-2 flex-1" aria-label="Navegación académica">
          <ul className="space-y-0.5">
            {SIDEBAR_MENU_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isParentActive =
                hasChildren &&
                item.children!.some((child) => child.id === activeSection);
              const isTreeOpen = hasChildren && calificacionesOpen;
              const isParentHighlighted = isParentActive || isTreeOpen;
              const isLeafActive = !hasChildren && item.targetSection === activeSection;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleItemClick(item)}
                    title={isCompact ? item.label : undefined}
                    aria-expanded={hasChildren ? calificacionesOpen : undefined}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-[4px] text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                      isLeafActive
                        ? 'bg-[#007bff] text-white font-medium shadow-sm'
                        : isParentHighlighted
                          ? 'bg-white/10 text-white font-medium'
                          : 'text-[#c2c7d0] hover:bg-white/10 hover:text-white'
                    } ${isCompact ? 'justify-center px-0' : ''}`}
                  >
                    <span className="flex items-center justify-center w-5 shrink-0">
                      {renderMenuIcon(item.iconKey)}
                    </span>

                    {!isCompact && (
                      <>
                        <span className="flex-1 leading-[1.25] break-words">
                          {item.label}
                        </span>

                        {item.badge && (
                          <span
                            className={`shrink-0 inline-flex items-center justify-center rounded-[3px] font-bold leading-none ${
                              item.badge.type === 'text'
                                ? 'px-1.5 py-[3px] text-[9.5px]'
                                : 'w-[18px] h-[18px]'
                            } ${item.badge.colorClass}`}
                          >
                            {item.badge.type === 'text' ? (
                              item.badge.text
                            ) : (
                              <CalendarCheck className="w-3 h-3" />
                            )}
                          </span>
                        )}

                        {hasChildren && (
                          <ChevronLeft
                            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                              calificacionesOpen ? '-rotate-90' : ''
                            }`}
                          />
                        )}
                      </>
                    )}
                  </button>

                  {/* Expandable Submenu for Calificaciones */}
                  {hasChildren && calificacionesOpen && !isCompact && (
                    <ul className="mt-1 space-y-0.5">
                      {item.children!.map((sub) => {
                        const subActive = activeSection === sub.id;
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => handleSubItemClick(sub.id)}
                              className={`w-full flex items-center gap-2.5 pl-4 pr-2.5 py-[7px] rounded-[4px] text-left text-[13px] transition-colors cursor-pointer ${
                                subActive
                                  ? 'bg-[#007bff] text-white font-medium shadow-sm'
                                  : 'text-[#c2c7d0] hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-current" />
                              <span className="leading-tight">{sub.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Bottom Institutional Crest / Banner */}
          {!isCompact && (
            <div className="pt-8 pb-5 flex justify-center">
              <img
                src="/assets/aistudio/img_2_9638ab1c.png"
                alt="Humanismo que Transforma - Gobierno de Chiapas 2024 - 2030"
                referrerPolicy="no-referrer"
                className="w-[92px] h-auto object-contain opacity-95 select-none"
              />
            </div>
          )}
        </nav>
      </aside>
    </>
  );
};
