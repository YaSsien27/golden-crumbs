import HomeHero from "@/components/home/HomeHero";
import HowItWorks from "@/components/home/HowItWorks";

// Home page: hero, then the three "How it works" rows.
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HowItWorks />
    </>
  );
}
