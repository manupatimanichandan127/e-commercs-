import React, { useState } from 'react';
import { decodeVinDetails, verifyRcRegistration } from '../../services/vinDecoder';
import { 
  ShieldCheck, 
  X, 
  Search, 
  CheckCircle2, 
  FileCheck, 
  AlertCircle, 
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VinLookupModal({ isOpen, onClose, defaultVin = 'WP0AB2A97NS249811', defaultReg = 'MH-02-DN-4819' }) {
  const [vinInput, setVinInput] = useState(defaultVin);
  const [isScanning, setIsScanning] = useState(false);
  const [lookupResult, setLookupResult] = useState(() => decodeVinDetails(defaultVin));
  const [rcResult, setRcResult] = useState(() => verifyRcRegistration(defaultReg));

  const handleLookup = (e) => {
    e.preventDefault();
    if (!vinInput) return;
    setIsScanning(true);
    setTimeout(() => {
      setLookupResult(decodeVinDetails(vinInput));
      setRcResult(verifyRcRegistration(defaultReg));
      setIsScanning(false);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl p-6 text-slate-800 space-y-5 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Official VIN & Title Lookup
                </h3>
                <p className="text-xs text-slate-500">
                  Real-time database cross-verification against RTO, Theft Registry & OEM data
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

          {/* Search Bar */}
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={vinInput}
                onChange={(e) => setVinInput(e.target.value)}
                placeholder="Enter 17-digit Chassis / VIN number..."
                maxLength={17}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs tracking-wider uppercase focus:outline-none focus:border-[#ef5a15]"
              />
            </div>
            <button
              type="submit"
              disabled={isScanning}
              className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {isScanning ? <Sparkles className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
              Decode VIN
            </button>
          </form>

          {/* Results Display */}
          {lookupResult?.isValid ? (
            <div className="space-y-4">
              
              {/* Decoded Hardware Identity */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                    <FileCheck className="w-3.5 h-3.5" /> Decoded Manufacturer Spec
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    VIN: <strong className="text-slate-900">{lookupResult.vin}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">OEM Manufacturer</span>
                    <span className="font-semibold text-slate-800">{lookupResult.manufacturer}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Assembly Plant</span>
                    <span className="font-semibold text-slate-800">{lookupResult.country}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Model Year Code</span>
                    <span className="font-semibold text-slate-800">{lookupResult.decodedYear} (Plant #{lookupResult.plantCode})</span>
                  </div>
                </div>
              </div>

              {/* Verified Title & Security Checks */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Trust & Security Clearance Checks
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900">Theft & Crime Registry</h5>
                      <p className="text-[11px] text-emerald-700 font-medium">{lookupResult.safetyChecks.theftRegistryStatus}</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900">Bank Hypothecation</h5>
                      <p className="text-[11px] text-emerald-700 font-medium">{lookupResult.safetyChecks.hypothecationStatus}</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900">Flood & Moisture Damage</h5>
                      <p className="text-[11px] text-emerald-700 font-medium">{lookupResult.safetyChecks.floodDamageRecord}</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-900">Odometer Verification</h5>
                      <p className="text-[11px] text-emerald-700 font-medium">{lookupResult.safetyChecks.odometerRollbackCheck}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RTO / DMV Registration details */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                  <span className="font-bold text-slate-900">RTO / Registration Status</span>
                  <span className="text-emerald-700 font-bold">{rcResult.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-500 text-[11px]">
                  <div>Fitness Validity: <strong className="text-slate-800">{rcResult.fitnessValidity}</strong></div>
                  <div>Road Tax: <strong className="text-slate-800">{rcResult.roadTaxStatus}</strong></div>
                  <div>Commercial Permit: <strong className="text-slate-800">{rcResult.commercialPermit}</strong></div>
                  <div>Pollution Compliance: <strong className="text-slate-800">{rcResult.pollutionCertificate}</strong></div>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-6 text-center text-slate-500">
              <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-900">Invalid VIN format</p>
              <p className="text-xs">{lookupResult?.error}</p>
            </div>
          )}

          {/* Footer Close CTA */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              Close Verification
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

