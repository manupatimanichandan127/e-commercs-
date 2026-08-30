import React from 'react';
import { Link } from 'react-router-dom';
import { Car, ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center mx-auto text-[#ef5a15]">
        <Car className="w-8 h-8" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 font-display">
        Page Not Found
      </h1>
      <p className="text-xs text-slate-500 leading-relaxed">
        The vehicle page or route you are looking for has been moved, unlisted, or does not exist.
      </p>
      <div className="flex justify-center gap-3 pt-1">
        <Link
          to="/"
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center gap-1.5 transition-colors"
        >
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        <Link
          to="/catalog"
          className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Explore Cars
        </Link>
      </div>
    </div>
  );
}

