"use client";

import { useState } from "react";
import ProductForm from "@/components/admin/ProductForm";
import ProductImage from "@/components/products/ProductImage";
import Chip from "@/components/ui/Chip";
import PageMessage from "@/components/ui/PageMessage";
import ConfirmButton from "@/components/ui/ConfirmButton";
import { buttonClass } from "@/components/ui/buttonClass";
import { useAsyncData } from "@/hooks/useAsyncData";
import { deleteProduct, getAllProducts, setProductActive } from "@/services/productService";
import { getCategories } from "@/lib/productFilters";
import { formatPrice, formatShelfLife } from "@/lib/format";
import { PageTitle } from "@/components/ui/Headings";
import FormError from "@/components/ui/FormError";

const NEW_SWEET = "new";

export default function AdminProducts() {
  const { data: products, loading, error, reload } = useAsyncData(getAllProducts);
  const [editing, setEditing] = useState(null); // null = form closed, NEW_SWEET, or a sweet
  const [actionError, setActionError] = useState("");

  if (loading && !products) return <PageMessage>Loading sweets…</PageMessage>;
  if (error) return <PageMessage>We couldn&apos;t load the sweets. Please refresh the page.</PageMessage>;

  async function toggleActive(product) {
    setActionError("");
    try {
      await setProductActive(product.id, !product.is_active);
      reload();
    } catch {
      setActionError(`We couldn't update ${product.name}. Please try again.`);
    }
  }

  async function removeProduct(product) {
    try {
      await deleteProduct(product);
    } catch (err) {
      console.error("Delete sweet failed:", err); // the database's own reason, for debugging
      throw new Error(`We couldn't delete ${product.name}. Please try again.`);
    }
    if (editing?.id === product.id) setEditing(null);
    reload();
  }

  function handleSaved() {
    setEditing(null);
    reload();
  }

  const formProduct = editing === NEW_SWEET ? null : editing;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PageTitle>Sweets</PageTitle>
        {!editing && (
          <button type="button" onClick={() => setEditing(NEW_SWEET)} className={buttonClass()}>
            Add a sweet
          </button>
        )}
      </div>

      {editing && (
        <ProductForm
          key={formProduct?.id ?? NEW_SWEET}
          product={formProduct}
          categories={getCategories(products)}
          onSaved={handleSaved}
          onCancel={() => setEditing(null)}
        />
      )}

      <FormError>{actionError}</FormError>

      {products.length === 0 ? (
        <PageMessage>No sweets yet. Add your first one.</PageMessage>
      ) : (
        <ul className="flex flex-col gap-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col gap-3 rounded-card bg-coconut p-3 shadow-counter sm:flex-row sm:items-center"
            >
              <ProductImage
                name={product.name}
                imageUrl={product.image_url}
                sizes="64px"
                className="w-16 shrink-0"
                letterClass="text-2xl"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display font-semibold">{product.name}</p>
                  {!product.is_active && <Chip>Hidden</Chip>}
                </div>
                <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-husk">
                  <span>{formatPrice(product.price)}</span>
                  {product.category && <span>{product.category}</span>}
                  {product.shelf_life_days > 0 && <span>{formatShelfLife(product.shelf_life_days)}</span>}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(product)}
                  className={buttonClass({ variant: "secondary", size: "sm" })}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => toggleActive(product)}
                  className={buttonClass({ variant: "secondary", size: "sm" })}
                >
                  {product.is_active ? "Hide" : "Show on menu"}
                </button>
                <ConfirmButton
                  label="Delete"
                  confirmLabel={`Yes, delete ${product.name}`}
                  onConfirm={() => removeProduct(product)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
