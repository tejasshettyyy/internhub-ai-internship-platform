# InternHub — AI-Powered Internship Platform

A Next.js + React + Tailwind CSS application for internship discovery, application tracking and AI-assisted resume feedback.

## Included

- Responsive landing page and student workspace
- Dashboard with opportunity, application and profile overview
- Internship search and filters (sample listings included)
- Save internships and quick-apply flow
- Application tracker with status updates
- Student profile editor
- AI resume/skills analysis through a server-side Gemini API route
- Supabase email/password sign-up and login
- Supabase PostgreSQL schema with Row Level Security policies
- Context API state management, React hooks, reusable components and Next.js App Router

## Requirements

- Node.js 20.9 or later
- npm
- A Supabase project (for real authentication)
- A Gemini API key (for live AI analysis)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The app can be explored without credentials. Internship listings, saved roles, applications and application status changes use browser-local demo state and persist in localStorage. Authentication and Gemini analysis activate when their credentials are configured. This demo mode makes it possible to review the UI before connecting external services.

## Configure Supabase

1. Create a project at https://supabase.com/dashboard.
2. Open Project Settings → API and copy the Project URL and publishable key.
3. Put them in `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Open SQL Editor in Supabase and run `supabase/schema.sql`.
5. In Authentication → URL Configuration, set the local site URL to `http://localhost:3000` and add your deployed URL after deployment.
6. Restart `npm run dev` after changing environment variables.

The signup page creates a Supabase Auth user. Email confirmation behavior depends on your Supabase Auth settings.

## Configure Gemini

1. Create an API key in Google AI Studio: https://aistudio.google.com/app/apikey.
2. Add `GEMINI_API_KEY=...` to `.env.local`.
3. Optionally set `GEMINI_MODEL=gemini-2.5-flash`.
4. Restart the dev server and open AI Career Lab.

The key is only read by `src/app/api/ai/analyze/route.ts` on the server. Do not expose it through a `NEXT_PUBLIC_` variable or commit `.env.local`.

## Main routes

| Route | Purpose |
|---|---|
| `/` | Public landing page |
| `/signup` | Student account registration |
| `/login` | Login |
| `/dashboard` | Student overview |
| `/internships` | Search and save internships; apply |
| `/applications` | Track and update application status |
| `/career-lab` | Gemini resume and skill analysis |
| `/profile` | Student profile editor |

## Build and deploy

```bash
npm run build
```

Push the repository to GitHub, import it into Vercel, add the same environment variables in Vercel Project Settings → Environment Variables, and deploy. Add the Vercel production URL to Supabase Auth's allowed redirect/site URL configuration.

## Important implementation note

This delivery is a working demo-first milestone starter. Supabase Auth and the Gemini server route are connected when configured. The internship, saved-role, application and profile screens currently use local demo state; the supplied SQL schema defines the secure database foundation for the next integration pass. Do not represent seeded dashboard figures or sample internship listings as live verified opportunities.
