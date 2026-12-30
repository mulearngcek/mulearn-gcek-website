# AI agent instructions for μLearn GCE Kannur

This is the official student community website at Government College of Engineering, Kannur. These instructions apply to the whole repository, including Codex and other coding agents.

## Start with the existing project

Take ownership of the requested outcome. Inspect the working tree and assigned branch first. Check for concurrent changes before touching shared files. Preserve contributors’ work and keep edits focused. Make reasonable implementation decisions independently. Ask only when a genuine ambiguity prevents a sound choice.

Before modifying the frontend, read all of the following.

1. [DESIGN.md](DESIGN.md) and the appropriate [approved visual references](docs/design-reference/).
2. [README.md](README.md) and the [content editing guide](src/content/README.md).
3. [Global styles and design tokens](src/app/globals.css) and the [root layout and fonts](src/app/layout.tsx).
4. The relevant route, existing components, content modules, helpers and tests. Inspect the rendered page and how the affected feature currently works, including shared effects on other routes.

## Preserve the approved design

**The current visual identity is approved and frozen.** The implementation and the December 2026 baseline tagged `design-baseline-v1` are the reference. Extend the established language. Never redesign an existing page without an explicit user request for a redesign.

- Adding functionality, content, images, events, initiatives or team members gives no permission to redesign the site. Keep unrelated surfaces unchanged.
- Preserve typography, palette, hero illustration, headline treatment, navigation identity, buttons, spacing rhythm, layouts, illustration language, responsive behaviour, interaction patterns and accessibility.
- Reuse existing components and tokens first. When a new component is necessary, derive it from the closest existing example. Match hierarchy, breakpoints, focus and motion. Follow the do and don’t examples in DESIGN.md.
- Keep the chapter youthful, clean, authentic and welcoming to students in every branch. Avoid generic AI or SaaS styling, excessive gradients, glass effects, glows, decorative pills, dashboard patterns, repeated feature cards and unnecessary animation.
- For an explicitly requested design change, implement only the approved scope. When an intentional system change is approved and implemented, update DESIGN.md in the same change. Refresh only affected references with approval, exclude personal information and preserve the original tag. Never silently change visual identity or replace references to conceal a regression.

## Brand, facts and history

- Write **μLearn** and **μLearn GCE Kannur** exactly. Keep **μBuild** and the supplied wordmark intact. Never recase or transliterate the brand. Avoid inventing logos or colours.
- Use concise, friendly, student-led language. Never fabricate events, dates, people, roles, statistics, achievements, sponsors, testimonials, registration links, social profiles or contact information. Give real examples appropriate context.
- When details are unavailable, leave optional fields empty, omit the section or use its existing fallback. Clearly label the wider μLearn platform. Never present it as a chapter invitation.
- Preserve historical rosters, original artwork, events, albums and permanent URLs unless the user explicitly instructs otherwise. Keep unannounced records, photos and private links out of source control, public files and builds. A hidden link does not protect a public file.

## Maintain content through data and assets

New Execom years, members, events, albums, photos, social links and initiatives should normally require only content or asset changes. Never hardcode a year, a member list or a new event into presentation components. Follow [the editing guide](src/content/README.md) for field shapes and paths.

| Task | Change and verify |
| --- | --- |
| Join, social and contact links | Edit `src/content/site.ts`. Use verified URLs and email. Check the header, Join page, relevant actions and footer. |
| Copy and initiatives | Edit `src/content/home.ts`, `about.ts`, `contact.ts` or `initiatives.ts`. Preserve stable IDs, especially `mbuild`. Check the home links and `/initiatives` anchors. |
| Events | Append verified records to `src/content/events.ts`. Use Asia/Kolkata local dates and times. Preserve `src/lib/events.ts` and the browser calendar refresh. Check exact end times, archive placement, registration visibility and album links. |
| Albums and photos | Edit `src/content/gallery.ts` and add approved local media. Keep stable slugs, native dimensions, meaningful alt text and useful captions. Separate Announcement artwork from photography. Check the cover, filter, album and lightbox. |
| Committee members | Edit the appropriate `src/content/execom/<year>.ts`. Use stable IDs, year-specific groups and roles, optional focal points, approved socials and featured IDs. Verify each portrait against a labelled source. Preserve the contributor-confirmed spelling Mohammed Aaqib. |
| New committee | After official announcement, add the approved data file and photos and register the year in `src/content/execom/index.ts`. All registered years are public. Change `currentYear` there only upon official handover. **Never infer or replace the active team from the calendar year.** Keep prior years. Check `/team`, `/team/<year>` and the home preview. |

