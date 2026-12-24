/**
 * Single source of truth for company facts. Edit here and every page,
 * the JSON-LD, sitemap and llms.txt route pick it up.
 */
export const site = {
  name: "Mirasynt",
  legalName: "Mirasynt",
  tagline: "Built to work as one.",
  description:
    "Mirasynt is a software studio that designs, builds and runs web, mobile, cloud and AI products as one senior team — from first workshop to production.",
  url: "https://mirasynt.com",
  email: "mirasynt@gmail.com",
  phones: [
    { display: "+91 72288 80828", tel: "+917228880828" },
    { display: "+91 97259 76364", tel: "+919725976364" },
  ],
  location: "India · working with teams worldwide",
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
