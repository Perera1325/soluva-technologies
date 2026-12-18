/**
 * Content for the national digital infrastructure pages.
 * Everything here is a proposal, a research direction or an ambition, never a delivered national system.
 */

export const disclaimer =
  "All proposed government and national infrastructure initiatives are conceptual proposals unless otherwise explicitly identified as implemented and independently verified.";

export type Status = "current" | "proposed" | "research" | "ambition";
export const statusInfo: Record<Status, { label: string; meaning: string }> = {
  current: { label: "Current offering", meaning: "Work Soluva already offers to clients today." },
  proposed: { label: "Proposed solution", meaning: "A solution we would design with an institution. Not yet delivered." },
  research: { label: "Research initiative", meaning: "Independent study and exploration. Not a product or a service." },
  ambition: { label: "Long-term ambition", meaning: "A direction we are working towards. Not an achievement." },
};

export type Division = {
  slug: string;
  letter: string;
  title: string;
  short: string;
  status: Status[];
  intro: string;
  services: string[];
  note?: string;
  arch: keyof typeof architectures;
  focus: string;
};

export const divisions: Division[] = [
  {
    slug: "digital-government", letter: "A", title: "Digital Government and Public Infrastructure",
    short: "Citizen services that finish online, built on interoperable and secure systems.",
    status: ["proposed", "research"],
    intro: "Public services work best when a citizen asks once and an officer sees a complete, verified request. We design the service platforms, workflows and integrations that make that possible, in partnership with the institutions responsible for each service.",
    services: ["Government service digitisation", "Digital public-service platforms", "Citizen service portals", "Interoperable government systems", "Secure digital identity integration", "Digital document management", "Government workflow automation", "Electronic application and approval systems", "Public-sector data integration", "Accessible multilingual citizen services"],
    note: "Soluva does not issue government identities, does not operate official government systems and does not access protected government databases. Integration with national identity or payment platforms would only happen through the official channels and approvals of the responsible institutions.",
    arch: "government",
    focus: "Reducing unnecessary administrative delay, repeated paperwork, fragmented services and avoidable physical visits.",
  },
  {
    slug: "cloud-infrastructure", letter: "B", title: "National Cloud and Infrastructure Engineering",
    short: "Resilient hosting, automation and recovery for systems that must stay online.",
    status: ["current", "proposed"],
    intro: "Reliable services need reliable foundations. We help organisations plan, automate and operate cloud and hybrid infrastructure, with recovery and monitoring designed in from the start.",
    services: ["Cloud architecture and engineering", "Hybrid cloud solutions", "Multi-cloud infrastructure", "Data centre architecture and modernisation", "Infrastructure automation", "Kubernetes and container platforms", "Disaster recovery architecture", "Business continuity engineering", "Infrastructure monitoring", "Scalable hosting environments", "DevOps and platform engineering"],
    note: "Soluva works at architecture, automation and engineering level. It does not own or operate a data centre.",
    arch: "cloud",
    focus: "Services that scale with demand, recover from failure and can be observed and audited.",
  },
  {
    slug: "connectivity", letter: "C", title: "Connectivity and Digital Infrastructure",
    short: "Planning and software for reliable, observable networks, including rural access.",
    status: ["ambition", "proposed"],
    intro: "Digital services only reach people who can connect. We contribute planning, design, monitoring and software for networks and connectivity, and we are clear about which parts of that work are ours.",
    services: ["Fibre-optic network planning and engineering", "Enterprise network modernisation", "Network automation", "Network monitoring and observability", "Reliable connectivity architecture", "Rural connectivity solution design", "Telecommunications infrastructure integration", "IoT connectivity", "Edge computing architecture"],
    note: "Soluva's role is planning, consulting and software engineering. Soluva does not currently carry out physical network construction or deployment. Physical work would be delivered by licensed operators and contractors, with Soluva providing design, monitoring and software.",
    arch: "connectivity",
    focus: "Dependable connectivity architecture that can be measured, monitored and improved.",
  },
  {
    slug: "cybersecurity", letter: "D", title: "Cybersecurity and Digital Trust",
    short: "Secure design, authorised assessments and monitoring that earn public trust.",
    status: ["research", "proposed"],
    intro: "Citizens use digital services only when they trust them. We work on secure architecture, assessments and monitoring, and on the security practices that every public system should meet.",
    services: ["Cybersecurity assessments", "Secure system architecture", "Identity and access management", "Zero-trust architecture", "Security operations and monitoring", "Application security", "API security", "Cloud security", "Vulnerability management", "Data protection", "Incident response planning", "Security awareness"],
    note: "Soluva performs security assessments only with explicit written authorisation and a clearly defined scope. Soluva does not test systems it has not been authorised to test, and does not publish vulnerability details of named systems.",
    arch: "security",
    focus: "Security by design, privacy by design and clear, responsible disclosure.",
  },
  {
    slug: "artificial-intelligence", letter: "E", title: "Artificial Intelligence and Intelligent Automation",
    short: "Practical AI that keeps a person in charge of every decision that matters.",
    status: ["current", "proposed"],
    intro: "AI should lighten work and improve service, not replace judgement. We build and integrate AI for workflows, documents and assistants, with human review and an audit trail at every step that affects a person.",
    services: ["AI-powered workflow automation", "Intelligent document processing", "AI-assisted public-service platforms", "Enterprise AI integrations", "Predictive analytics", "Machine learning applications", "Intelligent chatbots and assistants", "Data analytics platforms", "Business process automation", "AI governance and responsible AI architecture"],
    note: "In public-sector settings, AI would assist officers and citizens. It would not make eligibility, enforcement or penalty decisions on its own.",
    arch: "ai",
    focus: "Grounded answers, human review, privacy and a record of what the system did.",
  },
  {
    slug: "smart-nation", letter: "F", title: "Smart Nation and Digital Innovation",
    short: "Early exploration of connected services for cities, farms, schools and clinics.",
    status: ["ambition", "research"],
    intro: "We are exploring how connected sensors, data and software could improve everyday services. This is an exploration area. It describes where we are looking, not what we have delivered.",
    services: ["Smart city infrastructure", "Intelligent transportation", "Smart education", "Digital healthcare", "Smart agriculture", "Industrial IoT", "Environmental monitoring", "Energy management", "Digital public infrastructure", "Future-ready technology ecosystems"],
    note: "Work in this area begins with research and small proofs of concept with willing partners. No national-scale deployment is claimed.",
    arch: "connectivity",
    focus: "Small, measurable experiments that show value before anything is scaled.",
  },
];

