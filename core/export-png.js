/* RuRi Dress Up — Ultra-HD 1600x2000 PNG Exporter with Black-Ink Watermark (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

export async function exportStagePng(svgEl, { width = 1600, height = 2000, transparent = false } = {}) {
  const clone = svgEl.cloneNode(true);
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('shape-rendering', 'geometricPrecision');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  // Add subtle brand watermark at bottom right (black ink crisp style)
  const wm = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  wm.setAttribute('opacity', '0.9');
  wm.innerHTML = `
    <rect x="278" y="468" width="110" height="22" rx="11" fill="rgba(255,255,255,0.88)" stroke="#1B1720" stroke-width="1.8"/>
    <text x="333" y="483" font-family="Nunito, Prompt, sans-serif" font-size="11" font-weight="800" text-anchor="middle" fill="#1B1720">RuRi Dress Up</text>
  `;
  clone.appendChild(wm);

  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(clone);
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (!transparent) {
      ctx.clearRect(0, 0, width, height);
    }
    ctx.drawImage(img, 0, 0, width, height);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    a.href = pngUrl;
    a.download = `ruri-dress-up-${stamp}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  } finally {
    URL.revokeObjectURL(url);
  }
}
