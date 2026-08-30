import React from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { generateInvoicePdf } from '../../services/pdfService';
import { 
  FileText, 
  CheckCircle2, 
  Download, 
  FileCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function DocumentTrackerView({ transaction }) {
  const { updateDocumentStep } = useTransactionStore();

  const steps = transaction.documentChecklist || [];
  const completedCount = steps.filter(s => s.status === 'COMPLETED').length;
  const progressPct = Math.round((completedCount / steps.length) * 100);

  const handleDownloadInvoice = () => {
    generateInvoicePdf(transaction, {
      make: transaction.carTitle?.split(' ')[1] || 'Porsche',
      model: transaction.carTitle?.split(' ').slice(2).join(' ') || '911',
      year: 2022,
      price: transaction.agreedPrice,
      kmDriven: 14200,
      fuelType: 'Petrol',
      trustData: {
        vin: transaction.vin || 'WP0AB2A97NS249811',
        registrationNumber: 'MH-02-DN-4819'
      }
    });
    toast.success('Invoice & Receipt downloaded!', { icon: '📄' });
  };

  const handleDownloadForm29 = () => {
    // Generate text draft for Form 29 & 30
    const content = `=====================================================
FORM 29 & 30: NOTICE OF TRANSFER OF OWNERSHIP OF MOTOR VEHICLE
(To be filed in duplicate with State Transport Authority / RTO)
=====================================================
Registration No: MH-02-DN-4819
Chassis / VIN No: ${transaction.vin || 'WP0AB2A97NS249811'}
Vehicle: ${transaction.carTitle}
Transfer Date: ${new Date().toLocaleDateString()}

TRANSFEROR (SELLER):
Name: ${transaction.seller?.name || 'Marcus Vance'}
Address: Mumbai, Maharashtra

TRANSFEREE (BUYER):
Name: ${transaction.buyer?.name || 'Alex Mercer'}
Address: ${transaction.buyer?.address || 'Flat 402, Green Glen, Mumbai'}
Agreed Value: $${transaction.agreedPrice?.toLocaleString()} USD

DECLARATION:
I, the Transferor, have verified all credentials and hereby surrender the physical registration certificate (RC) to the Transferee.
Escrow Transaction ID: ${transaction.id}
Verified through Revault Motors Digital Trust Protocol.
=====================================================`;

    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `RTO_Form_29_30_${transaction.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Draft Form 29/30 downloaded!', { icon: '📝' });
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3.5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-orange-50 text-[#ef5a15]">
              <FileCheck className="w-4 h-4" />
            </span>
            <h3 className="text-base font-bold text-slate-900 font-display">
              RC Transfer & Document Tracker
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Escrow ID: <strong className="text-slate-800 font-mono">{transaction.id}</strong> • Tracking: <span className="text-[#ef5a15] font-mono">RTO-MH-2025-99210</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadInvoice}
            className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#ef5a15]" />
            Official Invoice (PDF)
          </button>

          <button
            onClick={handleDownloadForm29}
            className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            Draft Form 29/30
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500 font-semibold uppercase tracking-wider">Transfer Completion</span>
          <span className="font-bold text-[#ef5a15]">{progressPct}% ({completedCount}/{steps.length} Steps)</span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-[#ef5a15] transition-all duration-500 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Sequential Milestone Steps */}
      <div className="space-y-2.5">
        {steps.map((stepItem) => {
          const isDone = stepItem.status === 'COMPLETED';
          const isInProgress = stepItem.status === 'IN_PROGRESS';

          return (
            <div
              key={stepItem.step}
              className={`p-3.5 rounded-xl border transition-all ${
                isDone
                  ? 'bg-slate-50 border-emerald-200 text-slate-800'
                  : isInProgress
                  ? 'bg-orange-50/40 border-orange-300 shadow-xs'
                  : 'bg-slate-50/50 border-slate-200 text-slate-400'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-700'
                      : isInProgress
                      ? 'bg-[#ef5a15] text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : stepItem.step}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xs font-bold ${isDone || isInProgress ? 'text-slate-900' : 'text-slate-500'}`}>
                        {stepItem.title}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded ${
                        isDone ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        isInProgress ? 'bg-orange-50 text-orange-800 border border-orange-200 animate-pulse' :
                        'bg-slate-100 text-slate-400'
                      }`}>
                        {stepItem.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {stepItem.description}
                    </p>
                  </div>
                </div>

                {/* Status Toggle Action for Testing */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  {!isDone && (
                    <button
                      onClick={() => updateDocumentStep(transaction.id, stepItem.step, 'COMPLETED')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold border border-emerald-200 transition-colors"
                    >
                      Complete Step
                    </button>
                  )}
                  {isDone && (
                    <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

