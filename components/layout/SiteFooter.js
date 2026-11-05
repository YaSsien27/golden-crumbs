import Container from "@/components/layout/Container";

// Credit follows Quote Investigator, which traces this saying to Arthur Murray (1962).
const QUOTE = {
  text: "Life is uncertain. Eat dessert first.",
  author: "Arthur Murray",
};

export default function SiteFooter() {
  return (
    <footer className="mt-12 bg-jaggery text-white print:hidden">
      <Container className="py-10 text-center">
        <figure>
          <blockquote className="font-display text-2xl font-semibold md:text-3xl">
            &ldquo;{QUOTE.text}&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-sm text-white/70">— {QUOTE.author}</figcaption>
        </figure>
      </Container>
    </footer>
  );
}
