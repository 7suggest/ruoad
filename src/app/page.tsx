import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import MessageSection from "@/components/MessageSection";
import StrategicGoals from "@/components/StrategicGoals";
import LocationSection from "@/components/LocationSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <MessageSection />
      <StrategicGoals />
      <TrustBar />
      <LocationSection />
    </>
  );
}
