import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/main.css';

import { el, mount, qs } from './ui/dom';
import {
  getSelection,
  getState,
  selectElement,
  setAtomMode,
  setView,
  subscribe,
} from './ui/state';
import { getLocale, onLocaleChange, t } from './i18n';
import { initTooltips, term } from './ui/tooltip';
import { createSearchBox } from './ui/search-box';
import { createLanguageSwitcher } from './ui/language-switcher';
import { renderElementCard } from './ui/element-card';
import { renderConfigChips, copyConfiguration } from './ui/config-view';
import { renderShellTable } from './ui/shell-table';
import { renderAtom } from './ui/atom-view';
import { renderPeriodicTable } from './ui/periodic-table';
import { renderAufbau } from './ui/aufbau-panel';
import { renderCompare } from './ui/compare-view';
import { renderQuiz, pauseQuiz } from './ui/quiz';
import { downloadAtomPng, downloadCloudPng } from './ui/snapshot';
import { renderBehavior } from './ui/behavior';
import { renderOrbitals } from './ui/orbitals-view';
import { renderIons } from './ui/ions-view';
import { renderElectronCloud, stopElectronCloud } from './ui/electron-cloud';
import { applyTheme, getTheme, toggleTheme } from './ui/theme';

const ICON = {
  sun: 'M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36l-1.42-1.42M6.34 6.34L4.92 4.92m12.02 0l-1.42 1.42M6.34 17.66l-1.42 1.42M12 8a4 4 0 100 8 4 4 0 000-8z',
  moon: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z',
  printer: 'M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6v-8z',
  download: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 3v13m0 0l-4-4m4 4l4-4',
};

let deferredPrompt: { prompt: () => void } | null = null;

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/></svg>`;

function iconButton(label: string, svgPath: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: 'btn-ghost rounded-lg p-2',
    title: label,
    'aria-label': label,
    html: `<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${svgPath}"/></svg>`,
  }) as HTMLButtonElement;
  b.addEventListener('click', onClick);
  return b;
}

function sectionHeader(title: string, subtitle: string, extra?: HTMLElement): HTMLElement {
  return el(
    'div',
    { class: 'flex flex-col gap-3 border-b border-lab-700 bg-lab-900/40 px-6 py-4 sm:flex-row sm:items-center sm:justify-between' },
    [
      el('div', {}, [
        el('h3', { class: 'text-sm font-bold uppercase tracking-wider text-white', text: title }),
        el('p', { class: 'text-[11px] text-lab-muted', text: subtitle }),
      ]),
      extra ?? el('span'),
    ]
  );
}

// ---------- Header ----------
// (all UI strings come from the i18n layer; comments in English)
function buildHeader(): HTMLElement {
  const state = getState();
  const tab = (label: string, active: boolean, onClick: () => void) => {
    const b = el('button', {
      type: 'button',
      class: `rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors ${
        active ? 'bg-accent text-white' : 'text-lab-muted hover:text-white'
      }`,
      'aria-pressed': active ? 'true' : 'false',
      text: label,
    });
    b.addEventListener('click', onClick);
    return b;
  };

  const logo = el('div', { class: 'flex items-center gap-3' }, [
    el('div', {
      class: 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-lg',
      html: LOGO_SVG,
    }),
    el('div', { class: 'hidden sm:block' }, [
      el('h1', { class: 'text-lg font-bold leading-none text-white' }, [
        document.createTextNode('ORBITAL'),
        el('span', { class: 'font-light text-accent', text: 'PRO' }),
      ]),
      el('span', {
        class: 'text-[10px] font-mono uppercase tracking-[0.2em] text-lab-muted',
        text: t('app.tagline'),
      }),
    ]),
  ]);

  const tabs = el('div', { class: 'flex items-center rounded-lg border border-lab-700 bg-lab-900 p-1' }, [
    tab(t('nav.lab'), state.view === 'lab', () => setView('lab')),
    tab(t('nav.quiz'), state.view === 'quiz', () => setView('quiz')),
  ]);

  const printBtn = iconButton(t('action.print'), ICON.printer, () => window.print());
  printBtn.classList.add('hidden', 'sm:inline-flex');

  const themeBtn = iconButton(t('action.theme'), getTheme() === 'dark' ? ICON.sun : ICON.moon, () => {
    toggleTheme();
    render();
  });

  const rightItems: HTMLElement[] = [tabs, printBtn, themeBtn];
  if (deferredPrompt) {
    const installBtn = iconButton(t('action.install'), ICON.download, () => {
      deferredPrompt?.prompt();
      deferredPrompt = null;
      render();
    });
    rightItems.push(installBtn);
  }
  rightItems.push(createLanguageSwitcher());

  return el('nav', { class: 'sticky top-0 z-40 border-b border-lab-700 bg-lab-950/90 backdrop-blur-md' }, [
    el('div', { class: 'mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6' }, [
      logo,
      el('div', { class: 'flex items-center gap-2' }, rightItems),
    ]),
  ]);
}

