/**
 * Client behaviours for the portfolio. Bundled by Astro (imported once from the
 * base Layout). Typed, tree-shaken, no inline blob.
 */
// Importing the named helpers also runs the i18n module (toggle wiring + any
// saved-locale swap) before the behaviours below read the current language.
import { taglineWords, formText, getLang } from './i18n';
import './theme';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================== TYPEWRITER ============================== */
(() => {
  const el = document.getElementById('tw');
  if (!el) return;
  let words = taglineWords();
  if (REDUCED) {
    el.textContent = words[0] ?? '';
    window.addEventListener('langchange', () => {
      el.textContent = taglineWords()[0] ?? '';
    });
    return;
  }
  let i = 0;
  let c = 0;
  let del = false;
  let timer: ReturnType<typeof setTimeout>;
  const step = () => {
    const t = words[i % words.length] ?? '';
    el.textContent = t.slice(0, c);
    if (!del) {
      c++;
      if (c > t.length) {
        del = true;
        timer = setTimeout(step, 1300);
        return;
      }
    } else {
      c--;
      if (c < 0) {
        del = false;
        i = (i + 1) % words.length;
        c = 0;
      }
    }
    timer = setTimeout(step, del ? 34 : 72);
  };
  step();
  // Rebuild with the new locale's words when the language toggles.
  window.addEventListener('langchange', () => {
    words = taglineWords();
    i = 0;
    c = 0;
    del = false;
    clearTimeout(timer);
    step();
  });
})();

/* ============================== NAV (menu · smooth scroll · active link) ============================== */
(() => {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const setMenu = (open: boolean) => {
    nav?.classList.toggle('open', open);
    menuBtn?.classList.toggle('open', open);
    menuBtn?.setAttribute('aria-expanded', String(open));
    // Lock the page behind the full-screen mobile sheet.
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn?.addEventListener('click', () =>
    setMenu(!nav?.classList.contains('open')),
  );
  // Tap the empty sheet area (not a link) to close.
  nav?.addEventListener('click', (e) => {
    if (e.target === nav) setMenu(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) setMenu(false);
  });
  // If the viewport grows back to desktop while open (e.g. rotation), close so
  // the page never stays scroll-locked behind a hidden sheet.
  window.matchMedia('(min-width:1041px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
  document.querySelectorAll<HTMLElement>('[data-go]').forEach((b) =>
    b.addEventListener('click', () => {
      const sel = b.dataset.go;
      if (sel) document.querySelector(sel)?.scrollIntoView();
    }),
  );
  if (!nav) return;
  nav
    .querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    .forEach((a) => a.addEventListener('click', () => setMenu(false)));
  const navMap: Record<string, HTMLAnchorElement> = {};
  nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href && href !== '#') navMap[href.slice(1)] = a;
  });
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          Object.values(navMap).forEach((a) => a.classList.remove('on'));
          navMap[e.target.id]?.classList.add('on');
        }
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
})();

/* ============================== REVEAL ON SCROLL ============================== */
(() => {
  const rio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          rio.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('.reveal').forEach((el) => rio.observe(el));
})();

/* ============================== CONTACT FORM (validate · POST · /api/contact) ============================== */
// Every `form.cform` on the page (Contact section + floating widget) gets the
// same behaviour; nothing is looked up by id so instances stay independent.
document.querySelectorAll<HTMLFormElement>('form.cform').forEach(initForm);

