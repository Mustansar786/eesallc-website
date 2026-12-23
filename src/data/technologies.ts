export type TechCategory =
  | "Frontend"
  | "Mobile"
  | "Backend & APIs"
  | "AI & Automation"
  | "Cloud & DevOps"
  | "Enterprise & Data";

export type Technology = {
  name: string;
  category: TechCategory;
};

export const technologies: Technology[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Flutter", category: "Mobile" },
  { name: "React Native", category: "Mobile" },
  { name: "Node.js", category: "Backend & APIs" },
  { name: "Python", category: "Backend & APIs" },
  { name: "GraphQL", category: "Backend & APIs" },
  { name: "REST APIs", category: "Backend & APIs" },
  { name: "OpenAI", category: "AI & Automation" },
  { name: "LangGraph", category: "AI & Automation" },
  { name: "RAG Pipelines", category: "AI & Automation" },
  { name: "LLM Integration", category: "AI & Automation" },
  { name: "AWS", category: "Cloud & DevOps" },
  { name: "Docker", category: "Cloud & DevOps" },
  { name: "Kubernetes", category: "Cloud & DevOps" },
  { name: "CI/CD", category: "Cloud & DevOps" },
  { name: "PostgreSQL", category: "Enterprise & Data" },
  { name: "MongoDB", category: "Enterprise & Data" },
  { name: "ERP Integrations", category: "Enterprise & Data" },
  { name: "Microsoft Dynamics 365", category: "Enterprise & Data" },
  { name: "Sage", category: "Enterprise & Data" },
  { name: "ERPNext", category: "Enterprise & Data" },
  { name: "Xero", category: "Enterprise & Data" },
  { name: "Custom Middleware", category: "Enterprise & Data" },
  { name: "Data Pipelines", category: "Enterprise & Data" },
];

export const techFilters = [
  "All",
  "Frontend",
  "Mobile",
  "Backend & APIs",
  "AI & Automation",
  "Cloud & DevOps",
  "Enterprise & Data",
] as const;

export const marqueeTechnologies = [
  "Next.js",
  "React",
  "React Native",
  "Node.js",
  "TypeScript",
  "Python",
  "AWS",
  "Docker",
  "Kubernetes",
  "OpenAI",
  "LangGraph",
  "PostgreSQL",
  "Dynamics 365",
  "Sage",
  "ERPNext",
  "Xero",
];
