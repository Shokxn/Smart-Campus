# Smart Campus Room Availability Checker

A prototype web app for checking whether a campus room is available for a
requested time interval. It uses fictional sample data and a pure
availability-checking function. No booking is ever created, stored, or
modified — the app only reports whether a slot would be allowed.

## Rooms and sample data

The sample rooms are defined in `src/lib/sampleData.ts` and are fixed at
load time (there is no database):

| ID    | Name        | Building    | Capacity | Blocked | Existing bookings (minutes since midnight)        |
| ----- | ----------- | ----------- | -------: | ------- | ------------------------------------------------- |
| A101  | Room A101   | Building A  |       30 | No      | 600–660 (Intro to CS), 780–840 (Faculty Meeting)  |
| B202  | Room B202   | Building B  |       50 | No      | none                                              |
| C303  | Room C303   | Building C  |       20 | Yes     | none                                              |

Times are entered and stored as minutes since midnight (0–1440), where
`540` = 09:00, `600` = 10:00, etc.

## Acceptance criteria (AC1–AC6)

The availability logic lives in `src/lib/checkAvailability.ts` and is
covered by regression tests in `src/lib/checkAvailability.test.ts`.

- **AC1 — Interval bounds:** Start and end must be finite numbers with
  `0 <= start < end <= 1440`. Start must be strictly after the current
  time. Touching the day boundary at 1440 is allowed for `end`.
- **AC2 — Max duration:** A booking may be at most 120 minutes long.
  Exactly 120 minutes is allowed; 121 minutes is rejected.
- **AC3 — Blocked rooms:** If the selected room is marked `blocked`, no
  booking is allowed.
- **AC4 — No overlap:** A request must not overlap any existing booking.
  Touching endpoints are allowed (a request starting exactly when an
  existing booking ends, or ending exactly when one starts, is OK).
- **AC5 — No mutation:** Checking availability never mutates the room or
  its bookings array (verified by a regression test).
- **AC6 — Pure function, no persistence:** `checkAvailability` is a pure
  function with no side effects and no backend or storage writes. The UI
  reports availability only; it never creates a booking.

## Setup

```bash
npm install
```

## Commands

| Command               | Purpose                                          |
| --------------------- | ------------------------------------------------ |
| `npm test`            | Run the Vitest test suite once.                  |
| `npm run lint`        | Lint the project with ESLint.                    |
| `npm run typecheck`   | Type-check the source with `tsc --noEmit`.       |
| `npm run build`       | Build the production bundle with Vite.           |
