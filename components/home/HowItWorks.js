import Container from "@/components/layout/Container";
import HomePhoto from "@/components/home/HomePhoto";
import { SectionTitle } from "@/components/ui/Headings";

// To show a photo: put it in "public/steps/" and set `photo`, e.g. "/steps/order.jpg".
const STEPS = [
  {
    title: "Place your order",
    text: "Pick your sweets and the date you need them. We message you the postage and the total to pay by bank transfer.",
    photo: "/steps/order.jpg",
    photoAlt: "Choosing sweets for an order",
    missingHint: "Photo of sweets being chosen: add public/steps/order.jpg",
  },
  {
    title: "Baked fresh for your date",
    text: "Once your payment is in, we bake your order fresh. Nothing comes from old stock.",
    photo: "/steps/baking.jpg",
    photoAlt: "Sweets baking in the oven",
    missingHint: "Photo of baking in the oven: add public/steps/baking.jpg",
  },
  {
    title: "Packed and posted",
    text: "We pack your sweets carefully and post them to your door with a tracking number.",
    photo: "/steps/parcel.jpg",
    photoAlt: "A Golden Crumbs parcel being wrapped",
    missingHint: "Photo of a parcel being wrapped: add public/steps/parcel.jpg",
  },
];

// On desktop the photo switches sides on every row; on phones the photo sits above the text.
const PHOTO_SIDE = ["md:order-last", "md:order-first"];

export default function HowItWorks() {
  return (
    <section className="bg-jaggery text-cream">
      <Container className="py-20 md:py-28">
        <SectionTitle>How it works</SectionTitle>

        <ol className="mt-12 flex flex-col gap-16 md:gap-24">
          {STEPS.map((step, index) => (
            <li key={step.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div>
                <span aria-hidden="true" className="font-display text-5xl font-bold text-gold">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-prose text-lg text-cream/80">{step.text}</p>
              </div>

              <HomePhoto
                src={step.photo}
                alt={step.photoAlt}
                missingHint={step.missingHint}
                placeholderClass="bg-cream/10 text-cream/70"
                className={`aspect-[4/3] ${PHOTO_SIDE[index % 2]}`}
              />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
