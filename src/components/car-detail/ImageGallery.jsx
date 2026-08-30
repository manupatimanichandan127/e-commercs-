import React, { useState, useEffect } from 'react';
import { ShieldCheck, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCarImage } from '../../data/indianCars';

export default function ImageGallery({ car }) {
  const [selectedAngle, setSelectedAngle] = useState('hero');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Fallback SVG icon for broken images
  const FALLBACK_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='100%' height='100%' fill='%23ef5a15'><rect width='100%' height='100%' fill='%230f172a'/><path d='M19 8h-1.63L15.6 4.6A2 2 0 0 0 13.9 3H10.1a2 2 0 0 0-1.7.9L6.63 8H5a3 3 0 0 0-3 3v3a1 1 0 0 0 1 1h1v3a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-3h6v3a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-3h1a1 1 0 0 0 1-1v-3a3 3 0 0 0-3-3zM8.13 5h3.74l1.5 3H6.63l1.5-3zM7 17a1 1 0 1 1 1-1 1 1 0 0 1-1 1zm10 0a1 1 0 1 1 1-1 1 1 0 0 1-1 1z' transform='translate(0, 2)'/></svg>";

  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.src = FALLBACK_SVG;
  };

  // Compile angles list and filter out duplicate URLs to show exactly the unique images
  const uniqueUrls = new Set();
  const rawAngles = [
    { key: 'hero', label: 'Front Angle', url: getCarImage(car, 'hero') },
    { key: 'side', label: 'Side Profile', url: getCarImage(car, 'side') },
    { key: 'rear', label: 'Rear Angle', url: getCarImage(car, 'rear') },
    { key: 'interior', label: 'Interior', url: getCarImage(car, 'interior') },
    { key: 'engine', label: 'Engine', url: getCarImage(car, 'engine') },
    { key: 'wheel', label: 'Tyres & Alloys', url: getCarImage(car, 'wheel') }
  ];

  const angles = rawAngles.filter(a => {
    if (!a.url) return false;
    if (uniqueUrls.has(a.url)) return false;
    uniqueUrls.add(a.url);
    return true;
  });

  // Reset selected gallery angle when car changes
  useEffect(() => {
    if (angles.length > 0) {
      setSelectedAngle(angles[0].key);
    } else {
      setSelectedAngle('hero');
    }
  }, [car?.id]);

  const currentAngleIndex = angles.findIndex(a => a.key === selectedAngle);
  const activeAngle = currentAngleIndex >= 0 ? angles[currentAngleIndex] : angles[0];
  const activeUrl = activeAngle?.url || getCarImage(car, 'hero') || FALLBACK_SVG;

  const handleNext = () => {
    if (angles.length === 0) return;
    const activeIdx = currentAngleIndex >= 0 ? currentAngleIndex : 0;
    const nextIdx = (activeIdx + 1) % angles.length;
    setSelectedAngle(angles[nextIdx].key);
  };

  const handlePrev = () => {
    if (angles.length === 0) return;
    const activeIdx = currentAngleIndex >= 0 ? currentAngleIndex : 0;
    const prevIdx = (activeIdx - 1 + angles.length) % angles.length;
    setSelectedAngle(angles[prevIdx].key);
  };

  return (
    <div className="space-y-3">
      
      {/* Main High-Res Image Display */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group">
        <img
          src={activeUrl}
          alt={`${car.year} ${car.make} ${car.model} - ${activeAngle?.label || 'Hero'}`}
          onError={handleImgError}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
        />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 text-slate-800 text-xs font-semibold shadow-sm border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>200-Pt Certified ({car.inspectionScore || 98}/100)</span>
          </div>

          {activeAngle && (
            <div className="px-2.5 py-1.5 rounded-xl bg-white/90 text-slate-700 text-xs font-medium border border-slate-200 shadow-sm">
              {activeAngle.label}
            </div>
          )}
        </div>

        {/* Lightbox / Zoom Trigger */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-700 transition-all shadow-sm"
          title="Full-screen Gallery"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Carousel Prev/Next Arrows (Only show if multiple unique images exist) */}
        {angles.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 transition-all shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 transition-all shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Multi-angle Thumbnail Strip */}
      {angles.length > 1 && (
        <div className={`grid gap-2 grid-cols-${Math.min(angles.length, 6)}`}>
          {angles.map((angle) => (
            <button
              key={angle.key}
              onClick={() => setSelectedAngle(angle.key)}
              className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all ${
                selectedAngle === angle.key
                  ? 'border-[#ef5a15] shadow-sm'
                  : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300'
              }`}
            >
              <img
                src={angle.url}
                alt={`${car.make} ${car.model} - ${angle.label}`}
                onError={handleImgError}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-slate-900/60 py-0.5 px-1 text-[9px] font-medium text-white text-center truncate">
                {angle.label}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between text-white pb-4">
              <div>
                <h3 className="text-lg font-bold font-display">
                  {car.year} {car.make} {car.model}
                </h3>
                {activeAngle && (
                  <p className="text-xs text-slate-300">
                    {activeAngle.label} ({currentAngleIndex + 1} of {angles.length})
                  </p>
                )}
              </div>

              <button
                onClick={() => setIsLightboxOpen(false)}
                className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Stage */}
            <div className="relative flex-1 flex items-center justify-center max-h-[78vh]">
              <img
                src={activeUrl}
                alt="Full preview"
                onError={handleImgError}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />

              {angles.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 p-3 rounded-full bg-black/60 hover:bg-black text-white"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="absolute right-4 p-3 rounded-full bg-black/60 hover:bg-black text-white"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Bottom Bar */}
            {angles.length > 1 && (
              <div className="flex justify-center gap-2 pt-4 overflow-x-auto">
                {angles.map((angle) => (
                  <button
                    key={`lightbox-${angle.key}`}
                    onClick={() => setSelectedAngle(angle.key)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      selectedAngle === angle.key ? 'border-[#ef5a15] scale-105' : 'border-slate-600 opacity-60'
                    }`}
                  >
                    <img 
                      src={angle.url} 
                      alt={`${car.make} ${car.model} - ${angle.label}`} 
                      onError={handleImgError}
                      loading="lazy" 
                      className="w-full h-full object-cover" 
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
