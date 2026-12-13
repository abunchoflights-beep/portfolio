import type { Locale } from "@/lib/locale";

export type ProjectFilter = "all" | "ai" | "marketplace" | "infra" | "experience";

export type ProjectScreen = {
  src: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  filter: Exclude<ProjectFilter, "all">;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string;
  tags: string[];
  image: string;
  screens?: ProjectScreen[];
  link: string;
  domain: string;
  accent: string;
  surface: "light" | "dark" | "violet" | "mauve";
  poweredByBeliv?: boolean;
};

const FILTERS_BY_LOCALE: Record<Locale, { id: ProjectFilter; label: string }[]> = {
  en: [
    { id: "all", label: "All Cases" },
    { id: "ai", label: "AI & Automation" },
    { id: "marketplace", label: "Marketplaces & B2B" },
    { id: "infra", label: "Infrastructure & CLI" },
    { id: "experience", label: "Digital Experiences" },
  ],
  es: [
    { id: "all", label: "Todos" },
    { id: "ai", label: "IA & Automatización" },
    { id: "marketplace", label: "Marketplaces & B2B" },
    { id: "infra", label: "Infraestructura & CLI" },
    { id: "experience", label: "Experiencias Digitales" },
  ],
};

const PROJECTS_BY_LOCALE: Record<Locale, Project[]> = {
  en: [
    {
      id: "xbeliv",
      title: "xBeliv Platform",
      category: "AI CRM & Sales Automation · Founder",
      filter: "ai",
      tagline: "CRM with autonomous AI agents built to accelerate commercial closing cycles.",
      description:
        "My own company. A unified AI CRM where autonomous agents contextualize incoming messages, remember every contact's history, and reply across Instagram, Snapchat, WhatsApp, and the web in seconds.",
      challenge:
        "Lead fragmentation across WhatsApp, Instagram, Snapchat, and web channels caused delayed responses and lost conversions during peak hours.",
      solution:
        "Centralized omnichannel platform with 60-second AI onboarding, autonomous agents that retain full contact memory, and pinned global client threads.",
      impact:
        "Response times cut from hours to seconds and a substantial lift in close rates without adding headcount.",
      tags: ["Next.js", "AI Automations", "CRM Engine", "Supabase"],
      image: "/images/xbeliv-platform.jpg",
      link: "https://xbeliv.com",
      domain: "xbeliv.com",
      accent: "#7C3AED",
      surface: "light",
      poweredByBeliv: true,
    },
    {
      id: "lacuraduria",
      title: "La Curaduría",
      category: "Art Marketplace · RAG AI & Payments",
      filter: "marketplace",
      tagline:
        "Contemporary art marketplace powered by a Hybrid-Search RAG assistant and integrated payment gateway.",
      description:
        "A production art marketplace and cultural hub powered by a custom RAG chatbot — combining vector similarity and keyword hybrid search over catalog, artist, and event embeddings alongside an integrated payment gateway.",
      challenge:
        "Needed a specialized digital marketplace with secure payments plus an intelligent assistant capable of accurately answering visitor questions across events, artist directories, and curatorial listings without hallucinating.",
      solution:
        "Engineered an end-to-end Next.js marketplace with embedded checkout and a Retrieval-Augmented Generation (RAG) pipeline — indexing platform data in a vector database with hybrid search (semantic + keyword retrieval) to ground chatbot answers in live context.",
      impact:
        "Live in production at lacuraduria.net — processing real transactions while delivering fast, grounded AI discovery.",
      tags: ["RAG · Hybrid Search", "Vector DB", "Payment Gateway", "Next.js", "Supabase"],
      image: "/images/lacuraduria.png",
      link: "https://lacuraduria.net",
      domain: "lacuraduria.net",
      accent: "#E11D48",
      surface: "dark",
    },
    {
      id: "relinkdata",
      title: "Relink:Data",
      category: "Data Infrastructure & Sales Engine",
      filter: "infra",
      tagline: "Data infrastructure and automated sales engine keeping client calendars at 100% capacity.",
      description:
        "An automated outbound and booking engine powered by xBeliv paired with an interactive ReLinkOS CLI terminal environment and real-time sonic data visualizer.",
      challenge:
        "Scaling technical client acquisition and keeping the commercial calendar packed with qualified closing meetings without manual friction or SDR burnout.",
      solution:
        "Implemented an automated xBeliv sales machine to keep the call calendar completely booked, alongside an interactive ReLinkOS terminal CLI and data-flow environment.",
      impact:
        "Client calendar at 100% commercial capacity, 99.9% uptime, and sub-100ms processing latency.",
      tags: ["Sales Engine", "React", "Vite", "Terminal CLI"],
      image: "/images/relinkdata.png",
      screens: [
        { src: "/images/relinkdata.png", label: "01 · Sonic Data Hub" },
        { src: "/images/relinkdata-2.png", label: "02 · ReLinkOS tty1" },
        { src: "/images/relinkdata-3.png", label: "03 · CLI Shell" },
      ],
      link: "https://relinkdata.com",
      domain: "relinkdata.com",
      accent: "#7C3AED",
      surface: "violet",
      poweredByBeliv: true,
    },
    {
      id: "braquile",
      title: "Dotaciones Braquile",
      category: "B2B Lead Engine & Corporate Catalog",
      filter: "marketplace",
      tagline: "Automated B2B client generation system and high-conversion corporate catalog.",
      description:
        "A production-grade B2B acquisition engine and dynamic digital catalog for a corporate apparel leader, replacing static PDFs with instant GSAP-animated quote flows.",
      challenge:
        "Manual prospecting and quoting over static PDF catalogs created critical delays and bottlenecks when acquiring new corporate accounts.",
      solution:
        "Designed and shipped an automated B2B lead-generation engine paired with a dynamic web catalog and GSAP micro-interactions for instant corporate quotes.",
      impact:
        "Continuous pipeline of qualified corporate buyers and a 60% reduction in quote-to-close time.",
      tags: ["Lead Engine", "Next.js", "GSAP", "B2B Catalog"],
      image: "/images/braquile.png",
      link: "https://dotacionesbraquile.com",
      domain: "dotacionesbraquile.com",
      accent: "#8B6584",
      surface: "mauve",
    },
    {
      id: "byrons",
      title: "Byron's Landscaping",
      category: "Dynamic Portfolio & Custom CMS",
      filter: "experience",
      tagline: "Precision landscape architecture showcase with a custom mobile-ready CMS.",
      description:
        "An organic, editorial web experience with GSAP scroll transitions and a protected custom admin dashboard so the team can publish new residential projects from their phone.",
      challenge:
        "Showcasing high-ticket residential landscape architecture without relying on rigid third-party templates or developer intervention for content updates.",
      solution:
        "High-impact visual showcase with fluid GSAP animations and a custom-built admin dashboard for instant image and copy updates from any device.",
      impact:
        "Higher direct residential quote requests and 100% autonomous content ownership for the client.",
      tags: ["Next.js", "React", "GSAP", "Admin CMS"],
      image: "/images/byrons.png",
      link: "https://byron-s-landscaping.vercel.app/",
      domain: "byron-s-landscaping.vercel.app",
      accent: "#10B981",
      surface: "light",
    },
    {
      id: "embodyink",
      title: "Embody Ink",
      category: "Studio Booking & Management System",
      filter: "experience",
      tagline: "End-to-end appointment system with a calm, Apple-inspired administrative suite.",
      description:
        "A complete booking platform for a premier tattoo studio — dynamic artist availability calendar, guided reservation flow, and a minimalist control center.",
      challenge:
        "Chaotic manual coordination of appointments, deposits, and multi-artist inquiries across Instagram DMs.",
      solution:
        "Full-stack application with real-time calendar availability, guided client booking, and a distraction-free Apple-inspired admin dashboard.",
      impact:
        "Eliminated 80% of manual coordination time and reduced double bookings to zero.",
      tags: ["Next.js", "Scheduling API", "Admin Dashboard", "Apple UI"],
      image: "/images/embodyink.png",
      link: "https://embodyink.vercel.app",
      domain: "embodyink.vercel.app",
      accent: "#A1A1AA",
      surface: "dark",
    },
    {
      id: "domo",
      title: "Domo Burguer",
      category: "AI Gastronomic Ecosystem",
      filter: "ai",
      tagline: "Conversational AI ordering assistant with interactive Leaflet delivery zoning.",
      description:
        "A full MERN delivery ecosystem featuring an AI conversational agent for guided orders, custom Leaflet geographic zone mapping, and real-time kitchen dispatch.",
      challenge:
        "Lost orders during peak delivery hours and repetitive menu questions overwhelming messaging channels.",
      solution:
        "MERN stack platform with a conversational AI agent that guides orders, validates delivery zones via Leaflet maps, and dispatches tickets in real time.",
      impact:
        "24/7 automated order capture with zero dedicated staff and error-free geographic routing.",
      tags: ["MERN Stack", "AI Agent", "Leaflet Maps", "Realtime Orders"],
      image: "/images/domo.jpg",
      link: "https://full-stack-smart-restaurant-ecosystem-davids-projects-b21f3f2a.vercel.app/",
      domain: "domo-burguer.vercel.app",
      accent: "#E11D48",
      surface: "light",
    },
    {
      id: "wayra",
      title: "Wayra Music",
      category: "Record Label Multimedia Platform",
      filter: "experience",
      tagline: "Immersive audiovisual environment with GSAP motion and full-stack architecture.",
      description:
        "An editorial multimedia home for an independent record label — showcasing releases, artist rosters, and interactive audio with a Railway-hosted Express + MongoDB backend.",
      challenge:
        "Translating the label's artistic identity and exclusivity into an immersive web experience beyond standard social feeds.",
      solution:
        "Interactive platform with fluid audio/visual transitions, release catalogs, artist profiles, and a scalable Express + MongoDB backend on Railway.",
      impact:
        "Editorial-grade audiovisual presence driving measurable growth in streams and artist bookings.",
      tags: ["React", "Express", "TypeScript", "MongoDB"],
      image: "/images/wayra.png",
      link: "https://wayra.space",
      domain: "wayra.space",
      accent: "#7C3AED",
      surface: "dark",
    },
  ],
  es: [
    {
      id: "xbeliv",
      title: "xBeliv Platform",
      category: "AI CRM & Automatización de Ventas · Fundador",
      filter: "ai",
      tagline: "CRM con agentes autónomos de IA diseñado para acelerar ciclos de cierre comercial.",
      description:
        "Mi propia empresa. Un AI CRM unificado donde agentes autónomos contextualizan mensajes entrantes, recuerdan el historial de cada contacto y responden en Instagram, Snapchat, WhatsApp y Web en segundos.",
      challenge:
        "La dispersión de prospectos entre WhatsApp, Instagram, Snapchat y la web provocaba demoras en respuestas y pérdida de conversiones en horas pico.",
      solution:
        "Plataforma omnicanal centralizada con configuración de IA en 60 segundos, agentes autónomos con memoria completa por contacto y chats globales anclados.",
      impact:
        "Tiempos de respuesta reducidos de horas a segundos y un aumento sustancial en la tasa de cierre sin ampliar equipo.",
      tags: ["Next.js", "AI Automations", "CRM Engine", "Supabase"],
      image: "/images/xbeliv-platform.jpg",
      link: "https://xbeliv.com",
      domain: "xbeliv.com",
      accent: "#7C3AED",
      surface: "light",
      poweredByBeliv: true,
    },
    {
      id: "lacuraduria",
      title: "La Curaduría",
      category: "Marketplace de Arte · RAG IA & Pagos",
      filter: "marketplace",
      tagline:
        "Marketplace de arte contemporáneo impulsado por un asistente RAG con búsqueda híbrida y pasarela de pagos.",
      description:
        "Marketplace y hub cultural en producción con un chatbot RAG propio — combinando búsqueda vectorial semántica y búsqueda por palabras clave (hybrid search) sobre embeddings de catálogo, artistas y eventos junto a pasarela de pagos integrada.",
      challenge:
        "Se requería una plataforma especializada con procesamiento seguro de pagos y un asistente capaz de responder con precisión sobre eventos, artistas y obras sin alucinaciones.",
      solution:
        "Desarrollé un marketplace en Next.js con checkout integrado y un pipeline RAG sobre base de datos vectorial con búsqueda híbrida (recuperación semántica + léxica) para fundamentar cada respuesta en datos reales.",
      impact:
        "En producción en lacuraduria.net — procesando transacciones reales mientras ofrece descubrimiento conversacional inteligente.",
      tags: ["RAG · Hybrid Search", "Vector DB", "Pasarela de Pagos", "Next.js", "Supabase"],
      image: "/images/lacuraduria.png",
      link: "https://lacuraduria.net",
      domain: "lacuraduria.net",
      accent: "#E11D48",
      surface: "dark",
    },
    {
      id: "relinkdata",
      title: "Relink:Data",
      category: "Infraestructura de Datos & Máquina de Ventas",
      filter: "infra",
      tagline: "Infraestructura de datos y máquina comercial automatizada con calendario al 100% de capacidad.",
      description:
        "Motor de prospección y agendamiento impulsado por xBeliv junto a un entorno interactivo de terminal ReLinkOS CLI y visualizador de flujos de datos sónicos en tiempo real.",
      challenge:
        "Escalar la adquisición de clientes técnicos y mantener la agenda comercial llena de reuniones de cierre calificadas sin desgaste manual.",
      solution:
        "Implementación de una máquina de ventas automatizada con xBeliv para mantener el calendario completamente reservado, junto a una terminal CLI interactiva ReLinkOS.",
      impact:
        "Agenda comercial al 100% de capacidad, 99.9% de uptime y latencia de procesamiento menor a 100ms.",
      tags: ["Sales Engine", "React", "Vite", "Terminal CLI"],
      image: "/images/relinkdata.png",
      screens: [
        { src: "/images/relinkdata.png", label: "01 · Sonic Data Hub" },
        { src: "/images/relinkdata-2.png", label: "02 · ReLinkOS tty1" },
        { src: "/images/relinkdata-3.png", label: "03 · CLI Shell" },
      ],
      link: "https://relinkdata.com",
      domain: "relinkdata.com",
      accent: "#7C3AED",
      surface: "violet",
      poweredByBeliv: true,
    },
    {
      id: "braquile",
      title: "Dotaciones Braquile",
      category: "Generación de Leads B2B & Catálogo Corporativo",
      filter: "marketplace",
      tagline: "Sistema automatizado de captación B2B y catálogo corporativo de alta conversión.",
      description:
        "Motor de adquisición B2B en producción y catálogo digital dinámico para líder en dotación corporativa, reemplazando PDFs estáticos por flujos instantáneos con GSAP.",
      challenge:
        "La prospección manual y las cotizaciones sobre catálogos estáticos en PDF generaban cuellos de botella críticos al captar cuentas corporativas.",
      solution:
        "Diseñamos un motor automatizado de generación de leads B2B junto a un catálogo web dinámico con microinteracciones GSAP para cotizar al instante.",
      impact:
        "Pipeline continuo de compradores corporativos calificados y reducción del 60% en el tiempo de cotización y cierre.",
      tags: ["Lead Engine", "Next.js", "GSAP", "Catálogo B2B"],
      image: "/images/braquile.png",
      link: "https://dotacionesbraquile.com",
      domain: "dotacionesbraquile.com",
      accent: "#8B6584",
      surface: "mauve",
    },
    {
      id: "byrons",
      title: "Byron's Landscaping",
      category: "Portafolio Dinámico & CMS Propio",
      filter: "experience",
      tagline: "Vitrina de arquitectura paisajística de precisión con CMS móvil personalizado.",
      description:
        "Experiencia web editorial con transiciones GSAP al hacer scroll y un panel administrativo protegido para publicar nuevos proyectos residenciales desde el celular.",
      challenge:
        "Mostrar proyectos residenciales de alto valor sin depender de plantillas rígidas de terceros ni de un desarrollador para actualizar el contenido.",
      solution:
        "Escaparate visual de alto impacto con animaciones GSAP fluidas y un panel administrativo a medida para subir fotos y textos desde cualquier dispositivo.",
      impact:
        "Mayor tasa de solicitudes directas de cotización residencial y control 100% autónomo del contenido.",
      tags: ["Next.js", "React", "GSAP", "Admin CMS"],
      image: "/images/byrons.png",
      link: "https://byron-s-landscaping.vercel.app/",
      domain: "byron-s-landscaping.vercel.app",
      accent: "#10B981",
      surface: "light",
    },
    {
      id: "embodyink",
      title: "Embody Ink",
      category: "Reservas & Gestión de Estudio",
      filter: "experience",
      tagline: "Sistema integral de citas con un panel administrativo minimalista inspirado en Apple.",
      description:
        "Plataforma completa de reservas para estudio de tatuajes — calendario dinámico de disponibilidad por artista, flujo guiado y centro de control minimalista.",
      challenge:
        "Coordinación manual caótica de citas, abonos y consultas de múltiples artistas a través de DMs en Instagram.",
      solution:
        "Aplicación full-stack con disponibilidad en tiempo real, reserva guiada para clientes y un panel administrativo sobrio sin distracciones.",
      impact:
        "Eliminó el 80% del tiempo de coordinación manual y redujo a cero las citas duplicadas.",
      tags: ["Next.js", "Scheduling API", "Admin Dashboard", "Apple UI"],
      image: "/images/embodyink.png",
      link: "https://embodyink.vercel.app",
      domain: "embodyink.vercel.app",
      accent: "#A1A1AA",
      surface: "dark",
    },
    {
      id: "domo",
      title: "Domo Burguer",
      category: "Ecosistema Gastronómico con IA",
      filter: "ai",
      tagline: "Asistente conversacional con IA para pedidos y zonificación geográfica con Leaflet.",
      description:
        "Ecosistema completo de domicilios en el stack MERN con agente conversacional de IA para pedidos guiados, mapas Leaflet por zonas y comandas en tiempo real.",
      challenge:
        "Pérdida de pedidos en horas pico y consultas repetitivas de menú saturando los canales de mensajería.",
      solution:
        "Plataforma MERN con agente de IA conversacional que guía pedidos, valida zonas de cobertura en Leaflet y despacha órdenes en tiempo real.",
      impact:
        "Atención automatizada 24/7 sin personal dedicado y despacho geográfico sin errores de dirección.",
      tags: ["MERN Stack", "AI Agent", "Leaflet Maps", "Pedidos en Vivo"],
      image: "/images/domo.jpg",
      link: "https://full-stack-smart-restaurant-ecosystem-davids-projects-b21f3f2a.vercel.app/",
      domain: "domo-burguer.vercel.app",
      accent: "#E11D48",
      surface: "light",
    },
    {
      id: "wayra",
      title: "Wayra Music",
      category: "Plataforma para Sello Discográfico",
      filter: "experience",
      tagline: "Entorno audiovisual inmersivo con animaciones GSAP y arquitectura full-stack.",
      description:
        "Hogar multimedia editorial para un sello discográfico independiente — lanzamientos, catálogo de artistas y audio interactivo con backend Express + MongoDB en Railway.",
      challenge:
        "Transmitir la identidad artística y exclusividad del sello en una experiencia web inmersiva más allá de las redes sociales.",
      solution:
        "Plataforma interactiva con transiciones audiovisuales fluidas, catálogo de lanzamientos, perfiles de artistas y backend escalable en Railway.",
      impact:
        "Presencia audiovisual de grado editorial con crecimiento medible en reproducciones y contrataciones.",
      tags: ["React", "Express", "TypeScript", "MongoDB"],
      image: "/images/wayra.png",
      link: "https://wayra.space",
      domain: "wayra.space",
      accent: "#7C3AED",
      surface: "dark",
    },
  ],
};

export function getProjectFilters(locale: Locale) {
  return FILTERS_BY_LOCALE[locale];
}

export function getProjects(locale: Locale) {
  return PROJECTS_BY_LOCALE[locale];
}

export const PROJECT_FILTERS = FILTERS_BY_LOCALE.en;
export const PROJECTS = PROJECTS_BY_LOCALE.en;
