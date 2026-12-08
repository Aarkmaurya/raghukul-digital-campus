# Proposed System Architecture

**Status:** Architecture direction only — technology selection pending  
**Date:** 2026-12-08

## 1. Current system vs future system

### Current public website
- Static HTML/CSS/JavaScript.
- Hosted through GitHub Pages.
- Eight public pages and public assets.
- No login, backend, database, private dashboard, form processing or payment integration.
- Repository documentation is excluded from the Pages deployment artifact.

### Future private campus application
Must be designed and deployed separately from the static public website. A private dashboard cannot be secured by placing it under a hidden path in a public GitHub Pages site.

## 2. Logical components

```text
Public visitors
    |
    v
Static public website (GitHub Pages)
    |
    +---- public, approved school content only

Authenticated users
    |
    v
Private web application (separate protected hosting)
    |
    v
Authentication + session service
    |
    v
API gateway / server-side authorization
    |
    +---- Role and scope policy service
    +---- Academic module
    +---- Timetable / attendance / homework
    +---- Results and approval workflow
    +---- Notices / class groups / moderation
    +---- Fees ledger / receipts / reconciliation
    +---- Help & Support / technical support
    +---- Audit event service
    |
    v
Database + private file storage + backup/restore
    |
    +---- Payment provider (server-to-server verification)
    +---- Approved notification provider
```

## 3. Architecture principles

- Keep public content and private school records on separate delivery boundaries.
- Keep authorization in trusted server-side code, not browser JavaScript.
- Every request is authenticated and checked for role, school, class/section, academic year and record ownership.
- Use a modular monolith initially unless scale or operational evidence justifies service separation; avoid premature microservices.
- Use transactions for fee ledger updates, mark submissions, approvals and other multi-step writes.
- Use idempotency keys for payment callbacks and retryable operations.
- Store files in private object storage with expiring, permission-checked access URLs.
- Keep secrets in a managed secret store/environment, never in source code or browser bundles.
- Use a staging environment with synthetic data separate from production.
- Record structured audit events without logging passwords, OTPs, tokens or payment secrets.

## 4. Suggested domain modules

1. Identity & access
2. School organization and academic year
3. People, guardians and verified relationships
4. Classes, sections and teacher assignments
5. Timetable and calendar
6. Attendance
7. Homework and submissions
8. Exams, marks, approvals and report cards
9. Notices and class-group communication
10. Fee plans, fee ledger, payment reconciliation and receipts
11. Help & Support
12. Audit, notifications, reports and administration

## 5. Data ownership boundaries

- Coordinator owns operational academic configuration within delegated authority.
- Principal owns the results/report-card approval decision.
- Fees Counter owns routine collection and reconciliation operations within approved fee policy.
- Manager owns system and financial authority, including discount/refund approvals.
- Teachers operate only within assigned classes/subjects.
- Students and parents are read-only consumers of approved personal/linked information, except permitted class-group participation.
- Developer support access is limited to technical diagnostics and approved maintenance tasks.

These are product-level ownership boundaries; the school must nominate named operational owners and backups.

## 6. Environments and release controls

- Local development: synthetic fixtures only.
- CI: lint, type/static checks, unit tests, authorization tests and migration validation.
- Staging: synthetic or anonymized data, role-by-role acceptance tests.
- Production: only after written school approval, privacy/security checks, backup verification, support ownership and rollback plan.
- Database schema changes must be versioned migrations with a reviewed rollback/forward-recovery plan.
- Production access must use individual accounts, MFA where supported and least privilege.

## 7. Technology choices still open

Do not select a stack solely for convenience. Evaluate:
- Team skills and maintainability.
- Hosting/data residency and contractual terms.
- Authentication and guardian verification requirements.
- Database backup/restore and audit support.
- Payment provider availability, fees, webhook verification and reconciliation.
- Accessibility, mobile performance and localization.
- Total recurring cost and support ownership.

Backend framework, database, hosting vendor, authentication provider, notification channel and payment gateway are not yet approved.

## 8. Operational requirements

- Monitoring for availability, errors, failed jobs and payment webhook failures.
- Backups with tested restoration, not merely scheduled backup jobs.
- Incident response contact and escalation path.
- Key/secret rotation and access revocation process.
- Data retention/deletion and correction procedures.
- Change log and release notes for staff.
- Staff onboarding and offboarding checklist.
