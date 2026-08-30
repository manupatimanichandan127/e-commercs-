import React from 'react';
import { useCarStore, DEFAULT_FILTERS } from '../../store/useCarStore';
import { formatIndianPrice } from '../../data/indianCars';
import { X, Trash2 } from 'lucide-react';

export default function ActiveFiltersBar() {
  const { filters, setFilter, toggleBrand, toggleFuelType, toggleBodyType, toggleColor, toggleFeature, resetFilters } = useCarStore();

  const activeChips = [];

  if (filters.searchQuery) {
    activeChips.push({ label: `Search: "${filters.searchQuery}"`, onRemove: () => setFilter('searchQuery', '') });
  }

  // Selected Brands
  if (filters.brands && filters.brands.length > 0) {
    filters.brands.forEach((brand) => {
      activeChips.push({ label: brand, onRemove: () => toggleBrand(brand) });
    });
  } else if (filters.make && filters.make !== 'All') {
    activeChips.push({ label: `Make: ${filters.make}`, onRemove: () => setFilter('make', 'All') });
  }

  if (filters.model && filters.model !== 'All') {
    activeChips.push({ label: `Model: ${filters.model}`, onRemove: () => setFilter('model', 'All') });
  }

  // Selected Body Types
  if (filters.bodyTypes && filters.bodyTypes.length > 0) {
    filters.bodyTypes.forEach((body) => {
      activeChips.push({ label: body, onRemove: () => toggleBodyType(body) });
    });
  } else if (filters.bodyType && filters.bodyType !== 'All') {
    activeChips.push({ label: `Body: ${filters.bodyType}`, onRemove: () => setFilter('bodyType', 'All') });
  }

  // Selected Fuel Types
  if (filters.fuelTypes && filters.fuelTypes.length > 0) {
    filters.fuelTypes.forEach((fuel) => {
      activeChips.push({ label: fuel, onRemove: () => toggleFuelType(fuel) });
    });
  } else if (filters.fuelType && filters.fuelType !== 'All') {
    activeChips.push({ label: `Fuel: ${filters.fuelType}`, onRemove: () => setFilter('fuelType', 'All') });
  }

  if (filters.transmission && filters.transmission !== 'All') {
    activeChips.push({ label: `Trans: ${filters.transmission}`, onRemove: () => setFilter('transmission', 'All') });
  }

  if (filters.maxPrice < DEFAULT_FILTERS.maxPrice) {
    activeChips.push({ label: `Under ${formatIndianPrice(filters.maxPrice)}`, onRemove: () => setFilter('maxPrice', DEFAULT_FILTERS.maxPrice) });
  }

  if (filters.minYear > DEFAULT_FILTERS.minYear) {
    activeChips.push({ label: `Year ≥ ${filters.minYear}`, onRemove: () => setFilter('minYear', DEFAULT_FILTERS.minYear) });
  }

  if (filters.maxKm < DEFAULT_FILTERS.maxKm) {
    activeChips.push({ label: `Km ≤ ${filters.maxKm.toLocaleString('en-IN')}`, onRemove: () => setFilter('maxKm', DEFAULT_FILTERS.maxKm) });
  }

  // Colors
  if (filters.colors && filters.colors.length > 0) {
    filters.colors.forEach((color) => {
      activeChips.push({ label: `Color: ${color}`, onRemove: () => toggleColor(color) });
    });
  }

  // Features
  if (filters.features && filters.features.length > 0) {
    filters.features.forEach((feat) => {
      activeChips.push({ label: feat, onRemove: () => toggleFeature(feat) });
    });
  }

  if (activeChips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 py-2 px-1">
      <span className="text-xs font-semibold text-slate-500">Active Filters:</span>
      {activeChips.map((chip, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200 text-orange-800 text-xs font-medium"
        >
          {chip.label}
          <button
            onClick={chip.onRemove}
            className="p-0.5 rounded-full hover:bg-orange-200 text-orange-700 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      <button
        onClick={resetFilters}
        className="text-xs text-slate-500 hover:text-red-600 flex items-center gap-1 ml-2 font-medium transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5" />
        Clear All
      </button>
    </div>
  );
}


