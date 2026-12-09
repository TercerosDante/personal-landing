/**
 * Color palettes. Pick the one the site ships with by changing `activePalette`.
 *
 * Each palette overrides the design tokens declared at the top of
 * `src/styles/global.css` (`--paper`, `--ink`, `--signal`...). Keys are token
 * names without the leading `--`. `light` applies always; `dark` is layered on
 * top when the visitor switches theme, so it must restate every color.
 * A token a palette leaves out keeps the value from `global.css`.
 *
 * Only the active palette is shipped in production. In `npm run dev`, append
 * `?palette=<name>` to the URL to preview any other one without editing code.
 *
 * Roles to respect when adding one (WCAG AA, checked for the nine below):
 *   ink / ink-soft / muted  body text on `paper` and `card`, at least 4.5:1
 *   signal                  rules, bullets and large text, at least 3:1
 *   signal-text             small accent text, at least 4.5:1
 *   signal-strong           solid button fill; `on-signal` is its text, 4.5:1
 *   tone-bg / tone-fg       wordmark plate and the nav CV button
 */
export type Tokens = Record<string, string>;

export interface Palette {
  /** Human name, for reference only. */
  label: string;
  light: Tokens;
  dark: Tokens;
  /**
   * Optional tokens for the hero and section headers only, in light mode.
   * Pair it with `band-bg` in `light` to paint a color band behind them.
   */
  band?: Tokens;
}

/** Flat background: no paper gradient, grain or corner glow. */
const flat = (paper: string): Tokens => ({
  paper,
  'paper-hi': paper,
  'paper-lo': paper,
  grain: '0',
  aura: '0',
});

