import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, RotateCcw, Award, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-12 pb-10 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Assurance Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-10 border-b border-slate-100">
          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2.5 rounded-lg bg-orange-50 text-[#ef5a15]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">200-Point Inspection</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                OBD-II diagnostics, laser paint micron scan, and multi-point road testing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">7-Day Money-Back</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Test it in your routine. Not satisfied? Return it for a full refund.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-sm">1-Year Warranty Included</h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Comprehensive coverage for engine, transmission, and drivetrain.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#ef5a15] flex items-center justify-center text-white font-bold text-sm">
                R
              </div>
              <span className="font-display font-extrabold text-base text-slate-900">REVAULT MOTORS</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              India's trusted pre-owned automotive exchange. Certified inspections and seamless title transfers.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ISO 9001 Certified Process</span>
            </div>
          </div>

          <div>
            <h5 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Browse Cars</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/catalog?bodyType=SUV" className="hover:text-[#ef5a15] transition-colors">Used SUVs & Crossovers</Link></li>
              <li><Link to="/catalog?bodyType=Sedan" className="hover:text-[#ef5a15] transition-colors">Executive Sedans</Link></li>
              <li><Link to="/catalog?bodyType=Hatchback" className="hover:text-[#ef5a15] transition-colors">Hatchbacks & City Cars</Link></li>
              <li><Link to="/catalog?fuelType=Electric" className="hover:text-[#ef5a15] transition-colors">Electric & Hybrid Cars</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Sell & Finance</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/sell" className="hover:text-[#ef5a15] transition-colors">Instant Car Valuation</Link></li>
              <li><Link to="/sell" className="hover:text-[#ef5a15] transition-colors">Free Doorstep Inspection</Link></li>
              <li><Link to="/seller-hub" className="hover:text-[#ef5a15] transition-colors">Seller Dashboard</Link></li>
              <li><Link to="/compare" className="hover:text-[#ef5a15] transition-colors">Car Comparison Matrix</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Trust & Support</h5>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><span>200-Point Inspection Report</span></li>
              <li><span>RC Transfer & Paperwork Help</span></li>
              <li><span>7-Day Return Guarantee Terms</span></li>
              <li><span>Customer Helpline: 1800-419-5555</span></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Revault Motors. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-600 cursor-pointer">Warranty Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