// ---------- Hero (element card + atom) ----------
function buildHero(): HTMLElement {
  const sel = getSelection();
  const state = getState();

  // Left column: data
  const left = el('div', {
    class: 'relative flex-1 border-b border-lab-700 bg-lab-900/30 p-6 sm:p-8 lg:border-b-0 lg:border-r',
  });

  if (!sel) {
    left.append(
      el('div', { class: 'flex min-h-[360px] flex-col items-center justify-center gap-5 text-center' }, [
        el('div', { class: 'relative h-16 w-16' }, [
          el('div', { class: 'absolute inset-0 rounded-full border-4 border-lab-800' }),
          el('div', {
            class: 'absolute inset-0 rounded-full border-4 border-accent border-t-transparent',
            style: 'animation:orbit-spin 1.4s linear infinite',
          }),
        ]),
        el('div', {}, [
          el('p', { class: 'text-sm font-bold uppercase tracking-wider text-white', text: t('standby.title') }),
          el('p', { class: 'mt-1 text-xs text-lab-muted', text: t('standby.sub') }),
        ]),
      ])
    );
  } else {
    const cardHost = el('div');
    renderElementCard(cardHost, sel);

    const chips = el('div', {
      class: 'flex min-h-[3rem] flex-wrap items-center gap-2 rounded-lg border border-lab-700 bg-lab-950/70 p-4',
    });
    renderConfigChips(chips, sel.config);

    const copyBtn = el('button', {
      type: 'button',
      class: 'text-[10px] font-bold uppercase tracking-wide text-lab-muted transition-colors hover:text-white',
      text: t('config.copy'),
    });
    copyBtn.addEventListener('click', () => void copyConfiguration(sel.config));

    left.append(
      cardHost,
      el('div', { class: 'mt-6' }, [
        el('div', { class: 'mb-2 flex flex-wrap items-center justify-between gap-2' }, [
          el('span', {
            class: 'text-[10px] font-bold uppercase tracking-widest text-accent',
          }, [term('noble', t('config.title'))]),
          copyBtn,
        ]),
        chips,
      ])
    );

    if (sel.element.category === 'transition-metal') {
      left.append(
        el('p', { class: 'mt-3 text-[11px] leading-relaxed text-lab-muted', text: t('config.transitionNote') })
      );
    }
  }

  // Right column: atom
  const atomTarget = el('div', { class: 'flex h-full w-full items-center justify-center p-4' });
  const right = el('div', {
    class: 'relative flex w-full flex-col border-t border-lab-700 bg-lab-950 lg:w-[440px] lg:border-t-0',
  });

  const modeToggle = el('div', { class: 'absolute left-4 top-4 z-10 flex items-center rounded-lg border border-lab-700 bg-lab-900 p-1' }, [
    orderBtn(t('atom.modeDynamic'), state.atomMode === 'orbit', () => setAtomMode('orbit')),
    orderBtn(t('atom.modeStatic'), state.atomMode === 'static', () => setAtomMode('static')),
    orderBtn(t('atom.modeCloud'), state.atomMode === 'cloud', () => setAtomMode('cloud')),
  ]);

  const downloadBtn = iconButton(
    t('atom.download'),
    'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
    () => {
      const s = getSelection();
      if (!s) return;
      if (getState().atomMode === 'cloud') downloadCloudPng(s);
      else downloadAtomPng(s);
    }
  );
  const dlWrap = el('div', { class: 'absolute right-4 top-4 z-10' }, [downloadBtn]);

  right.append(
    modeToggle,
    dlWrap,
    el('div', {
      class:
        'flex h-full min-h-[360px] w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)]',
    }, [atomTarget])
  );
  if (state.atomMode !== 'cloud') {
    right.append(
      el('p', {
        class: 'absolute bottom-3 left-0 w-full px-4 text-center text-[10px] leading-tight text-lab-600',
        text: t('atom.disclaimer'),
      })
    );
  }

  if (sel) {
    if (state.atomMode === 'cloud') renderElectronCloud(atomTarget, sel.config);
    else renderAtom(atomTarget, sel.config, sel.element.symbol, state.atomMode === 'orbit');
  } else {
    downloadBtn.disabled = true;
    atomTarget.append(
      el('span', { class: 'font-mono text-xs uppercase tracking-widest text-lab-700', text: '—' })
    );
  }

  return el('div', { class: 'panel flex flex-col overflow-hidden lg:flex-row' }, [left, right]);
}

