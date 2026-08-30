import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactionStore } from '../../store/useTransactionStore';
import { useCarStore } from '../../store/useCarStore';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  Lock, 
  RotateCcw, 
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function TokenHoldModal({ isOpen, onClose, car, agreedPrice }) {
  const navigate = useNavigate();
  const { holdCarWithToken } = useTransactionStore();
  const { updateCarStatus } = useCarStore();
  const { user } = useAuthStore();

  const tokenAmount = 10000;
  const finalVehiclePrice = agreedPrice || car?.price || 1000000;
  const rtoFee = 4500;
  const insuranceFee = 12500;
  const platformFee = 2999;
  const totalOnRoad = finalVehiclePrice + rtoFee + insuranceFee + platformFee;
  const balanceRemaining = totalOnRoad - tokenAmount;

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [buyerName, setBuyerName] = useState(user?.name || 'MANI CHANDAN');
  const [buyerEmail, setBuyerEmail] = useState(user?.email || 'manupatimanichandan062@gmail.com');
  const [buyerPhone, setBuyerPhone] = useState(user?.phone || '+91 79951 79907');
  const [buyerAddress, setBuyerAddress] = useState('Hyderabad, India');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !car) return null;

  const handleHoldPayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      holdCarWithToken({
        car,
        agreedPrice: finalVehiclePrice,
        tokenAmount,
        buyerInfo: {
          name: buyerName,
          email: buyerEmail,
          phone: buyerPhone,
          address: buyerAddress
        }
      });

      updateCarStatus(car.id, 'HOLD_RESERVED');
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      setIsProcessing(false);
      onClose();
      navigate('/buyer-hub');
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl p-6 text-slate-800 space-y-5 max-h-[92vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Reserve Car with Escrow Token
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

          {/* Pricing & Escrow Summary Box */}
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Vehicle Agreed Price</span>
              <span className="font-semibold text-slate-900">₹{finalVehiclePrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>On-Road Total (Transfer + Insurance)</span>
              <span className="font-medium text-slate-800">₹{totalOnRoad.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-[#ef5a15] font-bold pt-1.5 border-t border-slate-200">
              <span>Hold Deposit (100% Refundable)</span>
              <span className="text-sm">₹{tokenAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-[11px]">
              <span>Balance at Doorstep Handover</span>
              <span>₹{balanceRemaining.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <form onSubmit={handleHoldPayment} className="space-y-4">
            
            {/* Buyer Details */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Buyer Contact Details
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-500">Full Name</label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-500">Phone Number</label>
                  <input
                    type="text"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-500">Delivery Address</label>
                <input
                  type="text"
                  value={buyerAddress}
                  onChange={(e) => setBuyerAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Payment Method
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'CARD', label: 'Credit Card', icon: '💳' },
                  { key: 'UPI', label: 'UPI / NetBanking', icon: '⚡' },
                  { key: 'WIRE', label: 'Bank Transfer', icon: '🏦' }
                ].map(method => (
                  <button
                    key={method.key}
                    type="button"
                    onClick={() => setPaymentMethod(method.key)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-semibold transition-colors ${
                      paymentMethod === method.key
                        ? 'bg-orange-50 border-orange-300 text-orange-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block text-sm mb-0.5">{method.icon}</span>
                    {method.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Guarantee Callout */}
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1 text-emerald-900">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>7-Day Money-Back Guarantee</span>
              </div>
              <p className="text-[11px] text-emerald-700 leading-relaxed">
                Deposit is 100% refundable if you change your mind during inspection.
              </p>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Securing Token...</span>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  Confirm & Pay ₹{tokenAmount.toLocaleString('en-IN')} Token
                </>
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

