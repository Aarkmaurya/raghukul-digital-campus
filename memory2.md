# Raghukul Digital Campus — Memory 2
Date: 2026-12-08
Branch: docs/product-blueprint-phase-8
Base commit: 1fafb7018eabea47f1d47b716f42f13ada568f40

## Current project state
- Public prototype: https://aarkmaurya.github.io/raghukul-digital-campus/
- Repository: https://github.com/Aarkmaurya/raghukul-digital-campus
- Eight public pages: Home, About, Academics, Facilities, Admissions, Gallery, Notices, Contact.
- Current public site is static HTML/CSS/JS hosted on GitHub Pages.
- No login, backend, private dashboard, database, payments or real student data.
- Custom domain remains deferred until all work is complete and school approval is received.
- Latest verified GitHub Pages deployment run #48062319434 completed successfully for main commit a1901a9ba06c62f564ecf49c6449222168457772. The workflow stages only the eight public HTML pages plus css/, js/ and assets/ into the Pages artifact; planning docs and memory notes are excluded.

## Product blueprint prepared in this update
- Root PRD.md.
- docs/DASHBOARD_REQUIREMENTS.md.
- docs/ROLE_PERMISSION_MATRIX.md.
- docs/USER_FLOWS.md.
- docs/SYSTEM_ARCHITECTURE.md.
- docs/DATA_MODEL.md.
- docs/SECURITY_PRIVACY.md.
- docs/COORDINATOR_MEETING_CHECKLIST.md.
- docs/OPEN_QUESTIONS.md.
- docs/ACCEPTANCE_CRITERIA.md.
- docs/ROADMAP.md.
- docs/TEST_STRATEGY.md.
- docs/DECISIONS_LOG.md.
- docs/README.md.
- README.md links to the product planning package.

## Decisions preserved
- Manager: Full Control.
- Coordinator: Full Academic Management; manages teachers/classes/assignments/timetable/exam schedule; monitors attendance/homework/results; creates/publishes notices; manages Teachers/Students/Parents accounts; fees summary only.
- Principal: Approval Authority; reviews marks and approves results/report cards before publication; fees summary only; no payments/refunds/settings/user permissions.
- Fees Counter: Standard Fees Management; student basics/fee structure, collections, cash entries, pending dues, online-payment verification, receipts/reports; discount/refund requires Manager approval.
- Class Teacher: only assigned class/section, enforced server-side.
- Student: school-generated Student ID + password; own read-only academic dashboard; no editing official notes/attendance/marks/report cards.
- Parent: registered mobile + password + OTP; school-verified account and child links; separate sessions on shared devices.
- Coordinator account management limited to Teachers, Students and Parents.
- Student comments/replies allowed only in own assigned class group; basic moderation/reporting required, exact teacher controls pending.
- Developer: hidden route, Developer-only authentication, server-side checks and audit logs; technical communication/support only, no unrestricted private academic/financial/password access.
- Sunday weekly holiday by default; other working days and special closures configurable by authorized Manager/Coordinator; Sunday exception requires explicit policy change.

## Important status distinction
- Product blueprint is a draft for Coordinator/Management review, not implementation or production approval.
- Parent and Teacher dashboard details remain partly pending.
- Payment provider, fee policy, result correction/reopening, moderation actions, privacy/retention, hosting and operating costs remain pending.
- No real student/parent/staff/financial records should enter public GitHub Pages or public repository fixtures.
- Do not promise a delivery date or fixed price until requirements and operating costs are confirmed.
- User is a minor; parent/guardian must be involved in any contract, payment or legal commitment.

## Next steps
1. PR #16 is merged and its GitHub Pages deployment run #48062319434 succeeded. Documentation index and handoff status were then corrected in PR #17.
2. User presents public prototype and the Coordinator meeting checklist.
3. Record answers as Confirmed / Proposed / Pending.
4. Update PRD, role matrix, open questions and roadmap based on actual school decisions.
5. Only then prepare implementation architecture, scope estimate and proposal.
