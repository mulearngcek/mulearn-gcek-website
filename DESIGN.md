# μLearn GCE Kannur design guide

**Approved visual baseline · December 2026 · `design-baseline-v1`**

The rendered website and its source define this design. Preserve them when adding content or functionality. An explicit design request authorizes changes only within its scope. Update this guide when an approved change to the design system has been implemented. Keep the original tag intact.

## Visual references

Start with the relevant full-page capture. Open it at its original width to check scale, wrapping and spacing. These lossless WebP references come from the verified production build, with a 900px viewport height and a device scale factor of 1. The capture process concealed member portraits, individual directory text and identifying parts of the announcement posters. The masks exist only in these references. Use the components for actual portrait and text treatments.

| Page | Approved reference | What to compare |
| --- | --- | --- |
| Home | [Desktop, 1440px](docs/design-reference/home-desktop.webp) · [Mobile, 390px](docs/design-reference/home-mobile.webp) | Headline breaks, illustration size, section order, access to Join |
| About | [1440px](docs/design-reference/about.webp) | Orbit, example on lilac, questions and invitation |
| Initiatives | [1440px](docs/design-reference/initiatives.webp) | Anchor links, μBuild feature and aligned editorial rows |
| Events | [1440px](docs/design-reference/events.webp) | Empty calendar, short copy and single next step |
| Gallery | [1440px](docs/design-reference/gallery.webp) | Announcement artwork, album title and link |
| Execom | [1440px](docs/design-reference/execom.webp) | Year navigation, group spacing and portrait grid |
| Join | [1440px](docs/design-reference/join.webp) | Yellow introduction, paper plane and numbered steps |

The baseline has one published committee, one announcement album and no events. Content can change the page length, number of rows and visible sections. Compare the composition and component behaviour as well as the pixels.

## Identity and voice

Write **μLearn GCE Kannur** for the chapter, **μLearn** for the wider community and **Government College of Engineering, Kannur** for the college. Preserve the Greek μ, the capital L and the exact spelling **μBuild**. Keep names out of uppercase text transformations. [Site configuration](src/content/site.ts) holds the identity, navigation and verified links.

The site welcomes students from every department and year, including people trying a subject for the first time. Its character comes from a student notebook and a campus publication. Large type sets the topic, a drawing shows the activity, and the copy offers a concrete way to take part. Leave room for the reader to see the connection.

- Write as a student speaking to a classmate. Use short sentences, active verbs and everyday examples. Explain unfamiliar community terms when they first matter.
- Preserve “Curiosity loves company.” Use sentence case for prompts such as “What do you want to learn?” and direct actions such as “Join us” or “View album”.
- Make hypothetical examples clear. The classroom temperature sensor on [About](src/app/about/page.tsx) illustrates collaboration. It does not claim a completed chapter project.
- Publish only verified chapter details. Distinguish the wider platform from chapter registration. Omit unavailable destinations.

Use [Logo](src/components/brand/Logo.tsx) as the home link. It loads [the supplied wordmark](public/brand/mulearn-wordmark.png) at intrinsic size 2172 × 724, renders at 122px wide and 140px from `sm`, and keeps a 48px minimum link height. Its `inverted` variant uses `brightness-0 invert` for the dark footer. Keep the aspect ratio, lettering, chapter line and accessible home label. The [favicon](public/brand/favicon.png) and [social preview](public/brand/share.png) are separate assets. The illustrated μ is a graphic motif, never a substitute for the wordmark.

## Colour and contrast

[Global CSS](src/app/globals.css) declares the Tailwind theme. Use its utilities directly. The browser theme colour in [the root layout](src/app/layout.tsx) matches paper.

