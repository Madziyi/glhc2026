# GLHC 2026 Task Board

## Active — GLHC-003 submission opening countdown
- GLHC-003A `[implemented]` — people-first hero, attached CASH Prizes starburst, tourist-attractions photo annotation and no-experience/public-display copy, immediate registration and progressive moving lake.
- GLHC-003B `[implemented]` — approved R6 scene integrated into a surface camera orbit returning before continuous descent; parked sensors, exact two paragraphs and one horizontal transition with settled reading holds.
- GLHC-003C `[implemented and locally verified; organizer review pending]` — combined section4 with supplied two-round copy and responsive inspiration collage; deep-water buoy-free ending; all registration links use configured Luma destination. Four-section labels, corrected section4 jump and about47% shorter science reveal verified at five viewports plus no-JS/reduced motion (`uat/glhc003/challenge-rounds/`).
- Latest heading simplification `[implemented and locally verified]` — single “4/4: How it works” label; Round 1/2 title prefixes; only Open To Everyone / Build & Showcase subtitles. Mobile/desktop evidence: `uat/glhc003/round-heading-review/`.
- Orbit pumping fix `[implemented and locally verified; organizer review pending]` — damp unrotated camera/target and angular progress before rotation; prevent chord shortcuts and target/camera lag mismatch. Four-size transient radius/endpoint/sensor checks and15 tests pass; evidence `uat/glhc003/orbit-smoothing-final/`. Prototype branch retains original camera behavior.
- Six-second preloader `[implemented and locally verified; organizer review pending]` — exact art/science/technology invitation fades in, holds until6s then overlay/text fade out together. Background scene starts immediately; independent dismissal, interaction restoration, reduced/no-JS, blocked bootstrap and delayed model checks pass. Evidence: `uat/glhc003/preloader/`.
- GLHC-003D `[local verification complete; organizer/device acceptance pending]` — four-size production browser journey, screenshot/video evidence, keyboard, motion/fallback/retry, resize/refresh, actual secure CTA navigation, tests/check/build and performance observations. Physical devices remain external acceptance.
- Organizer buoy detail follow-up `[implemented and locally verified; organizer review pending]` — matching grids on all three panels, white black-capped probe slightly shorter than blue, short black probe, upper cage plate removed and lower plate retained. Four-size evidence: `uat/glhc003/buoy-details/`.
- Organizer homepage reference follow-up `[implemented and locally verified; organizer review pending]` — remove extra introductory/welcome lines, round photo corners, add yellow pill links smoothly navigating to section01 and curiosity/tools; keep fonts and registration. Four-size smooth-scroll plus no-JS/reduced-motion checks: `uat/glhc003/hero-navigation/`.
- Responsive hero spacing `[implemented and locally verified; organizer review pending]` — height/width-aware photo, heading, balanced gaps and compact landscape layout. Entire hero fits11 tested default-text viewports; evidence `hero-balanced/` plus final `hero-balanced-landscape/`.
- Slower section jumps `[implemented and locally verified; organizer review pending]` —3.2-second easing on both hero buttons and cue; mobile/desktop timing at least2x prior native duration, interruption and reduced/no-JS checks pass. Manual scroll/story unchanged. Evidence: `uat/glhc003/slow-scroll/`.

## Accepted baseline
- GLHC-002R6 `[organizer visually accepted / merged via PR #1]` — accepted geometry and procedural lake baseline. Explicit organizer follow-up revises the shared model with panel grids and cage details only; historical R6 evidence predates this revision. No further water-engine iteration.
- GLHC-001 `[superseded]` — prior glider-led opening evidence remains historical; it no longer defines root-page design.

## Organizer review / launch checks
- Review combined section4,1/4–4/4 labels, mobile inspiration placement and shorter science reveal before merging the `codex/challenge-rounds` follow-up. Prior GLHC-003 PR#2 merged as908c22f.
- Physical iOS/Android, representative mobile network, 10-second readiness and release performance acceptance.
- Public publication rights for supplied photography and inspiration examples.
- Security/dependency audit, Lighthouse and deployment approval.

## Excluded
Glider-led core story, fake scientific telemetry, data-art simulator, fabricated schedule/location, custom registration backend and registration gating.

Latest organizer follow-up: hero callout/CASH Prizes wording on `codex/hero-cash-prize` for review after PR#3 merged as386060d. Historical evidence still contains prior dollar/singular copy.