Use meaningful filenames and the existing `public/brand/`, `public/hero/` and `public/images/` conventions. Organize team portraits by year and event or gallery files by year and slug. Reuse images across references without duplicating files. Preserve original sources. Use `next/image` with appropriate dimensions, responsive sizes, priority only where justified and lazy loading below the fold. Keep poster edges visible, portraits undistorted and the initials fallback available.

For new photographs use Python 3 with Pillow and `python3 scripts/prepare-photo.py INPUT.jpg public/images/gallery/YEAR/SLUG/photo-01.webp` with actual paths. The helper refuses overwrites. Record the printed path and dimensions. Use `--edge 800` for portraits. Run `python3 scripts/prepare-team-portraits.py` only for the original 2026 poster workflow. Inspect `.redesign-tools/review/portraits.png` before accepting regenerated media. Keep review sheets local.

## Engineering conventions

- Use npm, `package-lock.json` and the existing Next.js App Router, React, TypeScript and Tailwind CSS stack. See `package.json` and `.github/workflows/ci.yml`. Use Node.js 20 or later per README.
- `src/app/` owns routes, layout, metadata and global styles. `src/components/` holds feature components and shared UI, layout and brand primitives. `src/content/` holds typed data. `src/lib/` holds shared helpers. `public/` holds served files. `scripts/` holds checks and media tools. `docs/design-reference/` contains only approved reference images.
- Prefer static, data-driven pages and server components. Keep client code small and local to interactions that need it. Avoid duplicate logic, unnecessary dependencies, heavy JavaScript, repeated expensive work, oversized assets and unrelated refactoring. Preserve existing behaviour outside the request.
- Introduce a backend, API, database, CMS or authentication only if the task explicitly requires it. Add a dependency only for meaningful value. Work around unrelated environment issues when practical and report genuine blockers.
- Keep semantic HTML, heading order, skip navigation, visible keyboard focus, accessible names, readable contrast, dialog focus containment and return, reduced motion and touch controls. Never trade access or performance for visual effects.

## Development and verification

Run commands from the repository root. Use `npm ci` for a clean dependency install, `npm run dev` for development and `npm run start` for a production preview after building. Stop the development server before building in the same directory. See README for browser prerequisites, deployment settings and `SITE_URL`.

For frontend work, capture the affected views **before** changing them. Preserve the initial results outside the final audit directory. Run the appropriate checks before reporting completion. For a website or content change use the following sequence.

```sh
npm run check:content
npm run typecheck
npm run lint
npm run build
npm run audit:design
```

The production build also runs the content checks. These exercise file references, IDs, relationships and event rollover. The browser audit needs Python 3, `websocket-client` and Chrome or Chromium. Use only a trusted local preview. The audit disables the browser sandbox. Use a regular user account. Pass `-- --output .redesign-tools/before` or `-- --output .redesign-tools/after` to the audit command for separate capture sets.

- Compare relevant before and after screenshots with [the approved examples](docs/design-reference/). Check phone, tablet, laptop and large desktop. The audit checks 320, 375, 390, 430, 768, 1024, 1440 and 1920px and captures 375, 390, 768, 1440 and 1920px. Inspect actual output, including typography, line wrapping, section spacing, alignment, image crops and horizontal overflow.
- Verify loaded images, internal links, section anchors, mobile navigation, keyboard order, focus visibility, Escape, focus return, gallery arrows and swipes, and reduced motion. Test affected states that current data does not exercise in an isolated local fixture. Keep synthetic records out of the chapter content.
- For content-only changes, verify that long names, dates, captions, missing media and new item counts still fit existing layouts. Compare all affected surfaces, including home previews and archive pages. Fix only directly related defects. Keep checks meaningful and report anything unverified.
- For documentation-only changes check links, paths, commands and the relevant diff. When checkpointing website changes, run the full website checks.

## Collaboration and Git

Work only on the assigned branch. Never modify another contributor’s branch, force-push, reset, discard or overwrite their work. Do not push, merge or deploy without explicit approval. Respect any instruction to leave changes uncommitted.

Review the full diff, staged files and untracked files before committing. Stage only intended changes. Exclude secrets, environment files, dependencies, build outputs, browser profiles, temporary screenshots, audit packages and debugging artifacts. Keep approved, privacy-safe design references under `docs/design-reference/` separate from routine captures.

Create focused commits for completed work when authorized. Use the contributor’s configured Git identity. Keep the working tree clean without disturbing unrelated work. Report changes, verification results, material assumptions, remaining blockers, branch, final Git status and any commit hash or tag.
