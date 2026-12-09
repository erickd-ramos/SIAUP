import React, { useEffect, useRef, useState } from 'react';
import { Key, Menu, Power, User, UserCog } from 'lucide-react';
import { SECTION_METADATA, SectionId } from '../data/navigation';

interface TopNavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onToggleSidebar: () => void;
  onLogout: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  activeSection,
  onSelectSection,
  onToggleSidebar,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentMeta = SECTION_METADATA[activeSection];

  return (
    <header className="sticky top-0 z-20 h-[57px] bg-white border-b border-[#dee2e6] px-4 flex items-center justify-between">
      {/* Left: Hamburger + Breadcrumb */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Alternar barra lateral"
          className="p-2 -ml-2 rounded text-[#495057] hover:text-[#212529] hover:bg-[#f1f3f5] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-[18px] h-[18px]" />
        </button>

        <nav aria-label="Ruta de navegación" className="hidden sm:flex items-center gap-2 text-[14.5px] min-w-0">
          <button
            type="button"
            onClick={() => onSelectSection('inicio')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeSection === 'inicio'
                ? 'text-[#6c757d] hover:text-[#212529]'
                : 'text-[#007bff] hover:underline'
            }`}
          >
            Inicio
          </button>

          {activeSection !== 'inicio' && (
            <>
              <span className="text-[#adb5bd] shrink-0">/</span>
              {currentMeta.parentTitle && (
                <>
                  <span className="text-[#6c757d] whitespace-nowrap shrink-0">
                    {currentMeta.parentTitle}
                  </span>
                  <span className="text-[#adb5bd] shrink-0">/</span>
                </>
              )}
              <span className="text-[#6c757d] truncate font-medium">
                {currentMeta.title}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right: User Options Dropdown (AdminLTE style) */}
      <div className="relative shrink-0" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Detalles de usuario"
          title="Detalles de usuario"
          aria-expanded={menuOpen}
          className="p-2 rounded text-[#6c757d] hover:text-[#212529] hover:bg-[#f1f3f5] transition-colors cursor-pointer"
        >
          <UserCog className="w-[20px] h-[20px]" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-1.5 w-[260px] bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_6px_18px_rgba(0,0,0,0.14)] z-50 overflow-hidden">
            <div className="px-4 py-2.5 text-center text-[13px] text-[#6c757d] border-b border-[#e9ecef]">
              Opciones de Usuario
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectSection('ver-perfil');
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[14px] text-[#212529] hover:bg-[#f8f9fa] border-b border-[#e9ecef] cursor-pointer transition-colors"
            >
              <User className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Ver Perfil</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectSection('cambio-contrasena');
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[14px] text-[#212529] hover:bg-[#f8f9fa] border-b border-[#e9ecef] cursor-pointer transition-colors"
            >
              <Key className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Cambio de contraseña</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[14px] text-[#dc3545] hover:bg-[#fff5f5] cursor-pointer transition-colors"
            >
              <Power className="w-4 h-4 text-[#dc3545] shrink-0" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
