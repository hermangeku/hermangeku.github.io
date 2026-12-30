import './index.css';
import { portfolioItems } from './data';
import { translations, type Lang } from './i18n';

// ---------- Icônes SVG inline (style lucide, stroke currentColor) ----------
const icons = {
  sun: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  globe: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  download: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  mail: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  linkedin: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
  github: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  snowflake: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="M2 12h20"/><path d="m19.07 4.93-14.14 14.14"/><path d="m12 6 2-2"/><path d="m12 6-2-2"/><path d="m12 18 2 2"/><path d="m12 18-2 2"/></svg>',
  lock: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  arrow: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
};

// ---------- État ----------
const STORAGE_LANG = 'lang';
const STORAGE_THEME = 'theme';

function getLang(): Lang {
  const saved = localStorage.getItem(STORAGE_LANG);
  return saved === 'en' ? 'en' : 'fr';
}

function getTheme(): 'dark' | 'light' {
  const saved = localStorage.getItem(STORAGE_THEME);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: 'dark' | 'light') {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  localStorage.setItem(STORAGE_THEME, theme);
}

// Saison des fêtes : 1er décembre → 6 janvier
function holidaySeason(): string | null {
  const now = new Date();
  if (now.getMonth() === 11) return `xmas-${now.getFullYear()}`;
  if (now.getMonth() === 0 && now.getDate() <= 6) return `xmas-${now.getFullYear() - 1}`;
  return null;
}

let lang: Lang = getLang();

// ---------- Animation au scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

const rv = (delay = 0) => `reveal" style="--reveal-delay:${delay}ms`;

function observeReveals() {
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
}

