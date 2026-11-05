import { supabase } from "@/lib/supabase";

// The single row of shop-wide settings (accepting orders, notice days, bank details, WhatsApp).
export async function getShopSettings() {
  const { data, error } = await supabase.from("shop_settings").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}

// Admin only (the database blocks everyone else).
export async function updateShopSettings(changes) {
  const { error } = await supabase.from("shop_settings").update(changes).eq("id", 1);
  if (error) throw error;
}
