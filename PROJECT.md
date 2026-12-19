# GLHC 2026 — stable context

## Purpose
A mobile-first recruitment story for the Great Lakes Data Hackathon Challenge. Students use provided open hardware and real Great Lakes water-quality data to create public-facing experiences. The opening introduces the creative invitation and **CASH Prizes**; section4 explains the two rounds and no-experience requirement.

## Approved narrative
Student/group photograph over moving lake, attached upper-right prize starburst →1/4 At The Surface →2/4 Beneath The Surface →3/4 Understanding The Science (two exact paragraphs, one parked horizontal transition) →4/4 What’s The Challenge (How It Works, Round One, supplied inspiration collage, Round Two) →unnumbered deep-water registration. On mobile the collage follows Round One and precedes Round Two. The combined fourth section uses the organizer’s exact two-round copy:10 ideas advance, then selected participants receive budget/equipment/support, build and showcase, compete for cash awards and public display at tourist destinations. Do not invent funding amounts, dates or selection mechanics.

## Architecture
Astro static HTML and responsive CSS deliver the complete content and registration independently of JavaScript. A lightweight bootstrap progressively imports one Three.js R6 renderer. `src/scripts/glhc003/timeline.mjs` maps actual chapter layout to a deterministic native-scroll camera/prose timeline, with reading holds on both science panels. The shared scene detects the integrated homepage; `/prototype/glhc-002` retains its isolated camera/timeline behavior.

R6 water and approved finishes remain the baseline: original yellow and underwater materials, silver upper framework, reflective dark-blue solar glass, one procedural sky/water grid and shared 1.25× CPU/GPU wave clock. The organizer explicitly authorized a bounded model revision after the orbit revealed the sides: grids on all three solar panels, a long white black-capped probe and short black probe inside the cage, and removal of the upper cage plate. The lower plate remains. Shared GLB is now 188,892 bytes; both routes use it. No water-engine research or broader geometry redesign is part of GLHC-003.

## Content and registration
- Hero: supplied `team-lab.webp`, full 638:480 composition, no removed background or cropped faces.
- Research support: supplied `team-water.webp`; glider is not the protagonist.
- Inspiration: supplied square `glhc-communication-collage-{640,1080}.webp`, one complete image depicting three visual regions. Describe as inspiration, not prior entrants' work.
- Official organizer-supplied registration destination: `https://luma.com/pz0iw2m7`. `public/site-config.js` is the single configuration. Astro reads it at build time for real no-JS links; runtime reads the same configuration. All CTAs use HTTPS, `_blank`, `noopener noreferrer`.
- Do not invent event dates, venue, fees or registration availability. Current event details belong on Luma.

## Progressive enhancement
The full story remains readable without JavaScript, with OS/user reduced motion, when WebGL fails and after the 10-second readiness timeout. Static views present both science paragraphs in order. Native scroll is never intercepted. Retry starts a fresh bounded initialization. The homepage's controls/copy are DOM content, not a rendered canvas interface.

Organizer-requested intro: on JavaScript-enabled loads, a full-screen navy
preloader displays “Into art, science, technology, or just curious? This event is
for you.” Text fades in over1.1s; after6s the whole overlay/text fades out over.7s.
Scene loading starts normally underneath, without waiting for this timer. Inline
dismissal is independent of the scene/bootstrap, and restores scroll and inert
content. No-JS skips the overlay; reduced motion keeps the6s message without fades.
This timed introduction does not assert that rendering has completed in6s.

## Current initiative and acceptance
GLHC-003 replaced the superseded glider-led root homepage and merged via PR#2 as `908c22f`. PR#3 subsequently merged as `386060d`; the current hero callout/prize follow-up is on `codex/hero-cash-prize`, based on that main. The organizer approved R6 visually after PR#1; physical-device performance acceptance remains open. Source merge does not verify production deployment. See `NOW.md` and `docs/GLHC-003-UAT.md` for exact verification boundaries.

## Release controls
No custom registration backend, fabricated scientific telemetry, interactive data-art simulator, interaction gates beyond the organizer-requested six-second intro, additional horizontal chapters or glider-led opening. Image publication rights and representative physical iOS/Android/network readiness must be checked before launch. Do not merge or deploy GLHC-003 without organizer approval.

Follow `AGENTS.md` and `AGENT-WORKFLOW.md`; the active implementation agent owns durable context until its handoff is published.

Typography follow-up: body and controls use locally hosted Google Sans with
preload, `font-display:swap` and included OFL license; heading typography remains
separate. See `uat/glhc003/font-review/` for the final font-loaded review.

Latest hero direction (2026-10-21) uses the event name as the main heading,
yellow italic Challenge, only the solo/team creative-project paragraph beneath
the rounded-corner photo, two yellow pill section links, a header-only yellow registration shortcut, spinning prize shape and
centered supplied animated scroll SVG. Manual motion preference is in the footer;
OS reduced motion remains automatic. This supersedes older invitation copy and
visible winning-team caption placement. “What’s this about?” links to section01
(`#surface`); “What’s the challenge?” links to section4 (`#challenge`). The old
`#how-it-works` fragment remains within section4 as a compatibility anchor.
Both hero links and its scroll cue use a3.2-second eased,
interruptible scroll when motion is enabled. Manual wheel/touch scrolling stays
native. Native anchors honor static/reduced motion with immediate movement and
remain available without JavaScript. The prize qualification remains accessible
and appears visibly in registration.

Hero sizing responds to viewport height and width: portrait content distributes
space between the title, full photograph, paragraph and buttons, reserving a small
area for the scroll cue. Short landscape switches to two columns and side-by-side
links. Preserve readable text/tap sizes and natural page growth for enlarged text;
do not force a fixed-height clipped hero.

