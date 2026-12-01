import { useRef, useState } from 'react';
import { ChevronDown, Heart, Search, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDrawerSlide } from '../../hooks/useOverlayMotion';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import { BrandLogo } from '../common/BrandLogo';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { wishlistCount, bagCount, openSearch, openWishlist, openBag } = useStore();
  const categories = catalogService.getCategories();

  useDrawerSlide(isOpen, backdropRef, panelRef, 'left');

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex lg:hidden bg-[#282622]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="flex h-full w-full max-w-sm flex-col bg-[#F8F6F1] border-r border-[#D8C8B5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#282622]/12 px-6 py-4">
          <Link to="/" onClick={onClose}>
            <BrandLogo variant="compact" tone="dark" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#282622] hover:text-[#AE9061] cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
          <Link
            to="/"
            onClick={onClose}
            className="block py-3 border-b border-[#282622]/10 text-[0.82rem] tracking-[0.18em] uppercase text-[#282622] hover:text-[#AE9061]"
          >
            Home
          </Link>
          <Link
            to="/shop"
            onClick={onClose}
            className="block py-3 border-b border-[#282622]/10 text-[0.82rem] tracking-[0.18em] uppercase text-[#282622] hover:text-[#AE9061]"
          >
            Shop
          </Link>

          <div className="border-b border-[#282622]/10 py-3">
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              className="flex w-full items-center justify-between text-[0.82rem] tracking-[0.18em] uppercase text-[#282622] cursor-pointer"
              aria-expanded={categoriesOpen}
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-4 w-4 text-[#AE9061] transition-transform duration-300 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {categoriesOpen && (
              <div className="mt-3 pl-3 space-y-2 border-l border-[#D2C0A8]">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    onClick={onClose}
                    className="block py-1 text-[0.88rem] text-[#57524A] hover:text-[#282622]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about"
            onClick={onClose}
            className="block py-3 border-b border-[#282622]/10 text-[0.82rem] tracking-[0.18em] uppercase text-[#282622] hover:text-[#AE9061]"
          >
            About Us
          </Link>
          <Link
            to="/contact"
            onClick={onClose}
            className="block py-3 border-b border-[#282622]/10 text-[0.82rem] tracking-[0.18em] uppercase text-[#282622] hover:text-[#AE9061]"
          >
            Contact
          </Link>
        </nav>

        <div className="border-t border-[#282622]/12 bg-[#E8DDCC]/40 px-6 py-4 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              openSearch();
            }}
            className="flex flex-col items-center gap-1 py-2 text-[0.7rem] tracking-[0.14em] uppercase text-[#282622] cursor-pointer"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              openWishlist();
            }}
            className="flex flex-col items-center gap-1 py-2 text-[0.7rem] tracking-[0.14em] uppercase text-[#282622] cursor-pointer"
          >
            <Heart className="h-4 w-4" />
            <span>Wishlist ({wishlistCount})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              openBag();
            }}
            className="flex flex-col items-center gap-1 py-2 text-[0.7rem] tracking-[0.14em] uppercase text-[#282622] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
