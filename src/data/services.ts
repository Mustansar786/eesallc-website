import { slugify } from "@/lib/utils";

export type ServiceItem = {
  title: string;
  slug: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  letter: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  hero: string;
  stackTone: string;
  items: ServiceItem[];
  highlights: string[];
  engagement: string[];
  relatedIndustries: string[];
  faqs: { q: string; a: string }[];
};

function items(
  entries: Array<[string, string]>,
): ServiceItem[] {
  return entries.map(([title, description]) => ({
    title,
    slug: slugify(title),
    description,
  }));
}

export const services: ServiceCategory[] = [
  {
    id: "software",
    letter: "A",
    slug: "software-development",
    title: "Software Development & Engineering",
    shortTitle: "Software Development",
    subtitle: "Products, platforms, and custom systems",
    summary:
      "Custom software, web and mobile applications, SaaS products, ERP/CRM platforms, APIs, and dedicated engineering teams built for production use.",
    hero: "We design and engineer software that fits how your organisation actually operates — from customer-facing products to internal platforms that keep teams moving.",
    stackTone: "#12151f",
    items: items([
      [
        "Custom Software Development",
        "Purpose-built systems shaped around your workflows, data, and growth plans.",
      ],
      [
        "Web Application Development",
        "Fast, secure web apps with clean architecture and maintainable front ends.",
      ],
      [
        "Mobile Application Development",
        "iOS and Android products with native-quality UX and reliable backends.",
      ],
      [
        "Enterprise Application Development",
        "Multi-role platforms with permissions, audit trails, and integration points.",
      ],
      [
        "SaaS Product Development",
        "Multi-tenant products with billing-ready foundations and operational tooling.",
      ],
      [
        "ERP and CRM Development",
        "Operational systems that connect sales, finance, inventory, and service.",
      ],
      [
        "API Development and Integration",
        "Stable APIs and connectors between the tools your business already uses.",
      ],
      [
        "Cloud-Based Application Development",
        "Cloud-native applications designed for elasticity, security, and handover.",
      ],
      [
        "Legacy Software Modernisation",
        "Incremental rebuilds that reduce risk while unlocking modern architecture.",
      ],
      [
        "Dedicated Development Teams",
        "Embedded engineers who work as an extension of your product organisation.",
      ],
    ]),
    highlights: [
      "Architecture reviews before build, so scope and risk are visible early.",
      "Typed APIs, automated checks, and environments that match production.",
      "Documentation and handover that your internal team can actually use.",
    ],
    engagement: [
      "Fixed-scope delivery for well-defined products and modules.",
      "Dedicated squads for evolving roadmaps.",
      "Modernisation programmes delivered in controlled increments.",
    ],
    relatedIndustries: [
      "real-estate",
      "retail-ecommerce",
      "financial-services",
      "startups-technology",
    ],
    faqs: [
      {
        q: "Do you build from scratch or extend existing systems?",
        a: "Both. We start with discovery to decide whether a new build, a modular rebuild, or a targeted extension is the lower-risk path.",
      },
      {
        q: "Can you work with our in-house developers?",
        a: "Yes. Dedicated engineers and mixed squads are a core engagement model, with shared repositories, reviews, and delivery rituals.",
      },
      {
        q: "Do you build web and mobile applications in Dubai for UAE teams?",
        a: "Yes. We engineer web applications, mobile applications, SaaS products, and APIs in Dubai for organisations in the UAE, GCC, and international markets.",
      },
    ],
  },
  {
    id: "ai",
    letter: "B",
    slug: "ai-automation",
    title: "Artificial Intelligence & Automation",
    shortTitle: "AI & Automation",
    subtitle: "Agents, assistants, and intelligent workflows",
    summary:
      "Generative AI, agentic systems, RAG assistants, LLM integrations, and workflow automation that reduce manual work without losing control.",
    hero: "We implement AI where it earns its place: grounded assistants, agent workflows, and automation that plugs into the systems your teams already trust.",
    stackTone: "#15131c",
    items: items([
      [
        "Generative AI Solutions",
        "Practical generative features for content, analysis, and decision support.",
      ],
      [
        "Agentic AI Development",
        "Goal-driven agents that plan, use tools, and escalate to people when needed.",
      ],
      [
        "AI Agents and AI Assistants",
        "Role-specific assistants for operations, support, sales, and internal knowledge.",
      ],
      [
        "AI Chatbots and Virtual Assistants",
        "Conversational interfaces connected to your data, policies, and channels.",
      ],
      [
        "Retrieval-Augmented Generation (RAG)",
        "Answers grounded in your documents, with citations and access control.",
      ],
      [
        "LLM Integration",
        "Secure model integration with routing, evaluation, and cost controls.",
      ],
      [
        "Business Process Automation",
        "Replace repetitive hand-offs with reliable, observable process flows.",
      ],
      [
        "Intelligent Workflow Automation",
        "Workflows that combine rules, models, and human approval where it matters.",
      ],
      [
        "AI-Powered Business Applications",
        "Line-of-business apps with intelligence built into the product, not bolted on.",
      ],
      [
        "AI Consulting and Implementation",
        "Readiness, use-case selection, architecture, and a path to production.",
      ],
    ]),
    highlights: [
      "Human review points for high-impact decisions.",
      "Private knowledge retrieval with tenancy and permission boundaries.",
      "Evaluation, logging, and fallback paths before a model reaches users.",
    ],
    engagement: [
      "AI discovery to identify high-value, low-risk first use cases.",
      "Pilot implementations with measurable operational outcomes.",
      "Production rollout with monitoring and continuous improvement.",
    ],
    relatedIndustries: [
      "healthcare",
      "financial-services",
      "professional-services",
      "logistics-transportation",
    ],
    faqs: [
      {
        q: "Do we need a large dataset before starting with AI?",
        a: "Not always. Many useful systems start with existing documents, SOPs, and structured records. We assess readiness before recommending a build.",
      },
      {
        q: "How do you keep AI outputs reliable?",
        a: "We combine retrieval, constrained tools, evaluation sets, and human approval for sensitive actions. Models assist; they do not silently own the process.",
      },
      {
        q: "Do you implement RAG, LLM integration, and agentic AI in Dubai?",
        a: "Yes. We design RAG assistants, LLM integrations, and agentic workflows with retrieval, evaluation, and human approval where the process needs it.",
      },
    ],
  },
  {
    id: "cloud",
    letter: "C",
    slug: "cloud-devops",
    title: "Cloud & DevOps Solutions",
    shortTitle: "Cloud & DevOps",
    subtitle: "AWS, infrastructure, and reliable delivery",
    summary:
      "AWS architecture, migration, CI/CD, containers, monitoring, and cloud security so applications stay available, observable, and ready to hand over.",
    hero: "We design cloud foundations that are secure, documented, and operable — whether you are launching a new product or moving existing workloads to AWS.",
    stackTone: "#111815",
    items: items([
      [
        "AWS Cloud Solutions",
        "Well-structured AWS environments for applications, data, and delivery.",
      ],
      [
        "Cloud Infrastructure Architecture",
        "Network, identity, compute, and data designs matched to real workloads.",
      ],
      [
        "Cloud Migration",
        "Planned moves from on-premise or legacy hosting with rollback options.",
      ],
      [
        "Server Management",
        "Hardened servers, patching, backups, and operational runbooks.",
      ],
      [
        "DevOps and CI/CD",
        "Pipelines that test, build, and release with less manual ceremony.",
      ],
      [
        "Docker and Containerisation",
        "Portable services with consistent environments from laptop to cloud.",
      ],
      [
        "Application Deployment",
        "Repeatable releases across staging and production with clear ownership.",
      ],
      [
        "Infrastructure Optimisation",
        "Right-sized resources, cleaner topology, and lower operational noise.",
      ],
      [
        "Cloud Security and Monitoring",
        "Access control, logging, alerting, and visibility into system health.",
      ],
    ]),
    highlights: [
      "Infrastructure as code so environments can be reviewed and rebuilt.",
      "Least-privilege access and secrets handling from day one.",
      "Dashboards and alerts that operators can act on.",
    ],
    engagement: [
      "Architecture and landing-zone setup.",
      "Migration waves with staged cutover.",
      "Ongoing DevOps partnership or knowledge transfer to your team.",
    ],
    relatedIndustries: [
      "startups-technology",
      "financial-services",
      "retail-ecommerce",
      "logistics-transportation",
    ],
    faqs: [
      {
        q: "Do you host on AWS and hand the environment over?",
        a: "Yes. We can build in your AWS account or prepare a documented environment for handover, including access, pipelines, and runbooks.",
      },
      {
        q: "Can you work with an existing cloud setup?",
        a: "Yes. We audit the current estate, identify risk, and improve architecture without forcing an unnecessary rebuild.",
      },
      {
        q: "Do you work with AWS, Docker, and Kubernetes for UAE applications?",
        a: "Yes. Cloud and DevOps work commonly includes AWS architecture, CI/CD, Docker, Kubernetes, monitoring, and documented handover.",
      },
    ],
  },
  {
    id: "design",
    letter: "D",
    slug: "ui-ux-product-engineering",
    title: "UI/UX & Product Engineering",
    shortTitle: "UI/UX & Product",
    subtitle: "Interfaces, systems, and frontend craft",
    summary:
      "Product design, websites, SaaS and mobile UI, prototypes, design systems, frontend engineering, and performance work that users can feel.",
    hero: "We shape products that are clear to use and disciplined to build — from first prototype to a frontend that stays fast as the product grows.",
    stackTone: "#15161b",
    items: items([
      [
        "UI/UX Design",
        "Research-informed flows, information architecture, and interface design.",
      ],
      [
        "Website Design and Development",
        "Corporate and product websites with performance, SEO, and accessibility in mind.",
      ],
      [
        "SaaS Product Design",
        "Dense, usable product surfaces for operators, admins, and customers.",
      ],
      [
        "Mobile App Design",
        "Thumb-friendly mobile journeys with consistent patterns across platforms.",
      ],
      [
        "Product Prototyping",
        "Clickable prototypes that align stakeholders before engineering spend.",
      ],
      [
        "Design Systems",
        "Tokens, components, and usage rules that keep product teams consistent.",
      ],
      [
        "Frontend Engineering",
        "Production React and Next.js interfaces with clean state and accessibility.",
      ],
      [
        "Performance Optimisation",
        "Faster loads, leaner bundles, and Core Web Vitals that hold up in production.",
      ],
    ]),
    highlights: [
      "Design and engineering share the same component language.",
      "Accessibility and responsive behaviour treated as product requirements.",
      "Performance budgets agreed before launch, not after complaints.",
    ],
    engagement: [
      "Discovery and prototype sprints.",
      "Design system foundations for growing products.",
      "Frontend squads embedded with your product team.",
    ],
    relatedIndustries: [
      "retail-ecommerce",
      "hospitality",
      "real-estate",
      "startups-technology",
    ],
    faqs: [
      {
        q: "Can you redesign an existing product without a full rebuild?",
        a: "Yes. We often improve flows, visual system, and frontend performance in stages so the live product keeps operating.",
      },
      {
        q: "Do you only design, or also implement?",
        a: "Both. Product engineering is strongest when design and frontend delivery stay connected.",
      },
      {
        q: "Do you implement React and Next.js product interfaces?",
        a: "Yes. UI/UX and product engineering includes design systems and React or Next.js front ends that stay connected to the product workflow.",
      },
    ],
  },
  {
    id: "enterprise",
    letter: "E",
    slug: "enterprise-solutions",
    title: "Enterprise Solutions & Digital Transformation",
    shortTitle: "Enterprise Solutions",
    subtitle: "ERP, CRM, Dynamics 365, Sage, ERPNext, Xero",
    summary:
      "ERP and CRM systems, Microsoft Dynamics 365, Sage, ERPNext, and Xero integration services, plus custom connectivity platforms for growing organisations.",
    hero: "We connect ERP and CRM platforms — including Microsoft Dynamics 365, Sage, ERPNext, and Xero — with the finance, commerce, banking, and operations tools already in use.",
    stackTone: "#18150f",
    items: items([
      [
        "ERP Solutions",
        "Modular ERP platforms that unify core operations without unnecessary complexity.",
      ],
      [
        "CRM Solutions",
        "Pipelines, accounts, and service history that sales and support can share.",
      ],
      [
        "Business Management Systems",
        "Day-to-day operating systems for approvals, tasks, documents, and reporting.",
      ],
      [
        "HR and Payroll Systems",
        "Employee records, attendance, leave, and payroll workflows with clear controls.",
      ],
      [
        "Accounting and Financial Software",
        "Ledgers, invoicing, expenses, and financial reporting aligned to your process.",
      ],
      [
        "Inventory Management",
        "Stock, warehouses, purchasing, and fulfilment visibility across locations.",
      ],
      [
        "Custom Business Automation",
        "Approvals, notifications, and reconciliations that remove spreadsheet dependence.",
      ],
      [
        "Enterprise Integrations",
        "Connect ERP, CRM, finance, and third-party platforms through stable APIs, webhooks, and custom middleware.",
      ],
      [
        "Digital Transformation Consulting",
        "A practical roadmap from current operations to a coherent digital estate.",
      ],
    ]),
    highlights: [
      "Process mapping before software selection or custom build.",
      "Role-based access and auditability for finance and HR data.",
      "Phased rollout so departments are not forced into a single risky cutover.",
    ],
    engagement: [
      "Transformation assessment and target architecture.",
      "Module-by-module implementation.",
      "Integration programmes across existing enterprise tools.",
    ],
    relatedIndustries: [
      "real-estate",
      "retail-ecommerce",
      "healthcare",
      "professional-services",
    ],
    faqs: [
      {
        q: "Should we buy a packaged ERP or build a custom system?",
        a: "It depends on process uniqueness, integration needs, and total cost of ownership. We help you decide before committing to either path.",
      },
      {
        q: "Can you integrate with tools we already use?",
        a: "Yes. Enterprise work usually starts by mapping current systems and designing clean integration boundaries.",
      },
      {
        q: "Do you provide Microsoft Dynamics 365, Sage, ERPNext, or Xero integration services?",
        a: "Yes. We provide integration services and custom connectivity platforms for supported ERP, CRM, and accounting systems, including Microsoft Dynamics 365, Sage, ERPNext, and Xero.",
      },
      {
        q: "Can you integrate Microsoft Dynamics 365 with other business systems?",
        a: "Yes. Microsoft Dynamics 365 integration work maps the required records, then connects Dynamics 365 to finance, commerce, service, and reporting tools through APIs, webhooks, or custom middleware.",
      },
      {
        q: "Do you provide Sage integration for Dubai and UAE organisations?",
        a: "Yes. Sage integration covers the accounting and operational flows your team already uses, with reconciliation and audit logs where updates must stay traceable.",
      },
      {
        q: "Can you connect ERPNext or Xero to third-party platforms?",
        a: "Yes. ERPNext integration and Xero integration can link those systems to e-commerce, payments, banking, e-invoicing, logistics, CRM, and analytics tools.",
      },
      {
        q: "When do you recommend custom middleware instead of a packaged connector?",
        a: "Custom middleware is used when a packaged connector cannot cover the workflow, the retry rules, or the audit trail your operations team needs.",
      },
    ],
  },
  {
    id: "dedicated",
    letter: "F",
    slug: "dedicated-development",
    title: "Dedicated Development & Technical Consulting",
    shortTitle: "Dedicated Teams",
    subtitle: "Engineers, squads, and architecture leadership",
    summary:
      "Dedicated developers, full-stack teams, mobile and AI engineers, technical project management, architecture consulting, and long-term partnerships.",
    hero: "When you need capacity with senior judgement, we provide engineers and technical leadership who can join your cadence and stay accountable for delivery.",
    stackTone: "#191416",
    items: items([
      [
        "Dedicated Software Developers",
        "Named engineers who join your backlog, reviews, and release rhythm.",
      ],
      [
        "Full-Stack Development Teams",
        "Balanced squads covering product, frontend, backend, and delivery.",
      ],
      [
        "Frontend and Backend Engineers",
        "Specialists for interface quality or API, data, and service architecture.",
      ],
      [
        "Mobile Application Developers",
        "Mobile engineers for new apps, feature work, and store-ready releases.",
      ],
      [
        "AI Engineers",
        "Practitioners who can take models from prototype into maintained systems.",
      ],
      [
        "Technical Project Management",
        "Planning, risk tracking, and stakeholder communication that keep delivery honest.",
      ],
      [
        "Software Architecture Consulting",
        "Independent architecture review, target design, and technical decision support.",
      ],
      [
        "Long-Term Development Partnerships",
        "A continuing engineering relationship as your products and platforms evolve.",
      ],
    ]),
    highlights: [
      "Senior-led onboarding so new engineers become useful quickly.",
      "Transparent reporting on progress, blockers, and technical debt.",
      "Flexible scale-up or scale-down as the roadmap changes.",
    ],
    engagement: [
      "Individual specialists for focused gaps.",
      "Cross-functional squads for product delivery.",
      "Advisory retainers for architecture and technical governance.",
    ],
    relatedIndustries: [
      "startups-technology",
      "financial-services",
      "professional-services",
      "logistics-transportation",
    ],
    faqs: [
      {
        q: "How quickly can a dedicated team start?",
        a: "After a short alignment on stack, access, and priorities, we propose a squad shape and start with a structured onboarding sprint.",
      },
      {
        q: "Do dedicated teams work in our tools?",
        a: "Yes. We work in your repositories, trackers, and communication channels, or set up a clean delivery environment if you prefer.",
      },
      {
        q: "Can we hire dedicated developers in Dubai for a UAE roadmap?",
        a: "Yes. Dedicated developers and squads can join a UAE, GCC, or international roadmap after alignment on stack, access, and priorities.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceSelectOptions = [
  ...services.map((service) => ({
    value: service.slug,
    label: service.title,
  })),
  {
    value: "erp-crm-integration",
    label: "ERP / CRM Integration & Custom Connectivity",
  },
  { value: "other", label: "Other" },
];
