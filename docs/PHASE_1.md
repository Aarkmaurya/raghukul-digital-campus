# Phase 1 — Foundation & Homepage

## Objective
Establish the visual identity, accessible page structure and responsive public homepage for the Raghukul Digital Campus prototype.

## Design decisions
- Direction: Modern Professional
- Palette: navy blue, white, restrained slate blue and muted warm gold
- Typography: Manrope for display headings, DM Sans for interface/body text, Georgia for editorial emphasis
- Layout: spacious editorial grid, clear hierarchy, restrained borders and purposeful cards
- Mobile-first responsive breakpoints
- No UI framework or unnecessary dependencies

## Interactions
- Responsive navigation toggle
- Close navigation after selecting a link
- Escape key closes mobile navigation
- Click outside closes mobile navigation
- Active navigation state follows visible sections
- Current year in footer

## Verification checklist
- [ ] Open `index.html` in a modern browser
- [ ] Check desktop layout at 1440px and 1024px
- [ ] Check mobile layout at 390px and 360px
- [ ] Test all navigation links
- [ ] Test mobile menu open/close, Escape and outside click
- [ ] Verify keyboard focus visibility
- [ ] Verify no horizontal overflow on mobile
- [ ] Replace placeholder copy and illustration only after Coordinator confirmation

## Known limitations
- School facts and contact details intentionally remain unfilled pending verification.
- Campus illustration is CSS artwork, not a photograph of the actual school.
- No backend, login or private data features exist in this phase.


## Motion update (Phase 1 revision)
- Staggered hero content entrance
- Hero illustration entrance
- Subtle animated sun, clouds, tree canopy and orbit lines
- Scroll-triggered section/card reveals
- Top reading progress indicator
- Sticky header shadow state
- Card pointer-follow highlight on fine-pointer devices
- Reduced-motion preference disables nonessential motion

These effects use CSS and browser-native JavaScript APIs; no animation library or external runtime dependency is required.
