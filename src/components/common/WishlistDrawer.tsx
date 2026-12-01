import { useEffect, useMemo, useRef } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDrawerSlide } from '../../hooks/useOverlayMotion';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import { formatInr } from '../../utils/formatCurrency';
import { Button } from './Button';

export function WishlistDrawer() {
  const navigate = useNavigate();
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const {
    isWishlistOpen,
    closeWishlist,
    wishlistIds,
    toggleWishlist,
    addToBag,
    openBag,
  } = useStore();

  useDrawerSlide(isWishlistOpen, backdropRef, panelRef, 'right');

  const savedProducts = useMemo(() => {
    return wishlistIds
      .map((id) => catalogService.getProductById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [wishlistIds]);

  useEffect(() => {
    if (!isWishlistOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWishlist();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex justify-end bg-[#282622]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
      onClick={closeWishlist}
    >
      <aside
        ref={panelRef}
        className="flex h-full w-full max-w-md flex-col bg-[#F8F6F1] border-l border-[#D8C8B5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#282622]/12 px-6 py-5">
          <div>
            <p className="text-[0.66rem] tracking-[0.22em] uppercase text-[#AE9061]">
              Curated Saves
            </p>
            <h2 className="font-serif text-[1.6rem] text-[#282622]">
              Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            className="p-2 text-[#57524A] hover:text-[#282622] cursor-pointer"
            aria-label="Close wishlist"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Heart className="h-8 w-8 text-[#AE9061]/70 mb-4" strokeWidth={1.4} />
              <p className="font-serif text-[1.4rem] text-[#282622]">Your wishlist is empty</p>
              <p className="mt-2 text-[0.88rem] text-[#57524A] max-w-xs">
                Save favourite demonstration furnishings while exploring the collection.
              </p>
              <div className="mt-6" onClick={closeWishlist}>
                <Button to="/shop" variant="secondary" size="sm">
                  Explore Collection
                </Button>
              </div>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 border border-[#282622]/12 bg-[#FFFFFF] p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    closeWishlist();
                    navigate(`/product/${product.slug}`);
                  }}
                  className="h-24 w-20 shrink-0 rounded-[var(--radius-image-sm)] bg-[#EFE9DF] overflow-hidden cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-[1.1rem] leading-snug text-[#282622] truncate">
                        {product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="text-[#6F695F] hover:text-[#282622] cursor-pointer shrink-0"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-[0.82rem] font-medium text-[#282622]">
                      {formatInr(product.priceInr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToBag(product, product.variants[0], 1);
                      closeWishlist();
                      openBag();
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] tracking-[0.16em] uppercase text-[#AE9061] hover:text-[#282622] cursor-pointer self-start"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Move to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#282622]/12 bg-[#E8DDCC]/40 px-6 py-4">
          <p className="text-[0.75rem] text-[#57524A]">
            Saved locally in your browser for this Phase 1 frontend preview.
          </p>
        </div>
      </aside>
    </div>
  );
}
