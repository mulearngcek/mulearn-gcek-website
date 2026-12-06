// Events content. Photos live in public/images/events/ (convention: event-slug.jpg).
// Add new events by appending to the `events` array — no UI changes needed.
//
// Important: Do NOT invent event data. Only add events with real information.
// Leave fields empty or omit them rather than making up placeholder data.

export type EventStatus = "upcoming" | "ongoing" | "past";

export type EventCategory =
  | "workshop"
  | "hackathon"
  | "meetup"
  | "learning-circle"
  | "competition"
  | "session"
  | "campus-activity"
  | "community";

export interface Event {
  /** URL-safe slug, e.g. "git-basics-workshop". */
  slug: string;
  title: string;
  description: string;
  /** ISO date string, e.g. "2026-03-15". */
  date: string;
  /** Display time, e.g. "2:00 PM – 4:30 PM". */
  time?: string;
  /** Physical or online venue. */
  venue?: string;
  category: EventCategory;
  status: EventStatus;
  /** Optional photo under /images/events/, e.g. "git-basics.jpg". Omit for a text-only entry. */
  image?: string;
  alt?: string;
  /** External link for registration, details, etc. */
  link?: string;
  /** Label for the link button, e.g. "Register", "View details". */
  linkLabel?: string;
}

// ---------------------------------------------------------------------------
// Events data
// ---------------------------------------------------------------------------
// PLACEHOLDER: add real μLearn GCEK events when information is provided.
//
// Example entry:
// {
//   slug: "git-basics-workshop",
//   title: "Git Basics Workshop",
//   description: "A hands-on session covering Git fundamentals — branching, merging, and collaborative workflows.",
//   date: "2026-03-15",
//   time: "2:00 PM – 4:30 PM",
//   venue: "Seminar Hall, GCEK",
//   category: "workshop",
//   status: "past",
//   image: "git-basics.jpg",
//   alt: "Students working on laptops during the Git Basics workshop",
// },
export const events: Event[] = [];

/** Keep the calendar honest when an event's status was not updated after its date. */
export function getEventTimeline(asOf = new Date().toISOString().slice(0, 10)) {
  const upcoming = events
    .filter((event) => event.status !== "past" && event.date >= asOf)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = events
    .filter((event) => event.status === "past" || event.date < asOf)
    .sort((a, b) => b.date.localeCompare(a.date));

  return { upcoming, past };
}

export const eventsCopy = {
  kicker: "02 / The events ledger",
  title: "Make time to learn together.",
  introduction: "Workshops, hackathons, meetups, and learning sessions. The chapter’s programme, with the details you need to take part.",
  calendarNote: "Only published details belong on this calendar. Dates, venues, and participation links appear when they are available.",
  upcomingTitle: "Next on the calendar",
  upcomingDescription: "Find a session, check the details, and make room for something new.",
  emptyUpcomingTitle: "The next date is still an open page.",
  emptyUpcomingDescription: "No upcoming events are published yet. There are no confirmed dates or registration links to share here — but you can still get to know the chapter and explore ways to take part.",
  upcomingLink: { href: "/contact#join", label: "Explore ways to get involved" },
  archiveTitle: "The event archive",
  archiveDescription: "A place for the sessions, shared experiments, and learning that came before.",
  emptyArchiveTitle: "A record worth keeping.",
  emptyArchiveDescription: "No past events have been added to the website yet. As chapter event details are published, this becomes a place to look back at what we learned together.",
  archiveLink: { href: "/gallery", label: "Browse the campus gallery" },
  participationTitle: "Learning need not wait for a date.",
  participationDescription: "An event is one way in. Peer learning starts with a question, a skill you want to explore, or something you would like to share.",
  participationPaths: [
    { title: "Understand the rhythm.", description: "Get to know learning circles and the practice of learning by doing, together.", href: "/about#method", label: "Read the peer-learning guide" },
    { title: "Find your way in.", description: "See the published community information and what is available for joining μLearn.", href: "/contact", label: "Visit the contact directory" },
  ],
  previewTitle: "The next reason to get together.",
  previewEmpty: "No upcoming dates are published yet. Explore how the chapter learns together while the calendar is empty.",
} as const;
