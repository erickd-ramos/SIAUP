import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckSquare,
  Clock,
  CreditCard,
  Info,
  Landmark,
  Mail,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import { SectionId } from '../data/navigation';

interface HomeViewProps {
  onSelectSection: (section: SectionId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectSection }) => {
  return (
    <div>
      {/* Institutional Header Banner */}
      <section className="mx-3 mt-3 rounded-[4px] border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] sm:mx-0 sm:mt-0 sm:rounded-none sm:border-x-0 sm:border-t-0 sm:border-l-0 bg-white sm:border-b sm:border-[#dee2e6] shadow-[0_1px_2px_rgba(0,0,0,0.03)] px-4 py-3.5 text-center">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Landmark className="w-[17px] h-[17px] text-[#212529] shrink-0" />
          <h1 className="text-[17px] sm:text-[18px] font-bold text-[#212529] tracking-[-0.01em] leading-snug">
            Sistema de Información Académica Universitaria Platinum (SIAUP)
          </h1>
        </div>
        <p className="text-[12.5px] text-[#6c757d] mt-0.5">
          Plataforma institucional de gestión académica
        </p>
      </section>

      {/* Main Content Stack */}
      <div className="max-w-[990px] mx-auto px-4 sm:px-6 pt-5 pb-8 space-y-6">
        {/* Card 1: Acceso al sistema · Perfil Alumno */}
        <article className="bg-white rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#f0f0f0] text-center">
            <h2 className="text-[13px] font-bold text-[#212529]">
              Acceso al sistema · Perfil Alumno
            </h2>
          </div>

          <div className="px-5 py-6 text-center">
            {/* Blue Student Graduate Icon matching FontAwesome fa-user-graduate */}
            <div className="flex justify-center mb-3">
              <svg
                viewBox="0 0 448 512"
                className="w-[30px] h-[34px] text-[#007bff]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M319.4 320.6L224 416l-95.4-95.4C57.1 323.7 0 382.2 0 454.4v9.6c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-9.6c0-72.2-57.1-130.7-128.6-133.8zM13.6 79.8l6.4 1.5v58.4c-7 4.2-12 11.5-12 20.3 0 8.4 4.6 15.4 11.1 19.7L3.5 242c-1.7 6.9 2.1 14 7.6 14h41.8c5.5 0 9.3-7.1 7.6-14l-15.6-62.3C51.4 175.4 56 168.4 56 160c0-8.8-5-16.1-12-20.3V87.1l66 15.9c-8.6 17.2-14 36.4-14 57 0 70.7 57.3 128 128 128s128-57.3 128-128c0-20.6-5.3-39.8-14-57l96.3-23.2c18.2-4.4 18.2-27.1 0-31.5l-190.4-46c-13-3.1-26.7-3.1-39.7 0L13.6 48.2c-18.1 4.4-18.1 27.2 0 31.6z" />
              </svg>
            </div>

            <p className="text-[13px] text-[#495057]">
              Bienvenido al{' '}
              <strong className="font-bold text-[#212529]">
                Sistema de Información Académica Universitaria Platinum (SIAUP)
              </strong>
              .
            </p>
            <p className="text-[13px] text-[#495057] mt-2">
              Desde esta plataforma podrás consultar tu información académica, períodos, calificaciones y seguimiento escolar.
            </p>
          </div>

          <div className="bg-[#f8f9fa] border-t border-[#eeeeee] px-4 py-3 text-center">
            <p className="text-[12px] text-[#6c757d]">
              Universidad Politécnica de Chiapas
            </p>
            <p className="text-[11.5px] italic text-[#6c757d] mt-0.5">
              &ldquo;Tecnología para el bien vivir&rdquo;
            </p>
          </div>
        </article>

        {/* Card 2: Aviso importante – Verificación de pagos realizados (borde izquierdo turquesa) */}
        <article className="bg-white rounded-[4px] border border-[#dee2e6] border-l-[4px] border-l-[#17a2b8] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone className="w-[18px] h-[18px] text-[#17a2b8] shrink-0" />
            <h2 className="text-[15.5px] font-bold text-[#212529]">
              Aviso importante – Verificación de pagos realizados
            </h2>
          </div>

          <p className="text-[13px] text-[#212529] leading-[1.55] mb-3.5">
            Es responsabilidad de cada estudiante verificar que todos los pagos realizados se encuentren registrados correctamente en el SIAUP, consultando el apartado de{' '}
            <button
              type="button"
              onClick={() => onSelectSection('recibos')}
              className="font-bold text-[#212529] hover:text-[#007bff] hover:underline cursor-pointer"
            >
              Recibos
            </button>
            , independientemente del método de pago utilizado.
          </p>

          {/* Sub-bloque: Tiempos de aplicación */}
          <div className="border border-[#dee2e6] rounded-[4px] bg-[#fcfcfd] p-4 mb-3.5">
            <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-[#212529] mb-2">
              <CreditCard className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Tiempos de aplicación según el método de pago:</span>
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-[13px] text-[#212529]">
              <li>
                <strong className="font-bold">Ventanilla bancaria:</strong> de 2 a 3 días hábiles.
              </li>
              <li>
                <strong className="font-bold">Transferencia SPEI:</strong> de 2 a 3 días hábiles.
              </li>
              <li>
                <strong className="font-bold">Pago en OXXO:</strong> aplicación inmediata cuando el servicio se encuentre disponible.
              </li>
              <li>
                <strong className="font-bold">Terminal bancaria en Servicios Escolares:</strong> aplicación inmediata.
              </li>
            </ul>
            <p className="mt-2.5 text-[11.5px] text-[#6c757d]">
              Los días hábiles no incluyen sábados, domingos ni días festivos.
            </p>
          </div>

          <p className="text-[13px] text-[#212529] leading-[1.55] mb-3.5">
            Si después del tiempo de aplicación correspondiente a tu método de pago este no aparece en el apartado de{' '}
            <button
              type="button"
              onClick={() => onSelectSection('recibos')}
              className="font-bold text-[#212529] hover:text-[#007bff] hover:underline cursor-pointer"
            >
              Recibos
            </button>
            , deberás acudir al área de{' '}
            <strong className="font-bold">CTI (Coordinación de Tecnologías de la Información)</strong>, presentando tu comprobante de pago para solicitar su revisión y seguimiento.
          </p>

          {/* Sub-bloque: Plazo máximo */}
          <div className="border border-[#dee2e6] rounded-[4px] bg-[#fafcfd] p-4 mb-4">
            <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-[#17a2b8] mb-2">
              <Clock className="w-4 h-4 text-[#17a2b8] shrink-0" />
              <span>Plazo máximo para reportar pagos: 15 días hábiles</span>
            </h3>
            <p className="text-[13px] text-[#212529] leading-[1.55] mb-2">
              El plazo máximo para reportar un pago no reflejado en el SIAUP será de{' '}
              <strong className="font-bold">
                15 días hábiles, contados a partir del día hábil siguiente a la fecha en que realizaste el pago
              </strong>
              , sin incluir sábados, domingos ni días festivos.
            </p>
            <p className="text-[13px] text-[#212529] leading-[1.55]">
              Una vez transcurrido este plazo, no se garantiza la localización del pago ni la resolución de inconvenientes derivados de un reporte extemporáneo, debido a la dificultad que representa el rastreo de operaciones de fechas anteriores.
            </p>
          </div>

          {/* Sub-bloque: Recomendaciones */}
          <div className="mb-3.5">
            <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-[#212529] mb-2">
              <CheckSquare className="w-3.5 h-3.5 text-[#212529] shrink-0" />
              <span>Recomendaciones:</span>
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-[13px] text-[#212529]">
              <li>Conserva todos tus comprobantes de pago.</li>
              <li>
                Verifica tus pagos en el apartado de{' '}
                <button
                  type="button"
                  onClick={() => onSelectSection('recibos')}
                  className="font-bold text-[#212529] hover:text-[#007bff] hover:underline cursor-pointer"
                >
                  Recibos
                </button>
                .
              </li>
              <li>Considera el tiempo de aplicación de cada método de pago.</li>
              <li>Reporta cualquier pago no reflejado dentro del plazo establecido.</li>
            </ul>
          </div>

          <div className="flex items-start gap-1.5 text-[12.5px] text-[#212529] leading-[1.5]">
            <Info className="w-4 h-4 text-[#17a2b8] shrink-0 mt-0.5" />
            <p>
              <strong className="font-bold">Importante:</strong> los 15 días hábiles no corresponden al tiempo de aplicación de un pago, sino al plazo máximo para reportar una incidencia. No esperes hasta el último día para solicitar su revisión.
            </p>
          </div>
        </article>

        {/* Card 3: ¡Alerta a la comunidad universitaria! (borde izquierdo rojo) */}
        <article className="bg-white rounded-[4px] border border-[#dee2e6] border-l-[4px] border-l-[#dc3545] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone className="w-[18px] h-[18px] text-[#dc3545] shrink-0" />
            <h2 className="text-[15.5px] font-bold text-[#dc3545]">
              ¡Alerta a la comunidad universitaria!
            </h2>
          </div>

          <h3 className="text-[13.5px] font-bold text-[#212529] mb-2.5">
            Información importante sobre la certificación CENNI
          </h3>

          <p className="text-[13px] text-[#212529] leading-[1.55] mb-3">
            La <strong className="font-bold">Certificación Nacional de Nivel de Idioma (CENNI)</strong> es un documento oficial emitido por la Secretaría de Educación Pública (SEP), a través de la Dirección General de Acreditación, Incorporación y Revalidación (DGAIR), que acredita el nivel de dominio de un idioma y establece equivalencias con el Marco Común Europeo de Referencia para las Lenguas (MCER).
          </p>

          <p className="text-[13px] text-[#212529] leading-[1.55] mb-3.5">
            Sin embargo, la Universidad Politécnica de Chiapas informa a su comunidad estudiantil y de egresados que:
          </p>

          {/* Sub-bloque CENNI */}
          <div className="border border-[#e3c6c9] rounded-[4px] bg-[#fffafa] p-4 mb-3.5">
            <h4 className="flex items-center gap-1.5 text-[13px] font-bold text-[#dc3545] mb-1.5">
              <AlertTriangle className="w-4 h-4 text-[#dc3545] shrink-0" />
              <span>Reconocimiento institucional de la certificación CENNI</span>
            </h4>
            <p className="text-[13px] text-[#212529] leading-[1.55]">
              Actualmente, la Universidad Politécnica de Chiapas{' '}
              <strong className="font-bold">
                NO reconoce la certificación CENNI como mecanismo válido para convalidar o acreditar el requisito institucional de inglés, incluyendo su cumplimiento en los procesos de titulación.
              </strong>
            </p>
          </div>

          <p className="text-[13px] text-[#212529] leading-[1.55] mb-3.5">
            Por lo anterior, exhortamos a nuestros estudiantes y egresados a{' '}
            <strong className="font-bold">
              no dejarse sorprender por ofertas, promociones, mensajes o información de terceros
            </strong>{' '}
            que aseguren que dicha certificación es aceptada para estos trámites en nuestra institución.
          </p>

          {/* Sub-bloque: ¡No te dejes engañar! */}
          <div className="mb-3.5">
            <h4 className="flex items-center gap-1.5 text-[13px] font-bold text-[#dc3545] mb-2">
              <AlertCircle className="w-4 h-4 text-[#dc3545] shrink-0" />
              <span>¡No te dejes engañar!</span>
            </h4>
            <ul className="list-disc pl-6 space-y-1 text-[13px] text-[#212529]">
              <li>No realices pagos sin verificar previamente la información con las áreas correspondientes.</li>
              <li>No compartas información personal, académica o bancaria con personas o intermediarios no autorizados.</li>
              <li>Desconfía de quienes ofrezcan acreditar el requisito institucional de inglés mediante procedimientos ajenos a los establecidos por la Universidad.</li>
            </ul>
          </div>

          {/* Sub-bloque: Verifica siempre los medios de contacto oficiales */}
          <div className="border border-[#dee2e6] rounded-[4px] bg-[#fafbfc] p-4 mb-4">
            <h4 className="flex items-center gap-1.5 text-[13px] font-bold text-[#212529] mb-2">
              <ShieldCheck className="w-4 h-4 text-[#212529] shrink-0" />
              <span>¡Verifica siempre los medios de contacto oficiales!</span>
            </h4>
            <p className="text-[13px] text-[#212529] leading-[1.55] mb-1.5">
              Todos los correos electrónicos institucionales de la Universidad Politécnica de Chiapas utilizan exclusivamente el dominio{' '}
              <strong className="font-bold">@upchiapas.edu.mx</strong>.
            </p>
            <p className="text-[13px] text-[#212529] leading-[1.55]">
              <strong className="font-bold">Importante:</strong> los correos con terminaciones{' '}
              <span className="text-[#dc3545] font-medium">
                @gmail.com, @hotmail.com, @outlook.com
              </span>{' '}
              u otros dominios de servicios públicos de correo electrónico{' '}
              <strong className="font-bold">no corresponden a cuentas institucionales oficiales</strong>{' '}
              de nuestra Universidad.
            </p>
          </div>

          {/* Medios de contacto institucionales */}
          <div className="mb-3.5">
            <h4 className="flex items-center gap-1.5 text-[13px] font-bold text-[#212529] mb-1.5">
              <Mail className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Medios de contacto institucionales:</span>
            </h4>
            <p className="text-[13px] text-[#212529] mb-2">
              Para cualquier duda, aclaración o validación de información, comunícate directamente con las áreas correspondientes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[13px] text-[#212529]">
              <li>
                <strong className="font-bold block">Dirección de Servicios Académicos:</strong>
                <a
                  href="mailto:serviciosacademicos@upchiapas.edu.mx"
                  className="text-[#0056b3] underline hover:text-[#003d80]"
                >
                  serviciosacademicos@upchiapas.edu.mx
                </a>
              </li>
              <li>
                <strong className="font-bold block">Atención Universitaria de Inglés:</strong>
                <a
                  href="mailto:atencionuniversitariaingles@upchiapas.edu.mx"
                  className="text-[#0056b3] underline hover:text-[#003d80]"
                >
                  atencionuniversitariaingles@upchiapas.edu.mx
                </a>
              </li>
              <li>
                <strong className="font-bold block">Área de Titulación:</strong>
                <a
                  href="mailto:titulacion@upchiapas.edu.mx"
                  className="text-[#0056b3] underline hover:text-[#003d80]"
                >
                  titulacion@upchiapas.edu.mx
                </a>
              </li>
            </ul>
          </div>

          <div className="flex items-start gap-1.5 text-[12.5px] text-[#212529] leading-[1.5] mb-2.5">
            <AlertCircle className="w-4 h-4 text-[#dc3545] shrink-0 mt-0.5" />
            <p>
              <strong className="font-bold">
                Protege tu información, tu patrimonio y tu trayectoria académica.
              </strong>{' '}
              Infórmate, verifica y realiza tus trámites únicamente a través de los canales oficiales de la Universidad Politécnica de Chiapas.
            </p>
          </div>

          <p className="text-[13px] font-bold text-[#212529]">
            Tu proceso de formación y titulación merece información clara, oficial y confiable.{' '}
            <span className="text-[#dc3545]">¡No pongas en riesgo tus trámites!</span>
          </p>
        </article>
      </div>
    </div>
  );
};
