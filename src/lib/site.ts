export const site = {
  name: "Soluva Technologies",
  tagline: "Turning Complexity Into Clarity.",
  description:
    "Soluva Technologies is an emerging enterprise technology company in Sri Lanka, helping organisations and individuals in Sri Lanka and around the world use modern AI, automation and software well, with mentoring, consultations and personal branding support.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.URL ??
    (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://soluva-technologies.vercel.app")
  ).replace(/\/$/, ""),
};

/** Replace each `null` with the official value once it exists. */
export const contact: { email: string | null; phone: string | null; linkedin: string | null; facebook: string | null } = {
  email: null,
  phone: null,
  linkedin: "https://www.linkedin.com/company/soluva-technologies",
  facebook: null,
};

export type Person = {
  name: string;
  role: string;
  slogan: string;
  photo: string | null;
  linkedin?: string;
  github?: string;
  phone?: string;
  message: string;
  interests: string[];
  /** Education shown on the team card. `school` is optional. */
  credentials: { title: string; school?: string }[];
};

export const founder: Person = {
  name: "Vinod Ravindu Perera",
  role: "Founder",
  slogan: "Creating a Better World Through Intelligent Innovation",
  /** Put a file in /public (for example /founder.jpg) and set its path here. */
  photo: "/founder.jpg",
  linkedin: "https://www.linkedin.com/in/vinod-perera-a2136131a",
  phone: "+94 704856979",
  // Draft wording: review before publishing.
  message:
    "I started Soluva because good software should remove friction from people's work, not add to it. My aim is to listen closely, explain things plainly and build technology that earns its place in your business.",
  interests: ["Artificial intelligence", "Software engineering", "Automation", "Cloud engineering", "Data and analytics"],
  credentials: [{ title: "BSc (Hons) Computer Science" }, { title: "Electrical and Electronic Engineering" }],
};

export const coFounder: Person = {
  name: "Siyath Sathnidu",
  role: "Co-Founder",
  slogan: "Securing the Digital Foundations of Our Nation",
  photo: "/cofounder.jpg",
  linkedin: "https://www.linkedin.com/in/siyath-sathnidu-aa508b367/",
  // Draft wording: review before publishing.
  message:
    "Siyath's focus is cyber security: protecting government websites and supporting the development of the country's digital infrastructure, so that public services can be trusted and stay online.",
  interests: ["Cyber security", "Government website security", "National digital infrastructure", "Secure development"],
  credentials: [{ title: "Cyber Security", school: "BSc (Hons), Birmingham City University" }],
};

export const coFounderAu: Person = {
  name: "Daham Fernando",
  role: "Co-Founder",
  slogan: "Making Technology Work for Australia and New Zealand",
  photo: "/daham.jpg",
  phone: "+61 414 901 272",
  // Draft wording: review before publishing.
  message:
    "Daham is based in Australia and is Soluva's main contact for clients in Australia and New Zealand. Reach him for enquiries, to plan a project in your time zone, or for support after a project is delivered.",
  interests: ["Australia and New Zealand clients", "Client support", "Project coordination", "Business technology"],
  credentials: [{ title: "BSc (Hons) Computer Systems Engineering" }, { title: "Diploma in Marketing" }],
};

export const partnerEu: Person = {
  name: "Anjana Fernando",
  role: "Co-Founder",
  slogan: "Turning Data into Decisions Across Europe",
  photo: "/anjana.jpg",
  phone: "+39 344 421 6936",
  // Draft wording: review before publishing.
  message:
    "Anjana is a co-founder of Soluva. He is studying for a Master's degree in Data Science in Italy and works with Soluva's clients in Europe. Reach him to discuss a project, arrange a call in a European time zone, or ask how data and AI could help your team.",
  interests: ["European clients", "Data science", "Data and analytics", "Client partnerships"],
  credentials: [{ title: "Master of Science in Data Science" }],
};

export const coFounderIs: Person = {
  name: "Miyesi Kavindhya",
  role: "Partner",
  slogan: "Designing Systems That Make Information Useful",
  photo: "/miyesi.jpg",
  // Draft wording: review before publishing.
  message:
    "Miyesi is a partner at Soluva. Her background is in Information Systems (B.Comp. Honours, University of Sri Jayawardenepura). Reach her to talk about how your information, processes and systems can work better together.",
  interests: ["Information systems", "Business processes", "Client partnerships"],
  credentials: [{ title: "B.Comp. (Hons) in Information Systems", school: "University of Sri Jayawardenepura" }],
};

export const partnerPm: Person = {
  name: "Sadani Wimalasiri",
  role: "Partner",
  slogan: "Keeping Projects Clear, On Time and On Track",
  photo: "/sadani.jpg",
  // Draft wording: review before publishing.
  message:
    "Sadani is a partner at Soluva. She studies Computer Science at the Sri Lanka Institute of Information Technology (SLIIT) and works on the project management side. Reach her to talk about planning, coordination and keeping a project moving from idea to delivery.",
  interests: ["Project management", "Planning and coordination", "Computer science"],
  credentials: [{ title: "Computer Science, project management", school: "Sri Lanka Institute of Information Technology (SLIIT)" }],
};

