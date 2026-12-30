export interface TeamGroup {
  id: string;
  label: string;
  description: string;
  /** Lower renders first on the page. */
  order: number;
}

export type SocialKey = "linkedin" | "github" | "instagram";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** Must match a TeamGroup id. */
  group: string;
  /**
   * Primary domain for catalog-style listings (used by interest-group leads,
   * whose official title reads "<domain> <role>").
   */
  domain?: string;
  /** Path under /images/team/, relative to the team folder. Falls back to initials block. */
  photo?: string;
  /** Individual focal point; keep faces visible within the portrait frame. */
  photoPosition?: string;
  socials?: Partial<Record<SocialKey, string>>;
}

export interface Committee {
  year: number;
  groups: TeamGroup[];
  members: TeamMember[];
  featured?: string[];
}
