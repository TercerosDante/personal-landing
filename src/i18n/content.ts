/**
 * Single source of ALL human-readable copy, in both locales.
 *
 * English is rendered into the HTML at build time; the Spanish object is
 * embedded once as JSON and swapped in place by `src/scripts/i18n.ts` when the
 * user toggles language. The `Content` interface guarantees `en` and `es` share
 * the same shape (array lengths must be kept in sync by hand).
 *
 * Non-translatable tokens (tech/brand names, proper nouns, icons, colors,
 * images, dates, percentages, URLs) stay in `src/data/*` and `src/data/site.ts`.
 */

export interface Content {
  common: { location: string };
  nav: {
    about: string;
    experience: string;
    projects: string;
    education: string;
    aiDev: string;
    contact: string;
    cv: string;
  };
  hero: {
    role: string;
    /** Short hero subtext (max 20 words). */
    sub: string;
    /** Rich (HTML) lead paragraph. */
    lead: string;
    coreStack: string;
    /** Typewriter rotation. */
    tagline: string[];
  };
  exp: {
    title: string;
    sub: string;
    /** Toggle labels for the collapsed bullets of each role. */
    more: string;
    less: string;
    /** Accessible label of the live-site link next to a role. */
    visit: string;
    /** Accessible label of the article link next to a role. */
    article: string;
    /** One per company in `src/data/experience.ts` (same order). */
    companies: {
      meta: string;
      when: string;
      roles: { client: string; bullets: string[] }[];
    }[];
  };
  proj: {
    title: string;
    sub: string;
    view: string;
    /** `<summary>` label for the expandable technical details. */
    techDetails: string;
    /** Repo label. Own/freelance repos link to contact; client repos are static. */
    privateRepo: string;
    /** One per group in `src/data/projects.ts` (same order); items match too. */
    groups: {
      label: string;
      note: string;
      items: {
        title: string;
        year: string;
        live?: string;
        alt?: string;
        /** Short visible summary (max 25 words). */
        summary: string;
        /** Full product description, one entry per paragraph (inside the details disclosure). */
        product: string[];
        /** Technical deep-dive (collapsed in a <details>). */
        tech: string;
      }[];
    }[];
  };
  edu: {
    title: string;
    languages: string;
    items: { title: string; inst: string }[];
    langs: { name: string; level: string }[];
  };
  aiDev: {
    eyebrow: string;
    title: string;
    /** Lead paragraph (rendered as the section sub). */
    lead: string;
    /** Flowing body paragraphs. */
    body: string[];
    /** Accountability statement, pulled out as a callout. */
    accountable: string;
  };
  contact: {
    title: string;
    sub: string;
    name: string;
    email: string;
    message: string;
    namePh: string;
    emailPh: string;
    msgPh: string;
    send: string;
    note: string;
    /** Live form states (set from client.ts; mirrored in the API). */
    sending: string;
    success: string;
    errorGeneric: string;
    errorNetwork: string;
    errorVerification: string;
    errorTooLong: string;
    errorInvalid: string;
    invalidName: string;
    invalidEmail: string;
    invalidMessage: string;
    /** Floating widget labels. */
    fabOpen: string;
    fabClose: string;
    fabWhatsapp: string;
  };
  footer: { copy: string };
  lightbox: { hint: string; prev: string; next: string };
  colophon: { label: string; text: string; source: string };
}

