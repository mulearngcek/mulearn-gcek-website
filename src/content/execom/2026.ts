import type { Committee, TeamGroup, TeamMember } from "./types";

// The contributor confirmed the spelling Mohammed Aaqib.
const teamGroups: TeamGroup[] = [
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
    description: "Help students explore their fields of interest.",
    order: 3,
  },
];

const teamMembers: TeamMember[] = [
  // — Core Team ———————————————————————————————
  {
    id: "sajith-b",
    name: "Sajith B",
    role: "Lead Enabler",
    group: "core",
    photo: "2026/portraits/sajith-b.webp",
    photoPosition: "50% 15%",
  },
  {
    id: "mohammed-aaqib",
    name: "Mohammed Aaqib",
    role: "Campus Lead",
    group: "core",
    photo: "2026/portraits/mohammed-aaqib.webp",
    photoPosition: "52% 20%",
  },
  {
    id: "karthik-s",
    name: "Karthik S",
    role: "Campus Co Lead",
    group: "core",
    photo: "2026/portraits/karthik-s.webp",
    photoPosition: "48% 20%",
  },
  {
    id: "hari-narayanan",
    name: "Hari Narayanan",
    role: "Tech Lead",
    group: "core",
    photo: "2026/portraits/hari-narayanan.webp",
    photoPosition: "50% 20%",
  },

  // — Creative & Media Team ————————————————————
  {
    id: "devika-krishnan-kv",
    name: "Devika Krishnan KV",
    role: "Creative Lead",
    group: "creative",
    photo: "2026/portraits/devika-krishnan-kv.webp",
    photoPosition: "50% 20%",
  },
  {
    id: "jeevan-ps",
    name: "Jeevan PS",
    role: "Media Lead",
    group: "creative",
    photo: "2026/portraits/jeevan-ps.webp",
    photoPosition: "50% 25%",
  },
  {
    id: "muhammed-safwan-kp",
    name: "Muhammed Safwan KP",
    role: "Social Media Coordinator",
    group: "creative",
    photo: "2026/portraits/muhammed-safwan-kp.webp",
    photoPosition: "50% 20%",
  },
  {
    id: "sooryadath-p-k",
    name: "Sooryadath P K",
    role: "Design Lead",
    group: "creative",
    photo: "2026/portraits/sooryadath-p-k.webp",
    photoPosition: "50% 15%",
  },
  {
    id: "sayana-u-v",
    name: "Sayana U V",
    role: "Design Co Lead",
    group: "creative",
    photo: "2026/portraits/sayana-u-v.webp",
    photoPosition: "50% 20%",
  },
  {
    id: "dyuthi-k",
    name: "Dyuthi K",
    role: "Content Lead",
    group: "creative",
    photo: "2026/portraits/dyuthi-k.webp",
    photoPosition: "50% 20%",
  },
  {
    id: "malavika-suresh",
    name: "Malavika Suresh",
    role: "Content Co Lead",
    group: "creative",
    photo: "2026/portraits/malavika-suresh.webp",
    photoPosition: "50% 15%",
  },

  // — Interest Group Leads —————————————————————
  {
    id: "anandhu-o-p",
    name: "Anandhu O P",
    role: "IG Lead",
    domain: "Product Management",
    group: "ig",
    photo: "2026/portraits/anandhu-o-p.webp",
    photoPosition: "55% 15%",
  },
  {
    id: "fathima-fidha-k-a",
    name: "Fathima Fidha K A",
    role: "IG Lead",
    domain: "Cybersecurity",
    group: "ig",
    photo: "2026/portraits/fathima-fidha-k-a.webp",
    photoPosition: "50% 25%",
  },
  {
    id: "abhinav-c",
    name: "Abhinav C",
    role: "IG Lead",
    domain: "Flutter",
    group: "ig",
    photo: "2026/portraits/abhinav-c.webp",
    photoPosition: "50% 15%",
  },
  {
    id: "aghila-r-nair",
    name: "Aghila R Nair",
    role: "IG Lead",
    domain: "IoT",
    group: "ig",
    photo: "2026/portraits/aghila-r-nair.webp",
    photoPosition: "50% 15%",
  },
  {
    id: "soorya-dev",
    name: "Soorya Dev",
    role: "IG Lead",
    domain: "Blockchain",
    group: "ig",
    photo: "2026/portraits/soorya-dev.webp",
    photoPosition: "50% 15%",
  },
  {
    id: "vishnujith-a",
    name: "Vishnujith A",
    role: "IG Lead",
    domain: "WebDev",
    group: "ig",
    photo: "2026/portraits/vishnujith-a.webp",
    photoPosition: "50% 15%",
  },
];

export const team2026: Committee = {
  year: 2026,
  groups: teamGroups,
  members: teamMembers,
  featured: ["sajith-b", "mohammed-aaqib", "karthik-s", "hari-narayanan"],
};
