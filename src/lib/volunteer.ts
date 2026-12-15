/**
 * Content and settings for the volunteer initiative (/volunteer).
 * Nothing here is a statistic. Real, verified records go in src/data/.
 */
export type ProgramId = "tree" | "meal" | "hope";

export const payments = {
  /** Keep false until a payment provider, receipts and legal compliance are in place (see docs/volunteer-platform-plan.md). */
  enabled: false,
};

export const initiative = {
  name: "Make a Better World",
  hero: "Make a Better World with Software.",
  support: "Small contributions. Meaningful memories. A better tomorrow.",
  description:
    "Through the Soluva volunteer initiative, we bring people together to honour loved ones, support children, protect nature and create meaningful change through small acts of kindness.",
  quote: "Let someone's memory become someone else's hope.",
};

export const programs = [
  {
    id: "tree" as ProgramId,
    number: "01",
    title: "A Tree in Their Memory",
    short: "Give towards planting a tree in memory of someone you loved.",
    description:
      "Your contribution goes towards planting a tree for the person you remember. Each tribute is kept with its own memorial reference ID, so the memory and the tree can be linked.",
    features: [
      "Name of the person remembered",
      "An optional photograph, with permission",
      "A short dedication message",
      "Your name, or an anonymous gift",
      "Planting date, location and tree species once planted",
      "A memorial reference ID",
      "Photographs of the planting, added after we verify it",
    ],
    notes: [
      "We will not say a tree has been planted until a planting event has happened and been verified.",
      "Until then, a tribute shows as waiting for planting.",
    ],
  },
  {
    id: "meal" as ProgramId,
    number: "02",
    title: "A Meal of Hope",
    short: "Support children receiving cancer treatment, and their families, with meals and essential support.",
    description:
      "A monthly initiative to provide meals, food packages and other essential support for children in cancer treatment and their families, through appropriate and approved channels.",
    features: [
      "Monthly meal initiatives",
      "Food packages for families",
      "Support activities approved by the hospital",
      "Ways for volunteers to take part",
    ],
    notes: [
      "This program is planned. We have no agreement with any hospital yet and will not promise access or distribution without written permission from the hospital and the relevant authorities.",
      "We will publish which activities are planned and which are completed, separately.",
    ],
  },
  {
    id: "hope" as ProgramId,
    number: "03",
    title: "Hope for the Next Generation",
    short: "Support underprivileged children with learning resources and essential support.",
    description:
      "Practical help for children who have fewer chances: things they need to learn, and support that makes everyday life a little easier, delivered through community welfare initiatives.",
    features: ["Educational supplies", "Learning resources", "Essential support", "Community welfare initiatives"],
    notes: ["This program is planned. We will publish each initiative, its dates and its verified results."],
  },
];

export const programName = (id: string) => programs.find((p) => p.id === id)?.title ?? id;

export const contribution = {
  presets: [1, 5, 10],
  currencies: ["USD", "LKR", "AUD", "NZD", "EUR", "GBP"],
  max: 100000,
};

export const interests = [
  "Tree planting",
  "Meal distribution",
  "Education support",
  "Digital volunteering",
  "Fundraising",
  "Community initiatives",
];

export const availability = ["Weekdays", "Weekends", "Evenings", "A few hours a month", "Flexible"];

export const trustSections = [
  {
    id: "where",
    title: "Where contributions go",
    body: [
      "Every contribution is recorded against the program you choose.",
      "Before we accept any money we will publish how contributions are allocated, including administrative costs. Until that is published, we are not collecting payments.",
    ],
  },
  {
    id: "reports",
    title: "Monthly impact reports",
    body: ["Once a program has run, we will publish a monthly report with verified figures and photographs. None have been published yet."],
  },
  {
    id: "partners",
    title: "Our program partners",
    body: ["We have not announced any partners. We will name an organisation only with its written agreement, and we will never imply a partnership that does not exist."],
  },
  {
    id: "verify",
    title: "How we verify our work",
    body: [
      "A tree counts as planted only after a planting record exists, with a date, location, species and photographs.",
      "A meal or a child supported counts only after a distribution record exists. Figures on the impact page come only from these verified records.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy and consent",
    body: [
      "Nothing is shown publicly without your consent, and every tribute waits for review first. Private tributes and anonymous donors are never published, and donation amounts are never shown.",
      "Read the privacy notice for what we collect and how long we keep it.",
    ],
  },
  {
    id: "money",
    title: "Before we collect money",
    body: [
      "We will first set up a documented financial process, proper receipts and records, and meet the legal requirements that apply in Sri Lanka. We hold no charity registration number and offer no tax benefit, and we will not claim either.",
    ],
  },
];

export const faqs = [
  ["Can I donate now?", "Not yet. Online payments are not open. You can send a contribution intent, and we will email you when payments open. Nothing is charged on this website."],
  ["What does a contribution intent do?", "It tells us the program, amount and frequency you have in mind. It is not a payment and does not commit you."],
  ["Which currency can I give in?", "You choose the currency. We do not convert amounts on this website. How exchange and fees are handled will be published before payments open."],
  ["Will my tribute appear straight away?", "No. Every tribute is reviewed first, and only public tributes with your consent are shown."],
  ["Can I give anonymously?", "Yes. Choose an anonymous donor and your name is never shown. You can also keep a tribute private."],
  ["Is a tree planted when I submit a tribute?", "No. A tribute is recorded as waiting. We show a planting only after it has really happened and been verified."],
  ["Can I take my tribute down?", "Yes. Ask us to remove or correct it at any time through the contact page."],
  ["Is Soluva a registered charity?", "No. This is a volunteer initiative of Soluva Technologies. We will publish any registration or legal status only when it exists."],
];
