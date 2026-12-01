import { useRef } from 'react';
import { WHY_CHOOSE_US_PILLARS } from '../../data/brandContent';
import { useScrollReveal } from '../../hooks/useGsapAnimations';

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="ac-section bg-[#F8F6F1]"
      aria-label="Why Choose Aadhinath Collection"
    >
      <div className="ac-container">
        <div className="reveal-section grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Intro */}
          <div className="lg:col-span-4 space-y-4">
            <p className="ac-eyebrow">The Standard</p>
            <h2 className="font-serif text-[2.15rem] leading-[1.1] font-normal text-[#292722] sm:text-[2.65rem]">
              Considered Materials, Attentive Service
            </h2>
            <p className="text-[0.94rem] leading-relaxed text-[#524E46]">
              Designed around real living spaces — balancing tactile fabrics, measured guidance, and reliable care.
            </p>
          </div>

          {/* Typographic Hairline Grid (Zero repetitive icon cards) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            {WHY_CHOOSE_US_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="border-t border-[#292722]/15 pt-6 space-y-2.5"
              >
                <span className="block text-[0.68rem] tracking-[0.24em] uppercase text-[#A58A60]">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-[1.55rem] font-normal text-[#292722]">
                  {pillar.title}
                </h3>
                <p className="text-[0.9rem] leading-relaxed text-[#524E46]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
