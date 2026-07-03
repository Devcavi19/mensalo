"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseAnon, supabaseAdmin } from "@/lib/supabase";
import { randomName } from "@/lib/randomName";
import { PROFILE_ID } from "@/lib/types";
import {
  createSession,
  destroySession,
  isAuthenticated,
  passwordMatches,
} from "@/lib/auth";

const MAX_MESSAGE = 1000;
const MAX_NAME = 60;

/** Public: insert an anonymous message, then send the sender to the gift page. */
export async function submitMessage(formData: FormData) {
  const rawBody = (formData.get("body") as string | null)?.trim() ?? "";
  const rawName = (formData.get("sender_name") as string | null)?.trim() ?? "";

  if (!rawBody) {
    redirect("/?error=empty");
  }

  const body = rawBody.slice(0, MAX_MESSAGE);
  const sender_name = rawName ? rawName.slice(0, MAX_NAME) : randomName();

  const { error } = await supabaseAnon()
    .from("messages")
    .insert({ body, sender_name });

  if (error) {
    console.error("submitMessage error:", error.message);
    redirect("/?error=failed");
  }

  redirect("/gift?sent=1");
}

/** Owner: verify password and open a session. */
export async function login(formData: FormData) {
  const password = (formData.get("password") as string | null) ?? "";
  if (!passwordMatches(password)) {
    redirect("/dashboard?error=1");
  }
  await createSession();
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/dashboard");
}

/** Owner: save the graduate profile (upsert the single fixed row). */
export async function saveProfile(formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/dashboard");
  }

  const str = (key: string) =>
    ((formData.get(key) as string | null)?.trim() || null);

  const admin = supabaseAdmin();

  // Upload an optional image file to the public "assets" bucket, returning
  // its public URL. Falls back to the existing URL when no new file is sent.
  const uploadImage = async (
    key: string,
    prefix: string,
    existingUrl: string | null,
  ): Promise<string | null> => {
    const file = formData.get(key) as File | null;
    if (!file || file.size === 0) return existingUrl;

    const ext = file.name.split(".").pop() || "png";
    const path = `${prefix}-${Date.now()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    const { error: uploadError } = await admin.storage
      .from("assets")
      .upload(path, buffer, { contentType: file.type, upsert: true });
    if (uploadError) {
      console.error(`${prefix} upload error:`, uploadError.message);
      redirect("/dashboard?error=upload");
    }
    return admin.storage.from("assets").getPublicUrl(path).data.publicUrl;
  };

  const photo_url = await uploadImage("photo", "photo", str("existing_photo_url"));
  const gcash_qr_url = await uploadImage("gcash_qr", "gcash-qr", str("existing_qr_url"));

  const { error } = await admin.from("graduate_profile").upsert({
    id: PROFILE_ID,
    name: str("name"),
    degree: str("degree"),
    school: str("school"),
    graduation_year: str("graduation_year"),
    quote: str("quote"),
    photo_url,
    gcash_name: str("gcash_name"),
    gcash_number: str("gcash_number"),
    gcash_qr_url,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    console.error("saveProfile error:", error.message);
    redirect("/dashboard?error=save");
  }

  revalidatePath("/");
  revalidatePath("/gift");
  redirect("/dashboard?saved=1");
}

/** Owner: mark a message read/unread from the inbox. */
export async function toggleRead(formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/dashboard");
  }
  const id = formData.get("id") as string;
  const is_read = formData.get("is_read") === "true";
  await supabaseAdmin().from("messages").update({ is_read }).eq("id", id);
  revalidatePath("/dashboard");
}
