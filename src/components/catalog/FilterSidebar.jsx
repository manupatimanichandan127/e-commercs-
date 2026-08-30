import React, { useState } from 'react';
import { useCarStore } from '../../store/useCarStore';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  BRAND_MODELS_DATA, 
  POPULAR_FEATURES, 
  COLOR_SWATCHES 
} from '../../data/brandsAndModels';
import { formatIndianPrice, formatIndianNumber } from '../../data/indianCars';
import { 
  Filter, 
  RotateCcw, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export default function FilterSidebar() {
  const { 
    cars, 
    filters, 
    setFilter, 
    toggleBrand, 
    toggleFuelType, 
    toggleBodyType, 
    toggleColor, 
    toggleFeature, 
    resetFilters 
  } = useCarStore();
  const { saveCurrentSearch } = useAuthStore();

  const [brandSearch, setBrandSearch] = useState('');
  const [showAllBrands, setShowAllBrands] = useState(false);

  // Active filter count calculation
  const activeCount = [
    (filters.brands && filters.brands.length > 0) || (filters.make && filters.make !== 'All'),
    filters.model && filters.model !== 'All',
    filters.maxPrice < 4500000,
    filters.minYear > 2015,
    filters.maxKm < 120000,
    (filters.fuelTypes && filters.fuelTypes.length > 0) || (filters.fuelType && filters.fuelType !== 'All'),
    (filters.bodyTypes && filters.bodyTypes.length > 0) || (filters.bodyType && filters.bodyType !== 'All'),
    filters.transmission && filters.transmission !== 'All',
    filters.colors && filters.colors.length > 0,
    filters.features && filters.features.length > 0,
    filters.accidentFreeOnly,
    filters.maxOwners === 1
  ].filter(Boolean).length;

  // Compute live counts per brand based on current total inventory
  const brandCounts = BRAND_MODELS_DATA.reduce((acc, item) => {
    acc[item.brand] = cars.filter(c => c.make === item.brand).length;
    return acc;
  }, {});

  // Compute live counts for Fuel Types
  const fuelCounts = {
    Petrol: cars.filter(c => c.fuelType === 'Petrol').length,
    Diesel: cars.filter(c => c.fuelType === 'Diesel').length,
    CNG: cars.filter(c => c.fuelType === 'CNG').length,
    Electric: cars.filter(c => c.fuelType === 'Electric').length
  };

  // Compute live counts for Body Types
  const bodyCounts = {
    SUV: cars.filter(c => c.bodyType === 'SUV' || c.bodyType === 'Crossover').length,
    Sedan: cars.filter(c => c.bodyType === 'Sedan').length,
    Hatchback: cars.filter(c => c.bodyType === 'Hatchback').length,
    MUV: cars.filter(c => c.bodyType === 'MUV').length
  };

  // Filtered brands list based on quick search
  const filteredBrands = BRAND_MODELS_DATA.filter(b => 
    b.brand.toLowerCase().includes(brandSearch.toLowerCase().trim())
  );

  const displayedBrands = showAllBrands ? filteredBrands : filteredBrands.slice(0, 6);

  // Dependent Models Dropdown:
  // If brands are selected in filters.brands, only show models from those brands.
  // Otherwise show models for selected single make, or all models if none selected.
  const relevantBrands = (filters.brands && filters.brands.length > 0)
    ? BRAND_MODELS_DATA.filter(b => filters.brands.includes(b.brand))
    : (filters.make && filters.make !== 'All')
      ? BRAND_MODELS_DATA.filter(b => b.brand === filters.make)
      : BRAND_MODELS_DATA;

  const availableModels = Array.from(
    new Set(relevantBrands.flatMap(b => b.models.map(m => m.name)))
  ).sort();

  return (
    <aside className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-6 text-slate-800 text-xs">
      
      {/* 1. Header with Live Active Count & "Clear all" link */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-orange-50 text-[#ef5a15] flex items-center justify-center">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 leading-tight">Filters</h2>
            {activeCount > 0 && (
              <span className="text-[10px] text-orange-600 font-semibold">
                {activeCount} active filter{activeCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>

        {activeCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs text-[#ef5a15] hover:text-[#ea580c] font-semibold flex items-center gap-1 transition-colors py-1 px-2 rounded-lg hover:bg-orange-50"
          >
            <RotateCcw className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* 2. Price Range Slider (in ₹) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Budget / Max Price
          </label>
          <span className="font-bold text-sm text-[#ef5a15] font-display">
            {formatIndianPrice(filters.maxPrice)}
          </span>
        </div>

        <input
          type="range"
          min="300000"
          max="4500000"
          step="50000"
          value={filters.maxPrice}
          onChange={(e) => setFilter('maxPrice', Number(e.target.value))}
          className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer transition-all"
        />

        <div className="flex justify-between text-[10px] text-slate-400 font-medium">
          <span>₹3 Lakh</span>
          <span>₹20 Lakh</span>
          <span>₹45 Lakh+</span>
        </div>

        {/* Quick Budget Pills */}
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          {[
            { label: 'Under ₹6L', val: 600000 },
            { label: 'Under ₹12L', val: 1200000 },
            { label: 'Under ₹18L', val: 1800000 },
            { label: 'Under ₹25L', val: 2500000 }
          ].map((pill) => (
            <button
              key={pill.label}
              onClick={() => setFilter('maxPrice', pill.val)}
              className={`py-1 px-2 rounded-lg text-[11px] font-medium border text-center transition-colors ${
                filters.maxPrice === pill.val
                  ? 'bg-orange-50 border-orange-300 text-orange-700 font-semibold'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Brand Checkboxes with Live Counts */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Brand / Make
          </label>
          {(filters.brands && filters.brands.length > 0) && (
            <span className="text-[10px] font-bold text-orange-600">
              {filters.brands.length} selected
            </span>
          )}
        </div>

        {/* Quick Brand Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search brands (e.g. Maruti, Tata)..."
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ef5a15]"
          />
        </div>

        {/* Checkbox List */}
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {displayedBrands.map((item) => {
            const isChecked = filters.brands ? filters.brands.includes(item.brand) : false;
            const count = brandCounts[item.brand] || 0;
            return (
              <label
                key={item.brand}
                className={`flex items-center justify-between p-1.5 rounded-lg cursor-pointer transition-colors ${
                  isChecked ? 'bg-orange-50/80 font-medium' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleBrand(item.brand)}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-[#ef5a15] accent-[#ef5a15] focus:ring-[#ef5a15]"
                  />
                  <span className={`text-xs ${isChecked ? 'text-orange-950 font-semibold' : 'text-slate-700'}`}>
                    {item.brand}
                  </span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isChecked ? 'bg-orange-200/80 text-orange-800 font-bold' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </label>
            );
          })}
        </div>

        {filteredBrands.length > 6 && (
          <button
            onClick={() => setShowAllBrands(!showAllBrands)}
            className="text-[11px] text-[#ef5a15] hover:text-[#ea580c] font-semibold flex items-center gap-1 mt-1 transition-colors"
          >
            {showAllBrands ? (
              <>Show Less <ChevronUp className="w-3 h-3" /></>
            ) : (
              <>Show All {filteredBrands.length} Brands <ChevronDown className="w-3 h-3" /></>
            )}
          </button>
        )}
      </div>

      {/* 4. Model Dropdown (Dependent on Selected Brand) */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Model {(filters.brands && filters.brands.length > 0) ? `(${filters.brands.join(', ')})` : ''}
          </label>
          {filters.model !== 'All' && (
            <button
              onClick={() => setFilter('model', 'All')}
              className="text-[10px] text-slate-400 hover:text-[#ef5a15]"
            >
              Reset
            </button>
          )}
        </div>

        <select
          value={filters.model || 'All'}
          onChange={(e) => setFilter('model', e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:border-[#ef5a15] transition-colors"
        >
          <option value="All">All Models</option>
          {availableModels.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* 5. Fuel Type Checkboxes with Counts */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px] block">
          Fuel Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['Petrol', 'Diesel', 'CNG', 'Electric'].map((fuel) => {
            const isChecked = filters.fuelTypes ? filters.fuelTypes.includes(fuel) : false;
            const count = fuelCounts[fuel] || 0;
            return (
              <button
                key={fuel}
                type="button"
                onClick={() => toggleFuelType(fuel)}
                className={`py-1.5 px-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-between ${
                  isChecked
                    ? 'bg-orange-50 border-orange-300 text-orange-800 font-semibold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{fuel}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isChecked ? 'bg-orange-200 text-orange-900 font-bold' : 'bg-slate-200/70 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Body Type Checkboxes with Counts */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px] block">
          Body Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['SUV', 'Sedan', 'Hatchback', 'MUV'].map((type) => {
            const isChecked = filters.bodyTypes ? filters.bodyTypes.includes(type) : false;
            const count = bodyCounts[type] || 0;
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleBodyType(type)}
                className={`py-1.5 px-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-between ${
                  isChecked
                    ? 'bg-orange-50 border-orange-300 text-orange-800 font-semibold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{type}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isChecked ? 'bg-orange-200 text-orange-900 font-bold' : 'bg-slate-200/70 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Transmission Toggle (All / Manual / Automatic) */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px] block">
          Transmission
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {['All', 'Manual', 'Automatic'].map((trans) => {
            const isSelected = filters.transmission === trans;
            return (
              <button
                key={trans}
                type="button"
                onClick={() => setFilter('transmission', trans)}
                className={`py-1.5 text-xs font-medium rounded-lg transition-all text-center ${
                  isSelected
                    ? 'bg-[#ef5a15] text-white font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {trans}
              </button>
            );
          })}
        </div>
      </div>

      {/* 8. Kilometers Driven Range Slider */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Kilometers Driven
          </label>
          <span className="font-bold text-slate-800 font-display">
            &lt; {formatIndianNumber(filters.maxKm)} km
          </span>
        </div>
        <input
          type="range"
          min="10000"
          max="120000"
          step="5000"
          value={filters.maxKm}
          onChange={(e) => setFilter('maxKm', Number(e.target.value))}
          className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>10k km</span>
          <span>60k km</span>
          <span>1.2L+ km</span>
        </div>
      </div>

      {/* 9. Manufacturing Year Range */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Model Year
          </label>
          <span className="font-bold text-slate-800 font-display">
            {filters.minYear} & Newer
          </span>
        </div>
        <input
          type="range"
          min="2015"
          max="2024"
          step="1"
          value={filters.minYear}
          onChange={(e) => setFilter('minYear', Number(e.target.value))}
          className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>2015</span>
          <span>2019</span>
          <span>2024</span>
        </div>
      </div>

      {/* 10. Colour Swatches */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Exterior Colour
          </label>
          {filters.colors && filters.colors.length > 0 && (
            <span className="text-[10px] font-bold text-orange-600">
              {filters.colors.length} selected
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {COLOR_SWATCHES.map((swatch) => {
            const isSelected = filters.colors ? filters.colors.includes(swatch.name) : false;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => toggleColor(swatch.name)}
                title={swatch.name}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform relative ${
                  swatch.border ? 'border border-slate-300' : ''
                } ${isSelected ? 'ring-2 ring-[#ef5a15] ring-offset-2 scale-110' : 'hover:scale-105'}`}
                style={{ backgroundColor: swatch.hex }}
              >
                {isSelected && (
                  <Check className={`w-3.5 h-3.5 ${swatch.name === 'White' || swatch.name === 'Silver' ? 'text-slate-900' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 11. Safety & Features Checklist */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="font-semibold uppercase tracking-wider text-slate-500 text-[11px] block">
          Safety & Key Features
        </label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {POPULAR_FEATURES.map((feature) => {
            const isChecked = filters.features ? filters.features.includes(feature) : false;
            return (
              <label
                key={feature}
                className={`flex items-center gap-2 p-1.5 rounded-lg cursor-pointer transition-colors ${
                  isChecked ? 'bg-orange-50/80 font-medium' : 'hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleFeature(feature)}
                  className="w-3.5 h-3.5 rounded border-slate-300 text-[#ef5a15] accent-[#ef5a15] focus:ring-[#ef5a15]"
                />
                <span className={`text-xs ${isChecked ? 'text-orange-950 font-semibold' : 'text-slate-700'}`}>
                  {feature}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 12. Trust & Ownership Checkbox Filters */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <label className="flex items-center gap-2 cursor-pointer p-1 rounded-lg hover:bg-slate-50">
          <input
            type="checkbox"
            checked={filters.accidentFreeOnly}
            onChange={(e) => setFilter('accidentFreeOnly', e.target.checked)}
            className="w-3.5 h-3.5 rounded border-slate-300 text-[#ef5a15] accent-[#ef5a15] focus:ring-[#ef5a15]"
          />
          <span className="text-xs text-slate-700 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            0-Accident Clean Title
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer p-1 rounded-lg hover:bg-slate-50">
          <input
            type="checkbox"
            checked={filters.maxOwners === 1}
            onChange={(e) => setFilter('maxOwners', e.target.checked ? 1 : 3)}
            className="w-3.5 h-3.5 rounded border-slate-300 text-[#ef5a15] accent-[#ef5a15] focus:ring-[#ef5a15]"
          />
          <span className="text-xs text-slate-700 font-medium">
            1st Owner Only
          </span>
        </label>
      </div>

      {/* Clear All CTA Button */}
      {activeCount > 0 && (
        <div className="pt-2 border-t border-slate-100">
          <button
            onClick={resetFilters}
            className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            Clear All Filters
          </button>
        </div>
      )}

    </aside>
  );
}
