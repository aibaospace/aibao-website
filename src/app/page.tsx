import { HeroSection } from "@/components/HeroSection";
import { ModelShowcase } from "@/components/ModelShowcase";
import { ResearchSection } from "@/components/ResearchSection";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <ModelShowcase />
      <ResearchSection />
      <CTASection />
    </main>
  );
}
