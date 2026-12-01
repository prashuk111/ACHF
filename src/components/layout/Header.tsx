import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useHeaderEntrance } from '../../hooks/useGsapAnimations';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import { BrandLogo } from '../common/BrandLogo';
import { MobileNav } from './MobileNav';

export function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useHeaderEntrance(headerRef);

  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const { wishlistCount, bagCount, openSearch, openWishlist, openBag } = useStore();
  const categories = catalogService.getCategories();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsShopMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[0.74rem] tracking-[0.19em] uppercase font-normal transition-colors ${
      isActive ? 'text-[#A58A60]' : 'text-[#292722] hover:text-[#A58A60]'
    }`;

  const headerSurface =
    isHome && !scrolled
      ? 'bg-[#F8F6F1]/82 backdrop-blur-xs border-b border-transparent'
      : 'bg-[#F8F6F1]/96 backdrop-blur-md border-b border-[#292722]/10';

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full transition-all duration-400 ${headerSurface}`}
      >
        <div className="ac-container flex h-20 items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#292722] hover:text-[#A58A60] cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Brand Logo */}
          <Link to="/" aria-label="Aadhinath Collection Home" className="shrink-0">
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="horizontal" tone="dark" />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo variant="compact" tone="dark" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Shop Dropdown with Categories */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsShopMenuOpen(true)}
              onMouseLeave={() => setIsShopMenuOpen(false)}
            >
              <div className="inline-flex items-center gap-1.5 py-2">
                <NavLink to="/shop" className={navLinkClass}>
                  Shop
                </NavLink>
                <button
                  type="button"
                  onClick={() => setIsShopMenuOpen((prev) => !prev)}
                  aria-expanded={isShopMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Toggle shop categories menu"
                  className="text-[#292722] hover:text-[#A58A60] cursor-pointer p-0.5"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      isShopMenuOpen ? 'rotate-180 text-[#A58A60]' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <div
                role="menu"
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 z-50 transition-all duration-250 ${
                  isShopMenuOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="bg-[#FFFFFF] border border-[#D8C8B5] py-3">
                  <div className="px-5 pb-2.5 mb-1.5 border-b border-[#292722]/8 flex items-center justify-between">
                    <span className="text-[0.65rem] tracking-[0.22em] uppercase text-[#A99885]">
                      Departments
                    </span>
                    <Link
                      to="/shop"
                      onClick={() => setIsShopMenuOpen(false)}
                      className="text-[0.68rem] tracking-[0.14em] uppercase text-[#292722] hover:text-[#A58A60]"
                    >
                      View All
                    </Link>
                  </div>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.slug}`}
                      role="menuitem"
                      onClick={() => setIsShopMenuOpen(false)}
                      className="flex items-center justify-between px-5 py-2.5 text-[0.86rem] text-[#292722] hover:bg-[#F8F6F1] hover:text-[#A58A60] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[0.72rem] text-[#756F65]">{cat.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={openSearch}
              className="p-2 text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label="Open product search"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              className="relative p-2 text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label={`Open wishlist (${wishlistCount} items)`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A58A60] px-1 text-[0.58rem] font-medium text-[#FFFFFF]">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openBag}
              className="relative p-2 text-[#292722] hover:text-[#A58A60] cursor-pointer"
              aria-label={`Open shopping bag (${bagCount} items)`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#292722] px-1 text-[0.58rem] font-medium text-[#F8F6F1]">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
