# AProxy

**Smart Attendance. Complete Transparency.**

AProxy is a role-separated attendance management application for the Pharmacology Department of a medical college.

## Live preview

Once GitHub Pages is enabled, the Stage 1 frontend preview is available at:

https://maroof66.github.io/AProxy/

The preview currently contains the welcome screen, separate student/faculty sign-in screens, and clearly labelled workspace placeholders. Supabase is not connected yet, so authentication and attendance data are not active.

## Current status

Stage 1 foundation: React + TypeScript + Vite, separate student/faculty access routes, Supabase Auth integration, database-backed role verification, protected route groups, theme selection and initial RLS migration.

The student and faculty workspace panels are currently placeholders. Attendance marking, database roster management, attendance calculations and reports are not yet implemented.

## Stack

- React 19, TypeScript, Vite
- Supabase Auth + PostgreSQL + RLS
- React Router, Framer Motion, Lucide React
- Responsive CSS design system

## Local setup

1. Install Node.js 20+.
2. Clone this repository.
3. Copy .env.example to .env.local.
4. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from Supabase Project Settings → API.
5. Run supabase/migrations/202701010001_initial_identity_and_rls.sql in the Supabase SQL Editor.
6. Enable email/password under Supabase Authentication → Providers.
7. Run npm install and then npm run dev.

For a production build, run npm run typecheck and npm run build.

## GitHub Pages preview

The repository includes .github/workflows/deploy-pages.yml. In GitHub, open **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The workflow then builds the Vite app and deploys the dist folder after each push to main. You can also run it from **Actions → Deploy AProxy to GitHub Pages → Run workflow**.

The Vite base path and hash-based routing are configured for the repository URL, so browser refreshes and app routes work on static hosting.

## Security

The frontend uses only the anon/publishable key. Never expose the service-role key. New Auth users are assigned the student role by a database trigger; faculty access requires trusted administrator provisioning. RLS policies protect profile reads and no client profile-write policy is granted.

## Deployment

GitHub Pages hosts the static preview. For a later production release with custom environment configuration and a full backend, Vercel or Netlify can also be used. Never commit .env.local, passwords, access tokens or service-role credentials.

See PROJECT_HANDOVER.md for architecture, setup details, current limitations and the continuation plan.
