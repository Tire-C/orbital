import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/main.css';

import { el, mount, qs } from './ui/dom';
import {
  getSelection,
  getState,
  selectElement,
  setAtomDynamic,
  setConfigOrder,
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
import { renderQuiz } from './ui/quiz';
import { downloadAtomPng } from './ui/snapshot';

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
      class: 'flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white shadow-lg',
      html: LOGO_SVG,
    }),
    el('div', {}, [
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

  return el('nav', { class: 'sticky top-0 z-40 border-b border-lab-700 bg-lab-950/80 backdrop-blur-xl' }, [
    el('div', { class: 'mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6' }, [
      logo,
      el('div', { class: 'flex items-center gap-3' }, [tabs, createLanguageSwitcher()]),
    ]),
  ]);
}

// ---------- Hero (scheda + atomo) ----------
function buildHero(): HTMLElement {
  const sel = getSelection();
  const state = getState();

  // Colonna sinistra: dati
  const left = el('div', {
    class: 'relative flex-1 border-b border-lab-700 bg-lab-900/30 p-6 sm:p-8 xl:border-b-0 xl:border-r',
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
    renderConfigChips(chips, sel.config, state.configOrder);

    const orderToggle = el('div', { class: 'flex items-center rounded-lg border border-lab-700 bg-lab-900 p-0.5' }, [
      orderBtn(t('config.orderDisplay'), state.configOrder === 'display', () => setConfigOrder('display')),
      orderBtn(t('config.orderFill'), state.configOrder === 'fill', () => setConfigOrder('fill')),
    ]);

    const copyBtn = el('button', {
      type: 'button',
      class: 'text-[10px] font-bold uppercase tracking-wide text-lab-muted transition-colors hover:text-white',
      text: t('config.copy'),
    });
    copyBtn.addEventListener('click', () => void copyConfiguration(sel.config, state.configOrder));

    left.append(
      cardHost,
      el('div', { class: 'mt-6' }, [
        el('div', { class: 'mb-2 flex flex-wrap items-center justify-between gap-2' }, [
          el('span', {
            class: 'text-[10px] font-bold uppercase tracking-widest text-accent',
          }, [term('noble', t('config.title'))]),
          el('div', { class: 'flex items-center gap-3' }, [orderToggle, copyBtn]),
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

  // Colonna destra: atomo
  const atomTarget = el('div', { class: 'flex h-full w-full items-center justify-center p-4' });
  const right = el('div', {
    class: 'relative flex w-full flex-col border-t border-lab-700 bg-lab-950 xl:w-[480px] xl:border-t-0',
  });

  const modeToggle = el('div', { class: 'absolute left-4 top-4 z-10 flex items-center rounded-lg border border-lab-700 bg-lab-900 p-1' }, [
    orderBtn(t('atom.modeDynamic'), state.atomDynamic, () => setAtomDynamic(true)),
    orderBtn(t('atom.modeStatic'), !state.atomDynamic, () => setAtomDynamic(false)),
  ]);

  const downloadBtn = iconButton(
    t('atom.download'),
    'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
    () => {
      const s = getSelection();
      if (s) downloadAtomPng(s);
    }
  );
  const dlWrap = el('div', { class: 'absolute right-4 top-4 z-10' }, [downloadBtn]);

  right.append(
    modeToggle,
    dlWrap,
    el('div', {
      class:
        'flex h-full min-h-[360px] w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)]',
    }, [atomTarget]),
    el('p', {
      class: 'absolute bottom-3 left-0 w-full px-4 text-center text-[10px] leading-tight text-lab-600',
      text: t('atom.disclaimer'),
    })
  );

  if (sel) {
    renderAtom(atomTarget, sel.config, sel.element.symbol, state.atomDynamic);
  } else {
    downloadBtn.disabled = true;
    atomTarget.append(
      el('span', { class: 'font-mono text-xs uppercase tracking-widest text-lab-700', text: '—' })
    );
  }

  return el('div', { class: 'panel flex flex-col overflow-hidden xl:flex-row' }, [left, right]);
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

// ---------- Sezioni ----------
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
  const tableHost = el('div', { class: 'overflow-x-auto p-4 sm:p-6' });
  renderPeriodicTable(tableHost, getState().z);
  return el('section', { class: 'panel overflow-hidden' }, [
    sectionHeader(t('ptable.title'), t('ptable.subtitle')),
    tableHost,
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

// ---------- Viste ----------
function buildLabView(): HTMLElement {
  const sidebar = el('aside', { class: 'space-y-6 lg:sticky lg:top-24' }, [
    el('div', { class: 'panel border-t-2 border-accent p-6' }, [
      el('label', { class: 'mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-lab-muted' }, [
        el('span', {
          html: '<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>',
        }),
        el('span', { text: t('search.label') }),
      ]),
      createSearchBox(),
    ]),
    buildSpecs(),
  ]);

  const mainCol = el('div', { class: 'space-y-6' }, [
    buildHero(),
    buildShellTableSection(),
    buildPeriodicSection(),
    buildAufbauSection(),
    buildCompareSection(),
    buildGlossarySection(),
    buildDisclaimer(),
  ]);

  return el('div', { class: 'grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr]' }, [
    sidebar,
    mainCol,
  ]);
}

function buildSpecs(): HTMLElement {
  const row = (label: string, value: string, accent = false) =>
    el('li', { class: 'flex justify-between border-b border-lab-800 pb-2' }, [
      el('span', { class: 'text-lab-muted', text: label }),
      el('span', { class: accent ? 'text-accent' : 'text-white', text: value }),
    ]);
  return el('div', { class: 'panel hidden p-5 lg:block' }, [
    el('h3', { class: 'mb-4 text-[10px] font-bold uppercase tracking-widest text-lab-muted', text: t('specs.title') }),
    el('ul', { class: 'space-y-3 font-mono text-[11px]' }, [
      row(t('specs.data'), t('specs.dataValue')),
      row(t('specs.engine'), t('specs.engineValue'), true),
      row(t('specs.range'), t('specs.rangeValue')),
    ]),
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
  return el('footer', { class: 'mt-12 border-t border-lab-700 bg-lab-900/50 py-8 text-center' }, [
    el('p', { class: 'text-[11px] font-medium text-lab-text', text: t('footer.rights', { year }) }),
    el('p', { class: 'mt-1 text-[10px] font-mono uppercase tracking-widest text-lab-muted', text: t('footer.note') }),
  ]);
}

// ---------- Render root ----------
function render(): void {
  const state = getState();
  mount(qs('#app-header'), buildHeader());
  mount(qs('#app'), state.view === 'quiz' ? buildQuizView() : buildLabView());
  mount(qs('#app-footer'), buildFooter());
}

function boot(): void {
  document.documentElement.lang = getLocale();
  initTooltips();
  render();
  subscribe(render);
  onLocaleChange(render);
  // Selezione iniziale per una prima esperienza ricca
  selectElement(6); // Carbonio
}

boot();
