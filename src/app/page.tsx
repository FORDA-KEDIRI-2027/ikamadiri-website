import { AboutSection } from "@/components/sections/AboutSection";
import { CampusInfoSection } from "@/components/sections/CampusInfoSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <CampusInfoSection />
      <ContactSection />
    </>
  );
}
