import { el, mount } from './dom';
import { getConfiguration } from '../core/configuration';
import { SHELL_LABELS } from '../core/constants';
import { getElement } from '../core/elements';
import { resolveQuery, suggest } from '../core/search';
import { categoryColor, categoryLabel } from './category';
import { renderConfigChips, valenceSummary } from './config-view';
import { elementName, t } from '../i18n';
import { setCompare } from './state';
import { showToast } from './toast';
import type { Selection } from './state';

function shellsRow(shells: number[]): HTMLElement {
  return el(
    'div',
    { class: 'flex flex-wrap gap-1.5' },
    shells.map((count, i) =>
      el('div', { class: 'flex flex-col items-center rounded border border-lab-700 bg-lab-900 px-2 py-1' }, [
        el('span', { class: 'font-mono text-[10px] text-accent', text: SHELL_LABELS[i] ?? String(i + 1) }),
        el('span', { class: 'font-mono text-sm text-white', text: String(count) }),
      ])
    )
  );
}

function column(sel: Selection): HTMLElement {
  const { element: e, config } = sel;
  const color = categoryColor(e.category);
  const chips = el('div', { class: 'flex flex-wrap items-center gap-2' });
  renderConfigChips(chips, config, 'display');

  return el('div', { class: 'flex-1 rounded-xl border border-lab-700 bg-lab-950/40 p-5' }, [
    el('div', { class: 'mb-4 flex items-baseline gap-3' }, [
      el('span', { class: 'text-4xl font-bold tracking-tighter', style: `color:${color}`, text: e.symbol }),
      el('div', {}, [
        el('div', { class: 'font-medium text-white', text: elementName(e.z) }),
        el('div', { class: 'font-mono text-xs text-lab-muted', text: `Z = ${e.z} · ${categoryLabel(e.category)}` }),
      ]),
    ]),
    el('div', { class: 'space-y-3' }, [
      el('div', {}, [
        el('span', { class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted', text: t('config.title') }),
        chips,
      ]),
      el('div', {}, [
        el('span', { class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted', text: t('compare.shellsLabel') }),
        shellsRow(config.shells),
      ]),
      el('div', {}, [
        el('span', { class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted', text: t('config.valenceLabel') }),
        el('span', { class: 'font-mono text-sm' }, [
          document.createTextNode(`${config.valenceElectrons} e⁻ · `),
          el('span', { class: 'text-accent', text: valenceSummary(config) }),
        ]),
      ]),
    ]),
  ]);
}

function picker(): HTMLElement {
  const wrap = el('div', { class: 'flex-1 rounded-xl border border-dashed border-lab-700 bg-lab-950/20 p-5' });
  const input = el('input', {
    type: 'text',
    class: 'field w-full rounded-lg px-3 py-2 text-sm',
    placeholder: t('compare.placeholder'),
    list: 'compare-suggestions',
    'aria-label': t('compare.placeholder'),
  });
  const datalist = el('datalist', { id: 'compare-suggestions' });
  const resolve = () => {
    const z = resolveQuery(input.value);
    if (z) setCompare(z);
    else if (input.value.trim()) showToast(t('search.notFound'), 'error');
  };
  input.addEventListener('input', () => {
    mount(
      datalist,
      ...suggest(input.value, 8).map((z) =>
        el('option', { value: `${getElement(z).symbol} — ${elementName(z)}` })
      )
    );
  });
  input.addEventListener('keydown', (ev) => {
    if ((ev as KeyboardEvent).key === 'Enter') resolve();
  });
  input.addEventListener('change', resolve);

  wrap.append(
    el('p', { class: 'mb-3 text-sm text-lab-muted', text: t('compare.empty') }),
    input,
    datalist
  );
  return wrap;
}

/** Rende la sezione di confronto: elemento primario a sinistra, secondo elemento (o picker) a destra. */
export function renderCompare(host: HTMLElement, primary: Selection | null, compareZ: number | null): void {
  if (!primary) {
    mount(host, el('p', { class: 'py-6 text-center text-sm text-lab-muted', text: t('standby.sub') }));
    return;
  }

  const right =
    compareZ !== null
      ? el('div', { class: 'relative flex-1' }, [
          column({ element: getElement(compareZ), config: getConfiguration(compareZ) }),
          (() => {
            const btn = el('button', {
              type: 'button',
              class:
                'absolute right-2 top-2 rounded-md border border-lab-700 bg-lab-900 px-2 py-1 text-[10px] uppercase text-lab-muted transition-colors hover:border-red-500/50 hover:text-red-400',
              text: t('compare.remove'),
            });
            btn.addEventListener('click', () => setCompare(null));
            return btn;
          })(),
        ])
      : picker();

  mount(
    host,
    el('div', { class: 'flex flex-col gap-4 lg:flex-row' }, [column(primary), right])
  );
}
