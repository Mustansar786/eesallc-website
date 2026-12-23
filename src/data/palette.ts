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
    chip: "var(--tint-build-bg)",
    ink: "var(--tint-build-fg)",
    iconBg: "var(--tint-build-bg)",
  },
  ai: {
    id: "ai",
    from: "#15131c",
    to: "#2a2438",
    orb: "#6d4fd6",
    chip: "var(--tint-create-bg)",
    ink: "var(--tint-create-fg)",
    iconBg: "var(--tint-create-bg)",
  },
  cloud: {
    id: "cloud",
    from: "#111815",
    to: "#1f2e28",
    orb: "#23885a",
    chip: "var(--tint-grow-bg)",
    ink: "var(--tint-grow-fg)",
    iconBg: "var(--tint-grow-bg)",
  },
  enterprise: {
    id: "enterprise",
    from: "#18150f",
    to: "#2f281c",
    orb: "#c98a1e",
    chip: "var(--tint-run-bg)",
    ink: "var(--tint-run-fg)",
    iconBg: "var(--tint-run-bg)",
  },
  design: {
    id: "design",
    from: "#15161b",
    to: "#262833",
    orb: "#e3261b",
    chip: "var(--tint-build-bg)",
    ink: "var(--tint-build-fg)",
    iconBg: "var(--tint-build-bg)",
  },
  dedicated: {
    id: "dedicated",
    from: "#1a1416",
    to: "#2b2124",
    orb: "#e3261b",
    chip: "var(--tint-run-bg)",
    ink: "var(--tint-run-fg)",
    iconBg: "var(--tint-run-bg)",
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
  done: { bg: "var(--tint-grow-bg)", ink: "var(--tint-grow-fg)" },
  active: { bg: "var(--tint-build-bg)", ink: "var(--tint-build-fg)" },
  create: { bg: "var(--tint-create-bg)", ink: "var(--tint-create-fg)" },
  run: { bg: "var(--tint-run-bg)", ink: "var(--tint-run-fg)" },
} as const;

export const industryTints = [
  { bg: "var(--tint-build-bg)", ink: "var(--tint-build-fg)" },
  { bg: "var(--tint-grow-bg)", ink: "var(--tint-grow-fg)" },
  { bg: "var(--tint-create-bg)", ink: "var(--tint-create-fg)" },
  { bg: "var(--tint-run-bg)", ink: "var(--tint-run-fg)" },
] as const;
