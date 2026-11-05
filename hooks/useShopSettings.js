import { useAsyncData } from "@/hooks/useAsyncData";
import { getShopSettings } from "@/services/settingsService";

// The shop settings, loaded once when the component appears.
export function useShopSettings() {
  const { data, loading, error } = useAsyncData(getShopSettings);
  return { settings: data, loading, error };
}
