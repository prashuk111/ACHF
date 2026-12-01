import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { catalogService } from '../../services/catalogService';
import { SectionHeading } from '../common/SectionHeading';
import { ProductGrid } from '../products/ProductGrid';

export function FeaturedCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 'product-stagger');
  const featuredProducts = catalogService.getFeaturedProducts();

  return (
    <section
      ref={sectionRef}
      className="ac-section bg-[#EFE9DF]/45 border-y border-[#292722]/10"
      aria-label="Featured Collection"
    >
      <div className="ac-container">
        <div className="section-header-group flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Featured Collection"
            title="Signature Pieces"
            description="Selected works across drapery, bedding, carpets, towels, blankets, and cushions. Illustrative demonstration items with indicative INR pricing."
            align="left"
          />
          <Link
            to="/shop"
            className="editorial-underline text-[0.74rem] font-medium tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60] self-start md:self-auto"
          >
            <span>Explore Full Catalogue</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        <div>
          <ProductGrid products={featuredProducts} />
        </div>
      </div>
    </section>
  );
}
