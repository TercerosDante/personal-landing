/**
 * Copy for the project pages (`/projects/<slug>`), in both locales.
 *
 * Kept apart from `content.ts` so the home page does not ship it: each project
 * page embeds only its own Spanish entry (under `case`) plus the shared labels
 * (`caseUi`). `Record<Lang, ...>` keeps en/es in the same shape; section and
 * item counts must be kept in sync by hand.
 *
 * Structure (cover image, stack tags, links) comes from `src/data/projects.ts`,
 * matched by `slug`.
 */
import type { Lang } from './content';
import type { ProjectSlug } from '../data/projects';

export interface CaseSection {
  title: string;
  /** Paragraphs. */
  body?: string[];
  /** Named parts of the system (apps, services), shown as a list. */
  items?: { name: string; text: string }[];
}

export interface CaseDiagramCopy {
  caption: string;
  /** Tiers top to bottom, same shape as `caseMedia[slug].diagram.tiers`. */
  tiers: { label: string; nodes: string[] }[];
}

export interface CaseCopy {
  name: string;
  tagline: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: CaseSection[];
  /** Labels of the architecture diagram, when the project has one. */
  diagram?: CaseDiagramCopy;
  /** Closing note above the contact button. */
  closing: string;
}

export interface CaseUi {
  back: string;
  stack: string;
  contact: string;
  more: string;
}

export const caseUi: Record<Lang, CaseUi> = {
  en: {
    back: 'All projects',
    stack: 'Stack',
    contact: 'Get in touch',
    more: 'More projects',
  },
  es: {
    back: 'Todos los proyectos',
    stack: 'Stack',
    contact: 'Contactar',
    more: 'Más proyectos',
  },
};

