import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { HomeView } from './components/HomeView';
import { CurrentGradesView } from './components/CurrentGradesView';
import { GradesHistoryView } from './components/GradesHistoryView';
import { StudyPlanView } from './components/StudyPlanView';
import { ScheduleView } from './components/ScheduleView';
import { EvaluationsView } from './components/EvaluationsView';
import { PaymentsView } from './components/PaymentsView';
import { ReceiptsView } from './components/ReceiptsView';
import { FormatsView } from './components/FormatsView';
import { RegulationsView } from './components/RegulationsView';
import { OnlineProceduresView } from './components/OnlineProceduresView';
import { ProfilePhotoView } from './components/ProfilePhotoView';
import { MyCredentialView } from './components/MyCredentialView';
import { DigitalBooksView } from './components/DigitalBooksView';
import { FaqView } from './components/FaqView';
import { SchoolProceduresView } from './components/SchoolProceduresView';
import { IntegralAttentionView } from './components/IntegralAttentionView';
import { QrCodeView } from './components/QrCodeView';
import { SchoolCalendarView } from './components/SchoolCalendarView';
import { StudentProfileView } from './components/StudentProfileView';
import { ChangePasswordView } from './components/ChangePasswordView';
import { LoginView } from './components/LoginView';
import { SectionPlaceholderView } from './components/SectionPlaceholderView';
import { SectionId, STUDENT_PROFILE } from './data/navigation';

const STORAGE_PWD_KEY = 'siaup_student_password';
const DEFAULT_PASSWORD = 'Alansito2005';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [registeredPassword, setRegisteredPassword] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_PWD_KEY) || DEFAULT_PASSWORD;
    } catch {
      return DEFAULT_PASSWORD;
    }
  });
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveSection('inicio');
    setMobileOpen(false);
  };

  const handlePasswordUpdated = (nextPassword: string) => {
    setRegisteredPassword(nextPassword);
    try {
      window.localStorage.setItem(STORAGE_PWD_KEY, nextPassword);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  if (!isAuthenticated) {
    return (
      <LoginView
        expectedUsername={STUDENT_PROFILE.matricula}
        expectedPassword={registeredPassword}
        onLoginSuccess={() => {
          setIsAuthenticated(true);
          setActiveSection('inicio');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-[#f4f6f9] text-[#212529]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`flex-1 min-w-0 flex flex-col min-h-screen transition-[padding-left] duration-200 ease-out ${
          sidebarCollapsed ? 'lg:pl-[74px]' : 'lg:pl-[250px]'
        }`}
      >
        <TopNavbar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          onToggleSidebar={handleToggleSidebar}
          onLogout={handleLogout}
        />

        <main className="flex-1 bg-[#f4f6f9]">
          {activeSection === 'inicio' ? (
            <HomeView onSelectSection={handleSelectSection} />
          ) : activeSection === 'calificaciones-actuales' ? (
            <CurrentGradesView />
          ) : activeSection === 'calificaciones-historial' ? (
            <GradesHistoryView />
          ) : activeSection === 'plan-estudios' ? (
            <StudyPlanView />
          ) : activeSection === 'horario' ? (
            <ScheduleView />
          ) : activeSection === 'evaluaciones' ? (
            <EvaluationsView />
          ) : activeSection === 'pagos-referenciados' ? (
            <PaymentsView />
          ) : activeSection === 'recibos' ? (
            <ReceiptsView />
          ) : activeSection === 'formatos' ? (
            <FormatsView />
          ) : activeSection === 'reglamentos' ? (
            <RegulationsView />
          ) : activeSection === 'tramites-linea' ? (
            <OnlineProceduresView />
          ) : activeSection === 'foto-perfil' ? (
            <ProfilePhotoView />
          ) : activeSection === 'mi-credencial' ? (
            <MyCredentialView />
          ) : activeSection === 'libros-digitales' ? (
            <DigitalBooksView />
          ) : activeSection === 'preguntas-frecuentes' ? (
            <FaqView />
          ) : activeSection === 'procedimientos-escolares' ? (
            <SchoolProceduresView />
          ) : activeSection === 'atencion-integral' ? (
            <IntegralAttentionView />
          ) : activeSection === 'codigo-qr' ? (
            <QrCodeView />
          ) : activeSection === 'calendario-escolar' ? (
            <SchoolCalendarView />
          ) : activeSection === 'ver-perfil' ? (
            <StudentProfileView onSelectSection={handleSelectSection} />
          ) : activeSection === 'cambio-contrasena' ? (
            <ChangePasswordView
              currentPassword={registeredPassword}
              onPasswordUpdated={handlePasswordUpdated}
            />
          ) : (
            <SectionPlaceholderView
              sectionId={activeSection}
              onBackToHome={() => handleSelectSection('inicio')}
            />
          )}
        </main>

        <footer className="bg-white border-t border-[#dee2e6] py-3.5 px-4 text-center">
          <p className="text-[11.5px] font-semibold italic text-[#495057]">
            Carretera Tuxtla Gutiérrez - Portillo Zaragoza km 21+500, Colonia Las Brisas, Suchiapa, Chiapas, C.P. 29150. Contáctanos: 01 961 61 71460
          </p>
        </footer>
      </div>
    </div>
  );
}
