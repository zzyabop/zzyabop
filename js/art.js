export function itemArt(item) {
  if (item.kind !== 'character') return item.icon;
  return `assets/splash/${encodeURIComponent(item.id)}.webp`;
}

export function revealArt(item) {
  if (item.kind !== 'character') return `assets/weapon-splash/${encodeURIComponent(item.id)}.png`;
  return itemArt(item);
}

const preloadedRevealArt = new Set();

export function preloadRevealArt(items) {
  for (const item of items) {
    const src = revealArt(item);
    if (preloadedRevealArt.has(src)) continue;
    preloadedRevealArt.add(src);
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = 'low';
    image.src = src;
  }
}

export function imageFallback(item) {
  return `data-fallback-src="${item.icon}"`;
}
