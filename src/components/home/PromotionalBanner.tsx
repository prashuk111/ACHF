import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/brandContent';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { Button } from '../common/Button';
import { RevealImage } from '../common/RevealImage';

export function PromotionalBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 'campaign-parallax');

  return (
    <section
      ref={sectionRef}
      className="bg-[#EFE9DF]/60 border-y border-[#292722]/10"
      aria-label="Seasonal Edit Campaign"
    >
      <div className="ac-container py-12 lg:py-16">
        {/* Framed Campaign Photograph */}
        <div className="parallax-image-frame relative h-[380px] sm:h-[480px] lg:h-[580px] w-full overflow-hidden rounded-[var(--radius-image-lg)] bg-[#D8C8B5]">
          <RevealImage
            src="/images/promo-banner.jpg"
            alt="Sunlit living room styled with hand-knotted ivory rug, bouclé cushions, and sheer drapery"
            className="h-full w-full"
            imgClassName="parallax-image h-[110%] w-full object-cover object-center"
          />
        </div>

        {/* Crisp Architectural Ivory Editorial Card Inset */}
        <div className="campaign-inset-card relative z-10 -mt-14 sm:-mt-20 lg:-mt-28 sm:ml-8 lg:ml-12">
          <div className="max-w-xl rounded-[var(--radius-image-md)] bg-[#F8F6F1] border border-[#D8C8B5] p-8 sm:p-11">
            <p className="ac-eyebrow mb-3">{BRAND_IDENTITY.promoEyebrow}</p>
            <h2 className="font-serif text-[2.1rem] leading-[1.1] font-normal text-[#292722] sm:text-[2.75rem]">
              {BRAND_IDENTITY.promoTitle}
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#524E46]">
              {BRAND_IDENTITY.promoBody}
            </p>
            <div className="mt-7">
              <Button to="/shop?collection=quiet-linen" variant="primary" size="md">
                <span>View the Seasonal Edit</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
