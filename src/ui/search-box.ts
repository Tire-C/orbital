import { el, mount } from './dom';
import { getElement } from '../core/elements';
import { resolveQuery, suggest } from '../core/search';
import { categoryColor, categoryLabel } from './category';
import { elementName, t } from '../i18n';
import { selectElement } from './state';
import { showToast } from './toast';

/** Search box with a suggestions dropdown and keyboard navigation. */
export function createSearchBox(): HTMLElement {
  const input = el('input', {
    type: 'text',
    id: 'smart-input',
    class: 'field w-full rounded-lg px-4 py-3 pr-10 font-mono text-sm',
    placeholder: t('search.placeholder'),
    autocomplete: 'off',
    role: 'combobox',
    'aria-expanded': 'false',
    'aria-controls': 'search-suggestions',
    'aria-autocomplete': 'list',
    'aria-label': t('search.label'),
  });

  const dropdown = el('ul', {
    id: 'search-suggestions',
    role: 'listbox',
    class:
      'absolute left-0 right-0 top-full z-30 mt-1 hidden max-h-72 overflow-y-auto rounded-lg border border-lab-700 bg-lab-850 shadow-2xl',
  });

  let items: number[] = [];
  let highlight = -1;

  const close = () => {
    dropdown.classList.add('hidden');
    input.setAttribute('aria-expanded', 'false');
    highlight = -1;
  };

  const commit = (z: number) => {
    selectElement(z);
    input.value = '';
    close();
  };

  const paint = () => {
    if (items.length === 0) {
      close();
      return;
    }
    mount(
      dropdown,
      ...items.map((z, i) => {
        const e = getElement(z);
        const color = categoryColor(e.category);
        const li = el(
          'li',
          {
            role: 'option',
            id: `sugg-${z}`,
            'aria-selected': i === highlight ? 'true' : 'false',
            class: `flex cursor-pointer items-center gap-3 px-3 py-2 transition-colors ${
              i === highlight ? 'bg-lab-800' : 'hover:bg-lab-800'
            }`,
          },
          [
            el('span', {
              class: 'flex h-8 w-8 items-center justify-center rounded font-mono text-sm font-bold',
              style: `color:${color};background:color-mix(in srgb,${color} 12%,transparent)`,
              text: e.symbol,
            }),
            el('span', { class: 'flex-1' }, [
              el('span', { class: 'block text-sm text-white', text: elementName(z) }),
              el('span', { class: 'block text-[10px] text-lab-muted', text: categoryLabel(e.category) }),
            ]),
            el('span', { class: 'font-mono text-xs text-lab-muted', text: `Z ${z}` }),
          ]
        );
        li.addEventListener('mousedown', (ev) => {
          ev.preventDefault();
          commit(z);
        });
        return li;
      })
    );
    dropdown.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');
  };

  input.addEventListener('input', () => {
    items = suggest(input.value, 8);
    highlight = -1;
    paint();
  });

  input.addEventListener('keydown', (ev) => {
    const key = (ev as KeyboardEvent).key;
    if (key === 'ArrowDown' && items.length) {
      ev.preventDefault();
      highlight = (highlight + 1) % items.length;
      paint();
    } else if (key === 'ArrowUp' && items.length) {
      ev.preventDefault();
      highlight = (highlight - 1 + items.length) % items.length;
      paint();
    } else if (key === 'Enter') {
      ev.preventDefault();
      if (highlight >= 0 && items[highlight]) {
        commit(items[highlight]);
      } else {
        const z = resolveQuery(input.value);
        if (z) commit(z);
        else if (input.value.trim()) showToast(t('search.notFound'), 'error');
      }
    } else if (key === 'Escape') {
      close();
    }
  });

  input.addEventListener('blur', () => window.setTimeout(close, 120));

  const button = el('button', {
    type: 'button',
    class:
      'btn-primary flex items-center justify-center gap-2 rounded-lg px-6 py-3 shadow-lg sm:w-auto',
    text: t('search.button'),
  });
  button.addEventListener('click', () => {
    const z = resolveQuery(input.value);
    if (z) commit(z);
    else if (input.value.trim()) showToast(t('search.notFound'), 'error');
    else input.focus();
  });

  return el('div', {}, [
    el('div', { class: 'flex flex-col gap-3 sm:flex-row' }, [
      el('div', { class: 'relative flex-1' }, [
        input,
        el('div', {
          class:
            'pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-lab-700 px-1.5 text-[10px] text-lab-600',
          text: '⏎',
        }),
        dropdown,
      ]),
      button,
    ]),
    el('p', { class: 'mt-2 text-[11px] text-lab-muted', text: t('search.hint') }),
  ]);
}
