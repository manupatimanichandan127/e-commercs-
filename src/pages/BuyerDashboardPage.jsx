import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useCarStore } from '../store/useCarStore';
import { useNegotiationStore } from '../store/useNegotiationStore';
import { useTransactionStore } from '../store/useTransactionStore';
import CarCard from '../components/catalog/CarCard';
import NegotiationThreadView from '../components/negotiation/NegotiationThreadView';
import DocumentTrackerView from '../components/documents/DocumentTrackerView';
import TokenHoldModal from '../components/booking/TokenHoldModal';
import { 
  Heart, 
  MessageSquare, 
  Calendar, 
  FileCheck, 
  RotateCcw, 
  Bell, 
  Trash2, 
  CheckCircle2
} from 'lucide-react';

export default function BuyerDashboardPage() {
  const { user, wishlist, savedSearches, toggleSearchAlert, deleteSavedSearch } = useAuthStore();
  const { cars, getCarById } = useCarStore();
  const { negotiations } = useNegotiationStore();
  const { testDrives, transactions, submitReturnClaim, cancelTestDrive } = useTransactionStore();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'negotiations' | 'test_drives' | 'wishlist' | 'alerts'
  const [selectedHoldNeg, setSelectedHoldNeg] = useState(null);
  
  // Return claim state
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnTxId, setReturnTxId] = useState('');
  const [returnReason, setReturnReason] = useState('Mechanical discrepancy from inspection report');
  const [returnComments, setReturnComments] = useState('');

  const wishlistedCars = wishlist.map(id => getCarById(id)).filter(Boolean);
  const buyerNegotiations = negotiations.filter(n => n.buyerId === user.id || n.buyerName === user.name);

  const handleOpenReturnClaim = (txId) => {
    setReturnTxId(txId);
    setShowReturnModal(true);
  };

  const handleConfirmReturn = (e) => {
    e.preventDefault();
    submitReturnClaim(returnTxId, returnReason, returnComments);
    setShowReturnModal(false);
    setReturnComments('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Profile Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm"
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ef5a15] to-orange-600 text-white flex items-center justify-center font-bold text-xl shadow-sm border border-slate-200">
                {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'MC'}
              </div>
            )}
            <span className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-emerald-500 text-white border border-white" title="KYC Verified">
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 font-display">
                {user.name}
              </h1>
              <span className="text-[10px] font-bold bg-orange-50 text-[#ef5a15] px-2 py-0.5 rounded border border-orange-200">
                Verified Buyer
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {user.email} • {user.phone} • {user.city}
            </p>
          </div>
        </div>

        {/* Quick Stat Highlights */}
        <div className="flex items-center gap-3 text-center">
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 min-w-[80px]">
            <span className="text-base font-bold text-[#ef5a15]">{transactions.length}</span>
            <span className="text-[10px] text-slate-500 block">Orders</span>
          </div>
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 min-w-[80px]">
            <span className="text-base font-bold text-slate-800">{buyerNegotiations.length}</span>
            <span className="text-[10px] text-slate-500 block">Offers</span>
          </div>
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 min-w-[80px]">
            <span className="text-base font-bold text-slate-800">{wishlistedCars.length}</span>
            <span className="text-[10px] text-slate-500 block">Wishlist</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 text-xs font-semibold">
        {[
          { key: 'orders', label: 'My Orders & RC Transfer', count: transactions.length, icon: FileCheck },
          { key: 'negotiations', label: 'Offers & Negotiation', count: buyerNegotiations.length, icon: MessageSquare },
          { key: 'test_drives', label: 'Test Drives', count: testDrives.length, icon: Calendar },
          { key: 'wishlist', label: 'Saved Wishlist', count: wishlistedCars.length, icon: Heart },
          { key: 'alerts', label: 'Saved Searches', count: savedSearches.length, icon: Bell }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap flex items-center gap-2 transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#ef5a15] text-white font-bold shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  activeTab === tab.key ? 'bg-white text-[#ef5a15]' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ACTIVE ORDERS & SEQUENTIAL DOCUMENT TRACKERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {transactions.length > 0 ? (
            transactions.map((tx) => (
              <div key={tx.id} className="space-y-3">
                <DocumentTrackerView transaction={tx} />
                
                {/* 7-Day Return Guarantee Trigger Banner */}
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <RotateCcw className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Protected by <strong>7-Day Money-Back Guarantee</strong>. Active until {new Date(tx.sevenDayGuaranteeExpiry || Date.now()).toLocaleDateString()}.
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenReturnClaim(tx.id)}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 font-semibold border border-slate-200 transition-colors whitespace-nowrap"
                  >
                    Request 7-Day Return
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <FileCheck className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Active Orders Yet</h3>
              <p className="text-xs text-slate-500">Reserve a certified car with a token deposit to begin RC transfer tracking.</p>
              <Link to="/catalog" className="inline-block px-4 py-2 rounded-xl bg-[#ef5a15] text-white font-bold text-xs shadow-sm">
                Browse Cars
              </Link>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NEGOTIATIONS & OFFERS */}
      {activeTab === 'negotiations' && (
        <div className="space-y-4">
          {buyerNegotiations.length > 0 ? (
            buyerNegotiations.map((neg) => (
              <NegotiationThreadView
                key={neg.id}
                negotiation={neg}
                onProceedToHold={(n) => {
                  const car = getCarById(n.carId) || cars[0];
                  setSelectedHoldNeg({ car, agreedPrice: n.currentOffer });
                }}
              />
            ))
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <MessageSquare className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Active Offers</h3>
              <p className="text-xs text-slate-500">Make an offer on any car detail page to begin seller discussion.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BOOKED TEST DRIVES */}
      {activeTab === 'test_drives' && (
        <div className="space-y-4">
          {testDrives.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testDrives.map((td) => (
                <div key={td.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {td.carImage && (
                        <img src={td.carImage} alt={td.carTitle} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                      )}
                      <div>
                        <span className="text-[10px] font-bold text-[#ef5a15] uppercase">Test Drive</span>
                        <h4 className="text-sm font-bold text-slate-900">{td.carTitle}</h4>
                        <p className="text-xs text-slate-500">{td.type === 'DOORSTEP_FLATBED' ? 'Doorstep Delivery' : 'Car Hub'}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      td.status === 'CONFIRMED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {td.status}
                    </span>
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between text-slate-500">
                      <span>Date & Slot:</span>
                      <strong className="text-slate-900">{td.date} ({td.timeSlot})</strong>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Location:</span>
                      <span className="text-slate-700 truncate max-w-[200px]">{td.location}</span>
                    </div>
                  </div>

                  {td.status === 'CONFIRMED' && (
                    <button
                      onClick={() => cancelTestDrive(td.id)}
                      className="text-xs text-slate-400 hover:text-red-600 transition-colors"
                    >
                      Cancel Appointment
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <Calendar className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Scheduled Test Drives</h3>
              <p className="text-xs text-slate-500">Book a free test drive directly from any certified car listing.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SAVED GARAGE WISHLIST */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistedCars.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {wishlistedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <Heart className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">Your Wishlist is Empty</h3>
              <p className="text-xs text-slate-500">Click the heart icon on any vehicle card to save it for easy access.</p>
              <Link to="/catalog" className="inline-block px-4 py-2 rounded-xl bg-[#ef5a15] text-white font-bold text-xs shadow-sm">
                Browse Cars
              </Link>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: SAVED SEARCHES & PRICE DROP ALERTS */}
      {activeTab === 'alerts' && (
        <div className="space-y-3 max-w-2xl">
          {savedSearches.length > 0 ? (
            savedSearches.map((search) => (
              <div
                key={search.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{search.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Price drop alerts: <strong className={search.alertsEnabled ? "text-emerald-700" : "text-slate-400"}>{search.alertsEnabled ? 'Active' : 'Muted'}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleSearchAlert(search.id)}
                    className={`p-2 rounded-xl border transition-colors ${
                      search.alertsEnabled
                        ? 'bg-orange-50 border-orange-200 text-[#ef5a15]'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                    title="Toggle Notifications"
                  >
                    <Bell className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteSavedSearch(search.id)}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 border border-slate-200 transition-colors"
                    title="Delete Saved Search"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <Bell className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">No Saved Search Alerts</h3>
              <p className="text-xs text-slate-500">Save custom filter criteria from the catalog to receive instant notifications.</p>
            </div>
          )}
        </div>
      )}

      {/* 7-Day Return Claim Modal */}
      {showReturnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full text-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-emerald-700" />
                <h3 className="text-sm font-bold text-slate-900 font-display">7-Day Return Portal</h3>
              </div>
              <button onClick={() => setShowReturnModal(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleConfirmReturn} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-600 block mb-1">Reason for Return</label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                >
                  <option>Mechanical discrepancy from inspection report</option>
                  <option>Vehicle ergonomics / driving fit</option>
                  <option>Personal circumstance change</option>
                </select>
              </div>

              <div>
                <label className="text-slate-600 block mb-1">Diagnostic Details / Notes</label>
                <textarea
                  value={returnComments}
                  onChange={(e) => setReturnComments(e.target.value)}
                  placeholder="Explain the reason for return claim..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-[#ef5a15]"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
                Returns are 100% money-back if odometer has traveled &lt; 500 km from delivery.
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm transition-colors"
              >
                Submit Return Claim
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Token Hold Modal when accepted in negotiation */}
      {selectedHoldNeg && (
        <TokenHoldModal
          isOpen={Boolean(selectedHoldNeg)}
          onClose={() => setSelectedHoldNeg(null)}
          car={selectedHoldNeg.car}
          agreedPrice={selectedHoldNeg.agreedPrice}
        />
      )}

    </div>
  );
}
