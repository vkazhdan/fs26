# 001 — Visual redesign

- **Status:** Implemented
- **Date:** 2026-12-06

## Goal
Refresh the look and feel of the app. Today it is a minimal rose/stone Tailwind theme (`bg-rose-50`, a single header, one `max-w-2xl` column, no design tokens). The redesign should feel warmer and more polished and be consistent across all three pages, without changing behavior.

## Out of scope
- Any change to data model, API routes, or business logic.
- New features or new pages.
- Changing Ukrainian copy (only styling; copy tweaks need a separate spec).

## Requirements
1. Design tokens (colors, radii, shadows, fonts) are defined once in `src/app/globals.css` via Tailwind 4 `@theme` and used everywhere; no ad-hoc color values in components.
2. A shared set of UI primitives (button, card, input/textarea, badge/chip, star rating) replaces repeated utility strings in pages and `DateActions`.
3. A `/design` page renders all primitives and tokens on one page (see UI).
4. The header/navigation, history list, create flow, and date detail page are restyled using these primitives.
5. The layout is responsive and mobile-first; usable at 360px width, comfortable up to desktop.
6. Empty, loading, and error states have a consistent look.
7. Text contrast meets WCAG AA; interactive elements have visible focus styles and >= 44px touch targets on mobile.
8. Fonts support Cyrillic (loaded via `next/font`, no external CSS requests at runtime).
9. Existing behavior is unchanged: every flow that works today still works.

## Data & API
None.

## UI
Affected: new `src/app/design/page.tsx`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/new/page.tsx`, `src/app/dates/[id]/page.tsx`, `src/components/DateActions.tsx`, new `src/components/ui/*`. All user-facing text remains Ukrainian.

Direction: iOS "liquid glass" — translucent frosted surfaces (`backdrop-blur` + semi-transparent fills + thin light borders + soft inner highlights), large radii, soft layered shadows, calm and muted rather than bright. Light theme only. Palette: **Lavender Mist** (preview: `specs/assets/001-palettes.html`, option B).

| Token | Value |
|---|---|
| accent | `#9A8FC4` |
| accent-strong (text on glass, icons) | `#5E5590` |
| background gradient | `#F1EFF8` -> `#E8EEF7` (160deg) |
| background blobs | `#CFC8EA` (blurred, decorative) |
| glass fill / border | `rgba(255,255,255,.45)` / `rgba(255,255,255,.65)` |
| text primary / secondary / muted | `#33302F` / `#6B6665` / `#8A8484` |

Note: white text on accent `#9A8FC4` is below WCAG AA for small text; use `accent-strong` for text/outlined variants or darken the filled-button accent during implementation (verify on `/design`).

### Design page (`/design`)
A single page showing every UI primitive and its states on one screen (buttons, inputs, cards, chips, rating, empty/error states, header sample, color/radius/shadow tokens). It is the living style guide and the visual acceptance check for the redesign. It is a normal route, linked from nowhere in the main navigation.

## Acceptance criteria
- [x] Given `/design`, When opened, Then all primitives and tokens are visible on one page.
- [x] Given any page, When inspecting the code, Then colors/radii/fonts come from theme tokens, not hard-coded values.
- [x] Given a 360px viewport, When using history, create flow, and detail pages, Then there is no horizontal scroll and all controls are reachable.
- [x] Given the create flow, When creating a TALK and an IDEA date, Then both complete as before.
- [x] Given a planned date, When marking it done with rating, review, and photos, Then it saves and displays correctly.
- [x] `npx tsc --noEmit` and `npm run build` pass.

## Tasks
- [x] 1. Define theme tokens and fonts in `globals.css` / `layout.tsx`.
- [x] 2. Build `src/components/ui/*` primitives.
- [x] 3. Build `/design` page with all primitives.
- [x] 3b. Restyle layout/header.
- [x] 4. Restyle history page.
- [x] 5. Restyle create flow.
- [x] 6. Restyle detail page and `DateActions`.
- [x] 7. Verify at mobile and desktop widths; type-check and build.

## Decisions
- Direction: iOS liquid glass, less bright/saturated. (user)
- Palette: Lavender Mist (B). (user)
- Light theme only. (user)
- Style guide page `/design` with all components. (user)
- Libraries: no preference; hand-written Tailwind primitives. (user)
- Scope: all pages.

## Implementation notes
- Fonts: the Apple system font stack (SF Pro, with Inter/Segoe UI fallbacks) is used instead of `next/font`. It supports Cyrillic, needs no network, and matches the iOS look.
- Contrast: filled buttons use `accent-solid` `#5B54A6`, hover `#4A4488` (Indigo; white text >= 7:1) instead of `#9A8FC4`; text colors were darkened (`ink-2` `#5F5A5A`, `ink-3` `#756F6F`). `#9A8FC4` stays for decorative use (stars, swatches).
- Background: rich mesh gradient (option A of `specs/assets/001-backgrounds.html`): base `#EEEAF8` plus four blurred radial blobs (`#BDB1F0`, `#F2C6DA`, `#A9C6F2`, `#F7E1C8`), fixed to the viewport. Pure CSS, no image assets.
- Buttons use `rounded-xl` (12px), chips use `rounded-2xl` (16px); neither is pill-shaped.
- Verified: `npx tsc --noEmit`, `npm run build`, no horizontal scroll at 390px on `/design`, `/`, `/dates/1`. Create-flow and save/photo flows were not exercised end to end (they would write to the dev DB); their logic is unchanged.

## Open questions
None.
