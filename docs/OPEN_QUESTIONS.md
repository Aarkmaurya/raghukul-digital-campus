# Open Questions & Decision Register

**Status:** Active discovery list  
**Date:** 2026-12-08

Use the labels:
- **Agreed direction:** discussed and selected, but formal school sign-off may still be required.
- **Proposed:** a recommended control or workflow not yet approved.
- **Pending:** must be answered by Coordinator/Management before implementation.

## A. Governance and ownership

| ID | Question | Status | Needed from |
|---|---|---|---|
| GOV-01 | Who is final product owner and who approves production launch? | Pending | Management |
| GOV-02 | Who may create/revoke Manager accounts? | Pending | Management |
| GOV-03 | Which Manager actions need dual approval? | Proposed | Management |
| GOV-04 | Who owns day-to-day support and staff training? | Pending | Coordinator/Management |
| GOV-05 | What is the approved first-release scope? | Pending | Coordinator |

## B. Roles and authentication

| ID | Question | Status | Needed from |
|---|---|---|---|
| IAM-01 | Confirm Student ID + password login. | Agreed direction | Coordinator |
| IAM-02 | Confirm Parent registered mobile + password + OTP login. | Agreed direction | Coordinator |
| IAM-03 | What credential/MFA/recovery policy applies to staff roles? | Pending | Management |
| IAM-04 | What official records and checks verify a parent/guardian? | Pending | School office |
| IAM-05 | Can a student have multiple guardians and can a guardian link multiple children? | Pending | Coordinator |
| IAM-06 | Who can issue/reset student and staff credentials? | Pending | Coordinator |
| IAM-07 | Confirm separate parent/student sessions and explicit account switching on shared devices. | Agreed direction | Coordinator |

## C. Academic operations

| ID | Question | Status | Needed from |
|---|---|---|---|
| ACA-01 | Which classes, sections and subjects are active? | Pending | Coordinator |
| ACA-02 | What is the academic-year and student-promotion process? | Pending | Coordinator |
| ACA-03 | Confirm Sunday is a fixed weekly holiday by default; who may approve a policy exception? | Agreed direction; confirm | Coordinator/Management |
| ACA-04 | Which other weekdays are working days and how are special closures configured? | Pending | Coordinator |
| ACA-05 | Which attendance statuses and correction windows are used? | Pending | Coordinator |
| ACA-06 | Which homework submission/attachment types are required? | Pending | Teachers/Coordinator |
| ACA-07 | What exams, grades, marks limits and calculation rules apply? | Pending | Coordinator/Principal |
| ACA-08 | Can Principal return marks for correction, reopen results or approve changes after publication? | Pending | Principal |
| ACA-09 | Who can publish approved results/report cards and notify families? | Pending | Principal/Coordinator |

## D. Class groups and notices

| ID | Question | Status | Needed from |
|---|---|---|---|
| COM-01 | Confirm student comments/replies only in own assigned class group. | Agreed direction | Coordinator |
| COM-02 | What moderation actions can teachers take? | Proposed | Coordinator |
| COM-03 | Who handles reports/escalations and what is the response process? | Pending | Management |
| COM-04 | Can parents view class-group posts? | Pending | Coordinator |
| COM-05 | Which roles may publish school-wide/class-only notices? | Partly agreed | Coordinator |
| COM-06 | What expiry and archive policy applies to notices? | Pending | Coordinator |

## E. Fees and payment

| ID | Question | Status | Needed from |
|---|---|---|---|
| FEE-01 | What are the fee heads and class-wise fee plans? | Pending | Fees office/Manager |
| FEE-02 | Are fees annual, monthly, term-wise or installment-based? | Pending | Manager |
| FEE-03 | Are partial payments, late fees and concessions supported? | Pending | Manager |
| FEE-04 | Confirm Fees Counter Standard workflow and Manager approval for discounts/refunds. | Agreed direction | Manager |
| FEE-05 | Which payment provider is used or preferred? | Pending | Management |
| FEE-06 | Who reconciles provider settlements and failed/pending transactions? | Pending | Fees office |
| FEE-07 | What receipt numbering, cancellation and reissue rules apply? | Pending | Fees office |
| FEE-08 | Which fee fields may Parents/Students view? | Pending | Coordinator/Manager |
| FEE-09 | What reports and exports are required, and by whom? | Pending | Manager |

## F. Parent and student experience

| ID | Question | Status | Needed from |
|---|---|---|---|
| UX-01 | Which academic information is visible to students? | Partly agreed: personal read-only dashboard | Coordinator |
| UX-02 | Which information/actions are available to parents for linked children? | Pending | Coordinator |
| UX-03 | Are leave requests, absence notes or parent acknowledgements needed? | Pending | Coordinator |
| UX-04 | Which languages are required for dashboards and notices? | Pending | Coordinator |
| UX-05 | What notification channels are acceptable? | Pending | Management |

## G. Security, privacy and operations

| ID | Question | Status | Needed from |
|---|---|---|---|
| SEC-01 | What privacy notice, consent and retention rules apply? | Pending | Management |
| SEC-02 | Who is responsible for incident response and parent communication? | Pending | Management |
| SEC-03 | What hosting/data-processing requirements apply? | Pending | Management |
| SEC-04 | What backup frequency and recovery targets are needed? | Pending | Management |
| SEC-05 | Which technical support diagnostics may Developer view? | Pending | Management |
| SEC-06 | Who approves exceptional, time-bound production support access? | Pending | Management |
| SEC-07 | What accessibility and low-connectivity requirements should be acceptance gates? | Pending | Coordinator |

## H. Delivery and budget

| ID | Question | Status | Needed from |
|---|---|---|---|
| DEL-01 | What is the first pilot module set? | Pending | Coordinator |
| DEL-02 | Which devices/browsers are used by staff and families? | Pending | Coordinator |
| DEL-03 | Who provides content, testing participants and sign-off? | Pending | Management |
| DEL-04 | Who pays hosting, SMS/OTP, payment-provider and maintenance costs? | Pending | Management |
| DEL-05 | What support hours and response expectations are required? | Pending | Management |

## Decision history

| Date | Decision | Source | Implementation status |
|---|---|---|---|
| 2026-12-05 | Manager = Full Control | Prior planning discussion | Documented |
| 2026-12-05 | Coordinator Option A = Full Academic Management; fee summary only | Prior planning discussion | Documented |
| 2026-12-05 | Principal Option A = Approval Authority for results/report cards; fee summary only | Prior planning discussion | Documented |
| 2026-12-05 | Fees Counter Standard Fees Management; discounts/refunds require Manager approval | Prior planning discussion | Documented |
| 2026-12-05 | Class Teacher scope limited to assigned class/section with backend enforcement | Prior planning discussion | Documented |
| 2026-12-05 | Student login = school-generated Student ID + password | Prior planning discussion | Documented |
| 2026-12-06 | Parent login = registered mobile + password + OTP; separate sessions on shared phones | Prior planning discussion | Documented |
| 2026-12-06 | Developer role = hidden route, Developer-only authentication, server-side checks, audited technical actions; no unrestricted private data access | Prior planning discussion | Documented |
| 2026-12-06 | Student comments/replies allowed only in own class group; moderation/reporting to be included | Prior planning discussion | Documented |
| 2026-12-06 | Sunday fixed weekly holiday by default; other working days configurable by authorized Manager/Coordinator | Prior planning discussion | Documented |
