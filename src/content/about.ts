// About page content. Structured as small sections so the page stays scannable.

export interface StorySection {
  heading: string;
  /** Paragraphs, in order. Keep each short — walls of text kill momentum. */
  paragraphs: string[];
}

export interface ExplainerStep {
  title: string;
  description: string;
}

export interface EcosystemTerm {
  term: string;
  definition: string;
}

export interface Credit {
  role: string;
  name: string;
}

export const aboutCopy = {
  kicker: "01 / About the chapter",
  title: {
    lead: "Learning is better",
    emphasis: "in good company.",
  },
  illustrationCaption: "In circles, not in silos.",
  illustrationLabels: ["Learn", "Build", "Share"],
  storyKicker: "01 / Our story",
  storyTitle: "One movement. Our own campus.",
  storyNote: "Beyond the syllabus",
  methodKicker: "02 / The method",
  methodNote: "A practice worth repeating",
  glossaryKicker: "03 / Field guide",
  glossaryNote: "Keep these words handy.",
  whyKicker: "04 / Your next step",
  joinLabel: "Get involved",
  contactLabel: "Find your starting point",
  teamLabel: "Meet the people behind the chapter",
  closingNote: "Learn. Build. Share.",
  introduction: "μLearn GCEK is a student-run learning community at Government College of Engineering, Kannur. A place to ask questions, try things, and build alongside your peers.",
  methodTitle: "A little less watching. A lot more doing.",
  methodDescription: "Peer learning is a practice, not a one-off session. Start with something you want to learn, then keep the loop going.",
  glossaryTitle: "A field guide to μLearn.",
  glossaryDescription: "New to the community? Open a term to get your bearings.",
  whyTitle: "Bring your curiosity. Find your people.",
  whyDescription: "You do not need a finished portfolio to begin. You need a willingness to learn and share.",
} as const;

export const aboutNavigation = [
  { href: "#story", label: "Our story" },
  { href: "#method", label: "The method" },
  { href: "#vocabulary", label: "Field guide" },
  { href: "#next-step", label: "Get involved" },
] as const;

export const storySections: StorySection[] = [
  {
    heading: "What is μLearn?",
    paragraphs: [
      "μLearn is an open, community-driven learning movement. Its premise is simple: people learn best together, in circles rather than in silos.",
      "Instead of passive courses, μLearn runs on learning circles, interest groups, structured roadmaps, and karma — a points system that turns effort into visible proof of work.",
    ],
  },
  {
    heading: "What is μLearn GCEK?",
    paragraphs: [
      "μLearn GCEK is the μLearn campus chapter at Government College of Engineering, Kannur. We exist to bring that peer-learning culture to our own campus — connecting students who want to learn, build, and grow beyond the classroom.",
      "The chapter is student-run. Sessions are hands-on, help is normal, and nobody learns alone unless they want to.",
    ],
  },
  {
    heading: "Why we exist",
    paragraphs: [
      "College gives you a syllabus; it doesn't always give you direction, feedback, or company on the road. The chapter fills that gap — a place to find study partners, get unstuck, showcase your work, and build the habits that make engineers employable.",
    ],
  },
];

// The μLearn vocabulary students actually use day-to-day.
export const ecosystemTerms: EcosystemTerm[] = [
  {
    term: "Learning Circle",
    definition:
      "A small peer group that meets regularly to learn one skill together — questions welcome, egos optional.",
  },
  {
    term: "Interest Group",
    definition:
      "μLearn's domain-wide communities — web, AI, design, cybersecurity and more — that connect campuses across Kerala.",
  },
  {
    term: "Karma Points",
    definition:
      "Earned by completing tasks and helping others. Visible proof that you show up and do the work.",
  },
  {
    term: "Proof of Work",
    definition:
      "Repos, demos, portfolios — growth you can show an interviewer instead of just claiming it.",
  },
];

// How peer-to-peer learning works here — shown as a numbered visual flow.
export const explainerSteps: ExplainerStep[] = [
  {
    title: "Pick a circle",
    description:
      "Join a small learning circle around a skill you care about — or start one yourself.",
  },
  {
    title: "Learn by doing",
    description:
      "Follow shared goals and roadmaps, build real things, and show your work to the circle.",
  },
  {
    title: "Share it forward",
    description:
      "Teach what you just learned. Explaining it cements it — and pulls the next person up.",
  },
  {
    title: "Grow together",
    description:
      "Earn karma for real contributions and carry a portfolio of proof beyond campus.",
  },
];

export const whyJoin: ExplainerStep[] = [
  {
    title: "You won't learn alone",
    description:
      "Find peers to exchange questions, work through challenges, and share what you learn. Asking for help is part of the process.",
  },
  {
    title: "You'll build proof, not just notes",
    description:
      "Projects, sessions, and challenges give you a portfolio that says more than marks ever could.",
  },
  {
    title: "You'll find your direction",
    description:
      "Mentors, interest groups, and peers help you figure out what you actually enjoy doing.",
  },
  {
    title: "It costs nothing but effort",
    description:
      "μLearn is free and open. Show up curious and the rest follows.",
  },
];

// PLACEHOLDER: add real names/roles when provided (e.g., Campus Lead, Faculty Enabler).
// Rendered only when non-empty.
export const credits: Credit[] = [];

// PLACEHOLDER: set the chapter's founding year when confirmed. Rendered only when set.
export const foundedYear: number | null = null;
