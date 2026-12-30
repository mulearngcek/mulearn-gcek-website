export const siteConfig = {
  name: "μLearn GCE Kannur",
  college: "Government College of Engineering, Kannur",
  description:
    "A student community at Government College of Engineering, Kannur. Find a learning circle, explore a subject and build projects with your peers.",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Initiatives", href: "/initiatives" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Execom", href: "/team" },
];

export const links = {
  joinUrl: "",
  community: "",
  email: "",
  instagram: "",
  linkedin: "",
  mulearn: "https://mulearn.org",
  circles: "https://mulearn.org/learning-circle",
  interests: "https://mulearn.org/interest-groups",
};

export const chapterLinks = [
  { label: "Community group", href: links.community },
  { label: "Instagram", href: links.instagram },
  { label: "LinkedIn", href: links.linkedin },
  { label: links.email, href: links.email && "mailto:" + links.email },
].filter((item) => item.href);
