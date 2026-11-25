import Link from "next/link";
import Container from "@/components/layout/Container";
import HomePhoto from "@/components/home/HomePhoto";
import { buttonClass } from "@/components/ui/buttonClass";

// To show the photo: put it in the "public" folder as hero.jpg,
// then change this to "/hero.jpg".
const HERO_PHOTO = "/hero.jpg";

// Headline on the left, big brownie photo on the right (photo below the text on phones).
export default function HomeHero() {
  return (
    <section>
      <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight md:text-[64px]">
            Sweets, baked fresh for your order
          </h1>
          <p className="mt-6 max-w-prose text-lg text-husk">
            Brownies and Sri Lankan sweets, made after you order and posted to your door.
          </p>
          <Link href="/menu" className={buttonClass({ className: "mt-10" })}>
            Browse sweets
          </Link>
        </div>

        <HomePhoto
          src={HERO_PHOTO}
          alt="Freshly baked Golden Crumbs brownies"
          missingHint="Brownie photo goes here: add public/hero.jpg"
          className="aspect-[4/5] md:aspect-square"
          priority
        />
      </Container>
    </section>
  );
}
