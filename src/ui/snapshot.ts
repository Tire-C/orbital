import { buildAtomSvg } from './atom-view';
import { getCloudCanvas } from './electron-cloud';
import { t } from '../i18n';
import { showToast } from './toast';
import type { Selection } from './state';

/** Rasterise the (static) Bohr model to PNG and trigger its download, with no external dependencies. */
export function downloadAtomPng(sel: Selection): void {
  const size = 1000;
  const svg = buildAtomSvg(sel.config, sel.element.symbol, { dynamic: false });
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();

  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      URL.revokeObjectURL(url);
      return;
    }
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    URL.revokeObjectURL(url);
    canvas.toBlob((out) => {
      if (!out) return;
      const a = document.createElement('a');
      const dl = URL.createObjectURL(out);
      a.href = dl;
      a.download = `OrbitalPro_${sel.element.symbol}_Z${sel.element.z}.png`;
      a.click();
      URL.revokeObjectURL(dl);
      showToast(t('atom.downloaded'));
    }, 'image/png');
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

/** Export the electron-cloud canvas to PNG on a dark background. */
export function downloadCloudPng(sel: Selection): void {
  const src = getCloudCanvas();
  if (!src) return;
  const size = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(src, 0, 0, size, size);
  canvas.toBlob((out) => {
    if (!out) return;
    const a = document.createElement('a');
    const dl = URL.createObjectURL(out);
    a.href = dl;
    a.download = `OrbitalPro_${sel.element.symbol}_Z${sel.element.z}_cloud.png`;
    a.click();
    URL.revokeObjectURL(dl);
    showToast(t('atom.downloaded'));
  }, 'image/png');
}
