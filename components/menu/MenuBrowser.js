"use client";

import { useState } from "react";
import SweetStage from "@/components/menu/SweetStage";
import Container from "@/components/layout/Container";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getActiveProducts } from "@/services/productService";

// One sweet at a time on a coloured stage, with thumbnails to switch between sweets.
export default function MenuBrowser() {
  const { data: products, loading, error } = useAsyncData(getActiveProducts);
  const [selectedId, setSelectedId] = useState(null);

  if (loading) return <ProductCardSkeleton className="h-[calc(100svh-104px)] min-h-[520px] rounded-none md:h-[calc(100svh-60px)]" />;

  if (error) return <Message>We couldn&apos;t load the sweets. Please refresh the page.</Message>;

  if (products.length === 0) return <Message>New sweets are coming soon.</Message>;

  // Show the chosen sweet, or the first one if none is chosen yet.
  const selectedIndex = Math.max(
    0,
    products.findIndex((product) => product.id === selectedId),
  );
  const selected = products[selectedIndex];

  function selectByOffset(offset) {
    const count = products.length;
    setSelectedId(products[(selectedIndex + offset + count) % count].id);
  }

  return (
    <SweetStage
      product={selected}
      products={products}
      onSelect={setSelectedId}
      onNext={() => selectByOffset(1)}
      onPrevious={() => selectByOffset(-1)}
    />
  );
}

// The page is full width, so plain messages get the normal page margins.
function Message({ children }) {
  return <Container className="py-12">{children}</Container>;
}
