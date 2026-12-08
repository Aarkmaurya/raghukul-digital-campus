# Raghukul Digital Campus

A mobile-first public website prototype for Raghukul Academy.

**Live prototype:** https://aarkmaurya.github.io/raghukul-digital-campus/

## Website pages

- Home — `index.html`
- About Us — `about.html`
- Academics — `academics.html`
- Facilities — `facilities.html`
- Admissions — `admissions.html`
- Gallery — `gallery.html`
- Notices — `notices.html`
- Contact — `contact.html`

## Design and implementation

- Modern Professional navy-blue and white visual system.
- Responsive layouts and shared navigation, typography, footer, and interaction styles.
- Semantic HTML with skip links, landmarks, visible keyboard focus, and reduced-motion support.
- Gallery and Notices category filters.
- School-specific content remains a placeholder until verified and approved.
- The CSS campus illustration is a temporary visual, not a real school photograph.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

For a local development server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages deployment

The repository uses the GitHub Actions workflow at `.github/workflows/main.yml`.

1. In GitHub, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Merge approved changes into `main`, or run the workflow manually with **Actions → Deploy Raghukul Digital Campus → Run workflow**.
4. Confirm the workflow completes successfully before treating the update as deployed.

The deployment artifact is intentionally restricted to the eight HTML pages and the `css/`, `js/`, and `assets/` website directories. Project documentation, memory notes, and development files are not part of the public website artifact.

## Content approval

See:
- `docs/PHASE_5_SCHOOL_CONTENT_INTAKE.md` for official information, source evidence, and approval tracking.
- `docs/PHASE_6_COORDINATOR_REVIEW_PACK.md` for the Coordinator walkthrough and feedback register.

Do not replace placeholders until the authorized school representative confirms the exact information.

## Privacy and prototype boundary

This is a public front-end prototype, not a production school-management system. It does not include login, student/parent/staff records, private dashboards, payments, or backend APIs.

Do not commit or publish student personal data, passwords, private documents, payment information, API keys, or other secrets. Identifiable student photos require documented school approval and the required parent/guardian permissions.

## Production status

Production launch is not approved yet. Real school content, Coordinator sign-off, live-device/accessibility testing, and final privacy/security checks remain outstanding. Custom domain and DNS configuration are intentionally deferred until the rest of the project is complete and production approval is received.


## Product planning documents

The next stage is the design of a private, role-based Digital Campus application. This is a separate future system; the current GitHub Pages website remains public and static.

Start here:
- [Product Requirements Document](PRD.md)
- [Dashboard Requirements](docs/DASHBOARD_REQUIREMENTS.md)
- [Role & Permission Matrix](docs/ROLE_PERMISSION_MATRIX.md)
- [Coordinator Meeting Checklist](docs/COORDINATOR_MEETING_CHECKLIST.md)
- [Complete documentation index](docs/README.md)

All product documents are drafts for Coordinator/Management review. No private dashboard, login, student data, fee data or payment feature is deployed to GitHub Pages.