export const partnerSa: Person = {
  name: "Imalka Perera",
  role: "Partner",
  slogan: "Designing Solutions That Fit the Problem",
  photo: "/imalka.jpg",
  // Draft wording: review before publishing.
  message:
    "Imalka is a partner at Soluva. He studies Computer Science at the Sri Lanka Institute of Information Technology (SLIIT) and works as a Solutions Architect at Fortude. Reach him to talk about how a system should be structured before it is built, so it stays clear, secure and easy to grow.",
  interests: ["Solution architecture", "Software design", "Computer science"],
  credentials: [{ title: "Computer Science", school: "Sri Lanka Institute of Information Technology (SLIIT)" }],
};

export const coFounderNz: Person = {
  name: "Vikum Perera",
  role: "Partner",
  slogan: "Delivering Projects With Precision and Collaboration",
  photo: "/vikum.jpg",
  message:
    "Project Controls and Commercial Specialist, and Senior Project Controller at WSP New Zealand, with over 10 years of international experience in project controls, cost management and contract administration. Expert in budgeting, forecasting and cost reconciliation, and focused on project success through efficient budget management and critical path analysis across sectors including transport and infrastructure.",
  interests: ["Project controls", "Cost management", "Contract administration"],
  credentials: [{ title: "MEngNZ, MRICS" }, { title: "M.Sc QS, B.Sc Eng." }],
};

export const partnerBi: Person = {
  name: "Reena Muktar",
  role: "Partner",
  slogan: "Helping Businesses Put AI to Practical Use",
  photo: "/reena.jpg",
  // Draft wording: review before publishing.
  message:
    "Reena is a partner at Soluva. She works as a Business AI Consultant at IFS and mentors others in business intelligence. Reach her to talk about how data and AI can support everyday business decisions.",
  interests: ["Business AI", "Business intelligence", "Mentoring"],
  credentials: [{ title: "Northwood University" }],
};

export const team: { person: Person; area: string }[] = [
  { person: founder, area: "Sri Lanka" },
  { person: coFounder, area: "Cyber security" },
  { person: coFounderAu, area: "Australia and New Zealand" },
  { person: partnerEu, area: "Europe" },
  { person: coFounderNz, area: "New Zealand" },
  { person: coFounderIs, area: "Information systems" },
  { person: partnerPm, area: "Project management" },
  { person: partnerSa, area: "Solution architecture" },
  { person: partnerBi, area: "Business AI" },
];
/** The first four are co-founders; the rest are partners. */
export const coFounderCount = 4;

export const regionalContacts = [
  { region: "Australia and New Zealand", person: coFounderAu },
  { region: "Europe", person: partnerEu },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/products", label: "Products" },
  { href: "/approach", label: "Approach" },
  { href: "/insights", label: "Insights" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export type QsPartner = { name: string; photo: string; titles: string[]; bio: string; quals: string[]; skills: string[] };

/** People we work with on construction and QS projects. */
export const qsPartners: QsPartner[] = [
  {
    name: "Chathura Udayanga",
    photo: "/chathura.jpg",
    titles: ["Forensic Delay Analyst", "Claim Specialist", "Project Controls Lead"],
    bio: "Chathura is a construction claims and project controls specialist with international experience. He specialises in forensic delay analysis, extension of time claims and programme management across civil, infrastructure and building projects.",
    quals: ["MBA", "BSc", "MCIOB", "MCIArb"],
    skills: ["Forensic delay analysis", "Extension of time claims", "Primavera P6 and MSP", "Critical path analysis", "Disruption and prolongation claims"],
  },
  {
    name: "Taarish Punwani",
    photo: "/taarish.jpg",
    titles: ["Project Management Consultant", "Commercial Management", "Project and Programme Advisory"],
    bio: "Taarish is a project management professional with experience across large infrastructure and engineering projects. His work covers project planning, commercial management, financial performance, risk management, governance and delivery strategy.",
    quals: ["CAPM", "BEng", "BCompSc"],
    skills: ["Project and programme management", "Planning and scheduling", "Commercial and cost management", "Risk and change management", "Contract and procurement management"],
  },
  {
    name: "Vikum Perera",
    photo: "/vikum-avatar.jpg",
    titles: ["Project Controls Specialist", "Commercial Specialist"],
    bio: "Vikum is a Project Controls and Commercial Specialist and Senior Project Controller at WSP New Zealand, with over 10 years of international experience in project controls, cost management and contract administration.",
    quals: ["MEngNZ", "MRICS", "M.Sc QS", "B.Sc Eng."],
    skills: ["Budgeting and forecasting", "Cost reconciliation", "Contract administration", "Critical path analysis"],
  },
];
