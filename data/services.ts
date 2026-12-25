import type { PictureId, PieceId } from "@/lib/blocks/pieces";

export type PracticeId = "product" | "platform" | "intelligence" | "strategy";

export interface Practice {
  id: PracticeId;
  index: string;
  title: string;
  summary: string;
}

export interface Service {
  slug: string;
  practice: PracticeId;
  title: string;
  /** One line used on cards and in meta descriptions. */
  short: string;
  /** What is true for the client when the problem is gone. Follows the words "Solved when". */
  solved: string;
  /** Opening paragraph on the detail page. */
  intro: string;
  /** What the eight blocks turn into for this service. */
  picture: PictureId;
  /** Which blocks this service puts into a brief. */
  pieces: PieceId[];
  /** What a client walks away with. */
  deliverables: string[];
  /** Typical situations where this service is the right call. */
  fits: string[];
  stack: string[];
}

export const practices: Practice[] = [
  {
    id: "product",
    index: "01",
    title: "Product Engineering",
    summary:
      "Web, mobile and custom software, designed with real users and built so you can keep changing it after launch.",
  },
  {
    id: "platform",
    index: "02",
    title: "Cloud & Platform",
    summary:
      "Servers, pipelines and monitoring that make releases routine and outages rare.",
  },
  {
    id: "intelligence",
    index: "03",
    title: "AI & Automation",
    summary:
      "AI and automation that take over manual work. We measure it in hours saved.",
  },
  {
    id: "strategy",
    index: "04",
    title: "Design & Strategy",
    summary:
      "Research, interface design and technical advice that decide what to build before code is written.",
  },
];

