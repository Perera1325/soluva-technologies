export const site = {
  name: "Soluva Technologies",
  tagline: "Turning Complexity Into Clarity.",
  description:
    "Soluva Technologies is an emerging enterprise technology company in Sri Lanka, helping organisations in Sri Lanka and around the world use AI, automation and software well.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000").replace(/\/$/, ""),
};

/** Replace each `null` with the official value once it exists. */
export const contact: { email: string | null; phone: string | null; linkedin: string | null; facebook: string | null } = {
  email: null,
  phone: null,
  linkedin: null,
  facebook: null,
};

export const founder = {
  name: "Vinod Ravindu Perera",
  role: "Founder – Soluva Technologies",
  slogan: "Creating a Better World Through Intelligent Innovation",
  /** Put a file in /public (for example /founder.jpg) and set its path here. */
  photo: "/founder.jpg" as string | null,
  linkedin: "https://www.linkedin.com/in/vinod-perera-a2136131a",
  github: "https://github.com/Perera1325",
  // Draft wording: review before publishing.
  message:
    "I started Soluva because good software should remove friction from people's work, not add to it. My aim is to listen closely, explain things plainly and build technology that earns its place in your business.",
  interests: ["Artificial intelligence", "Software engineering", "Automation", "Cloud engineering", "Data and analytics"],
};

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
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];
