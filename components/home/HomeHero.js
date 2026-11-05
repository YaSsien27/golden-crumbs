import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/buttonClass";

// To show a photo: put it in the "public" folder (e.g. public/hero.jpg)
// and change this to "/hero.jpg". Leave it as null for a text-only hero.
const HERO_PHOTO = null;

export default function HomeHero() {
  return (
    <section>
      <Container
        className={`grid items-center gap-8 py-12 md:py-20 ${HERO_PHOTO ? "md:grid-cols-2" : "text-center"}`}
      >
        <div className={HERO_PHOTO ? "" : "mx-auto max-w-3xl"}>
          <h1 className="font-display text-4xl leading-[1.05] font-bold md:text-[56px]">
            Sri Lankan sweets, baked fresh for your order
          </h1>
          <p className={`mt-4 max-w-prose text-lg ${HERO_PHOTO ? "" : "mx-auto"}`}>
            Love cake, kokis, laddu and more. We bake every order fresh and send it to your door by
            post or courier.
          </p>
          <Link href="/menu" className={buttonClass({ className: "mt-8" })}>
            Browse sweets
          </Link>
        </div>

        {HERO_PHOTO && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Image
              src={HERO_PHOTO}
              alt="Freshly made Golden Crumbs sweets"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
