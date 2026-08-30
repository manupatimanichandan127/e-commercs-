import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useCompareStore } from '../../store/useCompareStore';
import { formatIndianPrice, formatIndianNumber, getCarImage } from '../../data/indianCars';
import { 
  ShieldCheck, 
  Heart, 
  Scale, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export default function CarCard({ car, viewMode = 'grid', onOpenOfferModal }) {
  const { wishlist, toggleWishlist } = useAuthStore();
  const { compareList, addToCompare, removeFromCompare, isCompared } = useCompareStore();
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isWishlisted = wishlist.includes(car.id);
  const compared = isCompared(car.id);

  // Approximate Monthly EMI calculation (8.5% interest, 60 months, 20% down in INR)
  const loanAmount = car.price * 0.8;
  const monthlyRate = 0.085 / 12;
  const tenureMonths = 60;
  const monthlyEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );

  const imagesList = [
    getCarImage(car, 'hero'),
    getCarImage(car, 'side'),
    getCarImage(car, 'interior'),
    getCarImage(car, 'rear')
  ].filter(Boolean);

  const finalImageSrc = imagesList[activeImageIndex] || getCarImage(car, 'hero');
  console.log(`CarCard Render: ${car.id} - ${car.make} ${car.model} -> Image: ${finalImageSrc}`);

  // Subtle cursor-following 3D tilt (3-4 degrees max)
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const ry = ((x - cx) / cx) * 3.5;
    const rx = -((y - cy) / cy) * 3.5;
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  if (viewMode === 'list') {
    return (
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.rx !== 0 ? -2 : 0}px)`,
          transition: tilt.rx === 0 ? 'transform 0.3s ease-out, box-shadow 0.3s ease-out' : 'transform 0.08s ease-out'
        }}
        className="bg-white border border-slate-200 rounded-2xl overflow-hidden p-4 flex flex-col md:flex-row gap-5 items-stretch shadow-sm hover:shadow-md transition-shadow group will-change-transform"
      >
        {/* Image thumbnail (16:9) */}
        <div className="relative w-full md:w-72 aspect-[16/10] md:aspect-auto md:h-48 rounded-xl overflow-hidden shrink-0 bg-slate-100">
          <img
            src={finalImageSrc}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Simple Verified Badge */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 text-slate-800 text-[11px] font-semibold shadow-sm border border-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>200-Pt Inspected</span>
          </div>

          {/* Wishlist Button top-right */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(car.id);
            }}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-sm transition-all"
            title="Save to wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>

        {/* Info & Specs */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#ef5a15] transition-colors font-display">
                  {car.year} {car.make} {car.model}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{car.variant}</p>
              </div>

              {/* Compare toggle */}
              <button
                onClick={() => compared ? removeFromCompare(car.id) : addToCompare(car)}
                className={`p-2 rounded-xl border text-xs transition-colors flex items-center gap-1 ${
                  compared 
                    ? 'bg-slate-900 text-white border-slate-900' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
                }`}
                title="Compare"
              >
                <Scale className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{compared ? 'Added' : 'Compare'}</span>
              </button>
            </div>

            {/* Spec tags */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-600">
              <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                {formatIndianNumber(car.kmDriven)} km
              </span>
              <span className="text-slate-300">•</span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                {car.fuelType}
              </span>
              <span className="text-slate-300">•</span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                {car.transmission}
              </span>
              <span className="text-slate-300">•</span>
              <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                {car.location.split(',')[0]}
              </span>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-100">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-slate-900 font-display">
                  {formatIndianPrice(car.price)}
                </span>
                <span className="text-xs text-slate-500">
                  EMI from <strong className="text-slate-800 font-semibold">₹{formatIndianNumber(monthlyEmi)}</strong>/mo
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to={`/car/${car.id}`}
                className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs shadow-sm flex items-center gap-1 transition-colors"
              >
                View Details
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View (Default: 16:9 photo, clean typography, soft drop shadow, 3D tilt)
  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.rx !== 0 ? -4 : 0}px)`,
        transition: tilt.rx === 0 ? 'transform 0.3s ease-out, box-shadow 0.3s ease-out' : 'transform 0.08s ease-out'
      }}
      className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between group h-full shadow-sm hover:shadow-md transition-shadow duration-200 will-change-transform"
    >
      <div>
        {/* Card Header & 16:9 Real Photography */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={finalImageSrc}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Top-Left: Simple Trust Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 text-slate-800 text-[11px] font-semibold shadow-sm border border-slate-100">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>200-Pt Inspected</span>
          </div>

          {/* Top-Right: Wishlist Heart & Compare */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.preventDefault();
                compared ? removeFromCompare(car.id) : addToCompare(car);
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                compared 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-white/90 hover:bg-white text-slate-600'
              }`}
              title="Compare"
            >
              <Scale className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(car.id);
              }}
              className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-sm transition-colors"
              title="Save to wishlist"
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4">
          <Link to={`/car/${car.id}`} className="block group-hover:text-[#ef5a15] transition-colors">
            <h3 className="font-display font-bold text-base text-slate-900 truncate">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              {car.variant}
            </p>
          </Link>

          {/* Key Specs Row */}
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-slate-500">
            <span>{formatIndianNumber(car.kmDriven)} km</span>
            <span>•</span>
            <span>{car.fuelType}</span>
            <span>•</span>
            <span>{car.transmission}</span>
            <span>•</span>
            <span>{car.location.split(',')[0]}</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Price & EMI & CTA */}
      <div className="p-4 pt-0">
        <div className="flex items-end justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-lg font-bold text-slate-900 font-display block">
              {formatIndianPrice(car.price)}
            </span>
            <span className="text-[11px] text-slate-500">
              EMI from <strong className="text-slate-800 font-semibold">₹{formatIndianNumber(monthlyEmi)}</strong>/mo
            </span>
          </div>

          <Link
            to={`/car/${car.id}`}
            className="px-3.5 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-semibold text-xs shadow-sm transition-colors flex items-center gap-1"
          >
            View Car
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
