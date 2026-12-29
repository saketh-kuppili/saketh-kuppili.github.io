// Prefix a path inside /public or a page route with the site's base path,
// so links work both at the root and on a GitHub Pages project URL.
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}
