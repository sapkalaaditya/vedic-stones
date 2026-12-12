import React, { useState, useMemo } from 'react';
import { Star, Heart, X } from 'lucide-react';
import { productsData } from '../../data/productsData';

export function BestSellerProducts({
  onViewProduct,
  wishlistIds = [],
  onToggleWishlist,
  searchQuery = '',
  onSearchChange,
  selectedCategory = 'All',
  onSelectCategory,
}) {
  const [activeDot, setActiveDot] = useState(2); // Middle dot active by default matching preview

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const hasFilter = selectedCategory !== 'All' || Boolean(trimmedQuery);

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesQuery =
        !trimmedQuery ||
        product.name.toLowerCase().includes(trimmedQuery) ||
        product.category.toLowerCase().includes(trimmedQuery) ||
        product.description.toLowerCase().includes(trimmedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, trimmedQuery]);

  // Rotate displayed items smoothly when user navigates carousel dots (dot 2 = default order)
  const orderedProducts = useMemo(() => {
    if (filteredProducts.length <= 1 || hasFilter) return filteredProducts;
    const offset = (activeDot - 2 + filteredProducts.length) % filteredProducts.length;
    return [
      ...filteredProducts.slice(offset),
      ...filteredProducts.slice(0, offset),
    ];
  }, [filteredProducts, activeDot, hasFilter]);

  const handleResetFilters = () => {
    onSelectCategory?.('All');
    onSearchChange?.('');
    setActiveDot(2);
  };

  return (
    <section id="products" className="py-10 sm:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black">
              Best Seller Products
            </h2>

            {hasFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium bg-slate-100 text-slate-700 rounded-full hover:bg-slate-200 transition-colors"
              >
                <span>
                  {selectedCategory !== 'All' ? selectedCategory : `"${searchQuery}"`}
                </span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <a
            href="#categories"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-black bg-transparent border border-black rounded-[2px] hover:bg-black hover:text-white transition-colors"
          >
            View All Products
          </a>
        </div>

        {/* 4 Product Cards Grid or Empty Filter State */}
        {orderedProducts.length === 0 ? (
          <div className="py-12 px-4 text-center border border-slate-200 rounded-[4px] bg-[#fafafa] space-y-3">
            <p className="text-sm text-slate-600">
              No best seller products matched your current filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 bg-black text-white text-xs font-semibold rounded-[2px] hover:bg-slate-900 transition-colors"
            >
              Show All Best Sellers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {orderedProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const showHeartByDefault = product.id === 1 || isWishlisted;

              return (
                <div
                  key={product.id}
                  className="group bg-white border border-slate-200 rounded-[4px] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
                >
                  {/* Product Image Area */}
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Wishlist Heart Icon (visible by default on Card 1 & wishlisted items, hover-revealed on others) */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist?.(product)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className={`absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm transition-opacity ${
                        showHeartByDefault
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                      } ${isWishlisted ? 'text-rose-600' : 'text-slate-800 hover:text-black'}`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-xs sm:text-[13px] font-medium text-slate-800 mb-1">
                        {product.name}
                      </h3>

                      {/* Stars + Reviews */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="flex text-amber-400" aria-label="5 out of 5 stars">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {product.reviewsText}
                        </span>
                      </div>

                      {/* Price */}
                      <div className="text-sm font-bold text-black mb-3">
                        {product.currency} {product.price}
                      </div>
                    </div>

                    {/* Solid Black Full-Width Button */}
                    <button
                      type="button"
                      onClick={() => onViewProduct?.(product)}
                      className="w-full py-2 bg-black hover:bg-slate-900 text-white text-xs font-medium rounded-[2px] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8" role="group" aria-label="Product carousel pagination">
          {[0, 1, 2, 3, 4].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setActiveDot(dot)}
              aria-label={`View slide ${dot + 1}`}
              aria-current={activeDot === dot ? 'true' : undefined}
              className={`w-2 h-2 rounded-full transition-colors ${
                activeDot === dot ? 'bg-slate-700' : 'bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellerProducts;
