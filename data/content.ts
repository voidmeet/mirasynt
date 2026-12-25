/** Shared copy: skills, process, engagement models, principles, FAQs. */
import type { PieceId } from "@/lib/blocks/pieces";

/** One discipline per piece of the m. `line` is how it reads in the contact form. */
export const skills: { piece: PieceId; title: string; line: string }[] = [
  { piece: "dome1", title: "Strategy", line: "Strategy or planning" },
  { piece: "dome2", title: "Design", line: "Product design" },
  { piece: "tall", title: "Web", line: "A website or web app" },
  { piece: "ball", title: "Mobile", line: "A mobile app" },
  { piece: "wedge", title: "Cloud", line: "Cloud infrastructure" },
  { piece: "corner", title: "DevOps", line: "Releases and monitoring" },
  { piece: "sq1", title: "AI", line: "AI or automation" },
  { piece: "sq2", title: "Quality", line: "Testing and quality" },
];

export const processSteps: { title: string; duration: string; body: string; outputs: string[] }[] = [
  {
    title: "Discover",
    duration: "1 to 2 weeks",
    body: "Workshops with your team to agree on users, goals, constraints and how success is measured.",
    outputs: ["Written scope", "Architecture sketch", "Estimate and plan"],
  },
  {
    title: "Design",
    duration: "2 to 4 weeks",
    body: "Flows, prototypes and a design system, tested with real users. Engineers take part from the first day, so everything designed can be built.",
    outputs: ["Clickable prototype", "Design system", "Technical spec"],
  },
  {
    title: "Build",
    duration: "2-week sprints",
    body: "Working software every two weeks, shown in a live demo. The staging site is open to you throughout.",
    outputs: ["Sprint demos", "Staging site", "Test suite"],
  },
  {
    title: "Run",
    duration: "Ongoing",
    body: "Launch, monitoring and improvement. We stay to support and extend it, or hand it over to your own team.",
    outputs: ["Launch plan", "Monitoring", "Handover documents"],
  },
];

export const engagementModels: { title: string; duration: string; body: string; best: string; billing: string; outcome: string }[] = [
  {
    title: "Discovery Sprint",
    duration: "1 to 2 weeks, fixed scope",
    body: "Turn an idea into a plan you can act on: requirements, architecture, prototype and an estimate.",
    best: "You are not yet sure exactly what to build.",
    billing: "Fixed price, agreed before we start",
    outcome: "A written scope, architecture, prototype and estimate that you own",
  },
  {
    title: "Project Build",
    duration: "6 to 20 weeks, by milestone",
    body: "One full team takes a defined product from design to launch, with demos on the way and a clear finish line.",
    best: "You need an MVP, a rebuild or a well-defined product.",
    billing: "Fixed price per milestone",
    outcome: "A launched product, with its code, tests and documentation",
  },
  {
    title: "Dedicated Team",
    duration: "Monthly, flexible size",
    body: "Engineers, designers and a delivery lead who work as part of your company. Grow or shrink the team month to month.",
    best: "You have a long-running product and a growing roadmap.",
    billing: "Monthly, per team member",
    outcome: "A steady flow of releases against your roadmap",
  },
];

export const principles: { title: string; body: string; piece: PieceId }[] = [
  { piece: "dome1", title: "One accountable team", body: "Design, engineering, cloud and AI work from the same plan, so nothing gets lost on the way from one to the next." },
  { piece: "ball", title: "Senior people on your work", body: "The people in your first call are the people who build your product." },
  { piece: "tall", title: "You own everything", body: "Code, designs, cloud accounts and IP are yours from the first commit." },
  { piece: "wedge", title: "Visible progress", body: "A live demo every two weeks, and a staging site you can open at any time." },
  { piece: "sq2", title: "Built for handover", body: "Tests and documentation come as standard, so your next engineer can pick it up fast, whether they are ours or yours." },
  { piece: "corner", title: "Early warning", body: "If something is a bad idea, too expensive or running late, you hear it from us first, with options." },
];

export const qualityStandards = [
  { title: "Automated tests", body: "Unit, integration and end-to-end tests run on every change." },
  { title: "Code review", body: "A second engineer reviews every change before it merges." },
  { title: "Accessibility", body: "WCAG 2.2 AA is the baseline for every interface we ship." },
  { title: "Speed budgets", body: "Page speed and API response times are tracked against agreed targets." },
  { title: "Security", body: "Dependency scanning, managed secrets and the least access each person needs." },
  { title: "Monitoring", body: "Logs, metrics and alerts are in place before launch." },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Web and mobile products, custom business software, cloud and DevOps work, and AI or automation. They range from a two-week discovery sprint to a dedicated team that stays with you.",
  },
  {
    q: "How do you price projects?",
    a: "Discovery sprints and well-defined projects have a fixed price per milestone. Ongoing work with a changing roadmap is billed monthly per team member. You get a written estimate before you commit to anything.",
  },
  {
    q: "Who owns the code and IP?",
    a: "You do. Source code, designs, documentation and accounts are transferred to you, and wherever possible we work in repositories and cloud accounts you control.",
  },
  {
    q: "Can you work with our existing team or codebase?",
    a: "Yes. We can join your team, take over a codebase from another vendor, or start with a technical audit so you know exactly what you have.",
  },
  {
    q: "Which time zones do you work with?",
    a: "We are based in India and work with clients worldwide, keeping several hours of overlap with your working day for calls, reviews and demos.",
  },
  {
    q: "You are a new company. Why should we trust you?",
    a: "Fair question. Start with a small, fixed-scope discovery sprint. You see how we think, communicate and deliver before you commit to anything larger, and you work directly with our founders.",
  },
];
