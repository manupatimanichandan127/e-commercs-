import { getModelImages } from './carImageCache.js';

export const INITIAL_NEGOTIATIONS = [
  {
    id: 'neg-501',
    carId: 'rv-car-101',
    buyerId: 'usr-buyer-01',
    buyerName: 'MANI CHANDAN',
    sellerId: 'sel-901',
    sellerName: 'Marcus Vance',
    carTitle: '2022 Porsche 911 Carrera S',
    listingPrice: 118500,
    currentOffer: 114000,
    status: 'COUNTERED_BY_SELLER', // 'OFFER_SUBMITTED' | 'COUNTERED_BY_SELLER' | 'COUNTERED_BY_BUYER' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED'
    lastUpdated: '2025-02-28T14:30:00Z',
    thread: [
      {
        id: 'msg-1',
        sender: 'BUYER',
        senderName: 'MANI CHANDAN',
        amount: 112000,
        message: 'Hi Marcus, beautiful 992. I can pay all-cash immediately if we can do $112,000.',
        timestamp: '2025-02-27T10:15:00Z',
        action: 'OFFER_SUBMITTED'
      },
      {
        id: 'msg-2',
        sender: 'SELLER',
        senderName: 'Marcus Vance',
        amount: 115500,
        message: 'Thanks MANI. $112k is a bit low considering the Revault 98-pt score and fresh Michelin PS4S rear tires. I can meet you at $115,500.',
        timestamp: '2025-02-27T16:45:00Z',
        action: 'COUNTER_OFFER'
      },
      {
        id: 'msg-3',
        sender: 'BUYER',
        senderName: 'MANI CHANDAN',
        amount: 114000,
        message: 'Understood. How about we split the difference at $114,000 flat and I will place the hold deposit today?',
        timestamp: '2025-02-28T09:20:00Z',
        action: 'COUNTER_OFFER'
      },
      {
        id: 'msg-4',
        sender: 'SELLER',
        senderName: 'Marcus Vance',
        amount: 114000,
        message: 'Deal! I accept $114,000. Please proceed with the token deposit through the Revault secure escrow to hold the car.',
        timestamp: '2025-02-28T14:30:00Z',
        action: 'OFFER_ACCEPTED'
      }
    ]
  },
  {
    id: 'neg-502',
    carId: 'rv-car-103',
    buyerId: 'usr-buyer-01',
    buyerName: 'MANI CHANDAN',
    sellerId: 'sel-903',
    sellerName: 'Elena Rostova',
    carTitle: '2023 Tesla Model 3 Performance',
    listingPrice: 41200,
    currentOffer: 39500,
    status: 'OFFER_SUBMITTED',
    lastUpdated: '2025-02-28T18:00:00Z',
    thread: [
      {
        id: 'msg-201',
        sender: 'BUYER',
        senderName: 'MANI CHANDAN',
        amount: 39500,
        message: 'Hello Elena, would you consider $39,500 with delivery to Seattle downtown?',
        timestamp: '2025-02-28T18:00:00Z',
        action: 'OFFER_SUBMITTED'
      }
    ]
  }
];

export const INITIAL_TEST_DRIVES = [
  {
    id: 'td-301',
    carId: 'rv-car-102',
    carTitle: '2023 BMW M3 Competition',
    carImage: getModelImages('BMW', 'M3 Competition').hero,
    date: '2025-03-02',
    timeSlot: '02:00 PM - 03:00 PM',
    type: 'DOORSTEP_FLATBED', // 'DOORSTEP_FLATBED' | 'HUB_SHOWROOM'
    location: 'Jubilee Hills, Hyderabad, India',
    status: 'CONFIRMED', // 'CONFIRMED' | 'COMPLETED' | 'CANCELLED'
    inspectorName: 'Specialist MANI CHANDAN',
    buyerName: 'MANI CHANDAN',
    buyerPhone: '+91 79951 79907'
  }
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-8801',
    carId: 'rv-car-101',
    carTitle: '2022 Porsche 911 Carrera S',
    vin: 'WP0AB2A97NS249811',
    agreedPrice: 114000,
    tokenAmount: 2500,
    tokenPaidAt: '2025-02-28T15:00:00Z',
    buyer: {
      name: 'MANI CHANDAN',
      email: 'manupatimanichandan062@gmail.com',
      phone: '+91 79951 79907',
      address: 'Hyderabad, India'
    },
    seller: {
      name: 'Marcus Vance',
      payoutAccount: 'Chase Bank (Checking •••• 8821)'
    },
    deliveryOption: 'DOORSTEP_CONCIERGE',
    documentChecklist: [
      {
        step: 1,
        title: 'Token Deposit Escrow',
        description: '$2,500 holding deposit secured in Revault Trust Escrow.',
        status: 'COMPLETED',
        completedAt: '2025-02-28T15:00:00Z'
      },
      {
        step: 2,
        title: 'Identity & KYC Clearance',
        description: 'Driver license & address proof verified via biometric check.',
        status: 'COMPLETED',
        completedAt: '2025-02-28T15:30:00Z'
      },
      {
        step: 3,
        title: 'RTO Form 29 & 30 Transfer',
        description: 'Ownership transfer documentation submitted to California DMV.',
        status: 'IN_PROGRESS',
        trackingNumber: 'DMV-CA-2025-99210',
        completedAt: null
      },
      {
        step: 4,
        title: 'Comprehensive Insurance Endorsement',
        description: 'Policy name transfer & Zero-Dep validity endorsement.',
        status: 'PENDING',
        completedAt: null
      },
      {
        step: 5,
        title: 'Final Handover & Flatbed Delivery',
        description: 'Concierge flatbed delivery, key handover, and 7-day guarantee activation.',
        status: 'PENDING',
        scheduledFor: '2025-03-05'
      }
    ],
    invoiceNumber: 'INV-RV-2025-00912',
    breakdown: {
      vehiclePrice: 114000,
      rtoTransferFee: 450,
      insuranceTransfer: 320,
      revaultInspectionFee: 0, // Waived promo
      platformFee: 299,
      totalOnRoad: 115069,
      tokenPaid: 2500,
      balanceDue: 112569
    },
    sevenDayGuaranteeExpiry: '2025-03-12'
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Siddharth Rao',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The 150-point inspection report was surprisingly accurate. I cross-checked the paint thickness gauge and OBD logs with my own mechanic — 100% matched. Revault is the future of buying used cars.',
    carPurchased: '2022 BMW M340i xDrive',
    badge: 'Verified Buyer'
  },
  {
    id: 'rev-2',
    author: 'Chloe Dupont',
    rating: 5,
    date: '1 month ago',
    comment: 'The doorstep test drive concierge was incredible. They brought the Tesla right to my office in downtown Seattle. Paperwork transfer took only 4 days!',
    carPurchased: '2023 Tesla Model Y Long Range',
    badge: 'Verified Buyer'
  },
  {
    id: 'rev-3',
    author: 'Vikram Sethi',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Sold my Thar in 48 hours using their Instant Valuation tool. No endless calls from lowballers. Direct bank payout was credited the moment the inspection cleared.',
    carPurchased: 'Sold Mahindra Thar 4x4',
    badge: 'Verified Seller'
  }
];