export const services: Service[] = [
  {
    slug: "web-development",
    practice: "product",
    title: "Web Development",
    short: "Fast, accessible web products built on modern frameworks.",
    solved: "customers can find you, sign up and pay without having to call anyone.",
    intro:
      "Marketing sites, SaaS dashboards, portals and online shops that load fast, rank well and stay easy to change.",
    picture: "globe",
    pieces: ["dome2", "tall", "sq2"],
    deliverables: [
      "Production web app or site, deployed to your cloud account",
      "Design system and component library",
      "Core Web Vitals and accessibility (WCAG 2.2 AA) budget",
      "CMS or admin tooling your team can use without us",
      "Automated tests and CI/CD pipeline",
    ],
    fits: [
      "Launching a new SaaS product or MVP",
      "Rebuilding a slow or hard-to-maintain site",
      "Adding customer portals or dashboards to an existing business",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    slug: "mobile-development",
    practice: "product",
    title: "Mobile Development",
    short: "iOS and Android apps that feel native, from one codebase.",
    solved: "your app is in both stores and keeps working with no signal.",
    intro:
      "Cross-platform apps with native performance, offline support and store-ready releases, plus the backend and analytics they depend on.",
    picture: "phone",
    pieces: ["dome2", "ball", "sq2"],
    deliverables: [
      "iOS and Android apps published to the App Store and Google Play",
      "Shared backend and API",
      "Push notifications, analytics and crash reporting",
      "Release pipeline with staged rollouts",
      "Store listing assets and submission support",
    ],
    fits: [
      "Taking a web product to mobile",
      "Field, delivery or booking apps that must work offline",
      "Replacing two separate native codebases with one",
    ],
    stack: ["React Native", "Flutter", "Expo", "Swift", "Kotlin", "Firebase"],
  },
  {
    slug: "custom-software",
    practice: "product",
    title: "Custom Software",
    short: "Purpose-built systems for problems off-the-shelf tools can't fit.",
    solved: "the spreadsheets are closed and the work still gets done.",
    intro:
      "When spreadsheets and SaaS subscriptions stop scaling, we design software around how your business actually works.",
    picture: "key",
    pieces: ["dome1", "tall", "sq2"],
    deliverables: [
      "Requirements and domain model written with your team",
      "Working software delivered in two-week increments",
      "Role-based access, audit logs and data exports",
      "Documentation and handover sessions",
    ],
    fits: [
      "Operations running on spreadsheets and email",
      "Workflows no SaaS product supports",
      "Consolidating several tools into one system",
    ],
    stack: ["TypeScript", "Python", "Go", ".NET", "PostgreSQL", "Redis"],
  },
  {
    slug: "api-development",
    practice: "product",
    title: "API Development",
    short: "Clean, documented APIs and integrations between every system.",
    solved: "your systems talk to each other and nobody copies data by hand.",
    intro:
      "REST and GraphQL APIs, third-party integrations and event pipelines, versioned, documented and monitored so partners can rely on them.",
    picture: "bridge",
    pieces: ["tall", "corner", "sq2"],
    deliverables: [
      "API design (OpenAPI / GraphQL schema) reviewed before build",
      "Authentication, rate limiting and versioning",
      "Integrations with payment, CRM, ERP and messaging providers",
      "Developer documentation and SDK examples",
      "Monitoring and alerting on every endpoint",
    ],
    fits: [
      "Opening your product to partners or customers",
      "Connecting CRM, billing and internal tools",
      "Replacing brittle point-to-point scripts",
    ],
    stack: ["Node.js", "Python", "GraphQL", "OpenAPI", "Kafka", "Stripe"],
  },
  {
    slug: "enterprise-applications",
    practice: "product",
    title: "Enterprise Applications",
    short: "Internal systems built to outlast the team that built them.",
    solved: "every department works in one system and every change can be traced.",
    intro:
      "ERP extensions, internal tools and line-of-business apps with the security, permissions and audit trails larger organisations require.",
    picture: "elephant",
    pieces: ["dome1", "tall", "wedge", "sq2"],
    deliverables: [
      "Single sign-on and granular permissions",
      "Integration with existing identity, ERP and data systems",
      "Audit logging and compliance-ready data handling",
      "Runbooks, architecture docs and training",
    ],
    fits: [
      "Modernising a legacy internal application",
      "Teams needing SSO, approvals and audit trails",
      "Multi-department tools with complex permissions",
    ],
    stack: ["Java", ".NET", "TypeScript", "Azure AD / Entra", "SAP integrations", "PostgreSQL"],
  },
  {
    slug: "cloud-engineering",
    practice: "platform",
    title: "Cloud Engineering",
    short: "Servers that hold up on your busiest day.",
    solved: "your busiest day is an ordinary day for your servers.",
    intro:
      "Cloud architecture, migrations and cost optimisation on AWS, Google Cloud and Azure. All of it is written as code, so every environment can be rebuilt.",
    picture: "cloud",
    pieces: ["wedge", "corner"],
    deliverables: [
      "Cloud architecture and landing zone",
      "Infrastructure as code for every environment",
      "Migration plan and zero-downtime cut-over",
      "Cost review with a monthly savings target",
      "Backup, disaster recovery and security baselines",
    ],
    fits: [
      "Moving from on-premise or a single VPS to the cloud",
      "Cloud bills growing faster than usage",
      "Preparing for a traffic spike or launch",
    ],
    stack: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes", "Cloudflare"],
  },
  {
    slug: "devops",
    practice: "platform",
    title: "DevOps",
    short: "Releases that take minutes, and alerts before customers notice.",
    solved: "you can release on a Friday afternoon and go home.",
    intro:
      "Pipelines, environments and monitoring that let your team ship several times a day, and know within minutes when something breaks.",
    picture: "rocket",
    pieces: ["corner", "sq2"],
    deliverables: [
      "CI/CD pipelines with automated tests and previews",
      "Containerised services and environment parity",
      "Logging, metrics, tracing and alerting",
      "Incident runbooks and on-call setup",
    ],
    fits: [
      "Releases that need a whole day and a prayer",
      "No visibility into errors until customers report them",
      "Teams growing past manual deployments",
    ],
    stack: ["GitHub Actions", "Docker", "Kubernetes", "Grafana", "OpenTelemetry", "Sentry"],
  },
  {
    slug: "ai-solutions",
    practice: "intelligence",
    title: "AI Solutions",
    short: "AI that works in production, tested on your own data.",
    solved: "the routine questions get the right answer without your team.",
    intro:
      "Assistants, retrieval over your own documents, classification and agent workflows, tested on your real data, with guardrails and cost limits from day one.",
    picture: "robot",
    pieces: ["dome1", "sq1"],
    deliverables: [
      "Use-case assessment with expected value and risk",
      "Retrieval (RAG) over your documents and data",
      "Evaluation suite to measure quality before and after launch",
      "Guardrails, logging and per-request cost tracking",
      "Integration into your product or internal tools",
    ],
    fits: [
      "Support teams answering the same questions daily",
      "Large document sets nobody can search well",
      "Prototypes that work in a demo but not in production",
    ],
    stack: ["Claude", "OpenAI", "LangGraph", "pgvector", "Python", "Hugging Face"],
  },
  {
    slug: "automation",
    practice: "intelligence",
    title: "Automation",
    short: "The weekly report that makes itself.",
    solved: "the weekly report is in your inbox before you ask for it.",
    intro:
      "We map the repetitive work in your operations, such as data entry, reports and hand-offs, and replace it with workflows that run themselves.",
    picture: "clock",
    pieces: ["sq1"],
    deliverables: [
      "Process audit with hours-saved estimate per workflow",
      "Automated workflows across your existing tools",
      "Error handling, retries and human-in-the-loop approvals",
      "Dashboard showing runs, failures and time saved",
    ],
    fits: [
      "Copy-pasting between tools every day",
      "Reports assembled by hand each week",
      "Onboarding, invoicing or fulfilment steps done manually",
    ],
    stack: ["n8n", "Zapier", "Make", "Python", "Node.js", "Playwright"],
  },
  {
    slug: "ui-ux-design",
    practice: "strategy",
    title: "UI/UX Design",
    short: "Interfaces designed around how people actually work.",
    solved: "new users finish the job without asking for help.",
    intro:
      "Research, flows, prototypes and design systems, tested with real users before a line of production code is written.",
    picture: "eye",
    pieces: ["dome1", "dome2"],
    deliverables: [
      "User research and journey maps",
      "Clickable prototypes tested with users",
      "Design system in Figma, mirrored in code",
      "Accessibility review and annotated specs",
    ],
    fits: [
      "Products with high drop-off or support load",
      "New products that need validating before build",
      "Brands whose product looks nothing like their marketing",
    ],
    stack: ["Figma", "FigJam", "Maze", "Storybook", "Framer", "Lottie"],
  },
  {
    slug: "digital-transformation",
    practice: "strategy",
    title: "Digital Transformation",
    short: "A step-by-step way off old systems and paper.",
    solved: "the paper forms and the old system are both switched off.",
    intro:
      "A practical, phased path off legacy systems and paper processes, ordered by business impact and delivered in steps.",
    picture: "butterfly",
    pieces: ["dome1", "wedge", "sq1"],
    deliverables: [
      "Current-state assessment of systems and processes",
      "Phased roadmap with costs and expected returns",
      "Data migration and parallel-run plan",
      "Change management and team training",
    ],
    fits: [
      "Businesses run on legacy desktop software",
      "Paper or email-driven approvals",
      "Leadership wanting a plan before a big spend",
    ],
    stack: ["Process mapping", "Data migration", "Cloud ERP", "Power Platform", "Low-code", "Training"],
  },
  {
    slug: "consulting",
    practice: "strategy",
    title: "Technical Consulting",
    short: "A senior second opinion before you spend.",
    solved: "you can make the decision, and explain why.",
    intro:
      "Architecture reviews, technology selection, code audits and fractional CTO support, with written recommendations you can act on with or without us.",
    picture: "lighthouse",
    pieces: ["dome1"],
    deliverables: [
      "Architecture or code audit with a prioritised findings report",
      "Technology and vendor selection",
      "Build-vs-buy and cost analysis",
      "Fractional CTO or technical advisor hours",
    ],
    fits: [
      "Founders without a technical co-founder",
      "Inheriting a codebase from another vendor",
      "Choosing a stack for a new product",
    ],
    stack: ["Architecture review", "Security review", "Code audit", "Roadmapping", "Hiring support", "Due diligence"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByPractice(id: PracticeId) {
  return services.filter((s) => s.practice === id);
}
