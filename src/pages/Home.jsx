import Hero from "../components/sections/Hero.jsx";
import WhoWeAre from "../components/sections/WhoWeAre.jsx";
import FeaturedProperties from "../components/sections/FeaturedProperties.jsx";
import ServicesSection from "../components/sections/ServicesSection.jsx";
import WhyChoose from "../components/sections/WhyChoose.jsx";
import TeamSection from "../components/sections/TeamSection.jsx";
import CTASection from "../components/sections/CTASection.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FeaturedProperties />
      <ServicesSection />
      <WhyChoose />
      <TeamSection />
      <CTASection />
    </>
  );
}
