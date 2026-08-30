import React from 'react';
import { Link } from 'react-router-dom';
import { useCompareStore } from '../../store/useCompareStore';
import { useCarStore } from '../../store/useCarStore';
import { Scale, X, ArrowRight, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { formatIndianPrice } from '../../data/indianCars';

export default function CompareFloatingDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useCompareStore();
  const { getCarById } = useCarStore();

  if (compareList.length === 0) return null;

  const comparedCars = compareList.map(id => getCarById(id)).filter(Boolean);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl bg-white border border-slate-300 rounded-2xl shadow-xl px-4 py-3 text-slate-900"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Header & Chips */}
          <div className="flex items-center gap-3 overflow-x-auto w-full sm:w-auto py-1">
            <div className="flex items-center gap-1.5 text-orange-600 font-bold text-sm shrink-0">
              <Scale className="w-5 h-5" />
              <span>Compare ({comparedCars.length}/3)</span>
            </div>

            <div className="flex items-center gap-2">
              {comparedCars.map((car) => (
                <div
                  key={car.id}
                  className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 shrink-0"
                >
                  <img
                    src={car.images?.hero}
                    alt={car.model}
                    className="w-8 h-8 rounded-lg object-cover"
                  />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-slate-800 truncate max-w-[110px]">
                      {car.make} {car.model}
                    </p>
                    <p className="text-[10px] text-[#ef5a15] font-bold">
                      {formatIndianPrice(car.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCompare(car.id)}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={clearCompare}
              className="px-3 py-2 rounded-xl text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>

            <Link
              to="/compare"
              className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs shadow-sm flex items-center gap-1.5 transition-colors"
            >
              Compare Cars
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}

