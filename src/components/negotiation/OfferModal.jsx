import React, { useState } from 'react';
import { useNegotiationStore } from '../../store/useNegotiationStore';
import { useAuthStore } from '../../store/useAuthStore';
import { MessageSquare, DollarSign, X, Check, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OfferModal({ isOpen, onClose, car }) {
  const { submitOffer } = useNegotiationStore();
  const { user } = useAuthStore();

  const listingPrice = car?.price || 50000;
  const [offerAmount, setOfferAmount] = useState(Math.round(listingPrice * 0.94 / 100) * 100);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !car) return null;

  const discountPercentages = [
    { label: '-4% Fair Offer', value: Math.round(listingPrice * 0.96 / 100) * 100 },
    { label: '-7% Target Value', value: Math.round(listingPrice * 0.93 / 100) * 100 },
    { label: '-10% Best Price', value: Math.round(listingPrice * 0.90 / 100) * 100 }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      submitOffer({
        carId: car.id,
        carTitle: `${car.year} ${car.make} ${car.model}`,
        listingPrice,
        amount: offerAmount,
        message: message || `I'm offering $${offerAmount.toLocaleString()} with immediate token deposit.`,
        buyerName: user?.name || 'MANI CHANDAN',
        buyerId: user?.id || 'usr-buyer-01',
        sellerId: car.seller?.id || 'sel-901',
        sellerName: car.seller?.name || 'Marcus Vance'
      });

      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl p-6 text-slate-800 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Make an Offer to Seller
                </h3>
                <p className="text-xs text-slate-500">
                  {car.year} {car.make} {car.model}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Listing Price vs Offer Price Input */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Listed Asking Price</span>
                <span className="font-semibold text-slate-900">${listingPrice.toLocaleString()}</span>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-800 block">
                  Your Proposed Offer ($)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(Number(e.target.value))}
                    min={Math.round(listingPrice * 0.7)}
                    max={listingPrice}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-base focus:outline-none focus:border-[#ef5a15]"
                    required
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Discount:</span>
                  <span className="text-emerald-700 font-semibold">
                    -${(listingPrice - offerAmount).toLocaleString()} ({Math.round(((listingPrice - offerAmount) / listingPrice) * 100)}% off)
                  </span>
                </div>
              </div>

              {/* Quick Percentage Presets */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200">
                {discountPercentages.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setOfferAmount(item.value)}
                    className="py-1.5 px-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] text-slate-700 transition-colors"
                  >
                    <span className="block font-medium">{item.label}</span>
                    <span className="text-[#ef5a15] font-bold">${item.value.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message to Seller */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Note to Seller (Optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Ready with token deposit today if accepted. Flexible on delivery date."
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-[#ef5a15] focus:outline-none"
              />
            </div>

            {/* Trust Note */}
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Offers are non-binding until seller accepts and token is confirmed.</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Submitting Offer...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Submit Offer of ${offerAmount.toLocaleString()}
                </>
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

