# 🎓 Graduation Messages + GCash Gifts

A small, elegant site where friends and family can send you an **anonymous message**
and, optionally, a **GCash gift** to celebrate your graduation.

- **`/`** — your premium graduate card + a message form (name optional; anonymous by default).
- **`/gift`** — your GCash QR + name/number (with copy buttons). Shown after sending a message,
  and always reachable via a link.
- **`/dashboard`** — password-protected. Edit your card, upload your GCash QR, and read your inbox.

Built with **Next.js (App Router) + Tailwind CSS + Supabase**, deployed on **Vercel**.
Dark navy + gold "minimal luxury" theme.

---

## Setup (about 10 minutes)

### 1. Create a Supabase project
1. Go to [supabase.com](https://supabase.com) → **New project**. Pick a name + strong DB password.
2. Once it's ready, open **SQL Editor** → paste the contents of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
   This creates the tables, security policies, and the `assets` storage bucket.
3. Open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

### 2. Configure environment variables
Copy the example and fill it in:
```bash
cp .env.example .env.local
```
Set a dashboard password (`ADMIN_PASSWORD`) and generate a signing secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Paste that into `SESSION_SECRET`.

### 3. Run locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard), log in with your
`ADMIN_PASSWORD`, fill in your card + upload your GCash QR, and **Save**. Then visit `/` to
see it live.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. In **Environment Variables**, add all five from `.env.local`:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
   `ADMIN_PASSWORD`, `SESSION_SECRET`.
4. **Deploy**. Share your Vercel URL — messages land in `/dashboard`. 🎉

---

## Security notes
- The **service role key** is only ever used server-side (Server Actions / server components).
  It never ships to the browser.
- **Row Level Security** is on: the public can read your profile and *send* a message, but
  **cannot read** the inbox. Only you, past the dashboard password, can read messages.
- The dashboard session is a signed, `httpOnly` cookie (HMAC via `SESSION_SECRET`).

## Tech
Next.js 16 · React 19 · Tailwind CSS v4 · Supabase (Postgres + Storage).
