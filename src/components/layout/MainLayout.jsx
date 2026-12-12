import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import LoginCard from '../sections/LoginCard';
import ConsultationModal from '../common/ConsultationModal';
import ProductDetailsModal from '../common/ProductDetailsModal';
import CartWishlistModal from '../common/CartWishlistModal';
import { productsData } from '../../data/productsData';

export function MainLayout() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState(
    'Zodiac & Birth Chart Recommendation'
  );
  const [drawerMode, setDrawerMode] = useState(null); // 'cart' | 'wishlist' | null
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedZodiac, setSelectedZodiac] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleAddToCart = useCallback(
    (product) => {
      if (!product) return;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
      showToast(`${product.name} added to your bag`);
    },
    [showToast]
  );

  const handleRemoveFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const handleToggleWishlist = useCallback(
    (product) => {
      if (!product) return;
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`${product.name} removed from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`${product.name} saved to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const handleRemoveFromWishlist = useCallback((productId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const handleSelectZodiac = useCallback(
    (zodiac) => {
      setSelectedZodiac(zodiac);
      showToast(`Zodiac selected: ${zodiac}`);
    },
    [showToast]
  );

  const handleOpenConsultation = useCallback(
    (topic = 'Zodiac & Birth Chart Recommendation') => {
      setConsultationTopic(topic);
      setIsConsultationOpen(true);
    },
    []
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = productsData.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased font-sans">
      <Header
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenTrade={() => handleOpenConsultation('Trade & Wholesale Bulk Orders')}
        onOpenCart={() => setDrawerMode('cart')}
        onOpenWishlist={() => setDrawerMode('wishlist')}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onSelectProduct={setSelectedProduct}
      />

      <main className="flex-1">
        <Outlet
          context={{
            onOpenLogin: () => setIsLoginModalOpen(true),
            onOpenConsultation: handleOpenConsultation,
            onAddToCart: handleAddToCart,
            onViewProduct: setSelectedProduct,
            wishlistIds,
            onToggleWishlist: handleToggleWishlist,
            searchQuery,
            onSearchChange: setSearchQuery,
            selectedCategory,
            onSelectCategory: setSelectedCategory,
            selectedZodiac,
            onSelectZodiac: handleSelectZodiac,
          }}
        />
      </main>

      <Footer onSelectCategory={setSelectedCategory} />

      {/* Customer Login / Sign Up Modal */}
      {isLoginModalOpen && (
        <LoginCard
          isModal={true}
          onClose={() => setIsLoginModalOpen(false)}
          onNotify={showToast}
        />
      )}

      {/* Trade Enquiries / Consultation Modal */}
      <ConsultationModal
        key={consultationTopic}
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialTopic={consultationTopic}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Shopping Bag / Wishlist Drawer Modal */}
      <CartWishlistModal
        mode={drawerMode}
        isOpen={Boolean(drawerMode)}
        onClose={() => setDrawerMode(null)}
        items={drawerMode === 'cart' ? cartItems : wishlistProducts}
        onRemoveItem={drawerMode === 'cart' ? handleRemoveFromCart : handleRemoveFromWishlist}
        onSelectProduct={setSelectedProduct}
        onMoveToCart={handleAddToCart}
      />

      {/* Visual Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1f1f1f] text-white text-xs font-medium px-4 py-2.5 rounded-[4px] shadow-xl flex items-center gap-2 animate-slide-up"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
