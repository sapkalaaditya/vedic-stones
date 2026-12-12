import React, { useEffect } from 'react';
import { X, Trash2, ShoppingBag, Heart } from 'lucide-react';

export function CartWishlistModal({
  mode, // 'cart' | 'wishlist' | null
  isOpen,
  onClose,
  items = [],
  onRemoveItem,
  onSelectProduct,
  onMoveToCart,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !mode) return null;

  const isCart = mode === 'cart';
  const total = isCart
    ? items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-modal-title"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-[4px] p-6 border border-slate-200 shadow-2xl animate-slide-up max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200">
          {isCart ? (
            <ShoppingBag className="w-4 h-4 text-slate-900" />
          ) : (
            <Heart className="w-4 h-4 text-slate-900" />
          )}
          <h3 id="drawer-modal-title" className="font-serif text-xl font-bold text-slate-900">
            {isCart ? 'Shopping Bag' : 'Saved Wishlist'}
          </h3>
        </div>

        {items.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <p className="text-xs text-slate-500">
              {isCart
                ? 'Your shopping bag is currently empty.'
                : 'No items saved to your wishlist yet.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-4 py-2 text-xs font-semibold text-black border border-black rounded-[2px] hover:bg-black hover:text-white transition-colors"
            >
              Browse Best Sellers
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 pr-1">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded-[2px] bg-slate-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct?.(item);
                      }}
                      className="text-xs font-semibold text-slate-900 hover:underline text-left truncate block w-full"
                    >
                      {item.name}
                    </button>
                    <p className="text-[11px] text-slate-500">
                      {item.currency} {item.price}
                      {isCart && item.quantity > 1 ? ` × ${item.quantity}` : ''}
                    </p>
                  </div>

                  {!isCart && onMoveToCart && (
                    <button
                      type="button"
                      onClick={() => onMoveToCart(item)}
                      className="px-2.5 py-1 bg-black text-white text-[11px] font-medium rounded-[2px] hover:bg-slate-800 transition-colors"
                    >
                      Add
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onRemoveItem?.(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {isCart && (
              <div className="pt-4 mt-3 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-sm font-bold text-slate-900">
                  <span>Estimated Total</span>
                  <span>£ {total}</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Frontend preview mode — use Trade Enquiries or Contact Support to place orders.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CartWishlistModal;
