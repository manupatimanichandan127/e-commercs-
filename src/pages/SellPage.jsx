import React from 'react';
import { useNavigate } from 'react-router-dom';
import ValuationWizard from '../components/sell/ValuationWizard';
import { 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  Award
} from 'lucide-react';

export default function SellPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#ef5a15] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Instant Cars Valuation</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight">
          Sell Your Car at the Right Price.
        </h1>

        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
          Get an instant algorithmic valuation backed by real-time market data. Free doorstep inspection and same-day payment.
        </p>
      </div>

      {/* 4-Step Valuation Wizard Component */}
      <ValuationWizard onComplete={(newCarId) => navigate(`/car/${newCarId}`)} />

      {/* How the Valuation Math Works */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5 text-slate-800">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="p-2.5 rounded-xl bg-orange-50 text-[#ef5a15]">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">
              How Revault Calculates Your Car's Value
            </h3>
            <p className="text-xs text-slate-500">
              Calibrated against 120,000+ real-world automotive market transactions
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
            <span className="font-bold text-slate-900 text-sm block">1. Year & Age Curve</span>
            <p className="text-slate-500 leading-relaxed">
              Exit depreciation benchmarks account for model year and brand-specific residual value floors.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
            <span className="font-bold text-slate-900 text-sm block">2. Mileage Ratio</span>
            <p className="text-slate-500 leading-relaxed">
              Standard 12,000 km/year baseline. Low-mileage vehicles earn premium appraisal values.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
            <span className="font-bold text-slate-900 text-sm block">3. Ownership & Title Record</span>
            <p className="text-slate-500 leading-relaxed">
              Single-owner cars and clean title history retain maximum fair marketplace value.
            </p>
          </div>
        </div>
      </div>

      {/* Selling Advantages */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ef5a15] flex items-center justify-center mx-auto mb-2">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Instant Buyout</h4>
          <p className="text-xs text-slate-500">
            Accept our verified offer and get funds transferred directly into your bank account.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Free Doorstep Inspection</h4>
          <p className="text-xs text-slate-500">
            Our certified evaluator visits your location with complete 200-point diagnostic tools.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Free Paperwork & RC Transfer</h4>
          <p className="text-xs text-slate-500">
            We handle RTO transfer, loan NOC clearances, and all legal documentation at no extra cost.
          </p>
        </div>
      </div>

    </div>
  );
}

