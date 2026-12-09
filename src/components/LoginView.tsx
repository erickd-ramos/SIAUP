import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock, User } from 'lucide-react';

interface LoginViewProps {
  expectedUsername: string;
  expectedPassword: string;
  onLoginSuccess: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  expectedUsername,
  expectedPassword,
  onLoginSuccess,
}) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario.trim() === expectedUsername && password === expectedPassword) {
      setErrorMsg(null);
      onLoginSuccess();
    } else {
      setErrorMsg('Usuario o contraseña incorrectos. Verifica tus datos.');
    }
  };

  return (
    <div className="siaup-login-bg w-full flex items-center justify-center p-4">
      <div className="w-[88%] max-w-[360px] md:w-full">
        <div className="bg-white/65 backdrop-blur-[2px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[6px] shadow-[0_10px_30px_rgba(0,0,0,0.28)] overflow-hidden">
          {/* Card Header */}
          <div className="px-4 py-3 text-center border-b border-black/10">
            <h1 className="text-[36px] font-bold text-[#212529] leading-tight tracking-tight">
              SIAUP
            </h1>
            <p className="text-[15px] font-bold text-[#212529]">Alumnos</p>
          </div>

          {/* Card Body */}
          <div className="p-5">
            <p className="text-[14.5px] text-[#212529] text-center mb-4">
              Entrar al sistema
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mb-3 bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] rounded-[4px] px-3 py-2 text-[12.5px] flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Usuario Input */}
              <div className="flex items-stretch">
                <input
                  type="text"
                  id="usuario"
                  name="usuario"
                  value={usuario}
                  onChange={(e) => {
                    setUsuario(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="usuario"
                  required
                  autoComplete="username"
                  className="flex-1 min-w-0 h-[38px] px-3 bg-white border border-[#ced4da] rounded-l-[4px] text-[14.5px] text-[#212529] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
                />
                <div className="w-[42px] bg-[#e9ecef] border border-l-0 border-[#ced4da] rounded-r-[4px] flex items-center justify-center text-[#495057]">
                  <User className="w-4 h-4" />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex items-stretch">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="pass"
                  name="pass"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="contraseña"
                  required
                  autoComplete="current-password"
                  className="flex-1 min-w-0 h-[38px] px-3 bg-white border border-[#ced4da] rounded-l-[4px] text-[14.5px] text-[#212529] placeholder:text-[#6c757d] focus:outline-none focus:border-[#80bdff]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Mostrar u ocultar contraseña"
                  className="w-[42px] bg-[#e9ecef] hover:bg-[#dde2e6] border border-l-0 border-[#ced4da] rounded-r-[4px] flex items-center justify-center text-[#495057] cursor-pointer transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Submit Button */}
              <div className="pt-1 flex justify-center">
                <button
                  type="submit"
                  className="w-full md:w-[170px] h-[38px] bg-[#007bff] hover:bg-[#0069d9] text-white text-[14.5px] font-normal rounded-[4px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Iniciar Sesión</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
