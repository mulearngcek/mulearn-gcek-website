import { links } from "./site";

export const initiatives = [
  {
    id: "mbuild",
    name: "μBuild",
    action: "Build a project",
    description:
      "μBuild is our chapter’s project initiative. Start with a problem you’ve noticed, sketch a possible solution and build a small version you can show someone.",
    example:
      "Try this. Pick a task you repeat in the lab. What could you make to simplify one step?",
  },
  {
    id: "interests",
    name: "Interest Groups",
    action: "Explore a subject",
    description:
      "An Interest Group brings together people across μLearn who want to explore the same field. Browse the groups, read what people are working on and ask where to start.",
    example:
      "Curious about connected devices? Look into the Internet of Things and see how sensors talk to software.",
    href: links.interests,
    label: "Browse μLearn Interest Groups",
  },
  {
    id: "circles",
    name: "Learning Circles",
    action: "Learn with peers",
    description:
      "A Learning Circle is a small group working towards a shared goal. Choose a topic, agree on a time to meet and take turns explaining what you’ve learned.",
    example:
      "Try a circle around computer-aided design. Each person models a different part, then you assemble them together.",
    href: links.circles,
    label: "Explore μLearn Learning Circles",
  },
  {
    id: "workshops",
    name: "Workshops",
    action: "Practise a skill",
    description:
      "Workshops give you a chance to follow a demonstration, try a technique yourself and get help while you work. Check the event details for anything you need to bring.",
    example:
      "Bring a question about a step you find tricky. Someone else might be stuck on exactly the same thing.",
    href: "/events",
    label: "See events",
  },
];
