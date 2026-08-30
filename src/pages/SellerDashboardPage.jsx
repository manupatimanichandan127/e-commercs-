import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useCarStore } from '../store/useCarStore';
import { useNegotiationStore } from '../store/useNegotiationStore';
import NegotiationThreadView from '../components/negotiation/NegotiationThreadView';
import { 
  Car, 
  PlusCircle, 
  MessageSquare
} from 'lucide-react';

export default function SellerDashboardPage() {
  const { user } = useAuthStore();
  const { cars } = useCarStore();
  const { negotiations } = useNegotiationStore();

  const [activeTab, setActiveTab] = useState('garage'); // 'garage' | 'offers'

  // Listings associated with this seller
  const sellerCars = cars.filter(c => c.seller?.id === user.id || c.seller?.name === user.name || c.id === 'rv-car-101');
  const sellerNegotiations = negotiations.filter(n => n.sellerId === user.id || n.sellerName === user.name || n.carId === 'rv-car-101');

  const totalListingValue = sellerCars.reduce((acc, car) => acc + car.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Seller Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#ef5a15] font-bold text-xl shadow-xs">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 font-display">
                {user.dealerName || user.name}
              </h1>
              <span className="text-[10px] font-bold bg-orange-50 text-[#ef5a15] px-2 py-0.5 rounded border border-orange-200">
                Verified Seller
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified Partner since 2021 • Seller Rating: <strong className="text-slate-800">4.95 ★</strong> • {user.city}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/sell"
            className="px-4 py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            List Another Car
          </Link>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Active Listings</span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">{sellerCars.length} Cars</span>
          <span className="text-[10px] text-slate-400">Live on marketplace</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Inventory Value</span>
          <span className="text-xl font-extrabold text-[#ef5a15] mt-1 block">${totalListingValue.toLocaleString()}</span>
          <span className="text-[10px] text-slate-400">Gross asset value</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Buyer Inquiries</span>
          <span className="text-xl font-extrabold text-emerald-700 mt-1 block">{sellerNegotiations.length}</span>
          <span className="text-[10px] text-slate-400">Pending counter-offers</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Views (30D)</span>
          <span className="text-xl font-extrabold text-blue-700 mt-1 block">4,892</span>
          <span className="text-[10px] text-slate-400">Verified buyer views</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('garage')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'garage'
              ? 'bg-[#ef5a15] text-white font-bold shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Car className="w-4 h-4" />
          <span>My Listings ({sellerCars.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('offers')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'offers'
              ? 'bg-[#ef5a15] text-white font-bold shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Buyer Offers ({sellerNegotiations.length})</span>
        </button>
      </div>

      {/* TAB 1: GARAGE LISTINGS */}
      {activeTab === 'garage' && (
        <div className="space-y-3">
          {sellerCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 w-full md:w-auto">
                <img
                  src={car.images?.hero}
                  alt={car.model}
                  className="w-20 h-14 rounded-xl object-cover border border-slate-200"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                      {car.year}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">
                      {car.make} {car.model}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {Number(car.kmDriven).toLocaleString()} km • {car.fuelType} • Score: <strong className="text-emerald-700">{car.inspectionScore || 98}/100</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-semibold">Asking Price</span>
                  <span className="text-base font-extrabold text-slate-900">${car.price.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/car/${car.id}`}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 border border-slate-200 transition-colors"
                  >
                    View Listing
                  </Link>
                  <Link
                    to="/sell"
                    className="px-3.5 py-1.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs transition-colors"
                  >
                    Revalue
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: INCOMING OFFERS */}
      {activeTab === 'offers' && (
        <div className="space-y-4">
          {sellerNegotiations.map((neg) => (
            <NegotiationThreadView key={neg.id} negotiation={neg} />
          ))}
        </div>
      )}

    </div>
  );
}