export type Step = { name: string; note: string };
export const architectures = {
  government: { title: "Digital government architecture", steps: [
    { name: "Citizen", note: "Web, mobile, assisted counter" }, { name: "Authentication", note: "National digital identity, through official channels" },
    { name: "API gateway", note: "Authorisation, rate limits, audit" }, { name: "Service layer", note: "Workflows, rules, status tracking" },
    { name: "Institutional systems", note: "Existing back ends, wrapped by adapters" }, { name: "Secure data exchange", note: "Consent-based, logged, minimised" },
  ] as Step[] },
  cloud: { title: "National cloud architecture", steps: [
    { name: "Cloud infrastructure", note: "Public, private or hybrid" }, { name: "Container platform", note: "Kubernetes, declarative configuration" },
    { name: "Application services", note: "Stateless services, managed data" }, { name: "Observability", note: "Metrics, logs, traces, alerts" },
    { name: "Backup and disaster recovery", note: "Tested restores, defined recovery targets" },
  ] as Step[] },
  security: { title: "Cybersecurity architecture", steps: [
    { name: "Identity", note: "Strong authentication, lifecycle control" }, { name: "Access control", note: "Least privilege, role and policy based" },
    { name: "Network security", note: "Segmentation, encryption in transit" }, { name: "Monitoring", note: "Central logs, detection rules" },
    { name: "Incident response", note: "Rehearsed playbooks, clear owners" }, { name: "Governance", note: "Policy, review, assurance" },
  ] as Step[] },
  ai: { title: "AI automation architecture", steps: [
    { name: "Data sources", note: "Approved documents and records only" }, { name: "Secure processing", note: "Minimised, access-controlled" },
    { name: "AI models", note: "Evaluated, versioned, replaceable" }, { name: "Human review", note: "A person decides what matters" },
    { name: "Workflow integration", note: "Writes back through existing systems" }, { name: "Audit logs", note: "Every input, output and action recorded" },
  ] as Step[] },
  connectivity: { title: "Digital connectivity architecture", steps: [
    { name: "Fibre networks", note: "Built by licensed operators" }, { name: "Network infrastructure", note: "Routing, switching, automation" },
    { name: "Connectivity services", note: "Monitored service levels" }, { name: "Edge and cloud platforms", note: "Processing close to where data starts" },
    { name: "Digital applications", note: "Services people actually use" },
  ] as Step[] },
};

