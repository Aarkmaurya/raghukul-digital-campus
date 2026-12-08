# Phase 7 — Production Readiness Preparation

Date: 2026-12-08
Status: Preparation complete; production launch is NOT approved.
Custom domain: Deliberately deferred until all other project work is complete and school approval is received.

## Completed preparation

1. **Public deployment scope reduced:** GitHub Pages workflow now validates all eight required HTML pages and the crest asset, then uploads only the eight pages plus `css/`, `js/`, and `assets/`. Project documentation, memory notes, and development files are excluded from the Pages artifact.
2. **Least-privilege workflow permissions:** deployment workflow retains only `contents: read`, `pages: write`, and `id-token: write` for the Pages deployment process.
3. **Deployment documentation corrected:** README now instructs maintainers to use GitHub Actions as the Pages source, matching the repository workflow.
4. **Local secret hygiene:** added `.gitignore` rules for local environment files, editor files, caches, dependencies, and logs. This does not replace secret scanning or remove files already committed.
5. **Public prototype boundary documented:** README and prior phase documents state that the site has no login, student records, private dashboards, payments, or backend APIs.

## Source-level checks to complete before launch

- [ ] Check all local page, asset, CSS, and JavaScript references against repository paths.
- [ ] Review every public text block against approved school source material.
- [ ] Confirm all public photos, captions, logos, downloadable files, and notices have publication approval.
- [ ] Confirm the privacy notice and any school-required public policies.
- [ ] Run secret scanning on the full repository history and current tree; review GitHub secret-scanning alerts if available.
- [ ] Confirm no private documents or personal data are present in the Pages artifact.
- [ ] Verify the GitHub Pages artifact contains only the intended public site files.
- [ ] Confirm the deployment workflow succeeds from the final approved commit.
- [ ] Check all eight deployed pages on physical Android/iOS devices and desktop browsers.
- [ ] Complete keyboard, screen-reader, zoom/reflow, reduced-motion, and rendered contrast testing.
- [ ] Obtain written Coordinator/Management acceptance of content and public launch.
- [ ] Confirm ownership and access for the GitHub repository and Pages settings.

## External dependency and privacy notes

- Google Fonts are loaded from Google Fonts; the browser makes a third-party request. The school should approve this dependency or choose locally hosted/system fonts before production if its privacy policy requires that.
- GitHub Pages is a static hosting service. This website currently has no backend, authentication, form submission, database, or private area.
- Do not add analytics, tracking pixels, forms collecting personal data, or external embeds without school review and a privacy decision.

## Intentionally deferred

- Custom domain purchase/selection, DNS changes, and CNAME configuration.
- Final production launch and public announcement.
- Any authenticated school-management functionality.

## Release decision

**Not ready for production launch.** Phase 7 preparation is recorded, but release remains blocked by verified school content, Coordinator approval, real-device/accessibility verification, and the remaining checklist above. Domain work must remain deferred until these gates are cleared.
