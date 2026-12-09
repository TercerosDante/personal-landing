/**
 * Structural project data, grouped by collaboration kind. Titles, years, live
 * badges, alt text and descriptions live in `src/i18n/content.ts` under
 * `proj.groups[g].items[i]` (same order).
 */
import type { ImageMetadata } from 'astro';
import khashPos from '../assets/cases/khash/pos.png';
import khashCheckout from '../assets/cases/khash/checkout.png';
import khashLibrary from '../assets/cases/khash/library.png';
import khashMobilePos from '../assets/cases/khash/mobile-pos.png';
import khashMobileCart from '../assets/cases/khash/mobile-cart.png';
import khashCatalog from '../assets/cases/khash/catalog.png';
import khashSettings from '../assets/cases/khash/settings.png';
import khashTicket from '../assets/cases/khash/ticket.png';
import khashLanding from '../assets/cases/khash/landing.png';
import konfekLanding from '../assets/cases/konfek/landing.png';
import konfekOrders from '../assets/cases/konfek/orders.png';
import konfekProducts from '../assets/cases/konfek/products.png';
import konfekStorefront from '../assets/cases/konfek/storefront.png';
import konfekSignin from '../assets/cases/konfek/signin.png';
import konfekAttendance from '../assets/cases/konfek/attendance.png';
import konfekAgents from '../assets/cases/konfek/agents.png';
import konfekPairing from '../assets/cases/konfek/pairing.png';
import tsunago from '../assets/tsunago.png';
import makevi from '../assets/makevi.png';
import type { Tag } from './experience';

export type ProjectSlug = 'khash' | 'konfek' | 'tsunago' | 'makevi';

export interface Project {
  /** URL segment of the project page: `/projects/<slug>`. */
  slug: ProjectSlug;
  /** Project screenshots, in gallery order. The first one is the cover. */
  images: ImageMetadata[];
  tags: Tag[];
  /** Short stack line shown on the card (4-5 most relevant tokens). */
  stack: string[];
  /** Empty = no live link (placeholder / NDA-safe). */
  link: string;
  /**
   * Repo note: `walkthrough` = own private repo, offer a guided walkthrough
   * (links to contact). `private` = client/NDA work, just label it private.
   */
  repo?: 'walkthrough' | 'private';
  /** Business-model badges shown next to the status (non-translatable tokens). */
  model?: string[];
}

export interface ProjectGroup {
  /** `independent` = solo/freelance · `team` = co-developed at work. */
  kind: 'independent' | 'team';
  items: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    kind: 'independent',
    items: [
      {
        slug: 'khash',
        images: [
          khashLanding,
          khashPos,
          khashCheckout,
          khashLibrary,
          khashMobilePos,
          khashMobileCart,
          khashCatalog,
          khashSettings,
          khashTicket,
        ],
        tags: [
          { label: 'NestJS' },
          { label: 'PostgreSQL' },
          { label: 'Prisma' },
          { label: 'React 18' },
          { label: 'Vite' },
          { label: 'Ant Design' },
          { label: 'Zustand' },
          { label: 'Capacitor (Android)' },
          { label: 'Electron (Windows)' },
          { label: 'Thermal printing', hot: true },
          { label: 'Clerk' },
          { label: 'Google Auth' },
          { label: 'DDD + Multi-tenant', hot: true },
        ],
        stack: ['NestJS', 'PostgreSQL', 'React', 'Capacitor', 'Electron'],
        link: 'https://www.khash.app',
        model: ['SaaS', 'Multi-tenant'],
        repo: 'walkthrough',
      },
      {
        slug: 'konfek',
        images: [
          konfekLanding,
          konfekOrders,
          konfekProducts,
          konfekStorefront,
          konfekSignin,
          konfekAttendance,
          konfekAgents,
          konfekPairing,
        ],
        tags: [
          { label: 'NestJS' },
          { label: 'PostgreSQL' },
          { label: 'Prisma' },
          { label: 'Neon' },
          { label: 'Vision OCR (Gemini / OpenAI)', hot: true },
          { label: 'Zod' },
          { label: 'Go' },
          { label: 'React' },
          { label: 'Vite' },
          { label: 'Ant Design' },
          { label: 'PWA' },
          { label: 'Multi-tenant + RLS', hot: true },
        ],
        stack: ['NestJS', 'PostgreSQL', 'React PWA', 'Go', 'Vision OCR'],
        link: 'https://www.konfek.com',
        model: ['SaaS', 'Multi-tenant'],
        repo: 'walkthrough',
      },
    ],
  },
  {
    kind: 'team',
    items: [
      {
        slug: 'tsunago',
        images: [tsunago],
        tags: [
          { label: 'NestJS' },
          { label: 'TypeScript' },
          { label: 'PostgreSQL' },
          { label: 'Prisma' },
          { label: 'Stripe', hot: true },
          { label: 'AWS' },
          { label: 'Google Maps' },
          { label: 'Docker' },
          { label: 'Traefik' },
        ],
        stack: ['NestJS', 'PostgreSQL', 'Stripe', 'AWS', 'Google Maps'],
        link: 'https://tsuna-gou.jp',
        repo: 'private',
      },
      {
        slug: 'makevi',
        images: [makevi],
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
        stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe', 'Shopee OAuth'],
        link: 'https://makevi.jp',
        model: ['SaaS', 'Multi-tenant'],
        repo: 'private',
      },
    ],
  },
];
