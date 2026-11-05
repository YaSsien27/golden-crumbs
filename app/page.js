import HomeHero from "@/components/home/HomeHero";
import EarliestBakeDateBand from "@/components/home/EarliestBakeDateBand";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedSweets from "@/components/home/FeaturedSweets";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <EarliestBakeDateBand />
      <HowItWorks />
      <FeaturedSweets />
    </>
  );
}
