import React, { useEffect } from 'react';
import { X, Star, Heart, ShoppingBag, Check } from 'lucide-react';

export function ProductDetailsModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-[4px] border border-slate-200 shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full bg-white/90 text-slate-500 hover:text-black transition-colors shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* Image */}
          <div className="sm:col-span-6 bg-slate-100 aspect-square sm:aspect-auto sm:min-h-[340px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Info */}
          <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-[2px]">
                {product.category}
              </span>

              <h3
                id="product-modal-title"
                className="font-serif text-2xl font-bold text-black leading-tight"
              >
                {product.name}
              </h3>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-400" aria-label={`${product.rating} out of 5 stars`}>
                  {[...Array(product.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-slate-500">{product.reviewsText}</span>
              </div>

              <div className="text-xl font-bold text-black">
                {product.currency} {product.price}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {product.highlights && (
                <ul className="space-y-1.5 pt-1">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-slate-900 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToCart?.(product);
                  onClose();
                }}
                className="flex-1 py-2.5 px-4 bg-black hover:bg-slate-900 text-white text-xs font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist?.(product)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
                className={`p-2.5 border rounded-[2px] transition-colors ${
                  isWishlisted
                    ? 'border-rose-500 text-rose-600 bg-rose-50'
                    : 'border-slate-300 text-slate-700 hover:border-black hover:text-black'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;