const en: Content = {
  common: { location: 'Bolivia - Remote - UTC−4' },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    aiDev: 'AI & Dev',
    contact: 'Contact',
    cv: 'Download CV',
  },
  hero: {
    role: 'Full-Stack Engineer',
    sub: '6+ years taking web products from idea to production, for my own clients and on remote teams.',
    lead: 'I own the <b>full lifecycle</b>: architecture, multi-tenant data isolation, role-based access control, CI/CD and production support. I have integrated third-party APIs, webhooks and LLM features, and shipped React frontends as web, PWA, desktop and Android apps.',
    coreStack: 'Core stack',
    tagline: [
      'TypeScript',
      'React - Next.js',
      'Node.js - NestJS',
      'PostgreSQL - Prisma',
      'AWS - Docker - CI/CD',
      'Multi-tenant SaaS',
      'APIs - Webhooks - LLM',
      'PWA - Desktop - Android',
    ],
  },
  exp: {
    title: 'Professional timeline',
    more: 'Show more',
    less: 'Show less',
    visit: 'Open the live site',
    article: 'Read the article about this project',
    sub: 'Most recent first. Production work on my own products, with remote teams and for international clients.',
    companies: [
      {
        meta: 'Full-Stack Engineer (Freelance), Bolivia (Remote)',
        when: 'Jan 2026 - Present',
        roles: [
          {
            client: 'ERP for clothing workshops',
            bullets: [
              'Designed and built, as sole maintainer, a multi-tenant ERP for a textile manufacturer: orders, per-size pricing, partial payments, reports, staff attendance and a supplier marketplace, delivered as four apps (NestJS API, React PWA, admin console, Astro public site).',
              'Enforced tenant isolation in two layers: a fail-closed Prisma middleware that scopes every read and write by tenant, and PostgreSQL Row-Level Security behind a feature flag, both covered by e2e tests against a real database.',
              'Layered access control with deny-by-default global guards, response redaction for sensitive fields, rate limiting, signed tenant-scoped uploads with ownership checks, and hashed tokens.',
              'Built a provider-agnostic vision OCR pipeline (Gemini / OpenAI) that turns photos of handwritten size lists into structured order data. Model output is treated as untrusted and validated with Zod.',
              'Built a Go Windows service that reads Hikvision biometric terminals on the customer network and pushes attendance events to a signed webhook, with a shared JSON Schema contract that generates the API Zod schemas.',
              'Built a zero-downtime migration path to Clerk: one auth guard accepts both token formats, CI runs the full e2e suite for each, and the cutover is a runtime switch with rollback.',
              'Shipped through CI-gated deploys to staging and production (Docker Compose, Traefik, Cloudflare), with ~2,200 API tests and 80+ database migrations.',
            ],
          },
        ],
      },
      {
        meta: 'Full-Stack Engineer (Independent), Bolivia (Remote)',
        when: 'Mar 2026 - Present',
        roles: [
          {
            client: 'POS/ERP for restaurants',
            bullets: [
              'Designed and built, as the sole developer, a multi-tenant POS/ERP now in production: orders with split payments, catalog with variants and per-branch prices, cash sessions, inventory, sales reports and multi-branch teams, with modules enabled per tenant.',
              'Integrated Clerk for authentication: session verification in the API, Google sign-in, team invitations and signature-verified webhooks. Tenant and branch context is validated on every request, with roles read from the database so revocation is immediate.',
              'Protected the internal operator console with Clerk, a platform role and Cloudflare Access, failing closed when misconfigured, with an audit log of operator actions.',
              'Shipped one React codebase as a PWA, a Windows app (Electron) and an Android app (Capacitor), with native thermal printing over USB, Bluetooth and network.',
              'Built the native release pipeline: CI builds, signs, versions and publishes the Windows installer and Android APK, with over-the-air updates, desktop auto-update and a forced-update policy.',
              'Automated delivery with GitHub Actions: ~1,500 tests including e2e against PostgreSQL, container deploys with health checks, and backward-compatible migrations for zero-downtime releases.',
            ],
          },
        ],
      },
      {
        meta: 'Full-Stack Developer, Bolivia (Remote)',
        when: 'Feb 2024 - Aug 2026',
        roles: [
          {
            client: 'JP Client',
            bullets: [
              'Led delivery of the platform, coordinating the team and owning backend architecture across auth, payments and the ride lifecycle.',
              'Built the NestJS and PostgreSQL backend with JWT auth and role-based access for drivers, passengers and admins.',
              'Shipped a reliable Stripe flow with webhooks, automated retries and transaction-consistency safeguards.',
              'Automated the ride lifecycle, compliance reminders and notifications, integrating AWS (S3, SES) and Google Maps.',
              'Set up GitHub Actions CI/CD and ran containerized deployments on AWS EC2 with Docker and Traefik.',
            ],
          },
          {
            client: 'JP Client',
            bullets: [
              'Co-developed a multi-tenant SaaS in NestJS, PostgreSQL and Prisma: backend architecture, business logic, auth and access control.',
              'Hardened Stripe subscriptions and Shopee marketplace sync, resolving edge cases in background workflows for reliable billing and e-commerce.',
              'Built Next.js and React frontend features, including reusable UI components wired to the backend integrations.',
            ],
          },
          {
            client: 'JP Client',
            bullets: [
              'Authored OpenAPI specifications to onboard third-party services into the adapter-generation pipeline of an enterprise integration platform (iPaaS).',
              'Worked on OAuth 2.0 authorization flows for connectors that required third-party authentication.',
            ],
          },
          {
            client: 'JP Client',
            bullets: [
              'Full-stack work (NestJS, Prisma, React) across backend APIs and frontend features for a restaurant operations platform.',
            ],
          },
        ],
      },
      {
        meta: 'Full-Stack Developer, Bolivia (Remote / in-site)',
        when: '2020 - 2024',
        roles: [
          {
            client: 'BO Client',
            bullets: [
              'Built Node.js and MongoDB backend services and APIs for survey processing and data analysis.',
              'Built a Python sentiment-analysis service running a pre-trained model on open-ended responses.',
              'Moved messaging to RabbitMQ for reliable email and notification delivery, and added configurable webhooks for event-driven updates.',
              'Ran Docker, Kubernetes and GitLab CI/CD across staging and production, with automated API integration tests.',
              'Built React and Meteor frontend features: real-time dashboards, data visualizations and survey management.',
              'Mentored developers through regular code reviews.',
            ],
          },
          {
            client: 'US Client, Outsourcing',
            bullets: [
              'Built the React and TypeScript frontend (GraphQL, MUI, Redux) for a building data-tracking app.',
              'Contributed to the NestJS and Firestore backend.',
            ],
          },
        ],
      },
    ],
  },
  proj: {
    title: 'Featured projects',
    sub: 'Side projects I shipped solo, and products co-developed with teams for international clients, all running in production.',
    view: 'Live App',
    techDetails: 'Details & tech',
    privateRepo: 'Private repo',
    groups: [
      {
        label: 'Independent & Freelance',
        note: 'Self-shipped',
        items: [
          {
            title: 'Khash - Multi-Tenant ERP / POS for Restaurants',
            year: '2026 - Independent',
            live: 'In production',
            alt: 'Khash, Multi-Tenant ERP / POS for Restaurants, interface preview',
            summary:
              'Restaurant ERP and POS that runs orders, inventory, cash and end-of-day closing across locations, with apps for web, Android and Windows.',
            product: [
              'Multi-tenant SaaS ERP and POS for restaurants and small businesses that unifies daily operations in a single platform from product setup to payments and end-of-day closing. Menu items can be created from photos or a ready catalog and adjusted quickly to fit each business. The system is modular, supports multiple locations, and lets you enable only the features you need. It covers orders, inventory, and cash register management in real time, with simple reports to understand performance at a glance.',
            ],
            tech: 'Multi-tenant backend in NestJS, TypeScript, PostgreSQL and Prisma with tenant isolation and role-based access across multiple branches. Tenant and branch context is validated on every request against database memberships. A modular system lets each business turn on the capabilities it needs (point of sale, inventory, cash, recipes, kitchen workflows) from one shared platform, with domain-driven design keeping the business logic maintainable as modules grow. The cross-platform POS runs on desktop and touch devices from a single React codebase (Vite, Ant Design, Zustand), packaged as native Android (Capacitor) and Windows (Electron) apps with thermal receipt printer support. Sign-in runs on Clerk with Google authentication, team invitations and signature-verified webhooks. CI builds, signs and publishes the Windows installer and Android APK, with over-the-air updates and desktop auto-update. pnpm and Turborepo monorepo with shared Zod contracts, ~1,500 tests including e2e against PostgreSQL, GitHub Actions CI/CD, and Docker and Traefik on a VPS. AI-assisted development was used under direct supervision to speed up delivery.',
          },
          {
            title: 'Konfek - Multi-Tenant ERP for Textile Manufacturing',
            year: '2026 - Freelance',
            live: 'In production',
            alt: 'Konfek, Multi-Tenant ERP for Textile Manufacturing, interface preview',
            summary:
              'Textile ERP that manages the whole order workflow, from intake to finished order, with stage tracking, custom size groups and built-in reports.',
            product: [
              'Multi-tenant SaaS ERP for textile manufacturers that centralizes the entire order workflow in one place from the first photo of a garment to the finished order. Instead of entering details manually, you take a photo of the garment matrix and the system reads it automatically, generating the data for review. All images are stored in the cloud, and orders are shown as a visual gallery, making them easy to find even at scale. It adapts to each workshop with custom size groups, batch processing, and stage tracking, plus built-in reports to monitor business performance.',
              'Konfek ships as a complete product: a landing page (konfek.com), an admin console (admin.konfek.com) and the app itself (app.konfek.com), with self-serve signup and a 45-day free trial.',
            ],
            tech: 'Multi-tenant SaaS backend in NestJS, TypeScript, PostgreSQL and Prisma, with tenant isolation in two layers: a fail-closed Prisma middleware that scopes every query, and row-level security (RLS) on a Neon Postgres database, with AsyncLocalStorage (ALS) carrying per-request tenant context. A provider-agnostic vision OCR pipeline (Gemini / OpenAI) reads photos of handwritten size lists, and its output is validated with Zod before users see it. A Go Windows service pushes attendance events from Hikvision biometric terminals to a signed webhook. Deny-by-default access control and workflows across the textile domain: products, variants, production attributes, pricing structures and order states. The React frontend (Vite, Ant Design, TanStack Query, React Hook Form) installs as a PWA and streamlines order management, image handling and document generation, with drag-and-drop order building (dnd-kit), Cloudinary uploads and Word/Excel export. ~2,200 API tests (unit and e2e) and CI-gated deploys with GitHub Actions, Docker and Traefik on a VPS (Contabo).',
          },
        ],
      },
      {
        label: 'Team & Client Work',
        note: 'Co-developed',
        items: [
          {
            title: 'TsunaGo - Assisted Transportation App',
            year: '2024 - Bolivian Devs',
            live: 'In production',
            alt: 'TsunaGo, Assisted Transportation App, interface preview',
            summary:
              'Assisted transportation app that matches patients and older adults with drivers based on care needs, from booking to payment.',
            product: [
              'TsunaGo is a mobile-first web platform that connects people who need assisted transportation such as patients or older adults with nearby drivers who can provide the required support. Users request a ride, define the level of assistance needed, and are matched with a suitable driver. The full process from booking to payment happens inside the app. Matching is based on care needs rather than only location, ensuring better trip fit. Users can schedule rides, view history, and rate drivers, while drivers manage availability and earnings.',
            ],
            tech: 'NestJS, TypeScript and PostgreSQL (Prisma) backend with JWT authentication and role-based access for drivers, passengers and admins. Reliable Stripe payment processing with webhook handling, automated retries and transaction-consistency safeguards. Background automation for the ride lifecycle, reminders and notifications, plus AWS (S3, SES) and Google Maps integrations. CI/CD on GitHub Actions with containerized deployments on AWS EC2 using Docker and Traefik.',
          },
          {
            title: 'Makevi - SaaS for Shopee Store Management',
            year: '2024 - Bolivian Devs',
            live: 'In production',
            alt: 'Makevi, SaaS for Shopee Store Management, interface preview',
            summary:
              'Shopee store management in one place: listings, inventory, orders and sales analytics, with less manual work.',
            product: [
              'Makevi is a platform that simplifies Shopee store management by bringing all core operations into one place. It centralizes product listings, inventory, order processing, and sales analytics in a single system, reducing manual work and improving operational efficiency.',
            ],
            tech: 'Multi-tenant SaaS in NestJS, TypeScript, PostgreSQL and Prisma. Stripe subscriptions, Shopee marketplace synchronization and AWS for billing, e-commerce and customer communications. Background workflows for data synchronization and billing automation, with input validation, structured logging, API documentation, health monitoring and automated testing. Multi-stage Dockerfile shipped to AWS ECR/ECS through GitHub Actions. Frontend features in Next.js and React.',
          },
        ],
      },
    ],
  },
  edu: {
    title: 'Training & languages',
    languages: 'Languages',
    items: [
      {
        title: 'Research & Development Program',
        inst: 'Jala Foundation. Intensive software engineering training with hands-on development in a production project.',
      },
      {
        title: 'Commercial Software Development Training',
        inst: 'Jala Foundation. Intensive training in commercial software development and engineering best practices.',
      },
      {
        title: 'Higher Technical Degree in Computer Systems',
        inst: 'CEFTE Institute, Bolivia. A 3-year post-secondary technical program.',
      },
    ],
    langs: [
      { name: 'English', level: 'Upper-intermediate (B2)' },
      { name: 'Spanish', level: 'Native' },
    ],
  },
  aiDev: {
    eyebrow: 'AI & Dev',
    title: 'How I work with AI agents',
    lead: 'AI coding agents are part of my daily workflow, directed through versioned harnesses I built and maintain. Every change is reviewed and tested before it ships.',
    body: [
      'Each harness lives with its project: AGENTS.md and CLAUDE.md files with project rules and mandatory verification gates, custom skills for a spec, plan, analyze and build workflow with explicit acceptance criteria, and implementer and reviewer subagents.',
      'About 75% of the 1,300+ commits in Konfek are AI co-authored and reviewed before merge, and pull requests get an additional AI review (Codex) whose findings I verify. That leaves my time for system architecture, product requirements and the hard engineering problems. AI helps me move faster, but it does not replace engineering judgment.',
    ],
    accountable:
      'I remain fully responsible for every line of code that goes to production. Every AI-assisted contribution is carefully reviewed, validated, and adapted to meet my standards for quality, security, and maintainability.',
  },
  contact: {
    title: "Let's build something",
    sub: 'Open to full-stack roles and freelance projects. Fastest reply via email or WhatsApp.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    namePh: 'Your name',
    emailPh: 'you@company.com',
    msgPh: 'Tell me about the role or project…',
    send: 'Send message',
    note: 'Sends straight to my inbox. I usually reply within a day.',
    sending: 'Sending your message…',
    success: "Thanks, your message is on its way. I'll reply soon.",
    errorGeneric:
      'Something went wrong sending your message. Please try again or email me directly.',
    errorNetwork:
      "Couldn't reach the server. Check your connection and try again.",
    errorVerification:
      "Couldn't confirm you're human. Please try the check again.",
    errorTooLong: 'Your message is a little too long. Shorten it and resend.',
    errorInvalid: 'Some details look off. Check the fields and try again.',
    invalidName: 'Please enter your name (at least 2 characters).',
    invalidEmail: 'Please enter a valid email address.',
    invalidMessage: 'Please add a short message (at least 10 characters).',
    fabOpen: 'Send a message',
    fabClose: 'Close',
    fabWhatsapp: 'Chat on WhatsApp',
  },
  footer: {
    copy: '© 2026 Ronald Terceros - Full-Stack Engineer',
  },
  lightbox: {
    hint: 'Press Esc or click outside to close',
    prev: 'Previous image',
    next: 'Next image',
  },
  colophon: {
    label: 'Colophon',
    text: 'This very page is built with <b>Astro</b> and <b>TypeScript</b>, a hand-rolled EN/ES i18n layer and a <b>zero-dependency client bundle</b>. Static pages, one serverless endpoint, open source.',
    source: 'View source',
  },
};

