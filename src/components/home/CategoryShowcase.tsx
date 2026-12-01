import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { catalogService } from '../../services/catalogService';
import '../../styles/home.css';
import type { Category } from '../../types/catalog';
import { RevealImage } from '../common/RevealImage';
import { SectionHeading } from '../common/SectionHeading';

interface CategoryFrameProps {
  category: Category;
  indexLabel: string;
  aspectClass: string;
  className?: string;
}

function CategoryFrame({ category, indexLabel, aspectClass, className = '' }: CategoryFrameProps) {
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className={`category-editorial-item group block ${className}`}
    >
      <div
        className={`editorial-mask-frame editorial-image-zoom relative w-full overflow-hidden rounded-[var(--radius-image-md)] bg-[#EFE9DF] ${aspectClass}`}
      >
        <RevealImage
          src={category.image}
          alt={category.imageAlt}
          className="h-full w-full"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#292722]/10 pb-3">
        <div className="flex items-baseline">
          <span className="text-[0.65rem] tracking-[0.22em] uppercase text-[#A99885] mr-3">
            {indexLabel}
          </span>
          <h3 className="inline font-serif text-[1.45rem] sm:text-[1.6rem] font-normal text-[#292722] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#A58A60]">
            {category.name}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[0.72rem] tracking-[0.14em] uppercase text-[#756F65] group-hover:text-[#292722] transition-colors">
          <span>{category.subtitle}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 opacity-65 lg:opacity-0 lg:-translate-x-1 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-300"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </Link>
  );
}

export function CategoryShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 'category-editorial');
  const categories = catalogService.getCategories();

  const bySlug = (slug: string) => categories.find((c) => c.slug === slug);
  const curtains = bySlug('curtains');
  const bedsheets = bySlug('bedsheets');
  const carpets = bySlug('carpets-rugs');
  const blankets = bySlug('blankets');
  const towels = bySlug('towels');
  const cushions = bySlug('cushion-covers');

  const knownSlugs = new Set([
    'curtains',
    'bedsheets',
    'carpets-rugs',
    'blankets',
    'towels',
    'cushion-covers',
  ]);
  const extraCategories = categories.filter((c) => !knownSlugs.has(c.slug));

  return (
    <section
      ref={sectionRef}
      className="ac-section bg-[#F8F6F1]"
      aria-labelledby="categories-heading"
    >
      <div className="ac-container">
        <div className="section-header-group flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
          <SectionHeading
            eyebrow="Departments"
            title="Curated for Every Room"
            description="Six foundational textile categories composed to bring softness, natural light, and tactile depth to the home."
            align="left"
          />
          <Link
            to="/shop"
            className="editorial-underline text-[0.74rem] font-medium tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60] self-start md:self-auto"
          >
            <span>All Furnishings</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        {/* Asymmetrical Editorial Layout */}
        <div className="space-y-12 lg:space-y-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            {curtains && (
              <CategoryFrame
                category={curtains}
                indexLabel="01"
                aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                className="lg:col-span-7"
              />
            )}
            {bedsheets && (
              <CategoryFrame
                category={bedsheets}
                indexLabel="02"
                aspectClass="aspect-[4/5]"
                className="lg:col-span-5"
              />
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:items-start lg:gap-10">
            {carpets && (
              <CategoryFrame
                category={carpets}
                indexLabel="03"
                aspectClass="aspect-[4/5]"
                className="lg:col-span-5"
              />
            )}
            {blankets && (
              <CategoryFrame
                category={blankets}
                indexLabel="04"
                aspectClass="aspect-square"
                className="lg:col-span-4 lg:mt-14"
              />
            )}
            {towels && (
              <CategoryFrame
                category={towels}
                indexLabel="05"
                aspectClass="aspect-[3/4]"
                className="lg:col-span-3"
              />
            )}
          </div>

          {cushions && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 pt-4">
              <div className="category-editorial-item lg:col-span-5 space-y-4">
                <p className="ac-eyebrow">Finishing Accents</p>
                <h3 className="font-serif text-[1.9rem] leading-tight text-[#292722] sm:text-[2.2rem]">
                  Layer Texture Without Visual Noise
                </h3>
                <p className="text-[0.94rem] leading-relaxed text-[#524E46]">
                  {cushions.description}
                </p>
              </div>
              <CategoryFrame
                category={cushions}
                indexLabel="06"
                aspectClass="aspect-[16/10]"
                className="lg:col-span-7"
              />
            </div>
          )}

          {extraCategories.length > 0 && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 pt-4">
              {extraCategories.map((cat, idx) => (
                <CategoryFrame
                  key={cat.id}
                  category={cat}
                  indexLabel={String(idx + 7).padStart(2, '0')}
                  aspectClass="aspect-[4/5]"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
