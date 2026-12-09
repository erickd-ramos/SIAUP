import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  IdCard,
  User,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/navigation';

export const ProfilePhotoView: React.FC = () => {
  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Outer Blue-Header Card */}
      <section className="bg-white border border-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Solid Blue Card Header */}
        <div className="bg-[#007bff] text-white px-4 py-2.5 flex items-center gap-2">
          <IdCard className="w-4 h-4 shrink-0" />
          <h1 className="text-[15px] font-normal">Mi Perfil</h1>
        </div>

        {/* Outer Card Body */}
        <div className="p-4">
          {/* Inner Sub-Card: Foto de perfil */}
          <div className="bg-white border border-[#dee2e6] rounded-[4px] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-1.5 bg-white">
              <User className="w-3.5 h-3.5 text-[#212529] shrink-0" />
              <h2 className="text-[14px] font-normal text-[#212529]">
                Foto de perfil
              </h2>
            </div>

            <div className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left Column: Portrait + Green Badges */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="p-1 bg-white border border-[#dee2e6] shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
                  <img
                    src="/assets/aistudio/Foto_perfil_7f0ee35f.jpeg"
                    alt={`Foto de perfil de ${STUDENT_PROFILE.fullName}`}
                    className="w-[155px] h-[195px] object-cover object-top block"
                  />
                </div>

                <span className="mt-2.5 inline-block rounded-full bg-[#28a745] text-white text-[11px] font-bold px-3 py-[2px]">
                  Foto cargada
                </span>

                <div className="mt-3 w-full bg-[#28a745] text-white rounded-[4px] px-4 py-3 flex items-center gap-2 text-[12.5px]">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                  <span>Tu foto ya fue cargada. No es posible subir otra fotografía.</span>
                </div>
              </div>

              {/* Right Column: Info Boxes */}
              <div className="lg:col-span-8 space-y-3">
                {/* Cyan Info Card */}
                <div className="bg-[#17a2b8] text-white rounded-[4px] px-4 py-4">
                  <h3 className="flex items-center gap-2 text-[15px] font-normal mb-2">
                    <Clock className="w-4 h-4 text-white shrink-0" />
                    <span>Tiempo de actualización de la fotografía</span>
                  </h3>
                  <p className="text-[12.5px] leading-[1.5]">
                    Una vez que hayas cargado tu fotografía correctamente, el cambio{' '}
                    <strong className="font-bold">no se reflejará de inmediato</strong> en tu perfil de{' '}
                    <strong className="font-bold">SIAUP Alumnos</strong>. El proceso de actualización puede tardar{' '}
                    <strong className="font-bold">hasta una semana</strong>, por lo que te pedimos paciencia mientras la imagen es procesada y aplicada en los sistemas institucionales.
                  </p>
                </div>

                {/* Yellow Warning Callout */}
                <div className="bg-[#ffc107] text-[#212529] rounded-[4px] px-4 py-3 flex items-start gap-2 text-[12.5px]">
                  <AlertCircle className="w-4 h-4 text-[#212529] shrink-0 mt-0.5" />
                  <p className="leading-[1.45]">
                    <strong className="font-bold">Importante:</strong> Si después de enviar tu fotografía requieres realizar algún cambio, acude al área de{' '}
                    <strong className="font-bold">Servicios Escolares</strong>. Tu solicitud será revisada y, si aplica, se te brindará el apoyo correspondiente para actualizarla.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
