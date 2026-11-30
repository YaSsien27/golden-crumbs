import { supabase } from "@/lib/supabase";
import { uniqueId } from "@/lib/uniqueId";

const BUCKET = "product-images";

// The fields the menu stage needs.
const CARD_FIELDS =
  "id, name, price, category, image_url, shelf_life_days, description, ingredients, allergens, stage_color";

// Everything about a sweet (item page and admin).
const ALL_FIELDS =
  "id, name, price, category, image_url, shelf_life_days, description, ingredients, allergens, serving_size, stage_color, is_active, created_at";

const FEATURED_COUNT = 4;

// ---- Customers ----

// Sweets that are on the menu (not hidden), oldest first.
export async function getActiveProducts({ limit } = {}) {
  let query = supabase
    .from("products")
    .select(CARD_FIELDS)
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

// A few sweets for the home page.
export function getFeaturedProducts() {
  return getActiveProducts({ limit: FEATURED_COUNT });
}

// One sweet, or null if it doesn't exist or is hidden.
export async function getProductById(id) {
  if (!/^\d+$/.test(String(id))) return null;
  const { data, error } = await supabase.from("products").select(ALL_FIELDS).eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

// ---- Admin (the database only allows these for the admin) ----

// All sweets, including hidden ones.
export async function getAllProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(ALL_FIELDS)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}

// Adds a new sweet (no id) or updates an existing one.
export async function saveProduct(id, row) {
  const query = id ? supabase.from("products").update(row).eq("id", id) : supabase.from("products").insert(row);
  const { error } = await query;
  if (error) throw error;
}

export async function setProductActive(id, isActive) {
  const { error } = await supabase.from("products").update({ is_active: isActive }).eq("id", id);
  if (error) throw error;
}

// Deletes a sweet for good. Past orders keep its name and price (see supabase/004).
// Its photo is removed too; if that fails, the sweet is still deleted.
export async function deleteProduct(product) {
  const { error } = await supabase.from("products").delete().eq("id", product.id);
  if (error) throw error;

  const imagePath = getImagePath(product.image_url);
  if (imagePath) await supabase.storage.from(BUCKET).remove([imagePath]);
}

// The file name inside the photo bucket, taken from its public web address.
function getImagePath(imageUrl) {
  if (!imageUrl) return null;
  const marker = `/${BUCKET}/`;
  const start = imageUrl.indexOf(marker);
  return start === -1 ? null : imageUrl.slice(start + marker.length);
}

// Uploads a photo and returns its public web address.
export async function uploadProductImage(imageBlob) {
  const path = `${uniqueId()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, imageBlob, { contentType: "image/jpeg" });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
