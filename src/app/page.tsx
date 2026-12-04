import { Footer } from "@/components/shared/footer";
import HeroSection from "@/components/home/HeroSection";
import SecuritySection from "@/components/home/SecuritySection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return <div className="payzen-site"><HeroSection /><main><SecuritySection /><FeaturesSection /><HowItWorksSection /><CTASection /></main><Footer /></div>;
}
