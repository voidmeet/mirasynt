import type { PictureId, PieceId } from "@/lib/blocks/pieces";

export interface Role {
  title: string;
  team: TeamId;
  featured?: boolean;
}

export type TeamId = "growth" | "engineering" | "mobile" | "platform" | "ai" | "design" | "delivery";

/** Each team is a picture with one piece missing. */
export const teams: { id: TeamId; title: string; picture: PictureId; missing: PieceId }[] = [
  { id: "growth", title: "Growth & Sales", picture: "chart", missing: "dome2" },
  { id: "engineering", title: "Engineering", picture: "key", missing: "tall" },
  { id: "mobile", title: "Mobile", picture: "phone", missing: "sq1" },
  { id: "platform", title: "Cloud, Data & Security", picture: "cloud", missing: "ball" },
  { id: "ai", title: "AI & Automation", picture: "robot", missing: "dome1" },
  { id: "design", title: "Design & Content", picture: "eye", missing: "ball" },
  { id: "delivery", title: "Delivery & Quality", picture: "rocket", missing: "dome1" },
];

/** Business Development Executive is the anchor hire. */
export const featuredRole = {
  title: "Business Development Executive",
  summary:
    "Own project acquisition across Upwork, Fiverr, LinkedIn and cold email, and turn conversations into signed work.",
  requirements: [
    "Proven track record winning projects on Upwork and Fiverr",
    "Strong LinkedIn and cold-email outreach experience",
    "Comfortable scoping technical work with engineers",
    "Excellent written English",
  ],
};

export const roles: Role[] = [
  { title: "Business Development Executive", team: "growth", featured: true },
  { title: "Sales Executive", team: "growth" },
  { title: "Lead Generation Expert", team: "growth" },
  { title: "Digital Marketing Executive", team: "growth" },
  { title: "SEO Specialist", team: "growth" },

  { title: "Frontend Developer", team: "engineering" },
  { title: "Backend Developer", team: "engineering" },
  { title: "Full Stack Developer", team: "engineering" },
  { title: "MERN Stack Developer", team: "engineering" },
  { title: "MEAN Stack Developer", team: "engineering" },
  { title: "Next.js Developer", team: "engineering" },
  { title: "React Developer", team: "engineering" },
  { title: "Node.js Developer", team: "engineering" },
  { title: "Python Developer", team: "engineering" },
  { title: "PHP Developer", team: "engineering" },
  { title: "Laravel Developer", team: "engineering" },
  { title: "WordPress Developer", team: "engineering" },
  { title: ".NET Developer", team: "engineering" },
  { title: "Java Developer", team: "engineering" },
  { title: "Go Developer", team: "engineering" },
  { title: "Rust Developer", team: "engineering" },
  { title: "Blockchain Developer", team: "engineering" },

  { title: "Mobile Developer", team: "mobile" },
  { title: "Flutter Developer", team: "mobile" },
  { title: "React Native Developer", team: "mobile" },

  { title: "DevOps Engineer", team: "platform" },
  { title: "Cloud Engineer", team: "platform" },
  { title: "Data Engineer", team: "platform" },
  { title: "Database Administrator", team: "platform" },
  { title: "Cyber Security Engineer", team: "platform" },

  { title: "AI/ML Engineer", team: "ai" },
  { title: "Prompt Engineer", team: "ai" },
  { title: "Automation Expert", team: "ai" },

  { title: "UI/UX Designer", team: "design" },
  { title: "Graphic Designer", team: "design" },
  { title: "Tech Content Writer", team: "design" },

  { title: "Project Manager", team: "delivery" },
  { title: "QA Engineer", team: "delivery" },
];

/** Each role has its own application page: /careers/<slug>. */
export const roleSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** The page for people whose role is not listed. */
export const OPEN_APPLICATION = "apply";

export const perks = [
  { title: "Remote-first", body: "Work from wherever you do your best thinking." },
  { title: "Flexible engagement", body: "Full-time, part-time or project-based. Your call." },
  { title: "Modern stack", body: "Build with tools you would choose yourself." },
  { title: "Direct client contact", body: "Talk to the people who use what you build." },
  { title: "Real ownership", body: "You ship it, you own it, you get the credit." },
  { title: "Global projects", body: "Work for clients well beyond one local market." },
  { title: "Growth by output", body: "Your work sets your trajectory, not your tenure." },
  { title: "Founding team", body: "Join early and help shape how the company works." },
];

export const hiringSteps = [
  { title: "Send your profile", body: "Your CV, portfolio or GitHub, and the role you want." },
  { title: "Intro call", body: "A 30-minute conversation about your work and what you're looking for." },
  { title: "Practical task", body: "A short, relevant exercise, or a walkthrough of work you have already done." },
  { title: "Offer", body: "A clear offer covering scope, pay and how we'll work together." },
];
