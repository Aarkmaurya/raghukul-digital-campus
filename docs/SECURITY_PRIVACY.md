# Security, Privacy & Student Safeguarding Requirements

**Status:** Draft baseline for school review  
**Date:** 2026-12-08

## 1. Scope boundary

The current GitHub Pages site is public and static. It must not contain login functionality, private dashboards, student/staff/parent records, fee data or credentials. The future private application requires a separate secure backend and hosting environment.

## 2. Identity and sessions

- Individual accounts; no shared staff credentials.
- School-controlled provisioning, verification, suspension and offboarding.
- Student login: school-generated Student ID + password.
- Parent login: registered mobile + password + OTP.
- Parent-child relationship verified against official school records.
- Separate parent and student sessions on shared devices, with explicit switch/logout and cache isolation.
- Secure password hashing; never store plaintext or reversible passwords.
- Short-lived, single-use OTPs; rate limits and abuse monitoring.
- Secure, HTTP-only, same-site session cookies where applicable; session rotation and revocation.
- MFA for privileged staff accounts should be evaluated and approved.
- Password reset and lost-phone recovery need a documented identity-verification process.

## 3. Authorization and isolation

- Deny by default and check permissions on every server-side request.
- Enforce school, academic year, class, section, subject and student/guardian relationship scope.
- Do not rely on hidden URLs, disabled buttons or client-side role flags.
- Test direct API calls and modified record identifiers.
- Teacher scope must be based on active assignments.
- Student scope must be own record only.
- Parent scope must be verified linked children only.
- Fees Counter, Coordinator and Principal financial restrictions must be enforced at API and data layers.
- Developer support access must be technical, purpose-limited, time-bound where elevated and audited.

## 4. Payment and financial security

- Use an approved payment provider; selection pending.
- Keep provider secrets server-side in a managed secret store.
- Verify signed provider webhooks/server-to-server status before marking a payment successful.
- Use unique order references, idempotency and reconciliation.
- Never accept screenshots, client-side redirects or user claims as payment proof.
- Never store UPI PINs, card security codes, bank passwords or full payment credentials.
- Discounts/refunds require Manager approval and a recorded reason.
- Restrict fee exports and audit all collection, adjustment, refund and receipt operations.

## 5. Student safety and communication

- Class-group content is private to the assigned class/section.
- Students may comment/reply only in their own class group.
- Students cannot edit official notes, attendance, marks or report cards.
- Add report/flag capability and a school-owned moderation queue.
- Teacher comment management is a proposed control; define the exact actions and escalation with the Coordinator.
- Define acceptable-use rules, response hours and emergency escalation outside the platform.
- Do not enable open public messaging or cross-class direct messaging without a separate safeguarding review.
- Establish parent/guardian visibility and staff communication boundaries before launch.

## 6. Data protection

- Publish a school-approved privacy notice before collecting personal data.
- Define data controller/owner, processors, purpose, lawful basis, retention and user rights with school management and qualified local guidance.
- Collect minimum necessary data.
- Restrict exports and redact/mask data in support tools.
- Encrypt data in transit and at rest.
- Keep production data out of public repositories, demo screenshots and development logs.
- Use synthetic data in GitHub issues, PRs, test fixtures and screenshots.
- Private files must use authorization checks and short-lived access links.
- Identifiable student photos on the public website require documented school approval and required parent/guardian permissions.

## 7. Audit and monitoring

Audit at minimum:
- Login success/failure, session creation/revocation and account disable/reset.
- Role, class/section and guardian-link changes.
- Attendance, marks, result submission, approval and publication.
- Notice publication and removal.
- Fee collection, reconciliation, receipt issuance, adjustments and refunds.
- Data export, bulk access, support access and administrative changes.

Audit records should include actor, action, target, timestamp, outcome and reason where appropriate. Never record passwords, OTPs, session tokens or payment secrets.

## 8. Secure development and operations

- Secret scanning and dependency review.
- Code review and protected release process.
- Security tests for authorization boundaries and insecure direct-object references.
- Database migrations reviewed and tested.
- Backups with documented restoration tests.
- Incident response owner and escalation process.
- Access review and key rotation.
- Vulnerability reporting channel.
- Staging environment with synthetic data.
- Logging and monitoring with privacy-preserving redaction.

## 9. Release blockers

Production must not launch until the school has approved:
- Data inventory, privacy notice, retention and consent approach.
- Role/permission matrix and parent-child verification.
- Payment provider and financial approval workflows.
- Class-group moderation and safeguarding rules.
- Hosting/data handling terms and access ownership.
- Backup, restore, incident response and support ownership.
- Security test results and remediation of high-severity findings.
