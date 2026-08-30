import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INDIAN_CARS } from '../data/indianCars';
import toast from 'react-hot-toast';

export const DEFAULT_FILTERS = {
  searchQuery: '',
  brands: [], // multi-select brands
  make: 'All',
  model: 'All',
  bodyTypes: [], // multi-select body types
  bodyType: 'All',
  fuelTypes: [], // multi-select fuel types: ['Petrol', 'Diesel', 'CNG', 'Electric']
  fuelType: 'All',
  transmission: 'All', // 'All' | 'Manual' | 'Automatic'
  minPrice: 300000,
  maxPrice: 4500000,
  minYear: 2015,
  maxYear: 2024,
  minKm: 0,
  maxKm: 120000,
  colors: [], // selected colors
  features: [], // selected safety/feature checklist items
  maxOwners: 3,
  accidentFreeOnly: false,
  verifiedOnly: false,
  minInspectionScore: 0,
  sortBy: 'featured' // 'featured' | 'price_asc' | 'price_desc' | 'year_desc' | 'km_asc' | 'score_desc'
};

export const useCarStore = create(
  persist(
    (set, get) => ({
      cars: INDIAN_CARS,
      filters: DEFAULT_FILTERS,
      activeViewMode: 'grid', // 'grid' | 'list'

      setViewMode: (mode) => set({ activeViewMode: mode }),

      setFilter: (key, value) => {
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value
          }
        }));
      },

      setMultipleFilters: (newFilters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            ...newFilters
          }
        }));
      },

      toggleBrand: (brand) => {
        set((state) => {
          const current = state.filters.brands || [];
          const updated = current.includes(brand)
            ? current.filter(b => b !== brand)
            : [...current, brand];
          return {
            filters: {
              ...state.filters,
              brands: updated,
              model: 'All'
            }
          };
        });
      },

      toggleFuelType: (fuel) => {
        set((state) => {
          const current = state.filters.fuelTypes || [];
          const updated = current.includes(fuel)
            ? current.filter(f => f !== fuel)
            : [...current, fuel];
          return {
            filters: {
              ...state.filters,
              fuelTypes: updated
            }
          };
        });
      },

      toggleBodyType: (body) => {
        set((state) => {
          const current = state.filters.bodyTypes || [];
          const updated = current.includes(body)
            ? current.filter(b => b !== body)
            : [...current, body];
          return {
            filters: {
              ...state.filters,
              bodyTypes: updated
            }
          };
        });
      },

      toggleColor: (color) => {
        set((state) => {
          const current = state.filters.colors || [];
          const updated = current.includes(color)
            ? current.filter(c => c !== color)
            : [...current, color];
          return {
            filters: {
              ...state.filters,
              colors: updated
            }
          };
        });
      },

      toggleFeature: (feature) => {
        set((state) => {
          const current = state.filters.features || [];
          const updated = current.includes(feature)
            ? current.filter(f => f !== feature)
            : [...current, feature];
          return {
            filters: {
              ...state.filters,
              features: updated
            }
          };
        });
      },

      resetFilters: () => {
        set({ filters: DEFAULT_FILTERS });
        toast('Filters reset to default', { icon: '🔄' });
      },

      getFilteredCars: () => {
        const { cars, filters } = get();
        return cars.filter((car) => {
          // Search query check (matches make, model, variant, location)
          if (filters.searchQuery) {
            const q = filters.searchQuery.toLowerCase().trim();
            const text = `${car.make} ${car.model} ${car.variant} ${car.location} ${car.fuelType} ${car.bodyType}`.toLowerCase();
            if (!text.includes(q)) return false;
          }

          // Brand filter (multi-select array OR single make)
          if (filters.brands && filters.brands.length > 0) {
            if (!filters.brands.includes(car.make)) return false;
          } else if (filters.make && filters.make !== 'All') {
            if (car.make !== filters.make) return false;
          }

          // Model filter
          if (filters.model && filters.model !== 'All' && car.model !== filters.model) return false;

          // Body Type filter (multi-select array OR single bodyType)
          if (filters.bodyTypes && filters.bodyTypes.length > 0) {
            if (!filters.bodyTypes.includes(car.bodyType)) return false;
          } else if (filters.bodyType && filters.bodyType !== 'All') {
            if (car.bodyType !== filters.bodyType) return false;
          }

          // Fuel Type filter (multi-select array OR single fuelType)
          if (filters.fuelTypes && filters.fuelTypes.length > 0) {
            if (!filters.fuelTypes.includes(car.fuelType)) return false;
          } else if (filters.fuelType && filters.fuelType !== 'All') {
            if (car.fuelType !== filters.fuelType) return false;
          }

          // Transmission
          if (filters.transmission && filters.transmission !== 'All' && car.transmission !== filters.transmission) return false;

          // Price range
          if (car.price < filters.minPrice || car.price > filters.maxPrice) return false;

          // Year range
          if (car.year < filters.minYear || car.year > filters.maxYear) return false;

          // KM driven
          if (car.kmDriven > filters.maxKm || (filters.minKm && car.kmDriven < filters.minKm)) return false;

          // Color filter
          if (filters.colors && filters.colors.length > 0) {
            const matchesColor = filters.colors.some(c => 
              (car.exteriorColor || '').toLowerCase().includes(c.toLowerCase())
            );
            if (!matchesColor) return false;
          }

          // Features checklist filter
          if (filters.features && filters.features.length > 0) {
            const carFeatures = car.features || [];
            const hasAllSelectedFeatures = filters.features.every(f => 
              carFeatures.includes(f)
            );
            if (!hasAllSelectedFeatures) return false;
          }

          // Owner Count
          if (car.ownerCount > filters.maxOwners) return false;

          // Accident Free
          if (filters.accidentFreeOnly && car.accidentHistory !== 'CLEAN') return false;

          // Verified Badge
          if (filters.verifiedOnly && !car.verifiedBadge) return false;

          // Inspection score minimum
          if (filters.minInspectionScore > 0 && (car.inspectionScore || 0) < filters.minInspectionScore) return false;

          return true;
        }).sort((a, b) => {
          if (filters.sortBy === 'price_asc') return a.price - b.price;
          if (filters.sortBy === 'price_desc') return b.price - a.price;
          if (filters.sortBy === 'year_desc') return b.year - a.year;
          if (filters.sortBy === 'km_asc') return a.kmDriven - b.kmDriven;
          if (filters.sortBy === 'score_desc') return (b.inspectionScore || 0) - (a.inspectionScore || 0);
          // Featured default
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return (b.id || '').localeCompare(a.id || '');
        });
      },

      getCarById: (id) => {
        return get().cars.find(c => c.id === id);
      },

      addNewListing: (newCarData) => {
        const id = `ind-car-${Date.now()}`;
        const newCar = {
          ...newCarData,
          id,
          verifiedBadge: true,
          status: 'ACTIVE',
          listedAt: new Date().toISOString(),
          inspectionScore: newCarData.inspectionScore || 96
        };
        set({ cars: [newCar, ...get().cars] });
        toast.success(`Vehicle "${newCar.year} ${newCar.make} ${newCar.model}" successfully listed!`, {
          icon: '🎉',
          duration: 4000
        });
        return id;
      },

      updateCarStatus: (carId, status) => {
        set({
          cars: get().cars.map(c => c.id === carId ? { ...c, status } : c)
        });
      },

      adminApproveListing: (carId) => {
        set({
          cars: get().cars.map(c => c.id === carId ? { ...c, status: 'ACTIVE', verifiedBadge: true } : c)
        });
        toast.success('Listing approved & certified for marketplace!', { icon: '✅' });
      },

      adminRejectListing: (carId, reason) => {
        set({
          cars: get().cars.map(c => c.id === carId ? { ...c, status: 'REJECTED', rejectionReason: reason } : c)
        });
        toast.error(`Listing rejected: ${reason || 'Failed inspection threshold'}`, { icon: '❌' });
      },

      adminUpdateInspectionScore: (carId, newScore) => {
        set({
          cars: get().cars.map(c => c.id === carId ? { ...c, inspectionScore: Number(newScore) } : c)
        });
        toast.success(`Inspection score updated to ${newScore}/100`);
      }
    }),
    {
      name: 'revault-cars-storage-v3'
    }
  )
);

