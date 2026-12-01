import { useEffect, useRef } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONTACT } from '../../data/brandContent';
import { useDrawerSlide } from '../../hooks/useOverlayMotion';
import { useStore } from '../../hooks/useStore';
import { formatInr } from '../../utils/formatCurrency';
import { Button } from './Button';

export function BagDrawer() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const {
    isBagOpen,
    closeBag,
    bagItems,
    bagCount,
    bagSubtotalInr,
    updateBagQuantity,
    removeFromBag,
    clearBag,
  } = useStore();

  useDrawerSlide(isBagOpen, backdropRef, panelRef, 'right');

  useEffect(() => {
    if (!isBagOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBagOpen, closeBag]);

  if (!isBagOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex justify-end bg-[#282622]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={closeBag}
    >
      <aside
        ref={panelRef}
        className="flex h-full w-full max-w-md flex-col bg-[#F8F6F1] border-l border-[#D8C8B5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#282622]/12 px-6 py-5">
          <div>
            <p className="text-[0.66rem] tracking-[0.22em] uppercase text-[#AE9061]">
              Demonstration Bag
            </p>
            <h2 className="font-serif text-[1.6rem] text-[#282622]">
              Shopping Bag ({bagCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBag}
            className="p-2 text-[#57524A] hover:text-[#282622] cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {bagItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-8 w-8 text-[#AE9061]/70 mb-4" strokeWidth={1.4} />
              <p className="font-serif text-[1.4rem] text-[#282622]">Your bag is empty</p>
              <p className="mt-2 text-[0.88rem] text-[#57524A] max-w-xs">
                Use Quick View on any demonstration product to select a size and preview your bag.
              </p>
              <div className="mt-6" onClick={closeBag}>
                <Button to="/shop" variant="secondary" size="sm">
                  Browse Catalogue
                </Button>
              </div>
            </div>
          ) : (
            bagItems.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 border border-[#282622]/12 bg-[#FFFFFF] p-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.imageAlt}
                  className="h-24 w-20 shrink-0 rounded-[var(--radius-image-sm)] object-cover bg-[#EFE9DF]"
                />
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-[1.08rem] leading-snug text-[#282622] truncate">
                        {item.product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.productId, item.variantId)}
                        className="text-[#6F695F] hover:text-[#282622] cursor-pointer shrink-0"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[0.75rem] text-[#6F695F]">
                      {item.variant.label}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#282622]/20">
                      <button
                        type="button"
                        onClick={() =>
                          updateBagQuantity(item.productId, item.variantId, item.quantity - 1)
                        }
                        className="p-1.5 text-[#282622] hover:bg-[#E8DDCC]/50 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-[0.8rem] font-medium text-[#282622]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateBagQuantity(item.productId, item.variantId, item.quantity + 1)
                        }
                        className="p-1.5 text-[#282622] hover:bg-[#E8DDCC]/50 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="text-[0.88rem] font-medium text-[#282622]">
                      {formatInr(item.variant.priceInr * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#282622]/12 bg-[#FFFFFF] px-6 py-5 space-y-4">
          {bagItems.length > 0 && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[0.82rem] tracking-[0.14em] uppercase text-[#57524A]">
                  Indicative Subtotal
                </span>
                <span className="font-serif text-[1.45rem] font-medium text-[#282622]">
                  {formatInr(bagSubtotalInr)}
                </span>
              </div>

              <div className="border border-[#D8C8B5] bg-[#F8F6F1] p-3.5 text-[0.78rem] text-[#524E46]">
                <p>
                  Share your selected pieces directly with our Indore showroom on WhatsApp for pricing, stock, and custom sizing assistance.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Aadhinath Collection, I would like to inquire about:\n${bagItems
                      .map(
                        (item) =>
                          `- ${item.product.name} (${item.variant.label}) x ${item.quantity}`
                      )
                      .join('\n')}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#292722] text-[#F8F6F1] px-5 py-3 text-[0.72rem] font-medium tracking-[0.18em] uppercase hover:bg-[#3E3A33] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                  Inquire on WhatsApp
                </a>
                <Button variant="secondary" size="sm" onClick={clearBag} className="w-full">
                  Clear Preview Bag
                </Button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
