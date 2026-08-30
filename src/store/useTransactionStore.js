import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_TEST_DRIVES, INITIAL_TRANSACTIONS } from '../data/mockData';
import toast from 'react-hot-toast';

export const useTransactionStore = create(
  persist(
    (set, get) => ({
      testDrives: INITIAL_TEST_DRIVES,
      transactions: INITIAL_TRANSACTIONS,
      tradeInQuotes: [],
      returnClaims: [],

      bookTestDrive: (data) => {
        const id = `td-${Date.now()}`;
        const newBooking = {
          id,
          ...data,
          status: 'CONFIRMED',
          bookedAt: new Date().toISOString(),
          inspectorName: 'Revault Specialist Concierge'
        };
        set({ testDrives: [newBooking, ...get().testDrives] });
        toast.success(`Doorstep Test Drive confirmed for ${data.date} (${data.timeSlot})!`, {
          icon: '🚙',
          duration: 5000
        });
        return id;
      },

      cancelTestDrive: (id) => {
        set({
          testDrives: get().testDrives.map(td => td.id === id ? { ...td, status: 'CANCELLED' } : td)
        });
        toast('Test drive appointment cancelled', { icon: '🗓️' });
      },

      holdCarWithToken: ({ car, agreedPrice, tokenAmount = 2500, buyerInfo, deliveryOption = 'DOORSTEP_CONCIERGE' }) => {
        const txId = `tx-${Date.now()}`;
        const price = agreedPrice || car.price;
        const rtoFee = 450;
        const insuranceFee = 320;
        const platformFee = 299;
        const total = price + rtoFee + insuranceFee + platformFee;

        const newTransaction = {
          id: txId,
          carId: car.id,
          carTitle: `${car.year} ${car.make} ${car.model}`,
          carImage: car.images?.hero || '',
          vin: car.trustData?.vin || 'VIN-VERIFIED',
          agreedPrice: price,
          tokenAmount,
          tokenPaidAt: new Date().toISOString(),
          buyer: buyerInfo || {
            name: 'MANI CHANDAN',
            email: 'manupatimanichandan062@gmail.com',
            phone: '+91 79951 79907',
            address: 'Hyderabad, India'
          },
          seller: {
            name: car.seller?.name || 'Verified Seller',
            payoutAccount: 'Revault Verified Escrow Account'
          },
          deliveryOption,
          invoiceNumber: `INV-RV-${Date.now().toString().slice(-6)}`,
          documentChecklist: [
            {
              step: 1,
              title: 'Token Deposit Escrow',
              description: `$${tokenAmount.toLocaleString()} holding deposit secured in Revault Trust Escrow.`,
              status: 'COMPLETED',
              completedAt: new Date().toISOString()
            },
            {
              step: 2,
              title: 'Identity & KYC Clearance',
              description: 'Driver license & address proof verified via biometric check.',
              status: 'IN_PROGRESS',
              completedAt: null
            },
            {
              step: 3,
              title: 'RTO Form 29 & 30 Title Transfer',
              description: 'Official State Transport ownership transfer filing.',
              status: 'PENDING',
              trackingNumber: `DMV-${car.location?.split(',')[1]?.trim() || 'US'}-${Date.now().toString().slice(-5)}`,
              completedAt: null
            },
            {
              step: 4,
              title: 'Insurance Policy Endorsement',
              description: 'Comprehensive policy ownership transfer and endorsement.',
              status: 'PENDING',
              completedAt: null
            },
            {
              step: 5,
              title: 'Final Handover & Flatbed Delivery',
              description: 'Delivery to your doorstep and 7-day money-back guarantee activation.',
              status: 'PENDING',
              scheduledFor: 'Within 4-5 business days'
            }
          ],
          breakdown: {
            vehiclePrice: price,
            rtoTransferFee: rtoFee,
            insuranceTransfer: insuranceFee,
            revaultInspectionFee: 0,
            platformFee,
            totalOnRoad: total,
            tokenPaid: tokenAmount,
            balanceDue: total - tokenAmount
          },
          sevenDayGuaranteeExpiry: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        };

        set({ transactions: [newTransaction, ...get().transactions] });
        toast.success(`Vehicle held successfully! $${tokenAmount.toLocaleString()} escrowed in Revault Trust.`, {
          icon: '🔒',
          duration: 5000
        });
        return newTransaction;
      },

      updateDocumentStep: (txId, stepNumber, newStatus) => {
        const transactions = get().transactions.map(tx => {
          if (tx.id === txId) {
            const updatedChecklist = tx.documentChecklist.map(item => {
              if (item.step === stepNumber) {
                return {
                  ...item,
                  status: newStatus,
                  completedAt: newStatus === 'COMPLETED' ? new Date().toISOString() : item.completedAt
                };
              }
              return item;
            });
            return { ...tx, documentChecklist: updatedChecklist };
          }
          return tx;
        });

        set({ transactions });
        toast.success(`Paperwork Step #${stepNumber} updated to ${newStatus}!`);
      },

      addTradeInQuote: (quoteData) => {
        const id = `ti-${Date.now()}`;
        const newQuote = { id, ...quoteData, createdAt: new Date().toISOString() };
        set({ tradeInQuotes: [newQuote, ...get().tradeInQuotes] });
        toast.success(`Trade-in estimated at $${quoteData.estimatedValue.toLocaleString()}! Credit ready to apply.`, { icon: '🔄' });
        return newQuote;
      },

      submitReturnClaim: (txId, reason, comments) => {
        const claim = {
          id: `ret-${Date.now()}`,
          txId,
          reason,
          comments,
          submittedAt: new Date().toISOString(),
          status: 'UNDER_REVIEW'
        };
        set({ returnClaims: [claim, ...get().returnClaims] });
        toast.success('7-Day Money Back Guarantee claim initiated. Our concierge will contact you within 2 hours.', { icon: '🛡️', duration: 5000 });
      }
    }),
    {
      name: 'revault-transactions-storage'
    }
  )
);
