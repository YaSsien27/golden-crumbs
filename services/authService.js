import { supabase } from "@/lib/supabase";
import { phoneToLoginEmail } from "@/lib/phone";

export const MIN_PASSWORD_LENGTH = 6;

// Calls `callback` with the current user now, and again whenever they log in or out.
// Returns a function that stops listening.
export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });
  return () => data.subscription.unsubscribe();
}

// Creates an account. full_name and phone are saved to profiles by the database trigger.
export async function signUpWithPhone({ fullName, phone, password }) {
  const { data, error } = await supabase.auth.signUp({
    email: phoneToLoginEmail(phone),
    password,
    options: { data: { full_name: fullName, phone } },
  });
  if (error) throw new Error(friendlyAuthMessage(error));
  // No session means Supabase is waiting for an email confirmation that can never arrive.
  if (!data.session) {
    throw new Error("Your account was created, but it can't be used yet. Please contact us on WhatsApp.");
  }
}

export async function logInWithPhone({ phone, password }) {
  const { error } = await supabase.auth.signInWithPassword({ email: phoneToLoginEmail(phone), password });
  if (error) throw new Error(friendlyAuthMessage(error));
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

function friendlyAuthMessage(error) {
  const message = error.message.toLowerCase();
  if (message.includes("invalid login")) return "Wrong phone number or password.";
  if (message.includes("already registered")) return "This phone number already has an account. Please log in.";
  if (message.includes("password")) return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  return "Something went wrong. Please try again.";
}
