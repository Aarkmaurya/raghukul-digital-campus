# Raghukul Digital Campus — Product Requirements Document (PRD)

**Version:** 0.1.0-draft  
**Prepared:** 2026-12-08  
**Status:** Draft for Coordinator/Management discovery — not an implementation approval  
**Product:** Raghukul Digital Campus  
**Current delivery:** Public GitHub Pages website prototype  
**Future product:** Secure, role-based school information and management platform

## 1. Executive summary

Raghukul Digital Campus is planned as a connected school platform with two distinct surfaces:

1. **Public website:** the existing eight-page, mobile-first information site.
2. **Private campus application:** a future authenticated system for Manager, Coordinator, Principal, Fees Counter, Teachers, Students, Parents and a restricted Developer support role.

The private application is not present in the current GitHub Pages website. It requires an approved backend, database, authentication, hosting, privacy controls and operational ownership. GitHub Pages must remain a static public prototype; it must never be used to store or simulate real student records, passwords, financial records or private dashboards.

This document records agreed role boundaries and product direction, while clearly marking unresolved school-policy and technical choices for the Coordinator meeting.

## 2. Product goals

- Give each authorized role a clear dashboard with only the information and actions needed for that role.
- Reduce manual coordination around attendance, homework, timetable, notices, results and fee records.
- Keep academic approval and fee authorization under the correct school authority.
- Let parents access only their verified linked children; let students access only their own account.
- Make class-group communication useful while restricting students to their own assigned class group.
- Provide reliable receipts and payment reconciliation without treating screenshots or client-side claims as proof of payment.
- Maintain audit trails for sensitive actions and make access revocable.
- Deliver a usable, accessible, mobile-first interface with consistent design and clear empty/loading/error states.

## 3. Non-goals for the current prototype

- No login, password fields, mock authentication, private dashboard routes or fake account data on GitHub Pages.
- No real student, parent, staff, marks, attendance, medical, contact or fee records.
- No payment collection, payment gateway integration or receipt generation on the public prototype.
- No claim that a static page is secure because its URL is hidden.
- No custom domain or production launch until the project is otherwise complete and school approval is received.
- No invented school facts, admission rules, fees, affiliations, contact details or facilities.

## 4. User roles and agreed direction

| Role | Agreed responsibility boundary |
|---|---|
| Manager | Full Control over the campus system, subject to authentication, audit logging and safety controls |
| Coordinator | Full Academic Management; may manage teachers, students and parents accounts; may view fee summaries but not operate payments/refunds or financial settings |
| Principal | Approval Authority for marks, results and report cards before publication; fee summary view only |
| Fees Counter | Standard Fees Management: collection, cash entries, pending dues, online-payment verification, receipts and fee reports; discounts/refunds require Manager approval |
| Class Teacher | Access limited to assigned class/section; enforce this in backend/database authorization, not only in the UI |
| Student | Personal, read-only academic dashboard; may interact in own class group under approved moderation rules |
| Parent | Account tied to verified school records and only to verified linked children; exact dashboard feature scope requires Coordinator confirmation |
| Developer | Separate hidden-route, Developer-only authenticated technical dashboard; server-side role checks and audited technical actions; no unrestricted private academic/financial/password access |

A hidden URL is not an authorization mechanism. Every private route and data operation must check identity, role, scope and permission on the server.

## 5. Authentication and account lifecycle

### Agreed login direction
- Student: school-generated Student ID + password.
- Parent: registered mobile number + password + OTP.
- Manager, Coordinator, Principal, Fees Counter and Teachers: school-issued credentials; exact credential format and recovery policy remain to be confirmed.
- Accounts are school-controlled. Staff/student accounts are created through authorized school processes. Parent activation follows school verification.
- Parent-child linking must be verified against school records. A parent sees only linked children.
- Shared-device sessions must remain separate. A student may open their own Student ID dashboard on a parent's phone without inheriting the parent's private session. Provide explicit account switching and logout, and isolate session data.

### Security requirements
- Store password hashes using a modern password-hashing algorithm; never store readable passwords.
- Use secure session cookies or equivalent server-managed sessions, session rotation and expiry.
- Rate-limit login and OTP attempts; use short-lived, single-use OTPs.
- Do not reveal whether a Student ID/mobile number exists in public error messages.
- Provide account disable/revoke and password reset processes controlled by authorized school staff.
- Define guardian consent and age-appropriate student account policy with school management before launch.

## 6. Functional scope

### 6.1 Public website
Existing pages: Home, About Us, Academics, Facilities, Admissions, Gallery, Notices and Contact. Official facts and assets remain placeholders until verified and approved.

