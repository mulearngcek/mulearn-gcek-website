// Contact channels. Everything derives from `links` in site.ts — fill a value
// there and its row switches from pending to live. Nothing is invented here:
// pending channels stay visible but quiet until real destinations exist.

import { links, siteConfig } from "./site";

export interface ContactChannel {
  id: string;
  label: string;
  status: "active" | "pending";
  /** Destination for clickable channels (mailto:, https://, campus maps…). */
  href?: string;
  /** Plain display value for informational channels. */
  value?: string;
  /** Context that distinguishes campus information from a contact destination. */
  description?: string;
  /** Opens in a new tab. */
  external?: boolean;
}

export const contactCopy = {
  kicker: "04 / Get in touch",
  title: "Start with a hello.",
  introduction: "Curious about joining? Have something to build or share? Here are the published ways to find μLearn GCEK and the wider μLearn community.",
  ledgerTitle: "Where to find us.",
  ledgerDescription: "Campus information, community destinations, and a clear distinction between what is available and what is not.",
  noChapterContact: "A direct chapter contact channel is not published yet. The campus entry is location information; mulearn.org is the wider μLearn platform, not a GCEK contact or registration link.",
  pendingTitle: "Not published yet",
  pendingNote: "These channels do not have confirmed destinations on this website. They are listed for clarity, not as links or invitations.",
  preparationTitle: "A little context goes a long way.",
  preparationDescription: "For a future conversation with the chapter, start with what matters to you:",
  preparationNotes: ["What you would like to learn or share.", "Your question, idea, or where you got stuck.", "A relevant project or reference, if you have one."],
  joinTitle: "Curiosity is a good starting point.",
  joinDescription: "μLearn GCEK is free and open to GCEK students across branches, years, and skill levels. You do not need to have it all figured out before you begin.",
  inviteUnavailable: "The GCEK chapter invite has not been published. The link below takes you to the wider μLearn platform; it is not a campus registration link.",
  joinAvailable: "The chapter join link is available. Follow it for the published joining information.",
  joinLabel: "Join μLearn GCEK",
  platformLabel: "Explore the μLearn platform",
  joinNotes: [
    { label: "Who", value: "GCEK students, across branches and years." },
    { label: "Experience", value: "All skill levels. Curiosity is enough to begin." },
    { label: "Cost", value: "Free to join." },
  ],
  prompts: [
    { title: "Finding your people?", description: "Start with what joining means, who it is for, and the destinations actually available.", href: "#join", label: "Start with joining" },
    { title: "A question or an idea?", description: "Check the directory before reaching out. Unpublished chapter channels are clearly marked.", href: "#reach", label: "Check the directory" },
  ],
} as const;

export const contactChannels: ContactChannel[] = [
  {
    id: "campus",
    label: "On campus",
    status: "active",
    value: siteConfig.college,
    description: "Our campus in Kannur. A location reference, not a meeting venue or an appointment.",
  },
  {
    id: "platform",
    label: "μLearn platform",
    status: "active",
    value: "mulearn.org",
    description: "Explore the wider μLearn learning community. This is not a direct chapter contact.",
    href: links.mulearn,
    external: true,
  },
  links.email
    ? {
        id: "email",
        label: "Email",
        status: "active",
        value: links.email,
        description: "Reach the chapter by email.",
        href: `mailto:${links.email}`,
      }
    : { id: "email", label: "Email", status: "pending" },
  links.community
    ? {
        id: "community",
        label: "Community group",
        status: "active",
        href: links.community,
        description: "Open the published chapter community destination.",
        external: true,
      }
    : { id: "community", label: "Community group", status: "pending" },
  links.instagram
    ? {
        id: "instagram",
        label: "Instagram",
        status: "active",
        href: links.instagram,
        description: "Visit the chapter’s published Instagram profile.",
        external: true,
      }
    : { id: "instagram", label: "Instagram", status: "pending" },
  links.linkedin
    ? {
        id: "linkedin",
        label: "LinkedIn",
        status: "active",
        href: links.linkedin,
        description: "Visit the chapter’s published LinkedIn profile.",
        external: true,
      }
    : { id: "linkedin", label: "LinkedIn", status: "pending" },
];
