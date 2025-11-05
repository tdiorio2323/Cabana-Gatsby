<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1O84ADqSNohYdsInMS3AyKxIP5x183_ht

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` with required environment variables:
   ```env
   # Gemini AI for hero image generation
   VITE_GEMINI_API_KEY=your_gemini_api_key_here

   # Supabase for waitlist storage
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

## Waitlist Database Setup (Supabase)

### Architecture
The waitlist uses **client-side Supabase integration** with no serverless functions in this implementation. The browser directly inserts form submissions into the `waitlist` table using the anonymous role.

### Database Schema
Run this SQL in your Supabase SQL Editor to create the waitlist table with proper security:

```sql
-- Create waitlist table
create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  reason text,
  created_at timestamptz not null default now()
);

-- Ensure unique emails (case-insensitive)
create unique index if not exists waitlist_email_unique on waitlist (lower(email));

-- Index for sorting by submission time
create index if not exists waitlist_created_at_idx on waitlist (created_at desc);

-- Enable Row Level Security
alter table waitlist enable row level security;

-- Allow anonymous users to INSERT only (no SELECT)
drop policy if exists "anon can insert waitlist" on waitlist;
create policy "anon can insert waitlist"
  on waitlist for insert
  to anon
  with check ( true );

-- Note: Do NOT add a SELECT policy for anon role
-- This prevents client-side enumeration of the waitlist
```

### Security Model
- **RLS Enabled:** Row Level Security is active on the `waitlist` table
- **Insert-Only:** Anonymous users can only insert new records
- **No Client Reads:** The `anon` role cannot SELECT from the table (prevents data scraping)
- **Email Uniqueness:** Duplicate emails are blocked via unique index
- **Admin Access:** View waitlist entries via Supabase Dashboard or authenticated queries

### Implementation Details
- **Client:** `lib/supabase.ts` - Creates a browser-only Supabase client with no session persistence
- **Form Handler:** `components/Waitlist.tsx` - Validates inputs and inserts `{ name, email, reason }` into the `waitlist` table
- **Error Handling:** Displays Supabase error messages (e.g., duplicate emails) to users
- **Success State:** Clears form and shows confirmation message after successful insert

### Testing
1. Fill out the waitlist form at `http://localhost:5173`
2. Verify the submission appears in your Supabase Dashboard under the `waitlist` table
3. Test duplicate email handling by submitting the same email twice
