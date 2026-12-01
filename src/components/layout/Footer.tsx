import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_IDENTITY, STORE_CONTACT } from '../../data/brandContent';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { catalogService } from '../../services/catalogService';
import { BrandLogo } from '../common/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  useScrollReveal(footerRef, 'quiet-fade');
  const categories = catalogService.getCategories();

  return (
    <footer ref={footerRef} className="bg-[#292722] text-[#EFE9DF]">
      <div className="reveal-section ac-container py-16 lg:py-22">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Aadhinath Collection Home" className="inline-block">
              <BrandLogo variant="horizontal" tone="light" />
            </Link>
            <p className="font-serif italic text-[1.15rem] text-[#D8C8B5]">
              &ldquo;{BRAND_IDENTITY.tagline}&rdquo;
            </p>
            <p className="text-[0.88rem] leading-relaxed text-[#A99885] max-w-sm">
              A home furnishing and textile house dedicated to calm proportions, tactile fabrics, and enduring residential comfort across online and physical retail.
            </p>
          </div>

          {/* Shopping Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-medium tracking-[0.24em] uppercase text-[#A58A60] mb-5">
              Shopping Categories
            </h3>
            <ul className="space-y-2.5 text-[0.88rem]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-medium tracking-[0.24em] uppercase text-[#A58A60] mb-5">
              Company
            </h3>
            <ul className="space-y-2.5 text-[0.88rem]">
              <li>
                <Link to="/" className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]">
                  Showroom &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Store Placeholders */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-[0.68rem] font-medium tracking-[0.24em] uppercase text-[#A58A60] mb-5">
                Customer Support
              </h3>
              <ul className="space-y-2 text-[0.86rem] text-[#EFE9DF]/85">
                <li>
                  <Link to="/policies#shipping" className="hover:text-[#FFFFFF]">
                    Shipping &amp; Delivery
                  </Link>
                </li>
                <li>
                  <Link to="/policies#returns" className="hover:text-[#FFFFFF]">
                    Returns &amp; Exchanges
                  </Link>
                </li>
                <li>
                  <Link to="/policies#privacy" className="hover:text-[#FFFFFF]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/policies#terms" className="hover:text-[#FFFFFF]">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#EFE9DF]/12 space-y-1.5 text-[0.82rem] text-[#A99885]">
              <p>{STORE_CONTACT.address}</p>
              <p>{STORE_CONTACT.cityRegion}</p>
              <p>{STORE_CONTACT.hours}</p>
              <p>
                <a href={`mailto:${STORE_CONTACT.email}`} className="hover:text-[#FFFFFF]">
                  {STORE_CONTACT.email}
                </a>
              </p>
              <p>
                <a href={STORE_CONTACT.phoneHref} className="hover:text-[#FFFFFF]">
                  {STORE_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="mt-16 pt-8 border-t border-[#EFE9DF]/12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[0.76rem] text-[#A99885]">
          <p>
            &copy; {CURRENT_YEAR} Aadhinath Collection. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {STORE_CONTACT.socialHandles.map((social) =>
              social.href ? (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EFE9DF]/85 hover:text-[#FFFFFF]"
                >
                  {social.platform} ({social.status})
                </a>
              ) : (
                <span key={social.platform} title={social.status}>
                  {social.platform} — {social.status}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
