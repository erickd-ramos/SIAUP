import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Barcode,
  CheckCircle2,
  CreditCard,
  Info,
  Landmark,
  Printer,
  X,
} from 'lucide-react';
import {
  PAYMENT_CONCEPTS,
  PAYMENT_METHODS,
  PaymentConceptItem,
  PaymentMethodId,
} from '../data/paymentsAndFormats';
import { STUDENT_PROFILE } from '../data/navigation';

export const PaymentsView: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodId | null>(null);
  const [generatedSlip, setGeneratedSlip] = useState<{
    method: PaymentMethodId;
    concept: PaymentConceptItem;
    reference: string;
  } | null>(null);

  const handleToggleMethod = (method: PaymentMethodId) => {
    setSelectedMethod((prev) => (prev === method ? null : method));
  };

  const handleGenerateReference = (concept: PaymentConceptItem) => {
    if (!selectedMethod) return;
    const suffix =
      selectedMethod === 'oxxo' ? '948102' : selectedMethod === 'spei' ? '772019' : '503841';
    setGeneratedSlip({
      method: selectedMethod,
      concept,
      reference: `${concept.referencePrefix}${suffix}`,
    });
  };

  const currentMethodInfo = selectedMethod ? PAYMENT_METHODS[selectedMethod] : null;

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      {/* Page Title */}
      <h1 className="text-[24px] font-normal text-[#212529] leading-tight mb-3">
        Pagos
      </h1>

      {/* Main Card */}
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center justify-center w-5 h-4 bg-[#212529] text-white rounded-[2px] text-[10px] font-bold shrink-0">
            $
          </span>
          <h2 className="text-[15px] font-normal text-[#212529]">
            Métodos de pago
          </h2>
          <span className="text-[12px] text-[#6c757d]">
            Selecciona un método para ver instrucciones y conceptos disponibles.
          </span>
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-3.5">
          {/* Notice Box: Terminal bancaria */}
          <div className="bg-white border border-[#dee2e6] border-l-[4px] border-l-[#28a745] rounded-[4px] px-4 py-3 flex items-start gap-3">
            <CreditCard className="w-[22px] h-[22px] text-[#28a745] shrink-0 mt-0.5" />
            <div className="min-w-0 space-y-0.5 text-[12.5px] leading-[1.45]">
              <p className="font-bold text-[#28a745] text-[13px]">
                Opción adicional de pago: Terminal bancaria
              </p>
              <p className="text-[#212529]">
                Puedes acudir directamente a{' '}
                <strong className="font-bold">Servicios Escolares de la Universidad</strong>{' '}
                para realizar tus pagos con tarjeta de crédito o débito.
              </p>
              <p className="font-bold text-[#dc3545]">
                Último día para realizar pagos presenciales: miércoles 15 de diciembre de 2026.
              </p>
              <p className="text-[#212529]">
                Después de esta fecha no habrá atención presencial debido al periodo vacacional de la Universidad. Te recomendamos realizar tus pagos por terminal con anticipación.
              </p>
              <p className="pt-1.5 flex items-center gap-1.5 text-[11.5px] text-[#28a745]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#28a745] shrink-0" />
                <span>
                  <strong className="font-bold">Servicio restablecido:</strong>{' '}
                  La generación de referencias y los pagos en OXXO ya se encuentran disponibles con normalidad. Agradecemos tu paciencia y comprensión.
                </span>
              </p>
            </div>
          </div>

          {/* Method Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleToggleMethod('ventanilla')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[13px] border transition-colors cursor-pointer ${
                selectedMethod === 'ventanilla'
                  ? 'bg-[#007bff] border-[#007bff] text-white'
                  : 'bg-white border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white'
              }`}
            >
              <Landmark className="w-3.5 h-3.5 shrink-0" />
              <span>Ventanilla</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleMethod('spei')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[13px] border transition-colors cursor-pointer ${
                selectedMethod === 'spei'
                  ? 'bg-[#28a745] border-[#28a745] text-white'
                  : 'bg-white border-[#28a745] text-[#28a745] hover:bg-[#28a745] hover:text-white'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
              <span>SPEI</span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleMethod('oxxo')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[13px] border transition-colors cursor-pointer ${
                selectedMethod === 'oxxo'
                  ? 'bg-[#ffc107] border-[#ffc107] text-[#212529]'
                  : 'bg-white border-[#ffc107] text-[#e0a800] hover:bg-[#ffc107] hover:text-[#212529]'
              }`}
            >
              <Barcode className="w-3.5 h-3.5 shrink-0" />
              <span>OXXO</span>
            </button>
          </div>

          {/* Default Info Banner or Selected Method Details */}
          {!currentMethodInfo ? (
            <div className="bg-[#17a2b8] text-white rounded-[4px] px-4 py-3 flex items-center gap-2 text-[13.5px] font-bold">
              <Info className="w-4 h-4 text-white shrink-0" />
              <span>
                Da clic en un método de pago para ver los conceptos disponibles y las instrucciones.
              </span>
            </div>
          ) : (
            <div className="space-y-4 pt-1">
              {/* Instructions Card */}
              <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-4">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                  <h3 className="text-[14px] font-bold text-[#212529]">
                    {currentMethodInfo.title}
                  </h3>
                  <span className="inline-block bg-[#17a2b8] text-white text-[11px] font-bold px-2 py-[2px] rounded-[3px]">
                    Aplicación: {currentMethodInfo.applicationTime}
                  </span>
                </div>

                {currentMethodInfo.bankDetails && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                    {currentMethodInfo.bankDetails.map((detail) => (
                      <div
                        key={detail.label}
                        className="bg-white border border-[#dee2e6] rounded-[3px] px-3 py-2"
                      >
                        <p className="text-[11px] text-[#6c757d]">{detail.label}</p>
                        <p className="text-[12.5px] font-bold text-[#212529] font-mono-tabular">
                          {detail.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <ol className="list-decimal pl-5 space-y-1 text-[12.5px] text-[#212529]">
                  {currentMethodInfo.instructions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              {/* Concepts Table */}
              <div className="overflow-x-auto border border-[#dee2e6] rounded-[4px]">
                <table className="w-full border-collapse text-left min-w-[600px]">
                  <thead>
                    <tr className="bg-[#f4f6f9] border-b border-[#dee2e6] text-[12px] font-bold text-[#212529]">
                      <th className="py-2 px-3">Concepto disponible</th>
                      <th className="py-2 px-3 text-right w-[130px]">Importe</th>
                      <th className="py-2 px-3 text-center w-[180px]">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PAYMENT_CONCEPTS.map((item, idx) => (
                      <tr
                        key={item.id}
                        className={`border-b border-[#eceff1] last:border-b-0 text-[12.5px] ${
                          idx % 2 === 1 ? 'bg-[#f8f9fa]' : 'bg-white'
                        }`}
                      >
                        <td className="py-2.5 px-3 text-[#212529]">{item.concept}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-[#212529] font-mono-tabular">
                          ${item.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleGenerateReference(item)}
                            className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[11.5px] font-semibold px-3 py-1 rounded-[3px] cursor-pointer transition-colors"
                          >
                            Generar referencia
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Reference Slip Modal */}
      {generatedSlip && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-slip-title"
        >
          <div className="bg-white w-full max-w-[500px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <h3 id="payment-slip-title" className="text-[14.5px] font-bold text-[#212529]">
                Ficha de Pago Referenciado ({PAYMENT_METHODS[generatedSlip.method].label})
              </h3>
              <button
                type="button"
                onClick={() => setGeneratedSlip(null)}
                aria-label="Cerrar ficha"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-[12.5px]">
              <div className="bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3 space-y-1">
                <p>
                  <strong className="font-bold">Alumno:</strong> {STUDENT_PROFILE.fullName}
                </p>
                <p>
                  <strong className="font-bold">Matrícula:</strong> {STUDENT_PROFILE.matricula}
                </p>
                <p>
                  <strong className="font-bold">Programa:</strong> {STUDENT_PROFILE.program}
                </p>
              </div>

              <div className="border border-[#dee2e6] rounded-[4px] p-3 space-y-1.5">
                <p>
                  <strong className="font-bold">Concepto:</strong> {generatedSlip.concept.concept}
                </p>
                <p>
                  <strong className="font-bold">Importe:</strong>{' '}
                  <span className="font-mono-tabular font-bold text-[#28a745]">
                    ${generatedSlip.concept.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                  </span>
                </p>
                <p>
                  <strong className="font-bold">Línea de captura / Referencia:</strong>{' '}
                  <span className="font-mono-tabular font-bold text-[#007bff]">
                    {generatedSlip.reference}
                  </span>
                </p>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white text-[12px] font-semibold px-3 py-1.5 rounded-[3px] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir</span>
              </button>
              <button
                type="button"
                onClick={() => setGeneratedSlip(null)}
                className="bg-[#6c757d] hover:bg-[#5a6268] text-white text-[12px] font-semibold px-3 py-1.5 rounded-[3px] cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
