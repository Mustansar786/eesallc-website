export type Industry = {
  slug: string;
  title: string;
  summary: string;
  challenges: string[];
  howWeHelp: string[];
};

export const industries: Industry[] = [
  {
    slug: "real-estate",
    title: "Real Estate",
    summary:
      "Platforms for listings, broker operations, tenant service, and portfolio visibility across developments and agencies.",
    challenges: [
      "Fragmented listing, CRM, and document workflows",
      "Slow lead response across channels",
      "Limited operational view across properties",
    ],
    howWeHelp: [
      "Custom CRM and broker portals",
      "Tenant and owner service applications",
      "Integrations with finance and document systems",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    summary:
      "Operational software for clinics and healthcare groups, with careful handling of access, workflows, and staff coordination.",
    challenges: [
      "Manual appointment and follow-up processes",
      "Disconnected clinical and administrative tools",
      "Need for strict access control",
    ],
    howWeHelp: [
      "Scheduling and patient-service workflows",
      "Internal knowledge assistants for staff",
      "Secure integrations and role-based systems",
    ],
  },
  {
    slug: "retail-ecommerce",
    title: "Retail & E-commerce",
    summary:
      "Commerce experiences, inventory visibility, and operational tools that keep catalogues, orders, and fulfilment aligned.",
    challenges: [
      "Stock and order data living in separate systems",
      "Customer experience that lags behind operations",
      "Manual merchandising and support load",
    ],
    howWeHelp: [
      "Web and mobile commerce products",
      "Inventory and order management modules",
      "Support automation with human handover",
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    summary:
      "Controlled software for financial operations, client servicing, and internal workflows where accuracy and auditability matter.",
    challenges: [
      "Sensitive data and approval chains",
      "Legacy tools that slow reporting",
      "Need for reliable integrations",
    ],
    howWeHelp: [
      "Secure client and operations portals",
      "Workflow automation with audit trails",
      "Cloud architecture with monitoring and access control",
    ],
  },
  {
    slug: "logistics-transportation",
    title: "Logistics & Transportation",
    summary:
      "Dispatch, tracking, fleet, and warehouse tools that give operators a live view of movement and exceptions.",
    challenges: [
      "Status updates scattered across calls and sheets",
      "Limited exception handling",
      "Weak connection between warehouse and transport",
    ],
    howWeHelp: [
      "Dispatch and tracking applications",
      "Driver and warehouse mobile tools",
      "Operational dashboards and alerting",
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    summary:
      "Guest-facing and back-of-house systems for hotels, restaurants, and experience brands that need consistent service.",
    challenges: [
      "Bookings, service requests, and staff tools out of sync",
      "Inconsistent guest communication",
      "Manual reporting across properties",
    ],
    howWeHelp: [
      "Booking and guest-service applications",
      "Staff operations dashboards",
      "Integrations with payments and property systems",
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    summary:
      "Practice platforms for firms that sell expertise — matters, utilisation, documents, billing, and client collaboration.",
    challenges: [
      "Work tracked across email and spreadsheets",
      "Limited visibility of delivery and billing",
      "Knowledge locked in individual inboxes",
    ],
    howWeHelp: [
      "Matter and engagement management systems",
      "Client portals and document workflows",
      "Internal knowledge assistants",
    ],
  },
  {
    slug: "startups-technology",
    title: "Startups & Technology Companies",
    summary:
      "Product engineering, SaaS foundations, and cloud delivery for teams that need to launch, learn, and scale without rewriting everything later.",
    challenges: [
      "Need to ship quickly without creating a fragile core",
      "Limited senior architecture capacity",
      "Cloud and release practices still forming",
    ],
    howWeHelp: [
      "MVP to production product engineering",
      "Design systems and SaaS foundations",
      "Dedicated squads and architecture support",
    ],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
