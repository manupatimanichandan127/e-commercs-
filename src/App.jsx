import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import RoleSwitcherBanner from './components/layout/RoleSwitcherBanner';
import Footer from './components/layout/Footer';
import CompareFloatingDrawer from './components/layout/CompareFloatingDrawer';
import { Toaster } from 'react-hot-toast';

// Pages
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import CarDetailPage from './pages/CarDetailPage';
import SellPage from './pages/SellPage';
import ComparePage from './pages/ComparePage';
import BuyerDashboardPage from './pages/BuyerDashboardPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white font-sans">
        
        {/* Interactive Multi-Persona Role Switcher Banner */}
        <RoleSwitcherBanner />

        {/* Global Navigation */}
        <Navbar />

        {/* Main Routed Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/car/:id" element={<CarDetailPage />} />
            <Route path="/sell" element={<SellPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/buyer-hub" element={<BuyerDashboardPage />} />
            <Route path="/seller-hub" element={<SellerDashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Global Floating Compare Drawer */}
        <CompareFloatingDrawer />

        {/* Footer */}
        <Footer />

        {/* Toast Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: 500,
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
            },
            success: {
              iconTheme: {
                primary: '#ef5a15',
                secondary: '#ffffff'
              }
            }
          }}
        />

      </div>
    </BrowserRouter>
  );
}
