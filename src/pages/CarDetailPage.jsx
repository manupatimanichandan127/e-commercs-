import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCarStore } from '../store/useCarStore';
import { useAuthStore } from '../store/useAuthStore';
import { useCompareStore } from '../store/useCompareStore';
import ImageGallery from '../components/car-detail/ImageGallery';
import SpecGrid from '../components/car-detail/SpecGrid';
import InspectionReportView from '../components/car-detail/InspectionReportView';
import EmiCalculator from '../components/car-detail/EmiCalculator';
import PriceBreakdownCard from '../components/car-detail/PriceBreakdownCard';
import VinLookupModal from '../components/car-detail/VinLookupModal';
import OwnershipTimeline from '../components/car-detail/OwnershipTimeline';
import TokenHoldModal from '../components/booking/TokenHoldModal';
import TestDriveModal from '../components/booking/TestDriveModal';
import OfferModal from '../components/negotiation/OfferModal';
import TradeInModal from '../components/trade-in/TradeInModal';
import CarCard from '../components/catalog/CarCard';
import { 
  Heart, 
  Scale, 
  MapPin, 
  ArrowLeft,
  Share2,
  Phone
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCarById, cars } = useCarStore();
  const { wishlist, toggleWishlist } = useAuthStore();
  const { addToCompare, removeFromCompare, isCompared } = useCompareStore();

  const car = getCarById(id) || cars[0];

  // Modals state
  const [isHoldModalOpen, setIsHoldModalOpen] = useState(false);
  const [isTestDriveModalOpen, setIsTestDriveModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isTradeInModalOpen, setIsTradeInModalOpen] = useState(false);
  const [isVinModalOpen, setIsVinModalOpen] = useState(false);
  const [tradeInCredit, setTradeInCredit] = useState(0);

  const isWishlisted = wishlist.includes(car?.id);
  const compared = isCompared(car?.id);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!car) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Car Not Found</h2>
        <Link to="/catalog" className="text-[#ef5a15] font-semibold underline">Back to Catalog</Link>
      </div>
    );
  }

  const similarCars = cars.filter(c => c.id !== car.id && (c.bodyType === car.bodyType || c.make === car.make)).slice(0, 3);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success('Link copied to clipboard!', { icon: '🔗' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/catalog"
          className="text-xs text-slate-500 hover:text-[#ef5a15] flex items-center gap-1.5 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Cars
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => compared ? removeFromCompare(car.id) : addToCompare(car)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
              compared
                ? 'bg-[#ef5a15] text-white border-[#ef5a15]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            {compared ? 'In Compare' : 'Add to Compare'}
          </button>

          <button
            onClick={() => toggleWishlist(car.id)}
            className={`p-2 rounded-xl border transition-colors ${
              isWishlisted
                ? 'bg-red-50 text-red-500 border-red-200'
                : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
            title="Share Link"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left 2 Columns: Image Gallery, Specs, Inspection, Timeline, EMI */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Title & Badges */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold text-orange-800 bg-orange-50 px-2.5 py-0.5 rounded-lg border border-orange-200">
                {car.year} Model
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {car.location}
              </span>
              {car.ownerCount === 1 && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  1st Owner
                </span>
              )}
              {car.accidentHistory === 'CLEAN' && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  0 Accidents Clean Title
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              {car.make} {car.model}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {car.variant} • {car.fuelType} • {car.transmission}
            </p>
          </div>

          {/* Interactive Multi-angle Gallery */}
          <ImageGallery car={car} />

          {/* Key Metric Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-center sm:border-r border-slate-100">
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Kilometers</span>
              <span className="text-base font-bold text-slate-900">{Number(car.kmDriven).toLocaleString()} km</span>
            </div>
            <div className="text-center sm:border-r border-slate-100">
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Fuel & Trans</span>
              <span className="text-base font-bold text-slate-900 truncate px-1">{car.fuelType} • {car.transmission.slice(0, 4)}</span>
            </div>
            <div className="text-center sm:border-r border-slate-100">
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">0-100 km/h</span>
              <span className="text-base font-bold text-emerald-700">{car.specs?.acceleration0to100 || '4.2s'}</span>
            </div>
            <div className="text-center">
              <span className="text-[10px] uppercase font-semibold text-slate-500 block">Inspection Score</span>
              <span className="text-base font-bold text-[#ef5a15]">{car.inspectionScore || 98} / 100</span>
            </div>
          </div>

          {/* 200-Point Diagnostic Inspection Report Breakdown */}
          <InspectionReportView car={car} />

          {/* Technical Specifications */}
          <SpecGrid car={car} />

          {/* Ownership Milestone History */}
          <OwnershipTimeline car={car} />

          {/* Smart EMI & Loan Amortization Calculator */}
          <EmiCalculator carPrice={car.price} />

          {/* Verified Seller / Dealer Box */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#ef5a15] border border-orange-100 flex items-center justify-center font-bold text-base">
                {car.seller?.name?.charAt(0) || 'V'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{car.seller?.name || 'Marcus Vance'}</h4>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded border border-emerald-200">
                    {car.seller?.type === 'CERTIFIED_DEALER' ? 'Certified Hub' : 'Verified Owner'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Rating: <strong className="text-slate-800">{car.seller?.rating || 4.9} ★</strong> ({car.seller?.reviewCount || 12} reviews) • {car.seller?.city || car.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOfferModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
              >
                Send Message
              </button>
              <button
                onClick={() => toast(`Seller Contact: ${car.seller?.phoneMasked || '+91 98765 43210'}`)}
                className="px-3.5 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                Contact Hub
              </button>
            </div>
          </div>

        </div>

        {/* Right Sticky Column: Transparent Price Breakdown & Booking Actions */}
        <div className="lg:col-span-1">
          <PriceBreakdownCard
            car={car}
            tradeInCredit={tradeInCredit}
            onOpenHoldModal={() => setIsHoldModalOpen(true)}
            onOpenTestDriveModal={() => setIsTestDriveModalOpen(true)}
            onOpenOfferModal={() => setIsOfferModalOpen(true)}
            onOpenTradeInModal={() => setIsTradeInModalOpen(true)}
            onOpenVinModal={() => setIsVinModalOpen(true)}
          />
        </div>

      </div>

      {/* Similar Recommended Cars */}
      {similarCars.length > 0 && (
        <div className="pt-8 border-t border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Similar Certified Cars
              </h3>
              <p className="text-xs text-slate-500">
                Comparable options in {car.bodyType} segment
              </p>
            </div>
            <Link to="/catalog" className="text-xs text-[#ef5a15] hover:underline font-bold">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {similarCars.map(c => (
              <CarCard key={c.id} car={c} onOpenOfferModal={() => setIsOfferModalOpen(true)} />
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      <TokenHoldModal
        isOpen={isHoldModalOpen}
        onClose={() => setIsHoldModalOpen(false)}
        car={car}
      />

      <TestDriveModal
        isOpen={isTestDriveModalOpen}
        onClose={() => setIsTestDriveModalOpen(false)}
        car={car}
      />

      <OfferModal
        isOpen={isOfferModalOpen}
        onClose={() => setIsOfferModalOpen(false)}
        car={car}
      />

      <TradeInModal
        isOpen={isTradeInModalOpen}
        onClose={() => setIsTradeInModalOpen(false)}
        onApplyCredit={(credit) => setTradeInCredit(credit)}
      />

      <VinLookupModal
        isOpen={isVinModalOpen}
        onClose={() => setIsVinModalOpen(false)}
        defaultVin={car.trustData?.vin || 'WP0AB2A97NS249811'}
        defaultReg={car.trustData?.registrationNumber || 'MH-02-CB-1234'}
      />

    </div>
  );
}

