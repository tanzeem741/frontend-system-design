// Generates a tiny inline SVG "photo" so image suggestions work with no network.
export function makeAvatar(label, hue) {
  const initials = label
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase())
    .join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">` +
    `<rect width="64" height="64" rx="12" fill="hsl(${hue} 55% 45%)"/>` +
    `<text x="32" y="40" font-family="system-ui,sans-serif" font-size="24" ` +
    `font-weight="600" text-anchor="middle" fill="white">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
