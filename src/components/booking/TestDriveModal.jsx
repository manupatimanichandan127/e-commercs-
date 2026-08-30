import React, { useState } from 'react';
import { useTransactionStore } from '../../store/useTransactionStore';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  X, 
  Check, 
  Truck, 
  Building2,
  FileCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function TestDriveModal({ isOpen, onClose, car }) {
  const { bookTestDrive } = useTransactionStore();
  const { user } = useAuthStore();

  const [deliveryType, setDeliveryType] = useState('DOORSTEP_FLATBED'); // 'DOORSTEP_FLATBED' | 'HUB_SHOWROOM'
  const [date, setDate] = useState('2025-03-04');
  const [timeSlot, setTimeSlot] = useState('02:00 PM - 03:30 PM');
  const [address, setAddress] = useState(user?.city || 'Flat 402, Green Glen, Mumbai');
  const [licenseNumber, setLicenseNumber] = useState('DL-MH-2023-4819');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !car) return null;

  const timeSlots = [
    '10:00 AM - 11:30 AM',
    '01:00 PM - 02:30 PM',
    '03:00 PM - 04:30 PM',
    '05:00 PM - 06:30 PM'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      bookTestDrive({
        carId: car.id,
        carTitle: `${car.year} ${car.make} ${car.model}`,
        carImage: car.images?.hero,
        date,
        timeSlot,
        type: deliveryType,
        location: deliveryType === 'DOORSTEP_FLATBED' ? address : 'Revault Car Hub (Bandra West)',
        buyerName: user?.name || 'MANI CHANDAN',
        buyerPhone: user?.phone || '+91 79951 79907'
      });

      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      setIsSubmitting(false);
      onClose();
    }, 600);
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
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Book Free Test Drive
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
            
            {/* Delivery Type Choice */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                Test Drive Option
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryType('DOORSTEP_FLATBED')}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    deliveryType === 'DOORSTEP_FLATBED'
                      ? 'bg-orange-50 border-orange-300 text-slate-900 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Truck className="w-4 h-4 text-[#ef5a15]" />
                    <span className="text-xs font-bold text-slate-900">Doorstep Delivery</span>
                  </div>
                  <p className="text-[10px] text-slate-500">We bring the car right to your address</p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('HUB_SHOWROOM')}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    deliveryType === 'HUB_SHOWROOM'
                      ? 'bg-orange-50 border-orange-300 text-slate-900 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Building2 className="w-4 h-4 text-[#ef5a15]" />
                    <span className="text-xs font-bold text-slate-900">Car Hub</span>
                  </div>
                  <p className="text-[10px] text-slate-500">Visit our Experience Center</p>
                </button>
              </div>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Select Date</label>
                <input
                  type="date"
                  value={date}
                  min="2025-03-01"
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Time Slot</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                >
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Address (If Doorstep) */}
            {deliveryType === 'DOORSTEP_FLATBED' && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Doorstep Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter street address & city..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:border-[#ef5a15] focus:outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {/* Driver License Simulation */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span>Driving Licence (for insurance coverage)</span>
                <span className="text-[10px] text-emerald-700 font-medium flex items-center gap-1">
                  <FileCheck className="w-3 h-3" /> Verified
                </span>
              </label>
              <input
                type="text"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-800 uppercase focus:border-[#ef5a15] focus:outline-none"
                required
              />
            </div>

            {/* Assurance footer */}
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Free doorstep delivery. No obligation to purchase.</span>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Confirming Appointment...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Confirm Test Drive
                </>
              )}
            </button>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

