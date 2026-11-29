export function itemArt(item) {
  if (item.kind !== 'character') return item.icon;
  return `assets/splash/${encodeURIComponent(item.id)}.webp`;
}

export function imageFallback(item) {
  return `data-fallback-src="${item.icon}"`;
}
