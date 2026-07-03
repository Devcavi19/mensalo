export type GraduateProfile = {
  id: number;
  name: string | null;
  degree: string | null;
  school: string | null;
  graduation_year: string | null;
  quote: string | null;
  photo_url: string | null;
  gcash_name: string | null;
  gcash_number: string | null;
  gcash_qr_url: string | null;
  updated_at: string | null;
};

export type Message = {
  id: string;
  sender_name: string | null;
  body: string;
  is_read: boolean;
  created_at: string;
};

/** The single fixed row id for the one graduate profile. */
export const PROFILE_ID = 1;
