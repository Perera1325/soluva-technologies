import type { SceneName } from "@/components/Scene";

export type ServiceGroup = "business-ai" | "mentoring" | "branding" | "qs" | "partner";
export type Service = { id: string; title: string; summary: string; detail: string; includes: string[]; group: ServiceGroup };

/** The four lines of work Soluva offers, in the order they appear on the site. */
export type Pillar = { id: string; title: string; short: string; intro: string; scene: SceneName; groups: ServiceGroup[] };
export const pillars: Pillar[] = [
  { id: "ai-solutions", title: "AI solutions for business", short: "Put modern AI to work in your company, and get advice on where it fits.", intro: "Practical AI for your company's daily work, and consultations on where AI, banking, growth and new ideas fit together. If you need custom software or automation built, see our solutions.", scene: "consult", groups: ["business-ai"] },
  { id: "mentoring-programmes", title: "Mentoring and programmes", short: "Learn to finish your own work faster with modern AI, one-to-one, in teams or on site.", intro: "Hands-on mentoring and programmes for managers, HR teams and individuals. We take the tasks you already do and show the simplest way to do them with modern AI. You keep the checking and the decisions.", scene: "people", groups: ["mentoring"] },
  { id: "personal-branding", title: "Personal branding", short: "Present your skills and real work clearly and professionally online.", intro: "A service of its own for individuals: your profile, portfolio and the story behind your work, polished with modern AI tools and based only on what you have really done.", scene: "branding", groups: ["branding"] },
  { id: "construction-qs", title: "Construction and QS consultations", short: "Project controls, cost management and contract advice for construction and infrastructure.", intro: "Consultations from the quantity surveying and project controls side, with our partner Vikum Perera and our main partner EntitleEdge Advisory.", scene: "construction", groups: ["qs", "partner"] },
];

export const partnerOrg = {
  name: "EntitleEdge Advisory",
  url: "https://www.entitleedgeadvisory.com/",
  blurb: "A civil engineering and construction consultancy that helps contractors plan programmes, analyse delays, support extension of time claims, report on project controls and administer contracts.",
  industries: ["Roads and highways", "Rail", "Utilities", "Airports", "Buildings", "Geotechnical"],
};