Surface-to-science camera contract: one full reversible orbit about the buoy
finishes before waterline crossing. The approved underwater camera/target must
remain identical. Orbit moves the camera and framing target, not the buoy asset.
Smooth the unrotated camera/target and orbit progress together before applying
the rotation. Never interpolate Cartesian positions between rotated orbit points:
that cuts across the circle and changes radius during uneven/reverse scrolling.
The eased angle continues to settle at the orbit endpoint; the approved sensor
camera and target remain exact once settled. Prototype camera behavior is separate.

The integrated science chapter is220svh (260svh in short landscape), with its
horizontal reveal across22–62% of the parked scroll interval. This reduces
vertical travel about47% versus the previous280svh/22–72% interval, preserving
settled reading holds and reversible camera/paragraph behavior. Static science
remains normal document flow; the isolated prototype timing is unchanged.

Latest section4 heading refinement (2026-10-22): only “4/4: How it works” appears
as a small accessible section heading; repeated large challenge heading and extra
kicker are removed. Titles are “Round 1 - Submit Your Idea” and “Round 2 - Bring
Your Idea to Life”; subtitles are “Open To Everyone” and “Build & Showcase”.
Full body copy, mobile collage order and section4 navigation remain unchanged.

Latest hero/prize direction (2026-10-23): use CASH Prizes, with no specific dollar amount or single-winning-team implication. Hero starburst, accessible caption, metadata and registration share this wording. A yellow rectangular annotation inside the photo’s bottom-right reads “YOUR IDEA COULD BE FEATURED” / “AT TOURIST ATTRACTIONS ↗”. It is static display text, sized to the photo container; retain full photo composition and responsive hero fit.

CTA wording (2026-10-23): both header and ending links display “Attend the info session”, retaining the centrally supplied Luma URL and secure new-tab behavior. Do not invent dates or session details; internal registration classes/data attributes remain for configuration compatibility. Current follow-up `codex/info-session-cta` is based on main595f8c0 after PR#4 merged.

Submission dates (organizer-supplied2026-10-23): hero displays “Idea Submissions OPEN: Nov 5th.” and “Idea Submissions CLOSE: Dec 3rd.” on separate lines beneath the description. No year, timezone or cutoff time was supplied; do not infer them. Dates and description share one responsive content group to preserve hero layout.

Submission countdown (confirmed2026-11-04): opening is November5,2026 at5:30pm Eastern, fixed instant2026-11-05T17:30:00-05:00 in public site config. Hero opening line displays H:MM:SS until submissions open at5:30pm ET, recomputed from wall time each second and on visibility/pageshow; at zero it reads Idea Submissions are OPEN. Closing date remains Dec3, and no-JS retains the readable opening date/time. Do not base the target on visitor local timezone or reset it on refresh.

Countdown date suffix: append “on 5 Nov.” after the5:30pm ET target in the live
line; target instant/OPEN transition remain unchanged. Compact layout verified.

Submission launch (2026-11-05): at the fixed 5:30pm Eastern opening instant,
the countdown becomes “Submit an idea today! No build required.” First hero
button now reads Submit an Idea and opens accessible template/fill/email
instructions. To Edward.Millar@uwindsor.ca; CC info@raeonhacks.com. Anyone can
submit without technical knowledge; advisors support selected ideas. Shared
instructions also appear without JS/dialog support. Downloaded DOCX is unchanged
at organizer request; its .ca CC is awaiting the organizer's later file update.
The website's .com CC is explicitly confirmed. Do not silently edit the template.

Final template follow-up (2026-11-05): organizer supplied complete replacement DOCX, hosted unchanged on PR#8. Both submission instructions now use Edward.Millar@uwindsor.ca and CC info@raeonhacks.com, matching the modal. Template-address issue resolved. Build and exact HTTP download checks pass; evidence uat/glhc003/submission-launch/updated-template-results.json. Prior template references/hashes are historical. Next action: organizer reviews PR#8. No merge/deployment performed.

Submission guidance follow-up (2026-11-05): before the DOCX download, both modal and no-JS instructions include the organizer-supplied SharePoint presentation link (secure new tab) and explain that ideas may communicate water-quality data OR showcase lake movement. Examples include temperature/current-speed conditions and an Arduino-controlled sculpture reflecting wave patterns. Idea-only submissions require no technical knowledge or working build. Presentation content/public sharing could not be verified through web access; do not claim it was inspected.

2026-11-18 info-session details: A separate, in-person event is scheduled Thursday, November 26, 2026 at 5:30 PM Eastern, Joyce Entrepreneurship Centre, second floor, next to the Engineering Building. University of Windsor lists JEC at 2455 Wyandotte St W. The event button opens a dedicated modal and Google Maps search link; existing submission and previously configured Luma chooser remain unchanged. No virtual attendance or registration URL has been stated for this event.

2026-11-18 calendar integration: Event Info Session CTA now reads "Attend the Info Session". Modal/no-JS fallback provide a native disclosure under the Google Maps button. The prefilled Google Calendar link and downloadable .ics reserve Thursday November 26 2026 from 5:30 to 6:30 PM EST as an editable placeholder, not an asserted event end time. The .ics carries 1-day and 1-hour display reminders; the Google provider uses its user's reminders/preferences. No calendar insertion occurs automatically without user action.

2026-12-18 organizer phase update: Round 1 submission deadline Dec 3, 2026 is past; do not advertise new submissions or the Nov 26 info session. Site primary CTA is "What’s the challenge?" to #challenge. Public message is "Round 1 submissions are closed. Round 2 is underway." Do not claim specific finalists or winners absent organizer confirmation. Dormant components may remain in source history but must not be imported onto the homepage.
