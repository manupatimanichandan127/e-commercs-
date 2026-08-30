import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const USER_PROFILES = {
  BUYER: {
    id: 'usr-buyer-01',
    name: 'MANI CHANDAN',
    email: 'manupatimanichandan062@gmail.com',
    phone: '+91 79951 79907',
    role: 'BUYER',
    avatar: null,
    city: 'Hyderabad, India',
    savedSearches: [
      { id: 'ss-1', name: 'Electric SUVs < ₹45L', query: { fuelType: 'Electric', bodyType: 'SUV', maxPrice: 4500000 }, alertsEnabled: true },
      { id: 'ss-2', name: 'Tata Harrier Low KM', query: { make: 'Tata', model: 'Harrier', maxKm: 20000 }, alertsEnabled: true }
    ]
  },
  SELLER: {
    id: 'sel-901',
    name: 'Marcus Vance',
    email: 'marcus.vance@revaultmotors.io',
    phone: '+91 98765 43210',
    role: 'SELLER',
    city: 'Mumbai, MH',
    dealerName: 'Vance Heritage Motors',
    rating: 4.95,
    sellerType: 'VERIFIED_OWNER'
  },
  ADMIN: {
    id: 'adm-001',
    name: 'MANI CHANDAN',
    email: 'manupatimanichandan062@gmail.com',
    phone: '+91 79951 79907',
    role: 'ADMIN',
    avatar: null,
    badgeId: 'RV-OPS-CHIEF'
  }
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      currentRole: 'BUYER', // 'BUYER' | 'SELLER' | 'ADMIN'
      user: USER_PROFILES.BUYER,
      isAuthenticated: true,
      wishlist: ['rv-car-101', 'rv-car-103'],
      savedSearches: USER_PROFILES.BUYER.savedSearches,
      theme: 'dark', // 'dark' | 'light'

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        set({ theme: next });
        if (next === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      switchRole: (newRole) => {
        const targetProfile = USER_PROFILES[newRole] || USER_PROFILES.BUYER;
        set({ currentRole: newRole, user: targetProfile });
        toast.success(`Switched role to ${newRole === 'ADMIN' ? 'Inspector / Admin' : newRole}`, {
          icon: newRole === 'ADMIN' ? '🛡️' : newRole === 'SELLER' ? '🚗' : '👤',
          style: { background: '#0f172a', color: '#f8fafc', border: '1px solid #334155' }
        });
      },

      toggleWishlist: (carId) => {
        const current = get().wishlist;
        const exists = current.includes(carId);
        if (exists) {
          set({ wishlist: current.filter(id => id !== carId) });
          toast('Removed from saved garage', { icon: '🤍' });
        } else {
          set({ wishlist: [...current, carId] });
          toast.success('Saved to your garage wishlist!', { icon: '❤️' });
        }
      },

      isInWishlist: (carId) => {
        return get().wishlist.includes(carId);
      },

      toggleSearchAlert: (searchId) => {
        const searches = get().savedSearches.map(s => 
          s.id === searchId ? { ...s, alertsEnabled: !s.alertsEnabled } : s
        );
        set({ savedSearches: searches });
        toast.success('Price-drop alert preference updated!');
      },

      saveCurrentSearch: (name, filterState) => {
        const newSearch = {
          id: `ss-${Date.now()}`,
          name: name || `Saved Search (${new Date().toLocaleDateString()})`,
          query: filterState,
          alertsEnabled: true
        };
        set({ savedSearches: [newSearch, ...get().savedSearches] });
        toast.success('Search & price-drop alert saved!');
      },

      deleteSavedSearch: (id) => {
        set({ savedSearches: get().savedSearches.filter(s => s.id !== id) });
        toast('Search removed', { icon: '🗑️' });
      }
    }),
    {
      name: 'revault-auth-storage'
    }
  )
);
