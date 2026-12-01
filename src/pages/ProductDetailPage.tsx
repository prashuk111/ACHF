import { useRef, useState } from 'react';
import { Check, ChevronRight, Heart, Info, Minus, Plus, ShoppingBag, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { RevealImage } from '../components/common/RevealImage';
import { ProductGrid } from '../components/products/ProductGrid';
import { STORE_CONTACT } from '../data/brandContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProductDetailEntrance } from '../hooks/useGsapAnimations';
import { useStore } from '../hooks/useStore';
import { catalogService } from '../services/catalogService';
import type { Product } from '../types/catalog';
import { formatInr } from '../utils/formatCurrency';

interface ProductDetailViewProps {
  product: Product;
}

function ProductDetailView({ product }: ProductDetailViewProps) {
  const { isWishlisted, toggleWishlist, addToBag, openBag } = useStore();
  const detailRef = useRef<HTMLDivElement>(null);
  useProductDetailEntrance(detailRef, product.id);

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    () => product.variants[0]?.id ?? ''
  );
  const [activeImage, setActiveImage] = useState<string>(() => product.image);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const category = catalogService.getCategoryBySlug(product.categorySlug);
  const relatedProducts = catalogService.getRelatedProducts(product, 3);
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const wishlisted = isWishlisted(product.id);
  const gallery =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  useDocumentTitle(`${product.name} — Aadhinath Collection`);

  const handleAddToBag = () => {
    if (!selectedVariant) return;
    addToBag(product, selectedVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
    openBag();
  };

  return (
    <div ref={detailRef} className="bg-[#F8F6F1] pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="ac-container pt-7 pb-5">
        <ol className="flex flex-wrap items-center gap-2 text-[0.74rem] tracking-[0.12em] uppercase text-[#756F65]">
          <li>
            <Link to="/" className="hover:text-[#292722]">
              Home
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" />
          <li>
            <Link to="/shop" className="hover:text-[#292722]">
              Shop
            </Link>
          </li>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <li>
                <Link to={`/shop?category=${category.slug}`} className="hover:text-[#292722]">
                  {category.name}
                </Link>
              </li>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <li className="text-[#292722] truncate max-w-[240px]" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main Product Layout */}
      <section className="ac-container pt-2">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Gallery Column */}
          <div className="pdp-gallery-col lg:col-span-7 space-y-4">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image-lg)] bg-[#EFE9DF]">
              <RevealImage
                src={activeImage}
                alt={product.imageAlt}
                priority
                className="h-full w-full"
              />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-[4/5] overflow-hidden rounded-[var(--radius-image-sm)] border transition-opacity cursor-pointer ${
                      activeImage === imgUrl
                        ? 'border-[#292722] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="pdp-details-col lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[0.68rem] tracking-[0.22em] uppercase text-[#A99885]">
                <span>{category?.name ?? product.categorySlug}</span>
                <span>•</span>
                <span>Demonstration Item ({product.sku})</span>
              </div>

              <h1 className="mt-2.5 font-serif text-[2.2rem] leading-[1.12] font-normal text-[#292722] sm:text-[2.65rem]">
                {product.name}
              </h1>

              {selectedVariant && (
                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-[1.3rem] font-medium text-[#292722]">
                    {formatInr(selectedVariant.priceInr)}
                  </span>
                  {selectedVariant.originalPriceInr &&
                    selectedVariant.originalPriceInr > selectedVariant.priceInr && (
                      <span className="text-[0.98rem] text-[#A99885] line-through">
                        {formatInr(selectedVariant.originalPriceInr)}
                      </span>
                    )}
                  {product.discountLabel && (
                    <span className="text-[0.72rem] tracking-[0.14em] uppercase text-[#A58A60]">
                      {product.discountLabel}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#524E46]">
                {product.shortDescription}
              </p>
            </div>

            {/* Colour Swatch Indicator */}
            {selectedVariant?.colorName && (
              <div className="pt-4 border-t border-[#292722]/10">
                <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65] mb-2.5">
                  Shade: <span className="text-[#292722]">{selectedVariant.colorName}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.variants.map((variant) => {
                    if (!variant.colorHex) return null;
                    const active = variant.id === selectedVariant.id;
                    return (
                      <button
                        key={`swatch-${variant.id}`}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        aria-label={`Select shade ${variant.colorName}`}
                        className={`h-7 w-7 rounded-full border p-0.5 cursor-pointer ${
                          active ? 'border-[#292722]' : 'border-[#D8C8B5]'
                        }`}
                      >
                        <span
                          className="block h-full w-full rounded-full"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size / Option Selector */}
            <div className="pt-2">
              <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65] mb-3">
                Select Size / Option
              </p>
              <div className="space-y-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#292722] bg-[#FFFFFF]'
                          : 'border-[#292722]/15 bg-transparent hover:border-[#A58A60]'
                      }`}
                    >
                      <div>
                        <p className="text-[0.88rem] font-medium text-[#292722]">{variant.label}</p>
                        {variant.dimensions && (
                          <p className="text-[0.76rem] text-[#756F65]">{variant.dimensions}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[0.88rem] font-medium text-[#292722]">
                          {formatInr(variant.priceInr)}
                        </span>
                        {active && <Check className="h-4 w-4 text-[#A58A60]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="pt-2 flex flex-wrap sm:flex-nowrap items-stretch gap-3">
              <div className="inline-flex items-center border border-[#292722]/25 bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3 text-[#292722] hover:bg-[#EFE9DF]/60 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-[0.88rem] font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-3 text-[#292722] hover:bg-[#EFE9DF]/60 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={handleAddToBag}
                className="flex-1 min-w-[180px]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={1.6} />
                    Added to Preview Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                    Add to Preview Bag
                  </>
                )}
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`px-4 border cursor-pointer transition-colors ${
                  wishlisted
                    ? 'bg-[#292722] border-[#292722] text-[#F8F6F1]'
                    : 'bg-[#FFFFFF] border-[#292722]/25 text-[#292722] hover:border-[#292722]'
                }`}
              >
                <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Editorial Description & Care */}
            <div className="pt-6 border-t border-[#292722]/12 space-y-5 text-[0.9rem] text-[#524E46]">
              <div>
                <h2 className="text-[0.72rem] tracking-[0.2em] uppercase text-[#292722] mb-2">
                  Design &amp; Feel
                </h2>
                <p className="leading-relaxed">{product.editorialNotes}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#292722]/10 text-[0.84rem]">
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] uppercase text-[#A99885] mb-1">
                    Composition
                  </p>
                  <p className="text-[#292722]">{product.material}</p>
                </div>
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] uppercase text-[#A99885] mb-1">
                    Care Notes
                  </p>
                  <p className="text-[#292722]">{product.careInstructions}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border border-[#D8C8B5] bg-[#EFE9DF]/45 p-4 text-[0.82rem]">
                <Truck className="h-4 w-4 text-[#A58A60] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="font-medium text-[#292722]">Showroom &amp; WhatsApp Assistance</p>
                  <p className="mt-0.5 text-[#524E46]">
                    Visit us at {STORE_CONTACT.address}, {STORE_CONTACT.cityRegion} ({STORE_CONTACT.hours}) or message us on{' '}
                    <a
                      href={STORE_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#292722]"
                    >
                      WhatsApp ({STORE_CONTACT.phoneDisplay})
                    </a>{' '}
                    for custom sizing and availability.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-[0.78rem] text-[#756F65]">
                <Info className="h-4 w-4 text-[#A99885] shrink-0 mt-0.5" />
                <p>
                  Illustrative demonstration product for Phase 1 frontend showcase. Pricing and specifications are samples.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pdp-related-section ac-container mt-24 pt-16 border-t border-[#292722]/12">
          <div className="flex items-baseline justify-between mb-10">
            <div>
              <p className="ac-eyebrow mb-2">Complementary Pieces</p>
              <h2 className="font-serif text-[2rem] font-normal text-[#292722]">
                Pair With Your Space
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-[0.74rem] tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60]"
            >
              View All
            </Link>
          </div>

          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? catalogService.getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="bg-[#F8F6F1] py-28">
        <div className="ac-container max-w-xl text-center space-y-5">
          <p className="ac-eyebrow">Catalogue</p>
          <h1 className="font-serif text-[2.4rem] text-[#292722]">Piece Not Found</h1>
          <p className="text-[0.95rem] text-[#524E46]">
            The requested demonstration item could not be located. Return to the collection to explore available categories.
          </p>
          <div className="pt-2">
            <Button to="/shop" variant="primary" size="md">
              Return to Shop
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <ProductDetailView key={product.id} product={product} />;
}

