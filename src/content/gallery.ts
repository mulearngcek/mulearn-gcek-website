// Gallery content. Photos live in public/images/gallery/<category>/.
// Keep alt text descriptive — it's read aloud by screen readers and shown in the lightbox.

export const galleryCategories = [
  { id: "workshops", label: "Workshops" },
  { id: "sessions", label: "Sessions" },
  { id: "activities", label: "Activities" },
  { id: "posters", label: "Posters & Designs" },
  { id: "achievements", label: "Achievements" },
] as const;

export type GalleryCategoryId = (typeof galleryCategories)[number]["id"];

export interface GalleryItem {
  /** Path under /images/gallery/, e.g. "workshops/git-basics-01.jpg". */
  src: string;
  alt: string;
  category: GalleryCategoryId;
  /** Optional display date, e.g. "Jan 2026". */
  date?: string;
  caption?: string;
  /** Native dimensions preserve the full artwork, including poster labels. */
  width?: number;
  height?: number;
}

// Verified Execom announcement artwork. Original JPEGs remain in images/team/2026-execom.
// Add workshop photographs only when real images and captions are available.
//
// Example entry:
// {
//   src: "workshops/git-basics-01.jpg",
//   alt: "Students pairing on Git exercises during the Git Basics workshop",
//   category: "workshops",
//   date: "Feb 2026",
//   caption: "Git Basics workshop",
// },
export const galleryItems: GalleryItem[] = [
  { src: "posters/execom-2026-leadership.webp", alt: "μLearn GCEK Execom 2026 announcement featuring the Lead Enabler, Campus Lead, Campus Co Lead and Tech Lead", category: "posters", caption: "Execom 2026 / Chapter leadership", width: 1080, height: 1080 },
  { src: "posters/execom-2026-creative-media.webp", alt: "Execom announcement featuring Devika Krishnan KV, Jeevan PS and Muhammed Safwan KP", category: "posters", caption: "Execom 2026 / Creative and media", width: 1080, height: 1080 },
  { src: "posters/execom-2026-design-content.webp", alt: "Execom announcement featuring Sooryadath P K, Sayana U V, Dyuthi K and Malavika Suresh", category: "posters", caption: "Execom 2026 / Design and content", width: 1080, height: 1080 },
  { src: "posters/execom-2026-interest-groups-one.webp", alt: "Interest group announcement featuring Anandhu O P, Fathima Fidha K A and Abhinav C", category: "posters", caption: "Execom 2026 / Product Management, Cybersecurity and Flutter", width: 1080, height: 1080 },
  { src: "posters/execom-2026-interest-groups-two.webp", alt: "Interest group announcement featuring Aghila R Nair, Soorya Dev and Vishnujith A", category: "posters", caption: "Execom 2026 / IoT, Blockchain and WebDev", width: 1080, height: 1080 },
];

export const galleryCopy = {
  kicker: "03 / The visual archive",
  title: "The chapter, on record.",
  introduction: "The chapter’s visual record: announcement artwork today, photographs and campus moments as they are published. Every entry belongs to our community.",
  archiveNote: "Currently on record: the Execom 2026 announcement series. Workshop and campus photographs will appear here when they are available.",
  seriesTitle: "The people behind the chapter.",
  seriesDescription: "Meet the team in the original announcement artwork, then explore the portrait directory for names, roles, and interest groups.",
  archiveTitle: "Browse the record.",
  emptyTitle: "The first photograph is still to come.",
  emptyDescription: "No images have been published in this archive yet. When they are added, you will be able to browse by category and open each image for a closer look.",
  contributionTitle: "Have a chapter moment to share?",
  contributionDescription: "Visit the contact page for the chapter’s available channels. Share only images you have permission to publish, with a useful caption and context.",
  previewTitle: "A community worth documenting.",
  previewEmpty: "No photographs are published yet. This space is reserved for the chapter’s own images — not stock photography or stand-ins.",
} as const;
