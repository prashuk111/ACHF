import { BrandStorySection } from '../components/home/BrandStorySection';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { FeaturedCollection } from '../components/home/FeaturedCollection';
import { HeroSection } from '../components/home/HeroSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { PromotionalBanner } from '../components/home/PromotionalBanner';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('Aadhinath Collection — Elegance Begins at Home');

  return (
    <>
      <HeroSection />
      <CategoryShowcase />
      <FeaturedCollection />
      <BrandStorySection />
      <PromotionalBanner />
      <WhyChooseUsSection />
      <NewsletterSection />
    </>
  );
}

