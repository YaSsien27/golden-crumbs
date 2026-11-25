"use client";

import { useState } from "react";
import SearchBar from "@/components/menu/SearchBar";
import CategoryTabs from "@/components/menu/CategoryTabs";
import FilterToggle from "@/components/menu/FilterToggle";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import AddToCartControls from "@/components/products/AddToCartControls";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getActiveProducts } from "@/services/productService";
import { ALL_CATEGORIES, filterProducts, getCategories } from "@/lib/productFilters";

const GRID_CLASS = "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4";
const FILTERS_ID = "menu-filters";
const CARD_IMAGE_SIZES = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

// Search (with a filter button that shows the category tabs) and the grid of sweets.
export default function MenuBrowser() {
  const { data: products, loading, error } = useAsyncData(getActiveProducts);
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  if (loading) {
    return (
      <div aria-label="Loading sweets" className={GRID_CLASS}>
        {[1, 2, 3, 4].map((n) => (
          <ProductCardSkeleton key={n} className="h-80" />
        ))}
      </div>
    );
  }

  if (error) return <p>We couldn&apos;t load the sweets. Please refresh the page.</p>;

  if (products.length === 0) return <p>New sweets are coming soon.</p>;

  const visibleProducts = filterProducts(products, { category, search });

  function showAll() {
    setCategory(ALL_CATEGORIES);
    setSearch("");
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        value={search}
        onChange={setSearch}
        action={
          <FilterToggle
            open={filtersOpen}
            active={category !== ALL_CATEGORIES}
            onToggle={() => setFiltersOpen((isOpen) => !isOpen)}
            controlsId={FILTERS_ID}
          />
        }
      />
      <div id={FILTERS_ID} hidden={!filtersOpen}>
        <CategoryTabs categories={getCategories(products)} selected={category} onSelect={setCategory} />
      </div>

      {visibleProducts.length === 0 ? (
        <div className="py-10 text-center">
          <p>No sweets match your search. Try another word or category.</p>
          <button type="button" onClick={showAll} className={buttonClass({ variant: "secondary", className: "mt-4" })}>
            Show all sweets
          </button>
        </div>
      ) : (
        <ul className={`mt-2 ${GRID_CLASS}`}>
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                imageSizes={CARD_IMAGE_SIZES}
                action={<AddToCartControls product={product} />}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
