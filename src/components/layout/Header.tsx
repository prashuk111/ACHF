import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND_IDENTITY } from '../../data/brandContent';
import { useHeaderEntrance } from '../../hooks/useGsapAnimations';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import '../../styles/header.css';
import { BrandLogo } from '../common/BrandLogo';
import { MegaMenu } from './MegaMenu';
import { MobileNav } from './MobileNav';

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const shopTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useHeaderEntrance(headerRef);

  const { pathname } = useLocation();
  const isShopRoute = pathname === '/shop' || pathname.startsWith('/product/');

  const { wishlistCount, bagCount, openSearch, openWishlist, openBag } = useStore();
  const categories = catalogService.getCategories();

  const clearHoverTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(() => {
    clearHoverTimer();
    setIsShopMenuOpen(true);
  }, [clearHoverTimer]);

  const scheduleCloseMegaMenu = useCallback(() => {
    clearHoverTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsShopMenuOpen(false);
    }, 140);
  }, [clearHoverTimer]);

  const closeAllMenus = useCallback(() => {
    clearHoverTimer();
    setIsShopMenuOpen(false);
    setIsMobileOpen(false);
  }, [clearHoverTimer]);

  useEffect(() => {
    return () => clearHoverTimer();
  }, [clearHoverTimer]);

  // Close open navigation overlays on browser history navigation (back/forward)
  useEffect(() => {
    window.addEventListener('popstate', closeAllMenus);
    return () => window.removeEventListener('popstate', closeAllMenus);
  }, [closeAllMenus]);

  // Smooth compact header transition with subtle scroll hysteresis to prevent jitter
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 24 : y > 48));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Outside click and Escape key handling for desktop MegaMenu
  useEffect(() => {
    if (!isShopMenuOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        clearHoverTimer();
        setIsShopMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearHoverTimer();
        setIsShopMenuOpen(false);
        shopTriggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isShopMenuOpen, clearHoverTimer]);

  const headerSurface = scrolled
    ? 'bg-[#F8F6F1]/96 backdrop-blur-md border-b border-[#292722]/12 shadow-[0_12px_32px_-16px_rgba(41,39,34,0.12)]'
    : 'bg-[#F8F6F1]/92 backdrop-blur-xs border-b border-[#292722]/10';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `ac-nav-link text-[0.84rem] tracking-[0.05em] font-normal ${
      isActive ? 'is-active' : ''
    }`;

  return (
    <>
      <header
        ref={headerRef}
        className={`ac-header-shell sticky top-0 z-40 w-full ${headerSurface}`}
        onMouseLeave={scheduleCloseMegaMenu}
      >
        {/* Dedicated Mobile Header Composition */}
        <div className="ac-container flex lg:hidden h-[68px] items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="inline-flex h-11 w-11 -ml-2.5 items-center justify-center text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <Link
              to="/"
              aria-label="Aadhinath Collection Home"
              className="inline-flex items-center py-1"
            >
              <BrandLogo variant="compact" tone="dark" />
            </Link>
          </div>

          <div className="flex items-center gap-1 -mr-2">
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-11 w-11 items-center justify-center text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label="Open product search"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={openBag}
              className="relative inline-flex h-11 w-11 items-center justify-center text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label={`Open shopping bag (${bagCount} items)`}
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="absolute top-2 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#292722] px-1 text-[0.58rem] font-medium text-[#F8F6F1]">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Two-Tier Asymmetric Editorial Masthead */}
        <div className="hidden lg:block">
          {/* Tier 1: Primary Brand Masthead & Utility Actions */}
          <div
            className={`ac-container ac-header-masthead flex items-center justify-between gap-8 ${
              scrolled ? 'py-2.5' : 'py-4'
            }`}
          >
            {/* Asymmetric Left: Monogram + Luxury Serif Wordmark + Editorial Descriptor */}
            <div className="flex items-center gap-6">
              <Link
                to="/"
                onClick={closeAllMenus}
                aria-label="Aadhinath Collection Home"
                className="shrink-0 focus-visible:outline-offset-4"
              >
                <BrandLogo variant="masthead" tone="dark" />
              </Link>

              <span
                className="hidden xl:block h-7 w-px bg-[#292722]/12"
                aria-hidden="true"
              />

              <div className="hidden xl:flex flex-col leading-snug">
                <span className="font-serif italic text-[0.95rem] tracking-[0.02em] text-[#524E46]">
                  Home Furnishings &amp; Textiles
                </span>
                <span className="font-sans text-[0.68rem] tracking-[0.06em] text-[#756F65]">
                  Indore · {BRAND_IDENTITY.tagline}
                </span>
              </div>
            </div>

            {/* Asymmetric Right: Spaced Editorial Utility Actions */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={openSearch}
                className="ac-utility-btn inline-flex items-center gap-2 py-1.5 text-[0.8rem] tracking-[0.04em] text-[#292722] cursor-pointer"
                aria-label="Open product search"
              >
                <Search className="h-[15px] w-[15px] text-[#524E46]" strokeWidth={1.5} />
                <span>Search</span>
              </button>

              <span className="h-3.5 w-px bg-[#292722]/14" aria-hidden="true" />

              <button
                type="button"
                onClick={openWishlist}
                className="ac-utility-btn inline-flex items-center gap-2 py-1.5 text-[0.8rem] tracking-[0.04em] text-[#292722] cursor-pointer"
                aria-label={`Open wishlist (${wishlistCount} items)`}
              >
                <Heart className="h-[15px] w-[15px] text-[#524E46]" strokeWidth={1.5} />
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-[2px] bg-[#A58A60]/18 px-1 text-[0.66rem] font-medium tabular-nums text-[#292722]">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <span className="h-3.5 w-px bg-[#292722]/14" aria-hidden="true" />

              <button
                type="button"
                onClick={openBag}
                className="ac-utility-btn inline-flex items-center gap-2 py-1.5 text-[0.8rem] tracking-[0.04em] text-[#292722] cursor-pointer"
                aria-label={`Open shopping bag (${bagCount} items)`}
              >
                <ShoppingBag className="h-[15px] w-[15px] text-[#524E46]" strokeWidth={1.5} />
                <span>Bag</span>
                <span
                  className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[2px] px-1 text-[0.66rem] font-medium tabular-nums transition-colors ${
                    bagCount > 0
                      ? 'bg-[#292722] text-[#F8F6F1]'
                      : 'bg-[#EFE9DF] text-[#524E46]'
                  }`}
                >
                  {bagCount}
                </span>
              </button>
            </div>
          </div>

          {/* Tier 2: Separate Refined Navigation Row */}
          <div className="border-t border-[#292722]/10">
            <div
              className={`ac-container ac-header-navrow flex items-center justify-between gap-8 ${
                scrolled ? 'py-2' : 'py-2.5'
              }`}
            >
              <nav
                className="flex items-center gap-9 xl:gap-11"
                aria-label="Main navigation"
              >
                <NavLink
                  to="/"
                  end
                  onClick={closeAllMenus}
                  className={navLinkClass}
                >
                  Home
                </NavLink>

                {/* Shop + Editorial MegaMenu Trigger */}
                <div
                  className="inline-flex items-center gap-1"
                  onMouseEnter={openMegaMenu}
                >
                  <NavLink
                    to="/shop"
                    onClick={closeAllMenus}
                    className={({ isActive }) =>
                      `ac-nav-link text-[0.84rem] tracking-[0.05em] font-normal ${
                        isActive || isShopRoute ? 'is-active' : ''
                      }`
                    }
                  >
                    Shop
                  </NavLink>

                  <button
                    ref={shopTriggerRef}
                    type="button"
                    onClick={() =>
                      isShopMenuOpen
                        ? setIsShopMenuOpen(false)
                        : openMegaMenu()
                    }
                    aria-expanded={isShopMenuOpen}
                    aria-controls="desktop-shop-megamenu"
                    aria-label="Toggle departments menu"
                    className="inline-flex items-center justify-center p-1 text-[#524E46] hover:text-[#A58A60] cursor-pointer"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isShopMenuOpen ? 'rotate-180 text-[#A58A60]' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>

                <NavLink
                  to="/about"
                  onClick={closeAllMenus}
                  className={navLinkClass}
                >
                  About Us
                </NavLink>

                <NavLink
                  to="/contact"
                  onClick={closeAllMenus}
                  className={navLinkClass}
                >
                  Contact
                </NavLink>
              </nav>

              {/* Subtle Asymmetric Right Editorial Anchor */}
              <Link
                to="/shop"
                onClick={closeAllMenus}
                className="group inline-flex items-center gap-2 text-[0.76rem] tracking-[0.04em] text-[#524E46] hover:text-[#A58A60] transition-colors"
              >
                <span className="font-serif italic text-[0.92rem] text-[#A58A60]">
                  Seasonal Edit
                </span>
                <span className="text-[#292722]/25" aria-hidden="true">
                  /
                </span>
                <span>Linen &amp; Cotton</span>
                <ArrowRight
                  className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Editorial Mega-Menu */}
        <MegaMenu
          isOpen={isShopMenuOpen}
          categories={categories}
          onClose={() => setIsShopMenuOpen(false)}
        />
      </header>

      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
