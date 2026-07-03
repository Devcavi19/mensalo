import "server-only";
import { supabaseAnon, supabaseAdmin } from "./supabase";
import { GraduateProfile, Message, PROFILE_ID } from "./types";

/** Public: read the single graduate profile (RLS allows anon select). */
export async function getProfile(): Promise<GraduateProfile | null> {
  const { data, error } = await supabaseAnon()
    .from("graduate_profile")
    .select("*")
    .eq("id", PROFILE_ID)
    .maybeSingle();

  if (error) {
    console.error("getProfile error:", error.message);
    return null;
  }
  return data as GraduateProfile | null;
}

/** Owner-only: read every message, newest first (service role, bypasses RLS). */
export async function getMessages(): Promise<Message[]> {
  const { data, error } = await supabaseAdmin()
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getMessages error:", error.message);
    return [];
  }
  return (data ?? []) as Message[];
}
