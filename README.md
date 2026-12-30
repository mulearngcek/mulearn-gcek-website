# μLearn GCE Kannur

Student community website for Government College of Engineering, Kannur. Next.js App Router, React, TypeScript, Tailwind CSS and local media. All published content is versioned in this repository.

## Local development

Use Node.js 20 or later and npm. Start in the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next downloads Archivo and Plus Jakarta Sans at build time and serves them locally.

## Before sharing a change

Stop the development server before building in the same directory.

```sh
npm run typecheck
npm run lint
npm run check:content
npm run build
npm run audit:design
npm run start
```

The build runs content checks automatically. These include local file references, roster integrity, date boundaries and cross-links. CI runs type checking, lint and build on pull requests and pushes to main.

The browser audit needs Chrome or Chromium, Python 3 and `websocket-client`. Use a virtual environment if needed. The script starts a local production preview, checks eight widths from 320 to 1920px, verifies links, images, focus, touch, archives and dialogs, and saves screenshots and results under `.redesign-tools/audit/`. Set `CHROME_BIN` for a custom browser path. It uses a temporary profile and disables the Chrome sandbox. Run it only as a regular user against trusted local builds.

## Design and Contribution Guidelines

The visual identity of μLearn GCE Kannur is approved and frozen. Read [DESIGN.md](DESIGN.md) and [AGENTS.md](AGENTS.md) before frontend work. Compare affected pages with the [approved visual references](docs/design-reference/). Redesign only when explicitly requested.

Follow the [content editing guide](src/content/README.md) to add events, albums, photos, initiatives, links or an Execom year through `src/content/` and `public/`. Keep existing components, tokens, interactions and archive URLs intact. Verify the new content on mobile and desktop.

Routes live in `src/app/`, components in `src/components/`, and calendar and link helpers in `src/lib/`. The browser clock refreshes event groups in Indian time after hydration.

## Annual handover

1. Keep all previous committee files, announcements, portraits and permanent year URLs.
2. After the announcement, add the approved roster and photos. Register the year and change `currentYear` in `src/content/execom/index.ts` when the handover is official.
3. Verify every name, role, link and photo against the approved source. Check both `/team` and the permanent year page on mobile.
4. Review chapter invites, account ownership, event reports and the next committee’s access to hosting and domain management. Keep credentials outside the repo.
5. Run the checks above and review screenshots before requesting publication.

## Deployment

Use a Next.js-compatible host with image optimization. Build with `npm ci` and `npm run build`. On a Node host, serve with `npm run start`. No database or separate API is required.

Set `SITE_URL` to the confirmed public HTTPS origin in the build environment. The sitemap, robots sitemap reference and absolute social image URL depend on it. Without it the sitemap is empty. Verify `/robots.txt`, `/sitemap.xml`, `/brand/share.png` and each chapter link in an authorized preview. Publish only after chapter approval.
