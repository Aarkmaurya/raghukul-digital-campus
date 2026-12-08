# User Journeys & Operational Workflows

**Status:** Draft for Coordinator review  
**Date:** 2026-12-08

This document describes intended workflows, not working features. Every workflow requires implementation, server-side enforcement and acceptance testing before use with real school data.

## 1. Account creation and login

### Staff and student accounts
1. Authorized school staff create or import an account from verified school records.
2. Assign the correct role and, where applicable, class/section scope.
3. Issue initial credentials through a school-approved secure process.
4. Require password change at first login where appropriate.
5. Record who created, changed, disabled or reset the account.

### Parent activation and child linking
1. Parent provides the registered mobile number.
2. School verifies the parent's identity and relationship using its official records.
3. Parent account is activated.
4. Only verified child links are attached to the account.
5. Parent logs in with registered mobile + password + OTP.
6. Parent sees only the linked children.
7. Any change to guardian relationship requires school verification and an audit event.

### Shared-device session
1. Parent logs into their own account on a shared phone.
2. Parent explicitly chooses account switch/logout before student login.
3. Student enters their own Student ID + password.
4. Student sees only their own dashboard.
5. Switching accounts clears prior account-specific cached/private content.
6. Logout revokes the session; back navigation must not reveal the previous account.

## 2. Class and teacher assignment
1. Coordinator creates/maintains academic year, classes and sections.
2. Coordinator assigns a teacher to one or more authorized class/sections.
3. Server stores the assignment as the access scope.
4. Teacher dashboard lists only assigned classes.
5. Every API request checks the assignment at query time.
6. Assignment changes take effect without relying on client-side cache.

## 3. Timetable and working days
1. Authorized Manager/Coordinator configures the academic calendar.
2. Sunday is the weekly holiday by default and is not a regular working-day selection unless an explicit future policy change is approved.
3. Other working days (e.g. Monday–Saturday), holidays and special closures can be configured.
4. Coordinator creates/updates timetable and exam schedule.
5. Affected teachers/students/parents receive only the approved notifications.
6. Timetable changes preserve an audit history and effective date.

## 4. Attendance
1. Teacher opens an assigned class/section.
2. Teacher records attendance for the correct date and roster.
3. System validates that the teacher has assignment scope.
4. Teacher reviews and submits.
5. Corrections follow a school-approved correction window and reason workflow.
6. Coordinator monitors attendance; students/parents see only their own or linked-child information if approved.
7. Attendance changes are audited.

Exact attendance statuses, late/leave rules, correction windows and parent notifications require Coordinator confirmation.

## 5. Homework and class work
1. Teacher creates homework for an assigned class/section.
2. Teacher sets subject, description, due date and optional approved attachment.
3. Students in that class can view the assignment.
4. Student submission/attachment behavior must be confirmed before implementation.
5. Parent visibility and reminder policy require confirmation.
6. Teacher updates completion/review status within assigned scope.

## 6. Marks, result approval and report cards
1. Teacher enters marks only for assigned class/subject/exam scope.
2. System validates mark limits, maximum marks, missing entries and roster consistency.
3. Teacher submits the result set for review.
4. Principal reviews marks and either approves or returns the set for correction.
5. Approved results/report cards are published only through the authorized publication workflow.
6. Students and verified linked parents can view only their permitted records after publication.
7. Post-publication changes require a controlled correction/reopen process and audit history.

Agreed authority: Principal approves results/report cards before publication. Mark-entry ownership, correction windows, grade calculation and publication timing need confirmation.

## 7. Notices and announcements
1. Authorized Coordinator or other approved publisher drafts a notice.
2. Notice includes category, title, content, audience, issue date and optional expiry/effective date.
3. Draft is previewed and checked for personal/private information.
4. Authorized publisher publishes.
5. Notice is visible only to its intended audience.
6. Expired/superseded notices remain in history according to the school's retention policy.

Coordinator create/publish authority is agreed. Additional publisher roles, approval requirements and notice retention need confirmation.

## 8. Class-group communication
1. Teacher creates a post for an assigned class group.
2. Only students assigned to that class can view and respond.
3. Students may reply/comment and ask questions within their own class group.
4. Students cannot edit official notes, attendance, marks or report cards.
5. Users can report inappropriate or incorrect content through a basic report mechanism.
6. Teacher moderation/comment-management is a proposed control; exact moderation actions, escalation and retention require school approval.
7. Coordinator/Manager oversight and audit rules need confirmation.

No cross-class discovery or public indexing of class-group content.

## 9. Fees and receipts

### Cash collection
1. Fees Counter searches a student using the minimum school-approved identifiers.
2. System shows only basic student identity and applicable fee structure needed for collection.
3. Fees Counter records amount, payment date, mode, reference and operator.
4. System validates amount and duplicate reference rules.
5. Receipt is generated with unique receipt number and transaction status.
6. Parent receipt visibility is limited to verified linked children if the school approves that feature.
7. Corrections/voids follow an audited Manager-approved process.

### Online payment
1. Parent/student starts payment through the approved payment provider.
2. Server creates a payment intent/order with a unique reference.
3. Provider processes payment.
4. Server verifies the provider's signed webhook/status through the provider's official server-to-server mechanism.
5. Only after trusted confirmation does the system mark the payment successful and update dues.
6. Fees Counter can reconcile the verified transaction and issue/confirm receipt.
7. A browser redirect, screenshot, SMS text or client-side success message is never sufficient proof.

### Discounts and refunds
1. Fees Counter or authorized staff raises a request with reason and supporting reference.
2. Manager reviews the request.
3. Manager approves or rejects.
4. System records actor, reason, amount, linked transaction and decision.
5. Only an approved operation changes the financial ledger.
6. Refund execution and reconciliation follow the selected provider/bank process.

Approval thresholds, partial payments, late fees, concessions, installment rules, receipt cancellation and accounting export require confirmation.

## 10. Help & Support and Developer support
1. User opens Help & Support from any authenticated dashboard.
2. User chooses a category and describes the issue without sending passwords, OTPs or sensitive student data.
3. Request is routed to the appropriate school role.
4. Technical issues may be escalated to Developer support.
5. Developer sees technical diagnostics needed for the issue, preferably masked and synthetic.
6. Any exceptional production access is time-bound, approved, purpose-limited and audited.
7. Ticket status and response are visible only to authorized participants.

The exact support channels, SLA and ticket ownership are pending.

## 11. Data export, deletion and corrections
- Exports must be permissioned, minimized, watermarked where appropriate and audited.
- Bulk export of student or financial records should require elevated authorization.
- Corrections must preserve a change history for legally/operationally important records.
- Retention, archival, deletion and legal hold rules must be approved before production.
