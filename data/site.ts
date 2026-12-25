/**
 * Single source of truth for company facts. Edit here and every page,
 * the JSON-LD, sitemap and llms.txt route pick it up.
 */
export const site = {
  name: "Mirasynt",
  legalName: "Mirasynt",
  tagline: "Eight disciplines, one accountable team.",
  description:
    "Mirasynt is a software company in India. One senior team designs, builds and runs web, mobile, cloud and AI systems for businesses worldwide.",
  url: "https://mirasynt.com",
  email: "mirasynt@gmail.com",
  phones: [
    { display: "+91 72288 80828", tel: "+917228880828" },
    { display: "+91 97259 76364", tel: "+919725976364" },
  ],
  location: "India, working worldwide",
  /** Add real profile URLs here; empty entries are not rendered. */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
  ],
  year: new Date().getFullYear(),
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;