// Turnstile's script is loaded once and shared by every form.
const tsQueue: Array<() => void> = [];
let tsRequested = false;
function withTurnstile(cb: () => void): void {
  if (window.turnstile) return cb();
  tsQueue.push(cb);
  if (tsRequested) return;
  tsRequested = true;
  window.onTurnstileLoad = () => tsQueue.splice(0).forEach((fn) => fn());
  const s = document.createElement('script');
  s.src =
    'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad&render=explicit';
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

function initForm(f: HTMLFormElement): void {
  const btn = f.querySelector<HTMLButtonElement>('.cform-send');
  const statusEl = f.querySelector<HTMLElement>('.cform-status');
  const hp = f.querySelector<HTMLInputElement>('[name="website"]');

  // Turnstile (optional, lazy). The widget element only exists when a site key
  // is configured, so without keys this is a no-op and the form is unaffected.
  const tsEl = f.querySelector<HTMLElement>('.ts-widget');
  const tsKey = tsEl?.dataset.sitekey;
  let tsToken = '';
  let tsId: string | undefined;
  let tsLoaded = false;
  const loadTurnstile = (): void => {
    if (!tsEl || !tsKey || tsLoaded) return;
    tsLoaded = true;
    withTurnstile(() => {
      tsId = window.turnstile?.render(tsEl, {
        sitekey: tsKey,
        appearance: 'interaction-only',
        theme: 'auto',
        callback: (token: string) => {
          tsToken = token;
        },
        'expired-callback': () => {
          tsToken = '';
        },
        'error-callback': () => {
          tsToken = '';
        },
      });
    });
  };
  // Load the widget on first interaction so it stays off the initial page load.
  if (tsEl) f.addEventListener('focusin', loadTurnstile, { once: true });

  type Key = 'name' | 'email' | 'message';
  const fields: Record<Key, HTMLInputElement | HTMLTextAreaElement | null> = {
    name: f.querySelector('[name="name"]'),
    email: f.querySelector('[name="email"]'),
    message: f.querySelector('[name="message"]'),
  };
  const errEls: Record<Key, HTMLElement | null> = {
    name: f.querySelector('[data-err="name"]'),
    email: f.querySelector('[data-err="email"]'),
    message: f.querySelector('[data-err="message"]'),
  };

  // Rules mirror the Zod schema in src/pages/api/contact.ts (kept in sync by
  // hand so the browser ships no validation library).
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errorKey: Record<Key, string | null> = {
    name: null,
    email: null,
    message: null,
  };
  let statusKey: string | null = null;
  let statusKind: '' | 'pending' | 'success' | 'error' = '';

  const val = (k: Key) => fields[k]?.value.trim() ?? '';

  function validate(): boolean {
    const name = val('name');
    const email = val('email');
    const message = val('message');
    errorKey.name = name.length < 2 || name.length > 100 ? 'invalidName' : null;
    errorKey.email =
      !EMAIL.test(email) || email.length > 255 ? 'invalidEmail' : null;
    errorKey.message =
      message.length < 10 || message.length > 3000 ? 'invalidMessage' : null;
    return !errorKey.name && !errorKey.email && !errorKey.message;
  }

  function renderErrors(): void {
    (Object.keys(errEls) as Key[]).forEach((k) => {
      const key = errorKey[k];
      if (errEls[k]) errEls[k]!.textContent = key ? formText(key) : '';
      fields[k]?.setAttribute('aria-invalid', key ? 'true' : 'false');
    });
  }

  function renderStatus(): void {
    if (!statusEl) return;
    const textEl =
      statusEl.querySelector<HTMLElement>('.cform-status-text') ?? statusEl;
    textEl.textContent = statusKey ? formText(statusKey) : '';
    statusEl.dataset.kind = statusKind;
  }

  // Re-localize any visible messages when the language toggles mid-flow.
  window.addEventListener('langchange', () => {
    renderErrors();
    renderStatus();
  });

  // Clear a field's error as the visitor corrects it.
  (Object.keys(fields) as Key[]).forEach((k) =>
    fields[k]?.addEventListener('input', () => {
      if (errorKey[k]) {
        errorKey[k] = null;
        renderErrors();
      }
    }),
  );

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (statusKind === 'pending') return;

    if (!validate()) {
      renderErrors();
      const firstBad = (Object.keys(errorKey) as Key[]).find(
        (k) => errorKey[k],
      );
      if (firstBad) fields[firstBad]?.focus();
      return;
    }
    renderErrors();

    statusKind = 'pending';
    statusKey = 'sending';
    btn?.setAttribute('disabled', 'true');
    btn?.classList.add('is-loading');
    renderStatus();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: val('name'),
          email: val('email'),
          message: val('message'),
          website: hp?.value ?? '',
          turnstileToken: tsToken,
        }),
      });
      if (res.ok) {
        statusKind = 'success';
        statusKey = 'success';
        f.reset();
      } else {
        // Map the coherent server statuses to specific, friendly messages.
        statusKind = 'error';
        statusKey =
          res.status === 403
            ? 'errorVerification'
            : res.status === 413
              ? 'errorTooLong'
              : res.status === 400
                ? 'errorInvalid'
                : 'errorGeneric';
      }
      // A used or expired Turnstile token can't be replayed; reset for a clean
      // retry either way.
      tsToken = '';
      if (tsId) window.turnstile?.reset?.(tsId);
    } catch {
      // No response at all (offline, DNS, CORS): a connection problem.
      statusKind = 'error';
      statusKey = 'errorNetwork';
    } finally {
      btn?.removeAttribute('disabled');
      btn?.classList.remove('is-loading');
      renderStatus();
    }
  });
}

