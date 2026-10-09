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

export const eventsCopy = {
  kicker: "02 / The events ledger",
  title: "Make time to learn together.",
  introduction: "Workshops, hackathons, meetups, and learning sessions. The chapter’s programme, with the details you need to take part.",
  upcomingTitle: "Next on the calendar",
  emptyUpcomingTitle: "No upcoming events published.",
  emptyUpcomingDescription: "There are no confirmed dates or registration links listed here yet. When an event is published, its date, venue, and available details will appear in this ledger.",
  archiveTitle: "The event archive",
  emptyArchiveTitle: "No past events published.",
  emptyArchiveDescription: "This archive will hold real chapter events as their details are added. An empty ledger is not a record of inactivity — it means there are no published entries yet.",
  previewTitle: "The next reason to get together.",
  previewEmpty: "No upcoming dates are published yet. Explore how the chapter learns together while the calendar is empty.",
} as const;
