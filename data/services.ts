import {
  Globe,
  Smartphone,
  Cloud,
  Workflow,
  BrainCircuit,
  Palette,
  Bot,
  Building2,
  Code2,
  Plug,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    title: "Web Development",
    description: "Fast, resilient products built on modern frameworks.",
    icon: Globe,
  },
  {
    title: "Mobile Development",
    description: "Native-feel iOS and Android apps from one codebase.",
    icon: Smartphone,
  },
  {
    title: "Cloud Engineering",
    description: "Infrastructure that scales quietly, under real load.",
    icon: Cloud,
  },
  {
    title: "DevOps",
    description: "CI/CD, observability, and zero-drama deployments.",
    icon: Workflow,
  },
  {
    title: "AI Solutions",
    description: "Applied AI that ships, not just demos.",
    icon: BrainCircuit,
  },
  {
    title: "UI/UX Design",
    description: "Interfaces designed around how people actually work.",
    icon: Palette,
  },
  {
    title: "Automation",
    description: "Removing the manual steps between idea and outcome.",
    icon: Bot,
  },
  {
    title: "Enterprise Applications",
    description: "Internal systems built to outlast the team that built them.",
    icon: Building2,
  },
  {
    title: "Custom Software",
    description: "Purpose-built systems for problems off-the-shelf can't fit.",
    icon: Code2,
  },
  {
    title: "API Development",
    description: "Clean, documented integrations between every system.",
    icon: Plug,
  },
  {
    title: "Digital Transformation",
    description: "Moving legacy operations onto systems built for today.",
    icon: Sparkles,
  },
  {
    title: "Consulting",
    description: "Senior judgment on architecture, before code is written.",
    icon: Users,
  },
];