| CSS token | Value | Current use |
| --- | --- | --- |
| `--color-paper` | `#f8f7f0` | Page, sticky header, menu and footer text |
| `--color-ink` | `#201e22` | Headings, default text, primary action, footer, lightbox and outlines in drawings |
| `--color-ink-soft` | `#514f56` | Introductions, supporting copy and metadata |
| `--color-brand-700` | `#8914bf` | Emphasized words, current route, active years, role text, action hover and home introduction band |
| `--color-purple` | `#9719cd` | Sun, signal, drawn underline, navigation stroke and illustration fills |
| `--color-lilac` | `#e3d8fc` | μBuild feature, About example, directory header, artwork mat and media fallbacks |
| `--color-blue` | `#456ff6` | Action focus outline and illustration details |
| `--color-yellow` | `#ffda4d` | Invitation and Join backgrounds, links on dark surfaces, selection and drawing details |
| Tailwind white / CSS `white` | `#ffffff` | Team preview, action text, lightbox text and purple-band text |

**Choose a pair by surface.** Approximate foreground contrast below is calculated from the opaque colours above. Use these measurements to check for unintended changes.

| Surface | Foregrounds and contrast |
| --- | --- |
| Paper | Ink 15.39∶1, soft ink 7.51∶1, brand-700 6.71∶1 |
| Lilac | Ink 12.20∶1, soft ink 5.95∶1, brand-700 5.31∶1 |
| Brand-700 | White 7.20∶1, yellow 5.28∶1 |
| Yellow | Ink 12.11∶1 |
| Ink | Paper 15.39∶1, white 16.53∶1, yellow 12.11∶1 |
| White | Ink 16.53∶1, brand-700 7.20∶1 |

Preserve readable contrast in normal, hover, selected and keyboard states. Use yellow text on the purple and ink bands. Yellow on paper measures only 1.27∶1. Keep blue for the action focus ring and drawing details. Check the actual composited result for transparency. The footer uses `text-paper/80` and `border-white/20`, the initiative separators use `border-ink/25`, and event and question rules use `border-ink/20`. Rules are supporting detail. Links, current pages and selected years also have an underline or border and semantic state. Text selection is ink on yellow.

## Typography

[RootLayout](src/app/layout.tsx) loads the Latin subsets through `next/font/google`. Archivo sets `--font-archivo` and Plus Jakarta Sans sets `--font-jakarta`. The `@theme inline` mappings are `--font-display: var(--font-archivo)` and `--font-sans: var(--font-jakarta)`. Keep the body on `font-sans` and headings on the display family.

Use one `h1` per route, `h2` for major sections and `h3` for entries within them. The base `h1` through `h4` use Archivo 700, balanced wrapping, line height 1.08 and tracking −0.045em. Component and utility classes refine these values. Select the semantic level independently of the visual size.

| Treatment | Size | Weight | Line height and tracking |
| --- | --- | --- | --- |
| Ordinary body | 1rem | 400 | 1.65, normal |
| `.headline` | `clamp(3.5rem, 7.99vw, 6.95rem)` on wide screens | 750 | 0.96, −0.057em |
| `.page-title` | `clamp(2.7rem, 7.3vw, 6.5rem)` | 700 | 0.99, −0.05em |
| `.section-title` | `clamp(2.25rem, 4.65vw, 4.25rem)` | 700 | 1.02, −0.046em |
| `.eyebrow` | 0.925rem | 750 | Inherits line height, −0.012em |
| `.intro` | `clamp(1rem, 1.4vw, 1.17rem)` | Body | Inherits body rhythm, max 36em, 1.4rem top margin |
| `.nav-link` | 0.91rem | 650 | Inherited |
| `.action` / `.text-link` / `.year` | 0.96rem / 0.95rem / 0.9rem | 700 | Inherited unless a utility overrides it |

The following examples use the browser’s default 16px root for pixel equivalents.

