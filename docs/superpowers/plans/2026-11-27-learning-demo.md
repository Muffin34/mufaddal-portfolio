# Interactive Learning Demo Implementation Plan

**Goal:** Feature Hostile Fire Events above the e-learning videos, with an embedded viewer and an external fallback.

**Approved design:** The user approved the course screenshot, title, short brief, Launch Demo overlay, and separate-tab option. Keep the existing two work categories and do not alter the newer static homepage.

**Approaches:** Use the existing hosted demo in an on-demand iframe. A plain link loses the on-site experience; copying the course would create a second version to maintain. Reuse the existing native dialog for focus restoration and dismissal.

**Architecture:** Add one content-driven React component and scoped CSS. Store editable details in work.json and expose matching Decap fields. Reuse the site's type, colors, and button patterns. Use an actual screenshot, not a fabricated project mockup.

**Constraints:** No new dependencies. No invented client, authorship, certification, tools, or outcome claims. Label as a prototype. Do not change existing video ordering. Load the course only after activation. Keep the close control and external link reachable on small screens.

## Tasks
- [x] Write and run a failing content regression test.
- [x] Add editable content, screenshot, CMS fields, preview, and on-demand viewer.
- [x] Test rendered preview/viewer contracts; run build and lint.
- [x] Check desktop/mobile layout, embedded interaction, close/focus behavior, and external link in the browser.
- [x] Review changes, commit and push, then verify the published Netlify page.

## Review Focus
- Remote course failure: external link remains available; a slow load cannot trap users.
- Mobile: no page overflow; the external course remains available without entering the overlay.
- CMS: disabled or absent demo leaves existing films intact.
- Privacy: no course iframe request until Launch Demo is activated.
- Existing work: all 20 learning and 7 broadcast/promo films retain their ordering.

## Verification
Run `node --test tests/interactive-demo.test.mjs`, `corepack pnpm build`, and `corepack pnpm lint`. Browser checks use the real cross-origin course, not a mocked iframe. Base revision: f12f3d2.

## Findings
- Four automated tests pass. Build and lint pass.
- Real embedded course video reached readyState 4 and played after Start course.
- The shared dialog captured focus after React autofocus, losing the launcher. Remove premature autofocus and close the dialog during effect cleanup before restoring focus, including Strict Mode replay.
- Retested close and Escape: focus returns to Launch demo; no iframe remains. Existing video dialog focus restoration also passes.
- No page overflow at 320px, 390px, or desktop. The external course itself remains desktop-oriented; a separate-tab option is always visible.
- Independent review was unavailable due to agent usage limits. Completed a direct code review; final build and live deployment checks remain the publication gate.
- Published feature commit 1cfa6dd on 2026-11-29. Netlify served matching app-BQLFwlsP.js and app-CkrsXqwr.css assets. Live course playback reached readyState 4 and 7 seconds; closing removed the iframe and restored Launch demo focus. Preview loaded at its original 1254px width.