export const palettes = {
  /** The original look: warm paper + coral. Uses global.css as is. */
  coral: { label: 'Coral on warm paper', light: {}, dark: {} },

  olive: {
    label: 'Olive and amber on white',
    light: {
      ...flat('#ffffff'),
      paper2: '#f4f6ee',
      card: '#f8f9f4',
      field: '#ffffff',
      ink: '#23281a',
      'ink-soft': '#454b38',
      muted: '#5f6551',
      faint: '#b3b8a6',
      line: 'rgba(35,40,26,.12)',
      line2: 'rgba(35,40,26,.22)',
      signal: '#6b7a3e',
      'signal-text': '#55632f',
      'signal-strong': '#f6bf4a',
      'on-signal': '#2e2406',
      'signal-soft': 'rgba(107,122,62,.13)',
      'tone-bg': '#23281a',
      'tone-fg': '#f6f8ef',
      shadow: '35,40,26',
      'chip-bg': '#eef1e3',
      'chip-ink': '#4a5729',
      'chip-line': 'transparent',
    },
    dark: {
      ...flat('#161a10'),
      paper2: '#11140c',
      card: '#1d2215',
      field: '#171b11',
      ink: '#f2f4ea',
      'ink-soft': '#c6cbb8',
      muted: '#a1a792',
      faint: '#5f6650',
      line: 'rgba(242,244,234,.1)',
      line2: 'rgba(242,244,234,.2)',
      signal: '#a9bb6c',
      'signal-text': '#b7c77f',
      'signal-strong': '#f6bf4a',
      'on-signal': '#2e2406',
      'signal-soft': 'rgba(169,187,108,.14)',
      'tone-bg': '#f2f4ea',
      'tone-fg': '#161a10',
      shadow: '0,0,0',
      'chip-bg': 'rgba(169,187,108,.1)',
      'chip-ink': '#b7c77f',
      'chip-line': 'transparent',
    },
  },

  sun: {
    label: 'Full yellow with black',
    // Yellow is kept to the hero and the section headers (the band); the rest
    // of the page is a warm white so long reads stay comfortable.
    light: {
      ...flat('#fffdf7'),
      paper2: '#f7f2e1',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#17150c',
      'ink-soft': '#3a3519',
      muted: '#5d5738',
      faint: '#bdb48f',
      line: 'rgba(23,21,12,.12)',
      line2: 'rgba(23,21,12,.24)',
      signal: '#b98900',
      'signal-text': '#7a5600',
      'signal-strong': '#17150c',
      'on-signal': '#ffd84d',
      'signal-soft': 'rgba(255,216,77,.3)',
      'tone-bg': '#17150c',
      'tone-fg': '#ffd84d',
      shadow: '60,45,0',
      'band-bg': '#ffd84d',
      'sec-rule': 'transparent',
      'sec-pt': '0px',
      'head-pt': 'clamp(36px,5vw,60px)',
      'head-pb': 'clamp(22px,3vw,34px)',
    },
    band: {
      ink: '#17150c',
      'ink-soft': '#3a3519',
      muted: '#4f4820',
      line: 'rgba(23,21,12,.14)',
      line2: 'rgba(23,21,12,.3)',
      signal: '#17150c',
      'signal-text': '#5c3d00',
      'signal-soft': 'rgba(23,21,12,.08)',
      card: '#fffdf5',
    },
    dark: {
      ...flat('#15140f'),
      paper2: '#100f0b',
      card: '#1e1c15',
      field: '#17160f',
      ink: '#f6f3e4',
      'ink-soft': '#cfcab4',
      muted: '#a8a38c',
      faint: '#615c48',
      line: 'rgba(246,243,228,.1)',
      line2: 'rgba(246,243,228,.2)',
      signal: '#ffd84d',
      'signal-text': '#ffd84d',
      'signal-strong': '#ffd84d',
      'on-signal': '#17150c',
      'signal-soft': 'rgba(255,216,77,.12)',
      'tone-bg': '#ffd84d',
      'tone-fg': '#17150c',
      shadow: '0,0,0',
      'band-bg': 'transparent',
      'sec-rule': 'var(--line)',
      'sec-pt': 'clamp(56px,7vw,92px)',
      'head-pt': '0px',
      'head-pb': '0px',
    },
  },

  cobalt: {
    label: 'Ink and cobalt on cool gray',
    light: {
      paper: '#f4f5f7',
      paper2: '#e9ecf1',
      'paper-hi': '#fafbfc',
      'paper-lo': '#eef0f4',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#14181f',
      'ink-soft': '#3d4452',
      muted: '#586070',
      faint: '#a9b0bd',
      line: 'rgba(20,24,31,.12)',
      line2: 'rgba(20,24,31,.22)',
      signal: '#2447d8',
      'signal-text': '#1f3fc4',
      'signal-strong': '#2447d8',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(36,71,216,.1)',
      'tone-bg': '#14181f',
      'tone-fg': '#f4f5f7',
      shadow: '20,24,31',
      grain: '0',
    },
    dark: {
      paper: '#101318',
      paper2: '#0c0e12',
      'paper-hi': '#151921',
      'paper-lo': '#0e1015',
      card: '#171b23',
      field: '#12151b',
      ink: '#e9ecf1',
      'ink-soft': '#bcc3cf',
      muted: '#98a0ae',
      faint: '#586070',
      line: 'rgba(233,236,241,.1)',
      line2: 'rgba(233,236,241,.2)',
      signal: '#7f9bff',
      'signal-text': '#9db2ff',
      'signal-strong': '#3557e6',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(127,155,255,.14)',
      'tone-bg': '#e9ecf1',
      'tone-fg': '#101318',
      shadow: '0,0,0',
      grain: '0',
    },
  },

  emerald: {
    label: 'Slate and emerald',
    light: {
      paper: '#f3f5f1',
      paper2: '#e8ece5',
      'paper-hi': '#f9faf7',
      'paper-lo': '#edf0ea',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#16201b',
      'ink-soft': '#3b4840',
      muted: '#55635a',
      faint: '#a7b3ab',
      line: 'rgba(22,32,27,.12)',
      line2: 'rgba(22,32,27,.22)',
      signal: '#0f7a55',
      'signal-text': '#0c6646',
      'signal-strong': '#0f7a55',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(15,122,85,.1)',
      'tone-bg': '#16201b',
      'tone-fg': '#f3f5f1',
      shadow: '22,32,27',
      grain: '0',
    },
    dark: {
      paper: '#0f1512',
      paper2: '#0b100d',
      'paper-hi': '#141b17',
      'paper-lo': '#0d1210',
      card: '#161e1a',
      field: '#111814',
      ink: '#e8eeea',
      'ink-soft': '#bcc8c0',
      muted: '#97a59c',
      faint: '#56645b',
      line: 'rgba(232,238,234,.1)',
      line2: 'rgba(232,238,234,.2)',
      signal: '#4fd3a0',
      'signal-text': '#5fd6a8',
      'signal-strong': '#0f7a55',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(79,211,160,.13)',
      'tone-bg': '#e8eeea',
      'tone-fg': '#0f1512',
      shadow: '0,0,0',
      grain: '0',
    },
  },

  /** Keeps the coral accent from global.css; only the neutrals change. */
  graphite: {
    label: 'Coral on cool gray',
    light: {
      ...flat('#f4f5f6'),
      paper2: '#e9ebee',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#1c2028',
      'ink-soft': '#444a56',
      muted: '#5c6370',
      faint: '#aab0bb',
      line: 'rgba(28,32,40,.12)',
      line2: 'rgba(28,32,40,.22)',
      'tone-bg': '#1c2028',
      'tone-fg': '#f4f5f6',
      shadow: '28,32,40',
    },
    dark: {
      ...flat('#121418'),
      paper2: '#0d0f12',
      card: '#191c22',
      field: '#14161b',
      ink: '#eceef1',
      'ink-soft': '#bfc4cc',
      muted: '#9aa0aa',
      faint: '#5a606b',
      line: 'rgba(236,238,241,.1)',
      line2: 'rgba(236,238,241,.2)',
      'tone-bg': '#eceef1',
      'tone-fg': '#121418',
      shadow: '0,0,0',
    },
  },

  /** White, black and signal red, with square corners. */
  swiss: {
    label: 'Swiss red',
    light: {
      ...flat('#fafafa'),
      paper2: '#efefef',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#0a0a0a',
      'ink-soft': '#333333',
      muted: '#555555',
      faint: '#b0b0b0',
      line: 'rgba(10,10,10,.14)',
      line2: 'rgba(10,10,10,.3)',
      signal: '#d11f17',
      'signal-text': '#b81a13',
      'signal-strong': '#d11f17',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(209,31,23,.08)',
      'tone-bg': '#0a0a0a',
      'tone-fg': '#fafafa',
      shadow: '10,10,10',
      'r-ctl': '0px',
      'r-card': '0px',
      'r-pill': '0px',
    },
    dark: {
      ...flat('#0c0c0c'),
      paper2: '#060606',
      card: '#151515',
      field: '#101010',
      ink: '#f5f5f5',
      'ink-soft': '#c8c8c8',
      muted: '#a0a0a0',
      faint: '#5a5a5a',
      line: 'rgba(245,245,245,.12)',
      line2: 'rgba(245,245,245,.24)',
      signal: '#ff5a4d',
      'signal-text': '#ff6f63',
      'signal-strong': '#d11f17',
      'on-signal': '#ffffff',
      'signal-soft': 'rgba(255,90,77,.12)',
      'tone-bg': '#f5f5f5',
      'tone-fg': '#0c0c0c',
      shadow: '0,0,0',
    },
  },

  plum: {
    label: 'Plum and tangerine',
    light: {
      paper: '#f7f1f8',
      paper2: '#ece3ee',
      'paper-hi': '#fbf7fc',
      'paper-lo': '#f1e9f3',
      card: '#ffffff',
      field: '#ffffff',
      ink: '#2a1530',
      'ink-soft': '#4d3855',
      muted: '#665070',
      faint: '#b9a8bf',
      line: 'rgba(42,21,48,.12)',
      line2: 'rgba(42,21,48,.22)',
      signal: '#d9620f',
      'signal-text': '#a8440a',
      'signal-strong': '#2a1530',
      'on-signal': '#ffb27a',
      'signal-soft': 'rgba(217,98,15,.1)',
      'tone-bg': '#2a1530',
      'tone-fg': '#f7f1f8',
      shadow: '42,21,48',
      grain: '0',
    },
    dark: {
      paper: '#1f1024',
      paper2: '#170b1b',
      'paper-hi': '#26152c',
      'paper-lo': '#1a0d1f',
      card: '#2a1830',
      field: '#211227',
      ink: '#f3e9f5',
      'ink-soft': '#d3c2d8',
      muted: '#b09db6',
      faint: '#6b5672',
      line: 'rgba(243,233,245,.1)',
      line2: 'rgba(243,233,245,.2)',
      signal: '#ff8a3d',
      'signal-text': '#ff9d5c',
      'signal-strong': '#ff8a3d',
      'on-signal': '#1f1024',
      'signal-soft': 'rgba(255,138,61,.14)',
      'tone-bg': '#f3e9f5',
      'tone-fg': '#1f1024',
      shadow: '0,0,0',
      grain: '0',
    },
  },

  /** Butter wall, navy ink, orange accent and teal chips. */
  desk: {
    label: 'Sunny desk',
    light: {
      ...flat('#fbeeb8'),
      aura: '1',
      paper2: '#f4e19a',
      card: '#fff8dc',
      field: '#fffdf2',
      ink: '#22305c',
      'ink-soft': '#3a4670',
      muted: '#4a5478',
      faint: '#c9b876',
      line: 'rgba(34,48,92,.14)',
      line2: 'rgba(34,48,92,.28)',
      signal: '#c9621a',
      'signal-text': '#9a440c',
      'signal-strong': '#22305c',
      'on-signal': '#fbeeb8',
      'signal-soft': 'rgba(243,165,80,.28)',
      'tone-bg': '#22305c',
      'tone-fg': '#fbeeb8',
      ok: '#1f5a42',
      shadow: '80,60,10',
      'chip-bg': '#9bd8d3',
      'chip-ink': '#17404a',
      'chip-line': 'transparent',
    },
    dark: {
      ...flat('#1b2547'),
      paper2: '#151d39',
      card: '#22305c',
      field: '#1d284c',
      ink: '#fbeeb8',
      'ink-soft': '#d6d3c0',
      muted: '#b3b6c6',
      faint: '#55618a',
      line: 'rgba(251,238,184,.12)',
      line2: 'rgba(251,238,184,.22)',
      signal: '#f3a550',
      'signal-text': '#f6b469',
      'signal-strong': '#f3a550',
      'on-signal': '#1b2547',
      'signal-soft': 'rgba(243,165,80,.16)',
      'tone-bg': '#fbeeb8',
      'tone-fg': '#1b2547',
      ok: '#6cc79f',
      shadow: '0,0,0',
      'chip-bg': 'transparent',
      'chip-ink': '#9bd8d3',
      'chip-line': '#4d6a86',
    },
  },
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof palettes;

/** The palette the site ships with. Change this one line to switch. */
export const activePalette: PaletteName = 'olive';

const decl = (t: Tokens) =>
  Object.entries(t)
    .map(([k, v]) => `--${k}:${v}`)
    .join(';');

/** CSS for one palette, scoped to `<html data-palette="name">`. */
export function paletteCss(name: PaletteName): string {
  const p: Palette = palettes[name];
  const sel = `html:root[data-palette="${name}"]`;
  return (
    (Object.keys(p.light).length ? `${sel}{${decl(p.light)}}` : '') +
    (p.band
      ? `${sel}:not([data-theme="dark"]) :is(.intro,.sec-head){${decl(p.band)}}`
      : '') +
    (Object.keys(p.dark).length
      ? `${sel}[data-theme="dark"]{${decl(p.dark)}}`
      : '')
  );
}
