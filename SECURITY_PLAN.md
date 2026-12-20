# WorkConnect — Security and Privacy Plan

## Threats
Account takeover, fake jobs, impersonation, harassment, unauthorized access, document exposure, spam, fraudulent wage records and privileged-user misuse.

## Required controls
Secure provider-managed authentication; server-side authorization; PostgreSQL RLS; default-deny policies; input validation/output encoding; rate limits for OTP/login/messaging/applications/job creation; private storage and short-lived signed URLs; no secrets in frontend/Git; audit logs; account recovery/deletion/export; backups and restore test; non-enumerating error messages.

## Identity and verification
OTP verifies control of a phone number only, not government identity. Do not require Aadhaar by default. Any future identity check needs lawful purpose, provider review, consent, data minimization and retention controls.

## Worker safety
Initial eligibility is 18+. Require wage, payment frequency, location, hours/conditions and duration disclosure. Provide reporting, blocking and complaint tracking. SOS must not claim emergency-service contact without a real tested integration.

## Privacy
Use approximate public location. Keep exact address and documents private. Minimize data and define purpose, access, retention and deletion.

## Release gates
No pilot until RLS negative tests, cross-account access tests, private file tests, role escalation tests, abuse controls and backup/restore expectations are documented and passed.
