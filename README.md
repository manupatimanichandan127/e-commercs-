# Revault Motors — Trust-First Automotive Marketplace

> A production-grade, portfolio-ready second-hand car marketplace web application built with **React 18**, **Tailwind CSS**, **Zustand**, **Framer Motion**, and **jsPDF**. Designed with original branding and deep automotive domain logic.

---

## 🏎️ Key Highlights & Architecture

- **Original Brand Identity**: "Revault Autos" — The verified automotive exchange featuring high-contrast obsidian carbon surfaces, warm amber-gold highlights, precision typography (Outfit & Plus Jakarta Sans), and glassmorphism.
- **Algorithmic Car Valuation Engine**: Mathematical depreciation model factoring base MSRP, non-linear age depreciation, mileage delta against 12k km/yr benchmark, ownership penalties, and structural/cosmetic damage deductions.
- **150-Point Robotic & OBD-II Diagnostic Report**: Interactive inspection breakdowns across 6 mechanical categories, millimeter tyre tread depth gauges, brake wear gauges, and instant **downloadable branded PDF inspection certificates** via `jsPDF`.
- **Sequential DMV / RTO Document Tracker**: 5-stage real-world paperwork flow (Token Escrow -> Identity KYC -> Form 29/30 Transfer Filing -> Insurance Endorsement -> Concierge Handover) with downloadable simulated draft legal documents.
- **Negotiation State Machine**: Multi-turn counter-offer engine supporting `OFFER_SUBMITTED` ➔ `COUNTERED_BY_SELLER` ➔ `COUNTERED_BY_BUYER` ➔ `ACCEPTED` / `REJECTED` states.
- **Interactive Multi-Persona Role Switcher**: Instant 1-click role banner allowing switching between **Buyer**, **Seller**, and **Inspector / Admin** personas to test all sides of the marketplace effortlessly.
- **Interactive Financial Tools**:
  - EMI & Loan Amortization Calculator with dynamic sliders and annual schedule breakdown.
  - Trade-In Valuation Calculator that values older cars and applies direct credits.
  - Transparent On-Road Price breakdown with zero hidden fees.
  - Doorstep flatbed delivery & showroom test drive scheduling.
  - Simulated VIN/Chassis telematics decoder and stolen registry lookup.

---

## 🧮 Mathematical Valuation Formula

The valuation engine in [`src/services/valuationEngine.js`](./src/services/valuationEngine.js) uses the following formula:

$$\text{Market Value} = \text{Base MSRP} \times (1 - \text{Depr}_{\text{age}}) \times \text{Factor}_{\text{km}} \times \text{Factor}_{\text{owner}} \times \text{Penalty}_{\text{accident}} \times \text{Multiplier}_{\text{condition}}$$

### Calculation Factors:
1. **Base MSRP**: Calibrated by vehicle segment, make, and trim level.
2. **Age Depreciation Curve**:
   - Year 1: -18% (Initial showroom exit depreciation)
   - Year 2: -10% (Cumulative -28%)
   - Year 3: -8% (Cumulative -36%)
   - Year 4+: -6.5% per subsequent year (Floor: 15% residual value)
3. **Mileage Factor**:
   - Expected Mileage: $\text{Age} \times 12,000\text{ km}$
   - Mileage Delta: $\text{Actual KM} - \text{Expected KM}$
   - Mileage Adjustment: $1 - \left(\frac{\Delta\text{KM}}{10,000} \times 0.025\right)$, clamped between 0.72 and 1.12.
4. **Ownership Factor**:
   - 1st Owner: $1.00$ (No deduction)
   - 2nd Owner: $0.92$ (-8%)
   - 3rd Owner: $0.83$ (-17%)
   - 4th+ Owner: $0.72$ (-28%)
5. **Accident History**:
   - Clean / 0 Accidents: $1.00$
   - Minor Cosmetic Blemishes: $0.96$ (-4%)
   - Repainted Body Panels: $0.88$ (-12%)
   - Structural / Airbag Repair: $0.65$ (-35%)
6. **Outputs**:
   - **Instant Revault Direct Buyout Offer** (Guaranteed 24-hour wire payout at ~91.5% of fair market value).
   - **Marketplace Listing Value Range** (Expected private buyer sale window).

---

## 🔄 Negotiation State Machine

```
[Buyer Submits Offer] 
        │
        ▼
   OFFER_SUBMITTED ──(Seller Counters)──► COUNTERED_BY_SELLER
        │                                       │
        │(Seller Accepts)                       │(Buyer Counters)
        ▼                                       ▼
    ACCEPTED ◄────────(Buyer Accepts)── COUNTERED_BY_BUYER
        │
        ▼
[Hold Token Escrow ($2,500)] ──► [Sequential Document Tracker]
```

---

## 🛠️ Tech Stack & Libraries

- **React 18 + Vite** (Fast modular ESM bundler)
- **Tailwind CSS v4** (Custom design system tokens, obsidian dark surfaces, amber accents)
- **Zustand** (Global state with `persist` middleware for cars, wishlist, compare tray, active negotiations, orders)
- **React Router Dom v6** (Multi-page client-side URL routing)
- **Framer Motion** (Smooth drawer transitions, modal backdrops, animated score rings)
- **jsPDF + jspdf-autotable** (Client-side vector PDF generator for 150-point inspection certificates and purchase tax invoices)
- **Lucide React** (Modern automotive & diagnostic icons)
- **React Hot Toast** (Real-time micro-interaction feedback)
- **Canvas Confetti** (Celebration animations upon holding vehicle / booking test drives)

---

## 🚀 Running the Server Locally

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Build production bundle
npm run build
```
