import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function assert(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

/**
 * Server-only client using the service role key. Bypasses RLS.
 * NEVER import this into a Client Component — it must stay server-side.
 * Used for reading the private message inbox and writing the profile.
 */
export function supabaseAdmin() {
  return createClient(assert(url, "NEXT_PUBLIC_SUPABASE_URL"), assert(serviceKey, "SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false },
  });
}

/**
 * Anon client — respects RLS. Safe for public reads (profile) and
 * public inserts (messages). Used on the public-facing pages.
 */
export function supabaseAnon() {
  return createClient(assert(url, "NEXT_PUBLIC_SUPABASE_URL"), assert(anonKey, "NEXT_PUBLIC_SUPABASE_ANON_KEY"), {
    auth: { persistSession: false },
  });
}
