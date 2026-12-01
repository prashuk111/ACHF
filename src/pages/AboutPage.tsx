import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RevealImage } from '../components/common/RevealImage';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { BRAND_IDENTITY } from '../data/brandContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollReveal } from '../hooks/useGsapAnimations';

export function AboutPage() {
  useDocumentTitle('Our Story — Aadhinath Collection');
  const storyRef = useRef<HTMLElement>(null);
  useScrollReveal(storyRef, 'story-split');

  return (
    <div className="bg-[#F8F6F1]">
      {/* Header Band */}
      <section className="border-b border-[#292722]/10 bg-[#EFE9DF]/45 py-16 sm:py-22">
        <div className="ac-container max-w-4xl">
          <p className="ac-eyebrow mb-3">Aadhinath Collection</p>
          <h1 className="font-serif text-[2.5rem] leading-[1.08] font-normal text-[#292722] sm:text-[3.5rem]">
            &ldquo;{BRAND_IDENTITY.tagline}&rdquo;
          </h1>
          <p className="mt-5 text-[1rem] leading-relaxed text-[#524E46] max-w-2xl">
            {BRAND_IDENTITY.heroSubheadline}
          </p>
        </div>
      </section>

      {/* Editorial Story Grid */}
      <section ref={storyRef} className="ac-section border-b border-[#292722]/10">
        <div className="ac-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="story-media-col lg:col-span-6">
            <div className="parallax-image-frame aspect-[4/5] overflow-hidden rounded-[var(--radius-image-lg)] bg-[#EFE9DF]">
              <RevealImage
                src="/images/brand-story.jpg"
                alt="Layered ivory cotton sateen and textured natural weaves"
                className="h-full w-full"
                imgClassName="parallax-image h-[108%] w-full object-cover"
              />
            </div>
          </div>

          <div className="story-copy-col lg:col-span-6 space-y-6">
            <p className="ac-eyebrow">Design &amp; Tactility</p>
            <h2 className="font-serif text-[2.2rem] font-normal text-[#292722] sm:text-[2.7rem]">
              Thoughtful Furnishings for Everyday Living
            </h2>
            {BRAND_IDENTITY.storyParagraphs.map((para, idx) => (
              <p key={idx} className="text-[0.98rem] leading-[1.75] text-[#524E46]">
                {para}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap items-center gap-8">
              <Link
                to="/shop"
                className="editorial-underline text-[0.74rem] font-medium tracking-[0.18em] uppercase text-[#292722] hover:text-[#A58A60]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link
                to="/contact"
                className="editorial-underline text-[0.74rem] font-medium tracking-[0.18em] uppercase text-[#524E46] hover:text-[#292722]"
              >
                <span>Showroom &amp; Contact</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
    </div>
  );
}