/* ============================== FLOATING CONTACT WIDGET ============================== */
(() => {
  const fab = document.getElementById('fab');
  const panel = document.getElementById('fabPanel');
  const toggle = document.getElementById('fabToggle');
  if (!fab || !panel || !toggle) return;
  const setOpen = (open: boolean, focus = true): void => {
    panel.hidden = !open;
    fab.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (!focus) return;
    if (open) panel.querySelector<HTMLInputElement>('[name="name"]')?.focus();
    else toggle.focus();
  };
  toggle.addEventListener('click', () =>
    setOpen(!fab.classList.contains('open')),
  );
  document
    .getElementById('fabClose')
    ?.addEventListener('click', () => setOpen(false));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  // The Contact section has the same form and links: step aside while it shows.
  const contact = document.getElementById('contact');
  if (contact)
    new IntersectionObserver(
      ([entry]) => {
        fab.classList.toggle('away', entry.isIntersecting);
        if (entry.isIntersecting && !panel.hidden) setOpen(false, false);
      },
      { threshold: 0.25 },
    ).observe(contact);
})();

/* ============================== IMAGE LIGHTBOX ============================== */
(() => {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg') as HTMLImageElement | null;
  const lbCap = document.getElementById('lbCap');
  const lbClose = document.getElementById('lbClose');
  if (!lb || !lbImg) return;
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let shots: { src: string; cap: string }[] = [];
  let at = 0;
  let cover: HTMLImageElement | null = null;
  const show = (i: number) => {
    at = (i + shots.length) % shots.length;
    // A shot with its own caption (project pages) shows it; otherwise the
    // cover's alt names the project.
    const cap = shots[at].cap;
    const alt = cap || cover?.getAttribute('alt') || '';
    lbImg.src = shots[at].src;
    lbImg.alt = alt;
    const many = shots.length > 1;
    if (lbCap)
      lbCap.textContent =
        (cap || alt.replace(/,.*$/, '')) +
        (many ? `  ${at + 1} / ${shots.length}` : '');
    if (lbPrev) lbPrev.hidden = !many;
    if (lbNext) lbNext.hidden = !many;
  };
  const open = (media: HTMLElement, i: number) => {
    shots = Array.from(media.querySelectorAll<HTMLElement>('[data-shot]')).map(
      (el) => ({ src: el.dataset.shot || '', cap: el.dataset.cap || '' }),
    );
    cover = media.querySelector('.proj-thumb img');
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.querySelectorAll<HTMLElement>('.proj-media').forEach((media) => {
    media.querySelectorAll<HTMLElement>('.proj-thumb,.shot').forEach((el) =>
      el.addEventListener('click', () => {
        const all = Array.from(media.querySelectorAll('[data-shot]'));
        open(media, Math.max(0, all.indexOf(el)));
      }),
    );
  });
  lbClose?.addEventListener('click', close);

  // Project page gallery: one stage, thumbnails and arrows switch the slide.
  document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((g) => {
    const slides = Array.from(g.querySelectorAll<HTMLElement>('.cg-slide'));
    const texts = Array.from(g.querySelectorAll<HTMLElement>('.cg-text'));
    const thumbs = Array.from(g.querySelectorAll<HTMLElement>('.cg-thumb'));
    const count = g.querySelector('.cg-count');
    const n = slides.length;
    if (n < 2) return;
    let cur = 0;
    const go = (i: number) => {
      cur = (i + n) % n;
      slides.forEach((el, k) => el.classList.toggle('on', k === cur));
      texts.forEach((el, k) => el.classList.toggle('on', k === cur));
      thumbs.forEach((el, k) =>
        k === cur
          ? el.setAttribute('aria-current', 'true')
          : el.removeAttribute('aria-current'),
      );
      if (count) count.textContent = `${cur + 1} / ${n}`;
      const strip = thumbs[cur]?.closest<HTMLElement>('.cg-thumbs');
      const li = thumbs[cur]?.parentElement;
      if (strip && li)
        strip.scrollTo({
          left: li.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2,
          behavior: 'smooth',
        });
    };
    thumbs.forEach((el, k) => el.addEventListener('click', () => go(k)));
    g.querySelectorAll<HTMLElement>('[data-cg]').forEach((el) =>
      el.addEventListener('click', () => go(cur + Number(el.dataset.cg))),
    );
  });
  lbPrev?.addEventListener('click', () => show(at - 1));
  lbNext?.addEventListener('click', () => show(at + 1));
  lb.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    if (el !== lbImg && !el.closest('.lb-nav')) close();
  });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (shots.length > 1 && e.key === 'ArrowLeft') show(at - 1);
    else if (shots.length > 1 && e.key === 'ArrowRight') show(at + 1);
  });
  // Swipe between screenshots on touch screens.
  let x0: number | null = null;
  lbImg.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  lbImg.addEventListener('pointerup', (e) => {
    if (x0 === null || shots.length < 2) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
  });
})();