- [Hero](src/components/home/Hero.tsx) keeps explicit line breaks after “Curiosity” and “loves”. The heading switches to 8.45vw at widths up to 900px and `clamp(3.4rem, 16.7vw, 5rem)` at widths up to 719px. It measures 111.2px at 1440px and 65.13px at 390px. Intro copy is `max-w-[27em]` with 16px/24px text, changing to 18px/28px at `sm`. It starts 2.5rem below the heading, 3rem at `sm`.
- The [home introduction](src/app/page.tsx) uses `clamp(2rem, 3.6vw, 3.55rem)` and `max-w-[26ch]`. Its paragraph is `max-w-xl` (36rem). The [join invitation](src/components/home/JoinCTA.tsx) limits the question to 14ch. The About example heading uses 12ch.
- [WhatWeDo](src/components/home/WhatWeDo.tsx) uses `text-4xl sm:text-5xl` for μBuild and `clamp(1.65rem, 2.5vw, 2.3rem)` for row headings. Album and directory group headings use `text-3xl sm:text-4xl`. Member names use `text-lg leading-tight tracking-tight` with wrapping, and roles use `text-sm font-semibold`. Keep the name and role on separate lines.

## Layout and spacing

Use [Container](src/components/ui/Container.tsx) for the common left and right edges. It is centered, full width and capped at **1360px including padding**. Full-width colour belongs on the surrounding section. The Tailwind spacing unit used here is 0.25rem.

| Starting width | Existing behaviour |
| --- | --- |
| Base | 1.25rem side padding, 72px minimum header height, stacked content, two portrait columns |
| `sm` · 40rem / 640px | 2rem side padding, 88px minimum header, three portrait columns, two album-photo columns |
| `md` · 48rem / 768px | Two-column activities and album index, four portrait columns, editorial grids on About and Initiatives |
| `lg` · 64rem / 1024px | 3rem side padding, desktop navigation, group labels beside members, three album-photo columns |
| `xl` · 80rem / 1280px | Desktop navigation gap grows from 1.75rem to 2.5rem |

The hero has its own breakpoints. Preserve them independently of the navigation switch.

- Above 900px, `.hero-grid` centers items vertically in `0.87fr 1.13fr` with a 1% gap. Top and bottom padding use `clamp(3.5rem, 5.2vw, 5.25rem)` and `clamp(4rem, 6.5vw, 6rem)`. At 900px and below the columns are equal.
- At 719px and below, stack copy, actions and then artwork. Padding becomes 2.1rem above and 2.6rem below, with a 1.75rem gap. Center the artwork at `min(100%, 460px)`. The headline’s top margin changes from 1.4rem to 1.1rem.
- Standard `.section-space` uses `padding-block: clamp(3.3rem, 6.5vw, 6rem)`. Compact bands have their own rhythm. The home introduction uses `py-10 sm:py-14` and `sm:grid-cols-[1fr_2.6fr]`. The team preview uses `py-10 md:py-14` and the invitation uses `py-12 md:py-16`.
- Align reading columns to the left. Use the blank area around a short heading to balance longer copy. The [initiatives page](src/app/initiatives/page.tsx) pairs artwork and copy at `1fr 2fr` for μBuild, then heading and explanation at `1fr 1.4fr` from `md`. The latter sections use `mt-12 lg:mt-20`. Their examples have a 2px purple left rule and 1rem inset.
- Allow controls, names and navigation to wrap. Preserve reading order at narrow sizes. The sticky header has a `6.5rem` document scroll offset for anchor navigation. Keep the final action and footer reachable without empty feature panels.

## Illustration language

The signature [studio illustration](public/hero/studio.svg) is a 700 × 554 drawing, rendered at its natural ratio by [Hero](src/components/home/Hero.tsx). It completes the opening viewport without requiring a photograph. Preserve the artwork and the three-line headline together.

**Composition.** Three students face a shared laptop around a broad workbench. The central figure rises above the two side profiles. The purple μ on the screen, the circuit with jumper wires and the yellow note place the work in the foreground. The lilac shape gathers the group against open paper. The paper plane, looping dashed flight path, bulb, spark, crosses and bolt frame the scene. The eye can follow the line of the table back to the headline.

**Line and character.** The drawing uses near-black ink, round caps and joins, and slightly uneven paths. The main group stroke is 3.4 SVG units. Finer lines carry facial expressions, clothing folds, cables and technical details. Solid hair silhouettes, small eyes, curved smiles, glasses and contrasting clothes distinguish the students. Keep the expressions friendly and the shared activity legible at phone size.

