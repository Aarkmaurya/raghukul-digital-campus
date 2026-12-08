# Testing Strategy & Evidence Plan

**Status:** Draft  
**Date:** 2026-12-08

## 1. Testing principles

- Test business rules and authorization at API/database boundaries, not only in the browser.
- Use synthetic records by default.
- Do not use real student/parent/financial data in public GitHub issues, pull requests, screenshots or test fixtures.
- Keep source checks, automated tests, staging tests and real-device tests clearly distinguished.
- A green CI run does not prove school workflow acceptance or production security.

## 2. Test layers

### Static checks
- Formatting, linting, type checks and dependency review.
- Secret scanning.
- Schema/migration validation.
- Accessibility linting where supported.

### Unit tests
- Permission evaluation and scope rules.
- Fee calculations, balances and rounding.
- Attendance status and correction rules.
- Mark validation and grade calculations.
- Result state transitions.
- Notice visibility/expiry.
- Parent-child relationship checks.

### Integration tests
- Login, OTP and session revocation.
- Role-protected API routes.
- Teacher assignment scope.
- Parent linked-child access.
- Results approval/publication workflow.
- Payment webhook signature, idempotency and reconciliation.
- Audit event creation.

### End-to-end tests
- Manager, Coordinator, Principal, Fees Counter, Teacher, Student and Parent journeys.
- Shared-device parent/student account switching.
- Student class-group comment/report flow.
- Fee Counter collection, receipt and Manager-approved adjustment.
- Help & Support routing and limited Developer support.

### Accessibility and usability
- Keyboard-only operation.
- Screen-reader labels and announcements.
- Zoom/reflow and small mobile screens.
- Color contrast and visible focus.
- Reduced-motion preferences.
- Empty/loading/error/permission-denied states.

### Operational tests
- Backup restore.
- Session revocation after account disable.
- Payment webhook retries and duplicate events.
- Incident response and access revocation.
- Deployment rollback and database migration recovery.

## 3. Mandatory authorization test matrix

Run every relevant action with:
- authorized role and scope;
- correct role but wrong class/section;
- wrong role;
- expired/disabled session;
- changed target record identifier;
- parent with unlinked child;
- student targeting another student's record.

Expected outcome: unauthorized access is denied server-side, private data is not returned, and security-relevant events are logged safely.

## 4. Payment test cases

- Valid signed success webhook.
- Invalid signature.
- Delayed confirmation.
- Duplicate webhook delivery.
- Out-of-order status event.
- User closes browser before redirect.
- Screenshot-only payment claim.
- Amount/currency/reference mismatch.
- Refund requested but not approved.
- Refund approved but provider execution fails.

Expected outcome: only a verified, matching provider event updates the financial ledger; duplicate events do not duplicate credits.

## 5. Evidence and sign-off

For each test record:
- test ID and requirement;
- environment and build/version;
- synthetic test account/role;
- steps and expected result;
- actual result;
- screenshot/log reference with private data removed;
- tester and date;
- defect ID and retest result.

School sign-off must be recorded separately from developer test results.
