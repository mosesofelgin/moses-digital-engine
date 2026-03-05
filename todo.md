# Moses Digital Engine — System Audit & Refinement

## P0: Functional Integrity
- [ ] Hard-wire node links: clicking nodes opens external URLs or pulls content into HUD overlay
- [ ] One-click playback: Music node brings culture content to forefront and triggers video stream
- [ ] Terminal mapping: CLI commands (play, bio, work) use same logic as button navigation

## P1: Authority & Conversion
- [ ] Primary lead form validation: Contact/Connect button opens working form with validation
- [ ] GitHub "Proof" mirror: Engine node links directly to active repo
- [ ] Mobile touch targets: increase hit area of buttons to 44px minimum for thumb-tap

## P2: Visual Polish
- [ ] 0.5px glow borders on all card/panel borders using box-shadow #00FF41
- [ ] Transition snappiness: reduce all animations to 200-300ms
- [ ] Contrast & readability: add backdrop-blur or tint behind text over video
- [ ] Active states: glowing indicator on currently explored node
- [ ] Crisp glitch transitions: 0.2s chromatic aberration on section changes

## Terminal CLI Expansion
- [ ] Add `whois` command — high-impact bio from Identity node
- [ ] Add `status` command — live GitHub readout and project focus

## SEO & Accessibility (already started in Phase 2)
- [x] JSON-LD schema markup (Person, WebSite, ProfessionalService)
- [x] OG tags refined with image dimensions and alt text
- [x] Skip-to-content link added
- [x] Connection-aware hero with preload hints
- [x] CLS prevention with explicit aspect-ratio on portrait
- [ ] ARIA labels on all interactive elements
- [ ] Keyboard Tab navigation through all sections
- [ ] Focus-visible styles with #00FF41 accent
- [ ] WCAG 2.1 AA contrast compliance

## v1.2.0 — Database, Email, and Logo

- [x] Resolve merge conflicts from web-db-user upgrade (preserve custom Home.tsx and App.tsx)
- [x] Create contacts table in database schema
- [x] Build tRPC API endpoint for contact form submissions
- [x] Send email notification to wtgexodus@gmail.com on form submission
- [x] Notify owner via built-in notification system on new contact
- [x] Update ContactNode form to submit via tRPC API
- [x] Add brand logo (ice cream cone) throughout the site (hero, footer, status bar)
- [x] Write vitest tests for contact submission (9 tests passing)
- [ ] Push to GitHub
