import React, { useState, useRef, useEffect } from 'react';
import { useCarStore } from '../../store/useCarStore';
import { BRAND_MODELS_DATA } from '../../data/brandsAndModels';
import { Search, X, Car } from 'lucide-react';

export default function SearchAutocomplete({ className = '', placeholder = "Search by brand, model or budget (e.g. Creta, Swift, SUV)..." }) {
  const { filters, setFilter } = useCarStore();
  const [query, setQuery] = useState(filters.searchQuery || '');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Suggestions tree based on typed query
  const suggestions = React.useMemo(() => {
    if (!query.trim() || query.length < 1) return [];
    const q = query.toLowerCase();
    const matches = [];

    // Search Brands
    BRAND_MODELS_DATA.forEach(b => {
      if (b.brand.toLowerCase().includes(q)) {
        matches.push({ type: 'Brand', label: b.brand, value: b.brand });
      }
      // Search Models
      b.models.forEach(m => {
        if (m.name.toLowerCase().includes(q) || `${b.brand} ${m.name}`.toLowerCase().includes(q)) {
          matches.push({
            type: 'Model',
            label: `${b.brand} ${m.name}`,
            value: m.name,
            make: b.brand,
            bodyType: m.bodyType
          });
        }
      });
    });

    // Search Body Types
    ['SUV', 'Sedan', 'Coupe', 'Electric', 'Hybrid', 'Hatchback'].forEach(type => {
      if (type.toLowerCase().includes(q)) {
        matches.push({ type: 'Category', label: `${type} Vehicles`, value: type });
      }
    });

    return matches.slice(0, 8);
  }, [query]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item) => {
    if (item.type === 'Brand') {
      setFilter('make', item.value);
      setFilter('searchQuery', '');
    } else if (item.type === 'Model') {
      setFilter('make', item.make);
      setFilter('model', item.value);
      setFilter('searchQuery', '');
    } else {
      setFilter('searchQuery', item.value);
    }
    setQuery(item.label);
    setIsOpen(false);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setFilter('searchQuery', val);
    setIsOpen(true);
  };

  const handleClear = () => {
    setQuery('');
    setFilter('searchQuery', '');
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
        
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#ef5a15] focus:ring-1 focus:ring-[#ef5a15] transition-all shadow-sm"
        />

        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3.5 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Autocomplete Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100">
          <div className="p-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-2 py-1 block">
              Suggested Matches
            </span>
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-orange-50 text-orange-600 group-hover:bg-orange-100 transition-colors">
                    <Car className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-slate-800 group-hover:text-orange-600 transition-colors">
                      {item.label}
                    </span>
                    {item.bodyType && (
                      <span className="text-xs text-slate-400 ml-2">
                        ({item.bodyType})
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-slate-500 uppercase bg-slate-100 px-2 py-0.5 rounded">
                  {item.type}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

