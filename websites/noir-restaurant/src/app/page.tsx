import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { SignatureDishesSection } from "@/components/home/SignatureDishesSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { ChefSection } from "@/components/home/ChefSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <SignatureDishesSection />
      <ExperienceSection />
      <ChefSection />
      <TestimonialSection />
      <ReservationCTA />
    </>
  );
}
