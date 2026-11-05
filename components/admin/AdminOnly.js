"use client";

import PageMessage from "@/components/ui/PageMessage";
import { useProfile } from "@/hooks/useProfile";

// Shows its content only when the logged-in user's profile role is "admin".
// (The database blocks admin actions for everyone else anyway.)
export default function AdminOnly({ children }) {
  const { isAdmin, loading } = useProfile();

  if (loading) return <PageMessage>Checking access…</PageMessage>;
  if (!isAdmin) return <PageMessage>This page is only for the Golden Crumbs admin.</PageMessage>;
  return children;
}
