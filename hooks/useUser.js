import { useEffect, useState } from "react";
import { onAuthChange } from "@/services/authService";

// The logged-in user (or null for guests). `loading` is true until Supabase has checked.
export function useUser() {
  const [state, setState] = useState({ user: null, loading: true });

  useEffect(() => onAuthChange((user) => setState({ user, loading: false })), []);

  return state;
}