**Flat colour and texture.** Blue anchors the left figure, warm yellow the middle, and purple the right. Large areas of light paper and lilac remain visible. Use the hero’s dots and diagonal hatching sparingly. The dot pattern repeats every 7 units, and the 6-unit hatch pattern rotates 34°. The drawing uses additional local fills including `#34204c` for dots, `#ffd34e` for the hoodie, `#fffdf6`, `#faf8ef` and `#ffeede` for light details, and `#ba714c`, `#c17a54`, `#ffa884` and `#dd8e61` for the figures. These are artwork details. Keep UI colours tied to the theme.

**Type annotations.** The chapter label has a purple ✳. Three short rays sit beside “loves” in an inline `48 × 48` view box. The purple stroke under “company.” is an asymmetric filled path in `440 × 28`, positioned at 1% from the left, 92% wide, −0.17em from the bottom and rotated −1°. The word uses the darker brand-700. Preserve the text as selectable HTML and keep annotations out of the accessibility tree.

**Related drawings.** Reuse [Sketches.tsx](src/components/brand/Sketches.tsx). These inline SVGs use a proportionate `viewBox`, `w-full` and `aria-hidden`. Each has a specific purpose.

| Drawing | View box | Use |
| --- | --- | --- |
| `Orbit` | 300 × 206 | Home introduction and About. A thick μ, intersecting solid and dashed ellipses, yellow accents and `currentColor` strokes. |
| `Blocks` | 360 × 270 | μBuild. Outlined isometric modules, code brackets, circuit traces, construction lines and turning arrows. |
| `Plane` | 350 × 200 | Join and 404. Folded paper, ink underside, `#a28bff` wing and dashed path. |
| `CalendarSketch` | 355 × 260 | Events. A tilted calendar, purple binding, blue mark and pencil. |

Blocks, Plane and CalendarSketch use 3-unit main strokes. Orbit uses 2.6 for the ellipses and 23 for the μ. Preserve the changing stroke scale across the drawings. Follow the external hero’s descriptive alt text for meaningful illustrations. Use the inline decorative convention where nearby copy already carries the meaning. Keep technical sketches original and grounded in the subject. A real campus landmark requires a verified reference.

## Component patterns

### Navigation and actions

- [Header](src/components/layout/Header.tsx) sticks at the top on paper at `z-40`. Preserve the left wordmark, centered desktop navigation and right Join action. [Site data](src/content/site.ts) orders Home, About, Initiatives, Events, Gallery and Execom. Join us goes to `/contact`. The current route and its descendants share the parent highlight through `aria-current="page"`. The active stroke is 3px high, set 4px above the link bottom and tilted −3°.
- [MobileMenu](src/components/layout/MobileMenu.tsx) keeps Join visible beside a 44px menu trigger. The full-height paper dialog uses 44px close control and `min-h-14` display-type rows. It closes on selection, Escape or transition to desktop. [Modal](src/components/ui/Modal.tsx) uses a native dialog, scroll locking and [Tab containment](src/lib/focus-trap.ts). Preserve focus restoration to the trigger when it remains available.
- [Button](src/components/ui/Button.tsx) wraps Next Link with `.action`. Use it for navigation such as `<Button href={getJoinHref()}>Join us …</Button>`. The primary style is ink with white text, 50px minimum height, `0.7rem 1.45rem` padding, `0.875rem` gap and 999px radius. Hover uses brand-700. The header variant uses a 44px minimum, `text-sm`, `px-4 sm:px-6` and a purple current state. Use native buttons for tasks such as opening an image.
- `.text-link` is an inline, underlined secondary action. Minimum height is 44px, gap is 0.55rem and the 1.5px underline sits 5px below the text. Hover thickens it to 3px. Arrows in links and actions are 1.2rem. The downward arrow in “What we do” leads to `#explore`.
- The global `:focus-visible` outline is 3px solid `currentColor` with a 5px offset. Action focus uses blue. The unlayered global rule takes precedence over the 4px offset declared in the action layer. Keep focus visible on every background. Preserve the [skip link and focusable main region](src/app/layout.tsx).