const allServices: Service[] = [
  {
    id: "ai-for-offices",
    title: "AI for Office Work",
    summary: "Help your company use AI properly, so everyday office work gets easier.",
    detail: "We look at how your teams spend their week, choose the tasks where AI genuinely helps, and set up the tools with clear rules for checking results and protecting company data.",
    group: "business-ai",
    includes: ["Review of daily office tasks", "Tool selection and setup", "Rules for safe and responsible use", "Team training on your own work"],
  },
  {
    id: "ai-for-management",
    title: "AI Mentoring for Management",
    summary: "Show managers how AI can lighten reporting, planning and decisions.",
    detail: "Mentoring for company leaders and managers in Sri Lanka. We sit with you, take the tasks that fill your week, such as reports, meeting notes, planning and follow-ups, and show the simplest way to get each one done with AI. You learn on your own work, and you keep the checking and the decisions.",
    group: "mentoring",
    includes: ["Review of your weekly management tasks", "Step-by-step ways to finish each task faster", "Reports, summaries and planning with AI", "Rules for checking results and protecting company data"],
  },
  {
    id: "ai-for-hr",
    title: "AI Mentoring for HR Teams",
    summary: "Help HR teams use AI to finish routine people work with less effort.",
    detail: "Practical mentoring for HR teams. We work through the tasks you repeat, such as job descriptions, screening notes, policy drafts, staff communication, onboarding material and records, and show an easy way to do each one with AI. People decisions stay with your team, and we set clear rules for handling staff information.",
    group: "mentoring",
    includes: ["Review of your routine HR tasks", "Drafting job ads, policies and staff messages", "Onboarding and training material", "Rules for protecting staff information"],
  },
  {
    id: "on-site",
    title: "On-site Office Programmes",
    summary: "We come to your office and run the programme with your team.",
    detail: "Practical sessions at your workplace where staff learn modern AI tools by doing, and where we build the small automations your team needs. On-site visits are arranged in Sri Lanka, and online sessions are available anywhere.",
    group: "mentoring",
    includes: ["Hands-on workshops", "Building automations with your team", "Setup on your systems", "Follow-up support"],
  },
  {
    id: "mentoring",
    title: "Technology and AI Mentoring",
    summary: "Learn modern AI tools and grow your skills with a mentor.",
    detail: "One-to-one or small group mentoring on software, AI tools, projects and career direction, built around your goals. We show you how modern AI can make your own work easier, and you stay in charge of the results.",
    group: "mentoring",
    includes: ["Goal setting", "Regular sessions", "Project and code feedback", "A practical learning plan"],
  },
  {
    id: "personal-branding",
    title: "Personal Branding Support",
    summary: "Present your skills and real work clearly and professionally online.",
    detail: "Help with your professional profile, portfolio website and the story behind your work. We use modern AI tools to draft and polish, and keep everything true to what you have really done.",
    group: "branding",
    includes: ["Profile review and writing", "Portfolio website", "Project presentation", "Content direction", "Using AI tools without losing your own voice"],
  },
  {
    id: "ai-consultation",
    title: "AI Consultation",
    summary: "Talk through where AI fits in your work, your company or your idea.",
    detail: "A one-to-one or team consultation to explain what AI can and cannot do for your situation, which tools are worth trying, what they cost in time and money, and how to use them responsibly.",
    group: "business-ai",
    includes: ["Where AI helps and where it does not", "Choosing and comparing AI tools", "A simple first plan you can start with", "Safe use of company and customer data"],
  },
  {
    id: "business-startup",
    title: "Business Start-up Consultation",
    summary: "Think through a new business idea and plan your first steps.",
    detail: "For people starting a business or a new product. We help you describe the problem you solve, who it is for, what to build first and how technology and AI can keep your early costs and effort down.",
    group: "business-ai",
    includes: ["Shaping and testing the idea", "Planning a first version", "Choosing technology and tools", "A realistic list of next steps"],
  },
  {
    id: "ai-in-banking",
    title: "AI in Banking and Finance",
    summary: "Understand how banks and financial teams use AI, and where the risks are.",
    detail: "A consultation for banking and finance professionals, students and teams who want to understand how AI is used in the sector, for example in customer service, document handling, fraud and risk monitoring, and reporting. We cover the benefits, the risks and the questions to ask before adopting any tool. This is an educational and advisory discussion, not legal, regulatory or investment advice.",
    group: "business-ai",
    includes: ["How AI is used across banking tasks", "Benefits, limits and risks", "Data protection and responsible use", "Questions to ask before adopting a tool"],
  },
  {
    id: "grow-with-ai",
    title: "Grow Your Business with AI",
    summary: "Find practical ways to use AI to serve customers and save effort.",
    detail: "For owners and managers of existing businesses. We look at your sales, customer service, marketing and daily operations, pick the few places where AI can help most, and plan a small first step before you invest more.",
    group: "business-ai",
    includes: ["Review of sales, service and operations", "Ideas ranked by effort and benefit", "A small pilot plan", "Measuring whether it worked"],
  },
  {
    id: "civil-qs",
    title: "Civil Engineering and QS Consultation",
    summary: "Project controls, cost management and contract advice for construction and infrastructure.",
    detail: "Consultations on civil engineering and quantity surveying topics such as budgeting, forecasting, cost reconciliation, contract administration and critical path analysis. Delivered with our partner Vikum Perera, a Project Controls and Commercial Specialist working in transport and infrastructure projects, and through our main partner EntitleEdge Advisory.",
    group: "qs",
    includes: ["Budgeting, forecasting and cost control", "Contract administration support", "Programme and critical path review", "Cost and commercial questions on your project"],
  },
  {
    id: "planning-programming",
    title: "Planning and Programming",
    summary: "Construction programmes, built and kept up to date, through our partner EntitleEdge Advisory.",
    detail: "Programme planning for contractors and project teams, delivered by our main partner EntitleEdge Advisory. From the first baseline to updates and recovery, so everyone can see what must happen and when.",
    group: "partner",
    includes: ["Primavera P6 programming", "MS Project scheduling", "Baseline programme development", "Construction sequencing", "Resource-loaded programmes", "Programme updates", "Recovery programmes", "Critical path reviews", "Lookahead planning"],
  },
  {
    id: "delay-analysis-eot",
    title: "Delay Analysis and EOT Support",
    summary: "Clear evidence for delays and extension of time claims, through our partner EntitleEdge Advisory.",
    detail: "Analysis of what caused a delay and what it did to the project, delivered by our main partner EntitleEdge Advisory, with the documentation to support a claim.",
    group: "partner",
    includes: ["Delay event tracking", "Delay registers", "Cause-and-effect analysis", "Critical path impact reviews", "Time impact assessments", "EOT claim support", "Prolongation support", "Supporting documentation"],
  },
  {
    id: "project-controls-reporting",
    title: "Project Controls and Reporting",
    summary: "Clear progress, cost and forecast reporting for construction projects, through our partner EntitleEdge Advisory.",
    detail: "Forecasting, cost tracking and progress reporting for contractors and project teams, delivered by our main partner EntitleEdge Advisory, so managers can see how a project is really doing.",
    group: "partner",
    includes: ["Forecasting", "Cost tracking and budget monitoring", "S-curves and progress measurement", "Earned value reporting", "KPI dashboards", "Executive reporting", "Power BI reporting"],
  },
  {
    id: "commercial-contract-admin",
    title: "Commercial and Contract Administration",
    summary: "Organised commercial records and contract support, through our partner EntitleEdge Advisory.",
    detail: "Support with the paperwork that protects a contractor's position, delivered by our main partner EntitleEdge Advisory: variations, notices, site records and the documents behind a claim.",
    group: "partner",
    includes: ["Variations tracking", "Correspondence tracking", "Contract notice support", "Site record management", "Commercial registers", "Monthly reporting", "Claim support documentation"],
  },
];

const order = ["ai-for-offices", "ai-consultation", "grow-with-ai", "ai-in-banking", "business-startup", "ai-for-management", "ai-for-hr", "on-site", "mentoring", "personal-branding", "civil-qs", "planning-programming", "delay-analysis-eot", "project-controls-reporting", "commercial-contract-admin"];
/** Services listed in the same order as the pillars, so menus and pages match. */
export const services: Service[] = order.map((id) => allServices.find((x) => x.id === id)!);