function orderBtn(label: string, active: boolean, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: `rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition-colors ${
      active ? 'bg-accent text-white' : 'text-lab-muted hover:text-white'
    }`,
    'aria-pressed': active ? 'true' : 'false',
    text: label,
  }) as HTMLButtonElement;
  b.addEventListener('click', onClick);
  return b;
}

// ---------- Sections ----------
function buildShellTableSection(): HTMLElement {
  const sel = getSelection();
  const legend = el('div', { class: 'flex items-center gap-2 rounded-lg border border-valence/20 bg-valence/5 px-3 py-1.5' }, [
    el('span', { class: 'h-2 w-2 rounded-full bg-valence' }),
    el('span', { class: 'text-[10px] font-bold uppercase tracking-wide text-valence', text: t('table.legendValence') }),
  ]);

  const body = el('div', { class: 'overflow-x-auto' });
  if (sel) {
    const table = el('table', { class: 'w-full min-w-[640px] border-collapse text-left' }, [
      el('thead', {}, [
        el('tr', { class: 'border-b border-lab-700 bg-lab-900 text-[10px] font-bold uppercase text-lab-muted' }, [
          el('th', { class: 'py-3 pl-6 pr-4', text: t('table.level') }),
          el('th', { class: 'px-4 py-3 text-center', text: t('table.shell') }),
          el('th', { class: 'px-4 py-3' }, [term('subshell', t('table.occupancy'))]),
          el('th', { class: 'py-3 pl-4 pr-6 text-right', text: t('table.status') }),
        ]),
      ]),
    ]);
    const tbody = el('tbody', { class: 'font-mono text-sm' });
    renderShellTable(tbody, sel.config);
    table.append(tbody);
    body.append(table);
  } else {
    body.append(el('p', { class: 'px-6 py-8 text-center text-sm text-lab-muted', text: t('standby.sub') }));
  }

  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('table.title'), t('table.subtitle'), legend),
    body,
  ]);
}

function buildPeriodicSection(): HTMLElement {
  const tableHost = el('div', { class: 'p-4 sm:p-6' });
  renderPeriodicTable(tableHost, getState().z);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('ptable.title'), t('ptable.subtitle')),
    tableHost,
  ]);
}

function buildBehaviorSection(): HTMLElement | null {
  const sel = getSelection();
  if (!sel) return null;
  const body = el('div', { class: 'p-6' });
  renderBehavior(body, sel.element);
  return el('section', { class: 'panel overflow-hidden border-l-4 border-accent' }, [
    sectionHeader(t('behavior.title'), t('behavior.subtitle')),
    body,
  ]);
}

function buildOrbitalsSection(): HTMLElement | null {
  const sel = getSelection();
  if (!sel) return null;
  const body = el('div', { class: 'p-6' });
  renderOrbitals(body, sel.config);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('orbitals.title'), t('orbitals.subtitle')),
    body,
  ]);
}

function buildIonsSection(): HTMLElement {
  const body = el('div', { class: 'p-6' });
  renderIons(body, getState().z);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('ions.title'), t('ions.subtitle')),
    body,
  ]);
}

function buildAufbauSection(): HTMLElement {
  const body = el('div', { class: 'p-6' });
  renderAufbau(body, getState().z);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('aufbau.title'), t('aufbau.subtitle')),
    body,
  ]);
}

function buildCompareSection(): HTMLElement {
  const body = el('div', { class: 'p-6' });
  renderCompare(body, getSelection(), getState().compareZ);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('compare.title'), t('compare.subtitle')),
    body,
  ]);
}

function buildGlossarySection(): HTMLElement {
  const items: Array<[string, string, string]> = [
    ['shell', t('glossary.shell'), t('glossary.shellDef')],
    ['subshell', t('glossary.subshell'), t('glossary.subshellDef')],
    ['orbital', t('glossary.orbital'), t('glossary.orbitalDef')],
    ['valence', t('glossary.valence'), t('glossary.valenceDef')],
    ['noble', t('glossary.noble'), t('glossary.nobleDef')],
    ['aufbau', t('glossary.aufbau'), t('glossary.aufbauDef')],
  ];
  const grid = el(
    'div',
    { class: 'grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-3' },
    items.map(([, term_, def]) =>
      el('div', { class: 'rounded-lg border border-lab-700 bg-lab-950/40 p-4' }, [
        el('h4', { class: 'mb-1 text-sm font-bold text-accent', text: term_ }),
        el('p', { class: 'text-xs leading-relaxed text-lab-muted', text: def }),
      ])
    )
  );
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('glossary.title'), t('disclaimer.title')),
    grid,
  ]);
}