### Page composition and data states

| Pattern | Implementation and behaviour |
| --- | --- |
| Opening and sections | [Home](src/app/page.tsx) moves from the paper hero to the purple introduction, activities, conditional events and memories, compact white committee preview, yellow invitation and footer. On inner pages use `.page-title` with selective purple emphasis, then `.section-title` or the existing smaller group headings. |
| Activities | [WhatWeDo](src/components/home/WhatWeDo.tsx) places the illustrated lilac μBuild link beside concise rows with an action, title and arrow. It switches to two columns at `md` with `gap-8 lg:gap-16`. Preserve the `mbuild` ID and the section anchors. |
| Questions | [About](src/app/about/page.tsx) uses native `details` and `summary`, a thin bottom rule and a rotating plus. Keep the whole summary interactive. |
| Events | [Calendar](src/components/events/Calendar.tsx) groups ongoing, upcoming and past entries by time, with past years newest first. The compact version shows at most one per present section. [EventCard](src/components/events/EventCard.tsx) stacks media above copy and switches to a row at `sm`. Keep category, title, local date, venue, description and available actions in reading order. Past events lose registration. Keep report and album links when provided. |
| Empty calendar | [Events](src/app/events/page.tsx) pairs a short explanation and Learning Circles link with CalendarSketch when there are no entries. [EventsPreview](src/components/events/EventsPreview.tsx) omits the whole home section then. |
| Gallery | [GalleryArchive](src/components/gallery/GalleryArchive.tsx) separates Campus memories from Announcements and omits empty groups. Show the year filter only across multiple years. [Albums](src/components/gallery/Albums.tsx) switches to two columns at `md`. One album spans both with its cover beside the title. [PhotoGrid](src/components/gallery/PhotoGrid.tsx) uses one, two and three columns with optional captions. |
| Execom | [Directory](src/components/team/Directory.tsx) puts year navigation and group anchors under the year heading on lilac. Groups follow their own order. At `lg` the label and member grid divide the row `1fr 3fr`. Group spacing is `space-y-14 md:space-y-20`. [MemberCard](src/components/team/MemberCard.tsx) keeps names, optional domains, roles and supplied socials below portraits. |
| Archive controls | Both use `.year` with 44px minimum height, `0.4rem 1rem` padding and a 2px bottom border. Hover and selection use brand-700 and a visible border. Execom links use `aria-current` and permanent year URLs. “Current” identifies the configured team. Gallery filter buttons use `aria-pressed` and update a polite live region. |
| Join | [JoinCTA](src/components/home/JoinCTA.tsx) uses a yellow band, direct question and plane. [Contact](src/app/contact/page.tsx) explains the first steps. Hide empty chapter channels. With no chapter invite, the button reads “Explore the μLearn platform”. |
| Footer | [Footer](src/components/layout/Footer.tsx) closes on ink with the inverted logo and location, two-column navigation, yellow Join link and verified destinations. The final row pairs chapter credit with “Back to top” targeting `#main-content`. Groups wrap on smaller screens. |

## Motion and input

| Cue | Trigger and implementation |
| --- | --- |
| Signal beside “loves” | `pulse 4s ease-in-out 2`. Scale 1 at 0%, 70% and 100%. Scale 1.23 and rotate 8° at 80%. Only the small mark moves. |
| Desktop navigation | Underline scales horizontally from 0 to 1 on hover or current state. Transform duration 170ms with CSS default `ease`. |
| Calls to action | Background and colour transition for 180ms. Link and action arrows translate 2px right and 2px up over 180ms. These use CSS default `ease`. |
| Local illustration feedback | μBuild blocks turn −3° on hover, row arrows turn 45°, and the disclosure plus turns 45° when open. The transition utilities resolve to 150ms and `cubic-bezier(0.4, 0, 0.2, 1)` in this build. |
| Gallery | Photos scale to 1.025 on cover hover. Announcement covers straighten from −6° and 6°. The zoom control fades in on hover or keyboard focus using the default opacity transition. |

