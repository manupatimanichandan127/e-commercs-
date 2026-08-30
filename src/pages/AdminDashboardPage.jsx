import React, { useState } from 'react';
import { useCarStore } from '../store/useCarStore';
import { useTransactionStore } from '../store/useTransactionStore';
import { generateInspectionReportPdf, generateInvoicePdf } from '../services/pdfService';
import { 
  ShieldCheck, 
  Download, 
  DollarSign, 
  Car, 
  Edit3
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { cars, adminApproveListing, adminRejectListing, adminUpdateInspectionScore } = useCarStore();
  const { transactions } = useTransactionStore();

  const [activeTab, setActiveTab] = useState('moderation'); // 'moderation' | 'ledger'
  const [editingScoreId, setEditingScoreId] = useState(null);
  const [newScoreVal, setNewScoreVal] = useState(98);

  const totalGMV = transactions.reduce((acc, tx) => acc + (tx.agreedPrice || 0), 0);

  const handleSaveScore = (carId) => {
    adminUpdateInspectionScore(carId, newScoreVal);
    setEditingScoreId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Admin Operations Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#ef5a15] font-bold text-2xl shadow-xs">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 font-display">
                Inspector & Operations Console
              </h1>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                Diagnostic Inspector
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Revault Automotive Quality & Moderation Console
            </p>
          </div>
        </div>

        {/* Global GMV Metrics */}
        <div className="flex items-center gap-3 text-center">
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 min-w-[90px]">
            <span className="text-base font-bold text-emerald-700">${(totalGMV || 114000).toLocaleString()}</span>
            <span className="text-[10px] text-slate-500 block">Total Escrow GMV</span>
          </div>
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 min-w-[80px]">
            <span className="text-base font-bold text-slate-900">{cars.length}</span>
            <span className="text-[10px] text-slate-500 block">Total Cars</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('moderation')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'moderation'
              ? 'bg-[#ef5a15] text-white font-bold shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Car className="w-4 h-4" />
          <span>Listing Moderation ({cars.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('ledger')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'ledger'
              ? 'bg-[#ef5a15] text-white font-bold shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Transactions & Invoices ({transactions.length})</span>
        </button>
      </div>

      {/* TAB 1: LISTING MODERATION & INSPECTION REPORT SCORES */}
      {activeTab === 'moderation' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900">
              <span>Vehicle Inspection & Quality Moderation</span>
              <span className="text-slate-500 font-normal">{cars.length} Live Items</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Vehicle Details</th>
                    <th className="p-3.5">Odometer / Fuel</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Inspection Score</th>
                    <th className="p-3.5">Report Certificate</th>
                    <th className="p-3.5 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {cars.map((car) => (
                    <tr key={car.id} className="hover:bg-slate-50/50">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img src={car.images?.hero} alt="" className="w-12 h-10 rounded-lg object-cover border border-slate-200" />
                          <div>
                            <span className="font-bold text-slate-900 block">{car.year} {car.make} {car.model}</span>
                            <span className="text-[10px] text-slate-400">{car.trustData?.vin || 'VIN-VERIFIED'}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-semibold text-slate-800">{Number(car.kmDriven).toLocaleString()} km</div>
                        <div className="text-[10px] text-slate-500">{car.fuelType} • {car.transmission}</div>
                      </td>

                      <td className="p-3.5 font-bold text-slate-900">
                        ${car.price.toLocaleString()}
                      </td>

                      <td className="p-3.5">
                        {editingScoreId === car.id ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={newScoreVal}
                              onChange={(e) => setNewScoreVal(e.target.value)}
                              min="50"
                              max="100"
                              className="w-14 bg-white border border-orange-300 rounded px-2 py-1 text-xs text-slate-900"
                            />
                            <button
                              onClick={() => handleSaveScore(car.id)}
                              className="px-2 py-1 bg-emerald-600 text-white font-bold rounded text-[10px]"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                              {car.inspectionScore || 98}/100
                            </span>
                            <button
                              onClick={() => {
                                setEditingScoreId(car.id);
                                setNewScoreVal(car.inspectionScore || 98);
                              }}
                              className="p-1 text-slate-400 hover:text-slate-700"
                              title="Edit score"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>

                      <td className="p-3.5">
                        <button
                          onClick={() => generateInspectionReportPdf(car)}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5 text-[#ef5a15]" />
                          PDF Report
                        </button>
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => adminApproveListing(car.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold border border-emerald-200 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => adminRejectListing(car.id, 'Inspection threshold not met')}
                            className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-semibold border border-red-200 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TRANSACTIONS & FINANCIAL LEDGER */}
      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Official Transaction & Escrow Ledger</h3>
            
            <div className="space-y-2.5">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#ef5a15]">{tx.invoiceNumber}</span>
                      <span className="text-slate-900 font-bold">{tx.carTitle}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Buyer: <strong className="text-slate-700">{tx.buyer?.name}</strong> • Token Escrowed: <strong className="text-emerald-700">${tx.tokenAmount?.toLocaleString()}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold text-slate-900">
                      ${tx.agreedPrice?.toLocaleString()}
                    </span>

                    <button
                      onClick={() => generateInvoicePdf(tx, {
                        make: 'Porsche',
                        model: '911 Carrera S',
                        year: 2022,
                        price: tx.agreedPrice,
                        kmDriven: 14200,
                        fuelType: 'Petrol',
                        trustData: { vin: tx.vin, registrationNumber: 'MH-02-DN-4819' }
                      })}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-[#ef5a15]" />
                      Invoice PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

