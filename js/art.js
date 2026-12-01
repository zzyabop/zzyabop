export function itemArt(item) {
  if (item.kind !== 'character') return item.icon;
  return `assets/splash/${encodeURIComponent(item.id)}.webp`;
}

export function revealArt(item) {
  if (item.kind !== 'character') return `assets/weapon-splash/${encodeURIComponent(item.id)}.png`;
  return itemArt(item);
}

export function imageFallback(item) {
  return `data-fallback-src="${item.icon}"`;
}
