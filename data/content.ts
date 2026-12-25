/** Shared copy: skills, process, engagement models, principles, FAQs. */
import type { PictureId, PieceId } from "@/lib/blocks/pieces";

/** One skill per block. `line` is what it adds to a brief; `without` is what goes wrong when it is missing. */
export const skills: { piece: PieceId; title: string; line: string; without: string }[] = [
  { piece: "dome1", title: "Strategy", line: "A strategy session first", without: "Without strategy, nobody decides what to leave out, so the budget goes on everything." },
  { piece: "dome2", title: "Design", line: "Designed from scratch", without: "Without design, people can't find the button, and support answers the same question all day." },
  { piece: "tall", title: "Web", line: "A website or web app", without: "Without web, there is nowhere to sign up, log in or pay." },
  { piece: "ball", title: "Mobile", line: "A mobile app", without: "Without mobile, your customers leave their desk and leave your product there too." },
  { piece: "wedge", title: "Cloud", line: "Cloud set up and looked after", without: "Without cloud, it all runs on one machine. On launch day, that machine goes down." },
  { piece: "corner", title: "DevOps", line: "Releases and monitoring", without: "Without DevOps, every release takes a whole day and everybody dreads it." },
  { piece: "sq1", title: "AI", line: "AI or automation", without: "Without AI and automation, somebody still copies numbers from one screen to another." },
  { piece: "sq2", title: "Quality", line: "Tested before launch", without: "Without quality checks, your customers find the bugs and tell other customers." },
];

export const processSteps: { title: string; duration: string; body: string; outputs: string[]; picture: PictureId; show?: PieceId[] }[] = [
  {
    title: "Discover",
    duration: "1 to 2 weeks",
    body: "Workshops with your team to agree on users, goals, limits and what success looks like. We tip everything out on the table.",
    outputs: ["Written scope", "Architecture sketch", "Estimate and plan"],
    picture: "mixed",
  },
  {
    title: "Design",
    duration: "2 to 4 weeks",
    body: "Flows, prototypes and a design system, tested with real users. Engineers join from the first day, so everything drawn can be built.",
    outputs: ["Clickable prototype", "Design system", "Technical spec"],
    picture: "sorted",
  },
  {
    title: "Build",
    duration: "2-week sprints",
    body: "Working software every two weeks, shown in a live demo. You can open the staging site whenever you like.",
    outputs: ["Sprint demos", "Staging site", "Test suite"],
    picture: "m",
    show: ["tall", "ball", "wedge", "corner", "sq1", "sq2"],
  },
  {
    title: "Run",
    duration: "Ongoing",
    body: "Launch, monitoring and improvement. We stay to support and extend it, or hand it over to your own team.",
    outputs: ["Launch plan", "Monitoring", "Handover documents"],
    picture: "m",
  },
];

export const engagementModels: { title: string; duration: string; body: string; best: string; pieces: PieceId[]; sets: number }[] = [
  {
    title: "Discovery Sprint",
    duration: "1 to 2 weeks, fixed scope",
    body: "Turn an idea into a plan you can act on: requirements, architecture, prototype and an estimate.",
    best: "You are not yet sure exactly what to build.",
    pieces: ["dome1", "dome2"],
    sets: 1,
  },
  {
    title: "Project Build",
    duration: "6 to 20 weeks, by milestone",
    body: "One full team takes a defined product from design to launch, with demos on the way and a clear finish line.",
    best: "You need an MVP, a rebuild or a well-defined product.",
    pieces: ["dome1", "dome2", "tall", "ball", "wedge", "corner", "sq1", "sq2"],
    sets: 1,
  },
  {
    title: "Dedicated Team",
    duration: "Monthly, flexible size",
    body: "Engineers, designers and a delivery lead who work as part of your company. Grow or shrink the team month to month.",
    best: "You have a long-running product and a growing roadmap.",
    pieces: ["dome1", "dome2", "tall", "ball", "wedge", "corner", "sq1", "sq2"],
    sets: 3,
  },
];

export const principles: { title: string; body: string; piece: PieceId }[] = [
  { piece: "dome1", title: "One team", body: "Design, engineering, cloud and AI work from the same plan, so nothing gets lost on the way from one to the next." },
  { piece: "ball", title: "Senior people on your work", body: "The people in your first call are the people who build your product." },
  { piece: "tall", title: "You own everything", body: "Code, designs, cloud accounts and IP are yours from the first commit." },
  { piece: "wedge", title: "Progress you can open", body: "A live demo every two weeks, and a staging link that works any time." },
  { piece: "sq2", title: "Made to hand over", body: "Tests and documentation come as standard, so your next engineer can pick it up fast, whether they are ours or yours." },
  { piece: "corner", title: "Straight answers", body: "If something is a bad idea, too expensive or running late, you hear it from us first, with options." },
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

/** The home page starts from the problem: what is wrong, which services we put together, and when it counts as solved. */
export const problems: { q: string; services: string[]; how: string; solved: string }[] = [
  {
    q: "We run on spreadsheets and email",
    services: ["custom-software", "automation", "ui-ux-design"],
    how: "We watch how the work really moves, then build one system around it and automate the steps in between.",
    solved: "everyone works in one place and the numbers are right without a second check.",
  },
  {
    q: "Support answers the same questions all day",
    services: ["ai-solutions", "api-development", "web-development"],
    how: "An assistant learns from your own documents, connects to your systems and hands over to a person when it should.",
    solved: "customers get the answer on their own, and your team takes the cases that need a person.",
  },
  {
    q: "The site goes down when we get busy",
    services: ["cloud-engineering", "devops"],
    how: "We rebuild the setup so it grows with traffic, and put monitoring on everything that can fail.",
    solved: "a busy day looks like any other, and you hear about a fault before your customers do.",
  },
  {
    q: "Our old system can't keep up",
    services: ["digital-transformation", "enterprise-applications", "cloud-engineering"],
    how: "We replace it in steps, run old and new side by side, and train your team as each part moves over.",
    solved: "the old system is switched off, your data came with you and work never stopped.",
  },
  {
    q: "We have an idea and no tech team",
    services: ["consulting", "ui-ux-design", "mobile-development"],
    how: "We decide what to build first, test it with real users, then design, build and launch it for you.",
    solved: "it is live, people are using it and you own every line of the code.",
  },
  {
    q: "Every release breaks something",
    services: ["devops", "consulting"],
    how: "We review the code and the process, then add the tests, previews and rollbacks that are missing.",
    solved: "you release any day of the week, and a bad change is undone in minutes.",
  },
];
