import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductDetail from "@/components/products/ProductDetail";

export default async function ProductPage({ params }) {
  const { id } = await params;

  return (
    <Container className="py-8 md:py-12">
      <Link href="/menu" className="inline-flex min-h-11 items-center font-semibold underline">
        Back to menu
      </Link>
      <div className="mt-4">
        <ProductDetail productId={id} />
      </div>
    </Container>
  );
}
