# Conceptual Data Model

**Status:** Draft domain model — not a database schema  
**Date:** 2026-12-08

This is a conceptual inventory for architecture discussion. Field-level schema, identifiers, retention, constraints and legal basis must be designed with the school before real data is used.

## 1. Core entities

| Entity | Purpose | Key relationships |
|---|---|---|
| School | Tenant/school boundary | Has academic years, users, classes and settings |
| AcademicYear | Time-bounded academic context | Has classes, sections, exams, timetables |
| UserAccount | Login identity and status | Has one or more role assignments |
| RoleAssignment | Role plus scope and validity | Links user to role, school and optional class/section |
| StudentProfile | School student record | Linked to one account; enrolled in section(s) |
| ParentGuardianProfile | Verified guardian record | Linked to account and verified student relationships |
| GuardianStudentLink | Verified parent/guardian-child relationship | Includes verification source/status and effective dates |
| StaffProfile | Staff identity | Linked to account and employment status |
| Class | Academic class | Contains sections |
| Section | Specific class group | Has students and assigned teachers |
| TeacherAssignment | Teacher's approved class/subject scope | Used for authorization checks |
| TimetableEntry | Scheduled lesson/time/room | Linked to section, subject, teacher and academic year |
| CalendarDay | Working day, holiday or closure | Uses school-approved calendar policy |
| AttendanceSession | Attendance event for a section/date | Contains student attendance entries |
| AttendanceRecord | One student's status in a session | Linked to student and recorder |
| Homework | Teacher-created task | Linked to class/section, subject and due date |
| HomeworkSubmission | Student response, if enabled | Linked to homework and student |
| Exam | Exam/assessment definition | Belongs to academic year and class scope |
| MarkEntry | Student marks for exam/subject | Entered by authorized teacher |
| ResultSubmission | Submitted result set | Moves through review/approval states |
| ResultApproval | Principal's decision | Linked to submission and approver |
| ReportCard | Published result document/view | Linked to student and approved result |
| Notice | Official announcement | Has audience, category, publisher and expiry |
| ClassGroupPost | Teacher post to a section | Linked to author and section |
| ClassGroupComment | Student/teacher reply | Must inherit the post's section scope |
| ContentReport | Report of inappropriate/incorrect content | Linked to post/comment and reporter |
| FeePlan | Approved fee structure | Applies to class/academic year as configured |
| StudentFeeAccount | Fee obligations for one student | Linked to fee plan and student |
| FeeCharge | Individual fee item/obligation | Has due date and balance |
| PaymentIntent | Payment initiation record | Linked to provider and unique reference |
| PaymentTransaction | Verified payment event | Must be idempotent and reconciled |
| CashCollection | Offline cash collection entry | Linked to operator and receipt |
| FeeAdjustmentRequest | Discount/refund request | Requires Manager decision |
| FeeAdjustmentDecision | Approval/rejection | Linked to Manager and request |
| Receipt | Issued receipt | Linked to verified collection/transaction |
| SupportTicket | Help & Support request | Has requester, assignee and restricted participants |
| AuditEvent | Sensitive action record | Actor, action, target, timestamp and outcome |
| Notification | In-app/email/SMS notification | Linked to recipient and event |
| StoredFile | Private attachment metadata | Access controlled through signed/temporary URL |

## 2. Relationship constraints

- Every account belongs to a school or explicitly approved school tenancy.
- A user may have multiple roles only if Management authorizes them; role conflicts and self-approval must be considered.
- A student is enrolled in an academic-year-specific class/section.
- A teacher's class/subject access comes from an active TeacherAssignment.
- A parent sees a child only through an active verified GuardianStudentLink.
- A class-group post belongs to exactly one class/section audience; comments inherit that scope.
- Results must not be published until the required Principal approval exists.
- A fee transaction must be uniquely identifiable and safe against duplicate webhook delivery.
- A receipt must reference a recorded collection/payment and must not be generated from an unverified client-side status.
- A refund/discount adjustment must reference its request and Manager decision.
- Audit events must identify the acting account and the target record without storing secrets.

## 3. Financial ledger invariants

1. Do not overwrite a completed payment to make it disappear; use reversal/adjustment entries with traceability.
2. Payment callbacks must be idempotent.
3. Amounts use integer minor units or a carefully defined decimal representation; never use binary floating-point for money.
4. Currency must be explicit and school-approved.
5. Every fee balance is derived from charges, verified collections and approved adjustments.
6. A refund is not complete merely because a staff member clicked a button; provider confirmation and reconciliation are required.
7. Receipt cancellation/reissue must preserve the original reference and reason.

## 4. Privacy and minimization

- Store only the personal information needed for school operations.
- Keep medical/sensitive notes out of general dashboards unless the school establishes a lawful need, restricted role and separate controls.
- Do not expose internal database IDs as authorization tokens.
- Do not put private data in URLs, analytics, logs or public static assets.
- Define retention and deletion for each entity before production.
- Use synthetic records for design, demos and automated tests.

## 5. Schema decisions pending

- School and academic-year identifiers.
- Student identifier format and reuse policy.
- Guardian relationship types and verification process.
- Multi-role and substitute-teacher rules.
- Subject/grade/assessment model.
- Attendance statuses and correction history.
- Fee installment, late fee, concession and partial-payment model.
- Currency, tax/accounting and receipt numbering.
- Attachment types, size limits, malware scanning and retention.
- Data retention, archival and deletion policy.
