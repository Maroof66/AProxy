# AProxy

**Smart Attendance. Complete Transparency.**

AProxy is a role-separated attendance management application for the Pharmacology Department of a medical college.

## Current status

Stage 1 foundation is committed: React + TypeScript + Vite, Supabase Auth, separate student/faculty access routes, database-backed role verification, protected route groups, theme selection and initial RLS migration.

The student and faculty workspace panels are currently clearly labelled placeholders. Attendance marking, database roster management, attendance calculations and reports are not yet implemented.

## Stack

- React 19, TypeScript, Vite
- Supabase Auth + PostgreSQL + RLS
- React Router, Framer Motion, Lucide React
- Responsive CSS design system

## Setup

1. Install Node.js 20+.
2. Create a Supabase project.
3. Copy .env.example to .env.local.
4. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from Supabase Project Settings → API.
5. Run supabase/migrations/202701010001_initial_identity_and_rls.sql in the Supabase SQL Editor.
6. Enable email/password under Supabase Authentication → Providers.
7. Run npm install and then npm run dev.

For a production build, run npm run typecheck and npm run build.

## Security

The frontend uses only the anon/publishable key. Never expose the service-role key. New Auth users are assigned the student role by a database trigger; faculty access requires trusted administrator provisioning. RLS policies protect profile reads and no client profile-write policy is granted.

## Deployment

Deploy to Vercel or Netlify as a Vite app. Set the two VITE environment variables in the host project settings. Configure SPA fallback so routes resolve to index.html.

See PROJECT_HANDOVER.md for architecture, setup details, current limitations and the continuation plan.
