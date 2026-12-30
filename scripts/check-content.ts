import { strict as assert } from "node:assert";
import { statSync } from "node:fs";
import { resolve, sep } from "node:path";
import {
  committees,
  currentTeam,
  currentYear,
  findTeam,
} from "../src/content/execom";
import { events, type ChapterEvent } from "../src/content/events";
import { albums, type Photo } from "../src/content/gallery";
import { initiatives } from "../src/content/initiatives";
import { hero } from "../src/content/home";
import { links } from "../src/content/site";
import { timeline, instant, endTime } from "../src/lib/events";

function ids(values: string[], context: string) {
  const seen = new Set<string>();
  for (const key of values) {
    assert(
      /^[a-z0-9]+(-[a-z0-9]+)*$/.test(key),
      context + " invalid identifier " + key,
    );
    assert(!seen.has(key), context + " duplicate " + key);
    seen.add(key);
  }
  return seen;
}

function file(src: string) {
  const path = resolve("public", "." + src);
  assert(
    src.startsWith("/") &&
      path.startsWith(resolve("public") + sep) &&
      statSync(path).isFile(),
    "Invalid file " + src,
  );
}
function photo(p: Photo) {
  file(p.src);
  assert(
    p.alt.trim() && p.width > 0 && p.height > 0,
    "Missing alt or dimensions " + p.src,
  );
}
function url(value: string) {
  assert(new URL(value).protocol === "https:", "Expected HTTPS link " + value);
}
function validLocal(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(value))
    return false;
  const date = new Date(value.slice(0, 10) + "T00:00Z");
  return (
    Number.isFinite(date.valueOf()) &&
    date.toISOString().slice(0, 10) === value.slice(0, 10)
  );
}
function validateEvent(event: ChapterEvent) {
  assert(
    validLocal(event.start) && (!event.end || validLocal(event.end)),
    event.slug + " invalid date",
  );
  assert(
    endTime(event) >= instant(event.start),
    event.slug + " ends before start",
  );
  if (event.poster) photo(event.poster);
  if (event.registration) url(event.registration);
  if (event.report) url(event.report);
  if (event.album)
    assert(
      albums.some((a) => a.slug === event.album),
      "Missing album " + event.album,
    );
}

ids(
  committees.map((t) => String(t.year)),
  "Execom years",
);
assert(
  currentTeam && currentTeam.year === currentYear,
  "Current Execom must be published",
);
assert.equal(
  findTeam("2026")?.members.length,
  17,
  "Preserve the published 2026 roster",
);
for (const team of committees) {
  assert(
    /^\d{4}$/.test(String(team.year)) && team.members.length,
    "Invalid committee " + team.year,
  );
  const groups = ids(
    team.groups.map((g) => g.id),
    "Groups " + team.year,
  );
  const members = ids(
    team.members.map((m) => m.id),
    "Members " + team.year,
  );
  for (const member of team.members) {
    assert(groups.has(member.group), "Unknown group for " + member.name);
    assert(
      member.name.trim() && member.role.trim(),
      "Missing name or role " + member.id,
    );
    if (member.photo) file("/images/team/" + member.photo);
    Object.values(member.socials ?? {}).forEach(url);
  }
  for (const id of ids(team.featured ?? [], "Featured members"))
    assert(members.has(id), "Unknown featured member " + id);
  for (const group of groups)
    assert(
      team.members.some((m) => m.group === group),
      "Empty group " + group,
    );
}
ids(
  albums.map((a) => a.slug),
  "Albums",
);
for (const album of albums) {
  assert(
    album.photos.length > 0 && /^\d{4}$/.test(String(album.year)),
    "Invalid album " + album.slug,
  );
  assert.equal(
    new Set(album.photos.map((p) => p.src)).size,
    album.photos.length,
    "Duplicate photo " + album.slug,
  );
  if (album.teamYear)
    assert(
      findTeam(String(album.teamYear)),
      "Unknown Execom " + album.teamYear,
    );
  album.photos.forEach(photo);
}
ids(
  events.map((e) => e.slug),
  "Events",
);
events.forEach(validateEvent);
assert(
  ids(
    initiatives.map((i) => i.id),
    "Initiatives",
  ).has("mbuild"),
);
for (const [key, value] of Object.entries(links)) {
  if (!value) continue;
  if (key === "email")
    assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "Invalid email");
  else url(value);
}
for (const path of [
  "/brand/favicon.png",
  "/brand/mulearn-wordmark.png",
  hero.image,
  "/brand/share.png",
])
  file(path);
console.log(
  "Content valid:",
  committees.length,
  "committees,",
  events.length,
  "events,",
  albums.length,
  "albums",
);

// Boundary fixtures are only used by the checks, never by site content.
const sample: ChapterEvent = {
  slug: "test",
  title: "",
  category: "",
  description: "",
  start: "2028-02-29",
};
const midnight = Date.parse("2028-02-28T18:30:00Z");
assert.equal(instant(sample.start), midnight);
assert.deepEqual(timeline([sample], midnight - 1).upcoming, [sample]);
assert.deepEqual(timeline([sample], midnight).ongoing, [sample]);
assert.deepEqual(timeline([sample], midnight + 86400000 - 1).ongoing, [sample]);
assert.deepEqual(timeline([sample], midnight + 86400000).past, [sample]);
const span = { ...sample, start: "2028-02-29T23:45", end: "2028-03-01T01:15" };
const end = Date.parse("2028-02-29T19:45:00Z");
assert.deepEqual(timeline([span], end - 1).ongoing, [span]);
assert.deepEqual(timeline([span], end).past, [span]);
assert.throws(() => validateEvent({ ...sample, start: "2027-02-29" }));
assert.throws(() => validateEvent({ ...sample, start: "2026-12-01T25:30" }));
assert.throws(() => validateEvent({ ...sample, end: "2028-02-28" }));
assert.throws(() => ids(["dup", "dup"], "test"));
console.log(
  "IST rollover, leap day, overnight, date and duplicate checks passed",
);
