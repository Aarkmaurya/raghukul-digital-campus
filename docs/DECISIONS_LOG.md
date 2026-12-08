# Product Decisions Log

**Last updated:** 2026-12-08

This log separates previously agreed choices from proposed controls and unresolved questions. A prior planning choice is not automatically a formal school policy until the authorized representative confirms it.

## Confirmed planning choices

| ID | Date | Decision | Notes |
|---|---|---|---|
| DEC-001 | 2026-12-05 | Manager = Full Control | Subject to secure access and audit controls |
| DEC-002 | 2026-12-05 | Coordinator Option A = Full Academic Management | Teachers/classes/assignments/timetable/exam schedule; monitor attendance/homework/results; publish notices; fee summary only |
| DEC-003 | 2026-12-05 | Principal Option A = Approval Authority | Review marks; approve results/report cards before publication; fee summary only |
| DEC-004 | 2026-12-05 | Fees Counter = Standard Fees Management | Collection, cash entries, pending dues, online verification, receipts/reports; discount/refund requires Manager approval |
| DEC-005 | 2026-12-05 | Class Teacher limited to assigned class/section | Enforced by backend/database authorization |
| DEC-006 | 2026-12-05 | Student login = school-generated Student ID + password | School-controlled account creation |
| DEC-007 | 2026-12-06 | Parent login = registered mobile + password + OTP | Parent activation and child links require school verification |
| DEC-008 | 2026-12-06 | Shared-device parent/student sessions remain separate | Explicit switching/logout and isolated private data |
| DEC-009 | 2026-12-06 | Coordinator account management limited to Teachers, Students and Parents | Manager retains broader system authority |
| DEC-010 | 2026-12-06 | Developer support route is hidden and Developer-only authenticated | Server-side checks, audit logs, technical communication; no unrestricted private academic/financial/password access |
| DEC-011 | 2026-12-06 | Student class-group comments/replies allowed only in own assigned class | Basic moderation/reporting; exact teacher controls pending |
| DEC-012 | 2026-12-06 | Sunday weekly holiday by default | Other working days and special closures configurable by authorized Manager/Coordinator; Sunday exception requires explicit policy change |
| DEC-013 | 2026-12-06 | Public GitHub Pages prototype first | No real records, passwords, private documents or payment data |
| DEC-014 | 2026-12-06 | Custom domain deferred | Only after remaining project work and school approval |

## Proposed controls requiring approval

| ID | Proposal | Why |
|---|---|---|
| PROP-001 | MFA for privileged staff | Reduce account takeover risk |
| PROP-002 | Second-person approval for exceptional high-value financial operations | Separation of duties |
| PROP-003 | Teacher moderation controls for class-group comments | Student safeguarding and operational moderation |
| PROP-004 | Time-bound, purpose-limited Developer support elevation | Reduce unnecessary exposure to private records |
| PROP-005 | Parent/student access to attendance, homework, timetable, published results and fee receipts | Common product workflow; exact visibility must be school-approved |
| PROP-006 | In-app support ticketing and notification preferences | Improve support traceability |

## Pending formal approvals

- Coordinator approval of role matrix and first-release module scope.
- Principal/Management confirmation of results approval and correction rules.
- Manager confirmation of fee structure, adjustment/refund and reconciliation policies.
- School approval of privacy, guardian verification, data retention and safeguarding rules.
- Technology, hosting, payment provider and recurring-cost decisions.
- Production launch and custom-domain approval.

## Change history

| Version | Date | Change |
|---|---|---|
| 0.1.0-draft | 2026-12-08 | Initial product blueprint and meeting preparation |
