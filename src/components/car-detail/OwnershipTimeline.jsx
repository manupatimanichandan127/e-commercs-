import React from 'react';
import { History, Calendar } from 'lucide-react';

export default function OwnershipTimeline({ car }) {
  const history = car.ownershipHistory || [
    { date: '2022-04-15', title: 'Vehicle First Registered', desc: 'Single owner delivery.', badge: '1st Owner' },
    { date: '2025-02-18', title: 'Revault 200-Point Certification', desc: 'Passed comprehensive physical & OBD diagnostics.', badge: 'Certified' }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-slate-800">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">
              Ownership & Service Timeline
            </h3>
            <p className="text-xs text-slate-500">
              Chronological log verified with official RTO and authorized service center records
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
          {car.ownerCount === 1 ? '1st Single Owner' : `${car.ownerCount} Previous Owners`}
        </span>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {history.map((event, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-white border-2 border-[#ef5a15] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ef5a15]" />
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900">
                    {event.title}
                  </h4>
                  {event.badge && (
                    <span className="text-[10px] font-semibold text-orange-700 bg-orange-50 px-1.5 py-0.2 rounded border border-orange-200">
                      {event.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {event.date}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {event.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

