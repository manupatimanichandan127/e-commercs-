import React from 'react';
import { Link } from 'react-router-dom';
import { useCompareStore } from '../store/useCompareStore';
import { useCarStore } from '../store/useCarStore';
import { formatIndianPrice, formatIndianNumber } from '../data/indianCars';
import { 
  Scale, 
  Trash2, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare, addToCompare } = useCompareStore();
  const { getCarById, cars } = useCarStore();

  const comparedCars = compareList.map(id => getCarById(id)).filter(Boolean);
  const unselectedCars = cars.filter(c => !compareList.includes(c.id));

  if (comparedCars.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-orange-50 text-[#ef5a15] flex items-center justify-center mx-auto">
          <Scale className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 font-display">
          Your Comparison Tray is Empty
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Add up to 3 cars from our certified inventory to compare specifications, inspection ratings, and pricing side by side.
        </p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs transition-colors shadow-sm"
        >
          Browse Cars to Compare
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-orange-50 text-[#ef5a15]">
              <Scale className="w-4 h-4" />
            </span>
            <h1 className="text-2xl font-bold text-slate-900 font-display">
              Car Comparison Matrix
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Comparing <strong className="text-slate-900">{comparedCars.length}</strong> certified cars side-by-side
          </p>
        </div>

        <div className="flex items-center gap-3">
          {comparedCars.length < 3 && unselectedCars.length > 0 && (
            <div className="relative">
              <select
                onChange={(e) => {
                  const car = getCarById(e.target.value);
                  if (car) addToCompare(car);
                  e.target.value = '';
                }}
                defaultValue=""
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold focus:outline-none focus:border-[#ef5a15]"
              >
                <option value="" disabled>+ Add Another Car ({comparedCars.length}/3)</option>
                {unselectedCars.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.year} {c.make} {c.model} ({formatIndianPrice(c.price)})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={clearCompare}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-600 border border-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Side-by-Side Matrix Table */}
      <div className="bg-white rounded-2xl overflow-x-auto border border-slate-200 shadow-sm">
        <table className="w-full text-left text-xs border-collapse min-w-[700px]">
          
          {/* Car Image & Header Row */}
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              <th className="p-4 w-1/4 text-slate-500 uppercase font-semibold text-[11px]">
                Vehicle Overview
              </th>
              {comparedCars.map((car) => (
                <th key={car.id} className="p-4 w-1/4 align-top">
                  <div className="space-y-2.5">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img
                        src={car.images?.hero}
                        alt={car.model}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removeFromCompare(car.id)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-white/90 hover:bg-red-50 text-slate-500 hover:text-red-600 shadow-sm transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                        {car.year}
                      </span>
                      <h4 className="font-display font-bold text-sm text-slate-900 truncate mt-1">
                        {car.make} {car.model}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">{car.variant}</p>
                    </div>

                    <div className="pt-0.5">
                      <span className="text-lg font-extrabold text-slate-900 block">
                        {formatIndianPrice(car.price)}
                      </span>
                      <Link
                        to={`/car/${car.id}`}
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#ef5a15] hover:underline"
                      >
                        Inspect Car <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Spec Rows */}
          <tbody className="divide-y divide-slate-100 text-slate-700">
            
            {/* Inspection Score */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Inspection Score
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5 font-bold text-[#ef5a15]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{car.inspectionScore || 98} / 100</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Mileage */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Kilometers Driven
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5 font-bold text-slate-900">
                  {Number(car.kmDriven).toLocaleString()} km
                </td>
              ))}
            </tr>

            {/* Fuel & Drivetrain */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Fuel & Transmission
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5">
                  <span className="font-semibold text-slate-900">{car.fuelType}</span>
                  <span className="text-slate-500 block text-[11px]">{car.transmission}</span>
                </td>
              ))}
            </tr>

            {/* Horsepower & Torque */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Peak Output (HP / Torque)
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5 font-bold text-slate-900">
                  {car.specs?.powerHp || 300} HP / {car.specs?.torqueNm || 400} Nm
                </td>
              ))}
            </tr>

            {/* 0-100 km/h */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                0-100 km/h
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5 font-bold text-emerald-700">
                  {car.specs?.acceleration0to100 || '4.5s'}
                </td>
              ))}
            </tr>

            {/* Fuel Efficiency / Range */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Fuel Economy
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5 text-slate-700">
                  {car.specs?.fuelEfficiency || '12.5 km/l'}
                </td>
              ))}
            </tr>

            {/* Ownership Count */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Ownership History
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                    car.ownerCount === 1
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {car.ownerCount === 1 ? '1st Owner' : `${car.ownerCount} Owners`}
                  </span>
                </td>
              ))}
            </tr>

            {/* Accident Status */}
            <tr className="hover:bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Accident Record
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {car.accidentHistory === 'CLEAN' ? 'Clean Title (0 Accidents)' : 'Minor Cosmetic'}
                  </span>
                </td>
              ))}
            </tr>

            {/* Action Row */}
            <tr className="bg-slate-50/50">
              <td className="p-3.5 font-semibold text-slate-500 bg-slate-50/50">
                Actions
              </td>
              {comparedCars.map(car => (
                <td key={car.id} className="p-3.5">
                  <Link
                    to={`/car/${car.id}`}
                    className="w-full py-2 px-3 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center justify-center gap-1 shadow-sm transition-colors"
                  >
                    View & Reserve
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>

    </div>
  );
}

