import { supabase } from "@/lib/supabase";

const PROFILE_FIELDS = "id, full_name, phone, address, city, postal_code, role";

export async function getMyProfile(userId) {
  const { data, error } = await supabase.from("profiles").select(PROFILE_FIELDS).eq("id", userId).maybeSingle();
  if (error) throw error;
  return data;
}

// Saves the delivery address for next time.
export async function saveMyAddress(userId, { address, city, postalCode }) {
  const { error } = await supabase
    .from("profiles")
    .update({ address, city, postal_code: postalCode || null })
    .eq("id", userId);
  if (error) throw error;
}
