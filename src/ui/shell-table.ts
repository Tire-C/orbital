import { el, mount } from './dom';
import { SHELL_LABELS, SUBSHELL_CAPACITY } from '../core/constants';
import type { ElectronConfiguration, SubshellLetter } from '../core/types';
import { t } from '../i18n';

const SUB_ORDER: SubshellLetter[] = ['s', 'p', 'd', 'f'];

function subBar(letter: SubshellLetter, electrons: number, isValence: boolean): HTMLElement {
  const pct = (electrons / SUBSHELL_CAPACITY[letter]) * 100;
  return el(
    'div',
    {
      class:
        'inline-flex items-center gap-2 rounded border border-lab-700 bg-lab-900 px-2 py-1 min-w-[74px]',
    },
    [
      el('span', { class: 'w-3 font-mono text-[10px] text-lab-muted', text: letter }),
      el('div', { class: 'h-1 w-9 overflow-hidden rounded-full bg-lab-800' }, [
        el('div', {
          class: `h-full ${isValence ? 'bg-valence' : 'bg-accent'}`,
          style: `width:${pct}%`,
        }),
      ]),
      el('span', { class: 'w-3 text-right font-mono text-[10px] text-white', text: String(electrons) }),
    ]
  );
}

/** Tabella "Matrice energetica": una riga per guscio n con occupazione dei sottogusci. */
export function renderShellTable(tbody: HTMLElement, config: ElectronConfiguration): void {
  const rows: HTMLElement[] = [];
  const valenceN = config.valenceShellN;

  config.shells.forEach((count, i) => {
    if (count === 0) return;
    const n = i + 1;
    const isValence = n === valenceN;

    const bars: HTMLElement[] = [];
    for (const letter of SUB_ORDER) {
      const sub = config.display.find((s) => s.n === n && s.l === letter);
      if (sub) bars.push(subBar(letter, sub.electrons, isValence));
    }

    const status = isValence
      ? el(
          'span',
          {
            class:
              'inline-flex items-center gap-2 rounded border border-valence/30 bg-valence/10 px-2 py-1',
          },
          [
            el('span', {
              class: 'text-[10px] font-bold uppercase tracking-wide text-valence',
              text: t('table.valence'),
            }),
            el('span', {
              class: 'rounded bg-valence/20 px-1.5 text-xs font-bold text-white',
              text: `${count} e⁻`,
            }),
          ]
        )
      : el('span', {
          class: 'font-mono text-[10px] uppercase text-lab-muted',
          text: t('table.inner'),
        });

    rows.push(
      el(
        'tr',
        {
          class: `border-b border-lab-800 transition-colors ${
            isValence ? 'bg-valence/5' : 'hover:bg-lab-800/40'
          }`,
        },
        [
          el('td', { class: 'py-3 pl-6 pr-4 font-mono text-sm text-lab-muted' }, [
            el('span', {
              class: `mr-2 inline-block h-3 w-1 rounded-full ${isValence ? 'bg-valence' : 'bg-lab-700'}`,
            }),
            document.createTextNode(String(n)),
          ]),
          el('td', {
            class: 'px-4 py-3 text-center font-mono font-bold text-accent',
            text: SHELL_LABELS[i] ?? String(n),
          }),
          el('td', { class: 'px-4 py-3' }, [el('div', { class: 'flex flex-wrap gap-2' }, bars)]),
          el('td', { class: 'py-3 pl-4 pr-6 text-right' }, [status]),
        ]
      )
    );
  });

  mount(tbody, ...rows);
}
