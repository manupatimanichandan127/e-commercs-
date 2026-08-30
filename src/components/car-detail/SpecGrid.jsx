import React from 'react';
import { 
  Zap, 
  Fuel, 
  Compass, 
  Timer, 
  Package, 
  ShieldAlert, 
  CheckCircle2,
  Cpu,
  Activity
} from 'lucide-react';

export default function SpecGrid({ car }) {
  const specs = car.specs || {};

  const specCards = [
    {
      label: 'Engine / Powertrain',
      value: specs.engine || '2.0L Turbo Petrol',
      sub: 'Displacement & Cylinders',
      icon: Cpu,
      accent: 'orange'
    },
    {
      label: 'Peak Power',
      value: `${specs.powerHp || 300} HP`,
      sub: `@ OEM Max RPM`,
      icon: Zap,
      accent: 'orange'
    },
    {
      label: 'Max Torque',
      value: `${specs.torqueNm || 400} Nm`,
      sub: `Linear Power Delivery`,
      icon: Activity,
      accent: 'orange'
    },
    {
      label: '0 to 100 km/h',
      value: specs.acceleration0to100 || '4.5 sec',
      sub: 'Acceleration Time',
      icon: Timer,
      accent: 'emerald'
    },
    {
      label: 'Drivetrain',
      value: specs.drivetrain || 'All-Wheel Drive',
      sub: car.transmission,
      icon: Compass,
      accent: 'blue'
    },
    {
      label: 'Mileage / Range',
      value: specs.fuelEfficiency || '14.5 km/l',
      sub: car.fuelType,
      icon: Fuel,
      accent: 'emerald'
    },
    {
      label: 'Capacity',
      value: `${specs.seatingCapacity || 5} Seats`,
      sub: `${specs.bootSpaceLiters || 450} L Boot Space`,
      icon: Package,
      accent: 'slate'
    },
    {
      label: 'Accident Record',
      value: car.accidentHistory === 'CLEAN' ? '0 Accident Clean' : 'Minor Cosmetic',
      sub: 'Verified Structural Report',
      icon: car.accidentHistory === 'CLEAN' ? CheckCircle2 : ShieldAlert,
      accent: car.accidentHistory === 'CLEAN' ? 'emerald' : 'orange'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900 font-display">
            Key Specifications & Features
          </h3>
          <p className="text-xs text-slate-500">
            Verified during 200-point physical road & dynamometer test
          </p>
        </div>

        <span className="text-xs font-semibold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
          {car.bodyType}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {specCards.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </span>
                <div className={`p-1.5 rounded-lg ${
                  item.accent === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                  item.accent === 'orange' ? 'bg-orange-50 text-orange-600' :
                  item.accent === 'blue' ? 'bg-blue-50 text-blue-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {item.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

