import HeroSection from "./components/HeroSection";
import ModulesSection from "./components/ModulesSection";
import WhyChooseSection from "./components/WhyChooseSection";
import FeaturesSection from "./components/FeaturesSection";
import StepsSection from "./components/StepsSection";
import IndustriesSection from "./components/IndustriesSection";
import AccessSection from "./components/AccessSection";
import CtaSection from "./components/CtaSection";
import StatsSection from "./components/StatsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection/>
      <ModulesSection /> {/* Products */}
      <WhyChooseSection />
      <FeaturesSection />
      <StepsSection />
      <IndustriesSection />
      <AccessSection />
      <CtaSection />
    </>
  );
}