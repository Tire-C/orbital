import { el, mount } from './dom';
import { t, type TKey } from '../i18n';
import type { ChemElement } from '../core/types';

/** Short, templated description of chemical behaviour based on category (H is a special case). */
export function renderBehavior(host: HTMLElement, e: ChemElement): void {
  const key: TKey = e.z === 1 ? 'behavior.hydrogen' : (`behavior.${e.category}` as TKey);
  mount(
    host,
    el('p', { class: 'text-sm leading-relaxed text-lab-text', text: t(key) })
  );
}