// ---------- Rendu ----------
function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function render() {
  const t = translations[lang];
  const isDark = document.documentElement.classList.contains('dark');

  const portfolioHtml = `
    <div class="grid gap-4 sm:grid-cols-2">
      ${portfolioItems
        .map((item, i) => {
          const confidential = item.confidential || !item.href;
          const badge = item.period
            ? `<span class="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-muted-foreground">${esc(item.period)}</span>`
            : '';
          const body = `
            <div class="mb-2 flex items-start justify-between gap-2">
              <h3 class="font-semibold">${esc(item.title[lang])}</h3>
              <span class="shrink-0 text-muted-foreground ${confidential ? '' : 'transition-colors group-hover:text-foreground'}">${confidential ? icons.lock : icons.arrow}</span>
            </div>
            ${badge ? `<div class="mb-2">${badge}</div>` : ''}
            <p class="flex-1 text-sm leading-relaxed text-muted-foreground">${esc(item.description[lang])}</p>
            ${confidential
              ? `<span class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">${esc(t.portfolio.confidential)}</span>`
              : `<span class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  ${lang === 'fr' ? 'Voir le projet' : 'View project'}
                  <span class="transition-transform group-hover:translate-x-0.5">→</span>
                </span>`}`;
          return confidential
            ? `<div class="${rv(i * 70)} flex flex-col rounded-xl border border-dashed border-border p-5">${body}</div>`
            : `<a href="${item.href}" target="_blank" rel="noopener noreferrer"
                 class="group ${rv(i * 70)} flex flex-col rounded-xl border border-border p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-md">${body}</a>`;
        })
        .join('')}
    </div>`;

  const experienceHtml = t.experience.items
    .map(
      (item, i) => `
      <div class="${rv(i * 100)} relative border-l border-border pb-8 pl-6 last:pb-0">
        <span class="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-foreground/40"></span>
        <h3 class="font-semibold">${esc(item.title)}</h3>
        <p class="text-sm text-muted-foreground">${esc(item.company)}</p>
        <p class="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">${esc(item.period)}</p>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(item.description)}</p>
      </div>`
    )
    .join('');

  const skillsHtml = t.skills.groups
    .map(
      (group) => `
      <div>
        <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">${esc(group.label)}</h3>
        <div class="flex flex-wrap gap-2">
          ${group.items.map((s) => `<span class="rounded-full border border-border px-3 py-1 text-sm">${esc(s)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const softSkillsHtml = t.skills.softSkills
    .map(
      (skill, i) => `
      <div class="${rv(200 + i * 60)} rounded-xl border border-border p-4">
        <h3 class="font-semibold">${esc(skill.title)}</h3>
        <p class="mt-1 text-sm leading-relaxed text-muted-foreground">${esc(skill.description)}</p>
      </div>`
    )
    .join('');

  const section = (num: string, id: string, title: string, inner: string) => `
    <section id="${id}" class="mb-20 scroll-mt-24">
      <div class="reveal mb-8">
        <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">${num}</p>
        <h2 class="text-2xl font-bold md:text-3xl">${esc(title)}</h2>
      </div>
      ${inner}
    </section>`;

  const season = holidaySeason();
  const showXmas = season !== null && localStorage.getItem('xmas-dismissed') !== season;
  const flakes = Array.from(
    { length: 14 },
    (_, i) =>
      `<span class="xmas-flake" style="left:${(i * 7.3) % 100}%;animation-duration:${2.4 + (i % 5) * 0.7}s;animation-delay:${(i % 7) * 0.4}s"></span>`
  ).join('');
  const xmasHtml = showXmas
    ? `<div class="xmas-banner">${flakes}<span class="inline-flex items-center gap-2">${icons.snowflake}${esc(t.xmas.message)}</span><button type="button" data-action="dismiss-xmas" class="xmas-close" aria-label="${esc(t.xmas.dismiss)}">×</button></div>`
    : '';

  document.getElementById('app')!.innerHTML = `
  ${xmasHtml}
  <header class="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur">
    <div class="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
      <a href="#top" class="font-display text-lg font-bold tracking-tight">HG<span class="text-muted-foreground">.</span></a>
      <nav class="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
        <a href="#about" class="transition-colors hover:text-foreground">${esc(t.nav.about)}</a>
        <a href="#experience" class="transition-colors hover:text-foreground">${esc(t.nav.experience)}</a>
        <a href="#portfolio" class="transition-colors hover:text-foreground">${esc(t.nav.portfolio)}</a>
        <a href="#skills" class="transition-colors hover:text-foreground">${esc(t.nav.skills)}</a>
        <a href="#contact" class="transition-colors hover:text-foreground">${esc(t.nav.contact)}</a>
      </nav>
      <div class="flex items-center gap-2">
        <button data-action="toggle-lang" aria-label="Toggle language"
          class="flex h-8 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium transition-colors hover:bg-accent">
          ${icons.globe}<span>${lang === 'fr' ? 'EN' : 'FR'}</span>
        </button>
        <button data-action="toggle-theme" aria-label="Toggle theme"
          class="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent">
          ${isDark ? icons.sun : icons.moon}
        </button>
      </div>
    </div>
  </header>

  <main id="top" class="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pt-24">
    <!-- Hero -->
    <section class="mb-24 flex flex-col items-center text-center">
      <img src="${import.meta.env.BASE_URL}professional-developer-portrait.jpeg" alt="Herman Geku"
        class="reveal mb-8 h-36 w-36 rounded-full border-4 border-border object-cover md:h-44 md:w-44" />
      <p class="reveal mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground" style="--reveal-delay:100ms">${esc(t.hero.eyebrow)}</p>
      <h1 class="reveal max-w-2xl text-3xl font-bold md:text-5xl" style="--reveal-delay:200ms">${esc(t.hero.headline)}</h1>
      <p class="reveal mt-4 text-lg font-medium text-muted-foreground md:text-xl" style="--reveal-delay:300ms">${esc(t.hero.role)}</p>
      <p class="reveal mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground" style="--reveal-delay:400ms">${esc(t.hero.description)}</p>
      <div class="reveal mt-8 flex flex-col gap-3 sm:flex-row" style="--reveal-delay:500ms">
        <a href="https://wa.me/+243817877472" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] px-5 py-2.5 text-sm font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white">
          ${icons.whatsapp}${esc(t.hero.whatsapp)}
        </a>
        <a href="${import.meta.env.BASE_URL}cv-herman-geku.pdf" download
          class="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground">
          ${icons.download}${esc(t.hero.resume)}
        </a>
      </div>
    </section>

    ${section('01', 'about', t.about.title, `
      <div class="reveal space-y-4 leading-relaxed text-muted-foreground">
        ${t.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
      </div>`)}

    ${section('02', 'experience', t.experience.title, `<div>${experienceHtml}</div>`)}

    ${section('03', 'portfolio', t.portfolio.title, portfolioHtml)}

    ${section('04', 'skills', t.skills.title, `
      <div class="space-y-10">
        <div class="reveal space-y-6">${skillsHtml}</div>
        <div>
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">${esc(t.skills.softTitle)}</h3>
          <div class="grid gap-4 sm:grid-cols-2">${softSkillsHtml}</div>
        </div>
      </div>`)}

    ${section('05', 'contact', t.contact.title, `
      <p class="reveal mb-8 leading-relaxed text-muted-foreground">${esc(t.contact.description)}</p>
      <div class="grid gap-4 sm:grid-cols-3">
        <a href="mailto:${esc(t.contact.email)}" class="reveal flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-accent">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">${icons.mail}</span>
          <span class="min-w-0">
            <span class="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Email</span>
            <span class="block truncate text-sm">${esc(t.contact.email)}</span>
          </span>
        </a>
        <a href="https://linkedin.com/in/hermangeku" target="_blank" rel="noopener noreferrer" class="reveal flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-accent">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">${icons.linkedin}</span>
          <span class="min-w-0">
            <span class="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">LinkedIn</span>
            <span class="block truncate text-sm">${esc(t.contact.linkedin)}</span>
          </span>
        </a>
        <a href="https://github.com/hermangeku" target="_blank" rel="noopener noreferrer" class="reveal flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-accent">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">${icons.github}</span>
          <span class="min-w-0">
            <span class="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">GitHub</span>
            <span class="block truncate text-sm">${esc(t.contact.github)}</span>
          </span>
        </a>
      </div>`)}
  </main>

  <footer class="border-t border-border py-10 text-center">
    <p class="text-sm text-muted-foreground">${esc(t.footer)}</p>
  </footer>`;

  observeReveals();
}

// ---------- Événements (délégation) ----------
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'toggle-lang') {
    lang = lang === 'fr' ? 'en' : 'fr';
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang;
    render();
  } else if (action === 'toggle-theme') {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    render();
  } else if (action === 'dismiss-xmas') {
    const season = holidaySeason();
    if (season) localStorage.setItem('xmas-dismissed', season);
    btn.closest('.xmas-banner')?.remove();
  }
});

// ---------- Init ----------
document.documentElement.lang = lang;
applyTheme(getTheme());
render();
