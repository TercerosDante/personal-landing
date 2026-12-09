/**
 * Structural experience data. Company/role NAMES (proper nouns) and tech TAGS
 * stay here; metas, dates, client labels and descriptions live in
 * `src/i18n/content.ts` under `exp.companies[i]` (same order).
 */
export interface Tag {
  label: string;
  hot?: boolean;
}

export interface Role {
  name: string;
  /** Live production site, when there is a public one. */
  link?: string;
  /** Third-party article about the project, for products with no public site. */
  article?: string;
  tags: Tag[];
}

export interface Company {
  name: string;
  roles: Role[];
}

export const experience: Company[] = [
  {
    name: 'Konfek',
    roles: [
      {
        name: 'konfek.com',
        link: 'https://www.konfek.com',
        tags: [
          { label: 'NestJS' },
          { label: 'TypeScript' },
          { label: 'PostgreSQL' },
          { label: 'Prisma' },
          { label: 'Multi-tenant · RLS', hot: true },
          { label: 'Vision OCR', hot: true },
          { label: 'Zod' },
          { label: 'React PWA' },
          { label: 'Go' },
          { label: 'Clerk' },
          { label: 'Docker' },
          { label: 'Traefik' },
          { label: 'Cloudflare' },
        ],
      },
    ],
  },
  {
    name: 'Khash',
    roles: [
      {
        name: 'khash.app',
        link: 'https://www.khash.app',
        tags: [
          { label: 'NestJS' },
          { label: 'TypeScript' },
          { label: 'PostgreSQL' },
          { label: 'React' },
          { label: 'Multi-tenant', hot: true },
          { label: 'Clerk' },
          { label: 'Cloudflare Access' },
          { label: 'Electron' },
          { label: 'Capacitor' },
          { label: 'Thermal printing', hot: true },
          { label: 'GitHub Actions' },
        ],
      },
    ],
  },
  {
    name: 'Bolivian Devs',
    roles: [
      {
        name: 'TsunaGo',
        link: 'https://tsuna-gou.jp',
        tags: [
          { label: 'NestJS' },
          { label: 'TypeScript' },
          { label: 'PostgreSQL' },
          { label: 'Prisma' },
          { label: 'JWT · RBAC' },
          { label: 'Stripe', hot: true },
          { label: 'AWS' },
          { label: 'Google Maps' },
          { label: 'GitHub Actions' },
          { label: 'Docker' },
          { label: 'Traefik' },
        ],
      },
      {
        name: 'Makevi',
        link: 'https://makevi.jp',
        tags: [
          { label: 'NestJS 11' },
          { label: 'Prisma 6' },
          { label: 'PostgreSQL' },
          { label: 'Stripe', hot: true },
          { label: 'Shopee OAuth', hot: true },
          { label: 'Next.js 15' },
          { label: 'React 19' },
          { label: 'MUI' },
          { label: 'TanStack Query' },
          { label: 'Zod' },
        ],
      },
      {
        name: 'Joint',
        link: 'https://joint-data.com/',
        tags: [
          { label: 'OpenAPI' },
          { label: 'OAuth 2.0' },
          { label: 'iPaaS' },
          { label: 'Integrations' },
        ],
      },
      {
        name: 'RING',
        tags: [{ label: 'NestJS' }, { label: 'Prisma' }, { label: 'React' }],
      },
    ],
  },
  {
    name: 'Jalasoft',
    roles: [
      {
        name: 'Cosmic Latte',
        article:
          'https://www.jalasoft.com/blog/four-ways-in-which-jalasoft-is-innovating#:~:text=Data%20Collection%20Solution%3A%20Cosmic%20Latte',
        tags: [
          { label: 'Node.js' },
          { label: 'MongoDB' },
          { label: 'Python' },
          { label: 'Sentiment Analysis', hot: true },
          { label: 'RabbitMQ' },
          { label: 'Docker' },
          { label: 'Kubernetes' },
          { label: 'GitLab CI' },
          { label: 'React' },
          { label: 'Meteor' },
        ],
      },
      {
        name: 'Smart Building Utility Management',
        tags: [
          { label: 'React' },
          { label: 'TypeScript' },
          { label: 'GraphQL' },
          { label: 'MUI' },
          { label: 'Redux' },
          { label: 'NestJS' },
          { label: 'Firestore' },
        ],
      },
    ],
  },
];
