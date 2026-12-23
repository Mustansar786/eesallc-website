export type Locale = "en" | "ar";
export type Theme = "light" | "dark";

export type Messages = {
  nav: {
    home: string;
    services: string;
    solutions: string;
    industries: string;
    about: string;
    contact: string;
    letsTalk: string;
    openMenu: string;
    closeMenu: string;
    primary: string;
  };
  prefs: {
    language: string;
    english: string;
    arabic: string;
    switchToDark: string;
    switchToLight: string;
    light: string;
    dark: string;
    theme: string;
  };
  hero: {
    badge: string;
    titleLead: string;
    titleTrail: string;
    subtitle: string;
    highlights: [string, string, string];
    explore: string;
  };
  hub: {
    experts: string;
    connected: string;
    usedEesa: string;
    fromBrief: string;
    shipped: string;
    engine: string;
    engineSub: string;
    workflows: string;
    workflowCount: string;
    active: string;
    tabs: { web: string; ai: string; erp: string };
    prompts: { web: string; ai: string; erp: string };
    reel: { title: string; subtitle: string }[];
    rows: { key: string; label: string; status: string }[];
  };
  marquee: string;
  capabilities: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: { title: string; copy: string }[];
  };
  stack: {
    eyebrow: string;
    title: string;
    description: string;
    explore: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    description: string;
    tabs: Record<
      string,
      { label: string; title: string; subtitle: string; app: string; live: string; decision: string; approval: string }
    >;
  };
  enterprise: {
    eyebrow: string;
    title: string;
    description: string;
    preview: string;
    modules: { id: string; title: string; copy: string; preview: string[] }[];
  };
  footer: {
    title: string;
    copy: string;
    steps: [string, string, string, string];
    whatsapp: string;
    blurb: string;
    services: string;
    company: string;
    contact: string;
    enquiry: string;
    rights: string;
    engineered: string;
    aboutUs: string;
  };
  mega: {
    capabilities: string;
    outcomes: string;
    mapped: string;
    aiBlueprint: string;
    erpBlueprint: string;
    industryMap: string;
    architecture: string;
    seeBlueprint: string;
    discovery: string;
    discoveryCopy: string;
    solutionsDiscovery: string;
    unsureService: string;
    unsureSolution: string;
    contact: string;
  };
  mobile: {
    home: string;
    allServices: string;
    allSolutions: string;
    whatsapp: string;
    close: string;
  };
  pages: {
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    viewService: string;
    capabilities: string;
    highlights: string;
    engagement: string;
    relatedIndustries: string;
    serviceFaq: string;
    discuss: string;
    discussCopy: string;
    solutionsEyebrow: string;
    solutionsTitle: string;
    solutionsDescription: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industriesDescription: string;
    pressures: string;
    howWeHelp: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutDescription: string;
    standFor: string;
    standForCopy: string;
    howWeWork: string;
    howWeWorkCopy: string;
    principles: { title: string; copy: string }[];
    contactEyebrow: string;
    contactTitle: string;
    contactDescription: string;
    general: string;
    support: string;
    phone: string;
    whatsapp: string;
    next: [string, string, string];
    nextTitle: string;
    connectivityEyebrow: string;
    connectivityTitle: string;
    connectivityCopy: string;
    connectivityPoints: [string, string, string, string];
  };
  form: {
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    service: string;
    selectService: string;
    description: string;
    placeholder: string;
    submit: string;
    after: string;
    summary: string;
    ready: string;
    emailAction: string;
    whatsappAction: string;
    copy: string;
    copied: string;
    edit: string;
    errors: {
      fullName: string;
      companyName: string;
      email: string;
      phone: string;
      service: string;
      description: string;
    };
    other: string;
    integration: string;
  };
  homeRest: {
    aiEyebrow: string;
    aiTitle: string;
    aiDescription: string;
    approachEyebrow: string;
    approachTitle: string;
    approachDescription: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industriesDescription: string;
    whyEyebrow: string;
    whyTitle: string;
    whyDescription: string;
    stackEyebrow: string;
    stackTitle: string;
    stackDescription: string;
    blueprintsEyebrow: string;
    blueprintsTitle: string;
    blueprintsDescription: string;
    faqEyebrow: string;
    faqTitle: string;
    faqDescription: string;
  };
  notFound: {
    title: string;
    copy: string;
    home: string;
    contact: string;
  };
};
