import type { SocialLink } from "../types";

export const site = {
  name: "Santhosh Kumar K",
  firstName: "Santhosh",
  shortName: "SK.",
  title: "Santhosh Kumar K | Forward Deployed Engineer | Full-Stack & AI",
  description:
    "Forward Deployed Engineer focused on modern web applications, full-stack business solutions, data analytics, and intelligent automation.",
  role: "Forward Deployed Engineer",
  location: "Bangalore, India",
  email: "kumarsanthosh26007@gmail.com",
  languages: ["English", "Tamil", "Kannada"],
  /** Set after the production URL is confirmed (enables canonical, sitemap, og:url). */
  siteUrl: "",
  /** Only set when an approved resume PDF exists in /public. */
  resumeUrl: "",
  education: {
    degree: "Bachelor of Computer Applications",
    institution: "St. Francis De Sales College, Bangalore University",
    years: "2022–2025",
  },
} as const;

export const socials: Record<"github" | "linkedin" | "fiverr", SocialLink> = {
  github: { label: "GitHub", href: "https://github.com/santhu-ops", visible: true },
  // LinkedIn blocks automated checks (HTTP 999); confirm manually before launch.
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/santhoshkumar-ks",
    visible: true,
  },
  fiverr: { label: "Fiverr", href: "https://www.fiverr.com/santhosh_056", visible: true },
};

export const visibleSocials = Object.values(socials).filter((s) => s.visible);

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "Developer Lab", href: "#lab" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

/** Sections that highlight a nav item they do not share an id with. */
export const navGroups: Record<string, string> = {
  process: "solutions",
  architecture: "lab",
  explorer: "lab",
};

export const buildMailto = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const mailtoInquiry = buildMailto(
  "Project inquiry",
  [
    "Hi Santhosh,",
    "",
    "I would like to discuss a project.",
    "",
    "Name / company:",
    "What are you trying to solve:",
    "Preferred timeline:",
    "",
    "Thanks,",
  ].join("\n"),
);
