# Chapter content guide

Keep unannounced names, photos and invitations outside the public repository and build. Commit only verified information that the chapter has permission to publish.

## Copy and links

Edit `site.ts` for navigation, official URLs, chapter registration (`joinUrl`), community invitation, email, Instagram and LinkedIn. Leave unknown values empty. The Join page links to the wider μLearn platform until a local invitation is configured. Use `home.ts`, `initiatives.ts`, `about.ts` and `contact.ts` for the main copy.

## Add photographs

Use short lowercase filenames separated by hyphens. Keep originals backed up separately. Use a single file for any image referenced from multiple places.

| Material | Path under public/ |
| --- | --- |
| Wordmark, favicon and social preview | `brand/` |
| Homepage artwork | `hero/` |
| Initiative media | `images/initiatives/<slug>/` |
| Team photos | `images/team/<year>/portraits/` |
| Event photos and posters | `images/events/<year>/<slug>/` |
| Other albums and announcements | `images/gallery/<year>/<slug>/` |

Optional helper using Python 3 and Pillow, run at the project root after replacing the paths.

```sh
python3 scripts/prepare-photo.py INPUT.jpg public/images/gallery/YEAR/SLUG/photo-01.webp
```

This corrects orientation, limits the long edge to 1600px, preserves proportions and prints the path and dimensions. Use `--edge 800` for portraits. It refuses to overwrite an image. Add descriptive alt text. Keep poster edges and lettering visible.

## Add an album

Append an object to `albums` in `gallery.ts`. Give it a unique stable `slug`, `title`, numeric `year`, `category` and a nonempty `photos` array. Each photo needs `src` starting with `/images/`, `alt`, `width` and `height`. Optional fields are `caption` and CSS `position`. The first image is the cover.

Use Event, Workshop, Campus or Community for photos. Use Announcement for artwork and optionally set `teamYear` to link the published roster. Keep the newest albums first. The homepage shows up to two photo albums. Year filters appear once there are multiple years.

## Add an event

Append to `events` in `events.ts`. Supply `slug`, `title`, `description`, `category` and `start`. Optional fields include `end`, `venue`, a `poster` photo object, HTTPS `registration` and `report` URLs, and `album` containing a published album slug.

Use Indian local time in `YYYY-MM-DD` or `YYYY-MM-DDTHH:mm` format. A date-only end includes the full day. A timed event closes at its exact end time. Without an end, it closes at the end of its start day. Registration disappears after the event. The archive groups by the start year.

## Publish an Execom

1. After approval, copy the structure of `execom/2026.ts` into a new year file. Replace all member and group data. Use stable IDs and match each member’s `group` to a group ID. Set the numeric order per group. Each year can have a different structure.
2. Add portraits. A member’s `photo` is relative to `/images/team/`, including the year. Use `photoPosition` for a focal point. Omit unavailable portraits to show initials. Add only approved `socials` and optional `domain`. Select up to four member IDs in `featured`.
3. Import and append the committee in `execom/index.ts`. All registered years are public.
4. Change `currentYear` when the new team takes office. Check `/team`, `/team/<year>` and the homepage. The calendar never switches committees automatically.

For the original 2026 sources only, `python3 scripts/prepare-team-portraits.py` regenerates the crops and poster WebPs from the preserved JPEGs. Compare the labelled source rows in `.redesign-tools/review/portraits.png`. Retain the contributor-confirmed spelling Mohammed Aaqib.

Run `npm run check:content` and follow the [release checks](../../README.md).
