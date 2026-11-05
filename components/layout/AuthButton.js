"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { signOut } from "@/services/authService";
import { buttonClass } from "@/components/ui/buttonClass";

const authButtonClass = buttonClass({ variant: "secondary", size: "sm" });

// Shows "Log in" for guests and "Log out" for logged-in customers.
export default function AuthButton() {
  const { user, loading } = useUser();
  const router = useRouter();

  // Keep the space while checking, so the header doesn't jump.
  if (loading) return <span aria-hidden="true" className="min-h-11 w-[84px]" />;

  if (!user) {
    return (
      <Link href="/login" className={authButtonClass}>
        Log in
      </Link>
    );
  }

  async function handleLogOut() {
    await signOut();
    router.push("/");
  }

  return (
    <button type="button" onClick={handleLogOut} className={authButtonClass}>
      Log out
    </button>
  );
}