The root scroll behaviour is smooth. With `prefers-reduced-motion: reduce`, scrolling becomes automatic and CSS disables animations and transitions, including pseudo-elements. Keep movement behind `motion-safe` where implemented. State changes must remain clear without motion. Avoid continuous loops, entrance sequences, scroll hijacking and any delay before reading or using a control.

[Lightbox](src/components/gallery/Lightbox.tsx) uses an ink full-viewport dialog, white controls, 48px targets, image count and a polite caption. Support Left/Right, Escape, contained Tab navigation and touch. A single-finger swipe must exceed 50px horizontally and 1.5 times its vertical distance. Preserve vertical panning and pinch zoom. Keep previous and next disabled for a single image.

## Photography and media

Use the [content guide](src/content/README.md) for file paths and publishing. Supply approved, meaningful photographs and descriptive alt text. Keep native dimensions accurate and reuse one file across features.

- [MemberPortrait](src/components/team/MemberPortrait.tsx) uses a square frame, `object-cover` and `photoPosition` defaulting to `50% 20%`. The directory caps portraits at 184px with `rounded-sm` corners. Keep faces fully visible. Missing or failed photos show initials on lilac. The visible name remains available alongside the portrait.
- [TeamPreview](src/components/home/TeamPreview.tsx) shows up to four featured members in roster order. Circular portraits are 56px wide, 80px at `sm`, with 3px white borders and `-space-x-3` overlap. The small decorative images have empty alt text. Keep the low-resolution extractions out of large features.
- [PhotoImage](src/components/ui/PhotoImage.tsx) uses `next/image` and caller-provided `sizes`. Natural mode retains native proportions. Cover mode uses `object-cover` and optional `position` within a 3∶2 album cover. Full mode loads eagerly with `object-contain`. Other modes load lazily. On failure, alt text is shown on lilac. The wordmark and hero use priority loading.
- An announcement cover layers up to two intact posters on lilac, each 48% wide and capped at 16rem. The localized `shadow-lg` separates the sheets. Preserve poster proportions and readable labels in albums and events. Event posters are capped at 20rem and use one third of the row from `sm`. Home shows up to two non-announcement albums and hides the section when none exist.
- [Photo preparation](scripts/prepare-photo.py) preserves proportions, corrects orientation and saves WebP at quality 85 with a default 1600px long edge. The [2026 crop script](scripts/prepare-team-portraits.py) uses quality 88 for portraits and 85 for artwork. Preserve the original labelled JPEGs and verify any regenerated crops against the contact sheet.

## Review decisions

| Do | Don’t |
| --- | --- |
| Keep the workbench drawing, the three-line headline and one clear primary action. | Turn the hero into a generic AI-generated landing page with a dashboard, fake browser or floating badges. |
| Give μBuild the existing illustrated feature and use plain rows for other initiatives. | Repeat a three-column card grid, wrap every section in rounded containers or divide every paragraph with a rule. |
| Use the existing solid paper, lilac, purple, yellow and ink surfaces. | Add arbitrary colours, excessive gradients, glows, glassmorphism or unnecessary shadows. |
| Keep Archivo and Plus Jakarta Sans, and reuse a relevant sketch. | Introduce unrelated fonts, mismatched illustration styles, stock graphics or excessive decorative doodles. |
| Use a small hover cue and keep keyboard feedback immediate. | Add unnecessary animation, parallax or a loading sequence to reveal page content. |
| Explain what a student can try and give a verified next step. | Use corporate marketing language, imaginary events, fabricated statistics or empty registration buttons. |
| Add a year through the committee registry and compare the affected pages. | Redesign the directory, navigation or homepage as a side effect of changing the roster. |

For a visual change, follow the [agent and contributor checks](AGENTS.md). Keep ordinary audit captures out of this reference set. Refresh references only with an explicitly approved design change and preserve the privacy treatment.
