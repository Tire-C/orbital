import { el, mount } from './dom';
import { formatConfiguration } from '../core/configuration';
import { toSuperscript } from '../core/constants';
import type { ConfigOrder } from './state';
import type { ElectronConfiguration, Subshell } from '../core/types';
import { t } from '../i18n';
import { showToast } from './toast';

function chip(sub: Subshell, isValence: boolean): HTMLElement {
  return el('div', { class: `config-chip${isValence ? ' is-valence' : ''}` }, [
    el('span', { text: `${sub.n}${sub.l}` }),
    el('sup', { class: 'ml-0.5 opacity-70', text: String(sub.electrons) }),
  ]);
}

/** Rende i "chip" di configurazione (core gas nobile + sottogusci), evidenziando la valenza. */
export function renderConfigChips(
  host: HTMLElement,
  config: ElectronConfiguration,
  order: ConfigOrder
): void {
  const nodes: Node[] = [];
  if (config.nobleCore) {
    nodes.push(el('span', { class: 'config-noble', text: `[${config.nobleCore.symbol}]` }));
  }
  const list = order === 'display' ? config.outer : config.outerFillOrder;
  for (const sub of list) {
    nodes.push(chip(sub, sub.n === config.valenceShellN));
  }
  mount(host, ...nodes);
}

/** Testo pieno per la copia negli appunti (con prefisso gas nobile). */
export function configPlainText(config: ElectronConfiguration, order: ConfigOrder): string {
  return formatConfiguration(config, { order });
}

export async function copyConfiguration(
  config: ElectronConfiguration,
  order: ConfigOrder
): Promise<void> {
  const text = configPlainText(config, order);
  try {
    await navigator.clipboard.writeText(text);
    showToast(t('config.copied'));
  } catch {
    // Fallback per contesti senza Clipboard API
    const ta = el('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text;
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    showToast(ok ? t('config.copied') : t('config.copyFailed'), ok ? 'info' : 'error');
  }
}

/** Notazione completa di valenza, es. "3d¹⁰ 4s¹" evidenziata separatamente. */
export function valenceSummary(config: ElectronConfiguration): string {
  return config.outer
    .filter((s) => s.n === config.valenceShellN)
    .map((s) => `${s.n}${s.l}${toSuperscript(s.electrons)}`)
    .join(' ');
}
