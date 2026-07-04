import { el } from './dom';
import { t, type TKey } from '../i18n';

interface GlossaryEntry {
  term: TKey;
  def: TKey;
}

const GLOSSARY: Record<string, GlossaryEntry> = {
  shell: { term: 'glossary.shell', def: 'glossary.shellDef' },
  subshell: { term: 'glossary.subshell', def: 'glossary.subshellDef' },
  orbital: { term: 'glossary.orbital', def: 'glossary.orbitalDef' },
  valence: { term: 'glossary.valence', def: 'glossary.valenceDef' },
  noble: { term: 'glossary.noble', def: 'glossary.nobleDef' },
  aufbau: { term: 'glossary.aufbau', def: 'glossary.aufbauDef' },
};

let tip: HTMLElement | null = null;

function ensureTip(): HTMLElement {
  if (!tip) {
    tip = el('div', {
      role: 'tooltip',
      class:
        'pointer-events-none fixed z-[200] max-w-xs rounded-lg border border-lab-700 bg-lab-850 px-3 py-2 text-xs leading-relaxed text-lab-text shadow-2xl opacity-0 transition-opacity duration-150',
    });
    document.body.append(tip);
  }
  return tip;
}

function positionTip(target: HTMLElement): void {
  const box = ensureTip();
  const r = target.getBoundingClientRect();
  box.style.opacity = '1';
  const tipRect = box.getBoundingClientRect();
  let left = r.left + r.width / 2 - tipRect.width / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));
  let top = r.top - tipRect.height - 8;
  if (top < 8) top = r.bottom + 8;
  box.style.left = `${left}px`;
  box.style.top = `${top}px`;
}

function showFor(target: HTMLElement): void {
  const key = target.dataset.term;
  if (!key || !GLOSSARY[key]) return;
  const box = ensureTip();
  box.innerHTML = '';
  box.append(
    el('strong', { class: 'block text-accent mb-0.5', text: t(GLOSSARY[key].term) }),
    el('span', { text: t(GLOSSARY[key].def) })
  );
  positionTip(target);
}

function hide(): void {
  if (tip) tip.style.opacity = '0';
}

/** Delega globale: attiva i tooltip su qualsiasi elemento .term[data-term], anche via tastiera. */
export function initTooltips(): void {
  document.addEventListener('pointerover', (e) => {
    const target = (e.target as HTMLElement)?.closest<HTMLElement>('.term[data-term]');
    if (target) showFor(target);
  });
  document.addEventListener('pointerout', (e) => {
    const target = (e.target as HTMLElement)?.closest('.term[data-term]');
    if (target) hide();
  });
  document.addEventListener('focusin', (e) => {
    const target = (e.target as HTMLElement)?.closest<HTMLElement>('.term[data-term]');
    if (target) showFor(target);
  });
  document.addEventListener('focusout', hide);
  window.addEventListener('scroll', hide, { passive: true });
}

/** Crea un termine di glossario con tooltip (parola sottolineata puntinata). */
export function term(glossaryKey: keyof typeof GLOSSARY, label: string): HTMLElement {
  return el('span', {
    class: 'term',
    'data-term': glossaryKey,
    tabindex: '0',
    role: 'button',
    'aria-label': label,
    text: label,
  });
}
