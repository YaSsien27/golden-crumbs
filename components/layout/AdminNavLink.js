"use client";

import Link from "next/link";
import { useProfile } from "@/hooks/useProfile";

// "Admin" link in the header, only for the admin.
export default function AdminNavLink({ className = "" }) {
  const { isAdmin } = useProfile();
  if (!isAdmin) return null;

  return (
    <Link href="/admin" className={className}>
      Admin
    </Link>
  );
}
