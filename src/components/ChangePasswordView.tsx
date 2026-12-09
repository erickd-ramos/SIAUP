import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Key,
  Lock,
  Save,
  ShieldCheck,
} from 'lucide-react';

interface ChangePasswordViewProps {
  currentPassword: string;
  onPasswordUpdated: (nextPassword: string) => void;
}

export const ChangePasswordView: React.FC<ChangePasswordViewProps> = ({
  currentPassword,
  onPasswordUpdated,
}) => {
  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const [confirmar, setConfirmar] = useState('');

  const [showActual, setShowActual] = useState(false);
  const [showNueva, setShowNueva] = useState(false);
  const [showConfirmar, setShowConfirmar] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (actual !== currentPassword) {
      setFeedback({
        type: 'error',
        text: 'La contraseña actual ingresada es incorrecta.',
      });
      return;
    }
    if (nueva.length < 8) {
      setFeedback({
        type: 'error',
        text: 'La nueva contraseña debe contener al menos 8 caracteres.',
      });
      return;
    }
    if (nueva !== confirmar) {
      setFeedback({
        type: 'error',
        text: 'La confirmación no coincide con la nueva contraseña.',
      });
      return;
    }

    onPasswordUpdated(nueva);
    setActual('');
    setNueva('');
    setConfirmar('');
    setFeedback({
      type: 'success',
      text: 'Tu contraseña ha sido actualizada correctamente.',
    });
  };

  return (
    <div className="max-w-[980px] mx-auto px-3 sm:px-4 pt-4 pb-8">
      <section className="bg-white border border-[#dee2e6] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Blue Header */}
        <div className="bg-[#007bff] text-white px-4 py-2.5 flex items-center justify-center gap-1.5">
          <Key className="w-4 h-4 shrink-0" />
          <h1 className="text-[15px] font-normal">Cambio de contraseña</h1>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-3.5">
          {/* Cyan Instructions Box */}
          <div className="bg-[#17a2b8] text-white rounded-[4px] px-4 py-3 text-[12.5px] space-y-1.5">
            <p className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>
                Para cambiar tu contraseña, primero debes ingresar tu{' '}
                <strong className="font-bold">contraseña actual.</strong>
              </span>
            </p>
            <p className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>
                La nueva contraseña debe contener{' '}
                <strong className="font-bold">al menos 8 caracteres.</strong>
              </span>
            </p>
          </div>

          {feedback && (
            <div
              role="alert"
              className={`rounded-[4px] px-4 py-2.5 text-[12.5px] flex items-center gap-2 border ${
                feedback.type === 'success'
                  ? 'bg-[#d4edda] border-[#c3e6cb] text-[#155724]'
                  : 'bg-[#f8d7da] border-[#f5c6cb] text-[#721c24]'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Contraseña actual */}
          <div>
            <label
              htmlFor="pwd-actual"
              className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <Lock className="w-3.5 h-3.5 text-[#212529] shrink-0" />
              <span>Contraseña actual</span>
            </label>
            <div className="flex items-stretch">
              <input
                id="pwd-actual"
                type={showActual ? 'text' : 'password'}
                value={actual}
                onChange={(e) => setActual(e.target.value)}
                placeholder="Ingresa tu contraseña actual"
                required
                className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-[#ced4da] rounded-l-[4px] text-[13px] text-[#495057] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
              />
              <button
                type="button"
                onClick={() => setShowActual((prev) => !prev)}
                aria-label="Mostrar u ocultar contraseña actual"
                className="w-[40px] bg-[#e9ecef] hover:bg-[#dde2e6] border border-l-0 border-[#ced4da] rounded-r-[4px] flex items-center justify-center text-[#495057] cursor-pointer"
              >
                {showActual ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Nueva contraseña */}
          <div>
            <label
              htmlFor="pwd-nueva"
              className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <Key className="w-3.5 h-3.5 text-[#212529] shrink-0" />
              <span>Nueva contraseña</span>
            </label>
            <div className="flex items-stretch">
              <input
                id="pwd-nueva"
                type={showNueva ? 'text' : 'password'}
                value={nueva}
                onChange={(e) => setNueva(e.target.value)}
                placeholder="Ingresa tu nueva contraseña"
                required
                className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-[#ced4da] rounded-l-[4px] text-[13px] text-[#495057] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
              />
              <button
                type="button"
                onClick={() => setShowNueva((prev) => !prev)}
                aria-label="Mostrar u ocultar nueva contraseña"
                className="w-[40px] bg-[#e9ecef] hover:bg-[#dde2e6] border border-l-0 border-[#ced4da] rounded-r-[4px] flex items-center justify-center text-[#495057] cursor-pointer"
              >
                {showNueva ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Confirmar nueva contraseña */}
          <div>
            <label
              htmlFor="pwd-confirmar"
              className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#212529] mb-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#212529] shrink-0" />
              <span>Confirmar nueva contraseña</span>
            </label>
            <div className="flex items-stretch">
              <input
                id="pwd-confirmar"
                type={showConfirmar ? 'text' : 'password'}
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
                placeholder="Confirma tu nueva contraseña"
                required
                className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-[#ced4da] rounded-l-[4px] text-[13px] text-[#495057] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
              />
              <button
                type="button"
                onClick={() => setShowConfirmar((prev) => !prev)}
                aria-label="Mostrar u ocultar confirmación de contraseña"
                className="w-[40px] bg-[#e9ecef] hover:bg-[#dde2e6] border border-l-0 border-[#ced4da] rounded-r-[4px] flex items-center justify-center text-[#495057] cursor-pointer"
              >
                {showConfirmar ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Recommendations Box */}
          <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#ffc107] rounded-[4px] px-4 py-3">
            <h2 className="flex items-center gap-1.5 text-[13px] font-bold text-[#212529] mb-1">
              <ShieldCheck className="w-4 h-4 text-[#212529] shrink-0" />
              <span>Recomendaciones</span>
            </h2>
            <p className="text-[11.5px] text-[#495057]">
              Utiliza una contraseña segura que puedas recordar y evita compartirla con otras personas.
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#28a745] hover:bg-[#218838] text-white text-[13px] font-normal px-4 py-2 rounded-[4px] cursor-pointer transition-colors"
            >
              <Save className="w-3.5 h-3.5 shrink-0" />
              <span>Cambiar contraseña</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
