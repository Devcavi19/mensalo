-- ============================================================
--  Graduation site — Supabase schema, RLS, and storage setup
--  Run this in the Supabase SQL Editor (one time).
-- ============================================================

-- 1. Graduate profile (single row, fixed id = 1) ------------
create table if not exists public.graduate_profile (
  id integer primary key,
  name text,
  degree text,
  school text,
  graduation_year text,
  quote text,
  photo_url text,
  gcash_name text,
  gcash_number text,
  gcash_qr_url text,
  updated_at timestamptz default now()
);

-- Seed the single row so the public page has something to read.
insert into public.graduate_profile (id)
values (1)
on conflict (id) do nothing;

-- For databases created before photo_url existed, add it in place.
alter table public.graduate_profile
  add column if not exists photo_url text;

-- 2. Messages ------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text,
  body text not null check (char_length(body) between 1 and 1000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- 3. Row Level Security -------------------------------------
alter table public.graduate_profile enable row level security;
alter table public.messages enable row level security;

-- Anyone (anon) may read the graduate profile.
drop policy if exists "profile readable by anyone" on public.graduate_profile;
create policy "profile readable by anyone"
  on public.graduate_profile
  for select
  to anon, authenticated
  using (true);

-- Anyone (anon) may insert a message. No select/update/delete for anon,
-- so the public can send but never read the inbox. The owner reads it
-- server-side with the service role key (which bypasses RLS).
drop policy if exists "anyone can send a message" on public.messages;
create policy "anyone can send a message"
  on public.messages
  for insert
  to anon, authenticated
  with check (char_length(body) between 1 and 1000);

-- NOTE: profile writes happen only through the service role key
-- (the password-protected dashboard), so no anon write policy is needed.

-- 4. Storage bucket for the GCash QR image ------------------
insert into storage.buckets (id, name, public)
values ('assets', 'assets', true)
on conflict (id) do nothing;

-- Public read of assets; uploads happen server-side via service role.
drop policy if exists "public read assets" on storage.objects;
create policy "public read assets"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'assets');
