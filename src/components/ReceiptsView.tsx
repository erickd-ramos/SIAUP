import React, { useState } from 'react';
import {
  Clock,
  CreditCard,
  FileText,
  Info,
  List,
  Printer,
  X,
} from 'lucide-react';
import { RECEIPT_RECORDS, ReceiptRecord } from '../data/paymentsAndFormats';
import { STUDENT_PROFILE } from '../data/navigation';

export const ReceiptsView: React.FC = () => {
  const [selectedReceipt, setSelectedReceipt] = useState<ReceiptRecord | null>(null);

  return (
    <div className="px-3 sm:px-4 pt-3 pb-8">
      <section className="bg-white border border-[#dee2e6] border-t-[3px] border-t-[#007bff] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-[#dee2e6] flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-[#212529] shrink-0" />
            <h1 className="text-[15px] font-normal text-[#212529]">
              Historial de pagos
            </h1>
          </div>

          <span className="inline-block rounded-[3px] bg-[#28a745] text-white text-[11px] font-bold px-2 py-[2px] font-mono-tabular">
            {RECEIPT_RECORDS.length} pago(s)
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[540px] md:min-w-[780px]">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-[#dee2e6] text-[12px] font-bold text-[#212529]">
                <th className="py-2.5 px-3 text-center w-[56px]">#</th>
                <th className="py-2.5 px-3 text-center w-[110px]">ID</th>
                <th className="py-2.5 px-3 text-center w-[130px]">Banco</th>
                <th className="py-2.5 px-3 text-center w-[190px]">Fecha</th>
                <th className="py-2.5 px-3">Concepto</th>
                <th className="py-2.5 px-3 text-center w-[120px]">Importe</th>
                <th className="py-2.5 px-3 text-center w-[100px]">Recibo</th>
              </tr>
            </thead>
            <tbody>
              {RECEIPT_RECORDS.map((row, idx) => (
                <tr
                  key={row.id}
                  className={`border-b border-[#dee2e6] text-[12.5px] ${
                    idx % 2 === 1 ? 'bg-[#fafbfc]' : 'bg-white'
                  } hover:bg-[#f4f6f9] transition-colors`}
                >
                  <td className="py-2.5 px-3 text-center align-middle">
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-[3px] bg-[#495057] text-white text-[10.5px] font-bold font-mono-tabular">
                      {row.index}
                    </span>
                  </td>

                  <td className="py-2.5 px-3 text-center align-middle font-bold text-[#212529] font-mono-tabular">
                    {row.id}
                  </td>

                  <td className="py-2.5 px-3 text-center align-middle">
                    <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#17a2b8] text-white text-[10px] font-bold px-2 py-[2px] whitespace-nowrap">
                      <CreditCard className="w-3 h-3 shrink-0" />
                      <span>{row.bank}</span>
                    </span>
                  </td>

                  <td className="py-2.5 px-2 sm:px-3 text-center align-middle text-[#6c757d] text-[12px] font-mono-tabular md:whitespace-nowrap">
                    <span className="inline-flex flex-col md:flex-row items-center gap-0.5 md:gap-1.5 leading-tight">
                      <Clock className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />
                      <span>{row.date}</span>
                    </span>
                  </td>

                  <td className="py-2.5 px-3 align-middle">
                    <p className="text-[#212529] leading-snug">{row.concept}</p>
                    <p className="text-[11px] text-[#6c757d] font-mono-tabular">
                      Transacción: {row.transaction}
                    </p>
                  </td>

                  <td className="py-2.5 px-3 text-center align-middle font-bold text-[#212529] font-mono-tabular whitespace-nowrap">
                    ${row.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  <td className="py-2.5 px-3 text-center align-middle">
                    <button
                      type="button"
                      onClick={() => setSelectedReceipt(row)}
                      className="inline-flex items-center gap-1 bg-[#007bff] hover:bg-[#0069d9] text-white text-[11.5px] font-semibold px-2.5 py-1 rounded-[3px] cursor-pointer transition-colors"
                    >
                      <FileText className="w-3 h-3 shrink-0" />
                      <span>Ver</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#f8f9fa] border-b border-[#dee2e6]">
                <td colSpan={6} className="py-2.5 px-3 text-right text-[12px] font-bold text-[#212529]">
                  TOTAL
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span className="inline-block rounded-full bg-[#343a40] text-white text-[10.5px] font-bold px-2.5 py-[2px] whitespace-nowrap">
                    {RECEIPT_RECORDS.length} movimientos.
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Bottom Helper Caption */}
        <div className="px-4 py-3 bg-[#fafbfc] flex items-center justify-center gap-1.5 text-[11.5px] text-[#6c757d]">
          <Info className="w-3.5 h-3.5 text-[#6c757d] shrink-0" />
          <span>
            Da clic en <strong className="font-bold text-[#495057]">Ver</strong> para abrir el recibo en una nueva pestaña.
          </span>
        </div>
      </section>

      {/* Printable Official Receipt Modal */}
      {selectedReceipt && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
        >
          <div className="bg-white w-full max-w-[540px] rounded-[4px] border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#007bff]" />
                <h2 id="receipt-modal-title" className="text-[14.5px] font-bold text-[#212529]">
                  Comprobante de Pago Institucional · Folio #{selectedReceipt.id}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                aria-label="Cerrar recibo"
                className="p-1 text-[#6c757d] hover:text-[#212529] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-[12.5px]">
              <div className="flex items-center justify-between gap-3 border-b border-[#dee2e6] pb-3">
                <div>
                  <p className="font-bold text-[14px] text-[#212529]">
                    Universidad Politécnica de Chiapas
                  </p>
                  <p className="text-[11.5px] text-[#6c757d]">
                    Dirección de Finanzas y Servicios Escolares
                  </p>
                </div>
                <span className="inline-block rounded-[3px] bg-[#28a745] text-white text-[11px] font-bold px-2.5 py-1">
                  PAGADO
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-[4px] p-3">
                <div>
                  <p className="text-[11px] text-[#6c757d]">Estudiante</p>
                  <p className="font-bold text-[#212529]">{STUDENT_PROFILE.fullName}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6c757d]">Matrícula</p>
                  <p className="font-bold text-[#212529] font-mono-tabular">
                    {STUDENT_PROFILE.matricula}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-[11px] text-[#6c757d]">Programa Educativo</p>
                  <p className="font-medium text-[#212529]">{STUDENT_PROFILE.program}</p>
                </div>
              </div>

              <div className="border border-[#dee2e6] rounded-[4px] overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-[#eceff1]">
                      <td className="py-2 px-3 bg-[#f8f9fa] font-bold text-[#495057] w-[140px]">
                        Concepto
                      </td>
                      <td className="py-2 px-3 text-[#212529]">{selectedReceipt.concept}</td>
                    </tr>
                    <tr className="border-b border-[#eceff1]">
                      <td className="py-2 px-3 bg-[#f8f9fa] font-bold text-[#495057]">
                        Banco / Medio
                      </td>
                      <td className="py-2 px-3 text-[#212529]">{selectedReceipt.bank}</td>
                    </tr>
                    <tr className="border-b border-[#eceff1]">
                      <td className="py-2 px-3 bg-[#f8f9fa] font-bold text-[#495057]">
                        Transacción
                      </td>
                      <td className="py-2 px-3 font-mono-tabular text-[#212529]">
                        {selectedReceipt.transaction}
                      </td>
                    </tr>
                    <tr className="border-b border-[#eceff1]">
                      <td className="py-2 px-3 bg-[#f8f9fa] font-bold text-[#495057]">
                        Fecha y hora
                      </td>
                      <td className="py-2 px-3 font-mono-tabular text-[#212529]">
                        {selectedReceipt.date}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 bg-[#f8f9fa] font-bold text-[#495057]">
                        Importe total
                      </td>
                      <td className="py-2 px-3 font-bold font-mono-tabular text-[14px] text-[#28a745]">
                        ${selectedReceipt.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} MXN
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#f8f9fa] border-t border-[#dee2e6] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-[12px] font-semibold px-3 py-1.5 rounded-[3px] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir recibo</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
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