const es: Content = {
  common: { location: 'Bolivia - Remoto - UTC−4' },
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    education: 'Educación',
    aiDev: 'IA & Dev',
    contact: 'Contacto',
    cv: 'Descargar CV',
  },
  hero: {
    role: 'Ingeniero Full-Stack',
    sub: 'Más de 6 años llevando productos web de la idea a producción, para clientes propios y en equipos remotos.',
    lead: 'Me hago cargo del <b>ciclo completo</b>: arquitectura, aislamiento de datos multi-tenant, control de accesos por rol, CI/CD y soporte en producción. He integrado APIs de terceros, webhooks y funcionalidades con LLM, y he publicado frontends en React como apps web, PWA, de escritorio y Android.',
    coreStack: 'Stack principal',
    tagline: [
      'TypeScript',
      'React - Next.js',
      'Node.js - NestJS',
      'PostgreSQL - Prisma',
      'AWS - Docker - CI/CD',
      'SaaS Multi-tenant',
      'APIs - Webhooks - LLM',
      'PWA - Escritorio - Android',
    ],
  },
  exp: {
    title: 'Trayectoria profesional',
    more: 'Ver más',
    less: 'Ver menos',
    visit: 'Abrir el sitio en producción',
    article: 'Leer el artículo sobre este proyecto',
    sub: 'Más reciente primero. Trabajo en producción en productos propios, con equipos remotos y para clientes internacionales.',
    companies: [
      {
        meta: 'Ingeniero Full-Stack (Freelance), Bolivia (Remoto)',
        when: 'Ene 2026 - Presente',
        roles: [
          {
            client: 'ERP para talleres de confección',
            bullets: [
              'Diseñé y construí, como único responsable, un ERP multi-tenant para una empresa de manufactura textil: pedidos, precios por talla, pagos parciales, reportes, asistencia del personal y un marketplace de proveedores, entregado como cuatro apps (API en NestJS, PWA en React, consola de administración y sitio público en Astro).',
              'Aislamiento entre tenants en dos capas: un middleware de Prisma fail-closed que filtra por tenant cada lectura y escritura, y Row-Level Security en PostgreSQL detrás de un feature flag, ambas cubiertas por tests e2e contra una base de datos real.',
              'Control de accesos en capas: guards globales que deniegan por defecto, redacción de campos sensibles en las respuestas, rate limiting, subidas firmadas y aisladas por tenant con verificación de pertenencia, y tokens hasheados.',
              'Construí un pipeline de OCR con visión independiente del proveedor (Gemini / OpenAI) que convierte fotos de listas de tallas escritas a mano en datos estructurados de pedidos. La salida del modelo se trata como no confiable y se valida con Zod.',
              'Construí un servicio de Windows en Go que lee terminales biométricos Hikvision en la red del cliente y envía los eventos de asistencia a un webhook firmado, con un contrato JSON Schema compartido que genera los esquemas Zod de la API.',
              'Construí una ruta de migración a Clerk sin downtime: un solo guard acepta ambos formatos de token, CI corre la suite e2e completa para cada uno, y el cambio se activa en tiempo de ejecución con posibilidad de rollback.',
              'Despliegues a staging y producción condicionados por CI (Docker Compose, Traefik, Cloudflare), con ~2.200 tests de API y más de 80 migraciones de base de datos.',
            ],
          },
        ],
      },
      {
        meta: 'Ingeniero Full-Stack (Independiente), Bolivia (Remoto)',
        when: 'Mar 2026 - Presente',
        roles: [
          {
            client: 'POS/ERP para restaurantes',
            bullets: [
              'Diseñé y construí, como único desarrollador, un POS/ERP multi-tenant hoy en producción: pedidos con pagos divididos, catálogo con variantes y precios por sucursal, sesiones de caja, inventario, reportes de ventas y equipos por sucursal, con módulos que se activan por tenant.',
              'Integré Clerk para la autenticación: verificación de sesiones en la API, inicio de sesión con Google, invitaciones de equipo y webhooks con firma verificada. El contexto de tenant y sucursal se valida en cada request, con roles leídos de la base para que la revocación sea inmediata.',
              'Protegí la consola interna de operadores con Clerk, un rol de plataforma y Cloudflare Access, cerrando el acceso ante cualquier configuración incompleta, con registro de auditoría de las acciones de operadores.',
              'Un solo código base en React publicado como PWA, app de Windows (Electron) y app de Android (Capacitor), con impresión térmica nativa por USB, Bluetooth y red.',
              'Construí el pipeline de releases de las apps nativas: CI compila, firma, versiona y publica el instalador de Windows y el APK de Android, con actualizaciones OTA, auto-actualización de escritorio y política de actualización forzada.',
              'Entrega automatizada con GitHub Actions: ~1.500 tests, incluidos e2e contra PostgreSQL, despliegues de contenedores con health checks y migraciones retrocompatibles para releases sin downtime.',
            ],
          },
        ],
      },
      {
        meta: 'Desarrollador Full-Stack, Bolivia (Remoto)',
        when: 'Feb 2024 - Ago 2026',
        roles: [
          {
            client: 'Cliente JP',
            bullets: [
              'Lideré la entrega de la plataforma, coordinando al equipo y tomando las decisiones de arquitectura backend en autenticación, pagos y ciclo de vida de los viajes.',
              'Construí el backend en NestJS y PostgreSQL con autenticación JWT y acceso por roles para conductores, pasajeros y administradores.',
              'Entregué un flujo de pagos confiable con Stripe: webhooks, reintentos automáticos y resguardos de consistencia transaccional.',
              'Automaticé el ciclo de vida de los viajes, los recordatorios de cumplimiento y las notificaciones, integrando AWS (S3, SES) y Google Maps.',
              'Configuré CI/CD con GitHub Actions y gestioné despliegues en contenedores en AWS EC2 con Docker y Traefik.',
            ],
          },
          {
            client: 'Cliente JP',
            bullets: [
              'Co-desarrollé un SaaS multi-tenant en NestJS, PostgreSQL y Prisma: arquitectura de backend, lógica de negocio, autenticación y control de acceso.',
              'Endurecí las suscripciones de Stripe y la sincronización con el marketplace de Shopee, resolviendo casos límite en flujos en segundo plano para una facturación y un e-commerce confiables.',
              'Construí funcionalidades de frontend con Next.js y React, incluyendo componentes reutilizables conectados a las integraciones del backend.',
            ],
          },
          {
            client: 'Cliente JP',
            bullets: [
              'Escribí especificaciones OpenAPI para incorporar servicios de terceros al pipeline de generación de adaptadores de una plataforma de integración empresarial (iPaaS).',
              'Trabajé en flujos de autorización OAuth 2.0 para conectores que requerían autenticación con terceros.',
            ],
          },
          {
            client: 'Cliente JP',
            bullets: [
              'Trabajo full-stack (NestJS, Prisma, React) en APIs de backend y funcionalidades de frontend para una plataforma de operaciones de restaurantes.',
            ],
          },
        ],
      },
      {
        meta: 'Desarrollador Full-Stack, Bolivia (Remoto / presencial)',
        when: '2020 - 2024',
        roles: [
          {
            client: 'Cliente BO',
            bullets: [
              'Construí servicios de backend y APIs en Node.js y MongoDB para el procesamiento de encuestas y el análisis de datos.',
              'Construí un servicio de análisis de sentimiento en Python que corría un modelo preentrenado sobre respuestas abiertas.',
              'Moví la mensajería a RabbitMQ para una entrega confiable de correos y notificaciones, y agregué webhooks configurables para actualizaciones orientadas a eventos.',
              'Operé Docker, Kubernetes y CI/CD en GitLab entre staging y producción, con pruebas automatizadas de integración de API.',
              'Construí funcionalidades de frontend en React y Meteor: dashboards en tiempo real, visualizaciones de datos y gestión de encuestas.',
              'Mentoreé a desarrolladores mediante revisiones de código.',
            ],
          },
          {
            client: 'Cliente US, Outsourcing',
            bullets: [
              'Construí el frontend en React y TypeScript (GraphQL, MUI, Redux) para una aplicación de seguimiento de datos de edificios.',
              'Contribuí al backend en NestJS y Firestore.',
            ],
          },
        ],
      },
    ],
  },
  proj: {
    title: 'Proyectos destacados',
    sub: 'Proyectos personales que desarrollé solo, y productos co-desarrollados con equipos para clientes internacionales, todos en producción.',
    view: 'App en vivo',
    techDetails: 'Detalles y tecnología',
    privateRepo: 'Repo privado',
    groups: [
      {
        label: 'Independiente y Freelance',
        note: 'En solitario',
        items: [
          {
            title: 'Khash - ERP / POS Multi-Tenant para Restaurantes',
            year: '2026 - Independiente',
            live: 'En producción',
            alt: 'Khash, ERP / POS Multi-Tenant para Restaurantes, vista previa de la interfaz',
            summary:
              'ERP y POS para restaurantes que gestiona pedidos, inventario, caja y cierre diario en varias sucursales, con apps para web, Android y Windows.',
            product: [
              'ERP y POS SaaS multi-tenant para restaurantes y pequeños negocios que unifica todas las operaciones diarias en una sola plataforma, desde la creación de productos hasta los pagos y el cierre de caja. Los productos del menú se pueden crear a partir de fotos o desde un catálogo base, y ajustarlos rápidamente según cada negocio. El sistema es modular, soporta múltiples sucursales y permite activar solo las funciones necesarias. Cubre pedidos, inventario y gestión de caja en tiempo real, con reportes simples para entender el desempeño del negocio.',
            ],
            tech: 'Backend multi-tenant en NestJS, TypeScript, PostgreSQL y Prisma con aislamiento por tenant y acceso por roles en varias sucursales. El contexto de tenant y sucursal se valida en cada request contra las membresías en base de datos. Un sistema modular permite a cada negocio activar las capacidades que necesita (punto de venta, inventario, caja, recetas, flujos de cocina) desde una sola plataforma compartida, con diseño orientado al dominio que mantiene la lógica de negocio mantenible a medida que crecen los módulos. El POS multiplataforma corre en escritorio y dispositivos táctiles desde una sola base de código React (Vite, Ant Design, Zustand), empaquetado como apps nativas para Android (Capacitor) y Windows (Electron) con soporte para impresoras térmicas de tickets. El inicio de sesión usa Clerk con autenticación de Google, invitaciones de equipo y webhooks con firma verificada. CI compila, firma y publica el instalador de Windows y el APK de Android, con actualizaciones OTA y auto-actualización de escritorio. Monorepo pnpm y Turborepo con contratos Zod compartidos, ~1.500 tests incluidos e2e contra PostgreSQL, CI/CD en GitHub Actions, y Docker y Traefik en un VPS. Usé desarrollo asistido por IA bajo supervisión directa para acelerar la entrega.',
          },
          {
            title: 'Konfek - ERP Multi-Tenant para Manufactura Textil',
            year: '2026 - Freelance',
            live: 'En producción',
            alt: 'Konfek, ERP Multi-Tenant para Manufactura Textil, vista previa de la interfaz',
            summary:
              'ERP textil que gestiona el flujo de pedidos, del ingreso al pedido terminado, con seguimiento por etapas, grupos de tallas y reportes.',
            product: [
              'ERP SaaS multi-tenant para fabricantes textiles que centraliza todo el flujo de pedidos en un solo lugar, desde la primera foto de una prenda hasta el pedido final. En lugar de ingresar los datos manualmente, se toma una foto de la matriz de la prenda y el sistema la interpreta automáticamente, generando la información para revisión. Todas las imágenes se almacenan en la nube y los pedidos se muestran como una galería visual, lo que facilita encontrarlos incluso cuando hay muchos. Se adapta a cada taller con grupos de tallas personalizados, procesamiento por lotes y seguimiento por etapas, además de reportes integrados para monitorear el negocio.',
              'Konfek se ofrece como un producto completo: landing page (konfek.com), consola de administración (admin.konfek.com) y la aplicación en sí (app.konfek.com), con registro autoservicio y 45 días de prueba gratuita.',
            ],
            tech: 'Backend SaaS multi-tenant en NestJS, TypeScript, PostgreSQL y Prisma, con aislamiento por tenant en dos capas: un middleware de Prisma fail-closed que filtra cada query, y seguridad a nivel de fila (RLS) sobre una base de datos Postgres en Neon, con AsyncLocalStorage (ALS) para el contexto de tenant por request. Un pipeline de OCR con visión independiente del proveedor (Gemini / OpenAI) lee fotos de listas de tallas escritas a mano, y su salida se valida con Zod antes de mostrarse. Un servicio de Windows en Go envía los eventos de asistencia de terminales biométricos Hikvision a un webhook firmado. Control de accesos que deniega por defecto y flujos en todo el dominio textil: productos, variantes, atributos de producción, estructuras de precio y estados de pedido. El frontend en React (Vite, Ant Design, TanStack Query, React Hook Form) se instala como PWA y agiliza la gestión de pedidos, el manejo de imágenes y la generación de documentos, con construcción de pedidos por arrastrar y soltar (dnd-kit), subidas a Cloudinary y exportación a Word/Excel. ~2.200 tests de API (unitarios y e2e) y despliegues condicionados por CI con GitHub Actions, Docker y Traefik en un VPS (Contabo).',
          },
        ],
      },
      {
        label: 'Trabajo en Equipo',
        note: 'Co-desarrollado',
        items: [
          {
            title: 'TsunaGo - App de Transporte Asistido',
            year: '2024 - Bolivian Devs',
            live: 'En producción',
            alt: 'TsunaGo, App de Transporte Asistido, vista previa de la interfaz',
            summary:
              'App de transporte asistido que conecta a pacientes y adultos mayores con conductores según sus necesidades de apoyo, desde la reserva hasta el pago.',
            product: [
              'TsunaGo es una plataforma web mobile-first que conecta a personas que necesitan transporte asistido, como pacientes o adultos mayores, con conductores cercanos que pueden brindar ese apoyo. Los usuarios solicitan un viaje, definen el nivel de asistencia requerido y son asignados a un conductor adecuado. Todo el proceso, desde la reserva hasta el pago, se realiza dentro de la app. La asignación se basa en las necesidades de cuidado y no solo en la ubicación, asegurando una mejor experiencia. Los usuarios pueden programar viajes, ver historial y calificar conductores, mientras los conductores gestionan su disponibilidad e ingresos.',
            ],
            tech: 'Backend en NestJS, TypeScript y PostgreSQL (Prisma) con autenticación JWT y acceso por roles para conductores, pasajeros y administradores. Procesamiento de pagos confiable con Stripe (manejo de webhooks, reintentos automáticos y resguardos de consistencia transaccional). Automatización en segundo plano para el ciclo de vida del viaje, recordatorios y notificaciones, más integraciones con AWS (S3, SES) y Google Maps. CI/CD en GitHub Actions con despliegues en contenedores en AWS EC2 usando Docker y Traefik.',
          },
          {
            title: 'Makevi - SaaS para Gestión de Tiendas Shopee',
            year: '2024 - Bolivian Devs',
            live: 'En producción',
            alt: 'Makevi, SaaS para Gestión de Tiendas Shopee, vista previa de la interfaz',
            summary:
              'Gestión de tiendas Shopee en un solo lugar: publicaciones, inventario, pedidos y analítica de ventas, con menos trabajo manual.',
            product: [
              'Makevi es una plataforma que simplifica la gestión de tiendas en Shopee al centralizar todas las operaciones principales en un solo lugar. Reúne productos, inventario, pedidos y análisis de ventas en un sistema unificado, reduciendo el trabajo manual y mejorando la eficiencia operativa.',
            ],
            tech: 'SaaS multi-tenant en NestJS, TypeScript, PostgreSQL y Prisma. Suscripciones de Stripe, sincronización con el marketplace de Shopee y AWS para facturación, e-commerce y comunicaciones con clientes. Flujos en segundo plano para sincronización de datos y automatización de facturación, con validación de entradas, logging estructurado, documentación de API, monitoreo de salud y pruebas automatizadas. Dockerfile multi-etapa publicado a AWS ECR/ECS con GitHub Actions. Funcionalidades de frontend en Next.js y React.',
          },
        ],
      },
    ],
  },
  edu: {
    title: 'Formación e idiomas',
    languages: 'Idiomas',
    items: [
      {
        title: 'Programa de Investigación y Desarrollo',
        inst: 'Jala Foundation. Formación intensiva en ingeniería de software con desarrollo práctico en un proyecto en producción.',
      },
      {
        title: 'Formación en Desarrollo de Software Comercial',
        inst: 'Jala Foundation. Formación intensiva en desarrollo de software comercial y buenas prácticas de ingeniería.',
      },
      {
        title: 'Técnico Superior en Sistemas Informáticos',
        inst: 'Instituto CEFTE, Bolivia. Programa técnico superior de 3 años.',
      },
    ],
    langs: [
      { name: 'Inglés', level: 'Intermedio-alto (B2)' },
      { name: 'Español', level: 'Nativo' },
    ],
  },
  aiDev: {
    eyebrow: 'IA & Dev',
    title: 'Cómo trabajo con agentes de IA',
    lead: 'Los agentes de IA son parte de mi flujo de trabajo diario, dirigidos mediante harnesses versionados que construí y mantengo. Cada cambio se revisa y se prueba antes de llegar a producción.',
    body: [
      'Cada harness vive con su proyecto: archivos AGENTS.md y CLAUDE.md con reglas del proyecto y verificaciones obligatorias, skills propias para un flujo de especificación, plan, análisis y construcción con criterios de aceptación explícitos, y subagentes implementadores y revisores.',
      'Cerca del 75% de los más de 1.300 commits de Konfek son co-escritos con IA y revisados antes del merge, y los pull requests reciben además una revisión de IA (Codex) cuyos hallazgos verifico. Eso me deja tiempo para la arquitectura de sistemas, los requisitos del producto y los problemas de ingeniería difíciles. La IA me ayuda a avanzar más rápido, pero no reemplaza el criterio de ingeniería.',
    ],
    accountable:
      'Soy completamente responsable de cada línea de código que llega a producción. Todo lo generado con asistencia de IA es revisado, validado y ajustado para cumplir con estándares de calidad, seguridad y mantenibilidad.',
  },
  contact: {
    title: 'Construyamos algo',
    sub: 'Disponible para roles full-stack y proyectos freelance. Respuesta más rápida por email o WhatsApp.',
    name: 'Nombre',
    email: 'Email',
    message: 'Mensaje',
    namePh: 'Tu nombre',
    emailPh: 'tú@empresa.com',
    msgPh: 'Cuéntame sobre el rol o el proyecto…',
    send: 'Enviar mensaje',
    note: 'Llega directo a mi bandeja. Suelo responder en un día.',
    sending: 'Enviando tu mensaje…',
    success: 'Gracias, tu mensaje está en camino. Te responderé pronto.',
    errorGeneric:
      'Algo salió mal al enviar tu mensaje. Inténtalo de nuevo o escríbeme directamente.',
    errorNetwork:
      'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
    errorVerification:
      'No pudimos confirmar que eres humano. Vuelve a hacer la verificación.',
    errorTooLong: 'Tu mensaje es un poco largo. Acórtalo y vuelve a enviarlo.',
    errorInvalid:
      'Algunos datos no se ven bien. Revisa los campos e inténtalo de nuevo.',
    invalidName: 'Ingresa tu nombre (al menos 2 caracteres).',
    invalidEmail: 'Ingresa un correo electrónico válido.',
    invalidMessage: 'Escribe un mensaje breve (al menos 10 caracteres).',
    fabOpen: 'Enviar un mensaje',
    fabClose: 'Cerrar',
    fabWhatsapp: 'Escribir por WhatsApp',
  },
  footer: {
    copy: '© 2026 Ronald Terceros - Ingeniero Full-Stack',
  },
  lightbox: {
    hint: 'Pulsa Esc o haz clic fuera para cerrar',
    prev: 'Imagen anterior',
    next: 'Imagen siguiente',
  },
  colophon: {
    label: 'Colofón',
    text: 'Esta página está hecha con <b>Astro</b> y <b>TypeScript</b>, una capa i18n EN/ES propia y un <b>bundle de cliente sin dependencias</b>. Páginas estáticas, un endpoint serverless, open source.',
    source: 'Ver código',
  },
};

export type Lang = 'en' | 'es';

export const content: Record<Lang, Content> = { en, es };

export const defaultLang: Lang = 'en';

/** The locale used for server-rendered HTML (what the swap restores "en" to). */
export const dict: Content = content[defaultLang];