Info-session CTA labels: both header/ending links renamed “Attend the info session”; destination/security retained. Based on main595f8c0 (PR#4 merged), branch `codex/info-session-cta`.

Hero submission dates: supplied Nov5 opening / Dec3 closing text added under description, responsive hero verification in progress on `codex/submission-dates`, based on merged PR#5 main692dcfe.

Submission-date casing: OPEN and CLOSE capitalized; build/diff and320/393/1440px
static browser exact-text/no-clipping checks pass. PR#6 update.

## 2026-10-27 — Info session selector
- [x] Both info-session CTAs now open one modal with two organizer-supplied Luma links; no-JavaScript fallback provides both options.
- [x] Native dialog, Escape/backdrop/close controls, focus return, narrow layouts and reduced-motion CSS implemented.
- [ ] Physical browser/production build UAT not performed by this connector-only edit; verify in deployment before announcing.

Opening countdown `[implemented and locally verified; organizer review pending]`: confirmed Nov5,2026 at5:30pm Eastern; fixed public timestamp, live H:MM:SS, expiry OPEN, no-JS schedule. Keep current info-session chooser and closing date.

Countdown date suffix `[implemented and verified]`: “on 5 Nov.” appended; three
countdown tests/build and four-width fit checks passed. PR#7 update.

Submission launch `[implemented and locally verified; review pending]`: fixed
opening switches to supplied no-build message; Submit an Idea opens download/
fill/email modal, no-technical-experience invitation and advisor support. Exact
original DOCX hosted, .com CC confirmed for website. Organizer will update the
older .ca address inside DOCX later. Four-size/browser/no-JS/normal-motion UAT,
20 tests, Astro check and build pass. No deployment performed.

Final template follow-up (2026-11-05): organizer supplied complete replacement DOCX, hosted unchanged on PR#8. Both submission instructions now use Edward.Millar@uwindsor.ca and CC info@raeonhacks.com, matching the modal. Template-address issue resolved. Build and exact HTTP download checks pass; evidence uat/glhc003/submission-launch/updated-template-results.json. Prior template references/hashes are historical. Next action: organizer reviews PR#8. No merge/deployment performed.

Submission guidance follow-up (2026-11-05): before the DOCX download, both modal and no-JS instructions include the organizer-supplied SharePoint presentation link (secure new tab) and explain that ideas may communicate water-quality data OR showcase lake movement. Examples include temperature/current-speed conditions and an Arduino-controlled sculpture reflecting wave patterns. Idea-only submissions require no technical knowledge or working build. Presentation content/public sharing could not be verified through web access; do not claim it was inspected.

2026-11-05 PR#9 handoff: removed art from the requested submission-examples sentence in modal and no-JS fallback. Production build, exact built-HTML copy checks (both instances) and diff check passed locally on identical component content. Git pushes failed with remote commit_refs errors; GitHub API successfully created codex/submission-launch-v2 from the last published launch commit and applied the same one-word edit. PR#9 now contains the complete launch changes and latest wording. Original local commit5792c66 remains preserved; PR#8 left unchanged. No merge/deployment performed. Next action: organizer reviews https://github.com/Madziyi/glhc2026/pull/9.

2026-11-18 Info-session details button [source-verified and committed]: header secondary CTA opens November 26 event dialog; shared event detail component includes date, second-floor Joyce location and Google Maps search link. Dialog has native Escape/backdrop/close and opener focus; no-JS visible fallback. Source/behavior contracts verified, local build/browser and production deployment unverified.

2026-11-18 Calendar button [source-verified]: Header CTA text "Attend the Info Session"; Add to Calendar below map button, offering prefilled Google Calendar plus .ics download for Apple/Outlook/other supported apps. Explicit one-hour editable calendar hold because end time unknown. ICS has reminders 1 day and 1 hour before. Full build/browser verification and deployment remain pending.

2026-12-18 Round 2 homepage transition [GitHub source updated]: Replaced expired submit and meeting CTAs, removed their modals/fallbacks/client handlers, and made "What’s the challenge?" the main action. Status now says "Round 1 submissions are closed. Round 2 is underway." Round 1 description changed to past tense; active Round 2 copy retained. Source contracts updated; build/browser/production verification pending.
