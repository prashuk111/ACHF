import { useEffect, useRef, useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useModalReveal } from '../../hooks/useOverlayMotion';
import { useStore } from '../../hooks/useStore';
import type { Product } from '../../types/catalog';
import { formatInr } from '../../utils/formatCurrency';
import { Button } from '../common/Button';
import { RevealImage } from '../common/RevealImage';

interface QuickViewContentProps {
  product: Product;
  onClose: () => void;
  wishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, variant: Product['variants'][number], quantity: number) => void;
}

function QuickViewContent({
  product,
  onClose,
  wishlisted,
  onToggleWishlist,
  onAddToBag,
}: QuickViewContentProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    () => product.variants[0]?.id ?? ''
  );
  const [activeImage, setActiveImage] = useState<string>(() => product.image);
  const [quantity, setQuantity] = useState(1);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalReveal(true, backdropRef, dialogRef);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const gallery =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const handleAdd = () => {
    if (!selectedVariant) return;
    onAddToBag(product, selectedVariant, quantity);
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#282622]/60 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl bg-[#F8F6F1] border border-[#D8C8B5] shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-[#F8F5EF]/90 border border-[#D2C0A8] text-[#282622] hover:bg-[#282622] hover:text-[#F8F5EF] cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="bg-[#EFE9DF]/50 flex flex-col p-4 sm:p-5">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image-md)] bg-[#EFE9DF]">
            <RevealImage
              src={activeImage || product.image}
              alt={product.imageAlt}
              priority
              className="h-full w-full"
            />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2.5 pt-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`h-14 w-12 overflow-hidden rounded-[var(--radius-image-sm)] border cursor-pointer ${
                    activeImage === imgUrl
                      ? 'border-[#AE9061]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#AE9061]">
                {product.categorySlug.replace('-', ' & ')}
              </span>
              <span className="text-[#D2C0A8]">•</span>
              <span className="text-[0.65rem] tracking-[0.16em] uppercase px-2 py-0.5 border border-[#D2C0A8] text-[#57524A]">
                Demonstration Item ({product.sku})
              </span>
            </div>

            <h2 className="mt-2 font-serif text-[1.85rem] leading-tight text-[#282622]">
              {product.name}
            </h2>

            {selectedVariant && (
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-[1.25rem] font-medium text-[#282622]">
                  {formatInr(selectedVariant.priceInr)}
                </span>
                {selectedVariant.originalPriceInr &&
                  selectedVariant.originalPriceInr > selectedVariant.priceInr && (
                    <span className="text-[0.95rem] text-[#6F695F] line-through">
                      {formatInr(selectedVariant.originalPriceInr)}
                    </span>
                  )}
                {product.discountLabel && (
                  <span className="text-[0.7rem] tracking-[0.14em] uppercase bg-[#E8DDCC] px-2 py-0.5 text-[#282622]">
                    {product.discountLabel}
                  </span>
                )}
              </div>
            )}

            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#57524A]">
              {product.editorialNotes}
            </p>

            {/* Variant Selection */}
            <div className="mt-6">
              <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#282622] mb-2.5">
                Select Size / Option
              </p>
              <div className="space-y-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#282622] bg-[#FFFFFF]'
                          : 'border-[#282622]/15 bg-transparent hover:border-[#AE9061]'
                      }`}
                    >
                      <div>
                        <p className="text-[0.84rem] font-medium text-[#282622]">{variant.label}</p>
                        {variant.dimensions && (
                          <p className="text-[0.74rem] text-[#6F695F]">{variant.dimensions}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.84rem] font-medium text-[#282622]">
                          {formatInr(variant.priceInr)}
                        </span>
                        {active && <Check className="h-4 w-4 text-[#AE9061]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material & Care */}
            <div className="mt-6 pt-4 border-t border-[#282622]/10 space-y-1.5 text-[0.8rem] text-[#57524A]">
              <p>
                <strong className="font-medium text-[#282622]">Material:</strong>{' '}
                {product.material}
              </p>
              <p>
                <strong className="font-medium text-[#282622]">Care:</strong>{' '}
                {product.careInstructions}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-5 border-t border-[#282622]/12 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#282622]/25 bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-[#282622] hover:bg-[#E8DDCC]/40 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-[0.85rem] font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 text-[#282622] hover:bg-[#E8DDCC]/40 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <Button variant="primary" size="md" onClick={handleAdd} className="flex-1">
                <ShoppingBag className="h-4 w-4" />
                Add to Preview Bag
              </Button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`p-3 border cursor-pointer transition-colors ${
                  wishlisted
                    ? 'bg-[#282622] border-[#282622] text-[#AE9061]'
                    : 'bg-[#FFFFFF] border-[#282622]/25 text-[#282622] hover:border-[#AE9061]'
                }`}
              >
                <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    isWishlisted,
    toggleWishlist,
    addToBag,
    openBag,
  } = useStore();

  if (!quickViewProduct) return null;

  return (
    <QuickViewContent
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={closeQuickView}
      wishlisted={isWishlisted(quickViewProduct.id)}
      onToggleWishlist={toggleWishlist}
      onAddToBag={(product, variant, qty) => {
        addToBag(product, variant, qty);
        closeQuickView();
        openBag();
      }}
    />
  );
}
