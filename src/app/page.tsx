import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import RealisationsSection from "@/components/home/RealisationsSection";
import TarifsSection from "@/components/home/TarifsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection id="services" />
      <HowItWorksSection id="comment-ca-marche" />
      <RealisationsSection id="realisations" />
      <TarifsSection id="tarifs" />
    </>
  );
}
