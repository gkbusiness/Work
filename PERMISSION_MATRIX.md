# WorkConnect — Permission Matrix

## Roles
worker, employer, support_moderator, platform_admin, platform_owner. Role assignment is server-controlled. UI selection never grants privileges.

| Capability | Worker | Employer | Support | Admin | Owner |
|---|---|---|---|---|---|
| Manage own profile | Yes | Yes | Own only | Own only | Own only |
| Browse published jobs | Yes | Yes | Support need | Yes | Yes |
| Apply to jobs | Yes | No | No | No | No |
| Manage own jobs | No | Yes | No | Permissioned | Permissioned |
| Review own-job applicants | No | Yes | No | Permissioned | Permissioned |
| Private worker data | Own only | Relevant applicants/hires, minimum | Assigned cases | Explicit permission | Explicit permission |
| Complaints | Submit own | Submit own | Assigned cases | Permissioned | Permissioned |
| Verify employer | No | No | Review recommendation | Permissioned decision | Oversight |
| Platform settings | No | No | No | Explicit permission | Controlled |
| Audit logs | No | No | Assigned scope | Permissioned | Controlled |

## Mandatory controls
1. Backend enforces every permission; hiding UI is not authorization.
2. Employers see only records related to their jobs, applications, hires or cases.
3. Support access is assigned and logged.
4. Admin privileges are granular, never unrestricted by default.
5. Owner access is controlled and audited.
6. Sensitive reads/writes are logged where appropriate.
7. Role changes require privileged server-side action and audit trail.
8. Exact addresses, identity documents and private contact details are not public.
