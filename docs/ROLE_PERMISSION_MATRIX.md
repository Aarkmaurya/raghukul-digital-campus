# Role & Permission Matrix

**Status:** Draft based on previously agreed role boundaries; confirm school policies before implementation.  
**Last updated:** 2026-12-08

## 1. Permission principles

1. Deny by default. A role receives only explicitly granted actions.
2. Enforce every permission on the server and at the data-query boundary. Hiding a button or route is not security.
3. Scope records by school, academic year, class, section and verified parent-child relationship.
4. Separate viewing, creating, editing, approving, publishing, exporting and deleting permissions.
5. Sensitive actions require audit events. Destructive or financial actions require confirmation and, where specified, approval.
6. Never allow a user to approve their own restricted action unless the school explicitly defines and documents that authority.
7. Emergency access, if ever required, must be time-limited, justified and audited.

## 2. Role matrix

Legend: **Yes** = agreed; **Scoped** = only within assigned/linked scope; **Summary** = aggregate/summary view only; **Approval** = approval authority only; **Pending** = confirm with Coordinator/Management; **No** = explicitly outside the agreed role boundary.

| Capability | Manager | Coordinator | Principal | Fees Counter | Class Teacher | Student | Parent | Developer |
|---|---|---|---|---|---|---|---|---|
| Manage system configuration | Yes | No | No | No | No | No | No | Technical config only, audited |
| Manage staff/student/parent accounts | Yes | Yes, limited to Teachers/Students/Parents | No | No | No | No | No | No routine account administration |
| Manage teachers/classes/assignments | Yes | Yes | Review/oversight: Pending | No | Assigned duties only: Pending | No | No |
| Configure timetable/exam schedule | Yes | Yes | View/approval policy: Pending | No | View assigned scope: Pending | Own timetable: Pending | Linked child view: Pending |
| View attendance | Yes | Monitor | Monitor/oversight: Pending | No | Assigned class only: Pending | Own read-only | Linked child: Pending |
| Create/record attendance | Yes | Policy/oversight | No routine entry | No | Assigned class only: Pending | No | No |
| Manage homework | Yes | Monitor | Oversight: Pending | No | Assigned class only: Pending | View/submit: Pending | Linked child view: Pending |
| Enter marks | Yes, controlled | Academic oversight | Review | No | Assigned class only: Pending | No | No |
| Approve results/report cards | Yes, subject to policy | No unless separately approved | Yes — agreed | No | No | No | No |
| Publish approved results | Yes | Academic publishing: Pending | Approval before publication | No | No | Read own published results | Linked child view: Pending |
| Manage notices | Yes | Create/publish — agreed | Review: Pending | No | Class-only notices: Pending | Read | Linked child read: Pending |
| Class-group posts/comments | Yes | Oversight | Oversight: Pending | No | Assigned class: proposed | Own assigned class only | Parent access: Pending |
| Student fee records | Yes | Summary only | Summary only | Operational records | No | Own fee view: Pending | Linked child fee view: Pending |
| Fee collection/cash entries | Yes | No | No | Yes — agreed | No | No | Initiate payment: workflow proposed |
| Verify online payment | Yes/oversight | No | No | Yes, after server confirmation | No | No | No |
| Issue fee receipts/reports | Yes | No | No | Yes — agreed | No | Own receipt: Pending | Linked child receipt: Pending |
| Discount/refund | Approve | No | No | Request only; Manager approval required | No | No | Request process: Pending |
| Manage payment provider/settings | Yes | No | No | No | No | No | No | Technical integration only, no financial approval |
| View aggregate fee summary | Yes | Summary | Summary | Operational reports | No | No | Own child only: Pending | No unrestricted access |
| Help & Support | Yes | School operations | School operations | Fees support | Staff support | Student support | Parent support | Technical support, limited/logged |
| View private academic records | Authorized scope | Academic scope | Approval scope | No | Assigned class only | Own only | Linked child only | No unrestricted access |
| View private financial records | Yes | Summary only | Summary only | Operational fee scope | No | Own only: Pending | Linked child only: Pending | No unrestricted access |
| Audit log access | Full authorized oversight | Relevant academic/account events: Pending | Approval events: Pending | Own fee operations: Pending | Own actions: Pending | No | No | Technical event scope only |

