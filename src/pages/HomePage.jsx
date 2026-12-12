import React from 'react';
import { useOutletContext } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import ProductCategories from '../components/sections/ProductCategories';
import ServicesSection from '../components/sections/ServicesSection';
import BestSellerProducts from '../components/sections/BestSellerProducts';
import CustomerExperience from '../components/sections/CustomerExperience';
import AboutSection from '../components/sections/AboutSection';
import FAQSection from '../components/sections/FAQSection';
import WholesaleSection from '../components/sections/WholesaleSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('Wear the Power of Your Gemstones | Vedic Stones');
  const {
    onOpenLogin,
    onOpenConsultation,
    onViewProduct,
    wishlistIds,
    onToggleWishlist,
    searchQuery,
    onSearchChange,
    selectedCategory,
    onSelectCategory,
    selectedZodiac,
    onSelectZodiac,
  } = useOutletContext();

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Products Categories */}
      <ProductCategories onSelectCategory={onSelectCategory} />

      {/* 3. Services / 3-Card Showcase */}
      <ServicesSection />

      {/* 4. Best Seller Products */}
      <BestSellerProducts
        onViewProduct={onViewProduct}
        wishlistIds={wishlistIds}
        onToggleWishlist={onToggleWishlist}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* 5. Customer Experience */}
      <CustomerExperience />

      {/* 6. Astrology Woven in Stone & Bracelet Callouts */}
      <AboutSection
        selectedZodiac={selectedZodiac}
        onSelectZodiac={onSelectZodiac}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 7. FAQ's Section */}
      <FAQSection />

      {/* 8. Wholesale & Bulk Supply Banner */}
      <WholesaleSection onOpenLogin={onOpenLogin} />
    </div>
  );
}

export default HomePage;
