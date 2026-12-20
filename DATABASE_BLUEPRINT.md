# WorkConnect — Database Blueprint

## Principles
PostgreSQL, UUID primary keys, timestamps, foreign keys, constraints, indexes and Row-Level Security. Private documents belong in non-public storage. Never expose exact home addresses or identity documents in public views.

## Entity catalogue
| Table | Purpose |
|---|---|
| users | Auth-linked account metadata |
| roles, permissions, user_roles, role_permissions | Authorization model |
| worker_profiles, employer_profiles | Role-specific profiles |
| skill_categories, worker_skills | Occupation taxonomy and skills |
| worker_certificates, worker_portfolios | Evidence and portfolio |
| worker_availability, worker_locations | Availability and preferred/approximate location |
| jobs, job_requirements, job_locations | Job posts and requirements |
| job_applications, shortlisted_candidates | Application lifecycle |
| job_offers, hires, work_agreements | Offer, hiring and accepted terms |
| conversations, messages, notifications | Private communication |
| reviews | Moderated feedback |
| attendance_records, wage_records | Authorized work and wage records |
| invoices | Employer billing records |
| support_tickets, complaints | Support and safety reports |
| verification_records | Evidence and decision metadata |
| referrals, subscriptions | Future growth/billing |
| audit_logs | Sensitive action history |

## Common fields
Use UUID primary keys, created_at timestamps and updated_at where applicable. Define lifecycle states and allowed transitions.

## Constraints
- Job wage is non-negative; payment frequency explicit.
- Publishing requires occupation, worker quantity, location, wage/frequency, duration disclosure and working conditions.
- Prevent duplicate active worker/job applications.
- Offers and hires must reference the correct application and employer-owned job.
- Wage/attendance writes are authorized and auditable.
- Verification changes require privileged evidence review.
- Never store passwords or OTP values in app tables.

## Indexes
Index foreign keys, job status, occupation, approximate location, publication date, application status, ownership and unread notifications. Add geospatial indexes after location representation is chosen.

## RLS baseline
Default deny. Workers manage their permitted profile fields and own applications. Employers manage their own profile/jobs and applications to their jobs. Conversation participants see only their conversations. Admin access is explicit and permission-scoped. Test using separate identities.

## Retention
Define retention for messages, documents, complaints, audit records and deleted accounts. Provide export/deletion workflows subject to lawful retention. This is a logical blueprint, not an applied SQL migration.
