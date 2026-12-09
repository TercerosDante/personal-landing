/**
 * Structural project data, grouped by collaboration kind. Titles, years, live
 * badges, alt text and descriptions live in `src/i18n/content.ts` under
 * `proj.groups[g].items[i]` (same order).
 */
import type { ImageMetadata } from 'astro';
import pos from '../assets/pos.png';
import homs from '../assets/homs.png';
import tsunago from '../assets/tsunago.png';
import makevi from '../assets/makevi.png';
import type { Tag } from './experience';

export interface Project {
  /** Project screenshots, in gallery order. The first one is the cover. */
  images: ImageMetadata[];
  tags: Tag[];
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
        images: [pos],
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
        link: 'https://www.khash.app',
        model: ['SaaS', 'Multi-tenant'],
        repo: 'walkthrough',
      },
      {
        images: [homs],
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
        link: 'https://tsuna-gou.jp',
        repo: 'private',
      },
      {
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
        link: 'https://makevi.jp',
        model: ['SaaS', 'Multi-tenant'],
        repo: 'private',
      },
    ],
  },
];
