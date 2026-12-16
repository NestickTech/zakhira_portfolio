
import FeaturesSection from "./components/FeaturesSection";
import StepsSection from "./components/StepsSection";

import CtaSection from "./components/CtaSection";

import ModulesSection from "./components/ModulesSection";
import HeroSection from "./components/HeroSection";
import WhyChooseSection from "./components/WhyChooseSection";
import IndustriesSection from "./components/IndustriesSection";
import AccessSection from "./components/AccessSection";

export default function Home() {
  return (
    <>
   
<HeroSection />
<ModulesSection />   {/* Products */}
<WhyChooseSection/>
<FeaturesSection />
<StepsSection />
 <IndustriesSection/> 
 <AccessSection/>

<CtaSection />

    </>
  )
}