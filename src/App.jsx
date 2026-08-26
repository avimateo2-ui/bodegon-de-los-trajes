import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { InventoryProvider } from './context/InventoryContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import SeasonalHero from './components/SeasonalHero';
import Catalog from './components/Catalog';
import OutfitBuilder from './components/OutfitBuilder';
import AdminPanel from './components/AdminPanel';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

function MainApp() {
  // Persist active navigation tab across reloads (F5)
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('bodegon_active_tab');
    return saved || 'catalog';
  });

  const [modalCostume, setModalCostume] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('bodegon_active_tab', activeTab);
  }, [activeTab]);

  const handleOpenProductModal = (costume) => {
    setModalCostume(costume);
  };

  const handleCloseProductModal = () => {
    setModalCostume(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-rose-500 selection:text-white flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenProductModal={handleOpenProductModal}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {activeTab === 'catalog' && (
          <>
            <SeasonalHero />
            <Catalog 
              onOpenProductModal={handleOpenProductModal} 
              searchQuery={searchQuery}
            />
          </>
        )}

        {activeTab === 'outfit-builder' && (
          <OutfitBuilder />
        )}

        {activeTab === 'admin' && (
          <AdminPanel />
        )}
      </main>

      {/* Product Detail Modal */}
      {modalCostume && (
        <ProductModal 
          costume={modalCostume} 
          onClose={handleCloseProductModal} 
        />
      )}

      {/* Cart Slide-over Drawer */}
      <CartDrawer />

      {/* Checkout & Contract Confirmation Modal */}
      <CheckoutModal />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <InventoryProvider>
          <CartProvider>
            <MainApp />
          </CartProvider>
        </InventoryProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
