/**
 * Light / dark theme. Light is the default (per the owner), regardless of the OS
 * setting; dark is opt-in.
 *
 * A manual choice from `#themeToggle` is stored in `localStorage.theme` and
 * stamped as `<html data-theme>`; an inline script in Layout.astro re-applies it
 * before first paint. Keeps `<meta name="theme-color">` in sync (mobile browser
 * chrome).
 */
import { getLang } from './i18n';

const KEY = 'theme';
const root = document.documentElement;
const btn = document.getElementById('themeToggle');
const metaColor = document.querySelector<HTMLMetaElement>(
  'meta[name="theme-color"]',
);

export function isDark(): boolean {
  return root.dataset.theme === 'dark';
}

function syncMeta(): void {
  // Browser-chrome color follows `--paper` of the active palette and theme.
  const paper = getComputedStyle(root).getPropertyValue('--paper').trim();
  if (paper) metaColor?.setAttribute('content', paper);
}

function updateLabel(): void {
  const es = getLang() === 'es';
  const label = isDark()
    ? es
      ? 'Cambiar a tema claro'
      : 'Switch to light theme'
    : es
      ? 'Cambiar a tema oscuro'
      : 'Switch to dark theme';
  btn?.setAttribute('aria-label', label);
}

btn?.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* ignore storage failures (private mode) */
  }
  updateLabel();
  syncMeta();
});

window.addEventListener('langchange', updateLabel);
updateLabel();
syncMeta();