export const challenges: { problem: string; approach: string }[] = [
  { problem: "Fragmented information systems", approach: "Secure interoperability and API integration, so systems share facts instead of citizens carrying papers." },
  { problem: "Disconnected institutional platforms", approach: "A common API standard, a service catalogue and a sandbox that lets institutions connect in a repeatable way." },
  { problem: "Repetitive administrative processes", approach: "Service redesign and workflow automation, removing steps that add no value before automating the rest." },
  { problem: "Excessive paperwork", approach: "Digital workflow and document management, with verified digital documents and e-signature." },
  { problem: "Unnecessary physical visits", approach: "End-to-end online services, field-officer tools and appointment booking, with assisted counters for those who need them." },
  { problem: "Long service waiting times", approach: "Queue and appointment management, status tracking, and measuring waiting time before and after every change." },
  { problem: "Limited digital access in underserved communities", approach: "Accessible, multilingual and low-bandwidth services, assisted-digital points and connectivity design." },
  { problem: "Infrastructure reliability challenges", approach: "Monitoring, redundancy and disaster recovery designed into hosting from the start." },
  { problem: "Cybersecurity and data protection risks", approach: "Security architecture, a common security baseline and authorised assessments, aligned with data protection law." },
  { problem: "Limited interoperability between systems", approach: "Open standards where appropriate, adapters for legacy systems and clear data-sharing rules." },
  { problem: "Skills gaps in emerging technologies", approach: "Capacity-building: workshops, mentoring and documentation for the teams who will run the systems." },
  { problem: "Inadequate resilience and disaster recovery", approach: "Recovery objectives, tested backups, failover design and rehearsed incident procedures." },
];

export const roadmap = [
  { phase: "Understand", text: "Research and consultation. Map services, systems and pain points with the institutions involved. Record baselines." },
  { phase: "Prove", text: "Small proofs of concept on one service, with authorised access and written agreement. Measure against the baseline." },
  { phase: "Pilot", text: "A limited pilot in one office or district. Security testing, privacy assessment and user feedback before launch." },
  { phase: "Standardise", text: "Turn what worked into reusable components, API standards and onboarding guides that other institutions can adopt." },
  { phase: "Scale", text: "Extend through the responsible institutions' own programmes, with State ownership of the platform and knowledge transfer." },
];

export const engagement = [
  "Technical consultation", "Digital infrastructure research", "Institutional technology assessments", "Proof-of-concept projects", "Pilot implementations",
  "Digital public-service architecture proposals", "Infrastructure modernisation proposals", "Cybersecurity improvement initiatives", "Public-private collaboration proposals", "Technology capacity-building programmes",
];

export const principles = [
  ["Security by design", "Threat modelling and least privilege start at the first workshop."],
  ["Privacy by design", "A stated purpose for every data item, and consent where it applies."],
  ["Data minimisation", "Collect and keep only what a service needs, for only as long as it needs it."],
  ["Interoperability", "Systems that exchange facts through documented, versioned interfaces."],
  ["Open standards where appropriate", "Avoid lock-in. Prefer open protocols and documented formats."],
  ["Accessibility", "Sinhala, Tamil and English. Screen-reader friendly. Works on modest phones."],
  ["Reliability", "Services that behave predictably and are measured against stated targets."],
  ["Scalability", "Designs that grow from one office to many without a rewrite."],
  ["Resilience", "Failure is planned for: backups, failover and tested recovery."],
  ["Transparency", "Plain documentation, published method, honest reporting of results."],
  ["Responsible AI", "Grounded answers, human review, no automated decisions about people."],
  ["Sustainable infrastructure", "Efficient design, maintainable code and systems the State can run itself."],
];

export const method = [
  ["Discover", "Meet the institution. Map the service end to end. Record how long it takes today."],
  ["Design", "Agree scope, data flows, security and privacy requirements, and success measures in writing."],
  ["Build a small proof", "Deliver the smallest useful version with authorised access and test data."],
  ["Test and review", "Security testing, accessibility checks and an independent review before real users."],
  ["Pilot and measure", "Run in a limited setting. Compare with the baseline. Publish what we learn."],
  ["Hand over", "Documentation, training and source handover, so the institution can operate it."],
];

