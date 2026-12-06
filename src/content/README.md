# Editing site content

This folder holds **all the text and data** shown on the site. Components
under `src/components/` read from here — you should not need to touch them to
update content. Copy (headlines, descriptions) and data (events, gallery,
team, links) live together so a future committee member can edit the site
without learning React.

## What lives where

| What you want to change          | File                    | Notes                                                       |
| -------------------------------- | ----------------------- | ----------------------------------------------------------- |
| Events (workshops, hackathons…)  | `events.ts`             | Append to the `events` array; images go in `public/images/events/` |
| Gallery photos                   | `gallery.ts`            | Add to `galleryItems`; images go in `public/images/gallery/<category>/` |
| Team members & groups            | `team.ts`               | Keep `group` matching a group id; photos in `public/images/team/` |
| Site name/tagline, navigation     | `site.ts` (`siteConfig`, `navItems`) | Labels + routes                                  |
| Join URL, email, socials         | `site.ts` (`links`)     | Empty values hide/neutralize those buttons and rows         |
| Home / About page copy           | `home.ts`, `about.ts`   | Plain text + structured lists                               |
| Contact channels (rows shown on the Contact page) | `contact.ts` | Built from `links` in `site.ts` — fill those to activate rows |

See the comment at the top of each file for the exact shape of an entry —
every file includes a filled-in example you can copy.

## Ground rules

- **Never invent content.** Only add real events, photos, and people. Empty
  lists render tasteful "coming soon" states — leave them empty rather than
  adding placeholders.
- **Images first.** A gallery/event/team entry that references a photo needs
  the file to exist under `public/images/…` or the page shows a missing image.
- **Don't invent links.** In `site.ts`, `links.joinUrl` and the socials start
  empty on purpose; fill them only with real destinations.

## Keeping the chapter pages current

Use the content modules above as the single source of truth. A quick update cycle:

1. **After an event:** add its verified title, date, category, and useful participation details to `events.ts`. Add a real image only when it is available and cleared to publish. Past-dated entries automatically move out of the upcoming list.
2. **When the committee changes:** archive the outgoing roster as described in `team.ts`, then update the current groups and members. Check the homepage core-team preview as well as the full team page.
3. **When sharing chapter moments:** add approved, optimized photographs and descriptive alt text to `gallery.ts`; keep announcement artwork identified as artwork rather than presenting it as event photography.
4. **Before publishing:** verify names, dates, roles, links, image paths, and permissions with the chapter. Remove or update information that is no longer current.

There is intentionally no guessed “last updated” date: freshness comes from checking the actual details, not a timestamp that can go stale.

## Running the site locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Verifying changes before committing

```bash
npx tsc --noEmit   # type errors would break the build
npm run lint       # style/lint checks
npm run build      # production build — catches most mistakes
```

CI runs all three on every push/PR to `main`, so a broken change gets caught
there too.
