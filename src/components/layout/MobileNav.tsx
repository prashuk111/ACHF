import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronDown, Heart, Search, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_IDENTITY } from '../../data/brandContent';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '../../utils/motionConfig';
import { BrandLogo } from '../common/BrandLogo';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hasMountedRef = useRef(false);

  const { pathname } = useLocation();
  const { wishlistCount, bagCount, openSearch, openWishlist, openBag } = useStore();
  const categories = catalogService.getCategories();

  // Body scroll lock and Escape key handling while drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Smooth GSAP open and close transitions respecting prefers-reduced-motion
  useEffect(() => {
    const backdropEl = backdropRef.current;
    const panelEl = panelRef.current;
    if (!backdropEl || !panelEl) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!isOpen) {
        gsap.set(backdropEl, { autoAlpha: 0, pointerEvents: 'none' });
        gsap.set(panelEl, { xPercent: -100 });
        return;
      }
    }

    if (prefersReducedMotion()) {
      gsap.set(backdropEl, {
        autoAlpha: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
      });
      gsap.set(panelEl, { xPercent: isOpen ? 0 : -100 });
      return;
    }

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.fromTo(
          backdropEl,
          { autoAlpha: 0, pointerEvents: 'auto' },
          {
            autoAlpha: 1,
            duration: MOTION_DURATION.micro,
            ease: MOTION_EASE.smooth,
          }
        );
        gsap.fromTo(
          panelEl,
          { xPercent: -100 },
          {
            xPercent: 0,
            duration: MOTION_DURATION.overlay + 0.06,
            ease: MOTION_EASE.editorial,
          }
        );
        gsap.fromTo(
          '.mobile-nav-stagger',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.045,
            delay: 0.08,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform,opacity',
          }
        );
      } else {
        gsap.to(panelEl, {
          xPercent: -100,
          duration: 0.28,
          ease: 'power2.in',
        });
        gsap.to(backdropEl, {
          autoAlpha: 0,
          pointerEvents: 'none',
          duration: 0.24,
          delay: 0.06,
          ease: MOTION_EASE.smooth,
        });
      }
    }, backdropEl);

    return () => ctx.revert();
  }, [isOpen]);

  const primaryLinks = [
    { index: '01', label: 'Home', to: '/' },
    { index: '02', label: 'Shop All Furnishings', to: '/shop' },
    { index: '03', label: 'About Us', to: '/about' },
    { index: '04', label: 'Contact & Showroom', to: '/contact' },
  ];

  return (
    <div
      ref={backdropRef}
      style={{ visibility: 'hidden', opacity: 0 }}
      className="fixed inset-0 z-50 flex lg:hidden bg-[#292722]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Mobile Navigation"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#F8F6F1] border-r border-[#D8C8B5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Masthead inside Full-Height Drawer */}
        <div className="flex items-center justify-between border-b border-[#292722]/12 px-6 py-4">
          <Link to="/" onClick={onClose} aria-label="Aadhinath Collection Home">
            <BrandLogo variant="compact" tone="dark" />
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 -mr-2 items-center justify-center text-[#292722] hover:text-[#A58A60] cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Editorial Scrollable Navigation */}
        <nav
          className="flex-1 overflow-y-auto px-6 py-6"
          aria-label="Mobile main navigation"
        >
          <ul className="divide-y divide-[#292722]/10">
            {primaryLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to ||
                    (item.to === '/shop' && pathname.startsWith('/product/'));

              return (
                <li key={item.to} className="mobile-nav-stagger">
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={`flex min-h-[52px] items-center justify-between py-3 transition-colors ${
                      isActive
                        ? 'text-[#A58A60]'
                        : 'text-[#292722] hover:text-[#A58A60]'
                    }`}
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-sans text-[0.68rem] tracking-[0.14em] text-[#A99885]">
                        {item.index}
                      </span>
                      <span className="font-serif text-[1.55rem] font-normal leading-tight">
                        {item.label}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#A99885]" strokeWidth={1.4} />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Expandable Departments Accordion */}
          <div className="mobile-nav-stagger mt-6 pt-5 border-t border-[#292722]/12">
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              className="flex min-h-[44px] w-full items-center justify-between text-left cursor-pointer"
              aria-expanded={categoriesOpen}
            >
              <span className="text-[0.68rem] font-medium tracking-[0.22em] uppercase text-[#A99885]">
                Departments
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#A58A60] transition-transform duration-300 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.5}
              />
            </button>

            {categoriesOpen && (
              <div className="mt-2 space-y-1 pl-3 border-l border-[#D8C8B5]">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    onClick={onClose}
                    className="flex min-h-[44px] items-baseline justify-between py-2 text-[#292722] hover:text-[#A58A60] transition-colors"
                  >
                    <span className="font-serif text-[1.15rem] font-normal">
                      {cat.name}
                    </span>
                    <span className="text-[0.74rem] text-[#756F65]">
                      {cat.subtitle}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Editorial Showroom Note */}
          <div className="mobile-nav-stagger mt-8 rounded-[var(--radius-image-sm)] bg-[#EFE9DF]/65 p-4 border border-[#292722]/8">
            <p className="font-serif italic text-[1.02rem] text-[#292722]">
              {BRAND_IDENTITY.tagline}
            </p>
            <p className="mt-1 text-[0.76rem] leading-[1.5] text-[#524E46]">
              Indore Showroom &amp; Personal Textile Guidance
            </p>
          </div>
        </nav>

        {/* Bottom Utility Actions */}
        <div className="border-t border-[#292722]/12 bg-[#EFE9DF]/55 px-4 py-3 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              openSearch();
            }}
            className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[4px] text-[0.74rem] tracking-[0.04em] text-[#292722] hover:text-[#A58A60] cursor-pointer"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openWishlist();
            }}
            className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[4px] text-[0.74rem] tracking-[0.04em] text-[#292722] hover:text-[#A58A60] cursor-pointer"
          >
            <Heart className="h-4 w-4" strokeWidth={1.5} />
            <span>Wishlist ({wishlistCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openBag();
            }}
            className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[4px] text-[0.74rem] tracking-[0.04em] text-[#292722] hover:text-[#A58A60] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            <span>Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
