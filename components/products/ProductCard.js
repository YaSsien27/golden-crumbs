import Link from "next/link";
import ProductImage from "@/components/products/ProductImage";
import { formatPrice, formatShelfLife } from "@/lib/format";

// A sweet card. The whole card opens the item page.
// `action` is optional (e.g. the quantity stepper and "Add to cart" on the menu);
// it sits above the card link so its buttons work on their own.
export default function ProductCard({ product, action = null, imageSizes }) {
  return (
    <article className="relative flex flex-col gap-3 rounded-card bg-coconut p-3 shadow-counter">
      <ProductImage name={product.name} imageUrl={product.image_url} sizes={imageSizes} />

      <div className="flex flex-1 flex-col gap-1 px-1">
        <h3 className="font-display text-lg font-semibold">
          <Link href={`/menu/${product.id}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="font-display text-lg font-bold">{formatPrice(product.price)}</p>
        {product.shelf_life_days > 0 && (
          <p className="text-sm text-husk">{formatShelfLife(product.shelf_life_days)}</p>
        )}
      </div>

      {action && <div className="relative z-10 px-1 pb-1">{action}</div>}
    </article>
  );
}
