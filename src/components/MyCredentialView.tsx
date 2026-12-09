import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

export const MyCredentialView: React.FC = () => {
  const [bloodType, setBloodType] = useState('AB-');
  const [nss, setNss] = useState('');
  const [emergencyName, setEmergencyName] = useState('Ana Yiber Cervantes Toalá');
  const [emergencyPhone, setEmergencyPhone] = useState('9611290728');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Page Title */}
      <h1 className="text-[24px] font-normal text-[#212529] leading-tight mb-3">
        Mi Credencial
      </h1>

      {/* Top Info Callout */}
      <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] px-4 py-3 mb-4 text-[12.5px] text-[#212529] leading-[1.45]">
        <p>
          Módulo de actualización de datos personales para poder solicitar la Credencial de Estudiante en el departamento de Servicios Escolares.
        </p>
        <p className="font-bold mt-0.5">*Verifica que todos tus datos estén correctos.</p>
      </div>

      {savedNotice && (
        <div className="bg-[#d4edda] border border-[#c3e6cb] text-[#155724] rounded-[4px] px-4 py-2.5 mb-4 flex items-center gap-2 text-[12.5px] font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Los datos personales y de emergencia se actualizaron correctamente.</span>
        </div>
      )}

      {/* Two-Column Cards */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Card: Datos del Alumno */}
        <section className="lg:col-span-6 bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-4 space-y-3">
          <div>
            <label className="block text-[12.5px] font-bold text-[#212529] mb-1">
              Nombre del Alumno:
            </label>
            <input
              type="text"
              readOnly
              value={STUDENT_PROFILE.fullName}
              className="w-full h-[36px] px-3 bg-[#e9ecef] border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-bold text-[#212529] mb-1">
              Matrícula:
            </label>
            <input
              type="text"
              readOnly
              value={STUDENT_PROFILE.matricula}
              className="w-full h-[36px] px-3 bg-[#e9ecef] border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] font-mono-tabular focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-bold text-[#212529] mb-1">
              Carrera:
            </label>
            <input
              type="text"
              readOnly
              value={STUDENT_PROFILE.program}
              className="w-full h-[36px] px-3 bg-[#e9ecef] border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-bold text-[#212529] mb-1">
              CURP:
            </label>
            <input
              type="text"
              readOnly
              value={STUDENT_PROFILE.curp}
              className="w-full h-[36px] px-3 bg-[#e9ecef] border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] font-mono-tabular focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cred-blood-type"
              className="block text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <span className="text-[#dc3545]">*</span>Tipo de Sangre:
            </label>
            <input
              id="cred-blood-type"
              type="text"
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              required
              className="w-full h-[36px] px-3 bg-white border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] focus:outline-none focus:border-[#80bdff]"
            />
          </div>

          <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#ffc107] rounded-[4px] px-4 py-3 text-[12px] text-[#212529]">
            <span className="text-[#dc3545]">*</span>Es de suma importancia que la información de este campo sea totalmente fidedigna.
          </div>

          <div>
            <label
              htmlFor="cred-nss"
              className="block text-[12.5px] font-bold text-[#212529] mb-1"
            >
              Número de Seguridad Social (NSS):
            </label>
            <input
              id="cred-nss"
              type="text"
              value={nss}
              onChange={(e) => setNss(e.target.value)}
              placeholder="Ingresa tu NSS"
              className="w-full h-[36px] px-3 bg-white border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
            />
          </div>

          <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#ffc107] rounded-[4px] px-4 py-3 text-[12px] text-[#212529] space-y-1.5 leading-[1.45]">
            <p className="flex items-center gap-1.5 text-[13.5px] font-normal text-[#212529]">
              <AlertTriangle className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Información importante</span>
            </p>
            <p>
              Si necesitas modificar tu NSS ya capturado, deberás acudir al Departamento de Credencialización para realizar el trámite.
            </p>
            <p className="break-all">
              * En caso de no contar con Número de Seguro Social deberán ingresar al siguiente link:{' '}
              <a
                href="https://serviciosdigitales.imss.gov.mx/gestionAsegurados-web-externo/asignacionNSS"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#007bff] underline hover:text-[#0056b3]"
              >
                https://serviciosdigitales.imss.gov.mx/gestionAsegurados-web-externo/asignacionNSS
              </a>
            </p>
            <p>* Sin el Número de Seguro Social no podrás solicitar la Credencial de Estudiante.</p>
          </div>
        </section>

        {/* Right Card: Contacto de Emergencia */}
        <section className="lg:col-span-6 bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-4 space-y-3">
          <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] rounded-[4px] px-4 py-3">
            <h2 className="text-[14.5px] font-normal text-[#212529]">
              ¿A quién llamar en caso de emergencia?
            </h2>
          </div>

          <div>
            <label
              htmlFor="cred-emergency-name"
              className="block text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <span className="text-[#dc3545]">*</span>Nombre y primer apellido:
            </label>
            <input
              id="cred-emergency-name"
              type="text"
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
              required
              className="w-full h-[36px] px-3 bg-white border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] focus:outline-none focus:border-[#80bdff]"
            />
          </div>

          <div>
            <label
              htmlFor="cred-emergency-phone"
              className="block text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <span className="text-[#dc3545]">*</span>Número de Teléfono:
            </label>
            <input
              id="cred-emergency-phone"
              type="text"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
              required
              className="w-full h-[36px] px-3 bg-white border border-[#ced4da] rounded-[4px] text-[13px] text-[#495057] font-mono-tabular focus:outline-none focus:border-[#80bdff]"
            />
          </div>

          <div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-[4px] cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>ACTUALIZAR DATOS</span>
            </button>
          </div>
        </section>
      </form>
    </div>
  );
};
