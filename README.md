# MediTutor

A study-packs site for students (React + Vite), connected to Supabase for
accounts, saved packs, and progress tracking.

## Project layout

```
mainpage/          Vite + React app
  src/lib/         Supabase client, auth context, study-pack data hooks
  src/components/  UI components (LoginModal, Dashboard, PackModal)
  src/dashboard.css After-login dashboard styles
design/            Figma exports of the original design
```

## Running locally

```bash
cd mainpage
cp .env.example .env.local   # then fill in the Supabase values
npm install
npm run dev                  # http://localhost:5173
```

Required environment variables (in `mainpage/.env.local`, never committed):

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL, e.g. `https://<project-ref>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Publishable (anon) key from Project Settings → API |

Only the publishable key belongs in the frontend. Never put a service-role key
in any `VITE_` variable.

## Supabase backend

Project: **MediTutor**. The schema lives in Supabase migrations
(`init_meditutor_schema`):

- `profiles` — one row per user, created by the `on_auth_user_created` trigger.
- `study_packs` — public catalogue (read-only for clients).
- `saved_packs` — per-user bookmarks (owner-only via RLS).
- `pack_progress` — per-user progress percent and last page (owner-only via RLS).

Email/password sign-up is enabled. Auto-confirm is on, so new accounts can sign
in immediately. Redirect URLs allow `http://localhost:5173` and `*.e2b.app`
preview hosts.

## Frontend data API

- `src/lib/AuthContext.jsx` — `useAuth()` exposes `user`, `signIn`, `signUp`,
  `signOut`, `resetPassword`.
- `src/lib/useStudyPacks.js` — `useStudyPacks()` returns the catalogue, saved
  pack IDs, progress, and `toggleSaved` / `updateProgress` for signed-in users.
- `src/lib/useProfile.js` — `useProfile(userId)` loads the signed-in user's
  profile row for the dashboard greeting.

## After-login interface

`src/App.jsx` waits for the saved Supabase session, then renders the logged-out
landing page (`MainPage`) or the signed-in study desk
(`src/components/Dashboard.jsx`). The dashboard shows a personalized greeting,
study summary stats, an "up next" card, and the live pack catalogue with
search, subject chips, and All / Saved / In progress tabs. Cards support
saving/unsaving and open `PackModal`, where students choose their current page
and sync progress to `pack_progress`. Sign out returns to the landing page.

## Build

```bash
cd mainpage && npm run build
```
