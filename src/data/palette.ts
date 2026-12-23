export type PracticePalette = {
  id: string;
  from: string;
  to: string;
  orb: string;
  chip: string;
  ink: string;
  iconBg: string;
};

export const practicePalettes: Record<string, PracticePalette> = {
  software: {
    id: "software",
    from: "#12151f",
    to: "#232a40",
    orb: "#3d5fd0",
    chip: "#e3ecff",
    ink: "#2f4fa8",
    iconBg: "#e3ecff",
  },
  ai: {
    id: "ai",
    from: "#15131c",
    to: "#2a2438",
    orb: "#6d4fd6",
    chip: "#ece6ff",
    ink: "#5b43b5",
    iconBg: "#ece6ff",
  },
  cloud: {
    id: "cloud",
    from: "#111815",
    to: "#1f2e28",
    orb: "#23885a",
    chip: "#dff3e6",
    ink: "#22744a",
    iconBg: "#dff3e6",
  },
  enterprise: {
    id: "enterprise",
    from: "#18150f",
    to: "#2f281c",
    orb: "#c98a1e",
    chip: "#fbefd4",
    ink: "#8a5a12",
    iconBg: "#fbefd4",
  },
  design: {
    id: "design",
    from: "#15161b",
    to: "#262833",
    orb: "#e3261b",
    chip: "#e3ecff",
    ink: "#2f4fa8",
    iconBg: "#e3ecff",
  },
  dedicated: {
    id: "dedicated",
    from: "#191416",
    to: "#2b2124",
    orb: "#e3261b",
    chip: "#fbefd4",
    ink: "#8a5a12",
    iconBg: "#fbefd4",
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
  done: { bg: "#dff3e6", ink: "#22744a" },
  active: { bg: "#e3ecff", ink: "#2f4fa8" },
  create: { bg: "#ece6ff", ink: "#5b43b5" },
  run: { bg: "#fbefd4", ink: "#8a5a12" },
} as const;

export const industryTints = [
  { bg: "#e3ecff", ink: "#2f4fa8" },
  { bg: "#dff3e6", ink: "#22744a" },
  { bg: "#ece6ff", ink: "#5b43b5" },
  { bg: "#fbefd4", ink: "#8a5a12" },
] as const;
