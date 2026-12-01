import { Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../hooks/useStore';
import type { Product } from '../../types/catalog';
import { formatInr } from '../../utils/formatCurrency';
import { RevealImage } from '../common/RevealImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, openQuickView } = useStore();
  const wishlisted = isWishlisted(product.id);
  const secondaryImage =
    product.gallery && product.gallery.length > 1 ? product.gallery[1] : undefined;

  return (
    <article className="product-motion-item group flex flex-col">
      {/* Unboxed Image-Dominant Presentation with Secondary Hover Crossfade */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image-md)] bg-[#EFE9DF]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <RevealImage
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              loading="lazy"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Minimal Wishlist Action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 cursor-pointer active:scale-90 ${
            wishlisted
              ? 'bg-[#292722] text-[#F8F6F1] opacity-100 scale-100'
              : 'bg-[#F8F6F1]/90 text-[#292722] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#292722] hover:text-[#F8F6F1]'
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-300 ${wishlisted ? 'scale-105' : ''}`}
            fill={wishlisted ? 'currentColor' : 'none'}
            strokeWidth={1.5}
          />
        </button>

        {/* Discreet Quick View Trigger */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="hidden sm:inline-flex z-10 items-center gap-1.5 absolute bottom-3.5 left-3.5 rounded-[4px] bg-[#F8F6F1]/94 px-3.5 py-2 text-[0.68rem] tracking-[0.18em] uppercase text-[#292722] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#292722] hover:text-[#F8F6F1] cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
          Quick View
        </button>
      </div>

      {/* Clean, Understated Product Typography */}
      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-[1.28rem] leading-snug font-normal text-[#292722]">
            <Link to={`/product/${product.slug}`} className="hover:text-[#A58A60] transition-colors">
              {product.name}
            </Link>
          </h3>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="sm:hidden text-[0.68rem] tracking-[0.16em] uppercase text-[#756F65] hover:text-[#292722] shrink-0 cursor-pointer"
          >
            Quick View
          </button>
        </div>

        <p className="text-[0.82rem] text-[#756F65] line-clamp-1">{product.shortDescription}</p>

        <div className="mt-1 flex flex-wrap items-baseline gap-2.5 text-[0.9rem]">
          <span className="font-medium text-[#292722]">{formatInr(product.priceInr)}</span>
          {product.originalPriceInr && product.originalPriceInr > product.priceInr && (
            <span className="text-[0.82rem] text-[#A99885] line-through">
              {formatInr(product.originalPriceInr)}
            </span>
          )}
          {product.discountLabel && (
            <span className="text-[0.7rem] tracking-[0.12em] uppercase text-[#A58A60]">
              {product.discountLabel}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
