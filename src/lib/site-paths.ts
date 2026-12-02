// Astro supplies BASE_URL to both server-rendered pages and client islands.
export function sitePath(path = '/', base = import.meta.env?.BASE_URL ?? '/') {
  return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
}