export type Pilot = {
  id: string; title: string; problem: string; solution: string; beneficiaries: string; architecture: string; security: string; accessibility: string;
  phases: string[]; metrics: string[]; dependencies: string[];
};
export const pilots: Pilot[] = [
  { id: "citizen-service-portal", title: "Digital Citizen Service Portal Prototype",
    problem: "A citizen may need to visit several offices and repeat the same information to obtain one service.",
    solution: "A single prototype portal for one chosen service, with guided forms, document upload checks and a visible application status.",
    beneficiaries: "Citizens applying for the chosen service and the officers who process it.",
    architecture: "Citizen → Authentication → API gateway → Service layer → Institutional system (via adapter).",
    security: "Authentication through approved national channels, encryption in transit and at rest, role-based staff access, full audit log, test data only in the prototype.",
    accessibility: "Sinhala, Tamil and English, plain language, screen-reader support, low-bandwidth pages, an assisted route at the counter.",
    phases: ["Map the service and record the baseline", "Prototype with test data", "Usability test with real users and officers", "Security and privacy review", "Limited pilot"],
    metrics: ["Time to complete the service end to end", "Share completed without a visit", "Applications returned for missing documents", "Citizen and officer satisfaction"],
    dependencies: ["A willing institution and a named service owner", "Written authorisation and data-sharing agreement", "Access to the service rules and forms", "National identity and payment integration through official channels"] },
  { id: "workflow-automation", title: "Government Workflow Automation Prototype",
    problem: "Files move between desks on paper or email, and nobody can see where a request is.",
    solution: "A workflow engine for one approval process: routing, deadlines, reminders and a complete history of every step.",
    beneficiaries: "Officers and the public waiting on a decision.",
    architecture: "Request → Workflow engine → Role-based tasks → Approval → Notification → Audit trail.",
    security: "Role-based access, separation of duties, tamper-evident audit records, retention rules agreed with the institution.",
    accessibility: "Works on ordinary office computers and modest phones. Clear status messages in all three languages.",
    phases: ["Document the current process", "Redesign and remove unneeded steps", "Prototype the workflow", "Trial with one team", "Review and refine"],
    metrics: ["Median time from request to decision", "Requests overdue against the agreed deadline", "Steps removed from the process", "Officer time per request"],
    dependencies: ["Process owner commitment", "Agreed approval rules and delegations", "Records-management and retention policy"] },
  { id: "institutional-api-platform", title: "Secure Institutional API Integration Platform",
    problem: "Institutions hold data in separate systems with no common, secure way to exchange it.",
    solution: "A reference API gateway and catalogue that lets two institutions exchange one verified fact, with consent, through a documented interface.",
    beneficiaries: "Institutions that want to reuse verified data, and citizens who no longer carry proofs.",
    architecture: "Consumer system → API gateway → Authorisation → Provider adapter → Provider system, with central logging.",
    security: "OAuth 2.0 and OpenID Connect, mutual TLS, scoped access, rate limits, recorded consent, every call logged and reviewable.",
    accessibility: "Developer documentation in plain English with examples and a sandbox, so smaller institutions can connect without specialist teams.",
    phases: ["Choose two institutions and one data fact", "Design the API and data-sharing rules", "Build adapters and the sandbox", "Security testing", "Limited live exchange"],
    metrics: ["Time for an institution to connect", "Documents no longer requested from citizens", "API availability and error rate", "Time to fix critical security issues"],
    dependencies: ["Alignment with the national data-exchange direction", "Legal basis and consent rules for the data fact", "Technical access from both institutions"] },
  { id: "cloud-modernisation-assessment", title: "Cloud Infrastructure Modernisation Assessment",
    problem: "Hosting for public services can be ageing, hard to recover and costly to maintain.",
    solution: "An authorised assessment of one institution's hosting: current state, risks, recovery capability and a costed, staged modernisation options paper.",
    beneficiaries: "The institution's IT team and everyone who depends on its services.",
    architecture: "Current estate → Assessment → Target architecture → Migration options → Recovery plan.",
    security: "Performed only with written authorisation and a defined scope. Findings shared only with the institution.",
    accessibility: "Report written in plain language for non-technical decision makers, with a one-page summary.",
    phases: ["Agree scope and authorisation", "Inventory and interviews", "Risk and recovery review", "Options paper and costings", "Presentation and review"],
    metrics: ["Share of systems with a tested recovery plan", "Recovery time and recovery point targets defined", "Number of single points of failure identified"],
    dependencies: ["Written authorisation and access", "An accurate asset inventory", "A named technical contact"] },
  { id: "queue-management", title: "Public-Service Queue Management System",
    problem: "People queue for hours without knowing when they will be served or whether they brought the right documents.",
    solution: "Appointment booking, a digital ticket, a pre-visit document checklist and an officer view of waiting demand.",
    beneficiaries: "Citizens visiting an office and the officers serving them.",
    architecture: "Booking channel → Queue service → Counter display and officer view → Reporting.",
    security: "Minimal personal data, no sensitive data in tickets, role-based staff access, retention limits.",
    accessibility: "Booking by phone call, SMS or web. Printed tickets for those without phones. Three languages.",
    phases: ["Observe and measure current queues", "Design the booking and ticket flow", "Pilot in one office", "Review with staff and visitors"],
    metrics: ["Median and longest waiting time", "Visits that needed to be repeated", "Share of visitors with a booking", "Officer and visitor satisfaction"],
    dependencies: ["An office willing to pilot", "Staff training and counter hardware", "A decision on walk-in policy"] },
  { id: "document-verification", title: "Digital Document Verification Prototype",
    problem: "Paper certificates are copied, stamped and checked by hand, and forged copies are hard to spot.",
    solution: "Digitally signed certificates that anyone can verify by scanning a code, for one document type issued by one institution.",
    beneficiaries: "Issuing offices, the people who hold certificates and the organisations that must trust them.",
    architecture: "Issuer system → Digital signature → Certificate vault → Verification endpoint → Verifier.",
    security: "Standards-based digital signatures, issuer key protection, revocation, verification that reveals only what is needed.",
    accessibility: "Printable version with a code for those who prefer paper. Verification page works on any phone.",
    phases: ["Choose a document and the issuer", "Design the signing and verification flow", "Build the prototype with test data", "Security review", "Limited pilot with a verifier"],
    metrics: ["Time to verify a document", "Verifications completed without contacting the issuer", "Issuer time per certificate"],
    dependencies: ["Issuer approval and legal recognition of digital signatures for the document", "Key management arrangements", "Willing verifier organisations"] },
  { id: "infrastructure-monitoring", title: "Government Infrastructure Monitoring Dashboard",
    problem: "When a public service goes down, the owner may be the last to know, and nobody sees patterns over time.",
    solution: "A dashboard that shows availability, speed and certificate expiry for the services an institution chooses to monitor.",
    beneficiaries: "IT teams and service owners.",
    architecture: "Monitored services → Probes and metrics → Alerting → Dashboard → Monthly review.",
    security: "Monitors only systems whose owners have opted in. Read-only, non-intrusive checks. Access limited to the owner.",
    accessibility: "Simple status view for non-technical managers, with alerts by SMS or email.",
    phases: ["Choose services and agree consent", "Deploy probes", "Tune alerts", "Monthly reports to the owner"],
    metrics: ["Availability against the agreed target", "Time to detect an outage", "Expired certificates caught before expiry"],
    dependencies: ["Opt-in from each service owner", "Contact points for alerts", "A hosting location for the dashboard"] },
  { id: "security-baseline-framework", title: "Cybersecurity Baseline Assessment Framework",
    problem: "Public websites differ widely in basic security configuration, and there is no simple shared yardstick.",
    solution: "A short, practical baseline checklist and a scoring method, trialled on a small number of volunteer institutions.",
    beneficiaries: "Institutions that want a clear starting point, and the citizens who use their services.",
    architecture: "Checklist → Non-intrusive checks → Score and fixes → Re-check → Shared learning.",
    security: "Only publicly visible, non-intrusive checks, and only on opted-in systems. Coordinated disclosure. Results never published for named systems.",
    accessibility: "Plain-language fixes written for web teams of every size.",
    phases: ["Draft the baseline with review from security practitioners", "Trial with volunteer institutions", "Refine the checklist", "Publish the method and the anonymised lessons"],
    metrics: ["Share of baseline items met at start and after fixes", "Time to fix critical items", "Institutions that adopt the baseline"],
    dependencies: ["Engagement with Sri Lanka CERT and the Ministry", "Volunteer institutions", "Independent review of the framework"] },
  { id: "rural-access-monitoring", title: "Rural Digital Access Monitoring Platform",
    problem: "It is hard to see where connectivity is weak or unreliable, so improvement is guesswork.",
    solution: "A lightweight way to measure connection quality at chosen community sites and show it on a simple map.",
    beneficiaries: "Communities, local authorities and planners.",
    architecture: "Small field probes → Secure upload → Data platform → Map and reports.",
    security: "Measures connection quality only. No personal data or browsing content is collected.",
    accessibility: "Reports in plain language, with a map that works on modest devices.",
    phases: ["Choose a small set of sites with consent", "Deploy probes", "Collect and validate data", "Share results with local planners"],
    metrics: ["Coverage of measured sites", "Uptime of measurements", "Decisions informed by the data"],
    dependencies: ["Site hosts and community consent", "Hardware and power at sites", "Collaboration with network operators and regulators"] },
  { id: "public-information-assistant", title: "AI-assisted Public Information Assistant",
    problem: "Citizens struggle to find the right requirements, and officers answer the same questions repeatedly.",
    solution: "An assistant for one institution that answers only from its approved documents, shows its source and hands over to an officer when needed.",
    beneficiaries: "Citizens with questions and the officers who answer them.",
    architecture: "Approved documents → Retrieval → AI model → Source-cited answer → Human hand-over → Audit log.",
    security: "No training on personal data, no automated decisions, data kept in an approved location, every answer logged.",
    accessibility: "Sinhala, Tamil and English, voice-friendly, simple wording, a clear way to reach a person.",
    phases: ["Collect and approve the document set", "Build and evaluate on real questions", "Trial with staff", "Limited public pilot"],
    metrics: ["Share of answers correct and sourced on a standing test set", "Questions handed to an officer", "Officer time saved on repeat questions", "Citizen satisfaction"],
    dependencies: ["Approved, current source documents", "An officer owner for answer quality", "A decision on hosting and model choice"] },
];

