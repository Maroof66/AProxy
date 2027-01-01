# AProxy Project Manifest

Last updated: 2027-01-01

## Repository
- Owner/repository: Maroof66/AProxy
- Default branch: main
- Product: AProxy — Smart Attendance. Complete Transparency.
- Initial department: Pharmacology

## Stage tracking

| Stage | Scope | Status |
|---|---|---|
| 1 | Architecture, design foundation, welcome screen, auth client, role segregation, theme | Foundation committed; requires Supabase setup and verification |
| 2 | Student roster, CSV import, subjects, batches, faculty assignment, RLS | Pending |
| 3 | Flashcard/grid/manual attendance, verification, atomic save, audit history | Pending |
| 4 | Student dashboard, subject attendance, projections, notifications | Pending |
| 5 | Reports, filters, CSV export, print, settings | Pending |
| 6 | Automated tests, security validation, responsive QA, deployment | Pending |

## Key files

- src/App.tsx — route composition.
- src/contexts/AuthContext.tsx — Supabase session/profile state.
- src/contexts/ThemeContext.tsx — persistent theme preference.
- src/lib/supabase.ts — browser-safe Supabase client.
- src/pages/Welcome.tsx — student/faculty entry screen.
- src/pages/Login.tsx — email/password login and database role check.
- src/components/ProtectedRoute.tsx — client-side route guard.
- supabase/migrations/202701010001_initial_identity_and_rls.sql — initial identity schema and RLS.
- PROJECT_HANDOVER.md — architecture, setup and continuation guide.

## Known limitations

- This is not yet a complete attendance management system.
- Student and faculty home screens are placeholders; no attendance records or sample figures are displayed.
- Supabase environment variables and migration must be configured by the project owner.
- Faculty provisioning is intentionally not exposed to public signup.
- Academic tables and assignment-aware RLS are not yet present.
- Build/test commands have not been executed in this remote commit workflow.

## Definition of next milestone

Stage 2 should add relational academic tables and complete RLS before any attendance write UI is built. Do not implement attendance persistence until faculty assignment and batch authorization are enforced in the database.
