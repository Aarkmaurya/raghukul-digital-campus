# Coordinator Meeting — Discovery & Approval Checklist

**Prepared:** 2026-12-08  
**Purpose:** Confirm school requirements before building private dashboards or quoting a production scope.  
**Prototype:** https://aarkmaurya.github.io/raghukul-digital-campus/

## 1. Opening explanation

“I have prepared a public website prototype and a draft plan for a future Digital Campus system. The website prototype is separate from the private school-management application. Before developing dashboards, login, attendance, results or fee operations, I want to confirm the school's actual workflow and permissions so that the system matches school policy.”

## 2. Confirm the product boundary

- [ ] Is the public eight-page website direction approved?
- [ ] Should the private Digital Campus be a separate web application linked from the public website?
- [ ] Which modules are needed in the first release, and which can wait?
- [ ] Which school representative is the final decision-maker for requirements and production approval?

## 3. Role and dashboard decisions

### Manager
- [ ] Confirm Manager has Full Control.
- [ ] Which actions require a second approval even for Manager (large refunds, bulk exports, role escalation, deletion)?
- [ ] Who appoints/revokes Managers?

### Coordinator
- [ ] Confirm management of teachers, classes, assignments, timetable and exam schedule.
- [ ] Confirm monitoring of attendance, homework and results.
- [ ] Confirm create/publish notices.
- [ ] Confirm account management limited to Teachers, Students and Parents.
- [ ] Confirm fee access is summary-only, with no collection, payment, discount/refund or financial settings.

### Principal
- [ ] Confirm Principal reviews marks and approves results/report cards before publication.
- [ ] Can Principal return marks for correction?
- [ ] Who can reopen an already approved/published result?
- [ ] Confirm fee access is summary-only, with no payments/refunds/settings/user permissions.

### Fees Counter
- [ ] Confirm view of student basics and fee structure needed for collection.
- [ ] Confirm cash collection and cash-entry workflow.
- [ ] Confirm online-payment verification after server-side provider confirmation.
- [ ] Confirm pending dues, receipts and fee reports.
- [ ] Confirm discount/refund requests require Manager approval.
- [ ] Who reconciles bank/provider settlements and handles receipt cancellation?

### Class Teacher
- [ ] Confirm teachers are restricted to assigned class/section.
- [ ] Which subjects/classes can each teacher access?
- [ ] Who assigns substitutes and temporary cover?
- [ ] Can a teacher record attendance, homework and marks?
- [ ] What correction window and approval are required?

### Student
- [ ] Confirm Student ID + password login.
- [ ] Confirm personal read-only academic dashboard.
- [ ] Which data can students see: timetable, attendance, homework, notices, approved marks/results, report cards, fee status?
- [ ] Confirm students cannot edit official notes, attendance, marks or report cards.
- [ ] Confirm class-group comments/replies only within their own assigned class.

### Parent
- [ ] Confirm registered mobile + password + OTP login.
- [ ] Confirm school verification before parent activation.
- [ ] Confirm verified parent-child linking and multiple children support.
- [ ] Which information/actions can a parent see/use?
- [ ] Confirm shared-device parent/student account switching and session separation.

### Developer and support
- [ ] Confirm Developer support role is technical-only, separately authenticated and audited.
- [ ] Which technical diagnostics may Developer see?
- [ ] Confirm Developer must not have unrestricted academic/financial/password access.
- [ ] Who approves exceptional production troubleshooting access?
- [ ] Confirm Help & Support routing and responsible school owners.

## 4. Academic workflows

- [ ] Classes, sections and subjects currently used.
- [ ] Academic year start/end and promotion process.
- [ ] Sunday weekly holiday by default — confirm.
- [ ] Which other days are regular working days?
- [ ] Who can configure holidays/special closures?
- [ ] Attendance statuses (present/absent/late/leave/other) and correction rules.
- [ ] Homework creation, submission, attachment and parent visibility.
- [ ] Exam types, grading rules, maximum marks and absent/missing-mark treatment.
- [ ] Marks submission, Principal review, correction, approval and publication sequence.
- [ ] Report-card format and sign-off requirements.

## 5. Notices and class-group safety

- [ ] Who can draft, approve and publish school-wide notices?
- [ ] Who can publish class-only notices?
- [ ] Expiry/superseded notice rules.
- [ ] Confirm student comments/replies are allowed only in their own class group.
- [ ] Who can hide/remove comments, lock a thread or handle reports?
- [ ] What happens when a student reports content?
- [ ] Are parent accounts allowed to view class-group posts or comment? (Not assumed.)
- [ ] What is the school's response/escalation policy for concerning content?

## 6. Fees and payment operations

- [ ] Fee heads and class-wise fee structures.
- [ ] Annual/monthly/term/installment schedules.
- [ ] Partial payments, late fees, concessions and waivers.
- [ ] Who can create/change fee structures?
- [ ] Cash receipt format and numbering.
- [ ] Online payment provider already used, if any.
- [ ] Who verifies settlements and failed/pending payments?
- [ ] Refund workflow, approval and evidence.
- [ ] Discount/refund approval thresholds and Manager authority.
- [ ] What fee information may parents/students view?
- [ ] Which financial reports are needed and who can export them?

## 7. School records, privacy and operations

- [ ] Official source of student/staff/guardian records.
- [ ] Parent/guardian identity and relationship verification method.
- [ ] Which student information must never appear to other students/parents?
- [ ] Privacy notice, consent and student-photo permission process.
- [ ] Data retention, correction, archival and deletion policy.
- [ ] Who handles account lockouts and staff offboarding?
- [ ] Who owns hosting, backups, incident response and support?
- [ ] Required languages and low-connectivity/mobile expectations.

## 8. Prioritization

Ask the Coordinator to mark each as **Must Have for Pilot / Next Phase / Not Needed**:
- [ ] Login and role dashboards
- [ ] Student/Parent account access
- [ ] Teacher class dashboard
- [ ] Timetable and calendar
- [ ] Attendance
- [ ] Homework
- [ ] Notices
- [ ] Marks and Principal approval
- [ ] Report cards
- [ ] Fees Counter and receipts
- [ ] Online payment
- [ ] Class-group communication
- [ ] Help & Support
- [ ] Reports/exports

## 9. Meeting outcome record

| Decision | Answer / notes | Confirmed by | Date | Follow-up owner |
|---|---|---|---|---|
| Product boundary | | | | |
| Role permissions | | | | |
| First-release modules | | | | |
| Academic calendar | | | | |
| Results approval | | | | |
| Fees workflow | | | | |
| Parent/student access | | | | |
| Class-group moderation | | | | |
| Privacy/operations | | | | |
| Next review date | | | | |

## 10. Closing statement

“Thank you. I will update the requirements from the decisions confirmed today. I will not put real student data or payment functionality into the public prototype. After the requirements and responsibilities are approved, I can prepare a realistic phase plan, timeline and cost estimate for review with the school and my parent/guardian.”

## 11. Important reminders

- Do not promise a launch date or fixed price before the scope, hosting, integrations and support needs are known.
- Do not accept passwords, student lists, marks sheets or payment data through personal chat.
- Do not sign contracts, accept payments or make legal commitments alone; involve a parent/guardian.
- Record decisions as **Confirmed**, **Proposed** or **Pending**. Do not treat silence as approval.
