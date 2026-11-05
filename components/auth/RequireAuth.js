"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import PageMessage from "@/components/ui/PageMessage";
import { useUser } from "@/hooks/useUser";

// Shows its content only to logged-in customers.
// Guests are sent to the login page and come back here afterwards.
export default function RequireAuth({ children }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [loading, user, router, pathname]);

  if (loading || !user) return <PageMessage>Loading…</PageMessage>;
  return children;
}
