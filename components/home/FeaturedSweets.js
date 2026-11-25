"use client";

import Link from "next/link";
import Container from "@/components/layout/Container";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getFeaturedProducts } from "@/services/productService";
import { SectionTitle } from "@/components/ui/Headings";

// On phones the cards scroll sideways; on wider screens they sit in a row of 4.
const ROW_CLASS = "flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible";
const ITEM_CLASS = "w-44 shrink-0 snap-start md:w-auto";

export default function FeaturedSweets() {
  const { data: products, loading, error } = useAsyncData(getFeaturedProducts);

  return (
    <section>
      <Container className="py-20 md:py-28">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle>From our kitchen</SectionTitle>
          <Link href="/menu" className="font-semibold text-gold-deep underline underline-offset-4">
            See the full menu
          </Link>
        </div>

        <div className="mt-8">
          {loading && <LoadingCards />}
          {error && <p>We couldn&apos;t load the sweets. Please refresh the page.</p>}
          {products?.length === 0 && <p>New sweets are coming soon.</p>}
          {products?.length > 0 && (
            <ul className={ROW_CLASS}>
              {products.map((product) => (
                <li key={product.id} className={ITEM_CLASS}>
                  <ProductCard product={product} imageSizes="(min-width: 768px) 25vw, 176px" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}

function LoadingCards() {
  return (
    <div aria-label="Loading sweets" className={ROW_CLASS}>
      {[1, 2, 3, 4].map((n) => (
        <ProductCardSkeleton key={n} className={`${ITEM_CLASS} h-64`} />
      ))}
    </div>
  );
}