/* ============================== CV DOWNLOAD (language-aware + picker) ============================== */
(() => {
  const opts = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('.cv-opt'),
  );
  const dls = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-cv-dl]'),
  );
  if (!dls.length) return;

  // Source of truth: the rendered picker options (lang -> href + filename).
  const map: Record<string, { href: string; file: string }> = {};
  opts.forEach((o) => {
    const lang = o.dataset.cvLang;
    if (lang)
      map[lang] = {
        href: o.getAttribute('href') ?? '',
        file: o.getAttribute('download') ?? '',
      };
  });

  // Point the quick-download links (nav button + hero main) at the shown language.
  const apply = (): void => {
    const lang = getLang();
    const cur = map[lang] ?? map.en;
    if (cur)
      dls.forEach((a) => {
        a.setAttribute('href', cur.href);
        a.setAttribute('download', cur.file);
      });
    opts.forEach((o) =>
      o.classList.toggle('is-current', o.dataset.cvLang === lang),
    );
  };
  apply();
  window.addEventListener('langchange', apply);

  // Hero picker: the caret opens the two-language menu.
  const menu = document.querySelector<HTMLElement>('[data-cv-menu]');
  const caret = menu?.querySelector<HTMLButtonElement>('.cv-caret');
  const pop = menu?.querySelector<HTMLElement>('.cv-pop');
  if (!menu || !caret || !pop) return;
  const setOpen = (open: boolean): void => {
    pop.hidden = !open;
    menu.classList.toggle('open', open);
    caret.setAttribute('aria-expanded', String(open));
  };
  caret.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!menu.classList.contains('open'));
  });
  pop.addEventListener('click', () => setOpen(false));
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target as Node)) setOpen(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !pop.hidden) {
      setOpen(false);
      caret.focus();
    }
  });
})();

/* ============================== ENTRANCE ============================== */
// No loading overlay: let the browser paint the hidden entrance state for one
// frame (the saved locale is already applied by the i18n import above), then
// reveal. Under reduced motion the CSS skips the transitions entirely.
requestAnimationFrame(() =>
  requestAnimationFrame(() => document.documentElement.classList.add('ready')),
);
