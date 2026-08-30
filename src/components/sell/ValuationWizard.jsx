import React, { useState } from 'react';
import { getModelImages } from '../../data/carImageCache.js';
import { BRAND_MODELS_DATA } from '../../data/brandsAndModels';
import { calculateCarValuation } from '../../services/valuationEngine';
import { useCarStore } from '../../store/useCarStore';
import { useAuthStore } from '../../store/useAuthStore';
import { formatIndianPrice, formatIndianNumber } from '../../data/indianCars';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Calculator, 
  Check,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ValuationWizard({ onComplete }) {
  const { addNewListing } = useCarStore();
  const { user } = useAuthStore();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    make: 'Maruti Suzuki',
    model: 'Brezza',
    variant: 'ZXi Plus 1.5L Smart Hybrid',
    year: 2022,
    kmDriven: 24000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Delhi NCR',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    condition: 'EXCELLENT',
    exteriorColor: 'Magma Grey',
    askingPrice: ''
  });

  const [valuationResult, setValuationResult] = useState(null);

  // Available models for currently selected make
  const currentBrandObj = BRAND_MODELS_DATA.find(b => b.brand === formData.make) || BRAND_MODELS_DATA[0];
  const availableModels = currentBrandObj.models;

  const handleMakeChange = (make) => {
    const brand = BRAND_MODELS_DATA.find(b => b.brand === make);
    const firstModel = brand?.models[0];
    setFormData(prev => ({
      ...prev,
      make,
      model: firstModel ? firstModel.name : '',
      bodyType: firstModel ? firstModel.bodyType : 'Sedan',
      fuelType: firstModel?.fuelTypes[0] || 'Petrol'
    }));
  };

  const handleCalculateValuation = () => {
    const result = calculateCarValuation({
      make: formData.make,
      model: formData.model,
      year: formData.year,
      kmDriven: formData.kmDriven,
      ownerCount: formData.ownerCount,
      accidentHistory: formData.accidentHistory,
      condition: formData.condition,
      fuelType: formData.fuelType,
      transmission: formData.transmission
    });
    setValuationResult(result);
    setFormData(prev => ({ ...prev, askingPrice: result.fairMarketValue }));
    setStep(4);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
  };

  const handlePublishListing = () => {
    const finalPrice = Number(formData.askingPrice) || valuationResult?.fairMarketValue || 35000;
    const newCarId = addNewListing({
      ...formData,
      price: finalPrice,
      originalMsrp: valuationResult?.baseMsrp || finalPrice * 1.3,
      inspectionScore: 96,
      images: getModelImages(formData.make, formData.model),
      seller: {
        id: user.id || 'sel-current',
        name: user.name || 'Marcus Vance',
        type: 'VERIFIED_OWNER',
        rating: 5.0,
        reviewCount: 1,
        city: formData.location
      }
    });

    if (onComplete) onComplete(newCarId);
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 max-w-3xl mx-auto text-slate-800">
      
      {/* Step Indicator Wizard */}
      <div className="flex items-center justify-between relative pb-4 border-b border-slate-100">
        {[
          { num: 1, title: 'Car Info' },
          { num: 2, title: 'Usage' },
          { num: 3, title: 'Condition' },
          { num: 4, title: 'Valuation' }
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
              step === s.num
                ? 'bg-[#ef5a15] text-white shadow-sm'
                : step > s.num
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-400'
            }`}>
              {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
            </div>
            <span className={`text-xs font-semibold hidden sm:inline ${
              step === s.num ? 'text-slate-900' : 'text-slate-400'
            }`}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Vehicle Make & Model Selection */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Step 1: Select Your Vehicle Model
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select manufacturer and model to load baseline depreciation curves.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Make Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Make / Manufacturer
              </label>
              <select
                value={formData.make}
                onChange={(e) => handleMakeChange(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
              >
                {BRAND_MODELS_DATA.map(b => (
                  <option key={b.brand} value={b.brand}>
                    {b.brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Model Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Model Series
              </label>
              <select
                value={formData.model}
                onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
              >
                {availableModels.map(m => (
                  <option key={m.name} value={m.name}>
                    {m.name} ({m.bodyType})
                  </option>
                ))}
              </select>
            </div>

            {/* Manufacturing Year */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Registration Year
              </label>
              <select
                value={formData.year}
                onChange={(e) => setFormData(prev => ({ ...prev, year: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
              >
                {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016].map(y => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Variant / Trim */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Variant / Trim
              </label>
              <input
                type="text"
                value={formData.variant}
                onChange={(e) => setFormData(prev => ({ ...prev, variant: e.target.value }))}
                placeholder="e.g. 3.0L Turbo PDK / AWD"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              Continue to Usage Specs
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Usage, KM & Technicals */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Step 2: Mileage, Fuel & Transmission
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Mileage accounts for mechanical wear. Fuel and transmission impact secondary market demand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Odometer KM */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-slate-500">Kilometers Driven</span>
                <span className="font-bold text-[#ef5a15]">{Number(formData.kmDriven).toLocaleString()} km</span>
              </div>
              <input
                type="number"
                value={formData.kmDriven}
                onChange={(e) => setFormData(prev => ({ ...prev, kmDriven: Number(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-mono focus:border-[#ef5a15] focus:outline-none"
              />
              <p className="text-[10px] text-slate-400">Benchmark average: ~12,000 km per year</p>
            </div>

            {/* Location / City */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                City / Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="e.g. Mumbai / Bangalore"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
              />
            </div>

            {/* Fuel Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Fuel Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Petrol', 'Diesel', 'Electric', 'Hybrid'].map(f => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, fuelType: f }))}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                      formData.fuelType === f
                        ? 'bg-orange-50 border-orange-300 text-orange-700 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Transmission
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Automatic', 'Manual'].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, transmission: t }))}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                      formData.transmission === t
                        ? 'bg-orange-50 border-orange-300 text-orange-700 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-3">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="px-5 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              Condition Assessment
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Condition, Owners & Accident Assessment */}
      {step === 3 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Step 3: Ownership & Physical Condition
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Be accurate about vehicle history to get the most precise market valuation.
            </p>
          </div>

          <div className="space-y-4">
            {/* Owner Count */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                Number of Registered Owners
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, ownerCount: num }))}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                      formData.ownerCount === num
                        ? 'bg-[#ef5a15] text-white border-[#ef5a15] font-bold shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {num === 1 ? '1st Owner' : num === 4 ? '4+ Owners' : `${num} Owners`}
                  </button>
                ))}
              </div>
            </div>

            {/* Accident History */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                Accident & Repair History
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { key: 'CLEAN', label: 'Clean Title (0 Accidents)', desc: 'Original factory paint & untouched frame' },
                  { key: 'MINOR_COSMETIC', label: 'Minor Cosmetic Scratches', desc: 'Light bumper or paint touchups' },
                  { key: 'REPAINTED_PANELS', label: 'Repainted Body Panels', desc: 'Multiple panels resprayed / dent repaired' },
                  { key: 'STRUCTURAL_DAMAGE', label: 'Structural / Airbag History', desc: 'Frame or apron repaired' }
                ].map(acc => (
                  <button
                    key={acc.key}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, accidentHistory: acc.key }))}
                    className={`p-3 rounded-xl text-left border transition-colors ${
                      formData.accidentHistory === acc.key
                        ? 'bg-orange-50 border-orange-300 text-slate-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{acc.label}</span>
                      {formData.accidentHistory === acc.key && <CheckCircle2 className="w-3.5 h-3.5 text-[#ef5a15]" />}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{acc.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Overall Condition */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1.5">
                Overall Vehicle Condition
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'MINT', label: 'Mint / Like-New' },
                  { key: 'EXCELLENT', label: 'Excellent' },
                  { key: 'GOOD', label: 'Good' },
                  { key: 'FAIR', label: 'Fair' }
                ].map(cond => (
                  <button
                    key={cond.key}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, condition: cond.key }))}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors text-center ${
                      formData.condition === cond.key
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cond.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-3">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              onClick={handleCalculateValuation}
              className="px-6 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Calculate Valuation
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Algorithmic Valuation Result & Action */}
      {step === 4 && valuationResult && (
        <div className="space-y-5">
          
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> 94% Market Confidence
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 font-display">
              {formData.year} {formData.make} {formData.model}
            </h3>
            <p className="text-xs text-slate-500">
              Based on {formData.kmDriven.toLocaleString()} km • {formData.ownerCount} Owner • {formData.fuelType}
            </p>
          </div>

          {/* Pricing Comparison Cards: Instant Cash vs Marketplace */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Option A: Instant Buyout */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Instant Buyout Offer
                  </span>
                  <span className="text-[10px] font-bold bg-orange-50 text-[#ef5a15] px-2 py-0.5 rounded border border-orange-200">
                    Fastest Payout
                  </span>
                </div>
                <div className="text-2xl font-extrabold text-slate-900">
                  {formatIndianPrice(valuationResult.instantCashOffer)}
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Direct sale to Revault. Free doorstep inspection, same-day payment in 24 hours.
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200">
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Doorstep payment guaranteed
                </span>
              </div>
            </div>

            {/* Option B: Marketplace Listing */}
            <div className="bg-orange-50/50 rounded-2xl p-5 border border-orange-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-800">
                    Marketplace Listing
                  </span>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                    Maximum Value
                  </span>
                </div>
                <div className="text-2xl font-extrabold text-[#ef5a15]">
                  {formatIndianPrice(valuationResult.fairMarketValue)}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Expected buyer sale range: <strong>{formatIndianPrice(valuationResult.privateListingRange.min)} – {formatIndianPrice(valuationResult.privateListingRange.max)}</strong>.
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-orange-200">
                <span className="text-[11px] text-orange-800 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#ef5a15]" /> Listed to 40,000+ verified buyers
                </span>
              </div>
            </div>

          </div>

          {/* Mathematical Valuation Breakdown */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#ef5a15]" />
              Valuation Breakdown
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-white p-2 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Original MSRP</span>
                <span className="font-bold text-slate-800">{formatIndianPrice(valuationResult.baseMsrp)}</span>
              </div>

              <div className="bg-white p-2 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Age Depreciation</span>
                <span className="font-bold text-red-600">-{valuationResult.breakdown.ageDepreciationPct}%</span>
              </div>

              <div className="bg-white p-2 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Mileage Factor</span>
                <span className="font-bold text-slate-800">×{valuationResult.breakdown.kmFactor}</span>
              </div>

              <div className="bg-white p-2 rounded-xl border border-slate-200">
                <span className="text-slate-400 block text-[10px]">Condition Multiplier</span>
                <span className="font-bold text-emerald-700">×{valuationResult.breakdown.conditionFactor}</span>
              </div>
            </div>
          </div>

          {/* Asking Price Input for Marketplace Listing */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 block">
                Set Your Asking Price (₹)
              </label>
              <p className="text-[11px] text-slate-500">
                You can adjust this price before listing goes live.
              </p>
            </div>
            <div className="relative w-full sm:w-44">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-xs">₹</span>
              <input
                type="number"
                value={formData.askingPrice}
                onChange={(e) => setFormData(prev => ({ ...prev, askingPrice: Number(e.target.value) }))}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm focus:border-[#ef5a15] focus:outline-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-2">
            <button
              onClick={() => setStep(3)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>

            <button
              onClick={handlePublishListing}
              className="px-6 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <Check className="w-4 h-4" />
              Publish Listing
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

