import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductDetail from "@/components/products/ProductDetail";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";

export default async function ProductPage({ params }) {
  const { id } = await params;

  return (
    <Container className="py-8 md:py-12">
      {/* Round back arrow; the label is read out by screen readers only */}
      <Link
        href="/menu"
        aria-label="Back to menu"
        className="inline-flex size-11 items-center justify-center rounded-full bg-coconut text-jaggery shadow-counter hover:bg-rice"
      >
        <ArrowLeftIcon className="size-5" />
      </Link>
      <div className="mt-4">
        <ProductDetail productId={id} />
      </div>
    </Container>
  );
}
