# WorkConnect — Test Strategy

## Layers
Unit; integration; authentication/session; authorization/RLS; API contracts; worker/employer end-to-end; responsive/browser; Hindi/English; accessibility/keyboard; performance/low-bandwidth; offline/interruption/retry; regression/security.

## Mandatory negative tests
- Worker cannot invoke employer-only actions.
- Employer A cannot read Employer B private data.
- Unauthenticated users cannot read protected records.
- Client cannot grant itself a role.
- User cannot alter another user's wage/attendance records.
- Unverified employer cannot show verified badge.
- Private documents cannot be fetched publicly.
- Worker exact address is not exposed publicly.
- Client cannot forge application state.
- Support cannot access unassigned cases.

## Evidence
A test passes only with reproducible result, environment, date/build reference and test ID. Screenshots alone do not prove backend authorization.

## Release criteria
No critical security issue; core workflows pass; RLS/role negative tests pass; mobile/Hindi/accessibility checks complete; backup and restore expectations documented; known limitations published.
