"use client";

import Link from "next/link";
import { useCallback } from "react";
import ProductImage from "@/components/products/ProductImage";
import AddToCartControls from "@/components/products/AddToCartControls";
import Chip from "@/components/ui/Chip";
import PageMessage from "@/components/ui/PageMessage";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getProductById } from "@/services/productService";
import { formatPrice, formatShelfLife } from "@/lib/format";
import { PageTitle } from "@/components/ui/Headings";

export default function ProductDetail({ productId }) {
  const load = useCallback(() => getProductById(productId), [productId]);
  const { data: product, loading, error } = useAsyncData(load);

  if (loading) return <PageMessage>Loading…</PageMessage>;
  if (error) return <PageMessage>We couldn&apos;t load this sweet. Please refresh the page.</PageMessage>;

  if (!product) {
    return (
      <PageMessage>
        <p>This sweet isn&apos;t on the menu any more.</p>
        <Link href="/menu" className={buttonClass({ className: "mt-4" })}>
          Browse sweets
        </Link>
      </PageMessage>
    );
  }

  return (
    <article className="grid gap-8 md:grid-cols-2 md:items-start">
      <ProductImage
        name={product.name}
        imageUrl={product.image_url}
        sizes="(min-width: 768px) 50vw, 100vw"
        letterClass="text-8xl"
      />

      <div>
        <PageTitle>{product.name}</PageTitle>
        <p className="mt-2 font-display text-2xl font-bold">{formatPrice(product.price)}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.shelf_life_days > 0 && <Chip tone="leaf">{formatShelfLife(product.shelf_life_days)}</Chip>}
          {product.allergens?.map((allergen) => (
            <Chip key={allergen}>Contains {allergen}</Chip>
          ))}
        </div>

        {product.description && <p className="mt-4 max-w-prose">{product.description}</p>}

        <dl className="mt-4 flex flex-col gap-3">
          {product.ingredients && <Detail label="Ingredients" value={product.ingredients} />}
          {product.serving_size && <Detail label="Serving size" value={product.serving_size} />}
        </dl>

        <AddToCartControls product={product} className="mt-6 max-w-xs" />

        <p className="mt-4 text-sm text-husk">Baked fresh for your order and sent by post or courier.</p>
      </div>
    </article>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="font-semibold">{label}</dt>
      <dd className="max-w-prose text-husk">{value}</dd>
    </div>
  );
}
