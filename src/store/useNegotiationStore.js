import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_NEGOTIATIONS } from '../data/mockData';
import toast from 'react-hot-toast';

export const useNegotiationStore = create(
  persist(
    (set, get) => ({
      negotiations: INITIAL_NEGOTIATIONS,

      submitOffer: ({ carId, carTitle, listingPrice, amount, message, buyerName, buyerId = 'usr-buyer-01', sellerId = 'sel-901', sellerName = 'Marcus Vance' }) => {
        const id = `neg-${Date.now()}`;
        const newOffer = {
          id,
          carId,
          buyerId,
          buyerName: buyerName || 'MANI CHANDAN',
          sellerId,
          sellerName,
          carTitle,
          listingPrice: Number(listingPrice),
          currentOffer: Number(amount),
          status: 'OFFER_SUBMITTED',
          lastUpdated: new Date().toISOString(),
          thread: [
            {
              id: `msg-${Date.now()}`,
              sender: 'BUYER',
              senderName: buyerName || 'MANI CHANDAN',
              amount: Number(amount),
              message: message || `I would like to offer $${Number(amount).toLocaleString()} for this vehicle.`,
              timestamp: new Date().toISOString(),
              action: 'OFFER_SUBMITTED'
            }
          ]
        };

        set({ negotiations: [newOffer, ...get().negotiations] });
        toast.success(`Offer of $${Number(amount).toLocaleString()} submitted to seller!`, {
          icon: '🤝',
          duration: 4000
        });
        return id;
      },

      counterOffer: (negotiationId, amount, message, senderRole = 'SELLER') => {
        const negotiations = get().negotiations.map(neg => {
          if (neg.id === negotiationId) {
            const isSeller = senderRole === 'SELLER';
            const nextStatus = isSeller ? 'COUNTERED_BY_SELLER' : 'COUNTERED_BY_BUYER';
            const senderName = isSeller ? neg.sellerName : neg.buyerName;
            
            const newMsg = {
              id: `msg-${Date.now()}`,
              sender: senderRole,
              senderName,
              amount: Number(amount),
              message: message || `Counter-offer proposed at $${Number(amount).toLocaleString()}.`,
              timestamp: new Date().toISOString(),
              action: 'COUNTER_OFFER'
            };

            return {
              ...neg,
              currentOffer: Number(amount),
              status: nextStatus,
              lastUpdated: new Date().toISOString(),
              thread: [...neg.thread, newMsg]
            };
          }
          return neg;
        });

        set({ negotiations });
        toast.success(`Counter offer of $${Number(amount).toLocaleString()} sent!`, { icon: '💬' });
      },

      acceptOffer: (negotiationId, senderRole = 'SELLER') => {
        const negotiations = get().negotiations.map(neg => {
          if (neg.id === negotiationId) {
            const senderName = senderRole === 'SELLER' ? neg.sellerName : neg.buyerName;
            const newMsg = {
              id: `msg-${Date.now()}`,
              sender: senderRole,
              senderName,
              amount: neg.currentOffer,
              message: `Offer of $${neg.currentOffer.toLocaleString()} officially ACCEPTED! Ready for hold deposit.`,
              timestamp: new Date().toISOString(),
              action: 'OFFER_ACCEPTED'
            };

            return {
              ...neg,
              status: 'ACCEPTED',
              lastUpdated: new Date().toISOString(),
              thread: [...neg.thread, newMsg]
            };
          }
          return neg;
        });

        set({ negotiations });
        toast.success('Offer Accepted! You can now proceed to hold token escrow.', { icon: '🎉', duration: 4000 });
      },

      rejectOffer: (negotiationId, senderRole = 'SELLER', reason = '') => {
        const negotiations = get().negotiations.map(neg => {
          if (neg.id === negotiationId) {
            const senderName = senderRole === 'SELLER' ? neg.sellerName : neg.buyerName;
            const newMsg = {
              id: `msg-${Date.now()}`,
              sender: senderRole,
              senderName,
              amount: neg.currentOffer,
              message: reason ? `Offer declined: ${reason}` : 'Offer declined.',
              timestamp: new Date().toISOString(),
              action: 'OFFER_REJECTED'
            };

            return {
              ...neg,
              status: 'REJECTED',
              lastUpdated: new Date().toISOString(),
              thread: [...neg.thread, newMsg]
            };
          }
          return neg;
        });

        set({ negotiations });
        toast.error('Offer declined.', { icon: '🚫' });
      }
    }),
    {
      name: 'revault-negotiation-storage'
    }
  )
);
