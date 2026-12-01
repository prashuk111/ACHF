import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_IDENTITY } from '../../data/brandContent';
import { useHeroEntrance } from '../../hooks/useGsapAnimations';
import '../../styles/home.css';
import { Button } from '../common/Button';
import { RevealImage } from '../common/RevealImage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroEntrance(heroRef);

  const headlineLines = ['Bring Home the', 'Feeling of Luxury.'];

  return (
    <section
      ref={heroRef}
      className="bg-[#F8F6F1] border-b border-[#292722]/10"
      aria-label="Aadhinath Collection Hero"
    >
      <div className="ac-container py-8 sm:py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[82vh] lg:items-center gap-8 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="order-2 lg:order-1 lg:col-span-5 lg:py-20">
            <p className="hero-eyebrow ac-eyebrow mb-4">{BRAND_IDENTITY.tagline}</p>

            <h1 className="font-serif text-[2.6rem] leading-[1.06] font-normal text-[#292722] sm:text-[3.4rem] xl:text-[4.1rem]">
              {headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span className="hero-line-inner block">{line}</span>
                </span>
              ))}
            </h1>

            <p className="hero-support mt-5 text-[0.98rem] leading-[1.7] text-[#524E46] max-w-md">
              {BRAND_IDENTITY.heroSubheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-7">
              <div className="hero-cta-item">
                <Button to="/shop" variant="primary" size="lg">
                  Explore Collection
                </Button>
              </div>
              <div className="hero-cta-item">
                <Link
                  to="/about"
                  className="editorial-underline text-[0.76rem] font-medium tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60]"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>

          {/* Unobstructed Lifestyle Photography Column */}
          <div className="order-1 lg:order-2 lg:col-span-7 lg:h-[82vh] lg:py-6">
            <div className="hero-image-frame relative h-full w-full overflow-hidden rounded-[var(--radius-image-lg)] bg-[#EFE9DF] aspect-[4/3] lg:aspect-auto">
              <RevealImage
                src="/images/hero-bedroom.jpg"
                alt="Sunlit bedroom styled with warm ivory sheer curtains, crisp cotton bedding, and woven rug"
                priority
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
