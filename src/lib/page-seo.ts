import type { Locale } from "@/i18n/types";

type Copy = {
  title: string;
  description: string;
  keywords: string[];
};

const enKeywords = [
  "software development Dubai",
  "software development UAE",
  "web application development Dubai",
  "mobile app development Dubai",
  "React Next.js Node.js React Native UAE",
  "AI automation Dubai",
  "LLM RAG agentic AI Dubai",
  "cloud DevOps AWS Docker Kubernetes UAE",
  "UI UX product engineering Dubai",
  "enterprise digital transformation UAE",
  "ERP CRM integration Dubai",
  "Microsoft Dynamics 365 integration UAE",
  "Sage integration Dubai",
  "ERPNext integration UAE",
  "Xero integration UAE",
  "custom middleware API connectivity",
  "dedicated developers Dubai",
];

const arKeywords = [
  "تطوير برمجيات دبي",
  "شركة برمجيات الإمارات",
  "تطوير تطبيقات الويب دبي",
  "تطوير تطبيقات الجوال دبي",
  "أتمتة الذكاء الاصطناعي دبي",
  "تكامل ERP وCRM دبي",
  "تكامل Microsoft Dynamics 365 الإمارات",
  "تكامل Sage دبي",
  "تكامل ERPNext الإمارات",
  "تكامل Xero الإمارات",
  "منصة ربط وسيطة مخصصة",
  "مطورون مخصصون دبي",
];

export const pageSeo: Record<string, Record<Locale, Copy>> = {
  home: {
    en: {
      title: "Custom Software Development Company Dubai UAE",
      description:
        "EESA builds custom software, AI automation, cloud platforms, and ERP CRM integrations in Dubai for UAE, GCC, and international teams. Talk to our engineers.",
      keywords: enKeywords,
    },
    ar: {
      title: "شركة تطوير برمجيات مخصصة في دبي والإمارات والخليج",
      description:
        "تبني إيسا برمجيات مخصصة وأتمتة ذكاء اصطناعي ومنصات سحابية وتكامل ERP وCRM في دبي لفرق الإمارات والخليج والعملاء الدوليين. تحدثوا مع مهندسينا.",
      keywords: arKeywords,
    },
  },
  services: {
    en: {
      title: "Software AI and Cloud Services in Dubai UAE",
      description:
        "Explore EESA services in Dubai: custom software, AI automation, AWS cloud and DevOps, UI/UX engineering, enterprise systems, and dedicated developers in UAE.",
      keywords: enKeywords,
    },
    ar: {
      title: "خدمات البرمجيات والذكاء الاصطناعي والسحابة في دبي",
      description:
        "استكشفوا خدمات إيسا في دبي: برمجيات مخصصة وأتمتة ذكاء اصطناعي وسحابة AWS وDevOps وهندسة الواجهات وأنظمة المؤسسات وفرق تطوير مخصصة في الإمارات.",
      keywords: arKeywords,
    },
  },
  solutions: {
    en: {
      title: "ERP, CRM and AI Digital Solutions Dubai UAE",
      description:
        "Outcome-led solutions from EESA in Dubai: AI business systems, SaaS platforms, custom ERP and CRM, Dynamics 365, Sage, ERPNext, Xero, and cloud modernisation.",
      keywords: enKeywords,
    },
    ar: {
      title: "حلول ERP وCRM والذكاء الاصطناعي للمؤسسات في دبي",
      description:
        "حلول إيسا في دبي تبدأ من نتيجة الأعمال: أنظمة ذكاء اصطناعي ومنصات SaaS وERP وCRM مخصصة وتكامل Dynamics 365 وSage وERPNext وXero وتحديث سحابي.",
      keywords: arKeywords,
    },
  },
  industries: {
    en: {
      title: "Industry Software Solutions for UAE and GCC",
      description:
        "EESA designs software, AI, and enterprise systems in Dubai for real estate, healthcare, retail, finance, logistics, hospitality, and technology firms in UAE.",
      keywords: enKeywords,
    },
    ar: {
      title: "حلول برمجيات للقطاعات في دبي والإمارات والخليج",
      description:
        "تصمم إيسا برمجيات وذكاء اصطناعي وأنظمة مؤسسية في دبي للعقارات والرعاية الصحية والتجزئة والمالية واللوجستيات والضيافة وشركات التقنية في الإمارات.",
      keywords: arKeywords,
    },
  },
  about: {
    en: {
      title: "About EESA Information Technology Dubai UAE",
      description:
        "Learn how EESA Information Technology LLC delivers software, AI, cloud, and enterprise engineering from Dubai for organisations in the UAE, GCC, and abroad.",
      keywords: enKeywords,
    },
    ar: {
      title: "عن إيسا لتقنية المعلومات شركة البرمجيات في دبي",
      description:
        "تعرّفوا كيف تقدّم إيسا لتقنية المعلومات هندسة البرمجيات والذكاء الاصطناعي والسحابة والأنظمة المؤسسية من دبي لمؤسسات الإمارات والخليج والأسواق الدولية.",
      keywords: arKeywords,
    },
  },
  contact: {
    en: {
      title: "Contact EESA Software Partner Dubai and UAE",
      description:
        "Contact EESA in Dubai at info@eesallc.com or +971 50 548 3855. Discuss software, AI, cloud, or ERP CRM integration for Dynamics 365, Sage, ERPNext, and Xero.",
      keywords: enKeywords,
    },
    ar: {
      title: "تواصلوا مع إيسا شريك البرمجيات في دبي والإمارات",
      description:
        "تواصلوا مع إيسا في دبي عبر info@eesallc.com أو +971 50 548 3855 لمناقشة البرمجيات أو الذكاء الاصطناعي أو السحابة أو تكامل Dynamics 365 وSage وERPNext وXero.",
      keywords: arKeywords,
    },
  },
};

