# Product Acceptance Criteria

**Status:** Draft test plan baseline  
**Date:** 2026-12-08

These criteria are intended for automated tests and school acceptance. A screen mockup alone does not satisfy a criterion.

## 1. Identity and session

- [ ] Student can authenticate with a school-issued Student ID and password.
- [ ] Parent can authenticate with registered mobile, password and a valid OTP.
- [ ] Parent activation requires school verification.
- [ ] Parent sees only verified linked children.
- [ ] A parent and student can use separate sessions on the same device without sharing private cached content.
- [ ] Logout revokes the active session; protected APIs reject the revoked session.
- [ ] Rate limits apply to password and OTP attempts.
- [ ] Passwords and OTPs never appear in logs, analytics or database plaintext.

## 2. Role authorization

- [ ] Every API endpoint checks authenticated identity and server-side permissions.
- [ ] Changing a URL, record ID or request body cannot bypass role or record scope.
- [ ] Coordinator cannot perform fee collection, refunds, discounts or financial settings.
- [ ] Principal can approve results/report cards but cannot perform payment/refund/settings/user-permission operations.
- [ ] Fees Counter cannot view marks/results, teacher management or system/user settings.
- [ ] Fees Counter discount/refund operation remains pending until Manager approval.
- [ ] Teacher cannot access a class/section outside active assignment.
- [ ] Student cannot access another student's records.
- [ ] Parent cannot access an unlinked child.
- [ ] Developer support account cannot browse unrestricted private academic or financial records.

## 3. Academic workflows

- [ ] Sunday is treated as the default weekly holiday unless an explicitly approved policy change exists.
- [ ] Authorized Manager/Coordinator can configure other working days and special closures.
- [ ] Teacher attendance entry is limited to assigned class/section.
- [ ] Attendance corrections preserve actor, timestamp and reason.
- [ ] Homework is visible only to its intended class/section.
- [ ] Marks cannot be published before Principal approval.
- [ ] A returned result set cannot be published until corrected and re-submitted.
- [ ] Published report cards are visible only to the student and authorized linked guardians/roles.
- [ ] Post-publication correction preserves history and approval evidence.

## 4. Notices and class groups

- [ ] Notice publishing is limited to approved publishers.
- [ ] Expired/superseded notices follow the approved school policy.
- [ ] Student class-group access is restricted to their own assigned class.
- [ ] A student cannot view or comment on another class group's content by changing a URL/API request.
- [ ] Student cannot edit official notes, attendance, marks or report cards.
- [ ] Users can report content through an accessible report flow.
- [ ] Moderation actions are permissioned and audited.

## 5. Fees and payments

- [ ] Cash collection creates a uniquely referenced transaction and receipt.
- [ ] Duplicate collection/payment references are rejected or safely reconciled.
- [ ] Online payment remains pending until trusted server-side provider confirmation.
- [ ] Repeated webhook delivery does not double-credit a student fee account.
- [ ] Browser redirect, screenshot or client-side status cannot mark a payment successful.
- [ ] Receipt references the actual verified collection/payment.
- [ ] Refund/discount cannot change the ledger without a Manager decision.
- [ ] Financial reports are limited to the roles and scope approved by the school.
- [ ] Money calculations avoid binary floating-point errors.

## 6. Accessibility and usability

- [ ] Every interactive control has an accessible name.
- [ ] Form fields have persistent labels and appropriate autocomplete/input types.
- [ ] All actions are keyboard operable with visible focus.
- [ ] Destructive actions require confirmation or an undo path.
- [ ] Async success/error states are announced accessibly.
- [ ] Loading, empty, error and permission-denied states are designed.
- [ ] Long names/text and large tables do not break mobile layout.
- [ ] Zoom/reflow, reduced motion and contrast are tested.
- [ ] Date, time and currency use locale-aware formatting.

## 7. Operations and release

- [ ] CI runs unit, integration and authorization tests.
- [ ] Staging uses synthetic data.
- [ ] Backup restoration has been tested.
- [ ] Monitoring and incident escalation are configured.
- [ ] Secret scanning and dependency review are completed.
- [ ] Privacy notice, retention and consent rules are approved.
- [ ] Staff training and account offboarding procedures exist.
- [ ] Coordinator and Management provide written acceptance before production.
