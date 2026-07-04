import { el, qs } from './dom';

let hideTimer: number | undefined;

/** Show an accessible (aria-live) notification in the top-right corner. */
export function showToast(message: string, variant: 'info' | 'error' = 'info'): void {
  const host = qs('#toast');
  const accent = variant === 'error' ? '#ef4444' : 'var(--color-accent)';
  host.innerHTML = '';
  host.append(
    el(
      'div',
      {
        class:
          'flex items-center gap-3 rounded-lg bg-lab-800 px-5 py-3 shadow-2xl border-l-4 text-sm font-medium',
        style: `border-color:${accent}`,
      },
      [
        el('span', {
          class: 'inline-block h-2 w-2 rounded-full',
          style: `background:${accent}`,
        }),
        el('span', { text: message }),
      ]
    )
  );
  host.style.transform = 'translateX(0)';
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    host.style.transform = 'translateX(130%)';
  }, 2800);
}
