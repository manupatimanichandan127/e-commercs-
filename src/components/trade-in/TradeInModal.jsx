import React, { useState } from 'react';
import { calculateCarValuation } from '../../services/valuationEngine';
import { BRAND_MODELS_DATA } from '../../data/brandsAndModels';
import { useTransactionStore } from '../../store/useTransactionStore';
import { RefreshCw, X, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TradeInModal({ isOpen, onClose, onApplyCredit }) {
  const { addTradeInQuote } = useTransactionStore();

  const [make, setMake] = useState('Honda');
  const [model, setModel] = useState('City ZX');
  const [year, setYear] = useState(2021);
  const [kmDriven, setKmDriven] = useState(38000);
  const [condition, setCondition] = useState('GOOD');
  const [accidentHistory, setAccidentHistory] = useState('CLEAN');
  const [quoteResult, setQuoteResult] = useState(null);

  if (!isOpen) return null;

  const handleCalculate = (e) => {
    e.preventDefault();
    const val = calculateCarValuation({
      make,
      model,
      year,
      kmDriven,
      condition,
      accidentHistory
    });

    addTradeInQuote({
      make,
      model,
      year,
      kmDriven,
      estimatedValue: val.instantCashOffer
    });

    setQuoteResult(val);
  };

  const handleApply = () => {
    if (quoteResult && onApplyCredit) {
      onApplyCredit(quoteResult.instantCashOffer);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl p-6 text-slate-800 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Instant Trade-In Valuation
                </h3>
                <p className="text-xs text-slate-500">
                  Value your old car and deduct directly from purchase price
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!quoteResult ? (
            <form onSubmit={handleCalculate} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Make</label>
                  <select
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                  >
                    {BRAND_MODELS_DATA.map(b => (
                      <option key={b.brand} value={b.brand}>{b.brand}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Model</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Registration Year</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                  >
                    {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016].map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Kilometers Driven</label>
                  <input
                    type="number"
                    value={kmDriven}
                    onChange={(e) => setKmDriven(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-mono focus:outline-none focus:border-[#ef5a15]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Accident History</label>
                <select
                  value={accidentHistory}
                  onChange={(e) => setAccidentHistory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                >
                  <option value="CLEAN">Clean Title (0 Accidents)</option>
                  <option value="MINOR_COSMETIC">Minor Scratches / Paint Touchups</option>
                  <option value="REPAINTED_PANELS">Multiple Panels Resprayed</option>
                  <option value="STRUCTURAL_DAMAGE">Structural Damage Repaired</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Calculate Trade-In Value
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 text-center space-y-1.5">
                <span className="text-xs uppercase font-bold text-emerald-800">
                  Guaranteed Trade-In Value
                </span>
                <div className="text-3xl font-extrabold text-emerald-700 font-mono">
                  ${quoteResult.instantCashOffer.toLocaleString()}
                </div>
                <p className="text-xs text-emerald-800">
                  Direct discount applied immediately toward your total.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <div className="flex justify-between">
                  <span>Old Vehicle:</span>
                  <strong className="text-slate-900">{year} {make} {model}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Mileage:</span>
                  <strong className="text-slate-900">{kmDriven.toLocaleString()} km</strong>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setQuoteResult(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs text-slate-700 font-semibold transition-colors"
                >
                  Recalculate
                </button>
                <button
                  onClick={handleApply}
                  className="flex-1 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <Check className="w-4 h-4" />
                  Apply Discount
                </button>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

