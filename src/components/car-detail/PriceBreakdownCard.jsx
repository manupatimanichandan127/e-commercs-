import React from 'react';
import { formatIndianPrice, formatIndianNumber } from '../../data/indianCars';
import { 
  ShieldCheck, 
  Lock, 
  RotateCcw, 
  Calendar, 
  MessageSquare, 
  Info,
  RefreshCw,
  FileText
} from 'lucide-react';

export default function PriceBreakdownCard({
  car,
  tradeInCredit = 0,
  onOpenHoldModal,
  onOpenTestDriveModal,
  onOpenOfferModal,
  onOpenTradeInModal,
  onOpenVinModal
}) {
  const basePrice = car.price;
  const rtoFee = 4500;
  const insuranceFee = 12500;
  const platformFee = 2999;
  const subtotal = basePrice + rtoFee + insuranceFee + platformFee;
  const totalOnRoad = Math.max(0, subtotal - tradeInCredit);

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-5 sticky top-24 text-slate-800">
      
      {/* Price Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Fixed Price
          </span>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            No Hidden Charges
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {formatIndianPrice(totalOnRoad)}
          </span>
          {tradeInCredit > 0 && (
            <span className="text-xs text-emerald-700 font-semibold">
              (-₹{formatIndianNumber(tradeInCredit)} Trade-In)
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Exact on-road price in ₹ (Includes RC transfer, 200-pt certification & 1-year warranty).
        </p>
      </div>

      {/* Itemized Breakdown Table */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2 text-xs">
        <div className="flex justify-between text-slate-700 font-medium">
          <span>Vehicle Price</span>
          <span className="font-semibold text-slate-900">₹{formatIndianNumber(basePrice)}</span>
        </div>

        <div className="flex justify-between text-slate-500">
          <span className="flex items-center gap-1">
            RC Transfer & RTO Filing
            <Info className="w-3 h-3 text-slate-400" title="Includes RTO Form 29/30 endorsement" />
          </span>
          <span>₹{formatIndianNumber(rtoFee)}</span>
        </div>

        <div className="flex justify-between text-slate-500">
          <span>1-Year Comprehensive Warranty</span>
          <span>₹{formatIndianNumber(insuranceFee)}</span>
        </div>

        <div className="flex justify-between text-slate-500">
          <span>200-Point Inspection Fee</span>
          <span className="text-emerald-700 font-semibold">FREE (₹0)</span>
        </div>

        <div className="flex justify-between text-slate-500">
          <span>Platform Delivery & Handling</span>
          <span>₹{formatIndianNumber(platformFee)}</span>
        </div>

        {tradeInCredit > 0 && (
          <div className="flex justify-between text-emerald-700 font-semibold pt-1 border-t border-slate-200">
            <span>Trade-In Credit</span>
            <span>-₹{formatIndianNumber(tradeInCredit)}</span>
          </div>
        )}

        <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-sm text-slate-900">
          <span>Total On-Road</span>
          <span className="text-[#ef5a15]">₹{formatIndianNumber(totalOnRoad)}</span>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="space-y-2">
        
        {/* Primary Hold Deposit CTA */}
        <button
          onClick={onOpenHoldModal}
          className="w-full py-3.5 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Lock className="w-4 h-4" />
          Reserve This Car with ₹10,000 Token
        </button>

        {/* Secondary Doorstep Test Drive CTA */}
        <button
          onClick={onOpenTestDriveModal}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-200 flex items-center justify-center gap-2 transition-colors"
        >
          <Calendar className="w-4 h-4 text-slate-600" />
          Book Doorstep Test Drive
        </button>

        {/* Negotiation & Trade-in secondary row */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={onOpenOfferModal}
            className="py-2 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
            Make an Offer
          </button>

          <button
            onClick={onOpenTradeInModal}
            className="py-2 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            Trade-In Car
          </button>
        </div>

      </div>

      {/* Trust & Guarantee Badges */}
      <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-emerald-600 shrink-0" />
          <span><strong>7-Day Money-Back</strong> Guarantee (Up to 500 km)</span>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
          <span><strong>1-Year Warranty</strong> on Engine & Transmission</span>
        </div>

        <div className="flex items-center justify-between pt-1 text-slate-500">
          <button
            onClick={onOpenVinModal}
            className="text-[#ef5a15] hover:underline flex items-center gap-1 font-semibold"
          >
            <FileText className="w-3.5 h-3.5" />
            Verify RTO Registration
          </button>
          <span className="text-[10px] text-slate-400">RC: {car.trustData?.registrationNumber || 'MH-02-DN-4819'}</span>
        </div>
      </div>

    </div>
  );
}
