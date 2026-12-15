/**
 * Work shown on the home page and /work.
 * To add a screenshot, put it in public/projects/ and set image to "/projects/file.jpg".
 */
export type Project = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  about: string;
  delivered: string;
  market: string;
  highlights: string[];
  highlightsTitle: string;
  link: string;
  image?: string;
};

export const projects: Project[] = [
  {
    id: "entitleedge",
    title: "EntitleEdge Advisory",
    kind: "Civil engineering and construction consultancy",
    summary: "Brand and website for a consultancy that helps contractors plan projects and support delay claims.",
    about: "EntitleEdge Advisory is a consulting firm for civil engineering and construction projects. It helps contractors plan their programmes, analyse delays, support extension of time claims, report on project controls and administer contracts.",
    delivered: "Company website and brand design",
    market: "New Zealand",
    highlightsTitle: "What EntitleEdge does",
    highlights: [
      "Project planning and programming",
      "Delay analysis and extension of time support",
      "Project controls and reporting",
      "Commercial and contract administration",
    ],
    link: "https://www.entitleedgeadvisory.com/",
  },
  {
    id: "ceyloneat",
    title: "Ceylon Eat",
    kind: "Dining reservation and payment platform",
    summary: "Online table reservations and payments that connect diners with hotels and fine-dining restaurants.",
    about: "Ceylon Eat is an online dining reservation and payment platform in Sri Lanka. It connects guests with luxury hotels and fine-dining restaurants, and invites new venues to partner with it.",
    delivered: "Website for the platform",
    market: "Sri Lanka",
    highlightsTitle: "What the platform offers",
    highlights: ["Table reservations online", "Instant payments", "Guaranteed confirmations", "Partnership for hotels and restaurants"],
    link: "https://ceyloneat.lk/",
  },
];