export const publications = [
  { title: "A Comparative Evaluation of Clustering-Based and Synthetic-Data-Augmentation Strategies for Mitigating Non-IID Data in Healthcare Federated Learning", author: "Vinod Ravindu Perera", date: "July 2026", method: "Comparative experimental evaluation", status: "Published preprint (ResearchGate)", area: "AI and automation research" },
  { title: "High-Performance Microservice Integration using Go and WSO2 API Management for Cloud-Native Systems", author: "Vinod Ravindu Perera", date: "March 2026", method: "System design and performance evaluation", status: "Published preprint (ResearchGate)", area: "Digital government interoperability, cloud research" },
  { title: "How Much Life Is Left? An Open State-of-Health Index for Second-Life Data-Center GPUs", author: "Vinod Ravindu Perera", date: "October 2026", method: "Index design and evaluation", status: "Published preprint (ResearchGate)", area: "Cloud and data centre research" },
];
export const researchProfile = "https://www.researchgate.net/profile/Vinod-Perera";

export const researchAreas = [
  ["Digital infrastructure research", "How foundations such as identity, payments and data exchange work together, and where services still fail citizens."],
  ["Public digital services research", "Measuring how long public services take and where people lose time, using public information and consented studies."],
  ["AI and automation research", "Evaluating assistants and automation for accuracy, safety and fairness in public-service settings."],
  ["Cybersecurity research", "Non-intrusive, publicly observable security practices, and responsible disclosure methods."],
  ["Cloud and data centre research", "Resilience, recovery, efficiency and second-life hardware."],
  ["Digital inclusion research", "Who is left out of digital services, and what low-bandwidth and assisted designs help."],
  ["Digital government interoperability", "API standards, consent-based data exchange and adapters for legacy systems."],
  ["Future technology exploration", "Early study of emerging technology before it reaches a proposal."],
];

export const inProgress = [
  { title: "Public-service waiting time and repeat-visit measurement method", status: "Work in progress. Not yet published." },
  { title: "A practical security baseline for public-sector websites", status: "Proposal. Not yet published." },
];