function buildDisclaimer(): HTMLElement {
  const note = (body: string) =>
    el('p', { class: 'text-[11px] leading-relaxed text-lab-muted', text: body });
  return el('section', { class: 'panel border-l-4 border-amber-500/50 p-6' }, [
    el('h3', { class: 'mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-400' }, [
      el('span', { text: '⚠' }),
      el('span', { text: t('disclaimer.title') }),
    ]),
    el('div', { class: 'space-y-2' }, [
      note(t('disclaimer.body')),
      note(t('disclaimer.magnetism')),
      note(t('disclaimer.groups')),
    ]),
  ]);
}

// ---------- Views ----------
function buildLabView(): HTMLElement {
  // Single column: full-width search on top, then every section stacked.
  const sections: Array<HTMLElement | null> = [
    buildSearchPanel(),
    buildHero(),
    buildBehaviorSection(),
    buildShellTableSection(),
    buildOrbitalsSection(),
    buildIonsSection(),
    buildPeriodicSection(),
    buildAufbauSection(),
    buildCompareSection(),
    buildGlossarySection(),
    buildDisclaimer(),
  ];
  return el(
    'div',
    { class: 'space-y-6' },
    sections.filter((s): s is HTMLElement => s !== null)
  );
}

function buildSearchPanel(): HTMLElement {
  return el('section', { class: 'panel border-t-2 border-accent p-5 sm:p-6' }, [
    el('label', {
      for: 'smart-input',
      class: 'mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-lab-muted',
    }, [
      el('span', {
        html: '<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>',
      }),
      el('span', { text: t('search.label') }),
    ]),
    createSearchBox(),
  ]);
}

function buildQuizView(): HTMLElement {
  const body = el('div', { class: 'p-6' });
  renderQuiz(body);
  return el('div', { class: 'mx-auto max-w-3xl' }, [
    el('section', { class: 'panel overflow-hidden' }, [
      sectionHeader(t('quiz.title'), t('quiz.subtitle')),
      body,
    ]),
  ]);
}

function buildFooter(): HTMLElement {
  const year = new Date().getFullYear();
  const spec = (label: string, value: string, accent = false) =>
    el('span', { class: 'inline-flex items-center gap-1.5' }, [
      el('span', { class: 'text-lab-muted', text: label }),
      el('span', { class: accent ? 'text-accent' : 'text-white', text: value }),
    ]);
  return el('footer', { class: 'mt-12 border-t border-lab-700 bg-lab-900/50 py-8' }, [
    el('div', { class: 'mx-auto max-w-6xl px-4 text-center sm:px-6' }, [
      el('div', {
        class:
          'mb-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px]',
      }, [
        spec(t('specs.data'), t('specs.dataValue')),
        el('span', { class: 'hidden text-lab-700 sm:inline', text: '·' }),
        spec(t('specs.engine'), t('specs.engineValue'), true),
        el('span', { class: 'hidden text-lab-700 sm:inline', text: '·' }),
        spec(t('specs.range'), t('specs.rangeValue')),
      ]),
      el('p', { class: 'text-[11px] font-medium text-lab-text', text: t('footer.rights', { year }) }),
      el('p', {
        class: 'mt-1 text-[10px] font-mono uppercase tracking-widest text-lab-muted',
        text: t('footer.note'),
      }),
    ]),
  ]);
}

// ---------- Render root ----------
function render(): void {
  const state = getState();
  if (state.view !== 'quiz') pauseQuiz();
  if (state.atomMode !== 'cloud' || state.view !== 'lab') stopElectronCloud();
  mount(qs('#app-header'), buildHeader());
  mount(qs('#app'), state.view === 'quiz' ? buildQuizView() : buildLabView());
  mount(qs('#app-footer'), buildFooter());
}

// ---------- Shareable URLs (?z=) ----------
let lastUrlZ: number | null = null;

function readUrlZ(): number | null {
  const p = new URLSearchParams(location.search).get('z');
  const z = p ? Number(p) : NaN;
  return Number.isInteger(z) && z >= 1 && z <= 118 ? z : null;
}

function syncUrl(z: number | null): void {
  if (z === null || z === lastUrlZ) return;
  lastUrlZ = z;
  history.pushState({ z }, '', `?z=${z}`);
}

function registerServiceWorker(): void {
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        /* offline support is best-effort */
      });
    });
  }
}

function boot(): void {
  applyTheme();
  document.documentElement.lang = getLocale();
  initTooltips();
  registerServiceWorker();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as unknown as { prompt: () => void };
    render();
  });

  render();
  subscribe(render);
  subscribe((s) => syncUrl(s.z));
  onLocaleChange(render);

  const initial = readUrlZ() ?? 6; // Carbon by default
  lastUrlZ = initial; // avoid pushing a history entry for the initial state
  selectElement(initial);

  window.addEventListener('popstate', () => {
    const z = readUrlZ();
    if (z !== null) {
      lastUrlZ = z; // applying from history: don't push again
      selectElement(z);
    }
  });
}

boot();
