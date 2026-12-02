import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_IDENTITY } from '../../data/brandContent';
import type { Category } from '../../types/catalog';
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '../../utils/motionConfig';

interface MegaMenuProps {
  isOpen: boolean;
  categories: Category[];
  onClose: () => void;
}

export function MegaMenu({ isOpen, categories, onClose }: MegaMenuProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    // Keep hidden without animating on initial mount when closed
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!isOpen) {
        gsap.set(el, { autoAlpha: 0, y: -6, pointerEvents: 'none' });
        return;
      }
    }

    if (prefersReducedMotion()) {
      gsap.set(el, {
        autoAlpha: isOpen ? 1 : 0,
        y: 0,
        pointerEvents: isOpen ? 'auto' : 'none',
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: -8, pointerEvents: 'auto' },
          {
            autoAlpha: 1,
            y: 0,
            duration: MOTION_DURATION.overlay,
            ease: MOTION_EASE.editorial,
          }
        );
        gsap.fromTo(
          '.megamenu-stagger',
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.035,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform,opacity',
          }
        );
      } else {
        gsap.to(el, {
          autoAlpha: 0,
          y: -6,
          pointerEvents: 'none',
          duration: 0.2,
          ease: MOTION_EASE.smooth,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [isOpen]);

  const activeCategory = categories[activeIndex] ?? categories[0];

  return (
    <div
      ref={panelRef}
      id="desktop-shop-megamenu"
      role="region"
      aria-label="Shop Departments"
      aria-hidden={!isOpen}
      style={{ visibility: 'hidden', opacity: 0 }}
      className="hidden lg:block absolute left-0 right-0 top-full z-50 bg-[#F8F6F1] border-b border-[#292722]/14 shadow-[0_24px_48px_-18px_rgba(41,39,34,0.14)]"
    >
      <div className="ac-container py-9">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Column 1: Numbered Departments Index */}
          <div className="col-span-4 border-r border-[#292722]/10 pr-8">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292722]/10">
              <span className="text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#A99885]">
                Departments
              </span>
              <Link
                to="/shop"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-[0.76rem] font-normal tracking-[0.04em] text-[#292722] hover:text-[#A58A60] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
              </Link>
            </div>

            <ul className="space-y-0.5" role="menu">
              {categories.map((cat, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={cat.id} className="megamenu-stagger" role="none">
                    <Link
                      to={`/shop?category=${cat.slug}`}
                      role="menuitem"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={onClose}
                      className={`group flex items-baseline justify-between py-2.5 px-2.5 -mx-2.5 rounded-[4px] transition-colors ${
                        isSelected
                          ? 'bg-[#EFE9DF]/70 text-[#292722]'
                          : 'text-[#524E46] hover:bg-[#EFE9DF]/45 hover:text-[#292722]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-sans text-[0.65rem] tracking-[0.12em] text-[#A99885]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-[1.18rem] font-medium tracking-[0.01em]">
                          {cat.name}
                        </span>
                      </span>
                      <span className="text-[0.74rem] text-[#756F65] group-hover:text-[#A58A60] transition-colors">
                        {cat.subtitle}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Hover-Reactive Editorial Category Preview */}
          {activeCategory && (
            <div className="col-span-4 megamenu-stagger">
              <Link
                to={`/shop?category=${activeCategory.slug}`}
                onClick={onClose}
                className="ac-megamenu-preview group block"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image-md)] bg-[#EFE9DF]">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    className="ac-megamenu-preview-img h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif text-[1.22rem] font-medium text-[#292722] group-hover:text-[#A58A60] transition-colors">
                      {activeCategory.name}
                    </p>
                    <p className="mt-1 text-[0.8rem] leading-[1.5] text-[#524E46] line-clamp-2">
                      {activeCategory.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#A58A60] transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </div>
          )}

          {/* Column 3: Seasonal Edit Feature */}
          <div className="col-span-4 border-l border-[#292722]/10 pl-8 megamenu-stagger">
            <span className="block text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#A99885] mb-3">
              {BRAND_IDENTITY.promoEyebrow}
            </span>
            <Link
              to="/shop"
              onClick={onClose}
              className="ac-megamenu-preview group block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image-md)] bg-[#EFE9DF]">
                <img
                  src="/images/promo-banner.jpg"
                  alt="The Quiet Linen and Cotton Edit featuring sunlit drapery and woven textiles"
                  className="ac-megamenu-preview-img h-full w-full object-cover"
                />
              </div>
              <p className="mt-3.5 font-serif text-[1.22rem] font-medium text-[#292722] group-hover:text-[#A58A60] transition-colors">
                {BRAND_IDENTITY.promoTitle}
              </p>
              <p className="mt-1 text-[0.8rem] leading-[1.5] text-[#524E46]">
                {BRAND_IDENTITY.promoBody}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1.5 text-[0.76rem] font-medium tracking-[0.06em] text-[#292722] group-hover:text-[#A58A60] transition-colors">
                <span>Explore the Edit</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
