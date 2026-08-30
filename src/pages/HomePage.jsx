import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCarStore } from '../store/useCarStore';
import CarCard from '../components/catalog/CarCard';
import SearchAutocomplete from '../components/catalog/SearchAutocomplete';
import OfferModal from '../components/negotiation/OfferModal';
import { ShieldCheck, RotateCcw, ArrowRight, CheckCircle2, Award, FileText, Car, TrendingUp, Star, Cpu, Truck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_REVIEWS } from '../data/mockData';
import { getCarImage } from '../data/indianCars';

export default function HomePage() {
  const navigate = useNavigate();
  const { cars, setFilter } = useCarStore();
  const [selectedOfferCar, setSelectedOfferCar] = useState(null);

  const featuredCars = cars.filter(c => c.featured).slice(0, 4);
  const spotlightCar = featuredCars[0] || cars[0];
  const heroStats = [
    { label: 'Certified cars', value: '1,200+' },
    { label: 'Avg. inspection', value: '98/100' },
    { label: 'Home delivery', value: '24h' },
  ];

  const handleQuickFilter = (type, value) => {
    setFilter(type, value);
    navigate('/catalog');
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  return (
    <div className="space-y-16 pb-20 overflow-x-hidden">
      <motion.section
        className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_top,_rgba(251,146,60,0.18),_transparent_45%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] pt-10 pb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="absolute inset-x-0 top-20 h-80 bg-orange-100/40 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 shadow-sm">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Certified Pre-Owned Car Platform
              </div>

              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl lg:text-6xl font-display leading-[0.95]">
                  Premium used cars, <span className="text-[#ef5a15]">without the guesswork.</span>
                </h1>
                <p className="max-w-lg text-sm text-slate-600 sm:text-base">
                  Shop 200-point inspected, verified ownership cars with transparent pricing, free doorstep trials, and real confidence built in.
                </p>
              </div>

              <div className="max-w-2xl">
                <SearchAutocomplete placeholder="Search by brand, model or budget (e.g. Creta, Swift, SUV)..." className="w-full" />
                <div className="mt-3 flex flex-wrap items-center justify-start gap-2 text-xs text-slate-600">
                  <span className="text-slate-400 font-medium">Quick filters:</span>
                  <button onClick={() => handleQuickFilter('maxPrice', 800000)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-orange-200 hover:text-[#ef5a15]">Under ₹8 Lakh</button>
                  <button onClick={() => handleQuickFilter('maxPrice', 1500000)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-orange-200 hover:text-[#ef5a15]">Under ₹15 Lakh</button>
                  <button onClick={() => handleQuickFilter('bodyType', 'SUV')} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-orange-200 hover:text-[#ef5a15]">SUV</button>
                  <button onClick={() => handleQuickFilter('transmission', 'Automatic')} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:border-orange-200 hover:text-[#ef5a15]">Automatic</button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/catalog" className="inline-flex items-center gap-2 rounded-xl bg-[#ef5a15] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-[#ea580c]">
                  Browse all cars
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/sell" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50">
                  Sell your car
                </Link>
              </div>

              <div className="grid max-w-xl grid-cols-3 gap-3 pt-2">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-sm backdrop-blur-sm">
                    <div className="text-xl font-black tracking-tight text-slate-900 font-display">{stat.value}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="hero-showcase">
                <div className="hero-orbit hero-orbit-one" />
                <div className="hero-orbit hero-orbit-two" />
                <div className="showcase-card">
                  <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Certified
                  </div>
                  <div className="absolute right-4 top-4 z-10 rounded-full border border-slate-200 bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm">
                    {spotlightCar?.inspectionScore || 98}/100 inspection
                  </div>
                  <img
                    src={getCarImage(spotlightCar, 'hero')}
                    alt={`${spotlightCar?.year || '2024'} ${spotlightCar?.make || 'Premium'} ${spotlightCar?.model || 'vehicle'}`}
                    className="h-[420px] w-full rounded-[28px] object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent p-6 text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-slate-300">Featured now</p>
                        <h3 className="mt-1 text-2xl font-black tracking-tight font-display">{spotlightCar?.year || '2024'} {spotlightCar?.make || 'BMW'} {spotlightCar?.model || 'M3'}</h3>
                      </div>
                      <div className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-right backdrop-blur-sm">
                        <div className="text-[10px] uppercase tracking-[0.12em] text-slate-200">Starting at</div>
                        <div className="text-lg font-bold">₹{(spotlightCar?.price || 4200000).toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="floating-badge floating-badge-left">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-slate-500">Odometer</span>
                  <strong>{spotlightCar ? `${(spotlightCar.kmDriven || 12000).toLocaleString()} km` : '12,400 km'}</strong>
                </div>
                <div className="floating-badge floating-badge-right">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-slate-500">Verified</span>
                  <strong>1 owner</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: ShieldCheck, title: '200-Point Inspection', text: 'Mechanical, paint & software verification' },
              { icon: RotateCcw, title: '7-Day Money Back', text: 'Simple, transparent customer guarantee' },
              { icon: Award, title: 'Certified Warranty', text: 'Powertrain coverage included' },
              { icon: Truck, title: 'Free Doorstep Delivery', text: 'Home test drive and handover' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#ef5a15]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 sm:text-sm">{title}</h4>
                  <p className="text-[10px] text-slate-500 sm:text-[11px]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef5a15]">Popular picks</p>
            <h2 className="text-2xl font-black text-slate-900 font-display">Shop by body style</h2>
          </div>
          <Link to="/catalog" className="inline-flex items-center gap-1 text-xs font-semibold text-[#ef5a15] hover:text-[#ea580c]">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'SUVs', icon: '🚙', bodyType: 'SUV' },
            { label: 'Sedans', icon: '🚗', bodyType: 'Sedan' },
            { label: 'Hatchbacks', icon: '🏎️', bodyType: 'Hatchback' },
            { label: 'Coupes', icon: '🏎️', bodyType: 'Coupe' },
            { label: 'Electric', icon: '⚡', fuelType: 'Electric' },
            { label: 'Hybrids', icon: '🌱', fuelType: 'Hybrid' },
          ].map((cat, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (cat.bodyType) setFilter('bodyType', cat.bodyType);
                if (cat.fuelType) setFilter('fuelType', cat.fuelType);
                navigate('/catalog');
              }}
              className="group rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
            >
              <div className="mb-2 text-3xl transition group-hover:scale-110">{cat.icon}</div>
              <div className="text-xs font-bold text-slate-800">{cat.label}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef5a15]">Featured inventory</p>
            <h2 className="text-2xl font-black text-slate-900 font-display">Freshly verified listings</h2>
          </div>
          <Link to="/catalog" className="inline-flex items-center gap-1 text-xs font-semibold text-[#ef5a15] hover:text-[#ea580c]">
            View all {cars.length} vehicles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} onOpenOfferModal={(c) => setSelectedOfferCar(c)} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Inspection standard
              </div>
              <h2 className="text-3xl font-black leading-tight text-slate-900 font-display sm:text-4xl">
                200-point diagnostics. <span className="text-[#ef5a15]">No hidden surprises.</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Every car is checked for engine health, paint consistency, tyre wear, electrical integrity, and ownership records so you can decide with total clarity.
              </p>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-[#ef5a15]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <span><strong>OBD-II diagnostics:</strong> zero active fault codes or hidden warning lights.</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span><strong>Paint micron scan:</strong> a clean history and factory-finish verification.</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <FileText className="h-4 w-4" />
                  </div>
                  <span><strong>Downloadable PDF certificate:</strong> all findings saved with your listing.</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-inner">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-emerald-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Diagnostic status: passed
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">OBD-II</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200"><span>Engine & powertrain</span><span className="rounded bg-emerald-50 px-2 py-1 font-bold text-emerald-700">PASS</span></div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200"><span>Paint micron testing</span><span className="rounded bg-emerald-50 px-2 py-1 font-bold text-emerald-700">122 µm</span></div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200"><span>Tyre tread depth</span><span className="rounded bg-slate-100 px-2 py-1 font-bold text-slate-700">6.6 mm</span></div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 border border-slate-200"><span>ECU fault codes</span><span className="rounded bg-emerald-50 px-2 py-1 font-bold text-emerald-700">0 active</span></div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-orange-200 bg-orange-50 px-3 py-3 text-xs font-medium text-orange-900">
                <span>Vehicle quality score</span>
                <strong className="text-sm text-[#ef5a15]">98 / 100</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#ef5a15]">
              <Car className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 font-display">Buying a car</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Compare verified inventory, schedule a no-pressure doorstep test drive, and buy with confidence backed by full inspection data.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free home test drive</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Refundable hold deposit</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Paperwork and RC transfer support</li>
            </ul>
            <Link to="/catalog" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ef5a15] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#ea580c]">
              Browse cars <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 font-display">Selling your car</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Get a transparent valuation, accept an instant offer, and move quickly with same-day payment and expert handling.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Instant market-based valuation</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Same-day payment processing</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free inspection and pickup support</li>
            </ul>
            <Link to="/sell" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-slate-800 transition hover:bg-slate-50">
              Value your car now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef5a15]">Customer stories</p>
          <h2 className="text-3xl font-black text-slate-900 font-display">Verified experiences</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {MOCK_REVIEWS.map((rev) => (
            <div key={rev.id} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-700">{rev.badge}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 italic">“{rev.comment}”</p>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h5 className="font-bold text-slate-900">{rev.author}</h5>
                    <p className="text-[10px] text-slate-500">{rev.carPurchased}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedOfferCar && (
        <OfferModal
          isOpen={Boolean(selectedOfferCar)}
          onClose={() => setSelectedOfferCar(null)}
          car={selectedOfferCar}
        />
      )}
    </div>
  );
}

