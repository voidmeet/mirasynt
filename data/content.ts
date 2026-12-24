/** Shared marketing copy: process, engagement models, principles, FAQs. */

export const processSteps = [
  {
    index: "01",
    title: "Discover",
    duration: "1–2 weeks",
    body: "Workshops with your team to pin down users, goals, constraints and what success looks like. You get a written scope, architecture sketch and estimate.",
    outputs: ["Scope document", "Architecture sketch", "Estimate & plan"],
  },
  {
    index: "02",
    title: "Design",
    duration: "2–4 weeks",
    body: "Flows, prototypes and a design system, tested with real users. Engineers sit in from day one so nothing designed is impossible to build.",
    outputs: ["Clickable prototype", "Design system", "Technical spec"],
  },
  {
    index: "03",
    title: "Build",
    duration: "2-week sprints",
    body: "Working software every sprint, shown in a live demo. You see progress in a staging environment, not in a status report.",
    outputs: ["Sprint demos", "Staging environment", "Test suite"],
  },
  {
    index: "04",
    title: "Run",
    duration: "Ongoing",
    body: "Launch, monitoring and iteration. We stay on to support, improve and scale — or hand over cleanly to your in-house team.",
    outputs: ["Launch plan", "Monitoring", "Handover docs"],
  },
];

export const engagementModels = [
  {
    title: "Discovery Sprint",
    duration: "1–2 weeks · fixed scope",
    body: "A short, fixed-scope engagement to turn an idea into a scoped plan: requirements, architecture, prototype and a reliable estimate.",
    best: "Best when you're not yet sure exactly what to build.",
  },
  {
    title: "Project Build",
    duration: "6–20 weeks · milestone-based",
    body: "A cross-functional team takes a defined product from design to launch, with milestones, demos and a clear finish line.",
    best: "Best for an MVP, rebuild or a well-defined product.",
    highlight: true,
  },
  {
    title: "Dedicated Team",
    duration: "Monthly · flexible size",
    body: "Engineers, designers and a delivery lead who work as an extension of your company — scaling up or down month to month.",
    best: "Best for long-running products and growing roadmaps.",
  },
];

export const principles = [
  {
    title: "One team, no hand-offs",
    body: "Design, engineering, cloud and AI work in the same room on the same plan. Nothing gets lost between departments — because there aren't any.",
  },
  {
    title: "Senior people on your work",
    body: "The people you meet in the first call are the people who build your product. No bait-and-switch to a junior bench.",
  },
  {
    title: "You own everything",
    body: "Code, designs, cloud accounts and IP are yours from the first commit. No lock-in, no hostage repositories.",
  },
  {
    title: "Progress you can see",
    body: "Live demos every two weeks and a staging link you can open any time. Status reports are not progress; working software is.",
  },
  {
    title: "Built to be handed over",
    body: "Tests, documentation and clean architecture as standard, so your next engineer — ours or yours — can pick it up fast.",
  },
  {
    title: "Straight answers",
    body: "If something is a bad idea, too expensive or behind schedule, you hear it from us first, early, and with options.",
  },
];

export const qualityStandards = [
  { title: "Automated tests", body: "Unit, integration and end-to-end tests run on every change." },
  { title: "Code review", body: "Every change reviewed by a second engineer before it merges." },
  { title: "Accessibility", body: "WCAG 2.2 AA as the baseline for every interface we ship." },
  { title: "Performance budgets", body: "Core Web Vitals and API latency tracked against agreed targets." },
  { title: "Security by default", body: "Dependency scanning, secrets management and least-privilege access." },
  { title: "Observability", body: "Logs, metrics and alerts in place before launch, not after the first outage." },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Web and mobile products, custom business software, cloud and DevOps work, and applied AI or automation. Projects range from a two-week discovery sprint to long-running dedicated teams.",
  },
  {
    q: "How do you price projects?",
    a: "Discovery sprints and well-defined projects are quoted as a fixed price per milestone. Ongoing work with a changing roadmap is billed monthly per team member. You get a written estimate before any commitment.",
  },
  {
    q: "Who owns the code and IP?",
    a: "You do. Source code, designs, documentation and accounts are transferred to you, and we work in repositories and cloud accounts you control wherever possible.",
  },
  {
    q: "Can you work with our existing team or codebase?",
    a: "Yes. We regularly join existing teams, take over codebases from other vendors, or start with a technical audit so you know exactly what you have.",
  },
  {
    q: "Which time zones do you work with?",
    a: "We're based in India and work with clients worldwide, keeping several hours of overlap with your working day for calls, reviews and demos.",
  },
  {
    q: "You're a new company — why should we trust you?",
    a: "Fair question. Start with a small, fixed-scope discovery sprint: you'll see how we think, communicate and deliver before committing to anything larger. And as an early client, you work directly with our founders.",
  },
];
