export type PracticePalette = {
  id: string;
  from: string;
  to: string;
  orb: string;
  chip: string;
  ink: string;
  iconBg: string;
  glow: string;
};

export const practicePalettes: Record<string, PracticePalette> = {
  software: {
    id: "software",
    from: "#0D1B3E",
    to: "#1B3A8A",
    orb: "#3B82F6",
    chip: "#DBEAFE",
    ink: "#1D4ED8",
    iconBg: "#DBEAFE",
    glow: "rgba(59,130,246,0.45)",
  },
  ai: {
    id: "ai",
    from: "#1A1038",
    to: "#3B1E78",
    orb: "#8B5CF6",
    chip: "#EDE9FE",
    ink: "#6D28D9",
    iconBg: "#EDE9FE",
    glow: "rgba(139,92,246,0.45)",
  },
  cloud: {
    id: "cloud",
    from: "#082536",
    to: "#0E5A75",
    orb: "#06B6D4",
    chip: "#CFFAFE",
    ink: "#0E7490",
    iconBg: "#CFFAFE",
    glow: "rgba(6,182,212,0.45)",
  },
  design: {
    id: "design",
    from: "#261136",
    to: "#5E1E59",
    orb: "#EC4899",
    chip: "#FCE7F3",
    ink: "#BE185D",
    iconBg: "#FCE7F3",
    glow: "rgba(236,72,153,0.45)",
  },
  enterprise: {
    id: "enterprise",
    from: "#092622",
    to: "#0F594C",
    orb: "#10B981",
    chip: "#D1FAE5",
    ink: "#047857",
    iconBg: "#D1FAE5",
    glow: "rgba(16,185,129,0.45)",
  },
  dedicated: {
    id: "dedicated",
    from: "#19192D",
    to: "#3D3220",
    orb: "#D4A853",
    chip: "#FEF3C7",
    ink: "#B45309",
    iconBg: "#FEF3C7",
    glow: "rgba(212,168,83,0.45)",
  },
};

export const slugToPracticeId: Record<string, string> = {
  "software-development": "software",
  "ai-automation": "ai",
  "cloud-devops": "cloud",
  "ui-ux-product-engineering": "design",
  "enterprise-solutions": "enterprise",
  "dedicated-development": "dedicated",
};

export function getPracticePalette(idOrSlug: string): PracticePalette {
  return (
    practicePalettes[idOrSlug] ??
    practicePalettes[slugToPracticeId[idOrSlug]] ??
    practicePalettes.software
  );
}

export const statusPills = {
  planReady: { bg: "#DFF3E6", ink: "#15803D", label: "plan ready" },
  architectureMapped: { bg: "#DBEAFE", ink: "#1D4ED8", label: "architecture mapped" },
  aiRouting: { bg: "#EDE9FE", ink: "#6D28D9", label: "ai routing" },
  deployReady: { bg: "#FEF3C7", ink: "#B45309", label: "deploy ready" },
} as const;
