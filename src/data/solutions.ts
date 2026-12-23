export type Solution = {
  slug: string;
  title: string;
  summary: string;
  outcomes: string[];
  relatedServices: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-powered-business-solutions",
    title: "AI-Powered Business Solutions",
    summary:
      "Assistants, agents, and intelligent applications that help teams search knowledge, handle requests, and complete operational work with human oversight.",
    outcomes: [
      "Faster response on repetitive internal and customer requests",
      "Knowledge grounded in approved company documents",
      "Clear escalation paths when confidence is low",
    ],
    relatedServices: ["ai-automation", "software-development"],
  },
  {
    slug: "enterprise-software",
    title: "Enterprise Software",
    summary:
      "Secure multi-role platforms with ERP and CRM integrations, including Microsoft Dynamics 365, Sage, ERPNext, and Xero connectors where those systems are already in use.",
    outcomes: [
      "One operating picture across teams",
      "Controlled access to sensitive records",
      "Architecture that can absorb new modules",
    ],
    relatedServices: ["software-development", "enterprise-solutions"],
  },
  {
    slug: "saas-platforms",
    title: "SaaS Platforms",
    summary:
      "Multi-tenant products with onboarding, roles, usage visibility, and the operational foundations required to serve many customers reliably.",
    outcomes: [
      "A product core that can add tenants cleanly",
      "Admin tooling for support and operations",
      "Release practices that protect live customers",
    ],
    relatedServices: ["software-development", "ui-ux-product-engineering", "cloud-devops"],
  },
  {
    slug: "custom-erp-crm",
    title: "Custom ERP & CRM",
    summary:
      "ERP and CRM systems, Microsoft Dynamics 365, Sage, ERPNext, and Xero integrations, plus custom connectivity platforms that sync with third-party tools.",
    outcomes: [
      "Supported ERP and CRM platforms connected cleanly",
      "Third-party sync for commerce, payments, banks, and e-invoicing",
      "Custom middleware with retries, reconciliation, and audit logs",
    ],
    relatedServices: ["enterprise-solutions", "software-development"],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    summary:
      "Approvals, notifications, reconciliations, and hand-offs automated with rules, integrations, and AI where judgement can be assisted.",
    outcomes: [
      "Shorter cycle times on routine work",
      "Fewer missed follow-ups",
      "Observable process status for managers",
    ],
    relatedServices: ["ai-automation", "enterprise-solutions"],
  },
  {
    slug: "cloud-platforms",
    title: "Cloud Platforms",
    summary:
      "AWS environments, pipelines, and monitoring that give product teams a stable place to ship, recover, and hand over operations.",
    outcomes: [
      "Repeatable deployments",
      "Clearer security boundaries",
      "Infrastructure your team can operate",
    ],
    relatedServices: ["cloud-devops", "software-development"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    summary:
      "A practical path from fragmented tools and manual work to connected systems, with sequencing that respects operational risk.",
    outcomes: [
      "Prioritised roadmap instead of a vague modernisation wish-list",
      "Systems chosen or built against real processes",
      "Change delivered in stages the business can absorb",
    ],
    relatedServices: ["enterprise-solutions", "dedicated-development"],
  },
];
