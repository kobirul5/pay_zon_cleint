import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import HeroSection from "@/components/home/HeroSection";
import SecuritySection from "@/components/home/SecuritySection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import UseCasesSection from "@/components/home/UseCasesSection";
import PricingSection from "@/components/home/PricingSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden text-[#111c2d]">
      <Navbar />
      <main>
        <HeroSection />
        <SecuritySection />
        <FeaturesSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
