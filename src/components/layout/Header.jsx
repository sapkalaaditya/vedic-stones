import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import VedicLogo from '../common/VedicLogo';
import { headerNavLinks } from '../../data/navigationData';
import { productsData } from '../../data/productsData';
import { categoriesData } from '../../data/categoriesData';

export function Header({
  onOpenLogin,
  onOpenTrade,
  onOpenCart,
  onOpenWishlist,
  cartCount = 0,
  wishlistCount = 0,
  searchQuery = '',
  onSearchChange,
  onSelectCategory,
  onSelectProduct,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchBoxRef = useRef(null);
  const navRef = useRef(null);

  const closeMobile = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchFocused(false);
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchedProducts = trimmedQuery
    ? productsData.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery)
      )
    : [];
  const matchedCategories = trimmedQuery
    ? categoriesData.filter((c) => c.name.toLowerCase().includes(trimmedQuery))
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchFocused(false);
    closeMobile();
    onSelectCategory?.('All');
    navigate('/#products');
  };

  const handleProductPick = (product) => {
    setIsSearchFocused(false);
    closeMobile();
    onSelectProduct?.(product);
  };

  const handleCategoryPick = (categoryName) => {
    setIsSearchFocused(false);
    setOpenDropdown(null);
    closeMobile();
    onSelectCategory?.(categoryName);
    navigate('/#products');
  };

  return (
    <header className="w-full bg-white z-40 relative">
      {/* 1. Top Black Contact Bar */}
      <div className="bg-[#1f1f1f] text-white py-1.5 px-4 text-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-1 text-[11px] sm:text-xs text-slate-200">
          <a
            href="tel:+447869627344"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+44 7869 627344</span>
          </a>
          <a
            href="mailto:enquires@vedicstones.co.uk"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>enquires@vedicstones.co.uk</span>
          </a>
        </div>
      </div>

      {/* 2. Main Logo, Search & Action Icons Bar */}
      <div className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <VedicLogo />
          </div>

          {/* Central Search Bar */}
          <div ref={searchBoxRef} className="hidden md:flex flex-1 max-w-xl mx-6 relative">
            <form onSubmit={handleSearchSubmit} className="relative w-full" role="search">
              <input
                type="search"
                aria-label="Search gemstones and products"
                placeholder="Search"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange?.(e.target.value);
                  setIsSearchFocused(true);
                }}
                className="w-full text-xs sm:text-sm pl-4 pr-10 py-2 rounded-full border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-500"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {isSearchFocused && trimmedQuery && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-[4px] shadow-xl z-50 py-2 text-xs">
                {matchedProducts.length === 0 && matchedCategories.length === 0 ? (
                  <div className="px-4 py-2.5 text-slate-500">
                    No matching items for "{searchQuery}". Press Enter to browse products.
                  </div>
                ) : (
                  <>
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleProductPick(product)}
                        className="w-full px-4 py-2 flex items-center justify-between hover:bg-slate-50 text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-8 h-8 object-cover rounded-[2px] bg-slate-100"
                          />
                          <div>
                            <div className="font-semibold text-slate-900">{product.name}</div>
                            <div className="text-[11px] text-slate-500">{product.category}</div>
                          </div>
                        </div>
                        <span className="font-semibold text-black">
                          {product.currency} {product.price}
                        </span>
                      </button>
                    ))}
                    {matchedCategories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryPick(cat.name)}
                        className="w-full px-4 py-2 flex items-center justify-between hover:bg-slate-50 text-left text-slate-700 transition-colors"
                      >
                        <span>Category: {cat.name}</span>
                        <span className="text-[11px] text-slate-400">Filter</span>
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4 sm:gap-5 text-slate-700">
            <button
              type="button"
              onClick={onOpenLogin}
              aria-label="Account"
              className="hover:text-black transition-colors"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative hover:text-black transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative hover:text-black transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1 text-slate-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Sub-Navigation Row */}
      <div className="border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Navigation Links (Desktop) */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 py-3 text-xs sm:text-[13px] font-medium text-slate-700"
          >
            {headerNavLinks.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/' && !location.hash
                  : `/${location.hash}` === link.to;

              if (link.hasDropdown) {
                const isOpen = openDropdown === link.label;
                return (
                  <div key={link.label} className="relative">
                    <div className="flex items-center gap-1">
                      <Link
                        to={link.to}
                        onClick={() => {
                          setOpenDropdown(null);
                          if (link.label === 'Products') onSelectCategory?.('All');
                        }}
                        className={`hover:text-black transition-colors ${
                          isActive ? 'text-black font-semibold' : ''
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${link.label} menu`}
                        aria-expanded={isOpen}
                        onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                        className="text-slate-500 hover:text-black p-0.5"
                      >
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    {isOpen && link.label === 'Products' && (
                      <div className="absolute left-0 top-full mt-2 w-44 bg-white border border-slate-200 rounded-[4px] shadow-lg py-1.5 z-50 text-xs">
                        <button
                          type="button"
                          onClick={() => handleCategoryPick('All')}
                          className="w-full px-3.5 py-1.5 text-left font-medium text-slate-800 hover:bg-slate-50"
                        >
                          All Best Sellers
                        </button>
                        {categoriesData.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategoryPick(cat.name)}
                            className="w-full px-3.5 py-1.5 text-left text-slate-600 hover:bg-slate-50 hover:text-black"
                          >
                            {cat.name}
                          </button>
                        ))}
                      </div>
                    )}

                    {isOpen && link.label === 'Astrological Insights' && (
                      <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-[4px] shadow-lg py-1.5 z-50 text-xs">
                        <Link
                          to="/#insights"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-black"
                        >
                          Insights & Benefits
                        </Link>
                        <Link
                          to="/#astrology"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-black"
                        >
                          Astrology Woven in Stone
                        </Link>
                        <Link
                          to="/about"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-black"
                        >
                          About Vedic Stones
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`flex items-center gap-1 hover:text-black transition-colors ${
                    isActive ? 'text-black font-semibold' : ''
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Trade Enquiries Black Button */}
          <div className="hidden md:block py-2">
            <button
              type="button"
              onClick={onOpenTrade || onOpenLogin}
              className="px-4 py-2 bg-black hover:bg-slate-900 text-white text-xs font-medium rounded-none transition-colors"
            >
              Trade Enquiries
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-5 space-y-3 animate-fade-in shadow-lg">
          <form onSubmit={handleSearchSubmit} className="relative mb-3" role="search">
            <input
              type="search"
              aria-label="Search gemstones and products"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full text-xs pl-3.5 pr-9 py-2 rounded-full border border-slate-300 focus:outline-none focus:border-slate-500"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {headerNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={closeMobile}
                className="py-1.5 text-xs font-medium text-slate-800 hover:text-black flex items-center justify-between"
              >
                <span>{link.label}</span>
                {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
              </Link>
            ))}
            <Link
              to="/about"
              onClick={closeMobile}
              className="py-1.5 text-xs font-medium text-slate-800 hover:text-black"
            >
              About Vedic Stones
            </Link>
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                closeMobile();
                if (onOpenTrade) onOpenTrade();
                else onOpenLogin();
              }}
              className="w-full py-2.5 bg-black text-white text-xs font-medium"
            >
              Trade Enquiries
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