**Important:** “Yes” for Manager means full administrative control within the school's approved policies; it does not mean bypassing audit logs, secure authentication, privacy obligations or payment-provider controls.

## 3. Role-specific notes

### Manager — Full Control
- Full control is the agreed role.
- May configure system settings, role assignments, academic/financial administration and approvals.
- All high-impact actions must be audited.
- Confirm whether a second-person approval is required for exceptional refunds, bulk exports, fee waivers, account deletion or role escalation.

### Coordinator — Full Academic Management
- Manage teachers, classes, assignments, timetable and exam schedule.
- View/monitor attendance, homework and results.
- Create/publish notices.
- Manage Teachers, Students and Parents accounts only.
- Fee access is summary-only: no collections, payments, refunds, discounts, financial settings or Manager permissions.

### Principal — Approval Authority
- Review marks and approve results/report cards before publication.
- Fee access is summary-only.
- No payments, refunds, settings or user-permission management.
- Confirm whether Principal can return marks for correction and reopen a finalized result.

### Fees Counter — Standard Fees Management
- View student basics needed for fee work and applicable fee structure.
- Manage collection, cash entries and pending dues.
- Verify online payments only after trusted server-side provider confirmation.
- Generate receipts and fee reports.
- Discounts/refunds require Manager approval.
- No academic results, teacher management, system settings or user permissions.

### Class Teacher
- Strictly limited to assigned class/section.
- Cross-class access must be blocked in backend queries and authorization tests, not merely hidden in UI.
- Exact actions for attendance, homework, marks, class posts and parent communication require Coordinator confirmation.

### Student
- Personal read-only academic dashboard.
- May reply/comment on teacher class-group posts and ask questions only in the student's own assigned class group.
- Cannot edit official notes, attendance, marks or report cards.
- May not access another student's profile or another class group.

### Parent
- Parent account is activated only after school verification.
- Parent-child links are verified against school records.
- Parent sees only linked children.
- Exact permissions for attendance, homework, timetable, results, fees, receipts, notices, leave requests and messaging require Coordinator confirmation.

### Developer
- Hidden route is a navigation/privacy measure only, not the security boundary.
- Require Developer-only authentication and server-side role checks.
- Log technical actions and support access.
- Provide technical communication with Coordinator, Principal, Fees Counter and Teachers through a controlled Help & Support process.
- No unrestricted browsing of private academic records, fee transactions, passwords, OTPs or secrets.
- Prefer masked diagnostics and synthetic test data. Production support access must be time-bound, purpose-limited and auditable.

## 4. Required authorization test cases

- A teacher assigned to Class 6-A cannot fetch Class 6-B records by changing a URL, ID or API request.
- A student cannot read another student's attendance, marks, fee record or report card.
- A student cannot read/post/comment in another class group.
- A parent cannot link an arbitrary Student ID or view an unlinked child.
- Coordinator and Principal cannot open payment/refund operations or financial settings.
- Fees Counter cannot access marks, results, teacher records or user permissions.
- Fees Counter cannot finalize a discount/refund without a Manager approval record.
- Developer cannot query unrestricted private academic or financial tables.
- A disabled account/session cannot continue to access private APIs.
- Every denied access is safely handled and security-relevant attempts are logged without exposing private data.

## 5. Approval record

| Item | Approver | Status |
|---|---|---|
| Manager full-control scope | Management | Pending written confirmation |
| Coordinator academic scope | Coordinator | Prior option accepted; formal sign-off pending |
| Principal result approval | Principal/Management | Prior option accepted; formal sign-off pending |
| Fees Counter standard scope | Manager/Coordinator | Prior option accepted; formal sign-off pending |
| Teacher permissions | Coordinator | Pending |
| Student/Parent permissions | Coordinator/Management | Partially agreed; pending details |
| Developer support boundaries | Management/technical owner | Pending |
