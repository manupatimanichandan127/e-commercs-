import React from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { UserCheck, Shield, Car } from 'lucide-react';

export default function RoleSwitcherBanner() {
  const { currentRole, switchRole, user } = useAuthStore();

  return (
    <div className="bg-slate-100 border-b border-slate-200/80 px-4 py-1.5 text-xs text-slate-600">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-400"></span>
          <span className="font-medium text-slate-500 uppercase tracking-wider text-[11px]">
            Demo Persona:
          </span>
          <span className="text-slate-800 font-medium">
            {user.name} ({currentRole})
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 mr-1 hidden sm:inline text-[11px]">Switch:</span>
          
          <button
            onClick={() => switchRole('BUYER')}
            className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
              currentRole === 'BUYER'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <UserCheck className="w-3 h-3" />
            Buyer
          </button>

          <button
            onClick={() => switchRole('SELLER')}
            className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
              currentRole === 'SELLER'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Car className="w-3 h-3" />
            Seller
          </button>

          <button
            onClick={() => switchRole('ADMIN')}
            className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
              currentRole === 'ADMIN'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <Shield className="w-3 h-3" />
            Inspector
          </button>
        </div>
      </div>
    </div>
  );
}

