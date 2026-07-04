import { el, mount } from './dom';
import { formatIon, getIonConfiguration, ionLabel } from '../core/ions';
import { oxidationStates } from '../core/oxidation';
import { getElement } from '../core/elements';
import { formatConfiguration, getConfiguration } from '../core/configuration';
import { elementName, t } from '../i18n';

let host: HTMLElement | null = null;
let currentZ: number | null = null;
let charge = 0;

function pill(label: string, active: boolean, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: `rounded-lg border px-3 py-1.5 font-mono text-sm transition-colors ${
      active
        ? 'border-accent bg-accent text-white'
        : 'border-lab-700 bg-lab-900 text-lab-muted hover:text-white'
    }`,
    'aria-pressed': active ? 'true' : 'false',
    text: label,
  }) as HTMLButtonElement;
  b.addEventListener('click', onClick);
  return b;
}

function draw(): void {
  if (!host || currentZ === null) return;
  const z = currentZ;
  const e = getElement(z);
  const states = oxidationStates(z);

  const pills: HTMLElement[] = [
    pill(t('ions.neutral'), charge === 0, () => {
      charge = 0;
      draw();
    }),
  ];
  for (const s of states) {
    const label = (s > 0 ? '+' : '') + s;
    pills.push(
      pill(label, charge === s, () => {
        charge = s;
        draw();
      })
    );
  }

  const configString =
    charge === 0
      ? formatConfiguration(getConfiguration(z), { order: 'display' })
      : formatIon(getIonConfiguration(z, charge));
  const label = charge === 0 ? e.symbol : ionLabel(e.symbol, charge);
  const electrons = charge === 0 ? z : z - charge;

  const nodes: HTMLElement[] = [];
  if (states.length === 0) {
    nodes.push(
      el('p', { class: 'text-sm text-lab-muted', text: t('ions.noCommon') })
    );
  } else {
    nodes.push(
      el('span', {
        class: 'mb-2 block text-[10px] font-bold uppercase tracking-wide text-lab-muted',
        text: t('ions.states'),
      }),
      el('div', { class: 'mb-4 flex flex-wrap gap-2' }, pills),
      el('div', { class: 'rounded-xl border border-lab-700 bg-lab-950/50 p-4' }, [
        el('div', { class: 'mb-2 flex items-baseline gap-3' }, [
          el('span', { class: 'font-mono text-2xl font-bold text-white', text: label }),
          el('span', {
            class: 'font-mono text-xs text-lab-muted',
            text: `${electrons} e⁻ · ${elementName(z)}`,
          }),
        ]),
        el('div', { class: 'font-mono text-sm text-accent', text: configString }),
      ])
    );
  }

  mount(host, ...nodes);
}

/** Render / update the ions panel for the given element. */
export function renderIons(target: HTMLElement, z: number | null): void {
  host = target;
  if (z !== currentZ) {
    currentZ = z;
    charge = 0;
  }
  if (z === null) {
    mount(target, el('p', { class: 'text-sm text-lab-muted', text: t('standby.sub') }));
    return;
  }
  draw();
}
