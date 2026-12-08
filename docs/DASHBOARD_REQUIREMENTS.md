# Dashboard Requirements by Role

**Status:** Draft based on prior planning decisions  
**Date:** 2026-12-08  
**UI principle:** Each role gets a focused dashboard, not one overloaded admin screen.

## 1. Shared dashboard shell

All authenticated roles should share:
- School-approved brand header and responsive navigation.
- Role name and active academic year.
- Clear account menu, session switch/logout and help/support access.
- Notification centre with role-appropriate messages.
- Search only over records the current user is authorized to access.
- Accessible loading, empty, error, offline and permission-denied states.
- Confirmation for destructive/high-impact actions.
- No private content in browser storage shared between accounts.

Navigation items must be generated from server-authorized capabilities. The API remains the source of truth.

## 2. Manager Dashboard — Full Control

### Overview
- School-wide operational summary.
- Academic and finance status cards.
- Pending approvals and exception queue.
- System health and integration status (technical summary only).
- Audit/activity summary.

### Management areas
- User and role administration.
- School structure, academic years, classes and sections.
- Calendar, timetable and examination configuration.
- Academic operations and reports.
- Fee plans, finance controls, collections overview and reconciliations.
- Discount/refund approval queue.
- Notice and communication oversight.
- Security, audit and operational settings.

### Guardrails
- Full Control does not bypass authentication, authorization, audit trails, privacy rules or provider verification.
- High-impact actions should show a clear impact preview and require confirmation.
- The school must decide whether selected actions require dual approval.

## 3. Coordinator Dashboard — Full Academic Management

### Overview
- Active academic year and class/section summary.
- Teacher assignment coverage.
- Timetable and exam schedule alerts.
- Attendance/homework/result monitoring summaries.
- Notices awaiting draft/publish action.
- Fee summary only.

### Academic management
- Manage teachers, classes, assignments and academic schedules.
- Configure timetable and exam schedule.
- Monitor attendance, homework and results.
- Create and publish approved notices.
- Manage accounts for Teachers, Students and Parents only.

### Explicit exclusions
- No fee collection, cash-entry operation or payment verification.
- No discounts/refunds or financial settings.
- No Manager permissions or unrestricted system/finance administration.
- Fee dashboard content is aggregate summary only, as authorized by the agreed role boundary.

## 4. Principal Dashboard — Approval Authority

### Overview
- Result sets awaiting review.
- Marks submission status by class/exam.
- Approved/pending report-card publication status.
- Academic summary.
- Fee summary only.

### Approval workspace
- Open submitted marks/result set.
- Review missing entries, out-of-range marks and validation warnings.
- Approve or return for correction, if that return workflow is approved.
- Approve report cards before publication.
- View the decision history and who submitted the result.

### Explicit exclusions
- No fee collection, payment/refund operations or financial settings.
- No user-permission management.
- No unrestricted system settings.

## 5. Fees Counter Dashboard — Standard Fees Management

### Overview
- Today's collection summary.
- Cash-entry totals.
- Online payments awaiting trusted verification/reconciliation.
- Pending dues and follow-up queue.
- Recent receipts and failed/exception transactions.

### Workspaces
1. **Student Fees:** minimum student basics and applicable fee structure needed for fee work.
2. **Fee Collection:** record approved collection modes and cash entries.
3. **Online Payments:** view provider transaction status and reconcile only after server-side confirmation.
4. **Pending Fees:** view dues and approved follow-up status.
5. **Receipts:** generate/find receipts tied to actual collections.
6. **Fee Reports:** operational reports within the role's authorized scope.
7. **Adjustment Requests:** request a discount/refund and track Manager decision; cannot self-approve.

### Explicit exclusions
- No marks, attendance or academic results.
- No teacher management.
- No system settings or user permissions.
- No independent discounts/refunds.
- No payment marked successful from a screenshot, browser redirect or client claim.

## 6. Class Teacher Dashboard — Assigned Class/Section Only

### Proposed overview
- Assigned class/sections and subject scope.
- Today's timetable.
- Attendance tasks.
- Homework tasks and due dates.
- Marks entry/submission status.
- Class notices/posts and moderation queue, if approved.

### Scope rule
Every student list, timetable, attendance, homework, marks and class-group API request must verify the teacher's active assignment on the server. A teacher must not gain another class by editing a URL or request payload.

Exact teacher actions and substitute-teacher rules require Coordinator confirmation.

## 7. Student Dashboard — Personal Read-only Academic View

### Agreed core
- Student's own profile/academic identity.
- Personal read-only academic dashboard.
- No editing of official notes, attendance, marks or report cards.
- Own assigned class-group participation only.

### Proposed tiles pending confirmation
- Timetable.
- Attendance summary.
- Homework and due dates.
- Teacher notices.
- Published marks/results/report cards.
- Own fee status/receipts, if approved by school.

Student may comment/reply to teacher class-group posts and ask questions only in their own assigned class group. No cross-class access.

## 8. Parent Dashboard — Verified Linked Children

### Agreed identity boundary
- Login by registered mobile + password + OTP.
- Parent account activated only after school verification.
- Only verified linked children appear.
- Separate parent/student sessions on shared devices.

### Proposed tiles pending Coordinator approval
- Child profile and class details.
- Attendance summary.
- Timetable.
- Homework and school notices.
- Published results/report cards.
- Fee status, payment initiation and receipts.
- Parent acknowledgements/leave requests, if required.

Parent visibility and action permissions must be explicitly confirmed. Do not assume parent access to class-group discussions or private teacher notes.

## 9. Developer Dashboard — Technical Support Only

### Access
- Separate hidden route plus Developer-only authentication.
- Server-side role checks for every page and API.
- Audit all support and maintenance actions.
- Do not treat obscurity of the URL as security.

### Permitted workspace
- Application health and deployment status.
- Error/incident summaries with personal data masked.
- Version/build information.
- Integration health (no secret values).
- Support tickets escalated by Coordinator, Principal, Fees Counter or Teachers.
- Technical communication and troubleshooting notes.
- Synthetic test tools and maintenance actions approved by the system owner.

### Prohibited access
- No unrestricted browsing/search of student records, marks, attendance, report cards, guardian details or financial transactions.
- No password/OTP/session-token visibility.
- No payment credential or secret visibility.
- No silent impersonation of school staff.
- Any exceptional support access must be approved, time-limited, purpose-specific and logged.

## 10. Dashboard UX acceptance

- Role sees only authorized navigation and actions.
- Direct URL/API access is still denied when unauthorized.
- Summary cards do not leak another role's private data.
- Tables support search, filters, pagination and clear empty states.
- Mobile layouts work on narrow screens without horizontal page overflow.
- All icon-only buttons have accessible names.
- Forms have labels, correct input types and inline validation.
- Keyboard focus is visible; all actions are keyboard operable.
- Async states are announced accessibly.
- Destructive actions require confirmation or undo.
- Dates and currency use locale-aware formatting.
- Respect reduced-motion preferences.
