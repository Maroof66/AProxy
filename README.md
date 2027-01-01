# AProxy

**Smart Attendance. Complete Transparency.**

AProxy is a role-separated attendance management application for the Pharmacology Department. The project is being developed in staged, deployable modules. See [PROJECT_HANDOVER.md](PROJECT_HANDOVER.md) for current status and continuation instructions.

## Current milestone

Stage 1 foundation: React + TypeScript + Vite, Supabase Auth integration, role-aware routing, welcome screen, separate student/faculty sign-in entry points, theme preferences, and initial database security policies.

> No demo credentials or fake attendance records are included. Faculty access requires a provisioned faculty profile in Supabase.

## Quick start

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and anon/publishable key.
3. Run `npm install`.
4. Run `npm run dev`.

See [README.md](README.md) as the project evolves and the setup guide below for Supabase configuration.
