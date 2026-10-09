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
  /** Opens in a new tab. */
  external?: boolean;
}

export const contactCopy = {
  kicker: "04 / Get in touch",
  title: "Start with a hello.",
  introduction: "Curious about joining? Have something to build or share? Here are the published ways to find μLearn GCEK and the wider μLearn community.",
  ledgerTitle: "Where to find us",
  pendingNote: "Chapter email, social profiles, and the community invite have not been published yet. Unavailable channels are not links; they will become active only when a destination is confirmed.",
  joinTitle: "Curiosity is a good starting point.",
  joinDescription: "μLearn GCEK is free and open to GCEK students across branches, years, and skill levels. You do not need to have it all figured out before you begin.",
  inviteUnavailable: "The campus invite is not published yet. In the meantime, explore the wider μLearn platform. This is not a chapter registration link.",
  prompts: [
    { title: "New to μLearn?", description: "Read about learning circles and how peer learning works before taking your first step.", href: "/about", label: "Get to know the chapter" },
    { title: "Something to share?", description: "An idea, a question, or a chapter photograph — use an available channel below when reaching out.", href: "#reach", label: "See available channels" },
  ],
} as const;

export const contactChannels: ContactChannel[] = [
  {
    id: "campus",
    label: "On campus",
    status: "active",
    value: siteConfig.college,
  },
  {
    id: "platform",
    label: "μLearn platform",
    status: "active",
    value: "mulearn.org",
    href: links.mulearn,
    external: true,
  },
  links.email
    ? {
        id: "email",
        label: "Email",
        status: "active",
        value: links.email,
        href: `mailto:${links.email}`,
      }
    : { id: "email", label: "Email", status: "pending" },
  links.community
    ? {
        id: "community",
        label: "Community group",
        status: "active",
        href: links.community,
        external: true,
      }
    : { id: "community", label: "Community group", status: "pending" },
  links.instagram
    ? {
        id: "instagram",
        label: "Instagram",
        status: "active",
        href: links.instagram,
        external: true,
      }
    : { id: "instagram", label: "Instagram", status: "pending" },
  links.linkedin
    ? {
        id: "linkedin",
        label: "LinkedIn",
        status: "active",
        href: links.linkedin,
        external: true,
      }
    : { id: "linkedin", label: "LinkedIn", status: "pending" },
];
