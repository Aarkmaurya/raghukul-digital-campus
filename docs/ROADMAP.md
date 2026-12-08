# Product Roadmap & Delivery Gates

**Status:** Draft for Coordinator prioritization  
**Date:** 2026-12-08

This roadmap is intentionally capability-based. Timelines and prices must be estimated only after the school confirms workflows, data, integrations, hosting and support expectations.

## Phase 0 — Discovery and approval
- Coordinator/Management meeting.
- Confirm roles, modules, data owners and school policy.
- Confirm first pilot scope and acceptance criteria.
- Record decisions and unresolved questions.
- **Exit gate:** written scope and role approval.

## Phase 1 — Technical foundation
- Select backend, database, hosting and identity approach.
- Establish development/staging/production environments.
- Implement authentication, sessions, role/scope authorization and audit events.
- Create organization, academic year, classes, sections and user provisioning.
- **Exit gate:** security review and role-isolation tests pass.

## Phase 2 — Academic operations MVP
- Coordinator management of classes, teachers and assignments.
- Timetable/calendar with Sunday weekly holiday default.
- Teacher scoped dashboard.
- Attendance and correction workflow.
- Homework and class notices.
- **Exit gate:** Coordinator and teacher acceptance using synthetic/pilot-approved data.

## Phase 3 — Results and approvals
- Exam/assessment setup.
- Teacher marks entry and submission.
- Principal review/return/approval.
- Report-card generation and controlled publication.
- **Exit gate:** complete approval audit trail and no pre-approval publication path.

## Phase 4 — Student and Parent access
- Student ID login and personal read-only dashboard.
- Parent mobile/password/OTP login.
- Verified guardian-child linking.
- Separate sessions on shared devices.
- Parent/student visibility rules for attendance, homework, timetable, notices, results and fees.
- **Exit gate:** privacy and cross-account isolation tests pass.

## Phase 5 — Fees Counter
- Approved fee structures and student fee accounts.
- Cash collection and receipt numbering.
- Pending dues and reports.
- Payment provider integration and server-side verification.
- Manager-approved discounts/refunds.
- Settlement reconciliation and financial audit trail.
- **Exit gate:** payment integrity, reconciliation and financial-role tests pass.

## Phase 6 — Communication and support
- Class-group posts and student comments limited to own class.
- Reporting/moderation and teacher controls per approved policy.
- Help & Support and controlled Developer technical support.
- Notifications and delivery status.
- **Exit gate:** safeguarding/moderation policy and support ownership approved.

## Phase 7 — Pilot, training and launch
- Synthetic-data end-to-end tests.
- Authorized limited pilot, training and support.
- Accessibility, performance, security and privacy review.
- Backup restoration and incident-response exercise.
- Written school launch approval.
- **Exit gate:** signed production-readiness checklist.

## Separate public website release
The existing eight-page public website has its own content approval and production-readiness path. Custom domain and DNS remain deferred until the whole project is complete and the school approves production launch.

## Scope control

Any new feature, role, payment rule, data category or integration must be recorded as a change request with:
- problem and intended outcome;
- affected roles/data/workflows;
- privacy/security implications;
- dependencies and recurring costs;
- acceptance criteria;
- school approver and decision date.
