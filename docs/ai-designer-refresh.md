# AI-powered motion designer refresh

## Direction

Primary positioning: Senior AI-Powered Motion Graphics Designer. Hands-on
storytelling, motion, Gen AI production and finishing come first. Leadership
and repeatable workflows support that positioning rather than replacing it.
The user asked to proceed without further approvals on 15 December 2026.

## Reversible Starting Point

Git tag `checkpoint/before-ai-designer-2026-12-15` points to `79278e8` and is
pushed to GitHub. Restore that tree in a new commit if a rollback is requested;
do not force-push or discard later content edits.

## Design

- One React experience for home and work, using the existing content JSON and CMS.
- White/off-white canvas (#fbfcfd), charcoal (#20282b), muted gray (#526169),
  teal (#28644f), pale blue (#edf3f8), and restrained gold (#d3ad61) for awards.
- Existing Sora headings and Inter body retained. Fixed-size responsive type
  steps, 16px readable body, left alignment, no negative tracking.
- Compact introduction with the name, explicit role, short pitch and direct
  work/resume actions. Real project thumbnails visible immediately below it.
- Selected work: TB365, AI course intro and the learning prototype. Each shows
  what the project is, personal contribution and an explicit action.
- Awards remain gold, linked to official project recognition, not a claim of
  sole authorship. Detailed CGI, workflow and experience stay expandable.
- No preloader, custom cursor, scroll takeover or viewport-filling name marquee.
  Keep only subtle background/client-strip motion with pause and reduced-motion.
- Persistent Home and sticky navigation; mobile menu and dialogs keyboard-safe.

## Content Rules

- Thinketh Media 2020-2024 is a contract engagement renewed annually.
- Keep 6+ years, 300+ videos, 30+ learning modules, 10+ team members from the
  user's existing approved information. Omit the unqualified 50% headline
  because measurement provenance remains unconfirmed.
- Interactive prototype: scripting, storyboards, narrative, shots, Gen AI,
  voiceover/video, UI design and post-production; no software development credit.
- AI course work uses "Gen AI workflow", not named AI tools.
- Preserve all 20 learning films, 7 broadcast/promo films, weak-work ordering,
  CGI galleries, source credits, resume/contact links and Identity recovery.
- Create a text-readable resume aligned with the same facts; retain the original
  Dropbox reference in version history. No fabricated metrics or awards grades.

## Implementation / Verification

1. Add regression tests for positioning, contract, credits, preserved work and routes.
2. Unify homepage routing; update content, CMS fields and page metadata.
3. Build concise homepage and readable shared styling; preserve functional players.
4. Produce and visually inspect the text-readable resume.
5. Run tests, lint and production build.
6. Check desktop/mobile layouts, images, navigation, filters, dialogs, demo,
   reduced-motion and resume link. Do not submit the contact form.
7. Commit/push, verify the live deployment, and record results.

## Verified 15 December 2026

Published `30db18a` to the production site. Lint, build and all 10 content
and rendering tests passed. The browser checks passed on the production
preview and Netlify (home at 320, 390, 768, 1280 and 1440px; work at 390
and 1440px). No horizontal overflow, broken images or page errors observed.
Both featured players advanced, the embedded course loaded, and all ten
gallery images opened. The live one-page PDF matched the generated copy.
The contact form was not submitted.

Regenerate the committed PDF after experience changes with
`python scripts/build_resume.py` on Windows with Arial and ReportLab.
Run the browser checks with Edge and Playwright installed:
`node tests/browser-check.mjs https://mufaddalkachwala.netlify.app`.
