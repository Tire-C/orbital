import { el, mount } from './dom';
import { formatConfiguration } from '../core/configuration';
import { toSuperscript } from '../core/constants';
import type { ElectronConfiguration, Subshell } from '../core/types';
import { t } from '../i18n';
import { showToast } from './toast';

function chip(sub: Subshell, isValence: boolean): HTMLElement {
  return el('div', { class: `config-chip${isValence ? ' is-valence' : ''}` }, [
    el('span', { text: `${sub.n}${sub.l}` }),
    el('sup', { class: 'ml-0.5 opacity-70', text: String(sub.electrons) }),
  ]);
}

/**
 * Render the configuration "chips" (noble-gas core + subshells) in the standard
 * by-shell (NIST) order, highlighting the valence shell. The filling order is
 * demonstrated separately in the Aufbau panel.
 */
export function renderConfigChips(host: HTMLElement, config: ElectronConfiguration): void {
  const nodes: Node[] = [];
  if (config.nobleCore) {
    nodes.push(el('span', { class: 'config-noble', text: `[${config.nobleCore.symbol}]` }));
  }
  for (const sub of config.outer) {
    nodes.push(chip(sub, sub.n === config.valenceShellN));
  }
  mount(host, ...nodes);
}

export async function copyConfiguration(config: ElectronConfiguration): Promise<void> {
  const text = formatConfiguration(config, { order: 'display' });
  try {
    await navigator.clipboard.writeText(text);
    showToast(t('config.copied'));
  } catch {
    // Fallback for contexts without the Clipboard API
    const ta = el('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text;
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    showToast(ok ? t('config.copied') : t('config.copyFailed'), ok ? 'info' : 'error');
  }
}

/** Full valence notation, e.g. "3d¹⁰ 4s¹" highlighted separately. */
export function valenceSummary(config: ElectronConfiguration): string {
  return config.outer
    .filter((s) => s.n === config.valenceShellN)
    .map((s) => `${s.n}${s.l}${toSuperscript(s.electrons)}`)
    .join(' ');
}
