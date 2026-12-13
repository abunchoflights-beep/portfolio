import type { Locale } from "@/lib/locale";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  preloader: {
    subtitle: string;
  };
  nav: {
    work: string;
    about: string;
    journey: string;
    letsTalk: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    languageAria: string;
    headlineTop: [string, string];
    headlineBottom: [string, string];
    bioBefore: string;
    bioAfter: string;
    primaryCta: string;
    secondaryCta: string;
    available: string;
    founder: string;
    scroll: string;
    scrollAria: string;
  };
  showcase: {
    workspaceSubtitle: string;
    chipInquiries: string;
    chipInquiriesCount: string;
    chipSetup: string;
    chipAgentTitle: string;
    chipAgentSub: string;
    chipWhatsappTitle: string;
    chipWhatsappSub: string;
    badge: string;
    headlinePrefix: string;
    headlineMuted: string;
    description: string;
    pillars: {
      badge: string;
      title: string;
      body: string;
    }[];
  };
  marquee: {
    aria: string;
  };
  work: {
    badge: string;
    titleTop: string;
    titleBottom: string;
    subtitle: string;
    xbelivLink: string;
    cinemaStack: string;
    bentoGrid: string;
    caseStudy: string;
    openPrefix: string;
    poweredShort: string;
    poweredFull: string;
    screensCount: string;
    closeModal: string;
    challengeLabel: string;
    solutionLabel: string;
    impactLabel: string;
    visitPrefix: string;
    cursorVisit: string;
  };
  stats: {
    aria: string;
    items: {
      from: number;
      to: number;
      pad: number;
      prefix: string;
      suffix: string;
      label: string;
    }[];
  };
  about: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    bio: string;
    badges: string[];
    terminalLines: { k: string; v: string; tone?: "ok" }[];
  };
  journey: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    steps: {
      id: string;
      period: string;
      title: string;
      description: string;
      skills: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    titleLines: [string[], string[]];
    description: string;
    bookCall: string;
    mailSubject: string;
    copied: string;
    rights: string;
    credit: string;
  };
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "David Cicery — Full-Stack & AI Engineer",
      description:
        "Full-stack & AI engineer and founder of xBeliv. Building production systems, autonomous agents and interfaces people love to use.",
    },
    preloader: {
      subtitle: "Portfolio — 2026",
    },
    nav: {
      work: "Work",
      about: "About",
      journey: "Journey",
      letsTalk: "Let's talk",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      languageAria: "Language switcher",
      headlineTop: ["Software", "that"],
      headlineBottom: ["thinks", "ahead."],
      bioBefore: "I'm",
      bioAfter:
        "— a full-stack & AI engineer building production systems, autonomous agents and interfaces people love to use.",
      primaryCta: "View my work",
      secondaryCta: "Get in touch",
      available: "Available for new projects",
      founder: "Founder · xBeliv",
      scroll: "Scroll",
      scrollAria: "Scroll down",
    },
    showcase: {
      workspaceSubtitle: "— AI CRM Workspace",
      chipInquiries: "Inquiries",
      chipInquiriesCount: "50 new",
      chipSetup: "Finish setting up your AI — 1 min",
      chipAgentTitle: "Snapchat & IG Agent",
      chipAgentSub: "Replied in 1.8 seconds",
      chipWhatsappTitle: "WhatsApp Business",
      chipWhatsappSub: "Connected · +10 active chats",
      badge: "Flagship Product · Founder & Lead Architect",
      headlinePrefix: "beliv. One minimalist workspace.",
      headlineMuted: "Every social channel. Autonomous agents that close.",
      description:
        "Designed around pure monochrome clarity with electric violet, dusty mauve, and signal crimson accents — built so sales teams can connect Instagram, Snapchat, and WhatsApp in sixty seconds.",
      pillars: [
        {
          badge: "Instagram · +5",
          title: "Obsidian Command Bar",
          body: "Set up autonomous AI workflows in under 60 seconds with zero-latency triage across every incoming DM.",
        },
        {
          badge: "Snapchat · +5",
          title: "Electric Violet Agents",
          body: "Context-aware agents that remember every contact's history, qualify leads, and draft or send replies automatically.",
        },
        {
          badge: "WhatsApp · +10",
          title: "Pinned Global Threads",
          body: "Keep high-priority conversations anchored across France, Colombia, USA, UK, Australia, and Spain in one unified view.",
        },
      ],
    },
    marquee: {
      aria: "Technologies",
    },
    work: {
      badge: "Case Studies · Verified Production",
      titleTop: "Selected",
      titleBottom: "work.",
      subtitle:
        "Real systems in production with measurable commercial outcomes — custom software, AI agents, and B2B platforms engineered end to end.",
      xbelivLink: "Verified portfolio on xBeliv",
      cinemaStack: "Cinema Stack",
      bentoGrid: "Bento Grid",
      caseStudy: "Case Study",
      openPrefix: "Open",
      poweredShort: "xBeliv",
      poweredFull: "Powered by xBeliv",
      screensCount: "3 System Screens",
      closeModal: "Close modal",
      challengeLabel: "01 · Challenge",
      solutionLabel: "02 · Solution",
      impactLabel: "03 · Impact",
      visitPrefix: "Visit",
      cursorVisit: "Visit",
    },
    stats: {
      aria: "Numbers",
      items: [
        { from: 0, to: 8, pad: 2, prefix: "", suffix: "+", label: "Systems shipped to production" },
        { from: 999, to: 100, pad: 0, prefix: "<", suffix: "ms", label: "Typical API latency" },
        { from: 0, to: 100, pad: 0, prefix: "", suffix: "%", label: "Code ownership for every client" },
        { from: 1990, to: 2017, pad: 0, prefix: "", suffix: "", label: "Writing code since" },
      ],
    },
    about: {
      eyebrow: "About",
      titleTop: "Linguist turned",
      titleBottom: "engineer.",
      bio: "I spent years decoding human languages and the internals of Windows at Microsoft. Today I translate business problems into software — designing, engineering and shipping AI-native products end to end, from database schema to the very last micro-interaction.",
      badges: ["Founder · xBeliv", "IBM Full-Stack Certified", "Ex-Microsoft Support", "Modern Languages"],
      terminalLines: [
        { k: "stack", v: "Next.js · React · Node · TypeScript" },
        { k: "data", v: "PostgreSQL · Supabase · MongoDB" },
        { k: "ai", v: "Autonomous agents · RAG · Automations" },
        { k: "motion", v: "GSAP · Framer Motion · Lenis" },
        { k: "status", v: "Founder @ xBeliv — open to new projects", tone: "ok" },
      ],
    },
    journey: {
      eyebrow: "Journey",
      titleTop: "From language",
      titleBottom: "to machine intelligence.",
      steps: [
        {
          id: "genesis",
          period: "2017",
          title: "Programming genesis",
          description:
            "Began my technical journey with C++, HTML, JavaScript and CSS — laying the foundational logic for software development.",
          skills: ["C++", "HTML & CSS", "JavaScript"],
        },
        {
          id: "languages",
          period: "2018 — 2023",
          title: "Modern languages",
          description:
            "A deep dive into linguistic structures, semantics and syntax. Advanced pattern recognition that translates directly into logical thinking.",
          skills: ["Comparative Linguistics", "Syntax Analysis", "Communication", "Community Management"],
        },
        {
          id: "microsoft",
          period: "2019 — 2023",
          title: "Technical support @ Microsoft",
          description:
            "Up & Running and Windows support. Wrote Batch scripts to troubleshoot apps, updates and processes, and resolved driver conflicts, file corruption and registry errors over Quick Assist.",
          skills: ["Batch Scripting", "Windows Internals", "Registry", "Troubleshooting"],
        },
        {
          id: "fullstack",
          period: "2023 — 2025",
          title: "Full-stack foundations",
          description:
            "Mastered the MERN stack with a focus on structured, scalable architectures. IBM Full Stack Developer certified, with a passion for clean code and intuitive UI/UX.",
          skills: ["MERN", "TypeScript", "UI/UX Design", "Agile"],
        },
        {
          id: "ai",
          period: "2025 — Now",
          title: "AI software architect",
          description:
            "Building autonomous agents and LLM-powered systems, integrating AI into full-stack products — and founding xBeliv.",
          skills: ["AI Agents", "Prompt Engineering", "RAG Systems", "Automation"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      titleLines: [
        ["Have", "an", "idea?"],
        ["Let's", "build", "it."],
      ],
      description:
        "A 20-minute call to map your bottlenecks and find out, honestly, whether custom software is the highest-return move for your business.",
      bookCall: "Book a call",
      mailSubject: "Let's build something",
      copied: "Copied to clipboard",
      rights: "© 2026 David Cicery. All rights reserved.",
      credit: "Designed & engineered by David Cicery · Next.js · GSAP",
    },
  },
  es: {
    meta: {
      title: "David Cicery — Ingeniero Full-Stack e IA",
      description:
        "Ingeniero full-stack y de IA, fundador de xBeliv. Construyendo sistemas en producción, agentes autónomos e interfaces excepcionales.",
    },
    preloader: {
      subtitle: "Portafolio — 2026",
    },
    nav: {
      work: "Proyectos",
      about: "Sobre mí",
      journey: "Trayectoria",
      letsTalk: "Hablemos",
      contact: "Contacto",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      languageAria: "Selector de idioma",
      headlineTop: ["Software", "que"],
      headlineBottom: ["piensa", "adelante."],
      bioBefore: "Soy",
      bioAfter:
        "— ingeniero full-stack y de IA creando sistemas en producción, agentes autónomos e interfaces pensadas al detalle.",
      primaryCta: "Ver proyectos",
      secondaryCta: "Hablemos",
      available: "Disponible para nuevos proyectos",
      founder: "Fundador · xBeliv",
      scroll: "Desliza",
      scrollAria: "Bajar a la siguiente sección",
    },
    showcase: {
      workspaceSubtitle: "— Espacio AI CRM",
      chipInquiries: "Consultas",
      chipInquiriesCount: "50 nuevas",
      chipSetup: "Configura tu IA — solo 1 min",
      chipAgentTitle: "Agente Snapchat & IG",
      chipAgentSub: "Respondió en 1.8 segundos",
      chipWhatsappTitle: "WhatsApp Business",
      chipWhatsappSub: "Conectado · +10 chats activos",
      badge: "Producto Insignia · Fundador y Arquitecto",
      headlinePrefix: "beliv. Un espacio minimalista.",
      headlineMuted: "Cada canal social. Agentes autónomos que cierran.",
      description:
        "Diseñado con claridad monocromática y acentos en violeta eléctrico, malva y carmesí — para que los equipos comerciales conecten Instagram, Snapchat y WhatsApp en sesenta segundos.",
      pillars: [
        {
          badge: "Instagram · +5",
          title: "Barra Obsidian",
          body: "Activa flujos autónomos con IA en menos de 60 segundos con clasificación instantánea de cada mensaje entrante.",
        },
        {
          badge: "Snapchat · +5",
          title: "Agentes Violeta",
          body: "Agentes con contexto que recuerdan el historial de cada contacto, califican leads y responden automáticamente.",
        },
        {
          badge: "WhatsApp · +10",
          title: "Chats Anclados",
          body: "Mantén conversaciones clave ancladas entre Francia, Colombia, EE. UU., Reino Unido, Australia y España en una sola vista.",
        },
      ],
    },
    marquee: {
      aria: "Tecnologías",
    },
    work: {
      badge: "Casos de Estudio · Producción Verificada",
      titleTop: "Proyectos",
      titleBottom: "destacados.",
      subtitle:
        "Sistemas reales en producción con impacto comercial medible — software a medida, agentes de IA y plataformas B2B de principio a fin.",
      xbelivLink: "Casos de estudio en xBeliv",
      cinemaStack: "Modo Cinema",
      bentoGrid: "Cuadrícula",
      caseStudy: "Ver caso",
      openPrefix: "Abrir",
      poweredShort: "xBeliv",
      poweredFull: "Powered by xBeliv",
      screensCount: "3 Pantallas del sistema",
      closeModal: "Cerrar modal",
      challengeLabel: "01 · El Reto",
      solutionLabel: "02 · Solución",
      impactLabel: "03 · Impacto",
      visitPrefix: "Visitar",
      cursorVisit: "Visitar",
    },
    stats: {
      aria: "Métricas",
      items: [
        { from: 0, to: 8, pad: 2, prefix: "", suffix: "+", label: "Sistemas desplegados en producción" },
        { from: 999, to: 100, pad: 0, prefix: "<", suffix: "ms", label: "Latencia típica de API" },
        { from: 0, to: 100, pad: 0, prefix: "", suffix: "%", label: "Propiedad total del código" },
        { from: 1990, to: 2017, pad: 0, prefix: "", suffix: "", label: "Programando desde" },
      ],
    },
    about: {
      eyebrow: "Sobre mí",
      titleTop: "Lingüista vuelto",
      titleBottom: "ingeniero.",
      bio: "Pasé años descifrando lenguas humanas y las entrañas de Windows en Microsoft. Hoy traduzco problemas de negocio en software — diseñando, desarrollando y desplegando productos nativos con IA de punta a punta, desde el esquema de base de datos hasta la última microinteracción.",
      badges: ["Fundador · xBeliv", "Certificado IBM Full-Stack", "Ex-Soporte Microsoft", "Lenguas Modernas"],
      terminalLines: [
        { k: "stack", v: "Next.js · React · Node · TypeScript" },
        { k: "datos", v: "PostgreSQL · Supabase · MongoDB" },
        { k: "ia", v: "Agentes autónomos · RAG · Automatizaciones" },
        { k: "motion", v: "GSAP · Framer Motion · Lenis" },
        { k: "estado", v: "Fundador @ xBeliv — disponible para proyectos", tone: "ok" },
      ],
    },
    journey: {
      eyebrow: "Trayectoria",
      titleTop: "Del lenguaje",
      titleBottom: "a la inteligencia artificial.",
      steps: [
        {
          id: "genesis",
          period: "2017",
          title: "Génesis en programación",
          description:
            "Inicié mi camino técnico aprendiendo C++, HTML, JavaScript y CSS, construyendo las bases lógicas del desarrollo de software.",
          skills: ["C++", "HTML & CSS", "JavaScript"],
        },
        {
          id: "languages",
          period: "2018 — 2023",
          title: "Lenguas modernas",
          description:
            "Inmersión profunda en estructuras lingüísticas, semántica y sintaxis. Reconocimiento avanzado de patrones aplicado directamente al pensamiento lógico.",
          skills: ["Lingüística Comparada", "Análisis Sintáctico", "Comunicación", "Gestión de Comunidades"],
        },
        {
          id: "microsoft",
          period: "2019 — 2023",
          title: "Soporte técnico @ Microsoft",
          description:
            "Up & Running y soporte técnico de Windows. Creé scripts en Batch para diagnosticar aplicaciones, actualizaciones y procesos, resolviendo conflictos de drivers, archivos corruptos y errores del registro vía Quick Assist.",
          skills: ["Scripts Batch", "Internals de Windows", "Registro", "Diagnóstico"],
        },
        {
          id: "fullstack",
          period: "2023 — 2025",
          title: "Bases full-stack",
          description:
            "Dominio del stack MERN con enfoque en arquitecturas escalables y limpias. Certificado como IBM Full Stack Developer, apasionado por el código claro y el diseño UI/UX.",
          skills: ["MERN", "TypeScript", "Diseño UI/UX", "Agile"],
        },
        {
          id: "ai",
          period: "2025 — Hoy",
          title: "Arquitecto de software IA",
          description:
            "Construcción de agentes autónomos y sistemas impulsados por LLMs, integrando IA en productos full-stack — y fundando xBeliv.",
          skills: ["Agentes IA", "Prompt Engineering", "Sistemas RAG", "Automatización"],
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      titleLines: [
        ["¿Tienes", "una", "idea?"],
        ["Hagámosla", "realidad."],
      ],
      description:
        "Una llamada de 20 minutos para analizar tus cuellos de botella y evaluar con honestidad si el software a medida es la decisión con mayor retorno.",
      bookCall: "Agendar llamada",
      mailSubject: "Construyamos algo juntos",
      copied: "Copiado al portapapeles",
      rights: "© 2026 David Cicery. Todos los derechos reservados.",
      credit: "Diseñado y programado por David Cicery · Next.js · GSAP",
    },
  },
};
