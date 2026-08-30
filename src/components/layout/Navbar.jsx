import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useCompareStore } from '../../store/useCompareStore';
import { useNegotiationStore } from '../../store/useNegotiationStore';
import { 
  ShieldCheck, 
  Heart, 
  Scale, 
  PlusCircle, 
  Menu, 
  X, 
  LayoutDashboard,
  Sparkles
} from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentRole, wishlist } = useAuthStore();
  const { compareList } = useCompareStore();
  const { negotiations } = useNegotiationStore();

  const activeNegotiationCount = negotiations.filter(
    n => n.status !== 'REJECTED' && n.status !== 'EXPIRED'
  ).length;

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Wordmark & Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ef5a15] flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                  REVAULT
                </span>
                <span className="text-[10px] font-bold bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded border border-orange-200">
                  ASSURED
                </span>
              </div>
              <p className="text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider text-slate-500">
                Verified Pre-Owned Cars
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/catalog"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/catalog')
                  ? 'text-orange-600 bg-orange-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Browse Cars
            </Link>

            <Link
              to="/sell"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/sell')
                  ? 'text-orange-600 bg-orange-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Sell Car
            </Link>

            <Link
              to="/compare"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                isActive('/compare')
                  ? 'text-orange-600 bg-orange-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Scale className="w-4 h-4 text-slate-500" />
              Compare
              {compareList.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-[#ef5a15] text-white font-bold text-xs rounded-full">
                  {compareList.length}
                </span>
              )}
            </Link>

            {/* Dynamic Dashboard Link according to Role */}
            {currentRole === 'ADMIN' ? (
              <Link
                to="/admin"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive('/admin')
                    ? 'text-emerald-700 bg-emerald-50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Ops & Inspections
              </Link>
            ) : currentRole === 'SELLER' ? (
              <Link
                to="/seller-hub"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive('/seller-hub')
                    ? 'text-orange-600 bg-orange-50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-orange-600" />
                Seller Garage
                {activeNegotiationCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 bg-[#ef5a15] text-white font-bold text-xs rounded-full">
                    {activeNegotiationCount}
                  </span>
                )}
              </Link>
            ) : (
              <Link
                to="/buyer-hub"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive('/buyer-hub')
                    ? 'text-orange-600 bg-orange-50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-orange-600" />
                My Garage
                {activeNegotiationCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 bg-[#ef5a15] text-white font-bold text-xs rounded-full">
                    {activeNegotiationCount}
                  </span>
                )}
              </Link>
            )}
          </nav>

          {/* Action buttons on the right */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Wishlist Button */}
            <Link
              to="/buyer-hub"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
              title="Saved Cars"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ef5a15] text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Solid Color Sell Car CTA */}
            <Link
              to="/sell"
              className="px-4 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-sm shadow-sm flex items-center gap-2 transition-colors"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              Sell Your Car
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/buyer-hub"
              className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ef5a15] text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <Link
            to="/catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
          >
            Browse Cars
          </Link>
          <Link
            to="/sell"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-orange-600 hover:bg-orange-50 font-semibold"
          >
            Sell Car (Instant Valuation)
          </Link>
          <Link
            to="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
          >
            Compare Vehicles ({compareList.length})
          </Link>
          <Link
            to={currentRole === 'ADMIN' ? '/admin' : currentRole === 'SELLER' ? '/seller-hub' : '/buyer-hub'}
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
          >
            {currentRole === 'ADMIN' ? 'Inspector & Ops Dashboard' : currentRole === 'SELLER' ? 'Seller Garage' : 'My Garage & Offers'}
          </Link>
        </div>
      )}
    </header>
  );
}

