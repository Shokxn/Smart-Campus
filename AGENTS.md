## Project
Smart Campus Room Availability Checker. One-page prototype, fictional data only.
Sample rooms: A101 (bookings 600-660, 780-840), B202 (none), C303 (blocked).

## Constraints
- No backend, database, login, booking creation, analytics or external APIs.
- No secrets, no real personal data, no external deployments.
- Do not use or add @supabase/supabase-js.

## Acceptance contract (preserve AC1-AC6)
AC1: accept only 0 <= start < end <= 1440 and start after current time.
AC2: reject bookings longer than 120 minutes.
AC3: reject when the room is blocked.
AC4: reject overlap with an existing booking; touching endpoints are allowed.
AC5: show Available/Unavailable with a reason; never mutate booking data.
AC6: usable on desktop and mobile with clear validation feedback.

## Engineering rules
Prefer pure functions and minimal changes; at most 2 justified patterns.
Do not mutate booking fixtures.

## Safe commands
npm test, npm run lint, npm run typecheck, npm run build

## Forbidden
Deploying or publishing; adding dependencies without approval;
deleting or weakening tests; refactoring outside the task scope.

## Verification and review gate
Run tests before proposing acceptance; add focused regression tests.
Report changed files, rationale and test output. A human reviews the diff
before any merge.