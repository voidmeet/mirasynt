import {
  Home,
  CalendarClock,
  Layers3,
  Rocket,
  Handshake,
  Trophy,
  Globe,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface Perk {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const perks: Perk[] = [
  {
    title: "Remote Work",
    description: "Work from wherever you do your best thinking.",
    icon: Home,
  },
  {
    title: "Flexible Opportunities",
    description: "Full-time, part-time, or project-based — your call.",
    icon: CalendarClock,
  },
  {
    title: "Modern Tech Stack",
    description: "No legacy drag. Build with the tools you'd choose yourself.",
    icon: Layers3,
  },
  {
    title: "Startup Culture",
    description: "Flat, fast, and allergic to unnecessary process.",
    icon: Rocket,
  },
  {
    title: "Direct Client Exposure",
    description: "Talk to the people using what you build.",
    icon: Handshake,
  },
  {
    title: "High Ownership",
    description: "You ship it, you own it, you get the credit.",
    icon: Trophy,
  },
  {
    title: "Global Projects",
    description: "Work that reaches further than a local market.",
    icon: Globe,
  },
  {
    title: "Performance-based Growth",
    description: "Your output sets your trajectory, not your tenure.",
    icon: TrendingUp,
  },
];
