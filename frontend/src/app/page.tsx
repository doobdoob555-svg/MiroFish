import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { StylesSection } from '@/components/landing/StylesSection';
import { ExamplesGallery } from '@/components/landing/ExamplesGallery';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { ForWhom } from '@/components/landing/ForWhom';
import { PricingSection } from '@/components/landing/PricingSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <StylesSection />
      <ExamplesGallery />
      <FeaturesSection />
      <ForWhom />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
