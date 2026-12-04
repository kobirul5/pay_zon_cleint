import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import HeroSection from "@/components/home/HeroSection";
import SecuritySection from "@/components/home/SecuritySection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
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
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
