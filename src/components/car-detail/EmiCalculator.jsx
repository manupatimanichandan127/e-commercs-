import React, { useState } from 'react';
import { formatIndianPrice, formatIndianNumber } from '../../data/indianCars';
import { Calculator, ChevronDown, ChevronUp } from 'lucide-react';

export default function EmiCalculator({ carPrice = 1200000 }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(5);
  const [showAmortization, setShowAmortization] = useState(false);

  const downPaymentAmount = Math.round((carPrice * downPaymentPct) / 100);
  const principal = carPrice - downPaymentAmount;
  const tenureMonths = tenureYears * 12;
  const monthlyRate = (interestRate / 100) / 12;

  // Monthly EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]
  const monthlyEmi = Math.round(
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );

  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = totalPayment - principal;

  // Compute yearly amortization schedule
  const amortizationSchedule = [];
  let balance = principal;
  for (let year = 1; year <= tenureYears; year++) {
    let yearlyInterest = 0;
    let yearlyPrincipal = 0;
    for (let m = 1; m <= 12; m++) {
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = monthlyEmi - interestForMonth;
      yearlyInterest += interestForMonth;
      yearlyPrincipal += principalForMonth;
      balance = Math.max(0, balance - principalForMonth);
    }
    amortizationSchedule.push({
      year,
      principalPaid: Math.round(yearlyPrincipal),
      interestPaid: Math.round(yearlyInterest),
      endingBalance: Math.round(balance)
    });
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-slate-800">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-orange-50 text-[#ef5a15]">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">
              Car Loan & EMI Simulator
            </h3>
            <p className="text-xs text-slate-500">
              Calculate affordable EMIs with flexible bank tenures
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-xl">
          Price: {formatIndianPrice(carPrice)}
        </span>
      </div>

      {/* Inputs & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Down Payment */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-wider">Down Payment ({downPaymentPct}%)</span>
            <span className="text-[#ef5a15] font-bold">₹{formatIndianNumber(downPaymentAmount)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            step="5"
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>0% (₹0)</span>
            <span>30%</span>
            <span>60%</span>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-wider">Tenure</span>
            <span className="text-[#ef5a15] font-bold">{tenureYears} Years</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>1 Yr</span>
            <span>4 Yrs</span>
            <span>7 Yrs</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-wider">Interest Rate</span>
            <span className="text-[#ef5a15] font-bold">{interestRate}% p.a.</span>
          </div>
          <input
            type="range"
            min="7.5"
            max="14.0"
            step="0.25"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-[#ef5a15] bg-slate-200 h-1.5 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>7.5%</span>
            <span>9.5%</span>
            <span>14.0%</span>
          </div>
        </div>

      </div>

      {/* Result Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
        <div className="sm:border-r border-slate-200 sm:pr-4">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Monthly EMI</span>
          <span className="text-2xl font-black text-[#ef5a15]">
            ₹{formatIndianNumber(monthlyEmi)}<span className="text-xs font-normal text-slate-500">/mo</span>
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">{tenureMonths} payments</span>
        </div>

        <div className="sm:border-r border-slate-200 sm:pr-4">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Loan Amount</span>
          <span className="text-base font-bold text-slate-900">
            ₹{formatIndianNumber(principal)}
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">₹{formatIndianNumber(downPaymentAmount)} down</span>
        </div>

        <div className="sm:border-r border-slate-200 sm:pr-4">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Interest</span>
          <span className="text-base font-bold text-slate-700">
            ₹{formatIndianNumber(totalInterest)}
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">Overall</span>
        </div>

        <div>
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Cost</span>
          <span className="text-base font-bold text-emerald-700">
            ₹{formatIndianNumber(totalPayment)}
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">Principal + Interest</span>
        </div>
      </div>

      {/* Toggle Amortization Schedule */}
      <div>
        <button
          onClick={() => setShowAmortization(!showAmortization)}
          className="text-xs text-[#ef5a15] hover:underline font-semibold flex items-center gap-1 transition-colors"
        >
          {showAmortization ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {showAmortization ? 'Hide Repayment Schedule' : 'View Year-by-Year Repayment Schedule'}
        </button>

        {showAmortization && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th className="p-2.5">Year</th>
                  <th className="p-2.5">Principal Paid</th>
                  <th className="p-2.5">Interest Paid</th>
                  <th className="p-2.5">Outstanding Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {amortizationSchedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50">
                    <td className="p-2.5 font-semibold text-slate-800">Year {row.year}</td>
                    <td className="p-2.5 text-slate-700">₹{formatIndianNumber(row.principalPaid)}</td>
                    <td className="p-2.5 text-slate-500">₹{formatIndianNumber(row.interestPaid)}</td>
                    <td className="p-2.5 font-bold text-[#ef5a15]">₹{formatIndianNumber(row.endingBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
