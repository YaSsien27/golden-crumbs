import Container from "@/components/layout/Container";
import { SectionTitle } from "@/components/ui/Headings";

const STEPS = [
  { title: "Place your order", text: "Pick your sweets and the date you need them." },
  { title: "We confirm postage", text: "We check the postage for your address and send you the total." },
  { title: "Pay by bank transfer", text: "Transfer the total and send us the slip on WhatsApp." },
  { title: "Baked fresh and posted", text: "We bake your order and send it with a tracking number." },
];

export default function HowItWorks() {
  return (
    <section>
      <Container className="py-12 md:py-16">
        <SectionTitle>How it works</SectionTitle>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-card bg-coconut p-5 shadow-counter">
              <span className="flex size-10 items-center justify-center rounded-full bg-gold font-display font-bold text-jaggery">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-husk">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