export const serviceSeo: Record<string, Record<Locale, Copy>> = {
  "software-development": {
    en: {
      title: "Custom Software Development Services Dubai UAE",
      description:
        "EESA engineers custom software, web and mobile apps, SaaS products, APIs, and dedicated teams in Dubai for production use across the UAE, GCC, and abroad.",
      keywords: [...enKeywords, "custom software development Dubai", "SaaS development UAE"],
    },
    ar: {
      title: "خدمات تطوير برمجيات مخصصة في دبي والإمارات والخليج",
      description:
        "تهندس إيسا برمجيات مخصصة وتطبيقات ويب وجوال ومنتجات SaaS وواجهات API وفرقاً مخصصة في دبي للاستخدام الإنتاجي في الإمارات والخليج والأسواق الدولية.",
      keywords: arKeywords,
    },
  },
  "ai-automation": {
    en: {
      title: "AI Automation, LLM, RAG and Agents Dubai UAE",
      description:
        "EESA delivers AI automation in Dubai: agentic workflows, RAG assistants, LLM integrations, and governed chatbots for UAE, GCC, and international operations.",
      keywords: [...enKeywords, "AI automation Dubai", "RAG development UAE"],
    },
    ar: {
      title: "أتمتة الذكاء الاصطناعي ووكلاء LLM وRAG في دبي",
      description:
        "تقدّم إيسا أتمتة الذكاء الاصطناعي في دبي: مسارات وكيلة ومساعدو RAG وتكامل نماذج اللغة وروبوتات محادثة محكومة لفرق التشغيل في الإمارات والخليج.",
      keywords: arKeywords,
    },
  },
  "cloud-devops": {
    en: {
      title: "Cloud DevOps AWS Docker Kubernetes Dubai UAE",
      description:
        "EESA designs AWS architecture, CI/CD, Docker, Kubernetes, monitoring, and cloud security in Dubai so UAE and GCC applications stay available for handover.",
      keywords: [...enKeywords, "AWS cloud Dubai", "DevOps company UAE"],
    },
    ar: {
      title: "السحابة وDevOps وAWS وDocker وKubernetes في الإمارات",
      description:
        "تصمم إيسا معمارية AWS وCI/CD وDocker وKubernetes والمراقبة وأمن السحابة في دبي حتى تبقى تطبيقات الإمارات والخليج متاحة وجاهزة للتسليم والتشغيل.",
      keywords: arKeywords,
    },
  },
  "ui-ux-product-engineering": {
    en: {
      title: "UI UX Product Engineering Company Dubai UAE",
      description:
        "EESA shapes UI/UX, websites, SaaS and mobile interfaces, design systems, and React Next.js front ends in Dubai for product teams in the UAE and GCC markets.",
      keywords: [...enKeywords, "UI UX design Dubai", "product engineering UAE"],
    },
    ar: {
      title: "شركة هندسة الواجهات والمنتج في دبي والإمارات",
      description:
        "تشكّل إيسا واجهات المستخدم والمواقع ومنتجات SaaS والجوال وأنظمة التصميم وواجهات React وNext.js في دبي لفرق المنتج في الإمارات ودول مجلس التعاون.",
      keywords: arKeywords,
    },
  },
  "enterprise-solutions": {
    en: {
      title: "Dynamics 365 Sage ERPNext Xero Integration UAE",
      description:
        "EESA integrates Microsoft Dynamics 365, Sage, ERPNext, and Xero in Dubai, with custom middleware and API connectivity for UAE, GCC, and international teams.",
      keywords: [
        ...enKeywords,
        "Microsoft Dynamics 365 integration UAE",
        "Sage integration Dubai",
        "ERPNext integration UAE",
        "Xero integration UAE",
      ],
    },
    ar: {
      title: "تكامل Dynamics 365 وSage وERPNext وXero في دبي",
      description:
        "تربط إيسا Microsoft Dynamics 365 وSage وERPNext وXero في دبي مع برمجيات وسيطة مخصصة وربط API لعمليات الإمارات والخليج والعملاء الدوليين في المنطقة.",
      keywords: arKeywords,
    },
  },
  "dedicated-development": {
    en: {
      title: "Dedicated Developers and Squads in Dubai UAE",
      description:
        "Hire dedicated developers, full-stack squads, mobile and AI engineers, and architecture consulting from EESA in Dubai for UAE, GCC, and international roadmaps.",
      keywords: [...enKeywords, "dedicated developers Dubai", "hire developers UAE"],
    },
    ar: {
      title: "مطورون وفرق تطوير مخصصة في دبي والإمارات والخليج",
      description:
        "وظّفوا مطورين مخصصين وفرقاً كاملة ومهندسي جوال وذكاء اصطناعي واستشارات معمارية من إيسا في دبي لخرائط طريق الإمارات والخليج والأسواق الدولية.",
      keywords: arKeywords,
    },
  },
};
