export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  position?: string;
}

export interface Album {
  slug: string;
  title: string;
  year: number;
  category: "Event" | "Workshop" | "Campus" | "Community" | "Announcement";
  photos: Photo[];
  teamYear?: number;
}

function poster(id: string, caption: string, names: string): Photo {
  return {
    src: "/images/gallery/2026/execom/execom-2026-" + id + ".webp",
    alt: "Execom 2026 announcement featuring " + names,
    width: 1080,
    height: 1080,
    caption,
  };
}

export const albums: Album[] = [
  {
    slug: "execom-2026",
    title: "Meet the 2026 Execom",
    year: 2026,
    category: "Announcement",
    teamYear: 2026,
    photos: [
      poster(
        "leadership",
        "Chapter leadership",
        "Sajith B, Mohammed Aaqib, Karthik S and Hari Narayanan",
      ),
      poster(
        "creative-media",
        "Creative and media",
        "Devika Krishnan KV, Jeevan PS and Muhammed Safwan KP",
      ),
      poster(
        "design-content",
        "Design and content",
        "Sooryadath P K, Sayana U V, Dyuthi K and Malavika Suresh",
      ),
      poster(
        "interest-groups-one",
        "Product Management, Cybersecurity and Flutter",
        "Anandhu O P, Fathima Fidha K A and Abhinav C",
      ),
      poster(
        "interest-groups-two",
        "IoT, Blockchain and WebDev",
        "Aghila R Nair, Soorya Dev and Vishnujith A",
      ),
    ],
  },
];
