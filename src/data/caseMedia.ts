/**
 * Architecture diagrams of the project pages (`/projects/<slug>`).
 *
 * Structure only: the labels live in `src/i18n/cases.ts` (`diagram`), matched
 * by the same order. Screenshots are in `projects.ts` (`images`).
 */
import type { ProjectSlug } from './projects';

export interface CaseDiagram {
  /** Index of the section the diagram opens. */
  section: number;
  /** Tech line of each node, per tier (top to bottom). */
  tiers: string[][];
}

export interface CaseMedia {
  diagram?: CaseDiagram;
}

export const caseMedia: Partial<Record<ProjectSlug, CaseMedia>> = {
  khash: {
    diagram: {
      section: 1,
      tiers: [
        ['React, PWA', 'Electron', 'Capacitor', 'Clerk + Cloudflare Access'],
        ['NestJS, Prisma', 'Clerk'],
        ['PostgreSQL'],
      ],
    },
  },
  konfek: {
    diagram: {
      section: 1,
      tiers: [
        ['React, PWA', 'admin.konfek.com', 'Astro', 'Go'],
        ['NestJS, Prisma', 'Clerk', 'Gemini / OpenAI'],
        ['Neon Postgres, RLS', 'Cloudinary'],
      ],
    },
  },
};