export const cases: Record<ProjectSlug, Record<Lang, CaseCopy>> = {
  khash: {
    en: {
      name: 'Khash',
      tagline: 'Multi-tenant ERP and POS for restaurants',
      intro:
        'Restaurant ERP and POS that runs orders, inventory, cash and end-of-day closing across locations. I designed and built it as the sole developer, and it is in production.',
      facts: [
        { label: 'Role', value: 'Sole developer' },
        { label: 'Period', value: 'Mar 2026 - Present' },
        { label: 'Type', value: 'Independent product' },
        { label: 'Status', value: 'In production' },
      ],
      sections: [
        {
          title: 'The product',
          body: [
            'Multi-tenant SaaS ERP and POS for restaurants and small businesses that unifies daily operations in a single platform, from product setup to payments and end-of-day closing. Menu items can be created from photos or a ready catalog and adjusted quickly to fit each business.',
            'It covers orders with split payments, a catalog with variants and per-branch prices, cash sessions, inventory, sales reports and multi-branch teams. Each business enables only the modules it needs.',
          ],
        },
        {
          title: 'One platform, several apps',
          items: [
            {
              name: 'API',
              text: 'NestJS, TypeScript, PostgreSQL and Prisma. One modular backend serves every client app.',
            },
            {
              name: 'POS web app',
              text: 'React with Vite, Ant Design and Zustand. Runs on desktop and touch devices and installs as a PWA.',
            },
            {
              name: 'Windows app',
              text: 'The same React codebase packaged with Electron, with desktop auto-update.',
            },
            {
              name: 'Android app',
              text: 'The same codebase packaged with Capacitor, with over-the-air updates.',
            },
            {
              name: 'Operator console',
              text: 'Internal console for running the platform, behind Clerk, a platform role and Cloudflare Access.',
            },
            {
              name: 'Public site',
              text: 'The landing page at khash.app.',
            },
          ],
        },
        {
          title: 'Tenants, branches and modules',
          body: [
            'Every request carries a tenant and a branch, and both are validated against the memberships stored in the database. Roles are read from the database too, so revoking access takes effect immediately.',
            'A modular system lets each business turn on the capabilities it needs (point of sale, inventory, cash, recipes, kitchen workflows) on one shared platform. Domain-driven design keeps the business logic maintainable as modules grow.',
          ],
        },
        {
          title: 'Sign-in and access',
          body: [
            'Sign-in runs on Clerk: session verification in the API, Google sign-in, team invitations and signature-verified webhooks.',
            'The operator console sits behind Clerk, a platform role and Cloudflare Access. It fails closed when misconfigured and keeps an audit log of operator actions.',
          ],
        },
        {
          title: 'Native apps and releases',
          body: [
            'A single React codebase ships as a PWA, a Windows app (Electron) and an Android app (Capacitor), with native thermal receipt printing over USB, Bluetooth and network.',
            'CI builds, signs, versions and publishes the Windows installer and the Android APK, with over-the-air updates, desktop auto-update and a forced-update policy.',
          ],
        },
        {
          title: 'Testing and delivery',
          body: [
            'A pnpm and Turborepo monorepo with shared Zod contracts, and about 1,500 tests including e2e against PostgreSQL.',
            'GitHub Actions deploys containers with health checks (Docker and Traefik on a VPS). Migrations stay backward-compatible so releases need no downtime.',
          ],
        },
        {
          title: 'Working with AI',
          body: [
            'AI-assisted development was used under direct supervision to speed up delivery. Every change is reviewed and tested before it ships.',
          ],
        },
      ],
      diagram: {
        caption:
          'How the parts connect: every client app talks to one API, which owns the data.',
        tiers: [
          {
            label: 'Client apps',
            nodes: [
              'POS web app',
              'Windows app',
              'Android app',
              'Operator console',
            ],
          },
          { label: 'Backend', nodes: ['API', 'Sign-in'] },
          { label: 'Data', nodes: ['Database'] },
        ],
      },
      closing:
        'The repository is private. I can walk you through the code and the decisions behind it on a call.',
    },
    es: {
      name: 'Khash',
      tagline: 'ERP y POS multi-tenant para restaurantes',
      intro:
        'ERP y POS para restaurantes que gestiona pedidos, inventario, caja y cierre diario en varias sucursales. Lo diseñé y construí como único desarrollador, y está en producción.',
      facts: [
        { label: 'Rol', value: 'Único desarrollador' },
        { label: 'Periodo', value: 'Mar 2026 - Presente' },
        { label: 'Tipo', value: 'Producto independiente' },
        { label: 'Estado', value: 'En producción' },
      ],
      sections: [
        {
          title: 'El producto',
          body: [
            'ERP y POS SaaS multi-tenant para restaurantes y pequeños negocios que unifica las operaciones diarias en una sola plataforma, desde la creación de productos hasta los pagos y el cierre de caja. Los productos del menú se pueden crear a partir de fotos o desde un catálogo base, y ajustarlos rápidamente según cada negocio.',
            'Cubre pedidos con pagos divididos, catálogo con variantes y precios por sucursal, sesiones de caja, inventario, reportes de ventas y equipos por sucursal. Cada negocio activa solo los módulos que necesita.',
          ],
        },
        {
          title: 'Una plataforma, varias apps',
          items: [
            {
              name: 'API',
              text: 'NestJS, TypeScript, PostgreSQL y Prisma. Un backend modular atiende a todas las apps cliente.',
            },
            {
              name: 'App web del POS',
              text: 'React con Vite, Ant Design y Zustand. Corre en escritorio y dispositivos táctiles y se instala como PWA.',
            },
            {
              name: 'App de Windows',
              text: 'El mismo código React empaquetado con Electron, con auto-actualización de escritorio.',
            },
            {
              name: 'App de Android',
              text: 'El mismo código empaquetado con Capacitor, con actualizaciones OTA.',
            },
            {
              name: 'Consola de operadores',
              text: 'Consola interna para operar la plataforma, detrás de Clerk, un rol de plataforma y Cloudflare Access.',
            },
            {
              name: 'Sitio público',
              text: 'La landing page en khash.app.',
            },
          ],
        },
        {
          title: 'Tenants, sucursales y módulos',
          body: [
            'Cada request lleva un tenant y una sucursal, y ambos se validan contra las membresías guardadas en la base de datos. Los roles también se leen de la base, así que revocar un acceso tiene efecto inmediato.',
            'Un sistema modular permite a cada negocio activar las capacidades que necesita (punto de venta, inventario, caja, recetas, flujos de cocina) sobre una sola plataforma compartida. El diseño orientado al dominio mantiene la lógica de negocio mantenible a medida que crecen los módulos.',
          ],
        },
        {
          title: 'Inicio de sesión y accesos',
          body: [
            'El inicio de sesión usa Clerk: verificación de sesiones en la API, inicio de sesión con Google, invitaciones de equipo y webhooks con firma verificada.',
            'La consola de operadores está detrás de Clerk, un rol de plataforma y Cloudflare Access. Cierra el acceso ante cualquier configuración incompleta y guarda un registro de auditoría de las acciones de operadores.',
          ],
        },
        {
          title: 'Apps nativas y releases',
        },
        {
          title: 'Pruebas y entrega',
          body: [
            'Monorepo pnpm y Turborepo con contratos Zod compartidos, y cerca de 1.500 tests, incluidos e2e contra PostgreSQL.',
            'GitHub Actions despliega contenedores con health checks (Docker y Traefik en un VPS). Las migraciones se mantienen retrocompatibles para publicar sin downtime.',
          ],
        },
        {
          title: 'Trabajo con IA',
          body: [
            'Usé desarrollo asistido por IA bajo supervisión directa para acelerar la entrega. Cada cambio se revisa y se prueba antes de publicarse.',
          ],
        },
      ],
      diagram: {
        caption:
          'Cómo se conectan las partes: todas las apps cliente hablan con una sola API, que es dueña de los datos.',
        tiers: [
          {
            label: 'Apps cliente',
            nodes: [
              'App web del POS',
              'App de Windows',
              'App de Android',
              'Consola de operadores',
            ],
          },
          { label: 'Backend', nodes: ['API', 'Inicio de sesión'] },
          { label: 'Datos', nodes: ['Base de datos'] },
        ],
      },
      closing:
        'El repositorio es privado. Puedo mostrarte el código y las decisiones detrás de él en una llamada.',
    },
  },

  konfek: {
    en: {
      name: 'Konfek',
      tagline: 'Multi-tenant ERP for textile manufacturing',
      intro:
        'Textile ERP that manages the whole order workflow, from the first photo of a garment to the finished order. I designed and built it as sole maintainer for a textile manufacturer, and it is in production.',
      facts: [
        { label: 'Role', value: 'Sole maintainer' },
        { label: 'Period', value: 'Jan 2026 - Present' },
        { label: 'Type', value: 'Freelance' },
        { label: 'Status', value: 'In production' },
      ],
      sections: [
        {
          title: 'The product',
          body: [
            'Multi-tenant SaaS ERP for textile manufacturers that centralizes the entire order workflow in one place. Images are stored in the cloud and orders are shown as a visual gallery, which makes them easy to find even at scale. It adapts to each workshop with custom size groups, batch processing and stage tracking.',
            'It covers orders, per-size pricing, partial payments, reports, staff attendance and a supplier marketplace, with self-serve signup and a 45-day free trial.',
          ],
        },
        {
          title: 'Four apps and an agent',
          items: [
            {
              name: 'API',
              text: 'NestJS, TypeScript and Prisma on a Neon Postgres database.',
            },
            {
              name: 'App',
              text: 'app.konfek.com. A React PWA (Vite, Ant Design, TanStack Query, React Hook Form) with drag-and-drop order building, Cloudinary uploads and Word/Excel export.',
            },
            {
              name: 'Admin console',
              text: 'admin.konfek.com. The administration console of the platform.',
            },
            {
              name: 'Public site',
              text: 'konfek.com. The landing page, built with Astro, with self-serve signup.',
            },
            {
              name: 'Attendance agent',
              text: 'A Go Windows service that runs on the customer network and reads biometric terminals.',
            },
          ],
        },
        {
          title: 'Tenant isolation in two layers',
          body: [
            'A fail-closed Prisma middleware scopes every read and write by tenant, with AsyncLocalStorage carrying the tenant context of each request.',
            'PostgreSQL Row-Level Security adds a second layer inside the database, behind a feature flag. Both layers are covered by e2e tests against a real database.',
          ],
        },
        {
          title: 'Access control',
          body: [
            'Global guards deny by default. On top of them: response redaction for sensitive fields, rate limiting, signed tenant-scoped uploads with ownership checks, and hashed tokens.',
            'The move to Clerk had no downtime. One auth guard accepts both token formats, CI runs the full e2e suite for each, and the cutover is a runtime switch with rollback.',
          ],
        },
        {
          title: 'From a photo to an order',
          body: [
            'Workshops write their size lists by hand. Instead of typing them in, the user takes a photo and a vision OCR pipeline turns it into structured order data for review.',
            'The pipeline is provider-agnostic (Gemini / OpenAI). Model output is treated as untrusted and validated with Zod before users see it.',
          ],
        },
        {
          title: 'Attendance from biometric terminals',
          body: [
            'A Go Windows service reads Hikvision biometric terminals on the customer network and pushes attendance events to a signed webhook.',
            'A shared JSON Schema contract generates the Zod schemas of the API, so the agent and the API validate the same shape.',
          ],
        },
        {
          title: 'Testing and delivery',
          body: [
            'About 2,200 API tests (unit and e2e) and more than 80 database migrations.',
            'Deploys to staging and production are gated by CI: GitHub Actions, Docker Compose and Traefik on a VPS, behind Cloudflare.',
          ],
        },
        {
          title: 'Working with AI',
          body: [
            'About 75% of the 1,300+ commits are AI co-authored and reviewed before merge, and pull requests get an additional AI review (Codex) whose findings I verify.',
            'The harness lives in the repository: AGENTS.md and CLAUDE.md files with project rules and mandatory verification gates, custom skills for a spec, plan, analyze and build workflow, and implementer and reviewer subagents.',
          ],
        },
      ],
      diagram: {
        caption:
          'How the parts connect: the apps and the attendance agent talk to one API, which owns the data.',
        tiers: [
          {
            label: 'Client apps',
            nodes: ['App', 'Admin console', 'Public site', 'Attendance agent'],
          },
          { label: 'Backend', nodes: ['API', 'Sign-in', 'Vision OCR'] },
          { label: 'Data', nodes: ['Database', 'Images'] },
        ],
      },
      closing:
        'The repository is private. I can walk you through the code and the decisions behind it on a call.',
    },
    es: {
      name: 'Konfek',
      tagline: 'ERP multi-tenant para manufactura textil',
      intro:
        'ERP textil que gestiona todo el flujo de pedidos, desde la primera foto de una prenda hasta el pedido terminado. Lo diseñé y construí como único responsable para una empresa de manufactura textil, y está en producción.',
      facts: [
        { label: 'Rol', value: 'Único responsable' },
        { label: 'Periodo', value: 'Ene 2026 - Presente' },
        { label: 'Tipo', value: 'Freelance' },
        { label: 'Estado', value: 'En producción' },
      ],
      sections: [
        {
          title: 'El producto',
          body: [
            'ERP SaaS multi-tenant para fabricantes textiles que centraliza todo el flujo de pedidos en un solo lugar. Las imágenes se almacenan en la nube y los pedidos se muestran como una galería visual, lo que facilita encontrarlos incluso cuando hay muchos. Se adapta a cada taller con grupos de tallas personalizados, procesamiento por lotes y seguimiento por etapas.',
            'Cubre pedidos, precios por talla, pagos parciales, reportes, asistencia del personal y un marketplace de proveedores, con registro autoservicio y 45 días de prueba gratuita.',
          ],
        },
        {
          title: 'Cuatro apps y un agente',
          items: [
            {
              name: 'API',
              text: 'NestJS, TypeScript y Prisma sobre una base de datos Postgres en Neon.',
            },
            {
              name: 'App',
              text: 'app.konfek.com. Una PWA en React (Vite, Ant Design, TanStack Query, React Hook Form) con construcción de pedidos por arrastrar y soltar, subidas a Cloudinary y exportación a Word/Excel.',
            },
            {
              name: 'Consola de administración',
              text: 'admin.konfek.com. La consola de administración de la plataforma.',
            },
            {
              name: 'Sitio público',
              text: 'konfek.com. La landing page, hecha con Astro, con registro autoservicio.',
            },
            {
              name: 'Agente de asistencia',
              text: 'Un servicio de Windows en Go que corre en la red del cliente y lee terminales biométricos.',
            },
          ],
        },
        {
          title: 'Aislamiento entre tenants en dos capas',
          body: [
            'Un middleware de Prisma fail-closed filtra por tenant cada lectura y escritura, con AsyncLocalStorage para llevar el contexto de tenant de cada request.',
            'Row-Level Security en PostgreSQL agrega una segunda capa dentro de la base de datos, detrás de un feature flag. Ambas capas están cubiertas por tests e2e contra una base de datos real.',
          ],
        },
        {
          title: 'Control de accesos',
          body: [
            'Los guards globales deniegan por defecto. Sobre ellos: redacción de campos sensibles en las respuestas, rate limiting, subidas firmadas y aisladas por tenant con verificación de pertenencia, y tokens hasheados.',
            'La migración a Clerk se hizo sin downtime. Un solo guard acepta ambos formatos de token, CI corre la suite e2e completa para cada uno, y el cambio se activa en tiempo de ejecución con posibilidad de rollback.',
          ],
        },
        {
          title: 'De una foto a un pedido',
          body: [
            'Los talleres escriben sus listas de tallas a mano. En lugar de transcribirlas, el usuario toma una foto y un pipeline de OCR con visión la convierte en datos estructurados del pedido para revisión.',
            'El pipeline es independiente del proveedor (Gemini / OpenAI). La salida del modelo se trata como no confiable y se valida con Zod antes de mostrarse.',
          ],
        },
        {
          title: 'Asistencia desde terminales biométricos',
          body: [
            'Un servicio de Windows en Go lee terminales biométricos Hikvision en la red del cliente y envía los eventos de asistencia a un webhook firmado.',
            'Un contrato JSON Schema compartido genera los esquemas Zod de la API, así el agente y la API validan la misma forma.',
          ],
        },
        {
          title: 'Pruebas y entrega',
          body: [
            'Cerca de 2.200 tests de API (unitarios y e2e) y más de 80 migraciones de base de datos.',
            'Los despliegues a staging y producción están condicionados por CI: GitHub Actions, Docker Compose y Traefik en un VPS, detrás de Cloudflare.',
          ],
        },
        {
          title: 'Trabajo con IA',
          body: [
            'Cerca del 75% de los más de 1.300 commits son co-escritos con IA y revisados antes del merge, y los pull requests reciben una revisión adicional de IA (Codex) cuyos hallazgos verifico.',
            'El harness vive en el repositorio: archivos AGENTS.md y CLAUDE.md con reglas del proyecto y controles de verificación obligatorios, skills propias para un flujo de spec, plan, análisis y build, y subagentes implementador y revisor.',
          ],
        },
      ],
      diagram: {
        caption:
          'Cómo se conectan las partes: las apps y el agente de asistencia hablan con una sola API, que es dueña de los datos.',
        tiers: [
          {
            label: 'Apps cliente',
            nodes: [
              'App',
              'Consola de administración',
              'Sitio público',
              'Agente de asistencia',
            ],
          },
          {
            label: 'Backend',
            nodes: ['API', 'Inicio de sesión', 'OCR con visión'],
          },
          { label: 'Datos', nodes: ['Base de datos', 'Imágenes'] },
        ],
      },
      closing:
        'El repositorio es privado. Puedo mostrarte el código y las decisiones detrás de él en una llamada.',
    },
  },

  tsunago: {
    en: {
      name: 'TsunaGo',
      tagline: 'Assisted transportation app',
      intro:
        'Assisted transportation app that matches patients and older adults with drivers based on care needs, from booking to payment. Built with the team at Bolivian Devs for a client in Japan.',
      facts: [
        { label: 'Role', value: 'Delivery lead, backend' },
        { label: 'Year', value: '2024' },
        { label: 'Team', value: 'Bolivian Devs' },
        { label: 'Status', value: 'In production' },
      ],
      sections: [
        {
          title: 'The product',
          body: [
            'TsunaGo is a mobile-first web platform that connects people who need assisted transportation, such as patients or older adults, with nearby drivers who can provide the required support. Matching is based on care needs rather than only location.',
            'Users request a ride, set the level of assistance, schedule trips, view their history and rate drivers. Drivers manage their availability and earnings. Booking and payment both happen inside the app.',
          ],
        },
        {
          title: 'My part',
          body: [
            'I led delivery of the platform, coordinating the team and owning the backend architecture across auth, payments and the ride lifecycle.',
          ],
        },
        {
          title: 'Backend and integrations',
          body: [
            'NestJS, TypeScript and PostgreSQL (Prisma), with JWT authentication and role-based access for drivers, passengers and admins.',
            'Stripe payments with webhook handling, automated retries and transaction-consistency safeguards. Background automation covers the ride lifecycle, compliance reminders and notifications, with AWS (S3, SES) and Google Maps.',
          ],
        },
        {
          title: 'Delivery',
          body: [
            'CI/CD on GitHub Actions, with containerized deployments on AWS EC2 using Docker and Traefik.',
          ],
        },
      ],
      closing:
        'The code belongs to the client, so this page stays at a high level. I am happy to talk through the architecture and my part in it.',
    },
    es: {
      name: 'TsunaGo',
      tagline: 'App de transporte asistido',
      intro:
        'App de transporte asistido que conecta a pacientes y adultos mayores con conductores según sus necesidades de apoyo, desde la reserva hasta el pago. Construida con el equipo de Bolivian Devs para un cliente en Japón.',
      facts: [
        { label: 'Rol', value: 'Líder de entrega, backend' },
        { label: 'Año', value: '2024' },
        { label: 'Equipo', value: 'Bolivian Devs' },
        { label: 'Estado', value: 'En producción' },
      ],
      sections: [
        {
          title: 'El producto',
          body: [
            'TsunaGo es una plataforma web mobile-first que conecta a personas que necesitan transporte asistido, como pacientes o adultos mayores, con conductores cercanos que pueden brindar ese apoyo. La asignación se basa en las necesidades de cuidado y no solo en la ubicación.',
            'Los usuarios solicitan un viaje, definen el nivel de asistencia, programan viajes, ven su historial y califican conductores. Los conductores gestionan su disponibilidad e ingresos. La reserva y el pago se hacen dentro de la app.',
          ],
        },
        {
          title: 'Mi parte',
          body: [
            'Lideré la entrega de la plataforma, coordinando al equipo y tomando las decisiones de arquitectura backend en autenticación, pagos y ciclo de vida de los viajes.',
          ],
        },
        {
          title: 'Backend e integraciones',
          body: [
            'NestJS, TypeScript y PostgreSQL (Prisma), con autenticación JWT y acceso por roles para conductores, pasajeros y administradores.',
            'Pagos con Stripe: manejo de webhooks, reintentos automáticos y resguardos de consistencia transaccional. La automatización en segundo plano cubre el ciclo de vida del viaje, los recordatorios de cumplimiento y las notificaciones, con AWS (S3, SES) y Google Maps.',
          ],
        },
        {
          title: 'Entrega',
          body: [
            'CI/CD en GitHub Actions, con despliegues en contenedores en AWS EC2 usando Docker y Traefik.',
          ],
        },
      ],
      closing:
        'El código pertenece al cliente, por eso esta página se queda en un nivel general. Con gusto conversamos sobre la arquitectura y mi parte en ella.',
    },
  },

  makevi: {
    en: {
      name: 'Makevi',
      tagline: 'SaaS for Shopee store management',
      intro:
        'Shopee store management in one place: listings, inventory, orders and sales analytics, with less manual work. Co-developed with the team at Bolivian Devs for a client in Japan.',
      facts: [
        { label: 'Role', value: 'Full-stack co-developer' },
        { label: 'Year', value: '2024' },
        { label: 'Team', value: 'Bolivian Devs' },
        { label: 'Status', value: 'In production' },
      ],
      sections: [
        {
          title: 'The product',
          body: [
            'Makevi simplifies Shopee store management by bringing the core operations into one place. It centralizes product listings, inventory, order processing and sales analytics in a single system, reducing manual work.',
          ],
        },
        {
          title: 'My part',
          body: [
            'I co-developed the platform: backend architecture, business logic, auth and access control.',
            'I hardened Stripe subscriptions and the Shopee marketplace sync, resolving edge cases in the background workflows. On the frontend I built Next.js and React features, including reusable UI components wired to the backend integrations.',
          ],
        },
        {
          title: 'Platform',
          body: [
            'Multi-tenant SaaS in NestJS, TypeScript, PostgreSQL and Prisma. Stripe subscriptions, Shopee marketplace synchronization and AWS cover billing, e-commerce and customer communications.',
            'Background workflows handle data synchronization and billing automation, with input validation, structured logging, API documentation, health monitoring and automated testing.',
          ],
        },
        {
          title: 'Delivery',
          body: [
            'A multi-stage Dockerfile shipped to AWS ECR/ECS through GitHub Actions.',
          ],
        },
      ],
      closing:
        'The code belongs to the client, so this page stays at a high level. I am happy to talk through the architecture and my part in it.',
    },
    es: {
      name: 'Makevi',
      tagline: 'SaaS para gestión de tiendas Shopee',
      intro:
        'Gestión de tiendas Shopee en un solo lugar: publicaciones, inventario, pedidos y analítica de ventas, con menos trabajo manual. Co-desarrollado con el equipo de Bolivian Devs para un cliente en Japón.',
      facts: [
        { label: 'Rol', value: 'Co-desarrollador full-stack' },
        { label: 'Año', value: '2024' },
        { label: 'Equipo', value: 'Bolivian Devs' },
        { label: 'Estado', value: 'En producción' },
      ],
      sections: [
        {
          title: 'El producto',
          body: [
            'Makevi simplifica la gestión de tiendas en Shopee al reunir las operaciones principales en un solo lugar. Centraliza productos, inventario, pedidos y análisis de ventas en un sistema unificado, reduciendo el trabajo manual.',
          ],
        },
        {
          title: 'Mi parte',
          body: [
            'Co-desarrollé la plataforma: arquitectura de backend, lógica de negocio, autenticación y control de acceso.',
            'Endurecí las suscripciones de Stripe y la sincronización con el marketplace de Shopee, resolviendo casos límite en los flujos en segundo plano. En el frontend construí funcionalidades con Next.js y React, incluyendo componentes reutilizables conectados a las integraciones del backend.',
          ],
        },
        {
          title: 'Plataforma',
          body: [
            'SaaS multi-tenant en NestJS, TypeScript, PostgreSQL y Prisma. Las suscripciones de Stripe, la sincronización con el marketplace de Shopee y AWS cubren facturación, e-commerce y comunicaciones con clientes.',
            'Los flujos en segundo plano se encargan de la sincronización de datos y la automatización de facturación, con validación de entradas, logging estructurado, documentación de API, monitoreo de salud y pruebas automatizadas.',
          ],
        },
        {
          title: 'Entrega',
          body: [
            'Dockerfile multi-etapa publicado a AWS ECR/ECS con GitHub Actions.',
          ],
        },
      ],
      closing:
        'El código pertenece al cliente, por eso esta página se queda en un nivel general. Con gusto conversamos sobre la arquitectura y mi parte en ella.',
    },
  },
};
