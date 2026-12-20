# WorkConnect — Product Architecture

## Architecture
Begin with a modular monolith and one authoritative backend. Avoid premature microservices.

## Proposed stack
- Web: React, TypeScript, Vite.
- UI: reusable components and centralized CSS tokens.
- Backend candidate: Supabase Auth, PostgreSQL, Storage and server-side functions.
- Android later: React Native + Expo + TypeScript.
- PWA: installability and safe public/static caching.

Provider selection remains provisional until free-tier quotas, availability, terms, security, data handling and replacement paths are reviewed. No paid service without owner approval.

## Modules
Authentication; profiles/skills; jobs/discovery; applications/shortlists; offers/hiring; messaging/notifications; verification/moderation; attendance/wages; complaints/support; administration/audit; analytics/reports; future billing.

## Boundaries
Public pages must not receive private records. UI route guards are not security controls. Backend authorization is authoritative.

## API principles
Server-side validation, stable IDs, explicit lifecycle states, idempotent state changes where practical, safe structured errors, pagination, approximate public location and audit of sensitive administration. Never trust client-submitted roles.

## Environments and deployment
Separate local, preview and production configuration. Secrets belong in environment variables/provider secret storage; commit placeholders only. GitHub Pages can host static frontend only, not database, secrets or secure server functions. Backend requires separate hosting. Verify deployment from the real URL.
