"use client";

import Image from "next/image";
import { useState } from "react";
import TextField from "@/components/ui/TextField";
import StageColorPicker from "@/components/admin/StageColorPicker";
import { buttonClass } from "@/components/ui/buttonClass";
import { labelClass } from "@/components/ui/inputClass";
import { saveProduct, uploadProductImage } from "@/services/productService";
import { compressImage } from "@/lib/imageCompression";
import { toProductFormValues, toProductRow, validateProductForm } from "@/lib/productForm";
import { FIELD_LIMITS } from "@/lib/fieldLimits";
import { SectionTitle } from "@/components/ui/Headings";
import FormError from "@/components/ui/FormError";

// Add a new sweet (product = null) or edit an existing one.
export default function ProductForm({ product, onSaved, onCancel }) {
  const [values, setValues] = useState(() => toProductFormValues(product));
  const [photoFile, setPhotoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(product?.image_url ?? null);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  const setField = (field) => (value) => setValues((current) => ({ ...current, [field]: value }));

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const problems = validateProductForm(values);
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setSaving(true);
    setSaveError("");
    try {
      let imageUrl = product?.image_url ?? null;
      if (photoFile) imageUrl = await uploadProductImage(await compressImage(photoFile));
      await saveProduct(product?.id, toProductRow(values, imageUrl));
      onSaved();
    } catch (err) {
      setSaveError(err.message || "We couldn't save this sweet. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
      <SectionTitle>{product ? `Edit ${product.name}` : "Add a sweet"}</SectionTitle>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-rice">
          {previewUrl && (
            <Image src={previewUrl} alt="Photo preview" fill sizes="96px" unoptimized className="object-cover" />
          )}
        </div>
        <div>
          <label htmlFor="product-photo" className={labelClass}>
            Photo
          </label>
          <input id="product-photo" type="file" accept="image/*" onChange={handlePhotoChange} className="text-sm" />
          <p className="mt-1 text-sm text-husk">It&apos;s made smaller automatically before uploading.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="product-name" label="Name" value={values.name} onChange={setField("name")} error={errors.name} maxLength={FIELD_LIMITS.productName} />
        <TextField
          id="product-price"
          label="Price (Rs.)"
          value={values.price}
          onChange={setField("price")}
          error={errors.price}
          type="number"
          min="1"
          inputMode="numeric"
        />
      </div>

      <TextField id="product-description" label="Description" value={values.description} onChange={setField("description")} multiline maxLength={FIELD_LIMITS.longText} />
      <TextField id="product-ingredients" label="Ingredients" value={values.ingredients} onChange={setField("ingredients")} multiline maxLength={FIELD_LIMITS.longText} />

      <StageColorPicker value={values.stageColor} onChange={setField("stageColor")} sweetName={values.name} />

      <FormError>{saveError}</FormError>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className={buttonClass()}>
          {saving ? "Saving…" : "Save sweet"}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className={buttonClass({ variant: "secondary" })}>
          Cancel
        </button>
      </div>
    </form>
  );
}
