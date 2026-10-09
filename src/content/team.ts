// Execom 2026. Portraits mapped from the labeled posters in images/team/2026-execom.
// The campus lead's spelling was corrected by the contributor: Mohammed Aaqib.
// Reproduce portrait assets with scripts/prepare-team-portraits.py.
//
// Historical note: this file always describes the CURRENT Executive Committee.
// When a new committee takes over, move the outgoing roster to an archive module
// (e.g. src/content/team-2025-26.ts following this file's shape) rather than
// deleting it, so past committees stay on record.

export interface TeamGroup {
  id: string;
  label: string;
  description: string;
  /** Lower renders first on the page. */
  order: number;
}

export type SocialKey = "linkedin" | "github" | "instagram";

export interface TeamMember {
  name: string;
  role: string;
  /** Must match a TeamGroup id. */
  group: string;
  /**
   * Primary domain for catalog-style listings (used by interest-group leads,
   * whose official title reads "<domain> <role>").
   */
  domain?: string;
  /** Path under /images/team/, e.g. "first-last.jpg". Falls back to initials block. */
  photo?: string;
  /** Individual focal point; keep faces visible within the portrait frame. */
  photoPosition?: string;
  socials?: Partial<Record<SocialKey, string>>;
}

export const teamGroups: TeamGroup[] = [
  {
    id: "core",
    label: "Core Team",
    description: "Leads and runs the chapter.",
    order: 1,
  },
  {
    id: "creative",
    label: "Creative & Media Team",
    description: "Makes the chapter look, read, and sound good.",
    order: 2,
  },
  {
    id: "ig",
    label: "Interest Group Leads",
    description: "Domain champions who run interest-group circles.",
    order: 3,
  },
];

export const teamMembers: TeamMember[] = [
  // — Core Team ———————————————————————————————
  { name: "Sajith B", role: "Lead Enabler", group: "core", photo: "portraits/sajith-b.webp", photoPosition: "50% 15%" },
  { name: "Mohammed Aaqib", role: "Campus Lead", group: "core", photo: "portraits/mohammed-aaqib.webp", photoPosition: "52% 20%" },
  { name: "Karthik S", role: "Campus Co Lead", group: "core", photo: "portraits/karthik-s.webp", photoPosition: "48% 20%" },
  { name: "Hari Narayanan", role: "Tech Lead", group: "core", photo: "portraits/hari-narayanan.webp", photoPosition: "50% 20%" },

  // — Creative & Media Team ————————————————————
  { name: "Devika Krishnan KV", role: "Creative Lead", group: "creative", photo: "portraits/devika-krishnan-kv.webp", photoPosition: "50% 20%" },
  { name: "Jeevan PS", role: "Media Lead", group: "creative", photo: "portraits/jeevan-ps.webp", photoPosition: "50% 25%" },
  { name: "Muhammed Safwan KP", role: "Social Media Coordinator", group: "creative", photo: "portraits/muhammed-safwan-kp.webp", photoPosition: "50% 20%" },
  { name: "Sooryadath P K", role: "Design Lead", group: "creative", photo: "portraits/sooryadath-p-k.webp", photoPosition: "50% 15%" },
  { name: "Sayana U V", role: "Design Co Lead", group: "creative", photo: "portraits/sayana-u-v.webp", photoPosition: "50% 20%" },
  { name: "Dyuthi K", role: "Content Lead", group: "creative", photo: "portraits/dyuthi-k.webp", photoPosition: "50% 20%" },
  { name: "Malavika Suresh", role: "Content Co Lead", group: "creative", photo: "portraits/malavika-suresh.webp", photoPosition: "50% 15%" },

  // — Interest Group Leads —————————————————————
  { name: "Anandhu O P", role: "IG Lead", domain: "Product Management", group: "ig", photo: "portraits/anandhu-o-p.webp", photoPosition: "55% 15%" },
  { name: "Fathima Fidha K A", role: "IG Lead", domain: "Cybersecurity", group: "ig", photo: "portraits/fathima-fidha-k-a.webp", photoPosition: "50% 25%" },
  { name: "Abhinav C", role: "IG Lead", domain: "Flutter", group: "ig", photo: "portraits/abhinav-c.webp", photoPosition: "50% 15%" },
  { name: "Aghila R Nair", role: "IG Lead", domain: "IoT", group: "ig", photo: "portraits/aghila-r-nair.webp", photoPosition: "50% 15%" },
  { name: "Soorya Dev", role: "IG Lead", domain: "Blockchain", group: "ig", photo: "portraits/soorya-dev.webp", photoPosition: "50% 15%" },
  { name: "Vishnujith A", role: "IG Lead", domain: "WebDev", group: "ig", photo: "portraits/vishnujith-a.webp", photoPosition: "50% 15%" },
];

export function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}
