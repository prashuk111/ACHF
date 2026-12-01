import { useRef } from 'react';
import { Info } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollReveal } from '../hooks/useGsapAnimations';

const POLICY_SECTIONS = [
  {
    id: 'shipping',
    title: 'Shipping & Delivery Policy (Template Placeholder)',
    body: 'Delivery timelines, dispatch regions across India, and complimentary shipping thresholds will be finalised prior to Phase 2 production launch.',
  },
  {
    id: 'returns',
    title: 'Returns & Exchanges (Template Placeholder)',
    body: 'Unused, unwashed home textiles in original packaging eligibility windows and physical store exchange procedures will be published here upon storefront activation.',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy (Template Placeholder)',
    body: 'In this Phase 1 frontend showcase, no personal data is transmitted to external servers. Wishlist and preview bag items remain strictly in your local browser storage.',
  },
  {
    id: 'terms',
    title: 'Terms of Use (Template Placeholder)',
    body: 'All product titles, INR pricing, and specifications currently displayed in this preview are demonstration data intended for design and architecture evaluation.',
  },
];

export function PoliciesPage() {
  useDocumentTitle('Storefront Policies — Aadhinath Collection');
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef, 'quiet-fade');

  return (
    <div ref={pageRef} className="bg-[#F8F6F1] pb-20">
      <section className="border-b border-[#292722]/10 bg-[#EFE9DF]/45 py-16">
        <div className="ac-container max-w-4xl">
          <p className="ac-eyebrow mb-3">Storefront Governance</p>
          <h1 className="font-serif text-[2.4rem] leading-tight font-normal text-[#292722] sm:text-[3.1rem]">
            Policies &amp; Storefront Guidelines
          </h1>
          <div className="mt-5 inline-flex items-start sm:items-center gap-2.5 border border-[#D8C8B5] bg-[#FFFFFF]/80 px-4 py-2.5 text-[0.8rem] text-[#524E46]">
            <Info className="h-4 w-4 text-[#A58A60] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Draft policy templates for Phase 1 frontend structure. Final legal terms will be added before launch.
            </span>
          </div>
        </div>
      </section>

      <section className="reveal-section ac-container max-w-4xl pt-12 space-y-6">
        {POLICY_SECTIONS.map((policy) => (
          <article
            key={policy.id}
            id={policy.id}
            className="border border-[#282622]/12 bg-[#FFFFFF] p-7 sm:p-8 scroll-mt-28"
          >
            <h2 className="font-serif text-[1.65rem] text-[#282622]">{policy.title}</h2>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-[#57524A]">{policy.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

