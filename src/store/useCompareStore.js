import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useCompareStore = create(
  persist(
    (set, get) => ({
      compareList: ['rv-car-101', 'rv-car-102'], // initial comparison

      addToCompare: (car) => {
        const current = get().compareList;
        if (current.includes(car.id)) {
          toast('Car is already in compare tray', { icon: 'ℹ️' });
          return;
        }
        if (current.length >= 3) {
          toast.error('You can compare up to 3 cars at once. Remove one to add this.');
          return;
        }
        set({ compareList: [...current, car.id] });
        toast.success(`Added ${car.make} ${car.model} to comparison!`, { icon: '⚖️' });
      },

      removeFromCompare: (carId) => {
        set({ compareList: get().compareList.filter(id => id !== carId) });
        toast('Removed from comparison', { icon: '🗑️' });
      },

      clearCompare: () => {
        set({ compareList: [] });
        toast('Comparison tray cleared');
      },

      isCompared: (carId) => {
        return get().compareList.includes(carId);
      }
    }),
    {
      name: 'revault-compare-storage'
    }
  )
);
