import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_IDENTITY } from '../../data/brandContent';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { RevealImage } from '../common/RevealImage';

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 'story-split');

  return (
    <section
      id="brand-story"
      ref={sectionRef}
      className="ac-section bg-[#F8F6F1]"
      aria-label="Aadhinath Collection Story"
    >
      <div className="ac-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Editorial Copy */}
          <div className="story-copy-col order-2 lg:order-1 lg:col-span-5 space-y-6">
            <p className="ac-eyebrow">{BRAND_IDENTITY.storyEyebrow}</p>
            <h2 className="font-serif text-[2.2rem] leading-[1.1] font-normal text-[#292722] sm:text-[2.85rem]">
              {BRAND_IDENTITY.storyTitle}
            </h2>

            <blockquote className="border-l border-[#A58A60] pl-5 py-1 font-serif italic text-[1.28rem] leading-snug text-[#292722]">
              &ldquo;{BRAND_IDENTITY.tagline}&rdquo;
            </blockquote>

            <div className="space-y-4 text-[0.96rem] leading-[1.75] text-[#524E46]">
              {BRAND_IDENTITY.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-3">
              <Link
                to="/about"
                className="editorial-underline text-[0.74rem] font-medium tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Large Interior Textile Photography */}
          <div className="story-media-col order-1 lg:order-2 lg:col-span-7">
            <div className="parallax-image-frame relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[6/7] w-full overflow-hidden rounded-[var(--radius-image-lg)] bg-[#EFE9DF]">
              <RevealImage
                src="/images/brand-story.jpg"
                alt="Folded natural ivory cotton sateen, champagne linen, and woven sand-beige textiles on travertine stone"
                className="h-full w-full"
                imgClassName="parallax-image h-[108%] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
