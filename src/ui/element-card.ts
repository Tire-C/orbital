import { el, mount } from './dom';
import { categoryColor, categoryLabel } from './category';
import { t, elementName } from '../i18n';
import { term } from './tooltip';
import { valenceSummary } from './config-view';
import { getElementData } from '../core/element-data';
import type { StandardState } from '../core/types';
import type { Selection } from './state';

function stateLabel(state: StandardState | null): string {
  if (state === 'solid') return t('card.stateSolid');
  if (state === 'liquid') return t('card.stateLiquid');
  if (state === 'gas') return t('card.stateGas');
  return t('card.stateUnknown');
}

/** Kelvin → "1538 °C" (rounded), or "—" when unknown. */
function tempC(kelvin: number | null): string {
  return kelvin === null ? '—' : `${Math.round(kelvin - 273.15)} °C`;
}

function propItem(label: string, value: string): HTMLElement {
  return el('div', { class: 'rounded-lg border border-lab-700 bg-lab-950/40 p-3' }, [
    el('span', { class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted', text: label }),
    el('span', { class: 'font-mono text-sm text-white', text: value }),
  ]);
}

function physicalProperties(z: number): HTMLElement {
  const d = getElementData(z);
  const densityUnit = d.state === 'gas' ? 'g/L' : 'g/cm³';
  const items: HTMLElement[] = [
    propItem(t('card.state'), stateLabel(d.state)),
    propItem(t('card.melting'), tempC(d.meltK)),
    propItem(t('card.boiling'), tempC(d.boilK)),
    propItem(t('card.density'), d.density === null ? '—' : `${d.density} ${densityUnit}`),
    propItem(t('card.ionizationEnergy'), d.ionizationFirst === null ? '—' : `${d.ionizationFirst} kJ/mol`),
  ];
  if (d.discovery) items.push(propItem(t('card.discovery'), d.discovery));

  return el('div', { class: 'mt-6' }, [
    el('span', {
      class: 'mb-2 block text-[10px] font-bold uppercase tracking-widest text-lab-muted',
      text: t('card.propertiesTitle'),
    }),
    el('div', { class: 'grid grid-cols-2 gap-3 sm:grid-cols-3' }, items),
  ]);
}

function stat(label: Node | string, value: Node | string, span = false): HTMLElement {
  return el(
    'div',
    {
      class: `rounded-lg border border-lab-700 bg-lab-950/40 p-3 transition-colors hover:border-lab-600 ${
        span ? 'col-span-2' : ''
      }`,
    },
    [
      el('span', { class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted' }, [
        typeof label === 'string' ? document.createTextNode(label) : label,
      ]),
      el('span', { class: 'font-mono text-white' }, [
        typeof value === 'string' ? document.createTextNode(value) : value,
      ]),
    ]
  );
}

function magneticText(sel: Selection): string {
  const { config } = sel;
  if (config.unpaired === 0) return t('card.diamagnetic');
  const detail =
    config.unpaired === 1 ? t('card.unpairedOne') : t('card.unpairedMany', { n: config.unpaired });
  return `${t('card.paramagnetic')} · ${detail}`;
}

/** Render the element card header (symbol, Z, name, category, numeric data). */
export function renderElementCard(host: HTMLElement, sel: Selection): void {
  const { element: e, config } = sel;
  const color = categoryColor(e.category);
  const name = elementName(e.z);

  const badges: HTMLElement[] = [
    el('span', {
      class: 'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide',
      style: `color:${color};border-color:color-mix(in srgb, ${color} 40%, transparent);background:color-mix(in srgb, ${color} 12%, transparent)`,
      text: categoryLabel(e.category),
    }),
  ];
  if (config.isException) {
    badges.push(
      el('span', {
        class:
          'inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-accent',
        text: t('card.exceptionBadge'),
      })
    );
  }
  if (config.isPredicted) {
    badges.push(
      el('span', {
        class:
          'inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-400',
        text: t('card.predictedBadge'),
      })
    );
  }

  const groupText = e.group === null ? '—' : String(e.group);
  const groupValue = el('span', { class: 'flex items-baseline gap-2' }, [
    el('span', { class: 'text-lg', text: groupText }),
    el('span', { class: 'text-lab-700', text: '/' }),
    el('span', { class: 'text-lg', text: String(e.period) }),
  ]);

  const massValue = el('span', { class: 'flex items-baseline gap-1' }, [
    el('span', { class: 'text-xl', text: e.mass }),
  ]);

  const header = el('div', { class: 'mb-6 flex items-start justify-between gap-4' }, [
    el('div', {}, [
      el('div', { class: 'mb-2 flex items-baseline gap-4' }, [
        el('h2', {
          class: 'text-6xl font-bold leading-none tracking-tighter text-white',
          style: `text-shadow:0 0 30px color-mix(in srgb, ${color} 45%, transparent)`,
          text: e.symbol,
        }),
        el('div', { class: 'flex flex-col' }, [
          el('span', {
            class: 'mb-0.5 text-[10px] font-bold uppercase text-lab-muted',
            text: t('card.atomicNumber'),
          }),
          el('span', { class: 'font-mono text-xl font-bold text-accent', text: `Z = ${e.z}` }),
        ]),
      ]),
      el('h3', { class: 'text-2xl font-medium tracking-tight text-white', text: name }),
      el('div', { class: 'mt-2 flex flex-wrap gap-2' }, badges),
    ]),
    el('div', { class: 'min-w-[110px] rounded-xl border border-lab-700 bg-lab-950/50 p-4 text-right' }, [
      el('span', {
        class: 'mb-1 block text-[10px] font-bold uppercase text-lab-muted',
        text: t('card.mass'),
      }),
      massValue,
    ]),
  ]);

  const grid = el('div', { class: 'grid grid-cols-2 gap-3' }, [
    stat(t('card.groupPeriod'), groupValue),
    stat(t('card.electronegativity'), e.electronegativity === null ? '—' : String(e.electronegativity)),
    stat(
      el('span', {}, [term('valence', t('config.valenceLabel'))]),
      el('span', {}, [
        document.createTextNode(`${config.valenceElectrons} e⁻`),
        el('span', { class: 'ml-2 text-accent', text: valenceSummary(config) }),
      ])
    ),
    stat(
      t('card.magnetic'),
      el('span', {}, [
        document.createTextNode(magneticText(sel)),
        el('span', {
          class: 'ml-2 rounded border border-white/10 bg-white/5 px-1.5 text-[10px] uppercase text-lab-muted',
          text: `${t('card.block')} ${e.block}`,
        }),
      ]),
      true
    ),
  ]);

  mount(host, header, grid, physicalProperties(e.z));
}