### 6.2 Private dashboards
- Role-aware home dashboard with tasks, summaries and notifications appropriate to the role.
- Academic operations: classes, sections, teacher assignments, timetable, examination schedule, attendance, homework and results.
- Approval workflow: teachers submit marks; Principal reviews and approves results/report cards before publication.
- Communication: notices and class-group posts; students may comment/reply only in their own assigned class group. Basic reporting/moderation is required. Teacher comment management is a proposed control to confirm with the school.
- Fees: student fee structure, collections, cash entries, pending dues, server-verified online payments, receipts and reports.
- Support: Help & Support available across the application; technical support conversations are limited, permissioned and logged.

### 6.3 Fees and payment integrity
- A payment is successful only after trusted server-side confirmation from the payment provider.
- Never mark a payment successful from a browser redirect, user-submitted screenshot or client-side status alone.
- Fees Counter may reconcile verified payments and issue receipts.
- Discounts/refunds require Manager approval; exact approval and accounting process must be confirmed.
- Payment provider, settlement process, refund workflow, receipt numbering, tax/accounting requirements and fee schedule ownership are open decisions.
- Do not store card numbers, UPI PINs, bank passwords or payment-provider secrets in the application database.

## 7. Academic policy constraints already discussed

- Coordinator can configure regular working days; Sunday is a weekly holiday by default and should not be selectable as a regular working day unless the school explicitly approves a future policy change.
- Other working days (for example Monday–Saturday) and holidays/special closures may be configured by authorized Manager/Coordinator roles.
- Students cannot edit official notes, attendance, marks or report cards.
- Students may reply/comment on teacher class-group posts and ask questions, scoped to their own assigned class group. Cross-class access must be prevented.
- Student comments require basic moderation/reporting. Teacher management of comments is proposed and awaits exact school moderation policy.

## 8. Quality attributes / non-functional requirements

- **Security:** server-side authorization, least privilege, secure sessions, encrypted transport, audit logs, secure secret management and tested backups.
- **Privacy:** data minimization, role-scoped records, approved retention/deletion rules, parent/guardian controls and no public exposure of private records.
- **Reliability:** validated writes, idempotent payment webhooks, backups and documented recovery.
- **Accessibility:** semantic controls, labels, keyboard operation, visible focus, sufficient contrast, zoom/reflow and reduced-motion support.
- **Usability:** mobile-first layouts, plain-language errors, clear status feedback and safe destructive-action confirmation.
- **Performance:** pagination for large tables, optimized assets and measured performance on representative low-end Android devices.
- **Localization:** school-approved language support; date/time and currency formatting must use locale-aware formatting.
- **Auditability:** sensitive changes record actor, action, target, timestamp, result and reason where appropriate; do not log passwords, OTPs or payment secrets.

## 9. Release strategy

1. **Discovery and approval:** Coordinator/Management validates roles, school policy, workflows, data ownership and legal/privacy requirements.
2. **Product specification:** resolve open questions and baseline requirements.
3. **Architecture and security design:** choose backend, database, hosting, identity/session design and payment provider.
4. **Foundation:** authentication, role/permission enforcement, audit events, organization/class structure and secure deployment.
5. **Academic MVP:** staff/student/parent accounts, class assignments, timetable, attendance, homework, notices and controlled results approval.
6. **Fees MVP:** fee plans, collection records, reconciliation, receipts and approval-controlled adjustments.
7. **Communication and support:** class groups, moderation, Help & Support and Developer support controls.
8. **Pilot and launch:** test with synthetic data first; then school-authorized pilot under documented approval, training, backup and incident processes.
9. **Public website release:** separately approve public content, privacy and domain.

No phase should be considered complete merely because screens exist. Each needs working backend rules, tests, operational ownership and acceptance evidence.

## 10. Success measures — to be baselined with the school

- Percentage of active accounts successfully onboarded without support intervention.
- Attendance and homework workflow completion rates.
- Time from marks submission to Principal decision and publication.
- Fee collection reconciliation accuracy and unresolved-payment count.
- Receipt delivery success.
- Support request resolution time.
- Access-control test pass rate and number of unauthorized-access incidents.
- Parent/student satisfaction and staff adoption.

Targets and measurement periods must be approved; do not invent targets before collecting a baseline.

## 11. Open decisions

See `docs/OPEN_QUESTIONS.md` and `docs/COORDINATOR_MEETING_CHECKLIST.md`. The most important are:
- Which classes/sections and school calendar rules are in scope?
- Who creates and approves each category of data?
- Exact Parent and Teacher dashboard permissions.
- Marks editing windows, result approval and correction/reopening policy.
- Fee structure, discounts/refunds, online provider and reconciliation ownership.
- Notice publishing authority and class-group moderation process.
- Data retention, consent, privacy notice, incident response and backup ownership.
- Backend, hosting, support and ongoing operating budget.

## 12. Approval

This PRD is a planning draft, not a school-approved specification or production authorization.

| Approval | Name/role | Status | Date |
|---|---|---|---|
| Product direction | Project owner | Draft prepared | 2026-12-08 |
| School workflow | Coordinator | Pending meeting | |
| Policy and authority | Management/Principal | Pending | |
| Privacy and operational readiness | Authorized school representative | Pending | |
