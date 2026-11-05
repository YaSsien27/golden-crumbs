import { useCallback } from "react";
import { useAsyncData } from "@/hooks/useAsyncData";
import { useUser } from "@/hooks/useUser";
import { getMyProfile } from "@/services/profileService";

// The logged-in user, their profile row, and whether they are the admin.
export function useProfile() {
  const { user, loading: userLoading } = useUser();
  const userId = user?.id ?? null;

  const load = useCallback(() => (userId ? getMyProfile(userId) : Promise.resolve(null)), [userId]);
  const { data: profile, loading: profileLoading, reload } = useAsyncData(load);

  const loading = userLoading || profileLoading;
  return { user, profile: loading ? null : profile, loading, reload, isAdmin: !loading && profile?.role === "admin" };
}
