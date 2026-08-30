import React, { useState } from 'react';
import { useNegotiationStore } from '../../store/useNegotiationStore';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  MessageSquare, 
  DollarSign, 
  CheckCircle2, 
  Lock, 
  Send
} from 'lucide-react';

export default function NegotiationThreadView({ negotiation, onProceedToHold }) {
  const { counterOffer, acceptOffer, rejectOffer } = useNegotiationStore();
  const { currentRole } = useAuthStore();

  const [counterAmount, setCounterAmount] = useState(negotiation.currentOffer);
  const [counterMsg, setCounterMsg] = useState('');
  const [showCounterInput, setShowCounterInput] = useState(false);

  const isAccepted = negotiation.status === 'ACCEPTED';
  const isRejected = negotiation.status === 'REJECTED';

  const handleSendCounter = (e) => {
    e.preventDefault();
    if (!counterAmount) return;
    counterOffer(negotiation.id, counterAmount, counterMsg, currentRole);
    setShowCounterInput(false);
    setCounterMsg('');
  };

  const handleAccept = () => {
    acceptOffer(negotiation.id, currentRole);
  };

  const handleReject = () => {
    rejectOffer(negotiation.id, currentRole, 'Price does not meet minimum reserve value.');
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3.5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-orange-50 text-[#ef5a15]">
              <MessageSquare className="w-4 h-4" />
            </span>
            <h3 className="text-base font-bold text-slate-900 font-display">
              {negotiation.carTitle}
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Buyer: <strong className="text-slate-800">{negotiation.buyerName}</strong> • Seller: <strong className="text-slate-800">{negotiation.sellerName}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Standing Offer</span>
            <span className="text-xl font-extrabold text-[#ef5a15]">
              ${negotiation.currentOffer.toLocaleString()}
            </span>
          </div>

          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            isAccepted ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
            isRejected ? 'bg-red-50 text-red-700 border border-red-200' :
            'bg-orange-50 text-orange-800 border border-orange-200'
          }`}>
            {negotiation.status.replace(/_/g, ' ')}
          </span>
        </div>
      </div>

      {/* Message Timeline */}
      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
        {negotiation.thread.map((msg) => {
          const isSenderBuyer = msg.sender === 'BUYER';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isSenderBuyer ? 'items-start' : 'items-end'}`}
            >
              <div className="flex items-center gap-1.5 mb-1 text-[11px] text-slate-400">
                <span>{msg.senderName} ({msg.sender})</span>
                <span>•</span>
                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>

              <div className={`p-3.5 rounded-2xl max-w-md space-y-1.5 text-xs leading-relaxed border ${
                isSenderBuyer
                  ? 'bg-slate-50 border-slate-200 text-slate-800 rounded-tl-xs'
                  : 'bg-orange-50/70 border-orange-200 text-slate-900 rounded-tr-xs'
              }`}>
                {msg.amount && (
                  <div className="flex items-center justify-between font-bold text-sm text-slate-900 pb-1 border-b border-slate-200">
                    <span className="text-[11px] font-normal text-slate-500">Offer Amount:</span>
                    <span className="text-[#ef5a15]">${msg.amount.toLocaleString()}</span>
                  </div>
                )}
                <p>{msg.message}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Tray */}
      {!isAccepted && !isRejected && (
        <div className="pt-3.5 border-t border-slate-100 space-y-3">
          
          {showCounterInput ? (
            <form onSubmit={handleSendCounter} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                <span>Propose Counter-Offer ({currentRole})</span>
                <button
                  type="button"
                  onClick={() => setShowCounterInput(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-500">Counter Price ($)</label>
                  <input
                    type="number"
                    value={counterAmount}
                    onChange={(e) => setCounterAmount(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#ef5a15]"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-500">Note / Justification</label>
                  <input
                    type="text"
                    value={counterMsg}
                    onChange={(e) => setCounterMsg(e.target.value)}
                    placeholder="e.g. Can do $115,000 if confirmed today"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-[#ef5a15]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 px-4 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Send Counter-Offer
              </button>
            </form>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAccept}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Accept ${negotiation.currentOffer.toLocaleString()}
                </button>

                <button
                  onClick={() => setShowCounterInput(true)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  <DollarSign className="w-4 h-4 text-[#ef5a15]" />
                  Counter-Offer
                </button>
              </div>

              <button
                onClick={handleReject}
                className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-600 text-xs font-semibold border border-slate-200 transition-colors"
              >
                Decline Offer
              </button>
            </div>
          )}

        </div>
      )}

      {/* If Accepted, prompt to proceed to escrow token hold */}
      {isAccepted && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Agreed at ${negotiation.currentOffer.toLocaleString()}!
              </h4>
              <p className="text-xs text-slate-600">
                Both parties have accepted this price. Reserve the car with a deposit to begin documentation.
              </p>
            </div>
          </div>

          {onProceedToHold && (
            <button
              onClick={() => onProceedToHold(negotiation)}
              className="px-4 py-2 rounded-xl bg-[#ef5a15] hover:bg-[#ea580c] text-white font-bold text-xs shadow-sm whitespace-nowrap flex items-center gap-1.5 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              Reserve with Token
            </button>
          )}
        </div>
      )}

    </div>
  );
}

