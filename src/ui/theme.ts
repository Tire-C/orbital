export type Theme = 'dark' | 'light';

const KEY = 'orbitalpro.theme';
let current: Theme = read();

function read(): Theme {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function getTheme(): Theme {
  return current;
}

/** Apply the current theme to the document root (CSS variables do the rest). */
export function applyTheme(): void {
  document.documentElement.setAttribute('data-theme', current);
}

export function toggleTheme(): void {
  current = current === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEY, current);
  } catch {
    /* ignore */
  }
  applyTheme();
}
