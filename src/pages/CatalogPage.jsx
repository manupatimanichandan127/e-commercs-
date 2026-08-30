import React, { useState } from 'react';
import { useCarStore } from '../store/useCarStore';
import CarCard from '../components/catalog/CarCard';
import FilterSidebar from '../components/catalog/FilterSidebar';
import SearchAutocomplete from '../components/catalog/SearchAutocomplete';
import ActiveFiltersBar from '../components/catalog/ActiveFiltersBar';
import OfferModal from '../components/negotiation/OfferModal';
import { 
  LayoutGrid, 
  List, 
  ArrowUpDown, 
  Filter, 
  X, 
  Car, 
  RotateCcw
} from 'lucide-react';

export default function CatalogPage() {
  const { 
    getFilteredCars, 
    filters, 
    setFilter, 
    resetFilters, 
    activeViewMode, 
    setViewMode 
  } = useCarStore();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedOfferCar, setSelectedOfferCar] = useState(null);

  const filteredCars = getFilteredCars();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Certified Used Cars
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showing <strong className="text-slate-900 font-semibold">{filteredCars.length}</strong> inspected cars available for doorstep delivery
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full md:w-96">
          <SearchAutocomplete />
        </div>
      </div>

      {/* Active Filter Chips */}
      <ActiveFiltersBar />

      {/* Control Toolbar: Sort, View Mode, Mobile Filter Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
        
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden px-3.5 py-2 rounded-xl bg-[#ef5a15] text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
        >
          <Filter className="w-3.5 h-3.5" />
          Filter Cars
        </button>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 hidden sm:inline flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" /> Sort By:
          </span>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-[#ef5a15]"
          >
            <option value="featured">Featured & Recommended</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Year: Newest First</option>
            <option value="km_asc">Mileage: Lowest KM</option>
            <option value="score_desc">Inspection Score: Highest</option>
          </select>
        </div>

        {/* View Mode Toggle (Grid vs List) */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-colors ${
              activeViewMode === 'grid'
                ? 'bg-white text-slate-900 font-bold shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-colors ${
              activeViewMode === 'list'
                ? 'bg-white text-slate-900 font-bold shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Catalog Grid Layout with Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Desktop Filter Sidebar on the left */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterSidebar />
        </div>

        {/* Vehicle Cards Grid / List Container */}
        <div className="lg:col-span-3">
          {filteredCars.length > 0 ? (
            <div className={
              activeViewMode === 'grid'
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                : "space-y-4"
            }>
              {filteredCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  viewMode={activeViewMode}
                  onOpenOfferModal={(c) => setSelectedOfferCar(c)}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 shadow-sm space-y-3 max-w-md mx-auto my-8">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Car className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                No Vehicles Match Your Filters
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Try clearing filters or changing your budget to explore our certified inventory.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Mobile Drawer Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/50">
          <div className="w-full max-w-xs sm:max-w-sm bg-white h-full p-4 overflow-y-auto space-y-4 border-l border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Filter Cars</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar />
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#ef5a15] text-white font-semibold text-xs shadow-sm"
            >
              Apply Filters ({filteredCars.length} results)
            </button>
          </div>
        </div>
      )}

      {/* Offer Modal */}
      {selectedOfferCar && (
        <OfferModal
          isOpen={Boolean(selectedOfferCar)}
          onClose={() => setSelectedOfferCar(null)}
          car={selectedOfferCar}
        />
      )}

    </div>
  );
}

