import React, { useState } from 'react';
import { generateInspectionReportPdf } from '../../services/pdfService';
import { 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Disc
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function InspectionReportView({ car }) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const report = car.inspectionReport || {
    overallScore: 98,
    totalPointsChecked: 200,
    passedPoints: 197,
    attentionPoints: 3,
    failedPoints: 0,
    inspectionDate: '2025-02-18',
    certifiedBy: 'Lead Inspector Nathan Drake (ID #RV-4029)',
    obdStatus: 'PASS - Zero active DTC fault codes',
    tyreTreadDepths: {
      frontLeft: 6.8,
      frontRight: 6.7,
      rearLeft: 6.4,
      rearRight: 6.4,
      status: 'EXCELLENT (85% life remaining)'
    },
    brakePadWear: {
      frontPads: 88,
      rearPads: 85,
      rotors: 'Pristine, 0 scoring'
    },
    categories: [
      {
        name: 'Engine & Transmission',
        score: 100,
        items: [
          { label: 'Boost Pressure & Actuator Test', status: 'PASS', notes: 'Boost holds steady at 1.2 bar without spool delay' },
          { label: 'Engine Oil Viscosity & Cold Start Noise', status: 'PASS', notes: '0W-40 fresh, zero lifter noise' },
          { label: 'Gearbox Engagement & Shift Timing', status: 'PASS', notes: 'Seamless clutch transitions across all gears' }
        ]
      }
    ]
  };

  const categories = report.categories || [];
  const currentCategory = categories[activeCategoryIndex] || categories[0];

  const handleDownloadPdf = () => {
    try {
      generateInspectionReportPdf(car);
      toast.success('Inspection Report PDF downloaded successfully!', { icon: '📄' });
    } catch (err) {
      console.error(err);
      toast.error('Failed to generate PDF');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-slate-800">
      
      {/* Header with Score & Download CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-orange-50 text-[#ef5a15]">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              200-Point Diagnostic Inspection Report
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Inspected on {report.inspectionDate} by <strong className="text-slate-700">{report.certifiedBy}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Score</span>
              <span className="text-base font-extrabold text-[#ef5a15]">
                {report.overallScore || 98} / 100
              </span>
            </div>
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
              A+
            </div>
          </div>

          <button
            onClick={handleDownloadPdf}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#ef5a15]" />
            PDF Report
          </button>
        </div>
      </div>

      {/* Summary Score Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
          <span className="text-[10px] uppercase font-semibold text-slate-500 block">Total Checks</span>
          <span className="text-base font-bold text-slate-900">{report.totalPointsChecked || 200}</span>
        </div>
        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3 text-center">
          <span className="text-[10px] uppercase font-semibold text-emerald-700 flex items-center justify-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Passed
          </span>
          <span className="text-base font-bold text-emerald-800">{report.passedPoints || 197}</span>
        </div>
        <div className="bg-orange-50/60 border border-orange-200 rounded-xl p-3 text-center">
          <span className="text-[10px] uppercase font-semibold text-orange-700 flex items-center justify-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Minor
          </span>
          <span className="text-base font-bold text-orange-800">{report.attentionPoints || 3}</span>
        </div>
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
          <span className="text-[10px] uppercase font-semibold text-slate-500 block">Structural Defects</span>
          <span className="text-base font-bold text-slate-900">0 (Clean)</span>
        </div>
      </div>

      {/* Tyre Tread Depths & Brake Health Visual Gauges */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Disc className="w-4 h-4 text-[#ef5a15]" />
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Tyre Tread & Brake Wear Health
            </h4>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700">
            {report.tyreTreadDepths?.status || 'EXCELLENT (85% life remaining)'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {report.tyreTreadDepths && (
            <>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-500 block">Front Left (FL)</span>
                <span className="text-xs font-bold text-slate-900">{report.tyreTreadDepths.frontLeft} mm</span>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(report.tyreTreadDepths.frontLeft / 8) * 100}%` }} />
                </div>
              </div>

              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-500 block">Front Right (FR)</span>
                <span className="text-xs font-bold text-slate-900">{report.tyreTreadDepths.frontRight} mm</span>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(report.tyreTreadDepths.frontRight / 8) * 100}%` }} />
                </div>
              </div>

              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-500 block">Rear Left (RL)</span>
                <span className="text-xs font-bold text-slate-900">{report.tyreTreadDepths.rearLeft} mm</span>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(report.tyreTreadDepths.rearLeft / 8) * 100}%` }} />
                </div>
              </div>

              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-500 block">Rear Right (RR)</span>
                <span className="text-xs font-bold text-slate-900">{report.tyreTreadDepths.rearRight} mm</span>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(report.tyreTreadDepths.rearRight / 8) * 100}%` }} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-100">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                activeCategoryIndex === idx
                  ? 'bg-[#ef5a15] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{cat.name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded ${
                activeCategoryIndex === idx ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {cat.score}%
              </span>
            </button>
          ))}
        </div>

        {/* Checkpoint list for current category */}
        {currentCategory && (
          <div className="mt-3 space-y-2">
            {currentCategory.items?.map((item, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">
                    {item.status === 'PASS' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : item.status === 'ATTENTION' ? (
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-slate-900">
                      {item.label}
                    </h5>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {item.notes || 'Verified to factory tolerances'}
                    </p>
                  </div>
                </div>

                <div className="self-end sm:self-center">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                    item.status === 'PASS'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : item.status === 'ATTENTION'
                      ? 'bg-orange-50 text-orange-700 border border-orange-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

