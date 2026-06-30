import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ApproachSection } from "@/components/ApproachSection";
import { TechStackSection } from "@/components/TechStackSection";
import { WorkSection } from "@/components/WorkSection";
import { StatementSection } from "@/components/StatementSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ApproachSection />
        <TechStackSection />
        <WorkSection />
        <StatementSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
