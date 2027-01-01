# AProxy — Project Handover

**Tagline:** Smart Attendance. Complete Transparency.  
**Department:** Pharmacology  
**Repository:** https://github.com/Maroof66/AProxy

## Current milestone: Stage 1 foundation

Implemented:
- React + TypeScript + Vite project scaffold.
- Responsive welcome screen with separate student and faculty access routes.
- Supabase email/password authentication client and persistent session handling.
- Database profile role is checked after login; portal selection does not grant permissions.
- New Auth registrations receive the student role through a database trigger. Client-supplied role metadata is ignored.
- Faculty/admin access requires a pre-provisioned profile role.
- Protected student and faculty route groups, logout and theme preference (light/dark/system).
- Initial profiles/batches schema and baseline RLS migration.
- No fake attendance figures or demo credentials.

Not yet implemented:
- Stage 2: student CSV import/management, subject/batch management, faculty assignment and complete academic-table RLS.
- Stage 3: flashcard, roll-number grid, manual attendance, verification, atomic save and audit history.
- Stage 4: student attendance dashboard, subject breakdown and projections.
- Stage 5: reports, exports, print and expanded settings.
- Stage 6: automated tests, security review, responsive QA and deployment validation.

Do not describe this repository as a complete attendance system yet.

## Architecture

- src/pages: route-level screens.
- src/components: reusable UI and route guards.
- src/contexts: authentication/session and theme state.
- src/lib: Supabase client.
- src/types: application/database types.
- src/styles: responsive design system.
- supabase/migrations: versioned SQL migrations.

## Local setup

1. Install Node.js 20 or later.
2. Clone this repository.
3. Copy .env.example to .env.local.
4. In Supabase, open Project Settings → API and copy the Project URL and anon/publishable key into the environment variables.
5. Run the SQL migration in Supabase SQL Editor.
6. Enable Email provider under Supabase Authentication → Providers.
7. Run npm install, then npm run dev.
8. Run npm run typecheck and npm run build before deploying.

Never put a Supabase service-role key in a VITE_ variable or frontend code.

## Faculty provisioning

Do not create a faculty self-registration form. Provision faculty Auth users through a trusted admin workflow, then assign the faculty role using a protected server-side/admin process. Ordinary browser clients have no profile write policy and cannot elevate their role.

## Security decisions

- Role selection on the welcome page is a requested portal only.
- Database profile role determines access.
- New Auth users are students by default, regardless of metadata.
- RLS is the security boundary; frontend route guards are only an additional layer.
- Student/faculty dashboard panels currently show honest placeholders, not fabricated attendance.
- Avoid inserting demo student records into production.

## Next development sequence

1. Add subjects, faculty_subjects, attendance_sessions, attendance_records and attendance_audit_logs with constraints/indexes.
2. Add assignment-aware RLS policies.
3. Build roster CSV import and management.
4. Implement atomic attendance submission via a Postgres RPC/transaction.
5. Add tests for role boundaries, duplicate sessions, attendance projections and manual roll validation.
6. Build three marking modes on a shared draft model, then student dashboard and reports.

## Environment

See .env.example. Never commit .env.local, passwords, access tokens or service-role credentials.
