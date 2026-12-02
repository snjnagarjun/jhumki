import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { AppRoute, CartItem } from '../types/store';
import { FREE_DELIVERY_THRESHOLD_NPR } from '../data/catalog';
import { calculateCartTotals, formatNPR } from '../utils/storeLogic';
import { ResponsiveImage } from './ResponsiveImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items, 'kathmandu-valley');
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((totals.subtotalNpr / FREE_DELIVERY_THRESHOLD_NPR) * 100)
  );

  const handleCheckout = () => {
    onClose();
    onNavigate({ page: 'checkout' });
  };

  const handleBrowseShop = () => {
    onClose();
    onNavigate({ page: 'shop', initialCategory: 'all' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#261F1E]/45 backdrop-blur-[1px] transition-opacity"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6DDD0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#9E4455]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              Your Bag
            </h2>
            <span className="text-sm text-[#645855] tabular-nums">
              ({totals.itemCount})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free delivery notice */}
        {items.length > 0 && (
          <div className="border-b border-[#E6DDD0] bg-[#F6E5E7]/65 px-6 py-3">
            <p className="text-xs text-[#261F1E]">
              {totals.qualifiesForFreeDelivery ? (
                <span>
                  Complimentary Kathmandu Valley delivery unlocked on your order.
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="font-semibold tabular-nums text-[#9E4455]">
                    {formatNPR(totals.amountToFreeDeliveryNpr)}
                  </strong>{' '}
                  more for free Kathmandu Valley delivery.
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DDD0]">
              <div
                className="h-full rounded-full bg-[#9E4455] transition-all duration-300"
                style={{ width: `${freeDeliveryProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#D99BA5]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-medium text-[#261F1E]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#645855]">
                Explore our handcrafted Nepali kurtas, antique gold jhumkas,
                embroidered potlis, and suede juttis.
              </p>
              <button
                type="button"
                onClick={handleBrowseShop}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6DDD0]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate({ page: 'product', slug: item.slug });
                    }}
                    aria-label={`View ${item.name}`}
                    className="w-20 shrink-0 overflow-hidden rounded-lg border border-[#E6DDD0]"
                  >
                    <ResponsiveImage
                      src={item.image}
                      alt={item.imageAlt}
                      aspectClass="aspect-[3/4]"
                      fallbackLabel={item.name}
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-medium leading-snug text-[#261F1E]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name} (${item.size}, ${item.color})`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#645855] transition-colors hover:bg-[#F2EBE0] hover:text-[#9E4455]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#645855]">
                        {item.color} · {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-[#E6DDD0] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          aria-label={`Quantity ${item.quantity}`}
                          className="min-w-[2rem] text-center text-xs font-semibold tabular-nums text-[#261F1E]"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity for ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold tabular-nums text-[#261F1E]">
                        {formatNPR(item.priceNpr * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && (
          <div className="border-t border-[#E6DDD0] bg-[#F2EBE0]/60 px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#645855]">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums text-[#261F1E]">
                  {formatNPR(totals.subtotalNpr)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#645855]">
                <span>Estimated delivery (Kathmandu Valley)</span>
                <span className="tabular-nums">
                  {totals.deliveryFeeNpr === 0
                    ? 'Free'
                    : formatNPR(totals.deliveryFeeNpr)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
